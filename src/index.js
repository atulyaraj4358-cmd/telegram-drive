import { PAGE } from "./page.js";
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
    "SELECT users.id, users.username FROM sessions JOIN users ON users.id = sessions.user_id WHERE token = ? AND expires > ?"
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

export default {
  async fetch(req, env) {
    const url = new URL(req.url);
    const path = url.pathname;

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
    if (path === "/api/register" && req.method === "POST") {
      const { username, password } = await req.json().catch(() => ({}));
      if (!/^[a-zA-Z0-9_]{3,20}$/.test(username || "")) return json({ error: "Username must be 3-20 letters, numbers or _" }, 400);
      if (!password || password.length < 6) return json({ error: "Password must be at least 6 characters" }, 400);
      const exists = await env.DB.prepare("SELECT id FROM users WHERE username = ?").bind(username.toLowerCase()).first();
      if (exists) return json({ error: "This username is already taken" }, 409);
      const salt = crypto.randomUUID();
      const hash = await hashPw(password, salt);
      const res = await env.DB.prepare("INSERT INTO users (username, salt, hash) VALUES (?, ?, ?)")
        .bind(username.toLowerCase(), salt, hash).run();
      const cookie = await startSession(env, res.meta.last_row_id);
      const recovery = await makeRecovery(env, res.meta.last_row_id, salt);
      return json({ ok: true, recovery }, 200, { "set-cookie": cookie });
    }

    if (path === "/api/login" && req.method === "POST") {
      const { username, password } = await req.json().catch(() => ({}));
      const u = await env.DB.prepare("SELECT * FROM users WHERE username = ?").bind((username || "").toLowerCase()).first();
      if (!u || (await hashPw(password || "", u.salt)) !== u.hash) return json({ error: "Wrong username or password" }, 401);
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

      if (path === "/api/files" && req.method === "GET") {
        const { results } = await env.DB.prepare(
          "SELECT id, name, size, mime FROM files WHERE user_id = ? ORDER BY id DESC"
        ).bind(user.id).all();
        return json({ username: user.username, files: results });
      }

      if (path === "/api/upload" && req.method === "POST") {
        const form = await req.formData();
        const file = form.get("file");
        if (!file || typeof file === "string") return json({ error: "No file received" }, 400);
        if (file.size > MAX_SIZE) return json({ error: "File is larger than 50 MB" }, 400);
        const fd = new FormData();
        fd.append("chat_id", env.CHANNEL_ID);
        fd.append("document", file, file.name);
        fd.append("caption", "user:" + user.username);
        const r = await tg(env, "sendDocument", fd);
        const data = await r.json();
        if (!data.ok) return json({ error: "Telegram error: " + data.description }, 502);
        const d = data.result.document;
        await env.DB.prepare(
          "INSERT INTO files (user_id, file_id, name, size, mime, created) VALUES (?, ?, ?, ?, ?, ?)"
        ).bind(user.id, d.file_id, file.name, file.size, file.type || "application/octet-stream", Date.now()).run();
        return json({ ok: true });
      }

      const m = path.match(/^\/api\/file\/(\d+)$/);
      if (m && req.method === "GET") {
        const f = await env.DB.prepare("SELECT * FROM files WHERE id = ? AND user_id = ?").bind(m[1], user.id).first();
        if (!f) return json({ error: "Not found" }, 404);
        const info = await (await fetch(`https://api.telegram.org/bot${env.BOT_TOKEN}/getFile?file_id=${f.file_id}`)).json();
        if (!info.ok) return json({ error: "This file is over 20 MB, so it cannot be fetched back" }, 413);
        const r = await fetch(`https://api.telegram.org/file/bot${env.BOT_TOKEN}/${info.result.file_path}`);
        const disp = url.searchParams.get("dl") ? "attachment" : "inline";
        return new Response(r.body, {
          headers: {
            "content-type": f.mime,
            "content-disposition": `${disp}; filename*=UTF-8''${encodeURIComponent(f.name)}`,
            "cache-control": "private, max-age=3600",
          },
        });
      }

      if (m && req.method === "DELETE") {
        await env.DB.prepare("DELETE FROM files WHERE id = ? AND user_id = ?").bind(m[1], user.id).run();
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
