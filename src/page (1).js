export const PAGE = `<!doctype html>
<html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<meta name="theme-color" content="#07070b">
<title>My Drive</title>
<script>try{var __t=localStorage.getItem("theme");if(!__t)__t=matchMedia("(prefers-color-scheme: light)").matches?"light":"dark";document.documentElement.setAttribute("data-theme",__t)}catch(e){document.documentElement.setAttribute("data-theme","dark")}</script>
<link rel="manifest" href="/manifest.webmanifest">
<link rel="icon" type="image/png" href="/icon-192.png">
<link rel="apple-touch-icon" href="/icon-192.png">
<link rel="stylesheet" href="/intro.css">
<script src="https://telegram.org/js/telegram-web-app.js"></script>
<script src="/intro.js" defer></script>
<style>
:root{--ink:#07070b;--ink2:#12121c;--ink3:#1b1b2a;--line:rgba(255,255,255,.12);--y:#ffd60a;--p:#ff2d8d;--c:#00e5ff;--b:#2f7bff;--v:#8a2dff;--t:#f4f4fa;--mut:#9a9ab0;--lnk:#00e5ff;--panel:rgba(18,18,28,.82);--lbbg:rgba(7,7,11,.97);--inbg:rgba(255,255,255,.05);--spring:cubic-bezier(.34,1.56,.64,1);color-scheme:dark}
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
.in{width:100%;font:inherit;font-size:16px;padding:14px 16px;border-radius:14px;border:1.5px solid var(--line);background:var(--inbg);color:var(--t);outline:none}
.in:focus{border-color:var(--c);box-shadow:0 0 0 3px rgba(0,229,255,.2)}
.brand{font-weight:900;letter-spacing:-.02em;color:var(--p);text-shadow:0 .05em 0 #000,0 .09em 0 rgba(0,0,0,.3);margin:0}
.logo-card{width:92px;height:116px;border-radius:22px;position:relative;overflow:hidden;background:linear-gradient(140deg,var(--c),var(--b) 42%,var(--v) 74%,var(--p));box-shadow:0 20px 40px rgba(0,0,0,.5),inset 0 0 0 2px rgba(255,255,255,.4);animation:lcFloat 3s ease-in-out infinite}
.logo-card::before{content:"";position:absolute;inset:0;background:linear-gradient(115deg,rgba(255,255,255,.6),rgba(255,255,255,0) 42%)}
.logo-card svg{position:absolute;left:16%;top:30%;width:68%}
@keyframes lcFloat{0%,100%{transform:translateY(0) rotate(-8deg)}50%{transform:translateY(-8px) rotate(-5deg)}}
#login{min-height:100vh;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:28px 18px}
#login .brand{font-size:clamp(46px,14vw,76px);margin-top:18px}
.sub{color:var(--mut);text-align:center;max-width:300px;margin:8px 0 22px;line-height:1.45}
.panel{width:100%;max-width:400px;background:var(--panel);-webkit-backdrop-filter:blur(14px);backdrop-filter:blur(14px);border:1px solid var(--line);border-radius:26px;padding:18px;box-shadow:0 30px 60px rgba(0,0,0,.5)}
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
.up .fl{height:100%;width:100%;border-radius:9px;background:linear-gradient(90deg,var(--y),var(--p));transform:scaleX(0);transform-origin:left;transition:transform .2s linear}
.up.ok .fl{background:#38e08a}.up.bad .fl{background:#ff4d6d}
.tools{display:flex;flex-direction:column;gap:10px;margin:18px 0 14px}
.tabs{display:flex;gap:8px;overflow-x:auto;padding-bottom:2px;scrollbar-width:none}
.tabs::-webkit-scrollbar{display:none}
.tab{flex:none;font:inherit;font-weight:700;font-size:14px;border:1.5px solid var(--line);background:var(--ink2);color:var(--mut);border-radius:99px;padding:8px 14px;cursor:pointer}
.tab.on{background:var(--c);border-color:#000;color:#06222a}
.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:12px}
.tile{position:relative;aspect-ratio:1;border-radius:22px;overflow:hidden;background:var(--ink2);border:1px solid var(--line);cursor:pointer;transition:transform .25s var(--spring),box-shadow .25s}
.tile:active{transform:scale(.97)}
.tile img,.tile video{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.tile .doc{position:absolute;inset:0;display:grid;place-items:center;background:linear-gradient(150deg,var(--ink3),var(--ink2))}
.tile .doc b{font-size:22px;font-weight:900;color:#0b0b12;background:var(--y);border-radius:12px;padding:10px 12px;transform:rotate(-6deg);box-shadow:0 4px 0 #000}
.tile .cap{position:absolute;left:0;right:0;bottom:0;padding:26px 11px 10px;background:linear-gradient(transparent,rgba(7,7,11,.88));font-size:12px;pointer-events:none}
.tile .cap b{display:block;font-size:13px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.tile .cap span{color:var(--mut)}
.tile .play{position:absolute;right:46px;top:10px;width:30px;height:30px;border-radius:50%;background:var(--p);display:grid;place-items:center;font-size:12px;color:#fff;border:2px solid #000}
.empty{text-align:center;border:2px dashed var(--line);border-radius:26px;padding:42px 18px;color:var(--mut)}
.empty b{display:block;color:var(--t);font-size:20px;margin-bottom:6px}
.lb{position:fixed;inset:0;z-index:50;display:flex;flex-direction:column;background:var(--lbbg)}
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
.tile .pc{position:absolute;right:46px;top:10px;background:var(--y);color:#0b0b12;font-weight:800;font-size:12px;border:2px solid #000;border-radius:99px;padding:3px 9px}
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
.cbody{flex:1;min-height:0;overflow:auto;display:flex;flex-direction:column;background:#0d1117;border:1px solid #30363d;border-radius:12px;margin:0 8px 8px;font:12.5px/20px ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;color:#e6edf3;tab-size:4}
.cbody iframe{flex:1;border:0;background:#fff;min-height:60vh}
.lines{min-width:max-content;padding:8px 0}
.cbody.wrap .lines{min-width:0}
.ln{display:flex;background:#0d1117}
.ln .no{flex:none;box-sizing:border-box;width:54px;padding:0 14px 0 0;text-align:right;color:#6e7681;cursor:pointer;-webkit-user-select:none;user-select:none;position:sticky;left:0;background:inherit}
.ln .tx{flex:1;padding:0 18px 0 4px;white-space:pre;min-width:0}
.cbody.wrap .ln .tx{white-space:pre-wrap;word-break:break-word}
.ln:hover{background:#161b22}.ln:hover .no{color:#c9d1d9}
.ln.sel{background:rgba(187,128,9,.18)}.ln.sel .no{color:#e3b341}
.ln.err{background:rgba(248,81,73,.13)}
.ln.err .no{color:#ff7b72;box-shadow:inset 3px 0 #f85149}
.ln.err .tx{text-decoration:underline wavy #f85149;text-underline-offset:3px}
.ln.flash{animation:flash 1.4s ease-out}
@keyframes flash{0%{background:rgba(248,81,73,.55)}100%{background:rgba(248,81,73,.13)}}
.tx i{font-style:normal}
.tx .k{color:#ff7b72}.tx .s{color:#a5d6ff}.tx .n{color:#79c0ff}.tx .c{color:#8b949e}.tx .f{color:#d2a8ff}.tx .e{color:#ffa657}.tx .t{color:#7ee787}.tx .a{color:#79c0ff}.tx .p{color:#79c0ff}
.pbar{display:block;width:calc(100% - 16px);margin:0 8px 8px;padding:8px 12px;border-radius:10px;font:600 13px system-ui,sans-serif;text-align:left;border:1px solid}
.pbar.bad{background:rgba(248,81,73,.12);border-color:rgba(248,81,73,.5);color:#ffa198;cursor:pointer}
.pbar.ok{background:rgba(63,185,80,.1);border-color:rgba(63,185,80,.4);color:#7ee787}
.plist2{margin:-2px 8px 8px;display:grid;gap:4px;max-height:28vh;overflow:auto}
.plist2 button{font:inherit;font-size:13px;text-align:left;color:#e6edf3;background:#161b22;border:1px solid #30363d;border-radius:8px;padding:7px 10px;cursor:pointer}
.plist2 button b{color:#ff7b72;margin-right:6px}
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

@supports (animation-timing-function:linear(0,1)){:root{--spring:linear(0,0.214,0.487,0.761,0.996,1.166,1.263,1.294,1.272,1.216,1.142,1.068,1.004,0.957,0.929,0.92,0.926,0.941,0.961,0.981,0.998,1.011,1.019,1.022,1.02,1.016,1.011,1.005,1.001,0.997,0.995,0.994,1)}}
html{overscroll-behavior-y:contain}
html[data-theme=light]{--ink:#f4f6fb;--ink2:#ffffff;--ink3:#e8ebf4;--line:rgba(20,20,45,.14);--t:#16162a;--mut:#5d637d;--lnk:#0a6db3;--panel:rgba(255,255,255,.88);--lbbg:rgba(244,246,251,.985);--inbg:rgba(20,20,45,.05);color-scheme:light}
html[data-theme=light] body::before{opacity:.22}
html.tr,html.tr *,html.tr *::before,html.tr *::after{transition:background-color .45s ease,color .45s ease,border-color .45s ease,box-shadow .45s ease!important}
.btn,.tab,.ic,.seg button,.sheet button,.chip button,.ctl button,.crumb button{position:relative;overflow:hidden}
.rip{position:absolute;border-radius:50%;background:rgba(255,255,255,.5);transform:scale(0);animation:rip .6s ease-out;pointer-events:none}
@keyframes rip{to{transform:scale(1);opacity:0}}
.ic{width:38px;height:38px;border-radius:50%;border:1px solid var(--line);background:var(--ink3);color:var(--t);font-size:17px;cursor:pointer;display:grid;place-items:center;flex:none}
.ic.fl{position:fixed;right:14px;top:calc(env(safe-area-inset-top,0px) + 14px);z-index:5}
.hdr{display:flex;align-items:center;gap:8px}
@media (max-width:480px){.chip .n{display:none}}
.vin{animation:viewIn .5s var(--spring) backwards}
@keyframes viewIn{from{opacity:0;transform:translateY(22px) scale(.985)}to{opacity:1;transform:none}}
@keyframes cardIn{from{opacity:0;transform:translateY(16px) scale(.96)}}
@keyframes cascadeIn{from{opacity:0;transform:translateY(-40px) scale(.93)}}
@keyframes backIn{from{opacity:0;transform:translateX(-36px)}}
@keyframes fadeIn{from{opacity:0}}
.tile{animation-duration:.5s;animation-fill-mode:backwards;animation-timing-function:var(--spring);animation-delay:calc(var(--d,0) * 50ms)}
.a-stagger .tile{animation-name:cardIn}
.a-cascade .tile{animation-name:cascadeIn;animation-duration:.75s}
.a-back .tile{animation-name:backIn}
.a-fade .tile{animation-name:fadeIn;animation-duration:.25s;animation-delay:0s;animation-timing-function:ease}
.a-none .tile{animation:none}
@media (hover:hover){.tile:hover{transform:translateY(-4px) scale(1.02);box-shadow:0 18px 36px rgba(0,0,0,.38)}html[data-theme=light] .tile:hover{box-shadow:0 14px 30px rgba(40,40,90,.2)}}
@keyframes goneK{0%{transform:none;opacity:1}18%{transform:translateX(-6px) rotate(-1deg)}36%{transform:translateX(6px) rotate(1deg)}54%{transform:translateX(-3px)}100%{transform:translateX(80px) scale(.4);opacity:0}}
.tile.gone{animation:goneK .55s ease-in forwards!important;pointer-events:none}
.tile.skel{background:linear-gradient(100deg,var(--ink2) 30%,var(--ink3) 50%,var(--ink2) 70%);background-size:200% 100%;animation:shim 1.2s linear infinite!important;pointer-events:none}
.up.ok{animation:upPop .6s}
@keyframes upPop{0%{transform:scale(1)}35%{transform:scale(1.05)}65%{transform:scale(.98)}100%{transform:scale(1)}}
.up.ok .fl{animation:flB .6s}
@keyframes flB{0%{transform:scaleX(1) scaleY(1)}40%{transform:scaleX(1) scaleY(2.6)}70%{transform:scaleX(1) scaleY(.7)}100%{transform:scaleX(1) scaleY(1)}}
#toasts{position:fixed;left:0;right:0;bottom:calc(env(safe-area-inset-bottom,0px) + 18px);display:flex;flex-direction:column;align-items:center;gap:8px;z-index:90;pointer-events:none}
.toast2{pointer-events:auto;position:relative;overflow:hidden;display:flex;align-items:center;gap:14px;min-width:230px;max-width:92vw;padding:12px 16px 15px;border-radius:14px;background:#1d1f2b;color:#fff;font-weight:600;font-size:14px;box-shadow:0 12px 30px rgba(0,0,0,.4);animation:tIn .5s var(--spring)}
.toast2 button{font:inherit;font-weight:800;color:var(--y);background:none;border:0;cursor:pointer;padding:4px 6px;margin-left:auto}
.toast2 .tb{position:absolute;left:0;bottom:0;height:3px;width:100%;background:linear-gradient(90deg,var(--y),var(--p));transform-origin:left;animation:tbar 3.4s linear forwards}
.toast2.out{animation:tOut .3s ease-in forwards}
@keyframes tIn{from{opacity:0;transform:translateY(46px) scale(.95)}}
@keyframes tOut{to{opacity:0;transform:translateY(30px)}}
@keyframes tbar{to{transform:scaleX(0)}}
.stor{margin-top:14px}
.sbar{height:8px;border-radius:9px;background:rgba(255,255,255,.25);overflow:hidden}
.sbar i{display:block;height:100%;width:100%;transform-origin:left;transform:scaleX(0);transition:transform .9s var(--spring);background:linear-gradient(90deg,var(--y),var(--p));border-radius:9px}
.sbar i.hot{background:#ff3b5c}
.stor span{display:block;font-size:12px;margin-top:6px;opacity:.92}
.hero .row{margin-top:2px}
.acts{display:flex;gap:8px;flex-wrap:wrap;margin:0 0 4px}
#et{display:none}#app.trashm #et{display:inline-block}
#app.trashm .hero .row,#app.trashm #nf,#app.trashm .stor{display:none}
.crumb{display:flex;flex-wrap:wrap;align-items:center;gap:2px;font-weight:800;margin:8px 2px 12px;min-height:30px}
.crumb button{font:inherit;background:none;border:0;color:var(--lnk);padding:5px 8px;border-radius:9px;cursor:pointer}
.crumb .cur{padding:5px 8px}
.crumb i{font-style:normal;color:var(--mut)}
mark{background:var(--y);color:#0b0b12;border-radius:4px;padding:0 2px}
.tile.dir .doc{background:linear-gradient(150deg,#2f4a8a,var(--ink2))}
.tile .mb{position:absolute;right:8px;top:8px;width:32px;height:32px;border-radius:50%;border:0;background:rgba(0,0,0,.5);color:#fff;font-size:18px;cursor:pointer;z-index:3;display:grid;place-items:center;padding:0}
.tile .ck{position:absolute;left:10px;top:10px;width:24px;height:24px;border-radius:50%;border:2px solid #fff;background:rgba(0,0,0,.4);display:none;z-index:3;font-size:14px;line-height:20px;text-align:center;color:#0b0b12;font-weight:900}
.selm .tile .ck{display:block}.selm .tile .mb{display:none}
.tile.sel{outline:3px solid var(--y);outline-offset:-3px}
.tile.sel .ck{background:var(--y);border-color:#000}
.tile.sel .ck::after{content:"✓"}
.tile .cap mark{background:var(--y)}
#bulk{position:fixed;left:50%;bottom:calc(env(safe-area-inset-bottom,0px) + 16px);transform:translate(-50%,180%);z-index:60;display:flex;gap:6px;align-items:center;background:var(--ink2);border:1px solid var(--line);border-radius:20px;padding:8px 10px;box-shadow:0 18px 40px rgba(0,0,0,.4);transition:transform .5s var(--spring);white-space:nowrap}
#bulk.on{transform:translate(-50%,0)}
#bulk b{padding:0 6px;font-size:14px}
#bulk[data-m=t] .b-n,#bulk[data-m=n] .b-t{display:none}
.b-n,.b-t{display:flex;gap:6px}
.sheet-bg{position:fixed;inset:0;z-index:75;background:rgba(0,0,0,.5);display:flex;align-items:flex-end;justify-content:center;animation:fadeIn .2s}
.sheet{width:100%;max-width:480px;background:var(--ink2);border-radius:24px 24px 0 0;padding:12px 14px calc(env(safe-area-inset-bottom,0px) + 14px);animation:sheetUp .4s var(--spring);max-height:80vh;overflow:auto}
@keyframes sheetUp{from{transform:translateY(100%)}}
.sheet h4{margin:4px 8px 8px;font-size:15px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:var(--mut)}
.sheet button{display:flex;gap:14px;align-items:center;width:100%;font:inherit;font-weight:600;color:var(--t);background:none;border:0;border-radius:12px;padding:13px 10px;cursor:pointer;text-align:left}
.sheet button:active{background:var(--ink3)}
.sheet button.d{color:#ff5d7a}
button.pk{width:100%;text-align:left;font:inherit;color:var(--t);cursor:pointer}
.code.sm{font-size:13px;letter-spacing:0}
#ptr{position:fixed;left:50%;top:calc(env(safe-area-inset-top,0px) + 8px);width:44px;height:44px;margin-left:-22px;border-radius:50%;background:var(--ink2);box-shadow:0 8px 20px rgba(0,0,0,.35);display:grid;place-items:center;z-index:30;transform:translateY(-80px);opacity:0;pointer-events:none}
#ptr svg{width:26px;height:26px;stroke:var(--y)}
#ptr.spin svg{animation:spin .8s linear infinite}

:root{--ac:#0a84ff;--acs:rgba(10,132,255,.35);--gl:rgba(255,255,255,.09);--glb:rgba(255,255,255,.18);--glh:rgba(255,255,255,.3)}
html[data-theme=light]{--ac:#007aff;--acs:rgba(0,122,255,.3);--gl:rgba(255,255,255,.62);--glb:rgba(255,255,255,.85);--glh:rgba(255,255,255,.95)}
body{font-family:-apple-system,BlinkMacSystemFont,"SF Pro Display","SF Pro Text","Segoe UI",Roboto,Inter,system-ui,sans-serif;letter-spacing:-.01em;background:radial-gradient(900px 520px at 8% -8%,rgba(10,132,255,.3),transparent 60%),radial-gradient(800px 480px at 105% 4%,rgba(191,90,242,.2),transparent 60%),radial-gradient(700px 500px at 50% 112%,rgba(48,209,88,.12),transparent 60%),var(--ink);background-attachment:fixed}
body::before{display:none}
.glass,.panel,.chip,.ic,.sheet,#bulk,.seg,.btn.ghost,.tab,#tbar{background:var(--gl);-webkit-backdrop-filter:blur(22px) saturate(170%);backdrop-filter:blur(22px) saturate(170%);border:1px solid var(--glb);box-shadow:0 8px 28px rgba(0,0,0,.2),inset 0 1px 0 var(--glh)}
.btn{background:var(--ac);color:#fff;border:0;border-radius:14px;font-weight:600;letter-spacing:-.01em;box-shadow:0 8px 20px var(--acs)}
.btn:active{transform:scale(.97);box-shadow:0 3px 10px var(--acs)}
.btn.sm{border-radius:12px;box-shadow:0 4px 12px var(--acs)}
.btn.pink{background:#ff453a;color:#fff;box-shadow:0 6px 16px rgba(255,69,58,.3)}
.btn.ghost,.btn.ghost.sm{color:var(--t);box-shadow:0 8px 28px rgba(0,0,0,.18),inset 0 1px 0 var(--glh)}
.btn.ghost.on{background:var(--ac);color:#fff}
.hero .btn{background:#fff;color:#0a58c8;box-shadow:0 8px 20px rgba(0,0,0,.2)}
.tab.on{background:var(--ac);color:#fff;border-color:transparent}
.seg button.on{background:var(--ac);color:#fff}
.in:focus{border-color:var(--ac);box-shadow:0 0 0 3px var(--acs)}
.in{border-radius:14px}
.lnk button,.crumb button{color:var(--ac)}
.brand,.mini b{color:var(--t);text-shadow:none;letter-spacing:-.035em;text-transform:none}
.brand{font-weight:800}
.mini b{font-size:21px;font-weight:700}
.mini i,.logo-card{background:linear-gradient(145deg,#5ac8fa,#0a84ff 55%,#5e5ce6)}
.hero{background:linear-gradient(155deg,rgba(10,132,255,.96),rgba(94,92,230,.93));border-radius:30px;box-shadow:0 22px 50px rgba(10,132,255,.28),inset 0 1px 0 rgba(255,255,255,.35)}
.hero::after{display:none}
.sbar i{background:linear-gradient(90deg,#fff,#cfe3ff)}
.up .fl{background:var(--ac)}
.tile{border-radius:20px;border:1px solid var(--glb);box-shadow:0 4px 14px rgba(0,0,0,.12)}
.tile .pc{background:var(--ac);color:#fff;border:0}
.tile.sel{outline-color:var(--ac)}
.tile.sel .ck{background:var(--ac);border-color:#fff;color:#fff}
.tile .doc b,.bigbadge{background:var(--ac);color:#fff;box-shadow:none;transform:none;border-radius:10px}
.lang{background:var(--ac);color:#fff;border:0}
.toast2 button{color:#64b5ff}.toast2 .tb{background:var(--ac)}
.dots i{background:var(--ac)}.dots i:nth-child(2){background:#bf5af2}.dots i:nth-child(3){background:#5ac8fa}
.ctl button.pl{background:var(--ac);color:#fff;border:0;box-shadow:0 6px 16px var(--acs)}
input[type=range]{background:linear-gradient(90deg,var(--ac) var(--p,0%),rgba(255,255,255,.2) var(--p,0%))}
input[type=range]::-webkit-slider-thumb{background:#fff;border:0;box-shadow:0 1px 4px rgba(0,0,0,.4)}
.avatar{background:linear-gradient(145deg,#5ac8fa,#5e5ce6);overflow:hidden}
.avatar img,.pav img{width:100%;height:100%;object-fit:cover;display:block}
#app,#prof{padding-bottom:calc(env(safe-area-inset-bottom,0px) + 110px)}
#bulk{bottom:calc(env(safe-area-inset-bottom,0px) + 92px)}
#toasts{bottom:calc(env(safe-area-inset-bottom,0px) + 90px)}
#tbar{position:fixed;left:50%;bottom:calc(env(safe-area-inset-bottom,0px) + 14px);transform:translateX(-50%);z-index:55;display:flex;padding:6px;border-radius:34px;overflow:hidden}
#tbar .lgi{position:absolute;left:6px;top:6px;bottom:6px;width:76px;transform:translateX(calc(var(--i,0) * 76px));transition:transform .6s var(--spring)}
#tbar .lgi i{position:absolute;inset:0;border-radius:28px;background:rgba(255,255,255,.2);box-shadow:inset 0 1px 1px rgba(255,255,255,.55),inset 0 -8px 16px rgba(255,255,255,.07),0 4px 14px rgba(0,0,0,.18)}
html[data-theme=light] #tbar .lgi i{background:rgba(0,122,255,.14)}
#tbar.mv .lgi i{animation:lgs .6s var(--spring)}
@keyframes lgs{0%{transform:scaleX(1)}35%{transform:scaleX(1.18) scaleY(.94)}100%{transform:scaleX(1)}}
#tbar button{position:relative;z-index:1;width:76px;height:54px;border:0;background:none;color:var(--mut);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3px;font:600 11px -apple-system,system-ui,sans-serif;cursor:pointer;transition:color .3s;box-shadow:none}
#tbar button.on{color:var(--ac)}
svg.i{width:24px;height:24px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}
#prof{max-width:640px;margin:auto;padding-top:calc(env(safe-area-inset-top,0px) + 14px);padding-left:14px;padding-right:14px}
.ttl2{margin:0;font-size:32px;font-weight:800;letter-spacing:-.03em}
.pcard{border-radius:30px;padding:24px 18px 18px;text-align:center;margin-top:10px}
.pav{width:112px;height:112px;margin:0 auto 12px;border-radius:50%;position:relative;background:linear-gradient(145deg,#5ac8fa,#5e5ce6);display:grid;place-items:center;font-size:44px;font-weight:700;color:#fff;box-shadow:0 14px 34px rgba(10,132,255,.35),0 0 0 4px var(--glb);cursor:pointer}
.pav #pavc{width:100%;height:100%;border-radius:50%;overflow:hidden;display:grid;place-items:center}
.pav .cam{position:absolute;right:-2px;bottom:-2px;width:36px;height:36px;border-radius:50%;border:3px solid var(--ink);background:var(--ac);color:#fff;display:grid;place-items:center;padding:0;cursor:pointer}
.pav .cam svg.i{width:17px;height:17px}
.pnn{font-size:25px;font-weight:800;letter-spacing:-.02em}
.pun{color:var(--mut);margin-top:2px}
.pbio{margin:10px auto 14px;max-width:360px;opacity:.85;line-height:1.4}
.pst{display:flex;gap:10px;margin-top:16px}
.pst div{flex:1;border-radius:18px;padding:10px 4px;background:var(--inbg)}
.pst b{display:block;font-size:18px}.pst span{font-size:12px;color:var(--mut)}
.badge{display:inline-block;vertical-align:middle;margin-left:6px;font-size:11px;font-weight:800;color:#fff;background:linear-gradient(145deg,#ff9f0a,#ff453a);padding:3px 8px;border-radius:99px}
.grp{border-radius:22px;margin-top:16px;overflow:hidden}
.rs{display:flex;align-items:center;gap:12px;padding:13px 16px;width:100%;font:inherit;font-weight:500;color:var(--t);background:none;border:0;border-top:1px solid var(--glb);text-align:left;cursor:pointer;box-shadow:none;border-radius:0}
.grp>.rs:first-child{border-top:0}
.rs .ri{width:30px;height:30px;border-radius:9px;display:grid;place-items:center;color:#fff;flex:none}
.rs .ri svg.i{width:18px;height:18px}
.rs .rv{margin-left:auto;color:var(--mut);font-size:14px}
.rs.d{color:#ff453a}
.sw{margin-left:auto;width:51px;height:31px;border-radius:99px;background:rgba(120,120,128,.4);position:relative;border:0;cursor:pointer;transition:background .3s;flex:none;padding:0}
.sw::after{content:"";position:absolute;left:2px;top:2px;width:27px;height:27px;border-radius:50%;background:#fff;transition:transform .4s var(--spring);box-shadow:0 2px 6px rgba(0,0,0,.3)}
.sw.on{background:#34c759}.sw.on::after{transform:translateX(20px)}
.chips{display:flex;gap:8px;flex-wrap:wrap;margin:-2px 0 10px}
.chips button{font:inherit;font-size:13px;font-weight:600;color:var(--t);background:var(--gl);border:1px solid var(--glb);border-radius:99px;padding:7px 12px;cursor:pointer}
#bulk{opacity:0;visibility:hidden;pointer-events:none;transform:translate(-50%,40px);transition:transform .5s var(--spring),opacity .25s,visibility 0s .5s}
#bulk.on{opacity:1;visibility:visible;pointer-events:auto;transform:translate(-50%,0);transition:transform .5s var(--spring),opacity .25s,visibility 0s}
#tbar{touch-action:none;-webkit-backdrop-filter:blur(30px) saturate(200%);backdrop-filter:blur(30px) saturate(200%);user-select:none;-webkit-user-select:none}
#tbar .lgi i{transition:transform .4s var(--spring),background .3s}
#tbar.drag .lgi i{transform:scale(1.16);background:rgba(255,255,255,.28)}
html[data-theme=light] #tbar.drag .lgi i{background:rgba(0,122,255,.22)}
#tbar.mvg .lgi{transition:none}
#tbar .bd{position:absolute;top:3px;left:calc(50% + 4px);min-width:17px;height:17px;border-radius:9px;background:#ff453a;color:#fff;font:700 11px/17px system-ui,sans-serif;text-align:center;padding:0 4px}
.mini .lg{width:34px;height:34px;border-radius:10px;background:linear-gradient(145deg,#5ac8fa,#0a84ff 55%,#5e5ce6);display:grid;place-items:center;color:#fff;box-shadow:inset 0 0 0 1px rgba(255,255,255,.4),0 6px 16px rgba(10,132,255,.35)}
.mini .lg svg.i{width:21px;height:21px;stroke-width:1.9}
#fchat{position:fixed;right:14px;bottom:calc(env(safe-area-inset-bottom,0px) + 92px);z-index:54;display:flex;align-items:center;gap:8px;height:48px;padding:0 18px 0 14px;border-radius:26px;border:1px solid rgba(255,255,255,.35);background:var(--ac);color:#fff;font:700 15px -apple-system,system-ui,sans-serif;cursor:pointer;box-shadow:0 10px 28px var(--acs),inset 0 1px 0 rgba(255,255,255,.4)}
#fchat svg.i{width:22px;height:22px;stroke:#fff}
#fchat:active{transform:scale(.95)}
.cwv{position:fixed;inset:0;z-index:66;background:var(--ink);display:flex;flex-direction:column}
.cwh{display:flex;align-items:center;gap:10px;padding:calc(env(safe-area-inset-top,0px) + 10px) 12px 10px;border-bottom:1px solid var(--glb);background:var(--gl);-webkit-backdrop-filter:blur(22px);backdrop-filter:blur(22px)}
.cwt{flex:1;min-width:0;font-weight:700;font-size:17px}
.cwh a.ic{text-decoration:none;color:var(--t)}
.cwb{flex:1;position:relative;min-height:0}
.cwb iframe{position:absolute;inset:0;width:100%;height:100%;border:0;background:#05060f}
.cwl{position:absolute;inset:0;display:grid;place-items:center;pointer-events:none}
.gbd{flex:1;overflow:auto;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:24px 20px calc(env(safe-area-inset-bottom,0px) + 30px);gap:16px;text-align:center}
.glogo{width:96px;height:96px;border-radius:30px;background:linear-gradient(145deg,#3a3d5c,#0b0b12);display:grid;place-items:center;border:1px solid var(--glb);box-shadow:0 18px 40px rgba(0,0,0,.45),inset 0 1px 0 rgba(255,255,255,.25)}
.gsearch{display:flex;gap:8px;width:100%;max-width:520px}.gsearch .in{flex:1}
</style></head><body>

<div class="ldr" id="ldr"><div class="logo-card"><svg viewBox="0 0 64 56"><rect x="2" y="2" width="60" height="52" rx="9" fill="rgba(255,255,255,.28)" stroke="#fff" stroke-width="3"/><circle cx="46" cy="18" r="6" fill="#fff"/><path d="M6 46 L22 26 L34 40 L42 32 L58 46 Z" fill="#fff"/></svg></div><div class="dots"><i></i><i></i><i></i></div><p>Opening your drive...</p></div>
<div id="login" hidden>
  <button class="ic thb fl" type="button" title="Theme" aria-label="Toggle theme"></button>
  <div class="logo-card"><svg viewBox="0 0 64 56"><rect x="2" y="2" width="60" height="52" rx="9" fill="rgba(255,255,255,.28)" stroke="#fff" stroke-width="3"/><circle cx="46" cy="18" r="6" fill="#fff"/><path d="M6 46 L22 26 L34 40 L42 32 L58 46 Z" fill="#fff"/></svg></div>
  <h1 class="brand">My Drive</h1>
  <p class="sub">Your photos, videos and files. Open them from any phone and everything is right there.</p>
  <div class="panel">
    <div class="seg"><button id="tLogin" class="on" type="button">Login</button><button id="tReg" type="button">Sign up</button></div>
    <div class="field" id="fName" hidden><input class="in" id="nm" placeholder="Your name" autocomplete="name"></div>
    <div class="chips" id="sg" hidden></div>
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
    <div class="mini"><span class="lg"><svg class="i" viewBox="0 0 24 24"><path d="M7 18a4 4 0 0 1-.6-7.96A5.5 5.5 0 0 1 17 9.5a4.2 4.2 0 0 1 .5 8.5z"/><path d="M12 17v-5m0 0-2 2m2-2 2 2"/></svg></span><b>My Drive</b></div>
    <div class="hdr">
      <button class="ic" id="inst" type="button" title="Install app" aria-label="Install app" hidden>&#11015;</button>
      <button class="ic" id="gbh" type="button" title="Ghost browser" aria-label="Ghost browser"><svg class="i" viewBox="0 0 24 24"><path d="M6 20V10a6 6 0 0 1 12 0v10l-2.5-2-2 2-1.5-2-1.5 2-2-2z"/><circle cx="10" cy="10.5" r=".9" fill="currentColor"/><circle cx="14" cy="10.5" r=".9" fill="currentColor"/></svg></button>
      <button class="ic thb" type="button" title="Theme" aria-label="Toggle theme"></button>
      <div class="chip" id="chipb" style="padding:4px 12px 4px 4px;cursor:pointer"><div class="avatar" id="av"></div><span class="n" id="un"></span></div>
    </div>
  </div>
  <div class="hero">
    <h2 id="hi"></h2>
    <p id="stats"></p>
    <div class="row">
      <label class="btn" for="f">&#8679; Upload</label>
      <input id="f" type="file" multiple hidden>
    </div>
    <div class="stor"><div class="sbar"><i id="sfill"></i></div><span id="stxt"></span></div>
    <div class="queue" id="queue"></div>
  </div>
  <div class="tools">
    <input class="in" id="q" placeholder="Search files and folders..." type="search" autocomplete="off">
    <div class="tabs" id="tabs"></div>
  </div>
  <div class="acts">
    <button class="btn sm" id="nf" type="button">&#10133; New folder</button>
    <button class="btn sm ghost" id="sm" type="button">&#9745; Select</button>
    <button class="btn sm ghost" id="trb" type="button">&#128465; Trash</button>
    <button class="btn sm pink" id="et" type="button">Empty trash</button>
  </div>
  <div class="crumb" id="crumb"></div>
  <div class="grid" id="grid"></div>
  <div class="empty" id="empty" hidden></div>
  <div class="foot" style="margin-top:34px"><span class="cp">&copy;Atulya Dec 2026</span></div>
</div>

<div id="prof" hidden>
  <div class="bar"><h1 class="ttl2">Profile</h1><div class="hdr"><button class="ic thb" type="button" title="Theme" aria-label="Toggle theme"></button></div></div>
  <div class="pcard glass">
    <div class="pav" id="pav"><span id="pavc"></span><button class="cam" id="pcam" type="button" aria-label="Change photo"><svg class="i" viewBox="0 0 24 24"><path d="M4 8h3l1.5-2h7L17 8h3v11H4z"/><circle cx="12" cy="13" r="3.5"/></svg></button></div>
    <input type="file" id="pfile" accept="image/*" hidden>
    <div class="pnn"><span id="pnn"></span><span class="badge" id="padm" hidden>ADMIN</span></div>
    <div class="pun" id="pun"></div>
    <div class="pbio" id="pbio"></div>
    <button class="btn sm ghost" id="pedit" type="button">Edit profile</button>
    <div class="pst" style="margin-bottom:10px"><div id="pfw" style="cursor:pointer"><b id="pf1">0</b><span>Followers</span></div><div id="pfg" style="cursor:pointer"><b id="pf2">0</b><span>Following</span></div></div>
    <div class="pst"><div><b id="ps1">0</b><span>Files</span></div><div><b id="ps2">0</b><span>Folders</span></div><div><b id="ps3">0</b><span>Used</span></div></div>
  </div>
  <div class="grp glass">
    <div class="rs"><span class="ri" style="background:#5e5ce6"><svg class="i" viewBox="0 0 24 24"><path d="M20 14.5A8 8 0 0 1 9.5 4 8 8 0 1 0 20 14.5z"/></svg></span>Light mode<button class="sw" id="swTh" type="button" role="switch" aria-label="Light mode"></button></div>
    <div class="rs"><span class="ri" style="background:#34c759"><svg class="i" viewBox="0 0 24 24"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg></span>Show online status<button class="sw" id="swOn" type="button" role="switch" aria-label="Show online status"></button></div>
    <div class="rs"><span class="ri" style="background:#0a84ff"><svg class="i" viewBox="0 0 24 24"><path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z"/></svg></span>Allow messages<button class="sw" id="swDm" type="button" role="switch" aria-label="Allow messages"></button></div>
  </div>
  <div class="grp glass">
    <button class="rs" id="pun2" type="button"><span class="ri" style="background:#ff9f0a"><svg class="i" viewBox="0 0 24 24"><circle cx="12" cy="12" r="4"/><path d="M16 8v5a3 3 0 0 0 6 0v-1a10 10 0 1 0-4 8"/></svg></span>Username<span class="rv" id="pun3"></span></button>
    <button class="rs" id="gbr" type="button"><span class="ri" style="background:#2b2d42"><svg class="i" viewBox="0 0 24 24"><path d="M6 20V10a6 6 0 0 1 12 0v10l-2.5-2-2 2-1.5-2-1.5 2-2-2z"/><circle cx="10" cy="10.5" r=".9" fill="currentColor"/><circle cx="14" cy="10.5" r=".9" fill="currentColor"/></svg></span>Ghost private browser</button>
    <button class="rs" id="admb" type="button" hidden><span class="ri" style="background:#ff9f0a"><svg class="i" viewBox="0 0 24 24"><path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/></svg></span>Admin panel</button>
    <button class="rs" id="key" type="button"><span class="ri" style="background:#8e8e93"><svg class="i" viewBox="0 0 24 24"><circle cx="8" cy="15" r="4"/><path d="M11 12l9-9M16 7l3 3"/></svg></span>Recovery code</button>
  </div>
  <div class="grp glass"><button class="rs d" id="out" type="button"><span class="ri" style="background:#ff453a"><svg class="i" viewBox="0 0 24 24"><path d="M15 4h4a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1h-4M10 16l-4-4 4-4M6 12h11"/></svg></span>Log out</button></div>
  <div class="foot" style="margin-top:30px"><span class="cp">&copy;Atulya Dec 2026</span></div>
</div>
<button id="fchat" type="button" hidden aria-label="Open Buzz chat"><svg class="i" viewBox="0 0 24 24"><path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z"/></svg><span id="fcn">Buzz</span></button>
<div id="cwv" class="cwv" hidden><div class="cwh"><button class="ic" id="cwx" type="button" aria-label="Back">&#8249;</button><div class="cwt" id="cwt">Buzz</div><button class="ic" id="cwr" type="button" aria-label="Reload"><svg class="i" viewBox="0 0 24 24"><path d="M20 12a8 8 0 1 1-2.6-5.9M20 4v5h-5"/></svg></button><a class="ic" id="cwo" target="_blank" rel="noopener noreferrer" href="#" aria-label="Open in browser"><svg class="i" viewBox="0 0 24 24"><path d="M14 4h6v6M20 4l-9 9M18 14v5H5V6h5"/></svg></a></div><div class="cwb" id="cwb"><div class="cwl" id="cwl"><span class="spin big"></span></div></div></div>
<div id="gb" class="cwv" hidden><div class="cwh"><button class="ic" id="gbx" type="button" aria-label="Back">&#8249;</button><div class="cwt">Ghost</div></div><div class="gbd"><div class="glogo"><svg class="i" style="width:50px;height:50px;color:#fff" viewBox="0 0 24 24"><path d="M6 20V10a6 6 0 0 1 12 0v10l-2.5-2-2 2-1.5-2-1.5 2-2-2z"/><circle cx="10" cy="10.5" r=".9" fill="currentColor"/><circle cx="14" cy="10.5" r=".9" fill="currentColor"/></svg></div><h2 style="margin:0;font-size:30px;letter-spacing:-.03em">Ghost</h2><p class="sub" style="margin:0">Private search. Opens straight in DuckDuckGo.</p><div class="gsearch"><input class="in" id="gq" placeholder="Search privately or enter a URL" autocomplete="off" autocapitalize="none" spellcheck="false"><button class="btn" id="ggo" type="button">Go</button></div><div class="chips" style="justify-content:center"><button type="button" data-u="https://duckduckgo.com/">DuckDuckGo</button><button type="button" data-u="https://www.wikipedia.org/">Wikipedia</button><button type="button" data-u="https://www.openstreetmap.org/">Maps</button></div><p class="sub" style="font-size:12px;max-width:420px;margin:6px 0 0">This site stores nothing about what you search, and links open without a referrer. Your phone browser may still keep its own history, so use its Incognito mode for zero history.</p></div></div>
<div id="tbar" hidden data-t="home"><div class="lgi"><i></i></div><button type="button" class="on" data-t="home"><svg class="i" viewBox="0 0 24 24"><path d="M3 11.5 12 4l9 7.5"/><path d="M5.5 10v9.5h13V10"/></svg>Home</button><button type="button" data-t="srch"><svg class="i" viewBox="0 0 24 24"><circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/></svg>Search</button><button type="button" data-t="chat"><svg class="i" viewBox="0 0 24 24"><path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z"/></svg>Chat<b class="bd" id="chb" hidden>0</b></button><button type="button" data-t="prof"><svg class="i" viewBox="0 0 24 24"><circle cx="12" cy="8" r="4"/><path d="M4 20c1.5-4 5-5.5 8-5.5s6.5 1.5 8 5.5"/></svg>Profile</button></div>
<div class="lb mdl" id="ped" hidden><div class="panel"><h3>Edit profile</h3><input class="in" id="en" placeholder="Name" maxlength="30" style="margin-top:12px"><input class="in" id="eb" placeholder="Bio" maxlength="120" style="margin-top:8px"><div class="row2" style="margin-top:14px"><button class="btn ghost" id="epc" type="button">Cancel</button><button class="btn" id="eps" type="button">Save</button></div></div></div>
<div class="lb mdl" id="unm" hidden><div class="panel"><h3>Change username</h3><p class="sub">It is also your login name. Spaces become _ automatically.</p><input class="in" id="nu" placeholder="new_username" autocapitalize="none" maxlength="20"><div class="chips" id="nchips" style="margin-top:10px"></div><input class="in" id="np" type="password" placeholder="Current password" autocomplete="current-password"><div id="nmsg" style="min-height:20px;color:#ff7b9c;font-size:14px;margin:6px 2px"></div><div class="row2"><button class="btn ghost" id="nuc" type="button">Cancel</button><button class="btn" id="nus" type="button">Save</button></div></div></div>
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
  <p class="sub" id="fnote" hidden style="max-width:none;text-align:left;margin:10px 0 0">Very large file, so a single full download is not available. Tap Download all parts, then join them on your computer: Windows <code>copy /b name.part001+name.part002+... name</code> &middot; Mac/Linux <code>cat name.part* &gt; name</code>. You can still play it here.</p>
  <button class="btn" id="fall" type="button" style="width:100%;margin:12px 0">&#11015; Download all parts</button>
  <div class="plist" id="plist"></div>
</div></div>
<div class="lb mdl" id="dlg" hidden><div class="panel"><h3 id="dt"></h3><p class="sub" id="dp"></p><input class="in" id="di" hidden><div class="row2"><button class="btn ghost" id="dc" type="button">Cancel</button><button class="btn" id="dk" type="button">OK</button></div></div></div>
<div class="lb mdl" id="mv" hidden><div class="panel fpanel"><h3>Move to...</h3><div class="plist" id="mvl" style="margin-top:12px"></div><div class="row2" style="margin-top:12px"><button class="btn ghost" id="mvc" type="button">Cancel</button></div></div></div>
<div class="sheet-bg" id="sh" hidden><div class="sheet" id="shb"></div></div>
<div id="bulk" data-m="n"><b id="bn">0 selected</b><button class="btn sm ghost" id="bsa" type="button">All</button><span class="b-n"><button class="btn sm ghost" id="bmv" type="button">Move</button><button class="btn sm pink" id="bdl" type="button">Delete</button></span><span class="b-t"><button class="btn sm ghost" id="brs" type="button">Restore</button><button class="btn sm pink" id="bpg" type="button">Delete forever</button></span><button class="btn sm ghost" id="bx" type="button" aria-label="Cancel">&#10005;</button></div>
<div id="ptr"><svg viewBox="0 0 24 24" fill="none" stroke-width="3" stroke-linecap="round"><path d="M12 3a9 9 0 1 0 9 9"/></svg></div>
<div id="toasts"></div>

<script>
if("serviceWorker" in navigator)window.addEventListener("load",function(){navigator.serviceWorker.register("/sw.js").catch(function(){})});
var tg=window.Telegram&&window.Telegram.WebApp;
try{tg.ready();tg.expand();tg.setHeaderColor("#07070b");tg.setBackgroundColor("#07070b")}catch(e){}
var $=function(s){return document.querySelector(s)};
var S={files:[],folders:[],trash:[],usage:null,cwd:0,filter:"all",q:"",view:[],cur:-1,mode:"login",urls:[],sel:{},selMode:false,trashV:false};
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

function setTheme(t,an){
  var h=document.documentElement;
  if(an){h.classList.add("tr");setTimeout(function(){h.classList.remove("tr")},600)}
  h.setAttribute("data-theme",t);
  try{localStorage.setItem("theme",t)}catch(e){}
  var c=t=="light"?"#f4f6fb":"#07070b",m=document.querySelector("meta[name=theme-color]");
  if(m)m.content=c;
  document.querySelectorAll(".thb").forEach(function(b){b.innerHTML=t=="light"?"&#9790;":"&#9728;"});
  try{tg.setHeaderColor(c);tg.setBackgroundColor(c)}catch(e){}
}
function curTheme(){return document.documentElement.getAttribute("data-theme")=="light"?"light":"dark"}
document.querySelectorAll(".thb").forEach(function(b){b.onclick=function(){setTheme(curTheme()=="light"?"dark":"light",true)}});
setTheme(curTheme(),false);

function toast(m,act,fn){
  var c=$("#toasts"),t=document.createElement("div"),s=document.createElement("span"),done=false;
  t.className="toast2";s.textContent=m;t.appendChild(s);
  function kill(){if(done)return;done=true;t.classList.add("out");setTimeout(function(){if(t.parentNode)t.parentNode.removeChild(t)},320)}
  if(act){var b=document.createElement("button");b.type="button";b.textContent=act;b.onclick=function(){kill();if(fn)fn()};t.appendChild(b)}
  var bar=document.createElement("i");bar.className="tb";t.appendChild(bar);
  c.appendChild(t);setTimeout(kill,3400);
}

document.addEventListener("pointerdown",function(e){
  var b=e.target.closest(".btn,.tab,.ic,.seg button,.sheet button,.chip button,.ctl button,.crumb button");
  if(!b||b.disabled)return;
  var r=b.getBoundingClientRect(),d=Math.max(r.width,r.height)*2,s=document.createElement("span");
  s.className="rip";
  s.style.cssText="width:"+d+"px;height:"+d+"px;left:"+(e.clientX-r.left-d/2)+"px;top:"+(e.clientY-r.top-d/2)+"px";
  b.appendChild(s);setTimeout(function(){if(s.parentNode)s.parentNode.removeChild(s)},650);
});

var vp=null;
function need(cb){
  if(window.__vw){cb();return}
  if(!vp)vp=new Promise(function(res,rej){var s=document.createElement("script");s.src="/viewer.js?v=1";s.onload=function(){window.__vw=1;res()};s.onerror=function(){vp=null;rej()};document.head.appendChild(s)});
  vp.then(cb,function(){toast("Could not load the viewer. Check your connection.")});
}
var TAB="home",VW={home:"#app",prof:"#prof",srch:"#srch",chat:"#chat"},sp=null;
function need2(cb){
  if(window.SOC){cb();return}
  if(!sp)sp=new Promise(function(res,rej){var s=document.createElement("script");s.src="/social.js?v=1";s.onload=function(){res()};s.onerror=function(){sp=null;rej()};document.head.appendChild(s)});
  sp.then(cb,function(){toast("Could not load. Check your connection.")});
}
function swap(v){
  var l=$("#login"),show=v=="app"?($(VW[TAB])||$("#app")):l;
  ["#login","#app","#prof","#srch","#chat"].forEach(function(s){var el=$(s);if(el&&el!==show)el.hidden=true});
  if(show.hidden){show.hidden=false;show.classList.remove("vin");void show.offsetWidth;show.classList.add("vin")}
  $("#tbar").hidden=v!="app";$("#fchat").hidden=v!="app"||!$("#cwv").hidden;
  if(v!="app"){TAB="home";tabUI()}
}
function tabUI(){
  var bs=document.querySelectorAll("#tbar button"),i=0;
  bs.forEach(function(b,k){var on=b.getAttribute("data-t")==TAB;b.classList.toggle("on",on);if(on)i=k});
  $("#tbar").style.setProperty("--i",i);
}
function go(t){
  if(t==TAB)return;
  if((t=="srch"||t=="chat")&&!window.SOC){need2(function(){go(t)});return}
  var from=$(VW[TAB]),to=$(VW[t]);
  TAB=t;tabUI();
  var bar=$("#tbar");bar.classList.remove("mv");void bar.offsetWidth;bar.classList.add("mv");setTimeout(function(){bar.classList.remove("mv")},650);
  setSel(false);if(from)from.hidden=true;to.hidden=false;to.classList.remove("vin");void to.offsetWidth;to.classList.add("vin");
  window.scrollTo(0,0);if(t=="prof")renderProf();if(window.SOC)SOC.enter(t);
}
document.querySelectorAll("#tbar button").forEach(function(b){b.addEventListener("click",function(){if(window.__dr)return;go(b.getAttribute("data-t"))})});
(function(){
  var bar=$("#tbar"),W=76,dr=false,x0=0,i0=0,mv=false;
  function cnt(){return bar.querySelectorAll("button").length}
  bar.addEventListener("pointerdown",function(e){dr=true;mv=false;x0=e.clientX;i0=parseFloat(bar.style.getPropertyValue("--i"))||0;bar.classList.add("drag");try{bar.setPointerCapture(e.pointerId)}catch(x){}});
  bar.addEventListener("pointermove",function(e){
    if(!dr)return;var dx=e.clientX-x0;if(Math.abs(dx)>6)mv=true;if(!mv)return;
    bar.classList.add("mvg");bar.style.setProperty("--i",Math.max(0,Math.min(cnt()-1,i0+dx/W)));
  });
  function end(){
    if(!dr)return;dr=false;bar.classList.remove("drag");
    if(mv){
      var v=Math.round(Math.max(0,Math.min(cnt()-1,parseFloat(bar.style.getPropertyValue("--i"))||0))),t=bar.querySelectorAll("button")[v].getAttribute("data-t");
      bar.classList.remove("mvg");window.__dr=true;setTimeout(function(){window.__dr=false},120);
      if(t!=TAB)go(t);else tabUI();
    }
  }
  bar.addEventListener("pointerup",end);bar.addEventListener("pointercancel",end);
})();
function jp(b){return{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify(b)}}

async function api(p,o){var r=await fetch(p,o);var j=await r.json().catch(function(){return{}});if(!r.ok)throw new Error(j.error||"Error");return j}

function setMode(m){
  S.mode=m;var r=m=="reset";
  $("#tLogin").className=m=="login"?"on":"";$("#tReg").className=m=="reg"?"on":"";
  document.querySelector(".seg").hidden=r;$("#fCode").hidden=!r;$("#fgt").hidden=m!="login";$("#back").hidden=!r;
  $("#go").textContent=m=="login"?"Login":m=="reg"?"Create account":"Reset password";
  $("#p").placeholder=r?"New password":"Password";
  $("#p").autocomplete=m=="login"?"current-password":"new-password";$("#msg").textContent="";$("#fName").hidden=m!="reg";$("#sg").hidden=true;
}
$("#tLogin").onclick=function(){setMode("login")};
$("#tReg").onclick=function(){setMode("reg")};
$("#forgot").onclick=function(){setMode("reset")};
$("#backBtn").onclick=function(){setMode("login")};
$("#eye").onclick=function(){var p=$("#p");p.type=p.type=="password"?"text":"password"};
function fb(t){try{var a=document.createElement("textarea");a.value=t;a.style.cssText="position:fixed;opacity:0;top:0";document.body.appendChild(a);a.select();var ok=document.execCommand("copy");document.body.removeChild(a);return ok}catch(e){return false}}
function copyText(t){try{if(navigator.clipboard&&navigator.clipboard.writeText)return navigator.clipboard.writeText(t).then(function(){return true},function(){return fb(t)})}catch(e){}return Promise.resolve(fb(t))}
function ldr(on){$("#ldr").hidden=!on}
function showCode(code,title,text,done,okl){$("#mok").textContent=okl||"I saved it";$("#mc").className="code"+(code.length>30?" sm":"");$("#mt").textContent=title;$("#mp").textContent=text;$("#mc").textContent=code;$("#mnote").textContent="";$("#mdl").hidden=false;S.after=done;copyText(code).then(function(ok){$("#mnote").textContent=ok?"\u2713 Copied to your clipboard automatically":"Tap Copy to copy this code"})}
$("#mok").onclick=function(){$("#mdl").hidden=true;var f=S.after;S.after=null;if(f)f()};
$("#mcopy").onclick=function(){copyText($("#mc").textContent).then(function(ok){toast(ok?"Copied":"Press and hold the code to copy")})};
async function auth(){
  var b=$("#go");b.disabled=true;b.innerHTML='<span class="spin"></span>Please wait...';$("#msg").textContent="";
  try{
    var body={username:$("#u").value.trim(),password:$("#p").value};
    if(S.mode=="reset")body.code=$("#rc").value;if(S.mode=="reg")body.nickname=$("#nm").value.trim();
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


function fById(id){for(var i=0;i<S.folders.length;i++)if(S.folders[i].id==id)return S.folders[i];return null}
function fileById(id){var a=S.trashV?S.trash:S.files;for(var i=0;i<a.length;i++)if(a[i].id==id)return a[i];return null}
function dpath(id){var p=[],f;while(id&&(f=fById(id))){p.unshift(f);id=f.parent_id}return p}
function hlt(n,q){
  if(!q)return esc(n);
  var l=n.toLowerCase(),i=0,o="",j;
  while((j=l.indexOf(q,i))>=0){o+=esc(n.slice(i,j))+"<mark>"+esc(n.slice(j,j+q.length))+"</mark>";i=j+q.length}
  return o+esc(n.slice(i));
}
function skel(){
  var h="";for(var i=0;i<8;i++)h+='<div class="tile skel" style="--d:'+i+'"></div>';
  $("#grid").className="grid a-stagger";$("#grid").innerHTML=h;$("#empty").hidden=true;
}
async function loadTrash(){var j=await api("/api/trash");S.trash=j.files}
async function load(o){
  o=o||{};
  if(o.skel)skel();
  try{
    var rs=await Promise.all([api("/api/files"),api("/api/me")]),j=rs[0];S.me=rs[1];S.cnt={f:rs[1].followers||0,g:rs[1].following||0};
    S.files=j.files;S.folders=j.folders;S.usage={used:j.used,quota:j.quota};
    swap("app");
    hdrMe();
    if(S.cwd&&!fById(S.cwd))S.cwd=0;
    if(S.trashV)await loadTrash();
    render(o.anim||"stagger");
  }catch(e){
    if(e.message=="Please log in"||$("#app").hidden){swap("login")}
    else toast(e.message);
  }
  ldr(false);unreadNow();
}
function render(anim){
  var q=S.q.trim().toLowerCase(),T=S.trashV,i;
  var base=T?S.trash:S.files;
  var scope=(q||T)?base:base.filter(function(f){return f.folder_id==S.cwd});
  var dirs=T?[]:(q?S.folders:S.folders.filter(function(d){return d.parent_id==S.cwd}));
  var c={all:scope.length,img:0,vid:0,aud:0,doc:0};
  scope.forEach(function(f){c[bucket(kind(f.mime,f.name))]++});
  var files=scope.filter(function(f){return(S.filter=="all"||bucket(kind(f.mime,f.name))==S.filter)&&(!q||f.name.toLowerCase().indexOf(q)>=0)});
  dirs=dirs.filter(function(d){return S.filter=="all"&&(!q||d.name.toLowerCase().indexOf(q)>=0)});
  S.view=files;
  var tot=0;S.files.forEach(function(f){tot+=f.size});
  $("#stats").textContent=S.files.length+" files · "+S.folders.length+" folders · "+sz(tot);
  var u=S.usage||{used:0,quota:1},pc=Math.min(1,u.used/u.quota),sf=$("#sfill");
  sf.style.transform="scaleX("+pc+")";sf.className=pc>.9?"hot":"";
  $("#stxt").textContent=sz(u.used)+" used of "+sz(u.quota)+" · "+sz(Math.max(0,u.quota-u.used))+" free";
  var TB=[["all","All"],["img","Photos"],["vid","Videos"],["aud","Music"],["doc","Files"]];
  $("#tabs").innerHTML=TB.map(function(t){return '<button type="button" class="tab'+(S.filter==t[0]?" on":"")+'" data-k="'+t[0]+'">'+t[1]+" "+c[t[0]]+"</button>"}).join("");
  var cr=$("#crumb");
  if(T)cr.innerHTML='<span class="cur">&#128465; Trash <small style="color:var(--mut);font-weight:600">· items are deleted after 30 days</small></span>';
  else if(q)cr.innerHTML='<span class="cur">Results for "'+esc(S.q.trim())+'"</span>';
  else{
    var P=dpath(S.cwd),h=P.length?'<button type="button" data-c="0">My Drive</button>':'<span class="cur">My Drive</span>';
    P.forEach(function(d,k){h+="<i>&#8250;</i>"+(k<P.length-1?'<button type="button" data-c="'+d.id+'">'+esc(d.name)+"</button>":'<span class="cur">'+esc(d.name)+"</span>")});
    cr.innerHTML=h;
  }
  $("#app").classList.toggle("trashm",T);
  $("#trb").innerHTML=T?"&#8249; Back to files":"&#128465; Trash";
  var html="",n=0;
  dirs.forEach(function(d){
    var cnt=S.files.filter(function(x){return x.folder_id==d.id}).length+S.folders.filter(function(x){return x.parent_id==d.id}).length;
    html+='<div class="tile dir'+(S.sel["d"+d.id]?" sel":"")+'" data-t="d" data-id="'+d.id+'" style="--d:'+Math.min(n++,14)+'"><div class="doc"><div class="fold">&#128193;</div></div><span class="ck"></span><button class="mb" type="button" aria-label="More">&#8943;</button><div class="cap"><b>'+hlt(d.name,q)+"</b><span>"+cnt+(cnt==1?" item":" items")+"</span></div></div>";
  });
  files.forEach(function(f){
    var k=kind(f.mime,f.name),src="/api/file/"+f.id,m,fl=f.np>0;
    if(fl)m='<div class="doc"><div class="fold">&#128230;</div></div><div class="pc">'+f.np+" parts</div>";
    else if(k=="img")m='<img loading="lazy" alt="" src="'+src+'">';
    else if(k=="vid")m='<video muted playsinline preload="metadata" src="'+src+'#t=0.5"></video><div class="play">&#9654;</div>';
    else if(k=="aud")m='<div class="doc"><div class="fold">&#127925;</div></div>';
    else m='<div class="doc"><b>'+esc(ext(f.name))+"</b></div>";
    var sub=sz(f.size);
    if(T){var dd=Math.floor((Date.now()-f.deleted_at)/86400000);sub+=" · "+(dd<1?"today":dd+"d ago")}
    else if(f.sh)sub+=" · &#128279; shared";
    html+='<div class="tile'+(fl?" fld":(k=="img"||k=="vid")?" sk":"")+(S.sel["f"+f.id]?" sel":"")+'" data-t="f" data-id="'+f.id+'" data-x="'+esc(ext(f.name))+'" style="--d:'+Math.min(n++,14)+'">'+m+'<span class="ck"></span><button class="mb" type="button" aria-label="More">&#8943;</button><div class="cap"><b>'+hlt(f.name,q)+"</b><span>"+sub+"</span></div></div>";
  });
  var g=$("#grid");
  g.className="grid a-"+(anim||"stagger")+(S.selMode?" selm":"");
  g.innerHTML=html;
  var em=$("#empty");
  em.hidden=n>0;
  em.innerHTML=T?"<b>Trash is empty</b>Deleted files show up here for 30 days.":q?'<b>No matches</b>Nothing found for "'+esc(S.q.trim())+'".':S.cwd?"<b>This folder is empty</b>Tap Upload to add files here.":"<b>Nothing here yet</b>Tap Upload to add your first file (up to 2 GB).";
  g.querySelectorAll(".tile img,.tile video").forEach(function(el){
    el.addEventListener("error",function(){var t=el.parentNode,d=document.createElement("div");d.className="doc";d.innerHTML="<b>"+esc(t.getAttribute("data-x")||"FILE")+"</b>";t.replaceChild(d,el);t.classList.remove("sk")});
  });
  g.querySelectorAll(".tile.sk").forEach(function(t){
    var el=t.querySelector("img,video");if(!el)return;
    var d=function(){t.classList.remove("sk")};el.addEventListener("load",d);el.addEventListener("loadeddata",d);
  });
  updateBulk();
}

/* ---- navigation ---- */
function openDir(id){S.cwd=id;S.q="";$("#q").value="";render("cascade");window.scrollTo({top:0,behavior:"smooth"})}
function goDir(id){var back=dpath(id).length<dpath(S.cwd).length;S.cwd=id;S.q="";$("#q").value="";render(back?"back":"cascade")}
$("#crumb").addEventListener("click",function(e){var b=e.target.closest("button");if(b)goDir(+b.getAttribute("data-c"))});
$("#tabs").addEventListener("click",function(e){var k=e.target.getAttribute("data-k");if(k){S.filter=k;render("fade")}});
var qT;
$("#q").addEventListener("input",function(){var v=this.value;clearTimeout(qT);qT=setTimeout(function(){S.q=v;render("fade")},300)});
function openFile(id){var i=-1;S.view.forEach(function(f,k){if(f.id==id)i=k});if(i>=0)openLb(i)}

/* ---- tiles: tap, long press, menu ---- */
var lpT,lpF=false;
function keyOf(t){return t.getAttribute("data-t")+t.getAttribute("data-id")}
$("#grid").addEventListener("click",function(e){
  var t=e.target.closest(".tile");if(!t||t.classList.contains("skel"))return;
  if(lpF){lpF=false;return}
  if(e.target.closest(".mb")){sheetFor(t);return}
  if(S.selMode){toggleSel(t);return}
  if(t.getAttribute("data-t")=="d")openDir(+t.getAttribute("data-id"));else openFile(+t.getAttribute("data-id"));
});
$("#grid").addEventListener("touchstart",function(e){
  var t=e.target.closest(".tile");if(!t||S.selMode||t.classList.contains("skel"))return;
  lpF=false;clearTimeout(lpT);
  lpT=setTimeout(function(){lpF=true;setSel(true);toggleSel(t);try{navigator.vibrate(18)}catch(x){}},520);
},{passive:true});
["touchend","touchmove","touchcancel"].forEach(function(ev){$("#grid").addEventListener(ev,function(){clearTimeout(lpT)},{passive:true})});

/* ---- selection / bulk ---- */
function setSel(on){
  S.selMode=on;if(!on)S.sel={};
  $("#grid").classList.toggle("selm",on);
  document.querySelectorAll(".tile.sel").forEach(function(t){if(!on)t.classList.remove("sel")});
  $("#sm").innerHTML=on?"&#10005; Cancel":"&#9745; Select";
  updateBulk();
}
function toggleSel(t){var k=keyOf(t);if(S.sel[k]){delete S.sel[k];t.classList.remove("sel")}else{S.sel[k]=1;t.classList.add("sel")}updateBulk()}
function updateBulk(){
  var n=Object.keys(S.sel).length,b=$("#bulk");
  $("#bn").textContent=n+" selected";b.setAttribute("data-m",S.trashV?"t":"n");b.classList.toggle("on",S.selMode);
}
function selIds(){var f=[],d=[];Object.keys(S.sel).forEach(function(k){(k.charAt(0)=="d"?d:f).push(+k.slice(1))});return{f:f,d:d}}
function selEls(){return Array.prototype.slice.call(document.querySelectorAll(".tile.sel"))}
$("#sm").onclick=function(){setSel(!S.selMode)};
$("#bx").onclick=function(){setSel(false)};
$("#bsa").onclick=function(){document.querySelectorAll(".tile:not(.skel)").forEach(function(t){S.sel[keyOf(t)]=1;t.classList.add("sel")});updateBulk()};
$("#bdl").onclick=function(){var s=selIds();if(s.f.length||s.d.length)askTrash(s.f,s.d,selEls())};
$("#bmv").onclick=function(){var s=selIds();if(s.f.length||s.d.length)moveItems(s.f,s.d)};
$("#brs").onclick=function(){var s=selIds();if(s.f.length)restore(s.f)};
$("#bpg").onclick=function(){var s=selIds();if(s.f.length)askPurge(s.f)};

/* ---- dialogs, sheet, folder picker ---- */
function dlg(o,cb){
  $("#dt").textContent=o.title;$("#dp").textContent=o.text||"";$("#dp").hidden=!o.text;
  var i=$("#di");i.hidden=o.input===undefined;
  if(!i.hidden){i.value=o.input;i.placeholder=o.ph||""}
  var k=$("#dk");k.textContent=o.ok||"OK";k.className="btn"+(o.danger?" pink":"");
  $("#dlg").hidden=false;S.dcb=cb;
  if(!i.hidden)setTimeout(function(){i.focus();i.select()},80);
}
function dlgOk(){var v=$("#di").hidden?true:$("#di").value.trim();if(v==="")return;$("#dlg").hidden=true;var f=S.dcb;S.dcb=null;if(f)f(v)}
$("#dk").onclick=dlgOk;
$("#dc").onclick=function(){$("#dlg").hidden=true;S.dcb=null};
$("#di").addEventListener("keydown",function(e){if(e.key=="Enter")dlgOk()});
function openSheet(title,acts){
  var b=$("#shb");b.innerHTML="";
  var h=document.createElement("h4");h.textContent=title;b.appendChild(h);
  acts.forEach(function(a){var x=document.createElement("button");x.type="button";if(a.d)x.className="d";x.innerHTML=a.i+" <span></span>";x.lastChild.textContent=a.l;x.onclick=function(){closeSheet();a.f()};b.appendChild(x)});
  $("#sh").hidden=false;
}
function closeSheet(){$("#sh").hidden=true}
$("#sh").addEventListener("click",function(e){if(e.target==this)closeSheet()});
function pickFolder(excl,cb){
  var h='<button type="button" class="prow pk" data-f="0"><span>&#128193; My Drive</span></button>';
  (function walk(p,dep){S.folders.filter(function(d){return d.parent_id==p&&excl.indexOf(d.id)<0}).forEach(function(d){h+='<button type="button" class="prow pk" data-f="'+d.id+'" style="padding-left:'+(14+dep*18)+'px"><span>&#128193; '+esc(d.name)+"</span></button>";walk(d.id,dep+1)})})(0,1);
  $("#mvl").innerHTML=h;$("#mv").hidden=false;S.pk=cb;
}
$("#mvl").addEventListener("click",function(e){var b=e.target.closest(".pk");if(!b)return;$("#mv").hidden=true;var f=S.pk;S.pk=null;if(f)f(+b.getAttribute("data-f"))});
$("#mvc").onclick=function(){$("#mv").hidden=true;S.pk=null};

/* ---- actions ---- */
function animOut(els){return new Promise(function(r){if(!els.length)return r();els.forEach(function(el){el.classList.add("gone")});setTimeout(r,580)})}
function askTrash(fids,dids,els){
  var n=fids.length+dids.length;
  dlg({title:"Move to Trash?",text:n+(n>1?" items":" item")+" will move to Trash. You can restore them for 30 days.",ok:"Move to Trash",danger:1},async function(){
    await animOut(els);
    try{
      if(fids.length)await api("/api/trash/add",jp({ids:fids}));
      for(var i=0;i<dids.length;i++)await api("/api/folder/delete",jp({id:dids[i]}));
      toast(n+(n>1?" items":" item")+" moved to Trash",fids.length&&!dids.length?"Undo":null,function(){restore(fids)});
    }catch(e){toast(e.message)}
    setSel(false);load({anim:"none"});
  });
}
function askPurge(fids,all){
  dlg({title:all?"Empty Trash?":"Delete forever?",text:"This cannot be undone.",ok:all?"Empty Trash":"Delete forever",danger:1},async function(){
    try{await api("/api/purge",jp(all?{all:true}:{ids:fids}));toast("Deleted forever")}catch(e){toast(e.message)}
    setSel(false);load({anim:"none"});
  });
}
async function restore(fids){try{await api("/api/restore",jp({ids:fids}));toast("Restored")}catch(e){toast(e.message)}setSel(false);load({anim:"none"})}
function moveItems(fids,dids){pickFolder(dids,async function(to){try{await api("/api/move",jp({files:fids,folders:dids,to:to}));toast("Moved")}catch(e){toast(e.message)}setSel(false);load({anim:"none"})})}
function newFolder(){dlg({title:"New folder",input:"",ph:"Folder name",ok:"Create"},async function(v){try{await api("/api/folder",jp({name:v,parent:S.cwd}));toast("Folder created");load({anim:"stagger"})}catch(e){toast(e.message)}})}
function renameDir(d){dlg({title:"Rename folder",input:d.name,ok:"Rename"},async function(v){try{await api("/api/folder/rename",jp({id:d.id,name:v}));toast("Renamed");load({anim:"none"})}catch(e){toast(e.message)}})}
async function shareFile(f){
  try{var j=await api("/api/share",jp({id:f.id}));f.sh=j.token;showCode(location.origin+"/s/"+j.token,"Share link","Anyone with this link can open this file. Stop sharing any time from the file menu.",null,"Done")}
  catch(e){toast(e.message)}
}
function dlFile(f){
  if(f.np>24){toast("Very large file: open it and use Download all parts");return}
  var a=document.createElement("a");a.href="/api/file/"+f.id+"?dl=1";a.download=f.name;document.body.appendChild(a);a.click();document.body.removeChild(a);
}
function sheetFor(t){
  var ty=t.getAttribute("data-t"),id=+t.getAttribute("data-id");
  if(ty=="d"){
    var d=fById(id);
    openSheet(d.name,[
      {i:"&#128194;",l:"Open",f:function(){openDir(id)}},
      {i:"&#9998;",l:"Rename",f:function(){renameDir(d)}},
      {i:"&#10140;",l:"Move to...",f:function(){moveItems([],[id])}},
      {i:"&#128465;",l:"Delete",d:1,f:function(){askTrash([],[id],[t])}}]);
    return;
  }
  var f=fileById(id);if(!f)return;
  if(S.trashV){
    openSheet(f.name,[
      {i:"&#9851;",l:"Restore",f:function(){restore([f.id])}},
      {i:"&#10060;",l:"Delete forever",d:1,f:function(){askPurge([f.id])}}]);
    return;
  }
  var a=[{i:"&#128065;",l:"Open",f:function(){openFile(f.id)}},
    {i:"&#11015;",l:"Download",f:function(){dlFile(f)}},
    {i:"&#128279;",l:f.sh?"Copy share link":"Get share link",f:function(){if(f.sh)copyText(location.origin+"/s/"+f.sh).then(function(ok){toast(ok?"Link copied":"Could not copy")});else shareFile(f)}}];
  if(f.sh)a.push({i:"&#128683;",l:"Stop sharing",f:async function(){try{await api("/api/unshare",jp({id:f.id}));f.sh=null;toast("Sharing stopped");render("none")}catch(e){toast(e.message)}}});
  a.push({i:"&#10140;",l:"Move to...",f:function(){moveItems([f.id],[])}});
  a.push({i:"&#128465;",l:"Delete",d:1,f:function(){askTrash([f.id],[],[t])}});
  openSheet(f.name,a);
}
$("#nf").onclick=newFolder;
async function showTrash(on){
  S.q="";$("#q").value="";S.filter="all";setSel(false);
  if(on){try{await loadTrash()}catch(e){toast(e.message);return}}
  S.trashV=on;render("stagger");window.scrollTo({top:0});
}
$("#trb").onclick=function(){showTrash(!S.trashV)};
$("#et").onclick=function(){if(S.trash.length)askPurge([],true);else toast("Trash is already empty")};

/* ---- pull to refresh ---- */
(function(){
  var y0=0,dy=0,on=false,p=$("#ptr");
  window.addEventListener("touchstart",function(e){
    on=!$("#app").hidden&&window.scrollY<=0&&$("#lb").hidden&&$("#sh").hidden&&e.touches.length==1;
    if(on){y0=e.touches[0].clientY;dy=0}
  },{passive:true});
  window.addEventListener("touchmove",function(e){
    if(!on)return;
    dy=(e.touches[0].clientY-y0)*0.5;
    if(dy<=0){dy=0;p.style.opacity=0;return}
    var d=Math.min(dy,90);
    p.style.transition="none";p.style.opacity=Math.min(1,d/50);p.style.transform="translateY("+(d-70)+"px)";p.firstChild.style.transform="rotate("+(d*5)+"deg)";
  },{passive:true});
  window.addEventListener("touchend",function(){
    if(!on)return;on=false;
    p.style.transition="transform .4s var(--spring),opacity .3s";
    if(dy>=64){
      p.style.transform="translateY(14px)";p.style.opacity=1;p.classList.add("spin");
      load({skel:true,anim:"stagger"}).then(function(){setTimeout(function(){p.classList.remove("spin");p.firstChild.style.transform="";p.style.transform="";p.style.opacity=0},350)});
    }else{p.style.transform="";p.style.opacity=0}
    dy=0;
  },{passive:true});
})();

/* ---- install prompt + connection state ---- */
var ip=null;
window.addEventListener("beforeinstallprompt",function(e){e.preventDefault();ip=e;if(!(tg&&tg.initData))$("#inst").hidden=false});
$("#inst").onclick=function(){if(!ip)return;ip.prompt();ip.userChoice.then(function(){ip=null;$("#inst").hidden=true})};
window.addEventListener("appinstalled",function(){$("#inst").hidden=true});
window.addEventListener("offline",function(){toast("You are offline")});
window.addEventListener("online",function(){toast("Back online")});

function clearUrls(){S.urls.forEach(function(u){URL.revokeObjectURL(u)});S.urls=[]}
function stopAudio(){var a=document.getElementById("au");if(a){a.pause();a.removeAttribute("src");try{a.load()}catch(e){}}}
function openLb(i,force){
  if(i<0||i>=S.view.length)return;
  if(S.view[i].np>0&&!force){openFolder(i);return}
  S.cur=i;var f=S.view[i],k=kind(f.mime,f.name),src="/api/file/"+f.id,st=$("#lbst"),nav=true;
  stopAudio();clearUrls();st.className="stage";if(!window.__vw)st.innerHTML='<div class="lsp"><span class="spin big"></span></div>';
  $("#lb").hidden=false;document.body.style.overflow="hidden";
  $("#lbn").textContent=f.name;$("#lbs").textContent=sz(f.size)+" · "+(i+1)+"/"+S.view.length;
  $("#lbx").textContent=S.trashV?"Delete forever":"Delete";$("#lbd").href=src+"?dl=1";$("#lbd").hidden=f.np>24;
  if(k=="img"||k=="vid"){
    st.innerHTML=(k=="img"?'<img alt="" src="'+src+'">':'<video src="'+src+'" controls autoplay playsinline preload="metadata"></video>')+'<div class="lsp" id="lsp"><span class="spin big"></span></div>';
    var m=st.querySelector("img,video");
    var hide=function(){var l=$("#lsp");if(l)l.hidden=true};
    m.addEventListener("load",hide);m.addEventListener("loadeddata",hide);m.addEventListener("playing",hide);
    m.addEventListener("waiting",function(){var l=$("#lsp");if(l)l.hidden=false});
    m.addEventListener("error",function(){hide();m.outerHTML='<div class="nope"><p>Preview is not available for this file here. Tap Download to open it.</p></div>'});
  }else if(k=="aud")need(function(){renderAudio(f,src,st)});
  else if(k=="code"){nav=false;need(function(){renderCode(f,src,st)})}
  else if(k=="zip"){nav=false;need(function(){renderZip(f,src,st)})}
  else if(k=="pdf"){nav=false;st.className="stage wide";st.innerHTML='<div class="pdfw"><iframe src="'+src+'"></iframe><p class="sub" style="max-width:none">If the PDF does not show here, tap Download.</p></div>'}
  else st.innerHTML='<div class="nope"><div class="bigbadge">'+esc(ext(f.name))+'</div><p>No preview for this file type. Tap Download to open it.</p></div>';
  if(nav){
    st.insertAdjacentHTML("beforeend",'<button class="nav l" id="pv" type="button">&#8249;</button><button class="nav r" id="nx" type="button">&#8250;</button>');
    $("#pv").onclick=function(){openLb(S.cur-1,true)};$("#nx").onclick=function(){openLb(S.cur+1,true)};
  }
}


async function openFolder(i){
  var f=S.view[i];S.fcur=i;
  $("#fn").textContent=f.name;$("#fs").textContent=f.np+" parts \u00b7 "+sz(f.size);
  $("#ffull").href="/api/file/"+f.id+"?dl=1";$("#ffull").hidden=f.np>24;$("#fnote").hidden=f.np<=24;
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
$("#fdel").onclick=function(){var f=S.view[S.fcur];if(!f)return;$("#fdl").hidden=true;if(S.trashV)askPurge([f.id]);else askTrash([f.id],[],[])};
function closeLb(){stopAudio();$("#lb").hidden=true;$("#lbst").innerHTML="";$("#lbst").className="stage";clearUrls();document.body.style.overflow=""}
$("#lbc").onclick=closeLb;
$("#lbx").onclick=function(){var f=S.view[S.cur];if(!f)return;closeLb();if(S.trashV)askPurge([f.id]);else askTrash([f.id],[],[])};
document.addEventListener("keydown",function(e){if($("#lb").hidden)return;if(e.key=="Escape")closeLb();if(e.key=="ArrowLeft")openLb(S.cur-1,true);if(e.key=="ArrowRight")openLb(S.cur+1,true)});

var CH=18*1024*1024,MAXF=2*1024*1024*1024;
function post(url,fd,onp){return new Promise(function(res){var x=new XMLHttpRequest();x.open("POST",url);x.upload.onprogress=function(e){if(e.lengthComputable)onp(e.loaded)};x.onload=function(){var j={};try{j=JSON.parse(x.responseText)}catch(e){}res({ok:x.status<300,err:j.error||("HTTP "+x.status+" "+String(x.responseText||"").replace(/<[^>]*>/g," ").replace(/ +/g," ").trim().slice(0,90))})};x.onerror=function(){res({ok:false,err:"Network error"})};x.send(fd)})}
async function up(f,row){
  function pct(v){row.fl.style.transform="scaleX("+Math.min(1,v/f.size)+")"}
  var r,fd;
  if(f.size<=CH){fd=new FormData();fd.append("file",f);fd.append("folder",S.cwd);r=await post("/api/upload",fd,pct)}
  else{
    var uid=(window.crypto&&crypto.randomUUID)?crypto.randomUUID():String(Date.now())+Math.random().toString(16).slice(2);
    var total=Math.ceil(f.size/CH);
    for(var i=0;i<total;i++){
      row.st.textContent="Part "+(i+1)+"/"+total;
      fd=new FormData();fd.append("file",f.slice(i*CH,Math.min(f.size,(i+1)*CH)),"part");
      fd.append("folder",S.cwd);fd.append("uid",uid);fd.append("idx",i);fd.append("total",total);fd.append("name",f.name);fd.append("mime",f.type||"application/octet-stream");
      r=await post("/api/upload-part",fd,(function(base){return function(l){pct(base+l)}})(i*CH));
      if(!r.ok)break;
    }
  }
  if(r.ok){row.fl.style.transform="scaleX(1)";row.el.className="up ok";row.st.textContent="Done"}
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
    if(f.size>MAXF){el.className="up bad";row.st.textContent="Over 2 GB";continue}
    row.st.textContent=sz(f.size);
    if(await up(f,row))n++;
  }
  $("#f").value="";
  if(n){toast(n+(n>1?" files":" file")+" uploaded");load({anim:"stagger"})}
  setTimeout(function(){qd.innerHTML=""},4000);
}
$("#f").addEventListener("change",function(){if(this.files.length)uploadAll(Array.prototype.slice.call(this.files))});
window.addEventListener("dragover",function(e){e.preventDefault()});
window.addEventListener("drop",function(e){e.preventDefault();if(!$("#app").hidden&&e.dataTransfer.files.length)uploadAll(Array.prototype.slice.call(e.dataTransfer.files))});


function cu(v){return String(v).toLowerCase().split(" ").join("_").replace(/[^a-z0-9_]/g,"").slice(0,20)}
var SIL='<svg viewBox="0 0 24 24" style="width:62%;height:62%" fill="rgba(255,255,255,.92)"><circle cx="12" cy="9" r="4"/><path d="M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7z"/></svg>';
function avHtml(m){return m.avatar?'<img alt="" src="/api/avatar/'+m.id+"?v="+(S.av||1)+'">':SIL}
function hdrMe(){var m=S.me;if(!m)return;$("#un").textContent=m.nickname;$("#av").innerHTML=avHtml(m);$("#hi").textContent="Hi, "+m.nickname}
function renderProf(){
  var m=S.me;if(!m)return;
  $("#pavc").innerHTML=avHtml(m);$("#pnn").textContent=m.nickname;$("#padm").hidden=!m.admin;
  $("#pun").textContent="@"+m.username;$("#pun3").textContent="@"+m.username;$("#pbio").textContent=m.bio||"Add a bio";$("#pbio").style.opacity=m.bio?.85:.45;
  $("#admb").hidden=!m.admin;$("#pf1").textContent=S.cnt?S.cnt.f:0;$("#pf2").textContent=S.cnt?S.cnt.g:0;$("#ps1").textContent=S.files.length;$("#ps2").textContent=S.folders.length;$("#ps3").textContent=sz(S.usage?S.usage.used:0);
  $("#swTh").classList.toggle("on",curTheme()=="light");$("#swOn").classList.toggle("on",!m.hide_online);$("#swDm").classList.toggle("on",!m.no_dm);
}
async function saveMe(b){try{S.me=await api("/api/me",jp(b));hdrMe();renderProf()}catch(e){toast(e.message)}}
$("#chipb").onclick=function(){go("prof")};
$("#admb").onclick=function(){need2(function(){SOC.admin()})};
$("#pfw").onclick=function(){need2(function(){SOC.people(S.me.id,"followers")})};
$("#pfg").onclick=function(){need2(function(){SOC.people(S.me.id,"following")})};
function unreadNow(){if(!S.me||document.hidden||$("#tbar").hidden)return;api("/api/unread").then(function(j){var b=$("#chb");b.hidden=!j.n;b.textContent=j.n>99?"99+":j.n}).catch(function(){})}
setInterval(unreadNow,20000);
$("#swTh").onclick=function(){setTheme(curTheme()=="light"?"dark":"light",true);setTimeout(renderProf,50)};
$("#swOn").onclick=function(){saveMe({hide_online:!S.me.hide_online})};
$("#swDm").onclick=function(){saveMe({no_dm:!S.me.no_dm})};
document.querySelectorAll(".thb").forEach(function(b){b.addEventListener("click",function(){setTimeout(renderProf,50)})});
$("#pedit").onclick=function(){$("#en").value=S.me.nickname;$("#eb").value=S.me.bio;$("#ped").hidden=false};
$("#epc").onclick=function(){$("#ped").hidden=true};
$("#eps").onclick=function(){var n=$("#en").value.trim();if(!n){toast("Enter your name");return}$("#ped").hidden=true;saveMe({nickname:n,bio:$("#eb").value.trim()})};
function resizeSq(file,size,cb){
  var img=new Image(),u=URL.createObjectURL(file);
  img.onload=function(){var m=Math.min(img.width,img.height),c=document.createElement("canvas");c.width=c.height=size;c.getContext("2d").drawImage(img,(img.width-m)/2,(img.height-m)/2,m,m,0,0,size,size);URL.revokeObjectURL(u);c.toBlob(cb,"image/jpeg",0.88)};
  img.onerror=function(){URL.revokeObjectURL(u);cb(null)};img.src=u;
}
$("#pcam").onclick=function(e){e.stopPropagation();$("#pfile").click()};
$("#pav").onclick=function(){$("#pfile").click()};
$("#pfile").addEventListener("change",function(){
  var f=this.files[0];this.value="";if(!f)return;
  toast("Uploading photo...");
  resizeSq(f,360,function(bl){
    if(!bl){toast("Could not read this image");return}
    var fd=new FormData();fd.append("file",bl,"avatar.jpg");
    post("/api/avatar",fd,function(){}).then(function(r){if(r.ok){S.av=Date.now();S.me.avatar=true;hdrMe();renderProf();toast("Profile photo updated")}else toast(r.err)});
  });
});
async function sugg(name,box,input){
  try{var j=await api("/api/suggest",jp({name:name}));var h="";j.names.forEach(function(n){h+='<button type="button" data-u="'+n+'">@'+n+"</button>"});box.innerHTML=h;box.hidden=!j.names.length;return j.names}catch(e){return[]}
}
var sgT;
$("#nm").addEventListener("input",function(){var v=this.value.trim();clearTimeout(sgT);if(v.length<2){$("#sg").hidden=true;return}sgT=setTimeout(function(){sugg(v,$("#sg")).then(function(n){if(n.length&&!$("#u").value)$("#u").value=n[0]})},300)});
$("#sg").addEventListener("click",function(e){var u=e.target.getAttribute("data-u");if(u)$("#u").value=u});
$("#u").addEventListener("input",function(){if(S.mode=="reg")this.value=cu(this.value)});
$("#pun2").onclick=function(){$("#nu").value=S.me.username;$("#np").value="";$("#nmsg").textContent="";$("#unm").hidden=false;sugg(S.me.nickname,$("#nchips"))};
$("#nchips").addEventListener("click",function(e){var u=e.target.getAttribute("data-u");if(u)$("#nu").value=u});
$("#nu").addEventListener("input",function(){this.value=cu(this.value)});
$("#nuc").onclick=function(){$("#unm").hidden=true};
$("#nus").onclick=async function(){
  try{S.me=await api("/api/username",jp({username:$("#nu").value,password:$("#np").value}));$("#unm").hidden=true;hdrMe();renderProf();toast("Username changed. Use it to log in next time.")}
  catch(e){$("#nmsg").textContent=e.message}
};
var lastBack=0;
function backAction(){
  var i,m=["#dlg","#mv","#sh","#mdl","#kdl","#ped","#unm","#fdl"];
  for(i=0;i<m.length;i++){var el=$(m[i]);if(el&&!el.hidden){if(m[i]=="#mdl")$("#mok").click();else el.hidden=true;return true}}
  if(!$("#cwv").hidden){closeChat();return true}
  if(!$("#gb").hidden){$("#gb").hidden=true;$("#gq").value="";return true}
  var o=document.querySelectorAll(".ov");if(o.length){o[o.length-1].close();return true}
  if(!$("#lb").hidden){closeLb();return true}
  if($("#app").hidden&&$("#prof").hidden&&$("#srch")&&$("#srch").hidden&&$("#chat")&&$("#chat").hidden)return false;
  if(TAB!="home"){go("home");return true}
  if(S.selMode){setSel(false);return true}
  if(S.trashV){showTrash(false);return true}
  if(S.q){S.q="";$("#q").value="";render("back");return true}
  if(S.cwd){var f=fById(S.cwd);S.cwd=f?f.parent_id:0;render("back");return true}
  return false;
}
history.replaceState({r:1},"");history.pushState({g:1},"");
window.addEventListener("popstate",function(e){
  if(e.state&&e.state.g)return;
  if(backAction()){history.pushState({g:1},"");return}
  if(Date.now()-lastBack<2200){history.back();return}
  lastBack=Date.now();toast("Press back again to exit");history.pushState({g:1},"");
});
var CHAT_URL="https://atulyaraj4358-cmd.github.io/atulya-s_chat/",CHAT_NAME="Buzz";
$("#fcn").textContent=CHAT_NAME;$("#cwt").textContent=CHAT_NAME;$("#cwo").href=CHAT_URL;
function openChat(){
  var w=$("#cwv");
  if(!w.getAttribute("data-l")){
    var f=document.createElement("iframe");f.src=CHAT_URL;f.title=CHAT_NAME;f.setAttribute("referrerpolicy","no-referrer");f.setAttribute("allow","clipboard-write");
    f.addEventListener("load",function(){$("#cwl").hidden=true});$("#cwb").appendChild(f);w.setAttribute("data-l","1");
  }
  w.hidden=false;w.classList.remove("vin");void w.offsetWidth;w.classList.add("vin");$("#fchat").hidden=true;document.body.style.overflow="hidden";
}
function closeChat(){$("#cwv").hidden=true;$("#fchat").hidden=$("#tbar").hidden;document.body.style.overflow=""}
$("#fchat").onclick=openChat;$("#cwx").onclick=closeChat;
$("#cwr").onclick=function(){var f=$("#cwb iframe");if(f){$("#cwl").hidden=false;f.src=CHAT_URL}};
function openExt(u){
  if(window.AtulyaApp&&window.AtulyaApp.ghost&&u.indexOf("http")==0){window.AtulyaApp.ghost(u);return}
  if(tg&&tg.initData&&tg.openLink){tg.openLink(u,{try_instant_view:false});return}
  var a=document.createElement("a");a.href=u;a.target="_blank";a.rel="noopener noreferrer";document.body.appendChild(a);a.click();document.body.removeChild(a);
}
function ghostGo(v){
  v=v.trim();if(!v)return;
  var l=v.toLowerCase(),u;
  if(l.indexOf("http://")==0||l.indexOf("https://")==0)u=v;
  else if(l.indexOf(" ")<0&&l.indexOf(".")>0)u="https://"+v;
  else u="https://duckduckgo.com/?q="+encodeURIComponent(v);
  $("#gq").value="";openExt(u);
}
function openGhost(){var g=$("#gb");g.hidden=false;g.classList.remove("vin");void g.offsetWidth;g.classList.add("vin");setTimeout(function(){$("#gq").focus()},350)}
$("#gbh").onclick=openGhost;$("#gbr").onclick=openGhost;
$("#gbx").onclick=function(){$("#gb").hidden=true;$("#gq").value=""};
$("#ggo").onclick=function(){ghostGo($("#gq").value)};
$("#gq").addEventListener("keydown",function(e){if(e.key=="Enter")ghostGo(this.value)});
$("#gb").addEventListener("click",function(e){var u=e.target.getAttribute&&e.target.getAttribute("data-u");if(u)openExt(u)});
$("#f").addEventListener("click",function(){this.value=""});
load();
</script></body></html>`;
