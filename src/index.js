import { PAGE } from "./page.js";
import { ICON_192, ICON_512, MANIFEST, SW_JS } from "./pwa-assets.js";
import { VIEWER_JS } from "./viewer-assets.js";
import { SOCIAL_JS } from "./social-assets.js";
import { INTRO_CSS, INTRO_JS } from "./intro-assets.js";

const MAX_SIZE = 50 * 1024 * 1024; // Telegram bot upload limit
const enc = new TextEncoder();

const json = (data, status = 200, headers = {}) =>
  new Response(JSON.stringify(data), {
    status,
    headers: { "content-type": "application/json", ...headers },
  });

function b64(buf) {
  let s = "";
  new Uint8Array(buf).forEach((b) => (s += String.fromCharCode(b)));
  return btoa(s);
}

async function hashPw(pw, salt) {
  const key = await crypto.subtle.importKey("raw", enc.encode(pw), "PBKDF2", false, ["deriveBits"]);
  const bits = await crypto.subtle.deriveBits(
    { name: "PBKDF2", salt: enc.encode(salt), iterations: 100000, hash: "SHA-256" },
    key,
    256
  );
  return b64(bits);
}

function getCookie(req, name) {
  const m = (req.headers.get("cookie") || "").match(new RegExp("(?:^|; )" + name + "=([^;]*)"));
  return m ? m[1] : null;
}

async function currentUser(req, env) {
  const t = getCookie(req, "sid");
  if (!t) return null;
  const row = await env.DB.prepare(
    "SELECT users.* FROM sessions JOIN users ON users.id = sessions.user_id WHERE token = ? AND expires > ?"
  ).bind(t, Date.now()).first();
  return row || null;
}

async function startSession(env, userId) {
  const token = crypto.randomUUID() + crypto.randomUUID();
  const maxAge = 60 * 60 * 24 * 30;
  await env.DB.prepare("INSERT INTO sessions (token, user_id, expires) VALUES (?, ?, ?)")
    .bind(token, userId, Date.now() + maxAge * 1000).run();
  return `sid=${token}; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=${maxAge}`;
}

const tg = (env, method, body) =>
  fetch(`https://api.telegram.org/bot${env.BOT_TOKEN}/${method}`, { method: "POST", body });

// Streams bytes start..end (inclusive) of a file made of one or more Telegram parts
function streamRange(env, segs, start, end) {
  let i = 0, pos = 0, reader = null;
  return new ReadableStream({
    async pull(ctrl) {
      try {
        for (;;) {
          if (reader) {
            const { done, value } = await reader.read();
            if (done) { reader = null; continue; }
            ctrl.enqueue(value);
            return;
          }
          while (i < segs.length && pos + segs[i].size <= start) { pos += segs[i].size; i++; }
          if (i >= segs.length || pos > end) { ctrl.close(); return; }
          const seg = segs[i];
          const lo = Math.max(start, pos) - pos;
          const hi = Math.min(end, pos + seg.size - 1) - pos;
          const info = await (await fetch(`https://api.telegram.org/bot${env.BOT_TOKEN}/getFile?file_id=${seg.file_id}`)).json();
          if (!info.ok) throw new Error("part missing");
          const r = await fetch(`https://api.telegram.org/file/bot${env.BOT_TOKEN}/${info.result.file_path}`);
          if (lo === 0 && hi === seg.size - 1) reader = r.body.getReader();
          else {
            const bytes = new Uint8Array(await r.arrayBuffer()).subarray(lo, hi + 1);
            let used = false;
            reader = { read: async () => (used ? { done: true } : ((used = true), { done: false, value: bytes })), cancel() {} };
          }
          pos += seg.size;
          i++;
        }
      } catch (e) { ctrl.error(e); }
    },
    cancel() { if (reader && reader.cancel) reader.cancel(); },
  });
}

const MAX_TOTAL = 2 * 1024 * 1024 * 1024; // max size of a split upload (2 GB)
const MAX_STREAM_PARTS = 24; // free plan allows 50 subrequests per request, 2 per part
const CHUNK = 20 * 1024 * 1024; // Telegram bot download limit per part
let partsReady = false;
async function ensureParts(env) {
  if (!partsReady) {
    await env.DB.prepare("CREATE TABLE IF NOT EXISTS parts (upload_id TEXT NOT NULL, user_id INTEGER NOT NULL, idx INTEGER NOT NULL, file_id TEXT NOT NULL, size INTEGER NOT NULL, PRIMARY KEY (upload_id, idx))").run();
    partsReady = true;
  }
}

// Telegram may label a document as audio/video; take whichever file object it returned
async function sendDoc(env, fd) {
  let data;
  for (let a = 0; a < 4; a++) {
    data = await (await tg(env, "sendDocument", fd)).json();
    const wait = data.parameters && data.parameters.retry_after;
    if (data.ok || !wait || wait > 25) return data;
    await new Promise((r) => setTimeout(r, (wait + 1) * 1000));
  }
  return data;
}
const fileOf = (r) => (r && (r.document || r.audio || r.video || r.animation || r.voice || r.video_note)) || null;

const REC_SQL = "CREATE TABLE IF NOT EXISTS recovery (user_id INTEGER PRIMARY KEY, hash TEXT NOT NULL)";
let recReady = false;
async function ensureRec(env) {
  if (!recReady) { await env.DB.prepare(REC_SQL).run(); recReady = true; }
}
function newCode() {
  const A = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  const b = crypto.getRandomValues(new Uint8Array(16));
  let s = "";
  for (let i = 0; i < 16; i++) { s += A[b[i] % 32]; if (i % 4 === 3 && i < 15) s += "-"; }
  return s;
}
const normCode = (c) => String(c || "").toUpperCase().replace(/[^A-Z0-9]/g, "");
async function makeRecovery(env, userId, salt) {
  await ensureRec(env);
  const code = newCode();
  const h = await hashPw(normCode(code), salt + "rec");
  await env.DB.prepare("INSERT OR REPLACE INTO recovery (user_id, hash) VALUES (?, ?)").bind(userId, h).run();
  return code;
}

