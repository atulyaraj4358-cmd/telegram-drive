// Intro animation: served by index.js at /intro.css and /intro.js

export const INTRO_CSS = `
html:not(.intro-off) body::after{content:"";position:fixed;inset:0;background:#07070b;z-index:2147482000;animation:introFailsafe 0s 9s forwards}
@keyframes introFailsafe{to{visibility:hidden}}
html.intro-lock,html.intro-lock body{overflow:hidden}
#intro{position:fixed;inset:0;z-index:2147483000;overflow:hidden;background:#07070b;color:#fff;touch-action:none;font-family:system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;-webkit-tap-highlight-color:transparent}
#intro *{box-sizing:border-box}
#intro .i-dots{position:absolute;inset:0;width:100%;height:100%;z-index:1}
#intro .i-logo{position:absolute;left:50%;top:50%;width:clamp(72px,18vmin,130px);height:clamp(72px,18vmin,130px);margin:calc(clamp(72px,18vmin,130px) / -2) 0 0 calc(clamp(72px,18vmin,130px) / -2);z-index:3;opacity:0;filter:drop-shadow(0 0 14px rgba(255,214,10,.85)) drop-shadow(0 0 38px rgba(255,214,10,.45))}
#intro .i-logo svg{width:100%;height:100%;display:block}
#intro.s-logo .i-logo{animation:introLogo 1.7s linear both}
@keyframes introLogo{
0%{transform:scale(0) rotate(-270deg);opacity:0;animation-timing-function:cubic-bezier(.2,.9,.3,1.25)}
40%{transform:scale(1) rotate(0deg);opacity:1;animation-timing-function:ease-in-out}
52%{transform:scale(1.16) rotate(0deg);opacity:1;animation-timing-function:ease-in-out}
64%{transform:scale(.98) rotate(0deg);opacity:1;animation-timing-function:ease-in-out}
74%{transform:scale(1.12) rotate(0deg);opacity:1;animation-timing-function:ease-in}
100%{transform:scale(0) rotate(120deg);opacity:0}}
#intro .i-wipe{position:absolute;inset:0;z-index:2;background:#ffd60a;clip-path:circle(0% at 50% 50%);will-change:clip-path}
#intro.s-wipe .i-wipe{animation:introWipe .95s cubic-bezier(.7,0,.2,1) forwards}
@keyframes introWipe{to{clip-path:circle(112% at 50% 50%)}}
#intro .i-stage{position:absolute;left:50%;top:50%;width:min(94vw,1000px);aspect-ratio:5/2;transform:translate(-50%,-50%);z-index:3}
#intro .i-title{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;margin:0;padding-bottom:3%;font-size:clamp(40px,12.5vw,130px);font-weight:900;line-height:1;letter-spacing:-.02em;color:#ff2d8d;text-shadow:0 .05em 0 #0b0b12,0 .09em 0 rgba(11,11,18,.25);white-space:nowrap}
#intro .i-title span{display:inline-block;opacity:0;transform:translateY(.5em) scale(.55);filter:blur(16px);will-change:transform,opacity}
#intro .i-title span.sp{width:.3em}
#intro.s-title .i-title span{animation:introLetter .85s ease-out forwards;animation-delay:calc(var(--i) * 70ms)}
@keyframes introLetter{
0%{opacity:0;transform:translateY(.5em) scale(.55);filter:blur(16px);animation-timing-function:cubic-bezier(.3,1.2,.5,1)}
55%{opacity:1;transform:translateY(-.06em) scale(1.14);filter:blur(0);animation-timing-function:ease-in-out}
80%{opacity:1;transform:translateY(.015em) scale(.97);filter:blur(0);animation-timing-function:ease-in-out}
100%{opacity:1;transform:none;filter:blur(0)}}
#intro .i-ink{position:absolute;inset:0;width:100%;height:100%;overflow:visible;pointer-events:none}
#intro .i-ink path{fill:none;stroke:#0b0b12;stroke-linecap:round;stroke-linejoin:round;stroke-dasharray:1 1;stroke-dashoffset:1;opacity:0}
#intro.s-ink .i-ink path{animation:introInk var(--d) cubic-bezier(.6,.05,.3,1) var(--dl) forwards}
@keyframes introInk{0%{opacity:1;stroke-dashoffset:1}100%{opacity:1;stroke-dashoffset:0}}
#intro .i-card{position:absolute;left:61%;top:26%;width:26%;aspect-ratio:3/4;z-index:4;transform:translateY(120vh) rotate(18deg);will-change:transform}
#intro.s-card .i-card{animation:introCard .95s cubic-bezier(.3,1.35,.5,1) forwards}
@keyframes introCard{to{transform:translateY(0) rotate(-8deg)}}
#intro .i-card-in{position:relative;width:100%;height:100%;border-radius:16% / 12%;overflow:hidden;background:linear-gradient(140deg,#00e5ff 0%,#3a6bff 42%,#9b4dff 74%,#ff2d8d 100%);box-shadow:0 22px 44px rgba(0,0,0,.45),inset 0 0 0 2px rgba(255,255,255,.4)}
#intro.s-card .i-card-in{animation:introFloat 2.6s ease-in-out .9s infinite}
@keyframes introFloat{0%,100%{transform:translateY(0) rotate(0deg)}50%{transform:translateY(-3.5%) rotate(1.5deg)}}
#intro .i-card-in::before{content:"";position:absolute;inset:0;background:linear-gradient(115deg,rgba(255,255,255,.6) 0%,rgba(255,255,255,0) 42%)}
#intro .i-card-in::after{content:"";position:absolute;left:50%;top:5%;width:26%;height:3.2%;margin-left:-13%;border-radius:99px;background:rgba(7,7,11,.55)}
#intro .i-card-in svg{position:absolute;left:18%;top:30%;width:64%;height:auto}
#intro .i-panel{position:absolute;left:-12%;width:124%;top:-18vh;height:calc(100% + 18vh);z-index:5;border-radius:50% 50% 0 0 / 16vh 16vh 0 0;background:linear-gradient(165deg,#2f7bff 0%,#5b4bff 55%,#8a2dff 100%);transform:translateY(100%);will-change:transform}
#intro.s-panel .i-panel{animation:introPanel .85s cubic-bezier(.65,0,.2,1) forwards}
@keyframes introPanel{to{transform:translateY(0)}}
#intro.s-exit{animation:introExit .75s cubic-bezier(.7,0,.2,1) forwards}
#intro.s-skip{animation-duration:.45s}
@keyframes introExit{to{transform:translateY(-100%)}}
#intro .i-skip{position:absolute;z-index:6;top:calc(env(safe-area-inset-top,0px) + 14px);right:calc(env(safe-area-inset-right,0px) + 14px);padding:9px 16px;margin:0;width:auto;border:1px solid rgba(255,255,255,.35);border-radius:99px;background:rgba(7,7,11,.5);color:#fff;font:600 14px system-ui,sans-serif;cursor:pointer}
#intro .i-skip:focus-visible{outline:2px solid #ffd60a;outline-offset:2px}
@media (max-width:480px){#intro .i-card{left:58%;top:34%;width:30%}}
`;

