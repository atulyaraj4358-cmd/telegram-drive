export const PAGE = `<!doctype html>
<html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<meta name="theme-color" content="#07070b">
<title>My Drive</title>
<link rel="manifest" href="/manifest.webmanifest">
<link rel="icon" type="image/png" href="/icon-192.png">
<link rel="apple-touch-icon" href="/icon-192.png">
<link rel="stylesheet" href="/intro.css">
<script src="https://telegram.org/js/telegram-web-app.js"></script>
<script src="/intro.js" defer></script>
<style>
:root{--ink:#07070b;--ink2:#12121c;--ink3:#1b1b2a;--line:rgba(255,255,255,.12);--y:#ffd60a;--p:#ff2d8d;--c:#00e5ff;--b:#2f7bff;--v:#8a2dff;--t:#f4f4fa;--mut:#9a9ab0;color-scheme:dark}
*{box-sizing:border-box;-webkit-tap-highlight-color:transparent}
[hidden]{display:none!important}
body{margin:0;min-height:100vh;font-family:system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;color:var(--t);background:radial-gradient(circle at 12% -8%,rgba(138,45,255,.4),transparent 45%),radial-gradient(circle at 105% 8%,rgba(0,229,255,.2),transparent 40%),var(--ink)}
body::before{content:"";position:fixed;inset:0;z-index:-1;pointer-events:none;background-image:radial-gradient(circle,rgba(255,45,141,.55) 1.4px,transparent 1.9px),radial-gradient(circle,rgba(0,229,255,.45) 1.4px,transparent 1.9px);background-size:30px 30px;background-position:0 0,15px 15px;opacity:.35;-webkit-mask-image:linear-gradient(#000,transparent 70%);mask-image:linear-gradient(#000,transparent 70%)}
.btn{font:inherit;font-weight:800;font-size:16px;border:2px solid #000;border-radius:14px;padding:13px 18px;cursor:pointer;color:#0b0b12;background:var(--y);box-shadow:0 4px 0 #000;transition:transform .08s,box-shadow .08s}
.btn:active{transform:translateY(3px);box-shadow:0 1px 0 #000}
.btn:disabled{opacity:.6}
.btn.pink{background:var(--p);color:#fff}
.btn.ghost{background:var(--ink3);color:var(--t);border-color:var(--line);box-shadow:none}
.btn.sm{padding:8px 14px;font-size:14px;border-radius:12px;box-shadow:0 3px 0 #000}
.in{width:100%;font:inherit;font-size:16px;padding:14px 16px;border-radius:14px;border:1.5px solid var(--line);background:rgba(255,255,255,.05);color:var(--t);outline:none}
.in:focus{border-color:var(--c);box-shadow:0 0 0 3px rgba(0,229,255,.2)}
.brand{font-weight:900;letter-spacing:-.02em;color:var(--p);text-shadow:0 .05em 0 #000,0 .09em 0 rgba(0,0,0,.3);margin:0}
.logo-card{width:92px;height:116px;border-radius:22px;position:relative;overflow:hidden;background:linear-gradient(140deg,var(--c),var(--b) 42%,var(--v) 74%,var(--p));box-shadow:0 20px 40px rgba(0,0,0,.5),inset 0 0 0 2px rgba(255,255,255,.4);animation:lcFloat 3s ease-in-out infinite}
.logo-card::before{content:"";position:absolute;inset:0;background:linear-gradient(115deg,rgba(255,255,255,.6),rgba(255,255,255,0) 42%)}
.logo-card svg{position:absolute;left:16%;top:30%;width:68%}
@keyframes lcFloat{0%,100%{transform:translateY(0) rotate(-8deg)}50%{transform:translateY(-8px) rotate(-5deg)}}
#login{min-height:100vh;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:28px 18px}
#login .brand{font-size:clamp(46px,14vw,76px);margin-top:18px}
.sub{color:var(--mut);text-align:center;max-width:300px;margin:8px 0 22px;line-height:1.45}
.panel{width:100%;max-width:400px;background:rgba(18,18,28,.82);-webkit-backdrop-filter:blur(14px);backdrop-filter:blur(14px);border:1px solid var(--line);border-radius:26px;padding:18px;box-shadow:0 30px 60px rgba(0,0,0,.5)}
.seg{display:grid;grid-template-columns:1fr 1fr;background:var(--ink);border-radius:14px;padding:4px;margin-bottom:14px}
.seg button{font:inherit;font-weight:700;border:0;background:transparent;color:var(--mut);padding:10px;border-radius:11px;cursor:pointer}
.seg button.on{background:var(--y);color:#0b0b12}
.field{position:relative;margin-bottom:10px}
.field .eye{position:absolute;right:6px;top:6px;width:42px;height:42px;border:0;background:transparent;color:var(--mut);font-size:18px;cursor:pointer}
#msg{min-height:20px;margin:4px 2px 10px;color:#ff7b9c;font-size:14px}
.foot{color:var(--mut);font-size:13px;margin-top:16px;text-align:center;line-height:1.7}.cp{display:inline-block;margin-top:6px;font-size:12px;opacity:.8}
#app{max-width:1000px;margin:auto;padding:calc(env(safe-area-inset-top,0px) + 14px) 14px calc(env(safe-area-inset-bottom,0px) + 80px)}
.bar{display:flex;align-items:center;justify-content:space-between;gap:10px;margin-bottom:16px}
.mini{display:flex;align-items:center;gap:10px}
.mini b{font-size:22px;font-weight:900;color:var(--p);text-shadow:0 2px 0 #000}
.mini i{width:30px;height:38px;border-radius:9px;background:linear-gradient(140deg,var(--c),var(--v),var(--p));box-shadow:inset 0 0 0 1.5px rgba(255,255,255,.4);transform:rotate(-8deg)}
.chip{display:flex;align-items:center;gap:8px;background:var(--ink3);border:1px solid var(--line);border-radius:99px;padding:4px 4px 4px 4px}
.chip span.n{max-width:110px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-weight:700;font-size:14px;padding-left:4px}
.avatar{width:30px;height:30px;border-radius:50%;background:linear-gradient(135deg,var(--c),var(--v),var(--p));display:grid;place-items:center;font-weight:900;color:#fff;font-size:14px}
.chip button{font:inherit;font-size:13px;font-weight:700;border:0;border-radius:99px;padding:7px 12px;background:var(--ink);color:var(--mut);cursor:pointer}
.hero{position:relative;overflow:hidden;border-radius:28px;padding:20px;background:linear-gradient(155deg,#2f7bff,#5b4bff 55%,#8a2dff);box-shadow:0 20px 40px rgba(47,123,255,.25)}
.hero::after{content:"";position:absolute;right:-40px;top:-60px;width:180px;height:180px;border-radius:50%;background:rgba(255,214,10,.9);filter:blur(0);opacity:.95}
.hero>*{position:relative;z-index:1}
.hero h2{margin:0;font-size:clamp(24px,6vw,34px);font-weight:900;letter-spacing:-.02em}
.hero p{margin:6px 0 16px;opacity:.9}
.hero .row{display:flex;gap:10px;flex-wrap:wrap}
.queue{margin-top:12px;display:grid;gap:8px}
.up{background:rgba(7,7,11,.55);border-radius:14px;padding:10px 12px;font-size:13px}
.up .nm{display:flex;justify-content:space-between;gap:8px}
.up .nm span:first-child{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.up .tr{height:6px;border-radius:9px;background:rgba(255,255,255,.15);margin-top:7px;overflow:hidden}
.up .fl{height:100%;width:0;border-radius:9px;background:linear-gradient(90deg,var(--y),var(--p))}
.up.ok .fl{background:#38e08a}.up.bad .fl{background:#ff4d6d}
.tools{display:flex;flex-direction:column;gap:10px;margin:18px 0 14px}
.tabs{display:flex;gap:8px;overflow-x:auto;padding-bottom:2px;scrollbar-width:none}
.tabs::-webkit-scrollbar{display:none}
.tab{flex:none;font:inherit;font-weight:700;font-size:14px;border:1.5px solid var(--line);background:var(--ink2);color:var(--mut);border-radius:99px;padding:8px 14px;cursor:pointer}
.tab.on{background:var(--c);border-color:#000;color:#06222a}
.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:12px}
.tile{position:relative;aspect-ratio:1;border-radius:22px;overflow:hidden;background:var(--ink2);border:1px solid var(--line);cursor:pointer;transition:transform .15s}
.tile:active{transform:scale(.97)}
.tile img,.tile video{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.tile .doc{position:absolute;inset:0;display:grid;place-items:center;background:linear-gradient(150deg,var(--ink3),var(--ink2))}
.tile .doc b{font-size:22px;font-weight:900;color:#0b0b12;background:var(--y);border-radius:12px;padding:10px 12px;transform:rotate(-6deg);box-shadow:0 4px 0 #000}
.tile .cap{position:absolute;left:0;right:0;bottom:0;padding:26px 11px 10px;background:linear-gradient(transparent,rgba(7,7,11,.88));font-size:12px;pointer-events:none}
.tile .cap b{display:block;font-size:13px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.tile .cap span{color:var(--mut)}
.tile .play{position:absolute;right:10px;top:10px;width:30px;height:30px;border-radius:50%;background:var(--p);display:grid;place-items:center;font-size:12px;color:#fff;border:2px solid #000}
.empty{text-align:center;border:2px dashed var(--line);border-radius:26px;padding:42px 18px;color:var(--mut)}
.empty b{display:block;color:var(--t);font-size:20px;margin-bottom:6px}
.lb{position:fixed;inset:0;z-index:50;display:flex;flex-direction:column;background:rgba(7,7,11,.97)}
.lb .top{display:flex;align-items:center;gap:10px;padding:calc(env(safe-area-inset-top,0px) + 10px) 12px 10px}
.lb .ttl{flex:1;min-width:0}
.lb .ttl b{display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.lb .ttl span{font-size:12px;color:var(--mut)}
.lb .stage{flex:1;min-height:0;display:flex;align-items:center;justify-content:center;padding:6px;position:relative}
.lb .stage img,.lb .stage video{max-width:100%;max-height:100%;border-radius:14px}
.lb .nope{text-align:center;color:var(--mut);max-width:280px}
.lb .nav{position:absolute;top:50%;width:46px;height:46px;margin-top:-23px;border-radius:50%;border:2px solid #000;background:var(--y);font-size:20px;font-weight:900;cursor:pointer}
.lb .nav.l{left:8px}.lb .nav.r{right:8px}
.lb a.btn{text-decoration:none;display:inline-block}
.toast{position:fixed;left:50%;bottom:calc(env(safe-area-inset-bottom,0px) + 22px);transform:translateX(-50%);z-index:60;background:var(--y);color:#0b0b12;font-weight:800;border:2px solid #000;border-radius:14px;padding:10px 16px;box-shadow:0 4px 0 #000;max-width:90vw}
.lnk{text-align:right;margin:-2px 2px 6px}
.lnk button{font:inherit;font-size:14px;font-weight:700;border:0;background:none;color:var(--c);cursor:pointer;padding:4px 0}
#kmsg{min-height:20px;margin:6px 2px;color:#ff7b9c;font-size:14px}
.mdl{align-items:center;justify-content:center;padding:18px;z-index:70}
.mdl .panel h3{margin:0 0 4px;font-size:22px;font-weight:900;text-align:center}
.mdl .sub{margin:6px auto 10px}
.mdl .row2{display:flex;gap:10px;margin-top:6px}.mdl .row2 .btn{flex:1}
.code{font:800 21px/1.35 ui-monospace,Menlo,Consolas,monospace;letter-spacing:.06em;text-align:center;background:var(--y);color:#0b0b12;border:2px solid #000;border-radius:14px;padding:16px 10px;margin:12px 0;-webkit-user-select:all;user-select:all;word-break:break-all}
.spin{display:inline-block;width:18px;height:18px;border-radius:50%;border:3px solid rgba(0,0,0,.25);border-top-color:#0b0b12;animation:spin .7s linear infinite;vertical-align:-3px;margin-right:8px}
.spin.big{width:42px;height:42px;border-width:4px;border-color:rgba(255,255,255,.2);border-top-color:var(--y);margin:0}
@keyframes spin{to{transform:rotate(360deg)}}
.ldr{position:fixed;inset:0;z-index:40;background:var(--ink);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:18px}
.ldr .logo-card{width:74px;height:94px;border-radius:18px}
.ldr p{margin:0;color:var(--mut);font-weight:600}
.dots i{display:inline-block;width:11px;height:11px;margin:0 5px;border-radius:50%;background:var(--y);animation:bnc 1s ease-in-out infinite}
.dots i:nth-child(2){background:var(--p);animation-delay:.15s}.dots i:nth-child(3){background:var(--c);animation-delay:.3s}
@keyframes bnc{0%,80%,100%{transform:scale(.5);opacity:.4}40%{transform:scale(1);opacity:1}}
.tile.sk{background:linear-gradient(100deg,var(--ink2) 30%,var(--ink3) 50%,var(--ink2) 70%);background-size:200% 100%;animation:shim 1.2s linear infinite}
@keyframes shim{to{background-position:-200% 0}}
.lsp{position:absolute;inset:0;display:grid;place-items:center;pointer-events:none}
.note{text-align:center;font-size:13px;color:#38e08a;min-height:18px}
.fold{font-size:58px;line-height:1;filter:drop-shadow(0 6px 0 rgba(0,0,0,.5))}
.tile.fld .doc{background:linear-gradient(150deg,#3b2a6b,var(--ink2))}
.tile .pc{position:absolute;right:10px;top:10px;background:var(--y);color:#0b0b12;font-weight:800;font-size:12px;border:2px solid #000;border-radius:99px;padding:3px 9px}
.fpanel{max-height:88vh;overflow:auto;max-width:440px}
.ftop{display:flex;align-items:center;gap:12px;margin-bottom:12px}
.ftop .fico{font-size:40px;line-height:1}
.ftop .ttl{flex:1;min-width:0}
.ftop .ttl b{display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.ftop .ttl span{font-size:12px;color:var(--mut)}
.plist{display:grid;gap:8px}
.prow{display:flex;align-items:center;gap:10px;background:var(--ink);border:1px solid var(--line);border-radius:14px;padding:8px 8px 8px 14px}
.prow span:first-child{font-weight:700}
.prow .mut{flex:1;color:var(--mut);font-size:13px}
.mdl a.btn{text-decoration:none;text-align:center;display:inline-block}
.fpanel .row2{flex-wrap:wrap}
.fpanel .row2 .btn{flex:1 1 auto}
</style></head><body>

<div class="ldr" id="ldr"><div class="logo-card"><svg viewBox="0 0 64 56"><rect x="2" y="2" width="60" height="52" rx="9" fill="rgba(255,255,255,.28)" stroke="#fff" stroke-width="3"/><circle cx="46" cy="18" r="6" fill="#fff"/><path d="M6 46 L22 26 L34 40 L42 32 L58 46 Z" fill="#fff"/></svg></div><div class="dots"><i></i><i></i><i></i></div><p>Opening your drive...</p></div>
<div id="login" hidden>
  <div class="logo-card"><svg viewBox="0 0 64 56"><rect x="2" y="2" width="60" height="52" rx="9" fill="rgba(255,255,255,.28)" stroke="#fff" stroke-width="3"/><circle cx="46" cy="18" r="6" fill="#fff"/><path d="M6 46 L22 26 L34 40 L42 32 L58 46 Z" fill="#fff"/></svg></div>
  <h1 class="brand">MY DRIVE</h1>
  <p class="sub">Your photos, videos and files. Open them from any phone and everything is right there.</p>
  <div class="panel">
    <div class="seg"><button id="tLogin" class="on" type="button">Login</button><button id="tReg" type="button">Sign up</button></div>
    <div class="field"><input class="in" id="u" placeholder="Username" autocapitalize="none" autocomplete="username"></div>
    <div class="field" id="fCode" hidden><input class="in" id="rc" placeholder="Recovery code" autocapitalize="characters" autocomplete="off" spellcheck="false"></div>
    <div class="field"><input class="in" id="p" type="password" placeholder="Password" autocomplete="current-password"><button class="eye" id="eye" type="button" aria-label="Show password">&#128065;</button></div>
    <div class="lnk" id="fgt"><button type="button" id="forgot">Forgot password?</button></div><div class="lnk" id="back" hidden><button type="button" id="backBtn">&#8249; Back to login</button></div>
    <div id="msg"></div>
    <button class="btn" id="go" type="button" style="width:100%">Login</button>
  </div>
  <div class="foot">&#128274; Encrypted connection (HTTPS)<br>Your files are kept in Atulya&#39;s private storage<br><span class="cp">&copy;Atulya Dec 2026</span></div>
</div>

<div id="app" hidden>
  <div class="bar">
    <div class="mini"><i></i><b>MY DRIVE</b></div>
    <div class="chip"><div class="avatar" id="av"></div><span class="n" id="un"></span><button id="key" type="button" title="Recovery code" aria-label="Recovery code">&#128273;</button><button id="out" type="button">Logout</button></div>
  </div>
  <div class="hero">
    <h2 id="hi"></h2>
    <p id="stats"></p>
    <div class="row">
      <label class="btn" for="f">&#8679; Upload</label>
      <input id="f" type="file" multiple hidden>
    </div>
    <div class="queue" id="queue"></div>
  </div>
  <div class="tools">
    <input class="in" id="q" placeholder="Search files..." type="search">
    <div class="tabs" id="tabs"></div>
  </div>
  <div class="grid" id="grid"></div>
  <div class="foot" style="margin-top:34px"><span class="cp">&copy;Atulya Dec 2026</span></div>
  <div class="empty" id="empty" hidden><b>Nothing here yet</b>Tap Upload to add your first file (up to 150 MB).</div>
</div>

<div class="lb" id="lb" hidden>
  <div class="top">
    <div class="ttl"><b id="lbn"></b><span id="lbs"></span></div>
    <a class="btn sm" id="lbd" href="#">Download</a>
    <button class="btn sm pink" id="lbx" type="button">Delete</button>
    <button class="btn sm ghost" id="lbc" type="button" aria-label="Close">&#10005;</button>
  </div>
  <div class="stage" id="lbst"></div>
</div>
<div class="lb mdl" id="mdl" hidden><div class="panel"><h3 id="mt"></h3><p class="sub" id="mp"></p><div class="code" id="mc"></div><div class="note" id="mnote"></div><div class="row2"><button class="btn ghost" id="mcopy" type="button">Copy</button><button class="btn" id="mok" type="button">I saved it</button></div></div></div>
<div class="lb mdl" id="kdl" hidden><div class="panel"><h3>New recovery code</h3><p class="sub">Enter your password to create a new code. Your old code will stop working.</p><input class="in" id="kp" type="password" placeholder="Password" autocomplete="current-password"><div id="kmsg"></div><div class="row2"><button class="btn ghost" id="kc" type="button">Cancel</button><button class="btn" id="kg" type="button">Create code</button></div></div></div>
<div class="lb mdl" id="fdl" hidden><div class="panel fpanel">
  <div class="ftop"><div class="fico">&#128193;</div><div class="ttl"><b id="fn"></b><span id="fs"></span></div><button class="btn sm ghost" id="fx" type="button" aria-label="Close">&#10005;</button></div>
  <div class="row2"><button class="btn sm" id="fopen" type="button">&#9654; Open full file</button><a class="btn sm ghost" id="ffull" href="#">Download full file</a><button class="btn sm pink" id="fdel" type="button">Delete</button></div>
  <button class="btn" id="fall" type="button" style="width:100%;margin:12px 0">&#11015; Download all parts</button>
  <div class="plist" id="plist"></div>
</div></div>
<div class="toast" id="toast" hidden></div>

<script>
if("serviceWorker" in navigator)window.addEventListener("load",function(){navigator.serviceWorker.register("/sw.js").catch(function(){})});
var tg=window.Telegram&&window.Telegram.WebApp;
try{tg.ready();tg.expand();tg.setHeaderColor("#07070b");tg.setBackgroundColor("#07070b")}catch(e){}
var $=function(s){return document.querySelector(s)};
var S={files:[],filter:"all",q:"",view:[],cur:-1,mode:"login"};
function esc(s){return String(s).replace(/[&<>"']/g,function(c){return "&#"+c.charCodeAt(0)+";"})}
function kind(m){return m.indexOf("image/")==0?"img":m.indexOf("video/")==0?"vid":"doc"}
function ext(n){var i=n.lastIndexOf(".");return i>0?n.slice(i+1,i+5).toUpperCase():"FILE"}
function sz(b){return b>=1073741824?(b/1073741824).toFixed(2)+" GB":b>=1048576?(b/1048576).toFixed(1)+" MB":Math.max(1,Math.round(b/1024))+" KB"}
var tt;function toast(m){var t=$("#toast");t.textContent=m;t.hidden=false;clearTimeout(tt);tt=setTimeout(function(){t.hidden=true},2600)}
async function api(p,o){var r=await fetch(p,o);var j=await r.json().catch(function(){return{}});if(!r.ok)throw new Error(j.error||"Error");return j}

function setMode(m){
  S.mode=m;var r=m=="reset";
  $("#tLogin").className=m=="login"?"on":"";$("#tReg").className=m=="reg"?"on":"";
  document.querySelector(".seg").hidden=r;$("#fCode").hidden=!r;$("#fgt").hidden=m!="login";$("#back").hidden=!r;
  $("#go").textContent=m=="login"?"Login":m=="reg"?"Create account":"Reset password";
  $("#p").placeholder=r?"New password":"Password";
  $("#p").autocomplete=m=="login"?"current-password":"new-password";$("#msg").textContent="";
}
$("#tLogin").onclick=function(){setMode("login")};
$("#tReg").onclick=function(){setMode("reg")};
$("#forgot").onclick=function(){setMode("reset")};
$("#backBtn").onclick=function(){setMode("login")};
$("#eye").onclick=function(){var p=$("#p");p.type=p.type=="password"?"text":"password"};
function fb(t){try{var a=document.createElement("textarea");a.value=t;a.style.cssText="position:fixed;opacity:0;top:0";document.body.appendChild(a);a.select();var ok=document.execCommand("copy");document.body.removeChild(a);return ok}catch(e){return false}}
function copyText(t){try{if(navigator.clipboard&&navigator.clipboard.writeText)return navigator.clipboard.writeText(t).then(function(){return true},function(){return fb(t)})}catch(e){}return Promise.resolve(fb(t))}
function ldr(on){$("#ldr").hidden=!on}
function showCode(code,title,text,done){$("#mt").textContent=title;$("#mp").textContent=text;$("#mc").textContent=code;$("#mnote").textContent="";$("#mdl").hidden=false;S.after=done;copyText(code).then(function(ok){$("#mnote").textContent=ok?"\u2713 Copied to your clipboard automatically":"Tap Copy to copy this code"})}
$("#mok").onclick=function(){$("#mdl").hidden=true;var f=S.after;S.after=null;if(f)f()};
$("#mcopy").onclick=function(){copyText($("#mc").textContent).then(function(ok){toast(ok?"Copied":"Press and hold the code to copy")})};
async function auth(){
  var b=$("#go");b.disabled=true;b.innerHTML='<span class="spin"></span>Please wait...';$("#msg").textContent="";
  try{
    var body={username:$("#u").value.trim(),password:$("#p").value};
    if(S.mode=="reset")body.code=$("#rc").value;
    var j=await api("/api/"+(S.mode=="login"?"login":S.mode=="reg"?"register":"reset"),{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify(body)});
    $("#p").value="";
    if(S.mode=="reg")showCode(j.recovery,"Save your recovery code","This is the only way to reset your password if you forget it. It is shown once, so keep it safe.",function(){ldr(true);load()});
    else if(S.mode=="reset"){$("#rc").value="";showCode(j.recovery,"Password updated","Your old recovery code no longer works. Save this new one.",function(){setMode("login");toast("Now log in with your new password")})}
    else{ldr(true);load()}
  }catch(e){$("#msg").textContent=e.message}
  b.disabled=false;b.textContent=S.mode=="login"?"Login":S.mode=="reg"?"Create account":"Reset password";
}
$("#go").onclick=auth;
$("#key").onclick=function(){$("#kp").value="";$("#kmsg").textContent="";$("#kdl").hidden=false};
$("#kc").onclick=function(){$("#kdl").hidden=true};
$("#kg").onclick=async function(){try{var j=await api("/api/recovery",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({password:$("#kp").value})});$("#kdl").hidden=true;showCode(j.recovery,"New recovery code","Your old code no longer works. Save this one.",null)}catch(e){$("#kmsg").textContent=e.message}};
["#u","#p","#rc"].forEach(function(s){$(s).addEventListener("keydown",function(e){if(e.key=="Enter")auth()})});
$("#out").onclick=async function(){await api("/api/logout",{method:"POST"});load()};

async function load(){
  try{
    var j=await api("/api/files");
    S.files=j.files;
    $("#login").hidden=true;$("#app").hidden=false;
    $("#un").textContent=j.username;$("#av").textContent=j.username.charAt(0).toUpperCase();
    $("#hi").textContent="Hi, "+j.username;
    render();
  }catch(e){$("#app").hidden=true;$("#login").hidden=false}
  ldr(false);
}
function render(){
  var tot=0,c={all:S.files.length,img:0,vid:0,doc:0};
  S.files.forEach(function(f){tot+=f.size;c[kind(f.mime)]++});
  $("#stats").textContent=S.files.length+" files · "+sz(tot);
  var T=[["all","All"],["img","Photos"],["vid","Videos"],["doc","Files"]];
  $("#tabs").innerHTML=T.map(function(t){return '<button type="button" class="tab'+(S.filter==t[0]?" on":"")+'" data-k="'+t[0]+'">'+t[1]+" "+c[t[0]]+"</button>"}).join("");
  var q=S.q.toLowerCase();
  S.view=S.files.filter(function(f){return(S.filter=="all"||kind(f.mime)==S.filter)&&(!q||f.name.toLowerCase().indexOf(q)>=0)});
  $("#empty").hidden=S.view.length>0;
  $("#grid").innerHTML=S.view.map(function(f,i){
    var k=kind(f.mime),src="/api/file/"+f.id,m,fl=f.np>0;
    if(fl)m='<div class="doc"><div class="fold">&#128193;</div></div><div class="pc">'+f.np+' parts</div>';
    else if(k=="img")m='<img loading="lazy" alt="" src="'+src+'">';
    else if(k=="vid")m='<video muted playsinline preload="metadata" src="'+src+'#t=0.5"></video><div class="play">&#9654;</div>';
    else m='<div class="doc"><b>'+esc(ext(f.name))+"</b></div>";
    return '<div class="tile'+(fl?" fld":k=="doc"?"":" sk")+'" data-i="'+i+'">'+m+'<div class="cap"><b>'+esc(f.name)+"</b><span>"+(fl?"Folder \u00b7 ":"")+sz(f.size)+"</span></div></div>";
  }).join("");
  document.querySelectorAll(".tile img,.tile video").forEach(function(el){el.addEventListener("error",function(){var d=document.createElement("div");d.className="doc";d.innerHTML="<b>"+esc(ext(S.view[el.parentNode.getAttribute("data-i")].name))+"</b>";el.parentNode.replaceChild(d,el)})});
  document.querySelectorAll(".tile.sk").forEach(function(t){var el=t.querySelector("img,video");if(!el)return;var d=function(){t.classList.remove("sk")};el.addEventListener("load",d);el.addEventListener("loadeddata",d);el.addEventListener("error",d)});
}
$("#tabs").addEventListener("click",function(e){var k=e.target.getAttribute("data-k");if(k){S.filter=k;render()}});
$("#q").addEventListener("input",function(){S.q=this.value;render()});
$("#grid").addEventListener("click",function(e){var t=e.target.closest(".tile");if(t)openLb(+t.getAttribute("data-i"))});

function openLb(i,force){
  if(i<0||i>=S.view.length)return;
  if(S.view[i].np>0&&!force){openFolder(i);return}
  S.cur=i;var f=S.view[i],k=kind(f.mime),src="/api/file/"+f.id,st=$("#lbst");
  $("#lb").hidden=false;document.body.style.overflow="hidden";
  $("#lbn").textContent=f.name;$("#lbs").textContent=sz(f.size)+" · "+(i+1)+"/"+S.view.length;
  $("#lbd").href=src+"?dl=1";
  var h=k=="img"?'<img alt="" src="'+src+'">':k=="vid"?'<video src="'+src+'" controls autoplay playsinline preload="metadata"></video>':'<div class="nope"><div class="doc" style="position:static;background:none"><b style="font-size:26px;color:#0b0b12;background:#ffd60a;border-radius:12px;padding:12px 14px;display:inline-block;transform:rotate(-6deg)">'+esc(ext(f.name))+'</b></div><p>No preview for this file. Tap Download.</p></div>';
  st.innerHTML=h+(k=="doc"?"":'<div class="lsp" id="lsp"><span class="spin big"></span></div>')+'<button class="nav l" id="pv" type="button">&#8249;</button><button class="nav r" id="nx" type="button">&#8250;</button>';
  var m=st.querySelector("img,video");
  if(m){var hide=function(){var l=$("#lsp");if(l)l.hidden=true};m.addEventListener("load",hide);m.addEventListener("loadeddata",hide);m.addEventListener("playing",hide);m.addEventListener("waiting",function(){var l=$("#lsp");if(l)l.hidden=false});m.addEventListener("error",function(){hide();m.outerHTML='<div class="nope"><p>Preview is not available for this file here. Tap Download to open it.</p></div>'})}
  $("#pv").onclick=function(){openLb(S.cur-1,true)};$("#nx").onclick=function(){openLb(S.cur+1,true)};
}
async function openFolder(i){
  var f=S.view[i];S.fcur=i;
  $("#fn").textContent=f.name;$("#fs").textContent=f.np+" parts \u00b7 "+sz(f.size);
  $("#ffull").href="/api/file/"+f.id+"?dl=1";
  $("#plist").innerHTML='<p class="sub">Loading...</p>';$("#fdl").hidden=false;
  try{
    var j=await api("/api/file/"+f.id+"/parts");
    $("#plist").innerHTML=j.parts.map(function(q){return '<div class="prow"><span>Part '+q.n+'</span><span class="mut">'+sz(q.size)+'</span><a class="btn sm ghost" href="/api/file/'+f.id+'/part/'+q.n+'">Download</a></div>'}).join("");
  }catch(e){$("#plist").textContent=e.message}
}
function dlAll(id,n){
  var k=1;
  (function next(){
    if(k>n){toast("All "+n+" parts requested");return}
    toast("Downloading part "+k+" of "+n);
    var a=document.createElement("a");a.href="/api/file/"+id+"/part/"+k;a.download="";document.body.appendChild(a);a.click();document.body.removeChild(a);
    k++;setTimeout(next,1500);
  })();
}
$("#fx").onclick=function(){$("#fdl").hidden=true};
$("#fopen").onclick=function(){$("#fdl").hidden=true;openLb(S.fcur,true)};
$("#fall").onclick=function(){var f=S.view[S.fcur];if(f)dlAll(f.id,f.np)};
$("#fdel").onclick=async function(){var f=S.view[S.fcur];if(!f||!confirm("Delete this file?"))return;try{await api("/api/file/"+f.id,{method:"DELETE"});$("#fdl").hidden=true;toast("Deleted");load()}catch(e){toast(e.message)}};
function closeLb(){$("#lb").hidden=true;$("#lbst").innerHTML="";document.body.style.overflow=""}
$("#lbc").onclick=closeLb;
$("#lbx").onclick=async function(){
  var f=S.view[S.cur];if(!f||!confirm("Delete this file?"))return;
  try{await api("/api/file/"+f.id,{method:"DELETE"});closeLb();toast("Deleted");load()}catch(e){toast(e.message)}
};
document.addEventListener("keydown",function(e){if($("#lb").hidden)return;if(e.key=="Escape")closeLb();if(e.key=="ArrowLeft")openLb(S.cur-1,true);if(e.key=="ArrowRight")openLb(S.cur+1,true)});

var CH=18*1024*1024,MAXF=150*1024*1024;
function post(url,fd,onp){return new Promise(function(res){var x=new XMLHttpRequest();x.open("POST",url);x.upload.onprogress=function(e){if(e.lengthComputable)onp(e.loaded)};x.onload=function(){var j={};try{j=JSON.parse(x.responseText)}catch(e){}res({ok:x.status<300,err:j.error||("HTTP "+x.status+" "+String(x.responseText||"").replace(/<[^>]*>/g," ").replace(/ +/g," ").trim().slice(0,90))})};x.onerror=function(){res({ok:false,err:"Network error"})};x.send(fd)})}
async function up(f,row){
  function pct(v){row.fl.style.width=Math.min(100,v/f.size*100)+"%"}
  var r,fd;
  if(f.size<=CH){fd=new FormData();fd.append("file",f);r=await post("/api/upload",fd,pct)}
  else{
    var uid=(window.crypto&&crypto.randomUUID)?crypto.randomUUID():String(Date.now())+Math.random().toString(16).slice(2);
    var total=Math.ceil(f.size/CH);
    for(var i=0;i<total;i++){
      row.st.textContent="Part "+(i+1)+"/"+total;
      fd=new FormData();fd.append("file",f.slice(i*CH,Math.min(f.size,(i+1)*CH)),"part");
      fd.append("uid",uid);fd.append("idx",i);fd.append("total",total);fd.append("name",f.name);fd.append("mime",f.type||"application/octet-stream");
      r=await post("/api/upload-part",fd,(function(base){return function(l){pct(base+l)}})(i*CH));
      if(!r.ok)break;
    }
  }
  if(r.ok){row.fl.style.width="100%";row.el.className="up ok";row.st.textContent="Done"}
  else{row.el.className="up bad";row.st.textContent=r.err}
  return r.ok;
}
async function uploadAll(list){
  var qd=$("#queue"),n=0;
  for(var i=0;i<list.length;i++){
    var f=list[i],el=document.createElement("div");el.className="up";
    el.innerHTML='<div class="nm"><span></span><span></span></div><div class="tr"><div class="fl"></div></div>';
    el.firstChild.firstChild.textContent=f.name;qd.appendChild(el);
    var row={el:el,fl:el.querySelector(".fl"),st:el.firstChild.lastChild};
    if(f.size>MAXF){el.className="up bad";row.st.textContent="Over 150 MB";continue}
    row.st.textContent=sz(f.size);
    if(await up(f,row))n++;
  }
  $("#f").value="";
  if(n){toast(n+(n>1?" files":" file")+" uploaded");load()}
  setTimeout(function(){qd.innerHTML=""},4000);
}
$("#f").addEventListener("change",function(){if(this.files.length)uploadAll(Array.prototype.slice.call(this.files))});
window.addEventListener("dragover",function(e){e.preventDefault()});
window.addEventListener("drop",function(e){e.preventDefault();if(!$("#app").hidden&&e.dataTransfer.files.length)uploadAll(Array.prototype.slice.call(e.dataTransfer.files))});
load();
</script></body></html>`;