let schemaReady = false;
async function ensureSchema(env) {
  if (schemaReady) return;
  await env.DB.batch([
    env.DB.prepare("CREATE TABLE IF NOT EXISTS folders (id INTEGER PRIMARY KEY AUTOINCREMENT, user_id INTEGER NOT NULL, parent_id INTEGER NOT NULL DEFAULT 0, name TEXT NOT NULL, created INTEGER NOT NULL)"),
    env.DB.prepare("CREATE TABLE IF NOT EXISTS shares (token TEXT PRIMARY KEY, file_id INTEGER NOT NULL, user_id INTEGER NOT NULL, created INTEGER NOT NULL)"),
    env.DB.prepare("CREATE TABLE IF NOT EXISTS ghosts (id INTEGER PRIMARY KEY AUTOINCREMENT, target_id INTEGER NOT NULL, name TEXT NOT NULL, username TEXT NOT NULL, created INTEGER NOT NULL)"),
    env.DB.prepare("CREATE INDEX IF NOT EXISTS idx_ghosts ON ghosts (target_id)"),
    env.DB.prepare("CREATE TABLE IF NOT EXISTS follows (follower_id INTEGER NOT NULL, followee_id INTEGER NOT NULL, created INTEGER NOT NULL, PRIMARY KEY (follower_id, followee_id))"),
    env.DB.prepare("CREATE TABLE IF NOT EXISTS chat_groups (id INTEGER PRIMARY KEY AUTOINCREMENT, name TEXT NOT NULL, created INTEGER NOT NULL)"),
    env.DB.prepare("CREATE TABLE IF NOT EXISTS group_members (group_id INTEGER NOT NULL, user_id INTEGER NOT NULL, PRIMARY KEY (group_id, user_id))"),
    env.DB.prepare("CREATE TABLE IF NOT EXISTS msgs (id INTEGER PRIMARY KEY AUTOINCREMENT, kind TEXT NOT NULL, a INTEGER NOT NULL, b INTEGER NOT NULL DEFAULT 0, sender_id INTEGER NOT NULL, body TEXT NOT NULL DEFAULT '', file_id INTEGER NOT NULL DEFAULT 0, fname TEXT NOT NULL DEFAULT '', fsize INTEGER NOT NULL DEFAULT 0, fmime TEXT NOT NULL DEFAULT '', created INTEGER NOT NULL)"),
    env.DB.prepare("CREATE INDEX IF NOT EXISTS idx_msgs ON msgs (kind, a, b, id)"),
    env.DB.prepare("CREATE TABLE IF NOT EXISTS reads (user_id INTEGER NOT NULL, kind TEXT NOT NULL, a INTEGER NOT NULL, b INTEGER NOT NULL, last_id INTEGER NOT NULL, PRIMARY KEY (user_id, kind, a, b))"),
  ]);
  const cols = ((await env.DB.prepare("PRAGMA table_info(files)").all()).results || []).map((r) => r.name);
  if (!cols.includes("folder_id")) await env.DB.prepare("ALTER TABLE files ADD COLUMN folder_id INTEGER NOT NULL DEFAULT 0").run();
  if (!cols.includes("deleted")) await env.DB.prepare("ALTER TABLE files ADD COLUMN deleted INTEGER NOT NULL DEFAULT 0").run();
  if (!cols.includes("deleted_at")) await env.DB.prepare("ALTER TABLE files ADD COLUMN deleted_at INTEGER NOT NULL DEFAULT 0").run();
  const ucols = ((await env.DB.prepare("PRAGMA table_info(users)").all()).results || []).map((r) => r.name);
  for (const [n, d] of [["nickname", "TEXT NOT NULL DEFAULT ''"], ["bio", "TEXT NOT NULL DEFAULT ''"], ["avatar", "TEXT NOT NULL DEFAULT ''"], ["hide_online", "INTEGER NOT NULL DEFAULT 0"], ["no_dm", "INTEGER NOT NULL DEFAULT 0"], ["last_seen", "INTEGER NOT NULL DEFAULT 0"], ["blocked", "INTEGER NOT NULL DEFAULT 0"], ["fake", "INTEGER NOT NULL DEFAULT 0"]]) {
    if (!ucols.includes(n)) await env.DB.prepare(`ALTER TABLE users ADD COLUMN ${n} ${d}`).run();
  }
  const mcols = ((await env.DB.prepare("PRAGMA table_info(msgs)").all()).results || []).map((r) => r.name);
  if (!mcols.includes("del")) await env.DB.prepare("ALTER TABLE msgs ADD COLUMN del INTEGER NOT NULL DEFAULT 0").run();
  schemaReady = true;
}
const cleanUser = (v) => String(v || "").toLowerCase().trim().split(/\s+/).join("_").replace(/[^a-z0-9_]/g, "").slice(0, 20);
async function suggestNames(env, name) {
  const words = String(name || "").toLowerCase().split(/\s+/).map((w) => w.replace(/[^a-z0-9]/g, "")).filter(Boolean);
  if (!words.length) return [];
  const first = words[0], all = words.join("_"), r2 = () => String(10 + Math.floor(Math.random() * 90));
  const cands = [all, "the_" + first, first + "_x", "its_" + first, first + "_" + r2(), all + "_" + r2(), first + "_official"]
    .map((c) => c.slice(0, 20)).filter((c, i, a) => /^[a-z0-9_]{3,20}$/.test(c) && a.indexOf(c) === i);
  if (!cands.length) return [];
  const taken = (await env.DB.prepare(`SELECT username FROM users WHERE username IN (${qs(cands)})`).bind(...cands).all()).results.map((r) => r.username);
  return cands.filter((c) => !taken.includes(c)).slice(0, 4);
}
const profileOf = (u, env) => ({
  id: u.id, username: u.username, nickname: u.nickname || u.username, bio: u.bio || "", avatar: !!u.avatar,
  hide_online: u.hide_online, no_dm: u.no_dm, admin: (env.ADMIN_USERNAME || "").trim().toLowerCase() === u.username,
});
const onlineOf = (u) => !u.hide_online && !u.fake && Date.now() - (u.last_seen || 0) < 90000;
const pubUser = (u) => ({ id: u.id, username: u.username, nickname: u.nickname || u.username, avatar: !!u.avatar, bio: u.bio || "", online: onlineOf(u), seen: u.hide_online || u.fake ? 0 : u.last_seen || 0 });
const isAdminName = (env, name) => (env.ADMIN_USERNAME || "").trim().toLowerCase() === name;
const chatKey = (me, kind, id) => (kind === "g" ? { kind: "g", a: id, b: 0 } : { kind: "u", a: Math.min(me, id), b: Math.max(me, id) });
async function inGroup(env, uid, gid) { return !!(await env.DB.prepare("SELECT 1 AS x FROM group_members WHERE group_id = ? AND user_id = ?").bind(gid, uid).first()); }
async function canSee(env, uid, m) { return m.kind === "u" ? m.a === uid || m.b === uid : inGroup(env, uid, m.a); }
const UNREAD_WHERE = "m.sender_id != ? AND ((m.kind = 'u' AND (m.a = ? OR m.b = ?)) OR (m.kind = 'g' AND m.a IN (SELECT group_id FROM group_members WHERE user_id = ?))) AND m.id > COALESCE((SELECT last_id FROM reads r WHERE r.user_id = ? AND r.kind = m.kind AND r.a = m.a AND r.b = m.b), 0)";
async function tgBackup(env, text) {
  try {
    await fetch(`https://api.telegram.org/bot${env.BOT_TOKEN}/sendMessage`, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ chat_id: env.CHAT_ID || env.CHANNEL_ID, text: text.slice(0, 3900), disable_notification: true }) });
  } catch (e) {}
}
async function freeUsername(env, base) {
  base = (base || "user").slice(0, 16);
  if (base.length < 3) base = "user_" + base;
  let u = base.slice(0, 20);
  for (let i = 0; i < 10; i++) {
    if (!(await env.DB.prepare("SELECT 1 AS x FROM users WHERE username = ?").bind(u).first())) return u;
    u = (base.slice(0, 16) + "_" + Math.floor(10 + Math.random() * 990)).slice(0, 20);
  }
  return base.slice(0, 12) + "_" + Date.now().toString(36).slice(-6);
}
const FIRST = ["Aarav", "Vivaan", "Aditya", "Ishaan", "Kabir", "Rohan", "Arjun", "Ananya", "Diya", "Kiara", "Meera", "Saanvi", "Riya", "Aisha", "Zoya", "Neha", "Karan", "Dev", "Yash", "Nikhil", "Sneha", "Pooja", "Rahul", "Simran", "Aryan", "Tanvi", "Harsh", "Ishita", "Manav", "Naina", "Pranav", "Rhea", "Sahil", "Tara", "Utkarsh", "Vedant", "Kavya", "Mohit", "Priya", "Sanjana", "Tushar", "Vansh", "Anjali", "Bhavya", "Chirag", "Divya", "Farhan", "Gaurav"];
const LAST = ["Sharma", "Verma", "Singh", "Patel", "Gupta", "Khan", "Mehta", "Joshi", "Reddy", "Nair", "Das", "Yadav", "Jain", "Kapoor", "Malhotra", "Thakur", "Chauhan", "Bansal", "Pandey", "Mishra", "Saxena", "Agarwal", "Bhatt", "Kulkarni", "Iyer", "Rao", "Sethi", "Arora", "Tiwari", "Rathore"];
function ghostNames(n, taken) {
  const out = [];
  let guard = 0;
  while (out.length < n && guard++ < n * 20) {
    const f = FIRST[Math.floor(Math.random() * FIRST.length)], l = LAST[Math.floor(Math.random() * LAST.length)];
    const name = f + " " + l;
    if (taken.has(name)) continue;
    taken.add(name);
    const fl = f.toLowerCase(), ll = l.toLowerCase(), d = String(Math.floor(Math.random() * 99));
    const style = Math.floor(Math.random() * 5);
    const username = (style === 0 ? fl + "_" + ll : style === 1 ? fl + "_" + ll[0] + d : style === 2 ? "the_" + fl + d : style === 3 ? fl + "_" + d : ll + "_" + fl).slice(0, 20);
    out.push({ name, username });
  }
  return out;
}
const ghostCount = async (env, id) => (await env.DB.prepare("SELECT COUNT(*) AS n FROM ghosts WHERE target_id = ?").bind(id).first()).n;
const NP_SQL = "CASE WHEN file_id LIKE 'parts:%' THEN (SELECT COUNT(*) FROM parts WHERE parts.upload_id = substr(files.file_id, 7) AND parts.idx >= 0) ELSE 0 END AS np";
const ids = (a) => (Array.isArray(a) ? a : []).map((n) => parseInt(n, 10)).filter((n) => Number.isFinite(n)).slice(0, 500);
const qs = (a) => a.map(() => "?").join(",");
async function folderOf(env, uid, v) {
  const id = parseInt(v, 10);
  if (!id) return 0;
  const f = await env.DB.prepare("SELECT id FROM folders WHERE id = ? AND user_id = ?").bind(id, uid).first();
  return f ? f.id : 0;
}
async function descendants(env, uid, root) {
  const all = (await env.DB.prepare("SELECT id, parent_id FROM folders WHERE user_id = ?").bind(uid).all()).results;
  const out = [root];
  for (let i = 0; i < out.length; i++) for (const f of all) if (f.parent_id === out[i] && !out.includes(f.id)) out.push(f.id);
  return out;
}
async function purgeFiles(env, uid, list) {
  if (!list.length) return;
  await ensureParts(env);
  const rows = (await env.DB.prepare(`SELECT id, file_id FROM files WHERE user_id = ? AND id IN (${qs(list)})`).bind(uid, ...list).all()).results;
  for (const r of rows) {
    if (r.file_id.startsWith("parts:")) await env.DB.prepare("DELETE FROM parts WHERE upload_id = ? AND user_id = ?").bind(r.file_id.slice(6), uid).run();
  }
  await env.DB.prepare(`DELETE FROM shares WHERE file_id IN (${qs(list)})`).bind(...list).run();
  await env.DB.prepare(`DELETE FROM files WHERE user_id = ? AND id IN (${qs(list)})`).bind(uid, ...list).run();
}