export const INTRO_JS = `
(function () {
  var root = document.documentElement;
  if (window.__introRan) return;
  window.__introRan = true;
  if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    root.classList.add("intro-off");
    return;
  }

  var BRAND = "MY DRIVE";
  var el = document.createElement("div");
  el.id = "intro";
  el.setAttribute("aria-label", "Loading " + BRAND);

  var letters = "";
  for (var n = 0; n < BRAND.length; n++) {
    var ch = BRAND.charAt(n);
    letters += ch === " " ? '<span class="sp" style="--i:' + n + '"></span>' : '<span style="--i:' + n + '">' + ch + "</span>";
  }

  el.innerHTML =
    '<canvas class="i-dots"></canvas>' +
    '<div class="i-logo"><svg viewBox="0 0 100 100"><path d="M24 24 L76 76 M76 24 L24 76" stroke="#ffd60a" stroke-width="17" stroke-linecap="round" fill="none"/></svg></div>' +
    '<div class="i-wipe"></div>' +
    '<div class="i-stage">' +
      '<h1 class="i-title" aria-hidden="true">' + letters + "</h1>" +
      '<svg class="i-ink" viewBox="0 0 1000 400" preserveAspectRatio="xMidYMid meet" aria-hidden="true">' +
        '<path pathLength="1" style="--d:.7s;--dl:.35s" stroke-width="22" d="M70 312 C210 336 330 290 480 312 C640 336 790 294 935 318"/>' +
        '<path pathLength="1" style="--d:1.15s;--dl:0s" stroke-width="14" d="M880 66 C700 24 360 28 170 64 C40 90 26 192 80 252 C140 322 300 352 520 342"/>' +
        '<path pathLength="1" style="--d:.55s;--dl:.8s" stroke-width="11" d="M905 96 C978 146 978 254 908 304"/>' +
        '<path pathLength="1" style="--d:.4s;--dl:.55s" stroke-width="8" d="M58 58 C110 38 152 36 204 46"/>' +
      "</svg>" +
      '<div class="i-card"><div class="i-card-in">' +
        '<svg viewBox="0 0 64 56"><rect x="2" y="2" width="60" height="52" rx="9" fill="rgba(255,255,255,.28)" stroke="#fff" stroke-width="3"/><circle cx="46" cy="18" r="6" fill="#fff"/><path d="M6 46 L22 26 L34 40 L42 32 L58 46 Z" fill="#fff"/></svg>' +
      "</div></div>" +
    "</div>" +
    '<div class="i-panel"></div>' +
    '<button type="button" class="i-skip" aria-label="Skip intro">Skip</button>';

  document.body.appendChild(el);
  root.classList.add("intro-lock", "intro-off");

  var timers = [], done = false, skipped = false;
  function at(ms, fn) { timers.push(setTimeout(fn, ms)); }
  function cls(name) { return function () { el.classList.add(name); }; }

  /* ---- dot grid + diamond ripple ---- */
  var cv = el.querySelector(".i-dots");
  var cx = cv.getContext("2d");
  var dots = [], W = 0, H = 0, dpr = 1, gap = 28, maxD = 1, raf = 0, t0 = 0;
  var COLORS = ["#ff2d8d", "#00e5ff", "#ffffff", "#00e5ff", "#ff2d8d"];

  function layout() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = window.innerWidth; H = window.innerHeight;
    cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
    gap = Math.max(22, Math.min(40, Math.round(Math.min(W, H) / 16)));
    var cols = Math.ceil(W / gap) + 2, rows = Math.ceil(H / gap) + 2;
    var ox = (W - (cols - 1) * gap) / 2, oy = (H - (rows - 1) * gap) / 2;
    dots = [];
    for (var r = 0; r < rows; r++) {
      for (var c = 0; c < cols; c++) {
        var x = ox + c * gap, y = oy + r * gap;
        dots.push({ x: x, y: y, d: Math.abs(x - W / 2) + Math.abs(y - H / 2), col: COLORS[(c + r * 2) % COLORS.length] });
      }
    }
    maxD = W / 2 + H / 2;
  }

  function frame(now) {
    var t = now - t0;
    var fade = Math.min(1, t / 450);
    var speed = maxD / 1700;
    var w = Math.max(70, Math.min(W, H) * 0.16);
    var r0 = t * speed, r1 = (t - 650) * speed, r2 = (t - 1300) * speed;
    cx.setTransform(dpr, 0, 0, dpr, 0, 0);
    cx.clearRect(0, 0, W, H);
    for (var i = 0; i < dots.length; i++) {
      var p = dots[i], I = 0, x;
      x = (p.d - r0) / w; if (x > -3 && x < 3) I += Math.exp(-x * x);
      x = (p.d - r1) / w; if (x > -3 && x < 3) I += Math.exp(-x * x);
      x = (p.d - r2) / w; if (x > -3 && x < 3) I += Math.exp(-x * x);
      if (I > 1.2) I = 1.2;
      cx.globalAlpha = (0.2 + 0.8 * Math.min(I, 1)) * fade;
      cx.fillStyle = p.col;
      cx.beginPath();
      cx.arc(p.x, p.y, gap * (0.07 + 0.17 * I), 0, 6.2832);
      cx.fill();
    }
    raf = requestAnimationFrame(frame);
  }
  function startDots() { layout(); t0 = performance.now(); raf = requestAnimationFrame(frame); }
  function stopDots() { if (raf) cancelAnimationFrame(raf); raf = 0; cv.style.display = "none"; }
  function onResize() { if (raf) layout(); }
  window.addEventListener("resize", onResize);

  /* ---- finish / skip ---- */
  function finish() {
    if (done) return;
    done = true;
    for (var i = 0; i < timers.length; i++) clearTimeout(timers[i]);
    stopDots();
    window.removeEventListener("resize", onResize);
    document.removeEventListener("keydown", onKey);
    if (el.parentNode) el.parentNode.removeChild(el);
    root.classList.remove("intro-lock");
  }
  function skip() {
    if (done || skipped) return;
    skipped = true;
    for (var i = 0; i < timers.length; i++) clearTimeout(timers[i]);
    timers = [];
    stopDots();
    el.classList.add("s-skip", "s-exit");
    setTimeout(finish, 520);
  }
  function onKey(e) { if (e.key === "Escape" || e.key === "Enter") skip(); }
  el.addEventListener("click", skip);
  document.addEventListener("keydown", onKey);

  /* ---- timeline (ms) ---- */
  at(0, cls("s-logo"));
  at(1300, startDots);
  at(3000, cls("s-wipe"));
  at(3950, stopDots);
  at(3700, cls("s-title"));
  at(4450, cls("s-ink"));
  at(5050, cls("s-card"));
  at(5900, cls("s-panel"));
  at(6700, cls("s-exit"));
  at(7500, finish);
})();
`;
