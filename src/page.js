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
.stage.wide{align-items:stretch;justify-content:stretch;padding:0}
.stage.wide>*{width:100%}
.grow{flex:1}
.bigbadge{display:inline-block;font-size:26px;font-weight:900;color:#0b0b12;background:var(--y);border-radius:12px;padding:12px 14px;transform:rotate(-6deg);box-shadow:0 4px 0 #000;margin-bottom:12px}
.pdfw{display:flex;flex-direction:column;height:100%;padding:0 8px 8px}
.pdfw iframe{flex:1;border:0;background:#fff;border-radius:12px}
.btn.ghost.on{background:var(--c);color:#06222a}
.cv{display:flex;flex-direction:column;width:100%;height:100%;min-height:0}
.cbar{display:flex;gap:8px;align-items:center;padding:8px 10px;flex-wrap:wrap}
.cbar .mut,.zr .mut{color:var(--mut);font-size:12px}
.lang{background:var(--y);color:#0b0b12;font-weight:800;font-size:12px;border:2px solid #000;border-radius:8px;padding:3px 8px;text-transform:uppercase}
.cbody{flex:1;min-height:0;overflow:auto;display:flex;background:#0d0d16;border:1px solid var(--line);border-radius:14px;margin:0 8px 8px;font:13px/1.55 ui-monospace,Menlo,Consolas,monospace}
.cbody iframe{flex:1;border:0;background:#fff}
.gut{margin:0;padding:12px 10px;color:#5c5c78;text-align:right;position:sticky;left:0;background:#0d0d16;-webkit-user-select:none;user-select:none}
.code{margin:0;padding:12px 14px;white-space:pre;color:#e6e6f0;tab-size:2;flex:1}
.code i{font-style:normal}.code .c{color:#6f7b8f;font-style:italic}.code .s{color:#ffd60a}.code .k{color:#ff2d8d}.code .n{color:#00e5ff}.code .t{color:#6ab0ff}
.trunc{padding:2px 14px 8px;font-size:12px;color:var(--y)}
.zp{display:flex;flex-direction:column;width:100%;height:100%;min-height:0}
#zbody{flex:1;min-height:0;display:flex;flex-direction:column}
.zl{flex:1;min-height:0;overflow:auto;padding:0 8px 8px;display:grid;gap:6px;align-content:start}
.zr{display:flex;align-items:center;gap:8px;background:var(--ink2);border:1px solid var(--line);border-radius:12px;padding:6px 6px 6px 12px}
.zn{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:13px}
.zv{flex:1;min-height:0;display:flex;align-items:center;justify-content:center;overflow:auto;padding:0 8px 8px}
.zv img,.zv video{max-width:100%;max-height:100%;border-radius:12px}
.zv .cv{width:100%}
.zt{font-size:13px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;max-width:50vw}
.aud{width:100%;max-width:380px;margin:auto;padding:22px 20px;border-radius:30px;background:linear-gradient(160deg,rgba(47,123,255,.25),rgba(138,45,255,.25));border:1px solid var(--line);text-align:center}
.art{width:min(62vw,230px);aspect-ratio:1;margin:0 auto 14px;border-radius:28px;background:linear-gradient(140deg,var(--c),var(--b) 42%,var(--v) 74%,var(--p));display:grid;place-items:center;box-shadow:0 24px 50px rgba(0,0,0,.5),inset 0 0 0 2px rgba(255,255,255,.35)}
.vinyl{width:72%;aspect-ratio:1;border-radius:50%;background:repeating-radial-gradient(circle,#0b0b12 0 3px,#1b1b2a 3px 6px);display:grid;place-items:center;box-shadow:0 8px 20px rgba(0,0,0,.5)}
.vinyl span{width:30%;aspect-ratio:1;border-radius:50%;background:var(--y);border:3px solid #000}
.aud.on .vinyl{animation:spin 4s linear infinite}
.eq{display:flex;gap:4px;justify-content:center;align-items:flex-end;height:34px;margin:6px 0 10px}
.eq i{width:5px;height:100%;border-radius:4px;background:linear-gradient(var(--p),var(--c));transform:scaleY(.15);transform-origin:bottom}
.aud.on .eq i{animation:eqb .9s ease-in-out infinite}
.aud.on .eq i:nth-child(3n){animation-delay:.15s}.aud.on .eq i:nth-child(3n+1){animation-delay:.3s}.aud.on .eq i:nth-child(4n){animation-duration:.6s}
@keyframes eqb{0%,100%{transform:scaleY(.15)}50%{transform:scaleY(1)}}
.atitle{font-weight:800;font-size:18px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.asub{color:var(--mut);font-size:13px;margin-bottom:14px}
.seek{display:flex;align-items:center;gap:10px;font-size:12px;color:var(--mut)}
input[type=range]{-webkit-appearance:none;appearance:none;flex:1;height:6px;border-radius:9px;outline:none;background:linear-gradient(90deg,var(--y) var(--p,0%),rgba(255,255,255,.2) var(--p,0%))}
input[type=range]::-webkit-slider-thumb{-webkit-appearance:none;width:18px;height:18px;border-radius:50%;background:var(--y);border:2px solid #000}
input[type=range]::-moz-range-thumb{width:16px;height:16px;border-radius:50%;background:var(--y);border:2px solid #000}
.ctl{display:flex;align-items:center;justify-content:center;gap:18px;margin:16px 0 12px}
.ctl button{font:inherit;font-weight:800;border:0;background:var(--ink3);color:var(--t);border-radius:50%;width:50px;height:50px;cursor:pointer}
.ctl button.pl{width:70px;height:70px;font-size:22px;background:var(--y);color:#0b0b12;border:2px solid #000;box-shadow:0 4px 0 #000}
.ctl2{display:flex;align-items:center;gap:10px;justify-content:center}
.ctl2 button{font:inherit;font-weight:700;border:1px solid var(--line);background:var(--ink3);color:var(--t);border-radius:99px;padding:6px 12px;cursor:pointer}
.ctl2 input{max-width:140px}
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
var S={files:[],filter:"all",q:"",view:[],cur:-1,mode:"login",urls:[]};
function esc(s){return String(s).replace(/[&<>"']/g,function(c){return "&#"+c.charCodeAt(0)+";"})}
var CODEX=" html htm css js mjs cjs jsx ts tsx json xml md txt py java c cpp cc h hpp cs php rb go rs sh bash bat cmd ps1 sql yml yaml toml ini conf cfg env log csv tsv vue kt swift lua pl r dart gradle properties ";
var IMGX=" png jpg jpeg gif webp bmp svg avif ico ",VIDX=" mp4 webm mov m4v mkv avi 3gp ",AUDX=" mp3 m4a wav ogg oga flac aac opus wma ";
var MT={png:"image/png",jpg:"image/jpeg",jpeg:"image/jpeg",gif:"image/gif",webp:"image/webp",svg:"image/svg+xml",mp3:"audio/mpeg",m4a:"audio/mp4",wav:"audio/wav",ogg:"audio/ogg",flac:"audio/flac",mp4:"video/mp4",webm:"video/webm"};
var MAXV=300*1024;
function ex(n){var i=n.lastIndexOf(".");return i>0?n.slice(i+1).toLowerCase():""}
function has(l,e){return e!==""&&l.indexOf(" "+e+" ")>=0}
function kind(m,n){m=m||"";var e=ex(n||"");
  if(m.indexOf("image/")==0||has(IMGX,e))return "img";
  if(m.indexOf("video/")==0||has(VIDX,e))return "vid";
  if(m.indexOf("audio/")==0||has(AUDX,e))return "aud";
  if(e=="pdf"||m=="application/pdf")return "pdf";
  if(e=="zip"||m=="application/zip"||m=="application/x-zip-compressed")return "zip";
  if(has(CODEX,e)||m.indexOf("text/")==0||m=="application/json"||m=="application/javascript")return "code";
  return "doc"}
function bucket(k){return k=="img"||k=="vid"||k=="aud"?k:"doc"}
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
  var tot=0,c={all:S.files.length,img:0,vid:0,aud:0,doc:0};
  S.files.forEach(function(f){tot+=f.size;c[bucket(kind(f.mime,f.name))]++});
  $("#stats").textContent=S.files.length+" files · "+sz(tot);
  var T=[["all","All"],["img","Photos"],["vid","Videos"],["aud","Music"],["doc","Files"]];
  $("#tabs").innerHTML=T.map(function(t){return '<button type="button" class="tab'+(S.filter==t[0]?" on":"")+'" data-k="'+t[0]+'">'+t[1]+" "+c[t[0]]+"</button>"}).join("");
  var q=S.q.toLowerCase();
  S.view=S.files.filter(function(f){return(S.filter=="all"||bucket(kind(f.mime,f.name))==S.filter)&&(!q||f.name.toLowerCase().indexOf(q)>=0)});
  $("#empty").hidden=S.view.length>0;
  $("#grid").innerHTML=S.view.map(function(f,i){
    var k=kind(f.mime,f.name),src="/api/file/"+f.id,m,fl=f.np>0;
    if(fl)m='<div class="doc"><div class="fold">&#128193;</div></div><div class="pc">'+f.np+' parts</div>';
    else if(k=="img")m='<img loading="lazy" alt="" src="'+src+'">';
    else if(k=="vid")m='<video muted playsinline preload="metadata" src="'+src+'#t=0.5"></video><div class="play">&#9654;</div>';
    else if(k=="aud")m='<div class="doc"><div class="fold">&#127925;</div></div>';
    else m='<div class="doc"><b>'+esc(ext(f.name))+"</b></div>";
    return '<div class="tile'+(fl?" fld":(k=="img"||k=="vid")?" sk":"")+'" data-i="'+i+'">'+m+'<div class="cap"><b>'+esc(f.name)+"</b><span>"+(fl?"Folder \u00b7 ":"")+sz(f.size)+"</span></div></div>";
  }).join("");
  document.querySelectorAll(".tile img,.tile video").forEach(function(el){el.addEventListener("error",function(){var d=document.createElement("div");d.className="doc";d.innerHTML="<b>"+esc(ext(S.view[el.parentNode.getAttribute("data-i")].name))+"</b>";el.parentNode.replaceChild(d,el)})});
  document.querySelectorAll(".tile.sk").forEach(function(t){var el=t.querySelector("img,video");if(!el)return;var d=function(){t.classList.remove("sk")};el.addEventListener("load",d);el.addEventListener("loadeddata",d);el.addEventListener("error",d)});
}
$("#tabs").addEventListener("click",function(e){var k=e.target.getAttribute("data-k");if(k){S.filter=k;render()}});
$("#q").addEventListener("input",function(){S.q=this.value;render()});
$("#grid").addEventListener("click",function(e){var t=e.target.closest(".tile");if(t)openLb(+t.getAttribute("data-i"))});

function clearUrls(){S.urls.forEach(function(u){URL.revokeObjectURL(u)});S.urls=[]}
function stopAudio(){var a=document.getElementById("au");if(a){a.pause();a.removeAttribute("src");try{a.load()}catch(e){}}}
function tm(s){if(!isFinite(s))return "0:00";var m=Math.floor(s/60),x=Math.floor(s%60);return m+":"+(x<10?"0":"")+x}
function openLb(i,force){
  if(i<0||i>=S.view.length)return;
  if(S.view[i].np>0&&!force){openFolder(i);return}
  S.cur=i;var f=S.view[i],k=kind(f.mime,f.name),src="/api/file/"+f.id,st=$("#lbst"),nav=true;
  stopAudio();clearUrls();st.className="stage";
  $("#lb").hidden=false;document.body.style.overflow="hidden";
  $("#lbn").textContent=f.name;$("#lbs").textContent=sz(f.size)+" · "+(i+1)+"/"+S.view.length;
  $("#lbd").href=src+"?dl=1";
  if(k=="img"||k=="vid"){
    st.innerHTML=(k=="img"?'<img alt="" src="'+src+'">':'<video src="'+src+'" controls autoplay playsinline preload="metadata"></video>')+'<div class="lsp" id="lsp"><span class="spin big"></span></div>';
    var m=st.querySelector("img,video");
    var hide=function(){var l=$("#lsp");if(l)l.hidden=true};
    m.addEventListener("load",hide);m.addEventListener("loadeddata",hide);m.addEventListener("playing",hide);
    m.addEventListener("waiting",function(){var l=$("#lsp");if(l)l.hidden=false});
    m.addEventListener("error",function(){hide();m.outerHTML='<div class="nope"><p>Preview is not available for this file here. Tap Download to open it.</p></div>'});
  }else if(k=="aud")renderAudio(f,src,st);
  else if(k=="code"){nav=false;renderCode(f,src,st)}
  else if(k=="zip"){nav=false;renderZip(f,src,st)}
  else if(k=="pdf"){nav=false;st.className="stage wide";st.innerHTML='<div class="pdfw"><iframe src="'+src+'"></iframe><p class="sub" style="max-width:none">If the PDF does not show here, tap Download.</p></div>'}
  else st.innerHTML='<div class="nope"><div class="bigbadge">'+esc(ext(f.name))+'</div><p>No preview for this file type. Tap Download to open it.</p></div>';
  if(nav){
    st.insertAdjacentHTML("beforeend",'<button class="nav l" id="pv" type="button">&#8249;</button><button class="nav r" id="nx" type="button">&#8250;</button>');
    $("#pv").onclick=function(){openLb(S.cur-1,true)};$("#nx").onclick=function(){openLb(S.cur+1,true)};
  }
}

function renderAudio(f,src,st){
  var bars="";for(var q=0;q<18;q++)bars+="<i></i>";
  st.innerHTML='<div class="aud" id="aud"><div class="art"><div class="vinyl"><span></span></div></div><div class="eq">'+bars+'</div><div class="atitle" id="at"></div><div class="asub">Audio · '+sz(f.size)+'</div>'+
    '<div class="seek"><span id="ac">0:00</span><input id="as" type="range" min="0" max="1000" value="0" aria-label="Seek"><span id="ad">0:00</span></div>'+
    '<div class="ctl"><button type="button" id="ab" aria-label="Back 10 seconds">&#8634;10</button><button type="button" class="pl" id="ap" aria-label="Play">&#9654;</button><button type="button" id="af" aria-label="Forward 10 seconds">10&#8635;</button></div>'+
    '<div class="ctl2"><button type="button" id="asp">1x</button><span>&#128266;</span><input id="av" type="range" min="0" max="100" value="100" style="--p:100%" aria-label="Volume"></div>'+
    '<audio id="au" preload="metadata" src="'+src+'"></audio></div>';
  $("#at").textContent=f.name.replace(/[.][^.]+$/,"");
  var a=$("#au"),box=$("#aud"),sk=$("#as"),sp=[1,1.25,1.5,2,0.75],si=0;
  function paint(){var d=a.duration||0,t=a.currentTime||0;sk.value=d?t/d*1000:0;sk.style.setProperty("--p",(d?t/d*100:0)+"%");$("#ac").textContent=tm(t);$("#ad").textContent=tm(d)}
  a.addEventListener("loadedmetadata",paint);a.addEventListener("timeupdate",paint);
  a.addEventListener("play",function(){box.classList.add("on");$("#ap").innerHTML="&#10074;&#10074;"});
  a.addEventListener("pause",function(){box.classList.remove("on");$("#ap").innerHTML="&#9654;"});
  a.addEventListener("error",function(){$("#at").textContent="Cannot play this audio here"});
  $("#ap").onclick=function(){if(a.paused)a.play();else a.pause()};
  $("#ab").onclick=function(){a.currentTime=Math.max(0,a.currentTime-10)};
  $("#af").onclick=function(){a.currentTime=Math.min(a.duration||0,a.currentTime+10)};
  sk.oninput=function(){if(a.duration)a.currentTime=sk.value/1000*a.duration};
  $("#asp").onclick=function(){si=(si+1)%sp.length;a.playbackRate=sp[si];this.textContent=sp[si]+"x"};
  $("#av").oninput=function(){a.volume=this.value/100;this.style.setProperty("--p",this.value+"%")};
  try{navigator.mediaSession.metadata=new MediaMetadata({title:f.name,artist:"My Drive"})}catch(e){}
  var pr=a.play();if(pr&&pr.catch)pr.catch(function(){});
}

var KW={};"function return const let var if else for while class import from export default new this try catch throw async await def None True False self in is not and or public private static void int string true false null undefined switch case break continue struct fn use pub package interface extends elif lambda yield with as do end then echo select where insert update delete create table type enum impl match print".split(" ").forEach(function(w){KW[w]=1});
function idc(ch,dg){var k=ch.charCodeAt(0);return(k>=65&&k<=90)||(k>=97&&k<=122)||k==95||k==36||k>127||(dg&&k>=48&&k<=57)}
function sp(c,t){return '<i class="'+c+'">'+esc(t)+"</i>"}
function hl(src,e){
  if(" txt md log csv tsv ".indexOf(" "+e+" ")>=0||src.length>400000)return esc(src);
  var NL=String.fromCharCode(10),BT=String.fromCharCode(96);
  var hash=" py sh bash yml yaml toml ini conf cfg env rb pl r ps1 properties ".indexOf(" "+e+" ")>=0;
  var ml=" html htm xml vue ".indexOf(" "+e+" ")>=0,sql=e=="sql";
  var o="",i=0,n=src.length,c,d,j,w,x,pv;
  while(i<n){
    c=src.charAt(i);d=src.charAt(i+1);pv=i>0?src.charAt(i-1):" ";
    if(ml&&c=="<"&&(!idc(pv,true)||d=="/"||d=="!")){
      x=d.toLowerCase();
      if(src.substr(i,4)=="<!--"){j=src.indexOf("-->",i);j=j<0?n:j+3;o+=sp("c",src.slice(i,j));i=j;continue}
      if((x>="a"&&x<="z")||x=="/"||x=="!"){j=src.indexOf(">",i);j=j<0?n:j+1;o+=sp("t",src.slice(i,j));i=j;continue}
    }
    if((c=="/"&&d=="/"&&!hash)||(c=="#"&&hash)||(sql&&c=="-"&&d=="-")){j=src.indexOf(NL,i);if(j<0)j=n;o+=sp("c",src.slice(i,j));i=j;continue}
    if(c=="/"&&d=="*"){j=src.indexOf("*/",i+2);j=j<0?n:j+2;o+=sp("c",src.slice(i,j));i=j;continue}
    if(c=='"'||c=="'"||c==BT){j=i+1;while(j<n&&src.charAt(j)!=c){if(src.charCodeAt(j)==92)j++;else if(c!=BT&&src.charAt(j)==NL)break;j++}j=Math.min(n,j+1);o+=sp("s",src.slice(i,j));i=j;continue}
    if(c>="0"&&c<="9"){j=i+1;while(j<n&&((src.charAt(j)>="0"&&src.charAt(j)<="9")||src.charAt(j)=="."))j++;o+=sp("n",src.slice(i,j));i=j;continue}
    if(idc(c,false)){j=i+1;while(j<n&&idc(src.charAt(j),true))j++;w=src.slice(i,j);o+=KW[w]?sp("k",w):esc(w);i=j;continue}
    o+=c=="&"?"&amp;":c=="<"?"&lt;":c==">"?"&gt;":c;i++;
  }
  return o;
}
function codeView(el,name,text,trunc){
  var e=ex(name),isH=e=="html"||e=="htm",NL=String.fromCharCode(10),n=text.split(NL).length,g=[];
  for(var q=1;q<=n;q++)g.push(q);
  el.innerHTML='<div class="cv"><div class="cbar"><span class="lang">'+esc(e||"txt")+'</span><span class="mut">'+n+' lines · '+sz(text.length)+'</span><span class="grow"></span>'+(isH?'<button type="button" class="btn sm ghost on" id="cc">Code</button><button type="button" class="btn sm ghost" id="cpv">Preview</button>':'')+'<button type="button" class="btn sm ghost" id="ccp">Copy</button></div><div class="cbody" id="cbd"></div>'+(trunc?'<div class="trunc">Showing the first 300 KB. Download the file to see everything.</div>':'')+'</div>';
  var bd=$("#cbd");
  function code(){bd.innerHTML='<pre class="gut"></pre><pre class="code"></pre>';bd.firstChild.textContent=g.join(NL);bd.lastChild.innerHTML=hl(text,e)}
  code();
  $("#ccp").onclick=function(){copyText(text).then(function(ok){toast(ok?"Code copied":"Could not copy")})};
  if(isH){
    $("#cpv").onclick=function(){bd.innerHTML="";var fr=document.createElement("iframe");fr.setAttribute("sandbox","allow-scripts allow-forms allow-popups");fr.srcdoc=text;bd.appendChild(fr);$("#cpv").classList.add("on");$("#cc").classList.remove("on")};
    $("#cc").onclick=function(){code();$("#cc").classList.add("on");$("#cpv").classList.remove("on")};
  }
}
async function renderCode(f,src,st){
  st.className="stage wide";
  st.innerHTML='<div class="cv"><div class="cbar"><span class="lang">'+esc(ex(f.name)||"txt")+'</span><span class="mut">Loading...</span></div></div>';
  try{
    var r=await fetch(src,{headers:{Range:"bytes=0-"+(MAXV-1)}});
    if(!r.ok)throw new Error((await r.json().catch(function(){return{}})).error||"Cannot load this file");
    var t=new TextDecoder("utf-8").decode(new Uint8Array(await r.arrayBuffer()));
    codeView(st,f.name,t,f.size>MAXV);
  }catch(e){st.innerHTML='<div class="nope"><p>'+esc(e.message)+'</p></div>'}
}

async function rng(url,a,b){
  var r=await fetch(url,{headers:{Range:"bytes="+a+"-"+b}});
  if(r.status!=206&&r.status!=200)throw new Error("Cannot read this file");
  return new Uint8Array(await r.arrayBuffer());
}
async function zipEntries(url,size){
  var tl=Math.min(size,65557),t=await rng(url,size-tl,size-1),dv=new DataView(t.buffer,t.byteOffset,t.byteLength),p=-1;
  for(var i=t.length-22;i>=0;i--){if(dv.getUint32(i,true)==0x06054b50){p=i;break}}
  if(p<0)throw new Error("This is not a valid ZIP file");
  var n=dv.getUint16(p+10,true),cs=dv.getUint32(p+12,true),co=dv.getUint32(p+16,true);
  if(n==0xffff||cs==0xffffffff||co==0xffffffff)throw new Error("ZIP64 archives are not supported");
  var c=await rng(url,co,co+cs-1),cd=new DataView(c.buffer,c.byteOffset,c.byteLength),o=0,list=[],td=new TextDecoder("utf-8");
  while(o+46<=c.length&&cd.getUint32(o,true)==0x02014b50){
    var fl=cd.getUint16(o+8,true),nl=cd.getUint16(o+28,true),el=cd.getUint16(o+30,true),cm=cd.getUint16(o+32,true),nm=td.decode(c.subarray(o+46,o+46+nl));
    list.push({name:nm,dir:nm.charAt(nm.length-1)=="/",method:cd.getUint16(o+10,true),csize:cd.getUint32(o+20,true),size:cd.getUint32(o+24,true),off:cd.getUint32(o+42,true),enc:(fl&1)==1});
    o+=46+nl+el+cm;
  }
  return list;
}
async function zipRead(url,e){
  if(e.enc)throw new Error("This file is password protected");
  var h=await rng(url,e.off,e.off+29),hv=new DataView(h.buffer,h.byteOffset,h.byteLength);
  if(hv.getUint32(0,true)!=0x04034b50)throw new Error("Corrupt ZIP entry");
  var s=e.off+30+hv.getUint16(26,true)+hv.getUint16(28,true);
  var d=e.csize?await rng(url,s,s+e.csize-1):new Uint8Array(0);
  if(e.method==0)return d;
  if(e.method!=8||typeof DecompressionStream=="undefined")throw new Error("Unsupported compression in this ZIP");
  return new Uint8Array(await new Response(new Blob([d]).stream().pipeThrough(new DecompressionStream("deflate-raw"))).arrayBuffer());
}
function dlBlob(n,b,t){var u=URL.createObjectURL(new Blob([b],{type:t||"application/octet-stream"}));var a=document.createElement("a");a.href=u;a.download=n;document.body.appendChild(a);a.click();document.body.removeChild(a);setTimeout(function(){URL.revokeObjectURL(u)},4000)}
async function renderZip(f,src,st){
  st.className="stage wide";
  st.innerHTML='<div class="zp"><div class="cbar"><span class="lang">zip</span><span class="mut" id="zi">Reading archive...</span></div><div id="zbody"><p class="sub" style="max-width:none">Loading...</p></div></div>';
  try{
    S.z={src:src,list:(await zipEntries(src,f.size)).filter(function(e){return!e.dir})};
    zipBuild();
  }catch(e){$("#zbody").innerHTML='<div class="nope"><p>'+esc(e.message)+'</p></div>'}
}
function zipBuild(){
  $("#zi").textContent=S.z.list.length+" files inside";
  $("#zbody").innerHTML='<input class="in" id="zq" placeholder="Search inside ZIP..." style="margin:0 8px 8px;width:calc(100% - 16px)"><div class="zl" id="zl"></div>';
  $("#zq").oninput=function(){zipList(this.value)};
  $("#zl").addEventListener("click",function(ev){var b=ev.target.closest("button");if(!b)return;var v=b.getAttribute("data-v"),d=b.getAttribute("data-d");if(v!==null)zipOpen(+v);else if(d!==null)zipSave(+d)});
  zipList("");
}
function zipList(q){
  q=q.toLowerCase();var h="";
  S.z.list.forEach(function(e,i){if(q&&e.name.toLowerCase().indexOf(q)<0)return;h+='<div class="zr"><span class="zn">'+esc(e.name)+'</span><span class="mut">'+sz(e.size)+'</span><button type="button" class="btn sm ghost" data-v="'+i+'">View</button><button type="button" class="btn sm" data-d="'+i+'" aria-label="Download">&#11015;</button></div>'});
  $("#zl").innerHTML=h||'<p class="sub" style="max-width:none">No files found</p>';
}
async function zipSave(i){
  var e=S.z.list[i],nm=e.name.split("/").pop();
  if(e.size>200*1024*1024){toast("File is too big to extract here");return}
  toast("Extracting "+nm+"...");
  try{var b=await zipRead(S.z.src,e);dlBlob(nm,b,MT[ex(nm)]);toast("Downloaded "+nm)}catch(er){toast(er.message)}
}
async function zipOpen(i){
  var e=S.z.list[i],nm=e.name.split("/").pop(),k=kind(MT[ex(nm)]||"",nm);
  $("#zbody").innerHTML='<div class="cbar"><button type="button" class="btn sm ghost" id="zbk">&#8249; Back</button><span class="zt"></span><span class="grow"></span><button type="button" class="btn sm" id="zdl">&#11015; Download</button></div><div class="zv" id="zv"><p class="sub">Extracting...</p></div>';
  $("#zbody").querySelector(".zt").textContent=e.name;
  $("#zbk").onclick=zipBuild;$("#zdl").onclick=function(){zipSave(i)};
  var zv=$("#zv");
  try{
    if(k=="doc"||k=="zip"||k=="pdf"){zv.innerHTML='<div class="nope"><div class="bigbadge">'+esc(ex(nm).toUpperCase()||"FILE")+'</div><p>No preview for this file type. Tap Download.</p></div>';return}
    if(e.size>(k=="code"?2097152:83886080)){zv.innerHTML='<div class="nope"><p>This file is too big to preview. Tap Download.</p></div>';return}
    var b=await zipRead(S.z.src,e);
    if(k=="code")codeView(zv,nm,new TextDecoder("utf-8").decode(b),false);
    else{var u=URL.createObjectURL(new Blob([b],{type:MT[ex(nm)]||""}));S.urls.push(u);zv.innerHTML=k=="img"?'<img alt="" src="'+u+'">':k=="vid"?'<video src="'+u+'" controls playsinline></video>':'<audio src="'+u+'" controls></audio>'}
  }catch(er){zv.innerHTML='<div class="nope"><p>'+esc(er.message)+'</p></div>'}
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
function closeLb(){stopAudio();$("#lb").hidden=true;$("#lbst").innerHTML="";$("#lbst").className="stage";clearUrls();document.body.style.overflow=""}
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