async function serveFile(req, env, url, f) {
  await ensureParts(env);
  let segs;
  if (f.file_id.startsWith("parts:")) {
    const { results } = await env.DB.prepare("SELECT file_id, size FROM parts WHERE upload_id = ? AND user_id = ? AND idx >= 0 ORDER BY idx")
      .bind(f.file_id.slice(6), f.user_id).all();
    segs = results;
  } else segs = [{ file_id: f.file_id, size: f.size }];
  if (!segs.length || segs.some((x) => x.size > CHUNK)) return json({ error: "This file is over 20 MB, so it cannot be fetched back" }, 413);
  const total = segs.reduce((n, x) => n + x.size, 0);
  let start = 0, end = total - 1, partial = false;
  const rg = req.headers.get("range");
  if (rg) {
    const mm = /^bytes=(\d*)-(\d*)$/.exec(rg.trim());
    if (mm && (mm[1] || mm[2])) {
      if (mm[1] === "") start = Math.max(0, total - parseInt(mm[2], 10));
      else { start = parseInt(mm[1], 10); if (mm[2]) end = Math.min(end, parseInt(mm[2], 10)); }
      if (start > end || start >= total) return new Response(null, { status: 416, headers: { "content-range": "bytes */" + total } });
      partial = true;
    }
  }
  if (segs.length > MAX_STREAM_PARTS) {
    if (!rg) return json({ error: "This file is too large for one download. Use Download all parts." }, 413);
    let pos = 0, cnt = 0;
    for (const sg of segs) {
      const sEnd = pos + sg.size - 1;
      if (sEnd >= start && ++cnt === MAX_STREAM_PARTS) { end = Math.min(end, sEnd); break; }
      pos += sg.size;
    }
    partial = true;
  }
  const disp = url.searchParams.get("dl") ? "attachment" : "inline";
  const ctype = !url.searchParams.get("dl") && /^(text\/html|application\/xhtml)/i.test(f.mime) ? "text/plain; charset=utf-8" : f.mime;
  const headers = {
    "x-content-type-options": "nosniff",
    "content-type": ctype,
    "content-disposition": `${disp}; filename*=UTF-8''${encodeURIComponent(f.name)}`,
    "accept-ranges": "bytes",
    "content-length": String(end - start + 1),
    "cache-control": "private, max-age=3600",
  };
  if (partial) headers["content-range"] = `bytes ${start}-${end}/${total}`;
  return new Response(streamRange(env, segs, start, end), { status: partial ? 206 : 200, headers });
}

