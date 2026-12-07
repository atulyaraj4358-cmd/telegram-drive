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
            text: "📂 Apni photos, videos aur files yahan se kholo:",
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
      if (!/^[a-zA-Z0-9_]{3,20}$/.test(username || "")) return json({ error: "Username 3-20 letters/numbers/_ hona chahiye" }, 400);
      if (!password || password.length < 6) return json({ error: "Password kam se kam 6 character ka ho" }, 400);
      const exists = await env.DB.prepare("SELECT id FROM users WHERE username = ?").bind(username.toLowerCase()).first();
      if (exists) return json({ error: "Ye username le liya gaya hai" }, 409);
      const salt = crypto.randomUUID();
      const hash = await hashPw(password, salt);
      const res = await env.DB.prepare("INSERT INTO users (username, salt, hash) VALUES (?, ?, ?)")
        .bind(username.toLowerCase(), salt, hash).run();
      const cookie = await startSession(env, res.meta.last_row_id);
      return json({ ok: true }, 200, { "set-cookie": cookie });
    }

    if (path === "/api/login" && req.method === "POST") {
      const { username, password } = await req.json().catch(() => ({}));
      const u = await env.DB.prepare("SELECT * FROM users WHERE username = ?").bind((username || "").toLowerCase()).first();
      if (!u || (await hashPw(password || "", u.salt)) !== u.hash) return json({ error: "Username ya password galat hai" }, 401);
      const cookie = await startSession(env, u.id);
      return json({ ok: true }, 200, { "set-cookie": cookie });
    }

    if (path === "/api/logout" && req.method === "POST") {
      const t = getCookie(req, "sid");
      if (t) await env.DB.prepare("DELETE FROM sessions WHERE token = ?").bind(t).run();
      return json({ ok: true }, 200, { "set-cookie": "sid=; Path=/; Max-Age=0" });
    }

    // ---------- Files (login required) ----------
    if (path.startsWith("/api/")) {
      const user = await currentUser(req, env);
      if (!user) return json({ error: "Login karo" }, 401);

      if (path === "/api/files" && req.method === "GET") {
        const { results } = await env.DB.prepare(
          "SELECT id, name, size, mime FROM files WHERE user_id = ? ORDER BY id DESC"
        ).bind(user.id).all();
        return json({ username: user.username, files: results });
      }

      if (path === "/api/upload" && req.method === "POST") {
        const form = await req.formData();
        const file = form.get("file");
        if (!file || typeof file === "string") return json({ error: "File nahi mili" }, 400);
        if (file.size > MAX_SIZE) return json({ error: "File 50MB se badi hai" }, 400);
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
        if (!f) return json({ error: "Nahi mila" }, 404);
        const info = await (await fetch(`https://api.telegram.org/bot${env.BOT_TOKEN}/getFile?file_id=${f.file_id}`)).json();
        if (!info.ok) return json({ error: "Ye file 20MB se badi hai, bot isse wapas nahi la sakta" }, 413);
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
      return json({ error: "Not found" }, 404);
    }

    return new Response(PAGE, { headers: { "content-type": "text/html; charset=utf-8" } });
  },
};

const PAGE = `<!doctype html>
<html lang="hi"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>My Drive</title>
<link rel="stylesheet" href="/intro.css">
<script src="https://telegram.org/js/telegram-web-app.js"></script>
<script src="/intro.js" defer></script>
<style>
*{box-sizing:border-box}body{margin:0;font-family:system-ui,sans-serif;background:#0f1115;color:#eee}
.wrap{max-width:900px;margin:auto;padding:16px}
input,button{font-size:16px;padding:12px;border-radius:10px;border:1px solid #333;background:#1b1f27;color:#eee;width:100%;margin:6px 0}
button{background:#2a7fff;border:0;cursor:pointer;font-weight:600}
button.sec{background:#2a2f3a}
.row{display:flex;gap:8px}
.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:10px;margin-top:14px}
.card{background:#1b1f27;border-radius:12px;overflow:hidden;font-size:13px}
.card .m{height:120px;display:flex;align-items:center;justify-content:center;background:#000;font-size:40px}
.card img,.card video{width:100%;height:120px;object-fit:cover}
.card .t{padding:8px;word-break:break-all}
.card a,.card span.x{color:#6ab0ff;margin-right:10px;cursor:pointer;text-decoration:none}
.top{display:flex;justify-content:space-between;align-items:center}
#msg{color:#ff7b7b;min-height:20px}
</style></head><body><div class="wrap">
<div id="login" hidden>
  <h2>📂 My Drive</h2>
  <input id="u" placeholder="Username" autocapitalize="none">
  <input id="p" type="password" placeholder="Password">
  <div class="row"><button onclick="auth('login')">Login</button><button class="sec" onclick="auth('register')">Register</button></div>
  <div id="msg"></div>
</div>
<div id="app" hidden>
  <div class="top"><h3 id="hi"></h3><button class="sec" style="width:auto" onclick="logout()">Logout</button></div>
  <input id="f" type="file" multiple>
  <button onclick="upload()">⬆ Upload (max 50MB each)</button>
  <div id="st"></div>
  <div class="grid" id="grid"></div>
</div>
</div>
<script>
if(window.Telegram&&Telegram.WebApp){Telegram.WebApp.ready();Telegram.WebApp.expand();}
var $=function(s){return document.querySelector(s)};
function esc(s){return String(s).replace(/[&<>"']/g,function(c){return '&#'+c.charCodeAt(0)+';'})}
async function api(p,o){var r=await fetch(p,o);var j=await r.json().catch(function(){return{}});if(!r.ok)throw new Error(j.error||'Error');return j}
async function auth(kind){
  try{await api('/api/'+kind,{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({username:$('#u').value,password:$('#p').value})});load()}
  catch(e){$('#msg').textContent=e.message}
}
async function logout(){await api('/api/logout',{method:'POST'});load()}
async function load(){
  try{
    var j=await api('/api/files');
    $('#login').hidden=true;$('#app').hidden=false;
    $('#hi').textContent='👤 '+j.username;
    $('#grid').innerHTML=j.files.map(function(f){
      var src='/api/file/'+f.id, m;
      if(f.mime.indexOf('image/')==0)m='<img loading="lazy" src="'+src+'">';
      else if(f.mime.indexOf('video/')==0)m='<video src="'+src+'#t=0.1" controls preload="metadata"></video>';
      else m='📄';
      return '<div class="card"><div class="m">'+m+'</div><div class="t">'+esc(f.name)+'<br>'+(f.size/1048576).toFixed(1)+' MB<br>'+
        '<a href="'+src+'?dl=1">Download</a><span class="x" data-del="'+f.id+'">Delete</span></div></div>';
    }).join('');
  }catch(e){$('#app').hidden=true;$('#login').hidden=false}
}
$('#grid').addEventListener('click',async function(e){
  var id=e.target.getAttribute('data-del');
  if(id&&confirm('Delete karein?')){await api('/api/file/'+id,{method:'DELETE'});load()}
});
async function upload(){
  var files=$('#f').files;
  for(var i=0;i<files.length;i++){
    var f=files[i];
    if(f.size>50*1024*1024){$('#st').textContent=f.name+' 50MB se badi hai';continue}
    $('#st').textContent='Uploading '+(i+1)+'/'+files.length+': '+f.name;
    var fd=new FormData();fd.append('file',f);
    try{await api('/api/upload',{method:'POST',body:fd})}catch(e){$('#st').textContent=e.message;return}
  }
  $('#st').textContent='Done ✅';$('#f').value='';load();
}
load();
</script></body></html>`;