const worker = {
  async fetch(req, env) {
    const url = new URL(req.url);
    const path = url.pathname;

    // ---------- App (PWA) files ----------
    if (path === "/manifest.webmanifest") return new Response(MANIFEST, { headers: { "content-type": "application/manifest+json" } });
    if (path === "/sw.js") return new Response(SW_JS, { headers: { "content-type": "application/javascript; charset=utf-8", "cache-control": "no-cache" } });
    if (path === "/icon-192.png" || path === "/icon-512.png") {
      const bin = Uint8Array.from(atob(path === "/icon-192.png" ? ICON_192 : ICON_512), (c) => c.charCodeAt(0));
      return new Response(bin, { headers: { "content-type": "image/png", "cache-control": "public, max-age=86400" } });
    }

    if (path === "/social.js") return new Response(SOCIAL_JS, { headers: { "content-type": "application/javascript; charset=utf-8", "cache-control": "public, max-age=300" } });
    if (path === "/viewer.js") return new Response(VIEWER_JS, { headers: { "content-type": "application/javascript; charset=utf-8", "cache-control": "public, max-age=300" } });
    // ---------- Public share links ----------
    const sm = path.match(/^\/s\/([A-Za-z0-9]{10,40})$/);
    if (sm) {
      await ensureSchema(env);
      const sf = await env.DB.prepare("SELECT files.* FROM shares JOIN files ON files.id = shares.file_id WHERE shares.token = ? AND files.deleted = 0").bind(sm[1]).first();
      if (!sf) return new Response("This link was not found or has been removed.", { status: 404, headers: { "content-type": "text/plain; charset=utf-8" } });
      const sr = await serveFile(req, env, url, sf);
      sr.headers.set("x-robots-tag", "noindex");
      return sr;
    }

    // ---------- Intro animation files ----------
    if (path === "/intro.css") return new Response(INTRO_CSS, { headers: { "content-type": "text/css; charset=utf-8", "cache-control": "public, max-age=300" } });
    if (path === "/intro.js") return new Response(INTRO_JS, { headers: { "content-type": "application/javascript; charset=utf-8", "cache-control": "public, max-age=300" } });

    // ---------- Telegram webhook ----------
    if (path === `/webhook/${env.WEBHOOK_SECRET}` && req.method === "POST") {
      const update = await req.json();
      const msg = update.message;
      const text = (msg && msg.text) || "";
      if (/^\/photo(@\w+)?(\s|$)/i.test(text)) {
        const link = env.MINIAPP_LINK || url.origin;
        await fetch(`https://api.telegram.org/bot${env.BOT_TOKEN}/sendMessage`, {
          method: "POST",
          headers: { "content-type": "application/json" },
          body: JSON.stringify({
            chat_id: msg.chat.id,
            reply_to_message_id: msg.message_id,
            text: "📂 Open your photos, videos and files here:",
            reply_markup: { inline_keyboard: [[{ text: "Open My Files", url: link }]] },
          }),
        });
      }
      return new Response("ok");
    }

    // ---------- One-time webhook setup: /setup?key=WEBHOOK_SECRET ----------
    if (path === "/setup") {
      if (url.searchParams.get("key") !== env.WEBHOOK_SECRET) return new Response("no", { status: 403 });
      const r = await fetch(
        `https://api.telegram.org/bot${env.BOT_TOKEN}/setWebhook?url=${encodeURIComponent(
          url.origin + "/webhook/" + env.WEBHOOK_SECRET
        )}`
      );
      return new Response(await r.text());
    }

    // ---------- Auth ----------
    if (path === "/api/suggest" && req.method === "POST") {
      await ensureSchema(env);
      const b = await req.json().catch(() => ({}));
      return json({ names: await suggestNames(env, b.name) });
    }

    if (path === "/api/register" && req.method === "POST") {
      await ensureSchema(env);
      const { username, password, nickname } = await req.json().catch(() => ({}));
      if (!/^[a-zA-Z0-9_]{3,20}$/.test(username || "")) return json({ error: "Username must be 3-20 letters, numbers or _" }, 400);
      if (!password || password.length < 6) return json({ error: "Password must be at least 6 characters" }, 400);
      const exists = await env.DB.prepare("SELECT id FROM users WHERE username = ?").bind(username.toLowerCase()).first();
      if (exists) return json({ error: "This username is already taken" }, 409);
      const salt = crypto.randomUUID();
      const hash = await hashPw(password, salt);
      const res = await env.DB.prepare("INSERT INTO users (username, salt, hash, nickname) VALUES (?, ?, ?, ?)")
        .bind(username.toLowerCase(), salt, hash, String(nickname || "").trim().slice(0, 30)).run();
      const cookie = await startSession(env, res.meta.last_row_id);
      const recovery = await makeRecovery(env, res.meta.last_row_id, salt);
      return json({ ok: true, recovery }, 200, { "set-cookie": cookie });
    }

    if (path === "/api/login" && req.method === "POST") {
      const { username, password } = await req.json().catch(() => ({}));
      const u = await env.DB.prepare("SELECT * FROM users WHERE username = ?").bind((username || "").toLowerCase()).first();
      if (!u || (await hashPw(password || "", u.salt)) !== u.hash) return json({ error: "Wrong username or password" }, 401);
      if (u.blocked) return json({ error: "Your account has been blocked" }, 403);
      const cookie = await startSession(env, u.id);
      return json({ ok: true }, 200, { "set-cookie": cookie });
    }

    if (path === "/api/reset" && req.method === "POST") {
      const { username, code, password } = await req.json().catch(() => ({}));
      if (!password || password.length < 6) return json({ error: "Password must be at least 6 characters" }, 400);
      await ensureRec(env);
      const bad = () => json({ error: "Wrong username or recovery code" }, 401);
      const u = await env.DB.prepare("SELECT * FROM users WHERE username = ?").bind((username || "").toLowerCase()).first();
      if (!u) return bad();
      const r = await env.DB.prepare("SELECT hash FROM recovery WHERE user_id = ?").bind(u.id).first();
      if (!r || (await hashPw(normCode(code), u.salt + "rec")) !== r.hash) return bad();
      const salt = crypto.randomUUID();
      const hash = await hashPw(password, salt);
      await env.DB.prepare("UPDATE users SET salt = ?, hash = ? WHERE id = ?").bind(salt, hash, u.id).run();
      await env.DB.prepare("DELETE FROM sessions WHERE user_id = ?").bind(u.id).run();
      const recovery = await makeRecovery(env, u.id, salt);
      return json({ ok: true, recovery });
    }

    if (path === "/api/logout" && req.method === "POST") {
      const t = getCookie(req, "sid");
      if (t) await env.DB.prepare("DELETE FROM sessions WHERE token = ?").bind(t).run();
      return json({ ok: true }, 200, { "set-cookie": "sid=; Path=/; Max-Age=0" });
    }

    // ---------- Files (login required) ----------
    if (path.startsWith("/api/")) {
      const user = await currentUser(req, env);
      if (!user) return json({ error: "Please log in" }, 401);
      await ensureSchema(env);
      if (user.blocked) return json({ error: "Your account has been blocked" }, 403);
      const now0 = Date.now();
      if (now0 - (user.last_seen || 0) > 60000) {
        await env.DB.prepare("UPDATE users SET last_seen = ? WHERE id = ?").bind(now0, user.id).run();
        user.last_seen = now0;
      }
      const admin = isAdminName(env, user.username);
      if (path.startsWith("/api/admin/") && !admin) return json({ error: "Admins only" }, 403);

      if (path === "/api/files" && req.method === "GET") {
        await ensureParts(env);
        const files = (await env.DB.prepare(
          `SELECT id, name, size, mime, folder_id, created, ${NP_SQL}, (SELECT token FROM shares WHERE shares.file_id = files.id) AS sh FROM files WHERE user_id = ? AND deleted = 0 ORDER BY id DESC`
        ).bind(user.id).all()).results;
        const folders = (await env.DB.prepare("SELECT id, parent_id, name FROM folders WHERE user_id = ? ORDER BY name COLLATE NOCASE").bind(user.id).all()).results;
        const used = (await env.DB.prepare("SELECT COALESCE(SUM(size), 0) AS s FROM files WHERE user_id = ?").bind(user.id).first()).s;
        return json({ username: user.username, files, folders, used, quota: (parseFloat(env.QUOTA_GB) || 10) * 1073741824 });
      }

      if (path === "/api/trash" && req.method === "GET") {
        await ensureParts(env);
        const old = (await env.DB.prepare("SELECT id FROM files WHERE user_id = ? AND deleted = 1 AND deleted_at > 0 AND deleted_at < ?").bind(user.id, Date.now() - 30 * 86400000).all()).results.map((r) => r.id);
        await purgeFiles(env, user.id, old);
        const files = (await env.DB.prepare(
          `SELECT id, name, size, mime, deleted_at, ${NP_SQL} FROM files WHERE user_id = ? AND deleted = 1 ORDER BY deleted_at DESC`
        ).bind(user.id).all()).results;
        return json({ files });
      }

      if (path === "/api/folder" && req.method === "POST") {
        const b = await req.json().catch(() => ({}));
        const name = String(b.name || "").trim().slice(0, 60);
        if (!name) return json({ error: "Enter a folder name" }, 400);
        const parent = await folderOf(env, user.id, b.parent);
        const r = await env.DB.prepare("INSERT INTO folders (user_id, parent_id, name, created) VALUES (?, ?, ?, ?)").bind(user.id, parent, name, Date.now()).run();
        return json({ ok: true, id: r.meta.last_row_id });
      }
      if (path === "/api/folder/rename" && req.method === "POST") {
        const b = await req.json().catch(() => ({}));
        const name = String(b.name || "").trim().slice(0, 60);
        if (!name) return json({ error: "Enter a folder name" }, 400);
        await env.DB.prepare("UPDATE folders SET name = ? WHERE id = ? AND user_id = ?").bind(name, parseInt(b.id, 10), user.id).run();
        return json({ ok: true });
      }
      if (path === "/api/folder/delete" && req.method === "POST") {
        const b = await req.json().catch(() => ({}));
        const id = await folderOf(env, user.id, b.id);
        if (!id) return json({ error: "Folder not found" }, 404);
        const all = await descendants(env, user.id, id);
        await env.DB.prepare(`UPDATE files SET deleted = 1, deleted_at = ?, folder_id = 0 WHERE user_id = ? AND deleted = 0 AND folder_id IN (${qs(all)})`).bind(Date.now(), user.id, ...all).run();
        await env.DB.prepare(`DELETE FROM folders WHERE user_id = ? AND id IN (${qs(all)})`).bind(user.id, ...all).run();
        return json({ ok: true });
      }
      if (path === "/api/move" && req.method === "POST") {
        const b = await req.json().catch(() => ({}));
        const to = await folderOf(env, user.id, b.to);
        const fl = ids(b.files), dl = ids(b.folders);
        if (fl.length) await env.DB.prepare(`UPDATE files SET folder_id = ? WHERE user_id = ? AND id IN (${qs(fl)})`).bind(to, user.id, ...fl).run();
        for (const d of dl) {
          const sub = await descendants(env, user.id, d);
          if (d === to || sub.includes(to)) return json({ error: "You cannot move a folder into itself" }, 400);
          await env.DB.prepare("UPDATE folders SET parent_id = ? WHERE id = ? AND user_id = ?").bind(to, d, user.id).run();
        }
        return json({ ok: true });
      }
      if (path === "/api/trash/add" && req.method === "POST") {
        const b = await req.json().catch(() => ({}));
        const fl = ids(b.ids);
        if (fl.length) {
          await env.DB.prepare(`UPDATE files SET deleted = 1, deleted_at = ? WHERE user_id = ? AND id IN (${qs(fl)})`).bind(Date.now(), user.id, ...fl).run();
          await env.DB.prepare(`DELETE FROM shares WHERE user_id = ? AND file_id IN (${qs(fl)})`).bind(user.id, ...fl).run();
        }
        return json({ ok: true });
      }
      if (path === "/api/restore" && req.method === "POST") {
        const b = await req.json().catch(() => ({}));
        const fl = ids(b.ids);
        if (fl.length) await env.DB.prepare(
          `UPDATE files SET deleted = 0, deleted_at = 0, folder_id = CASE WHEN folder_id IN (SELECT id FROM folders WHERE user_id = ?) THEN folder_id ELSE 0 END WHERE user_id = ? AND id IN (${qs(fl)})`
        ).bind(user.id, user.id, ...fl).run();
        return json({ ok: true });
      }
      if (path === "/api/purge" && req.method === "POST") {
        const b = await req.json().catch(() => ({}));
        let fl = ids(b.ids);
        if (b.all) fl = (await env.DB.prepare("SELECT id FROM files WHERE user_id = ? AND deleted = 1").bind(user.id).all()).results.map((r) => r.id);
        else fl = (await env.DB.prepare(`SELECT id FROM files WHERE user_id = ? AND deleted = 1 AND id IN (${qs(fl.length ? fl : [0])})`).bind(user.id, ...(fl.length ? fl : [0])).all()).results.map((r) => r.id);
        await purgeFiles(env, user.id, fl);
        return json({ ok: true });
      }
      if (path === "/api/share" && req.method === "POST") {
        const b = await req.json().catch(() => ({}));
        const f = await env.DB.prepare("SELECT id FROM files WHERE id = ? AND user_id = ? AND deleted = 0").bind(parseInt(b.id, 10), user.id).first();
        if (!f) return json({ error: "File not found" }, 404);
        let t = await env.DB.prepare("SELECT token FROM shares WHERE file_id = ?").bind(f.id).first();
        if (!t) {
          const A = "abcdefghijkmnpqrstuvwxyz23456789", rb = crypto.getRandomValues(new Uint8Array(22));
          let token = "";
          for (const x of rb) token += A[x % 32];
          await env.DB.prepare("INSERT INTO shares (token, file_id, user_id, created) VALUES (?, ?, ?, ?)").bind(token, f.id, user.id, Date.now()).run();
          t = { token };
        }
        return json({ ok: true, token: t.token });
      }
      if (path === "/api/unshare" && req.method === "POST") {
        const b = await req.json().catch(() => ({}));
        await env.DB.prepare("DELETE FROM shares WHERE file_id = ? AND user_id = ?").bind(parseInt(b.id, 10), user.id).run();
        return json({ ok: true });
      }

      if (path === "/api/upload" && req.method === "POST") {
        const form = await req.formData();
        const file = form.get("file");
        const fid = await folderOf(env, user.id, form.get("folder"));
        if (!file || typeof file === "string") return json({ error: "No file received" }, 400);
        if (file.size > MAX_SIZE) return json({ error: "File is larger than 50 MB" }, 400);
        const fd = new FormData();
        fd.append("chat_id", env.CHANNEL_ID);
        fd.append("document", file, file.name);
        fd.append("caption", "user:" + user.username);
        const r = await tg(env, "sendDocument", fd);
        const data = await r.json();
        if (!data.ok) return json({ error: "Telegram error: " + data.description }, 502);
        const d = fileOf(data.result);
        if (!d) return json({ error: "Telegram did not return a file" }, 502);
        await env.DB.prepare(
          "INSERT INTO files (user_id, file_id, name, size, mime, created, folder_id) VALUES (?, ?, ?, ?, ?, ?, ?)"
        ).bind(user.id, d.file_id, file.name, file.size, file.type || "application/octet-stream", Date.now(), fid).run();
        return json({ ok: true });
      }

      if (path === "/api/upload-part" && req.method === "POST") {
        const form = await req.formData();
        const file = form.get("file");
        const uid = String(form.get("uid") || "");
        const idx = parseInt(form.get("idx"), 10);
        const total = parseInt(form.get("total"), 10);
        const name = String(form.get("name") || "file").slice(0, 200);
        const mime = String(form.get("mime") || "application/octet-stream").slice(0, 100);
        if (!file || typeof file === "string" || !/^[A-Za-z0-9-]{8,64}$/.test(uid)) return json({ error: "Bad upload" }, 400);
        if (!(total >= 2 && total <= Math.ceil(MAX_TOTAL / (18 * 1024 * 1024))) || !(idx >= 0 && idx < total)) return json({ error: "Bad part number" }, 400);
        if (file.size > CHUNK) return json({ error: "Part is too large" }, 400);
        await ensureParts(env);
        const fd = new FormData();
        fd.append("chat_id", env.CHANNEL_ID);
        fd.append("document", file, name + ".part" + (idx + 1));
        fd.append("caption", "user:" + user.username + " part " + (idx + 1) + "/" + total);
        // one Telegram topic (folder) per big file; falls back to plain messages if Topics are off
        let thread = 0;
        const trow = await env.DB.prepare("SELECT file_id FROM parts WHERE upload_id = ? AND user_id = ? AND idx = -1").bind(uid, user.id).first();
        if (trow) thread = parseInt(trow.file_id.slice(6), 10) || 0;
        else {
          try {
            const t = await (await fetch(`https://api.telegram.org/bot${env.BOT_TOKEN}/createForumTopic`, {
              method: "POST",
              headers: { "content-type": "application/json" },
              body: JSON.stringify({ chat_id: env.CHANNEL_ID, name: ("📁 " + name).slice(0, 120) }),
            })).json();
            if (t.ok) thread = t.result.message_thread_id;
          } catch (e) {}
          await env.DB.prepare("INSERT OR REPLACE INTO parts (upload_id, user_id, idx, file_id, size) VALUES (?, ?, -1, ?, 0)")
            .bind(uid, user.id, "topic:" + thread).run();
        }
        if (thread) fd.append("message_thread_id", String(thread));
        const data = await sendDoc(env, fd);
        if (!data.ok) return json({ error: "Telegram error: " + data.description }, 502);
        const pf = fileOf(data.result);
        if (!pf) return json({ error: "Telegram did not return a file" }, 502);
        await env.DB.prepare("INSERT OR REPLACE INTO parts (upload_id, user_id, idx, file_id, size) VALUES (?, ?, ?, ?, ?)")
          .bind(uid, user.id, idx, pf.file_id, file.size).run();
        if (idx === total - 1) {
          const agg = await env.DB.prepare("SELECT COUNT(*) AS n, SUM(size) AS s FROM parts WHERE upload_id = ? AND user_id = ? AND idx >= 0").bind(uid, user.id).first();
          if (agg.n !== total) return json({ error: "Some parts are missing, please upload again" }, 400);
          if (agg.s > MAX_TOTAL) return json({ error: "File is larger than 2 GB" }, 400);
          await env.DB.prepare("INSERT INTO files (user_id, file_id, name, size, mime, created, folder_id) VALUES (?, ?, ?, ?, ?, ?, ?)")
            .bind(user.id, "parts:" + uid, name, agg.s, mime, Date.now(), await folderOf(env, user.id, form.get("folder"))).run();
        }
        return json({ ok: true });
      }

      const pm = path.match(/^\/api\/file\/(\d+)\/(parts|part\/(\d+))$/);
      if (pm && req.method === "GET") {
        const f = await env.DB.prepare("SELECT * FROM files WHERE id = ? AND user_id = ?").bind(pm[1], user.id).first();
        if (!f || !f.file_id.startsWith("parts:")) return json({ error: "Not found" }, 404);
        await ensureParts(env);
        const uid = f.file_id.slice(6);
        if (pm[2] === "parts") {
          const { results } = await env.DB.prepare("SELECT idx, size FROM parts WHERE upload_id = ? AND user_id = ? AND idx >= 0 ORDER BY idx").bind(uid, user.id).all();
          return json({ parts: results.map((r) => ({ n: r.idx + 1, size: r.size })) });
        }
        const n = parseInt(pm[3], 10);
        const seg = await env.DB.prepare("SELECT file_id, size FROM parts WHERE upload_id = ? AND user_id = ? AND idx = ?").bind(uid, user.id, n - 1).first();
        if (!seg) return json({ error: "Not found" }, 404);
        const pname = f.name + ".part" + String(n).padStart(3, "0");
        return new Response(streamRange(env, [seg], 0, seg.size - 1), {
          headers: {
            "content-type": "application/octet-stream",
            "content-disposition": `attachment; filename*=UTF-8''${encodeURIComponent(pname)}`,
            "content-length": String(seg.size),
          },
        });
      }

      const m = path.match(/^\/api\/file\/(\d+)$/);
      if (m && req.method === "GET") {
        const f = await env.DB.prepare("SELECT * FROM files WHERE id = ? AND user_id = ?").bind(m[1], user.id).first();
        if (!f) return json({ error: "Not found" }, 404);
        return serveFile(req, env, url, f);
      }

      if (m && req.method === "DELETE") {
        await env.DB.prepare("UPDATE files SET deleted = 1, deleted_at = ? WHERE id = ? AND user_id = ?").bind(Date.now(), m[1], user.id).run();
        await env.DB.prepare("DELETE FROM shares WHERE file_id = ? AND user_id = ?").bind(m[1], user.id).run();
        return json({ ok: true });
      }
      if (path === "/api/me" && req.method === "GET") {
        const u = await env.DB.prepare("SELECT * FROM users WHERE id = ?").bind(user.id).first();
        const fw = (await env.DB.prepare("SELECT COUNT(*) AS n FROM follows WHERE followee_id = ?").bind(user.id).first()).n + (await ghostCount(env, user.id));
        const fg = (await env.DB.prepare("SELECT COUNT(*) AS n FROM follows WHERE follower_id = ?").bind(user.id).first()).n;
        return json({ ...profileOf(u, env), followers: fw, following: fg });
      }
      if (path === "/api/me" && req.method === "POST") {
        const b = await req.json().catch(() => ({}));
        if (typeof b.nickname === "string") {
          const n = b.nickname.trim().slice(0, 30);
          if (!n) return json({ error: "Name cannot be empty" }, 400);
          await env.DB.prepare("UPDATE users SET nickname = ? WHERE id = ?").bind(n, user.id).run();
        }
        if (typeof b.bio === "string") await env.DB.prepare("UPDATE users SET bio = ? WHERE id = ?").bind(b.bio.trim().slice(0, 120), user.id).run();
        if (b.hide_online !== undefined) await env.DB.prepare("UPDATE users SET hide_online = ? WHERE id = ?").bind(b.hide_online ? 1 : 0, user.id).run();
        if (b.no_dm !== undefined) await env.DB.prepare("UPDATE users SET no_dm = ? WHERE id = ?").bind(b.no_dm ? 1 : 0, user.id).run();
        return json(profileOf(await env.DB.prepare("SELECT * FROM users WHERE id = ?").bind(user.id).first(), env));
      }
      if (path === "/api/username" && req.method === "POST") {
        const b = await req.json().catch(() => ({}));
        const nu = String(b.username || "").toLowerCase();
        if (!/^[a-z0-9_]{3,20}$/.test(nu)) return json({ error: "Username must be 3-20 letters, numbers or _" }, 400);
        const u = await env.DB.prepare("SELECT * FROM users WHERE id = ?").bind(user.id).first();
        if ((await hashPw(b.password || "", u.salt)) !== u.hash) return json({ error: "Wrong password" }, 401);
        if (nu !== u.username && (await env.DB.prepare("SELECT id FROM users WHERE username = ?").bind(nu).first())) return json({ error: "This username is already taken" }, 409);
        await env.DB.prepare("UPDATE users SET username = ? WHERE id = ?").bind(nu, user.id).run();
        return json(profileOf(await env.DB.prepare("SELECT * FROM users WHERE id = ?").bind(user.id).first(), env));
      }
      if (path === "/api/avatar" && req.method === "POST") {
        const form = await req.formData();
        const file = form.get("file");
        if (!file || typeof file === "string" || file.size > 3 * 1024 * 1024) return json({ error: "Photo must be under 3 MB" }, 400);
        const fd = new FormData();
        fd.append("chat_id", env.CHANNEL_ID);
        fd.append("document", file, "avatar.jpg");
        fd.append("caption", "avatar:" + user.username);
        const data = await sendDoc(env, fd);
        const pf = data.ok ? fileOf(data.result) : null;
        if (!pf) return json({ error: "Telegram error: " + (data.description || "no file") }, 502);
        await env.DB.prepare("UPDATE users SET avatar = ? WHERE id = ?").bind(pf.file_id, user.id).run();
        return json({ ok: true });
      }
      const am = path.match(/^\/api\/avatar\/(\d+)$/);
      if (am && req.method === "GET") {
        const u = await env.DB.prepare("SELECT avatar FROM users WHERE id = ?").bind(am[1]).first();
        if (!u || !u.avatar) return new Response("", { status: 404 });
        const info = await (await fetch(`https://api.telegram.org/bot${env.BOT_TOKEN}/getFile?file_id=${u.avatar}`)).json();
        if (!info.ok) return new Response("", { status: 404 });
        const r = await fetch(`https://api.telegram.org/file/bot${env.BOT_TOKEN}/${info.result.file_path}`);
        return new Response(r.body, { headers: { "content-type": "image/jpeg", "cache-control": "private, max-age=86400", "x-content-type-options": "nosniff" } });
      }
      if (path === "/api/unread" && req.method === "GET") {
        const r = await env.DB.prepare(`SELECT COUNT(*) AS n FROM msgs m WHERE ${UNREAD_WHERE}`).bind(user.id, user.id, user.id, user.id, user.id).first();
        return json({ n: r.n });
      }
      if (path === "/api/search" && req.method === "GET") {
        const q = (url.searchParams.get("q") || "").replace(/[%_]/g, "").trim().slice(0, 30);
        const base = "SELECT * FROM users WHERE blocked = 0 AND id != ?";
        const rows = q
          ? (await env.DB.prepare(`${base} AND (username LIKE ? OR nickname LIKE ?) ORDER BY (username LIKE ?) DESC, last_seen DESC LIMIT 30`).bind(user.id, q + "%", "%" + q + "%", q + "%").all()).results
          : (await env.DB.prepare(`${base} ORDER BY last_seen DESC, id DESC LIMIT 40`).bind(user.id).all()).results;
        const fol = new Set((await env.DB.prepare("SELECT followee_id FROM follows WHERE follower_id = ?").bind(user.id).all()).results.map((r) => r.followee_id));
        const users = rows.map((u) => ({ ...pubUser(u), isFollowing: fol.has(u.id) }));
        return json({ users, online: q ? [] : users.filter((u) => u.online) });
      }
      const um = path.match(/^\/api\/user\/(\d+)$/);
      if (um && req.method === "GET") {
        const u = await env.DB.prepare("SELECT * FROM users WHERE id = ?").bind(um[1]).first();
        if (!u || (u.blocked && !admin)) return json({ error: "User not found" }, 404);
        const one = async (sql, ...b) => (await env.DB.prepare(sql).bind(...b).first()).n;
        return json({
          ...pubUser(u),
          followers: (await one("SELECT COUNT(*) AS n FROM follows WHERE followee_id = ?", u.id)) + (await ghostCount(env, u.id)),
          following: await one("SELECT COUNT(*) AS n FROM follows WHERE follower_id = ?", u.id),
          isFollowing: (await one("SELECT COUNT(*) AS n FROM follows WHERE follower_id = ? AND followee_id = ?", user.id, u.id)) > 0,
          self: u.id === user.id,
          canMsg: u.id !== user.id && !u.blocked && (!u.no_dm || admin),
        });
      }
      if (path === "/api/follow" && req.method === "POST") {
        const b = await req.json().catch(() => ({}));
        const id = parseInt(b.id, 10);
        const t = await env.DB.prepare("SELECT id, blocked FROM users WHERE id = ?").bind(id).first();
        if (!t || t.blocked || id === user.id) return json({ error: "User not found" }, 404);
        if (b.on) await env.DB.prepare("INSERT OR IGNORE INTO follows (follower_id, followee_id, created) VALUES (?, ?, ?)").bind(user.id, id, Date.now()).run();
        else await env.DB.prepare("DELETE FROM follows WHERE follower_id = ? AND followee_id = ?").bind(user.id, id).run();
        return json({ ok: true });
      }
      if (path === "/api/follows" && req.method === "GET") {
        const id = parseInt(url.searchParams.get("id"), 10);
        const t = url.searchParams.get("t") === "following" ? "following" : "followers";
        const sql = t === "followers"
          ? "SELECT u.*, f.created AS fcreated FROM follows f JOIN users u ON u.id = f.follower_id WHERE f.followee_id = ? AND u.blocked = 0 ORDER BY f.created DESC LIMIT 300"
          : "SELECT u.*, f.created AS fcreated FROM follows f JOIN users u ON u.id = f.followee_id WHERE f.follower_id = ? AND u.blocked = 0 ORDER BY f.created DESC LIMIT 300";
        const rows = (await env.DB.prepare(sql).bind(id).all()).results;
        const fol = new Set((await env.DB.prepare("SELECT followee_id FROM follows WHERE follower_id = ?").bind(user.id).all()).results.map((r) => r.followee_id));
        let list = rows.map((u) => ({ ...pubUser(u), isFollowing: fol.has(u.id), t: u.fcreated }));
        if (t === "followers") {
          const gh = (await env.DB.prepare("SELECT * FROM ghosts WHERE target_id = ? ORDER BY created DESC LIMIT 300").bind(id).all()).results;
          list = list.concat(gh.map((g) => ({ id: -g.id, username: g.username, nickname: g.name, avatar: false, bio: "", online: false, seen: 0, isFollowing: false, ghost: true, t: g.created })));
          list.sort((x, y) => y.t - x.t);
          list = list.slice(0, 300);
        }
        return json({ users: list });
      }
      if (path === "/api/follower/remove" && req.method === "POST") {
        const b = await req.json().catch(() => ({}));
        await env.DB.prepare("DELETE FROM follows WHERE followee_id = ? AND follower_id = ?").bind(user.id, parseInt(b.id, 10)).run();
        return json({ ok: true });
      }

      if (path === "/api/chats" && req.method === "GET") {
        const me = user.id;
        const last = (await env.DB.prepare("SELECT m.* FROM msgs m JOIN (SELECT kind, a, b, MAX(id) AS mid FROM msgs WHERE (kind = 'u' AND (a = ? OR b = ?)) OR (kind = 'g' AND a IN (SELECT group_id FROM group_members WHERE user_id = ?)) GROUP BY kind, a, b) t ON m.id = t.mid ORDER BY m.id DESC").bind(me, me, me).all()).results;
        const un = (await env.DB.prepare(`SELECT m.kind, m.a, m.b, COUNT(*) AS n FROM msgs m WHERE ${UNREAD_WHERE} GROUP BY m.kind, m.a, m.b`).bind(me, me, me, me, me).all()).results;
        const groups = (await env.DB.prepare("SELECT g.id, g.name, g.created FROM chat_groups g JOIN group_members gm ON gm.group_id = g.id WHERE gm.user_id = ?").bind(me).all()).results;
        const peers = [...new Set(last.filter((m) => m.kind === "u").map((m) => (m.a === me ? m.b : m.a)))];
        const pu = peers.length ? (await env.DB.prepare(`SELECT * FROM users WHERE id IN (${qs(peers)})`).bind(...peers).all()).results : [];
        const pm = Object.fromEntries(pu.map((u) => [u.id, pubUser(u)]));
        const uc = (k, a, b) => (un.find((x) => x.kind === k && x.a === a && x.b === b) || {}).n || 0;
        const sum = (m) => ({ body: m.del ? "" : m.body, file: m.del ? "" : m.fname, del: m.del, s: m.sender_id, t: m.created });
        const out = [];
        for (const m of last) {
          if (m.kind === "u") {
            const pid = m.a === me ? m.b : m.a;
            if (pm[pid]) out.push({ kind: "u", id: pid, user: pm[pid], last: sum(m), unread: uc("u", m.a, m.b) });
          } else {
            const g = groups.find((x) => x.id === m.a);
            if (g) out.push({ kind: "g", id: g.id, name: g.name, last: sum(m), unread: uc("g", m.a, 0) });
          }
        }
        for (const g of groups) if (!out.find((o) => o.kind === "g" && o.id === g.id)) out.push({ kind: "g", id: g.id, name: g.name, last: null, unread: 0 });
        return json({ chats: out });
      }
      if (path === "/api/chat" && req.method === "GET") {
        const kind = url.searchParams.get("kind") === "g" ? "g" : "u";
        const id = parseInt(url.searchParams.get("id"), 10), after = parseInt(url.searchParams.get("after"), 10) || 0, me = user.id;
        if (!id) return json({ error: "Bad chat" }, 400);
        const k = chatKey(me, kind, id);
        const extra = {};
        if (kind === "g") {
          if (!(await inGroup(env, me, id))) return json({ error: "You are not in this group" }, 403);
          const g = await env.DB.prepare("SELECT id, name FROM chat_groups WHERE id = ?").bind(id).first();
          const cnt = (await env.DB.prepare("SELECT COUNT(*) AS n FROM group_members WHERE group_id = ?").bind(id).first()).n;
          extra.group = { id, name: g ? g.name : "Group", count: cnt };
        } else {
          const pu = await env.DB.prepare("SELECT * FROM users WHERE id = ?").bind(id).first();
          if (!pu || pu.blocked) return json({ error: "User not found" }, 404);
          extra.peer = pubUser(pu);
        }
        const rows = after > 0
          ? (await env.DB.prepare("SELECT * FROM msgs WHERE kind = ? AND a = ? AND b = ? AND id > ? ORDER BY id LIMIT 100").bind(k.kind, k.a, k.b, after).all()).results
          : (await env.DB.prepare("SELECT * FROM (SELECT * FROM msgs WHERE kind = ? AND a = ? AND b = ? ORDER BY id DESC LIMIT 60) ORDER BY id").bind(k.kind, k.a, k.b).all()).results;
        const sids = [...new Set(rows.map((m) => m.sender_id))];
        const su = sids.length ? (await env.DB.prepare(`SELECT * FROM users WHERE id IN (${qs(sids)})`).bind(...sids).all()).results : [];
        const users = Object.fromEntries(su.map((u) => [u.id, pubUser(u)]));
        if (rows.length) await env.DB.prepare("INSERT OR REPLACE INTO reads (user_id, kind, a, b, last_id) VALUES (?, ?, ?, ?, ?)").bind(me, k.kind, k.a, k.b, rows[rows.length - 1].id).run();
        let gone = [], peerRead = 0;
        if (after > 0) gone = (await env.DB.prepare("SELECT id FROM msgs WHERE kind = ? AND a = ? AND b = ? AND del = 1 AND id <= ? AND id > ?").bind(k.kind, k.a, k.b, after, after - 120).all()).results.map((r) => r.id);
        if (kind === "u") {
          const pr = await env.DB.prepare("SELECT last_id FROM reads WHERE user_id = ? AND kind = 'u' AND a = ? AND b = ?").bind(id, k.a, k.b).first();
          peerRead = pr ? pr.last_id : 0;
        }
        return json({ ...extra, users, gone, peerRead, msgs: rows.map((m) => ({ id: m.id, s: m.sender_id, body: m.del ? "" : m.body, t: m.created, d: m.del ? 1 : 0, f: m.file_id && !m.del ? { name: m.fname, size: m.fsize, mime: m.fmime } : null })) });
      }
      if (path === "/api/send" && req.method === "POST") {
        const b = await req.json().catch(() => ({}));
        const kind = b.kind === "g" ? "g" : "u", id = parseInt(b.id, 10), me = user.id;
        const body = String(b.body || "").trim().slice(0, 2000);
        let f = null;
        if (b.file) {
          f = await env.DB.prepare("SELECT id, name, size, mime FROM files WHERE id = ? AND user_id = ? AND deleted = 0").bind(parseInt(b.file, 10), me).first();
          if (!f) return json({ error: "File not found" }, 404);
        }
        if (!body && !f) return json({ error: "Write a message" }, 400);
        const k = chatKey(me, kind, id);
        let gname = "";
        if (kind === "g") {
          if (!(await inGroup(env, me, id))) return json({ error: "You are not in this group" }, 403);
          gname = ((await env.DB.prepare("SELECT name FROM chat_groups WHERE id = ?").bind(id).first()) || {}).name || "";
        } else {
          const pu = await env.DB.prepare("SELECT * FROM users WHERE id = ?").bind(id).first();
          if (!pu || pu.blocked || pu.id === me) return json({ error: "User not found" }, 404);
          if (pu.no_dm && !admin) return json({ error: "This person is not accepting messages" }, 403);
        }
        const r = await env.DB.prepare("INSERT INTO msgs (kind, a, b, sender_id, body, file_id, fname, fsize, fmime, created) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)")
          .bind(k.kind, k.a, k.b, me, body, f ? f.id : 0, f ? f.name : "", f ? f.size : 0, f ? f.mime : "", Date.now()).run();
        if (kind === "g") await tgBackup(env, `[${gname}] ${user.nickname || user.username}: ${body}${f ? " 📎 " + f.name : ""}`);
        return json({ ok: true, id: r.meta.last_row_id });
      }
      if (path === "/api/msg/unsend" && req.method === "POST") {
        const b = await req.json().catch(() => ({}));
        const m = await env.DB.prepare("SELECT * FROM msgs WHERE id = ?").bind(parseInt(b.id, 10)).first();
        if (!m || !(await canSee(env, user.id, m))) return json({ error: "Not found" }, 404);
        if (m.sender_id !== user.id && !(admin && m.kind === "g")) return json({ error: "You can only unsend your own messages" }, 403);
        await env.DB.prepare("UPDATE msgs SET del = 1, body = '', file_id = 0, fname = '', fsize = 0, fmime = '' WHERE id = ?").bind(m.id).run();
        return json({ ok: true });
      }
      const fm = path.match(/^\/api\/mfile\/(\d+)$/);
      if (fm && req.method === "GET") {
        const m = await env.DB.prepare("SELECT * FROM msgs WHERE id = ?").bind(fm[1]).first();
        if (!m || !m.file_id || !(await canSee(env, user.id, m))) return json({ error: "Not found" }, 404);
        const f = await env.DB.prepare("SELECT * FROM files WHERE id = ? AND deleted = 0").bind(m.file_id).first();
        if (!f) return json({ error: "This file is no longer available" }, 404);
        return serveFile(req, env, url, f);
      }
      if (path === "/api/msg/save" && req.method === "POST") {
        const b = await req.json().catch(() => ({}));
        const m = await env.DB.prepare("SELECT * FROM msgs WHERE id = ?").bind(parseInt(b.id, 10)).first();
        if (!m || !m.file_id || !(await canSee(env, user.id, m))) return json({ error: "Not found" }, 404);
        const f = await env.DB.prepare("SELECT * FROM files WHERE id = ? AND deleted = 0").bind(m.file_id).first();
        if (!f) return json({ error: "This file is no longer available" }, 404);
        let fid = f.file_id;
        if (fid.startsWith("parts:")) {
          await ensureParts(env);
          const nu = crypto.randomUUID();
          await env.DB.prepare("INSERT INTO parts (upload_id, user_id, idx, file_id, size) SELECT ?, ?, idx, file_id, size FROM parts WHERE upload_id = ? AND user_id = ?").bind(nu, user.id, fid.slice(6), f.user_id).run();
          fid = "parts:" + nu;
        }
        await env.DB.prepare("INSERT INTO files (user_id, file_id, name, size, mime, created, folder_id) VALUES (?, ?, ?, ?, ?, ?, 0)").bind(user.id, fid, f.name, f.size, f.mime, Date.now()).run();
        return json({ ok: true });
      }

      if (path === "/api/admin/users" && req.method === "GET") {
        const rows = (await env.DB.prepare("SELECT id, username, nickname, avatar != '' AS avatar, fake, blocked, last_seen, (SELECT COUNT(*) FROM follows WHERE followee_id = users.id) + (SELECT COUNT(*) FROM ghosts WHERE target_id = users.id) AS fc FROM users ORDER BY id DESC LIMIT 1000").all()).results;
        return json({ users: rows.map((u) => ({ ...u, nickname: u.nickname || u.username, avatar: !!u.avatar, admin: isAdminName(env, u.username) })) });
      }
      if (path === "/api/admin/block" && req.method === "POST") {
        const b = await req.json().catch(() => ({}));
        const t = await env.DB.prepare("SELECT id, username FROM users WHERE id = ?").bind(parseInt(b.id, 10)).first();
        if (!t) return json({ error: "User not found" }, 404);
        if (isAdminName(env, t.username)) return json({ error: "You cannot block the admin" }, 400);
        await env.DB.prepare("UPDATE users SET blocked = ? WHERE id = ?").bind(b.on ? 1 : 0, t.id).run();
        if (b.on) await env.DB.prepare("DELETE FROM sessions WHERE user_id = ?").bind(t.id).run();
        return json({ ok: true });
      }
      if (path === "/api/admin/fake" && req.method === "POST") {
        const form = await req.formData();
        const nick = String(form.get("nickname") || "").trim().slice(0, 30);
        if (!nick) return json({ error: "Enter a name" }, 400);
        const uname = await freeUsername(env, cleanUser(form.get("username")) || cleanUser(nick));
        const r = await env.DB.prepare("INSERT INTO users (username, salt, hash, nickname, bio, fake) VALUES (?, ?, '!', ?, ?, 1)").bind(uname, crypto.randomUUID(), nick, String(form.get("bio") || "").trim().slice(0, 120)).run();
        const file = form.get("file");
        if (file && typeof file !== "string" && file.size <= 3 * 1024 * 1024) {
          const fd = new FormData();
          fd.append("chat_id", env.CHANNEL_ID);
          fd.append("document", file, "avatar.jpg");
          fd.append("caption", "avatar:" + uname);
          const data = await sendDoc(env, fd);
          const pf = data.ok ? fileOf(data.result) : null;
          if (pf) await env.DB.prepare("UPDATE users SET avatar = ? WHERE id = ?").bind(pf.file_id, r.meta.last_row_id).run();
        }
        return json({ ok: true, id: r.meta.last_row_id, username: uname });
      }
      if (path === "/api/admin/fake/gen" && req.method === "POST") {
        const b = await req.json().catch(() => ({}));
        const n = Math.max(0, Math.min(50, parseInt(b.n, 10) || 0));
        let made = 0;
        for (let i = 0; i < n; i++) {
          const f = FIRST[Math.floor(Math.random() * FIRST.length)], l = LAST[Math.floor(Math.random() * LAST.length)];
          const uname = await freeUsername(env, (f + "_" + l).toLowerCase());
          await env.DB.prepare("INSERT INTO users (username, salt, hash, nickname, fake) VALUES (?, ?, '!', ?, 1)").bind(uname, crypto.randomUUID(), f + " " + l).run();
          made++;
        }
        return json({ ok: true, made });
      }
      if (path === "/api/admin/followers" && req.method === "POST") {
        const b = await req.json().catch(() => ({}));
        const t = parseInt(b.target, 10);
        if (!(await env.DB.prepare("SELECT id FROM users WHERE id = ?").bind(t).first())) return json({ error: "User not found" }, 404);
        if (b.remove) {
          if (b.all) { await env.DB.prepare("DELETE FROM follows WHERE followee_id = ?").bind(t).run(); await env.DB.prepare("DELETE FROM ghosts WHERE target_id = ?").bind(t).run(); }
          else { const l = ids(b.ids); if (l.length) await env.DB.prepare(`DELETE FROM follows WHERE followee_id = ? AND follower_id IN (${qs(l)})`).bind(t, ...l).run(); }
          return json({ ok: true });
        }
        let list = ids(b.ids).filter((x) => x !== t);
        if (!list.length && b.count) {
          const n = Math.min(500, parseInt(b.count, 10) || 0);
          const have = new Set((await env.DB.prepare("SELECT name FROM ghosts WHERE target_id = ?").bind(t).all()).results.map((r) => r.name));
          const gen = ghostNames(n, have);
          for (let i = 0; i < gen.length; i += 40) {
            await env.DB.batch(gen.slice(i, i + 40).map((g) => env.DB.prepare("INSERT INTO ghosts (target_id, name, username, created) VALUES (?, ?, ?, ?)").bind(t, g.name, g.username, Date.now() - Math.floor(Math.random() * 30 * 86400000))));
          }
          return json({ ok: true, added: gen.length });
        }
        const short = false;
        for (let i = 0; i < list.length; i += 40) {
          await env.DB.batch(list.slice(i, i + 40).map((id) => env.DB.prepare("INSERT OR IGNORE INTO follows (follower_id, followee_id, created) VALUES (?, ?, ?)").bind(id, t, Date.now() - Math.floor(Math.random() * 20 * 86400000))));
        }
        return json({ ok: true, added: list.length, short });
      }
      if (path === "/api/admin/groups" && req.method === "GET") {
        const gs = (await env.DB.prepare("SELECT id, name FROM chat_groups ORDER BY id DESC").all()).results;
        const ms = (await env.DB.prepare("SELECT group_id, user_id FROM group_members").all()).results;
        return json({ groups: gs.map((g) => ({ ...g, members: ms.filter((m) => m.group_id === g.id).map((m) => m.user_id) })) });
      }
      if (path === "/api/admin/group" && req.method === "POST") {
        const b = await req.json().catch(() => ({}));
        const name = String(b.name || "").trim().slice(0, 40);
        if (!name) return json({ error: "Enter a group name" }, 400);
        let gid = parseInt(b.id, 10) || 0;
        if (gid) await env.DB.prepare("UPDATE chat_groups SET name = ? WHERE id = ?").bind(name, gid).run();
        else gid = (await env.DB.prepare("INSERT INTO chat_groups (name, created) VALUES (?, ?)").bind(name, Date.now()).run()).meta.last_row_id;
        const mem = ids(b.members);
        await env.DB.prepare("DELETE FROM group_members WHERE group_id = ?").bind(gid).run();
        for (let i = 0; i < mem.length; i += 40) await env.DB.batch(mem.slice(i, i + 40).map((u) => env.DB.prepare("INSERT OR IGNORE INTO group_members (group_id, user_id) VALUES (?, ?)").bind(gid, u)));
        return json({ ok: true, id: gid });
      }
      if (path === "/api/admin/group/delete" && req.method === "POST") {
        const b = await req.json().catch(() => ({}));
        const gid = parseInt(b.id, 10);
        await env.DB.prepare("DELETE FROM msgs WHERE kind = 'g' AND a = ?").bind(gid).run();
        await env.DB.prepare("DELETE FROM group_members WHERE group_id = ?").bind(gid).run();
        await env.DB.prepare("DELETE FROM chat_groups WHERE id = ?").bind(gid).run();
        return json({ ok: true });
      }

      if (path === "/api/recovery" && req.method === "POST") {
        const { password } = await req.json().catch(() => ({}));
        const u = await env.DB.prepare("SELECT * FROM users WHERE id = ?").bind(user.id).first();
        if (!u || (await hashPw(password || "", u.salt)) !== u.hash) return json({ error: "Wrong password" }, 401);
        return json({ ok: true, recovery: await makeRecovery(env, u.id, u.salt) });
      }
      return json({ error: "Not found" }, 404);
    }

    return new Response(PAGE, { headers: { "content-type": "text/html; charset=utf-8" } });
  },
};

export default {
  async fetch(req, env) {
    try {
      return await worker.fetch(req, env);
    } catch (e) {
      return json({ error: "Server error: " + ((e && e.message) || e) }, 500);
    }
  },
};
