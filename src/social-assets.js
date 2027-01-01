// Lazy-loaded: search, followers, chat, admin panel. Served at /social.js
export const SOCIAL_JS = `(function(){
var SOC=window.SOC={};
var CSS=[
".vw{max-width:640px;margin:auto;padding:calc(env(safe-area-inset-top,0px) + 14px) 14px calc(env(safe-area-inset-bottom,0px) + 110px)}",
".ov{position:fixed;inset:0;z-index:65;background:var(--ink);display:flex;flex-direction:column}",
".ovh{display:flex;align-items:center;gap:10px;padding:calc(env(safe-area-inset-top,0px) + 10px) 12px 10px;border-bottom:1px solid var(--glb);background:var(--gl);-webkit-backdrop-filter:blur(22px);backdrop-filter:blur(22px)}",
".ovt{flex:1;min-width:0;font-weight:700;font-size:17px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}",
".ovbd{flex:1;min-height:0;overflow:auto;padding:12px 14px calc(env(safe-area-inset-bottom,0px) + 24px)}",
".ov.cv2 .ovbd{display:flex;flex-direction:column;padding:0;overflow:hidden}",
".ava{position:relative;display:inline-grid;place-items:center;border-radius:50%;background:linear-gradient(145deg,#5ac8fa,#5e5ce6);color:#fff;font-weight:700;flex:none}",
".ava img{width:100%;height:100%;object-fit:cover;border-radius:50%}",
".dot{position:absolute;right:0;bottom:0;width:30%;height:30%;border-radius:50%;background:#34c759;border:2px solid var(--ink)}",
".urow{display:flex;align-items:center;gap:12px;padding:10px 8px;border-radius:16px;cursor:pointer}",
".urow:active,.urow.on{background:var(--inbg)}",
".un{flex:1;min-width:0}.un b{display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.un span{font-size:13px;color:var(--mut);display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}",
".rt{display:flex;flex-direction:column;align-items:flex-end;gap:4px}.tmr{font-size:12px;color:var(--mut)}",
".ub{min-width:20px;height:20px;border-radius:10px;background:var(--ac);color:#fff;font:700 12px/20px system-ui;text-align:center;padding:0 6px}",
".sec{font-size:13px;font-weight:700;color:var(--mut);text-transform:uppercase;letter-spacing:.04em;margin:16px 4px 6px}",
".strip{display:flex;gap:14px;overflow-x:auto;padding:4px 2px 8px;scrollbar-width:none}",
".sti{background:none;border:0;color:var(--t);font:inherit;font-size:12px;display:flex;flex-direction:column;align-items:center;gap:6px;width:68px;cursor:pointer;flex:none}",
".sti span:last-child{max-width:68px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}",
".chk{width:24px;height:24px;border-radius:50%;border:2px solid var(--mut);flex:none}.urow.on .chk{background:var(--ac);border-color:var(--ac)}",
".msgs{flex:1;min-height:0;overflow:auto;padding:12px 12px 6px;display:flex;flex-direction:column;gap:6px}",
".bub{max-width:80%;padding:9px 12px;border-radius:20px;line-height:1.35;word-break:break-word;font-size:15px}",
".bub.me{align-self:flex-end;background:var(--ac);color:#fff;border-bottom-right-radius:6px}",
".bub.them{align-self:flex-start;background:var(--gl);border:1px solid var(--glb);border-bottom-left-radius:6px}",
".bn{font-size:12px;font-weight:700;color:var(--ac);margin-bottom:2px}",
".tm{font-size:10px;opacity:.65;text-align:right;margin-top:3px}",
".fb img{display:block;max-width:100%;max-height:260px;border-radius:12px;margin-bottom:6px}",
".fn{font-weight:600;word-break:break-all}.fz{font-size:12px;opacity:.75;margin-bottom:8px}",
".fa{display:flex;gap:6px;flex-wrap:wrap}.bub.me .btn.ghost{background:rgba(255,255,255,.22);color:#fff}.bub.me .btn:not(.ghost){background:#fff;color:#0a58c8}",
".cin{display:flex;gap:8px;align-items:center;padding:8px 10px calc(env(safe-area-inset-bottom,0px) + 10px);border-top:1px solid var(--glb);background:var(--gl);-webkit-backdrop-filter:blur(22px);backdrop-filter:blur(22px)}",
".cin .in{flex:1;border-radius:22px}.ic.send{background:var(--ac);color:#fff;border:0}",
".chd{display:flex;align-items:center;gap:10px;min-width:0}.chd div{min-width:0}.chd b{display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:16px}.chd small{display:block;font-size:12px;color:var(--mut);font-weight:500}",
".card2{border-radius:20px;padding:14px;margin-bottom:12px;background:var(--gl);border:1px solid var(--glb);display:grid;gap:8px}.card2 h4{margin:0}",
".mlist{display:grid;gap:2px}",
".tag{display:inline-block;font-size:10px;font-weight:800;padding:2px 6px;border-radius:6px;margin-left:6px;vertical-align:middle;color:#fff;background:#8e8e93}.tag.f{background:#bf5af2}.tag.b{background:#ff453a}.tag.a{background:#ff9f0a}",
".pc2{text-align:center;padding:16px 0}",
".cnts{display:flex;gap:10px;margin:14px 0}.cnts button{flex:1;border:0;border-radius:18px;padding:12px 4px;background:var(--inbg);color:var(--t);font:inherit;cursor:pointer}.cnts b{display:block;font-size:19px}.cnts span{font-size:12px;color:var(--mut)}",
".btns{display:flex;gap:10px;justify-content:center;flex-wrap:wrap}",
".seg.s3{grid-template-columns:1fr 1fr 1fr}.row3{display:flex;gap:8px}.row3 .in{max-width:100px}",
".bub.me{border-bottom-right-radius:20px}.bub.me.tail{border-bottom-right-radius:6px}.bub.them{border-bottom-left-radius:20px}.bub.them.tail{border-bottom-left-radius:6px}.bub.cont{margin-top:-3px}",
".bub.new{animation:bubIn .38s var(--spring) both}.bub.me.new{transform-origin:100% 100%}.bub.them.new{transform-origin:0 100%}",
"@keyframes bubIn{from{opacity:0;transform:scale(.6) translateY(14px)}}",
".bub.sending{opacity:.7}",
".bub.gone{background:transparent!important;border:1px dashed var(--glb);color:var(--mut);font-style:italic;animation:goneIn .3s}",
"@keyframes goneIn{from{transform:scale(1.05);opacity:.4}}",
".bub.shrink{animation:shr .25s ease-in forwards}@keyframes shr{to{transform:scale(.7);opacity:0}}",
".dsep{align-self:center;margin:10px 0 4px}.dsep span{font-size:12px;font-weight:600;color:var(--mut);background:var(--inbg);padding:4px 12px;border-radius:99px}",
".tm{display:flex;justify-content:flex-end;gap:4px}.tk{font-size:11px}.tk.seen{color:#7fe0ff;font-weight:700}",
".cv2.vin{animation:slideIn .45s var(--spring)}@keyframes slideIn{from{transform:translateX(44px);opacity:0}}",
".dot{animation:pls 2.4s infinite}@keyframes pls{0%{box-shadow:0 0 0 0 rgba(52,199,89,.55)}70%{box-shadow:0 0 0 8px rgba(52,199,89,0)}100%{box-shadow:0 0 0 0 rgba(52,199,89,0)}}",
".jump{position:absolute;right:14px;bottom:78px;width:42px;height:42px;border-radius:50%;border:1px solid var(--glb);background:var(--gl);-webkit-backdrop-filter:blur(18px);backdrop-filter:blur(18px);color:var(--t);font-size:18px;cursor:pointer;box-shadow:0 8px 20px rgba(0,0,0,.3);z-index:3}",
".jump b{position:absolute;top:-6px;right:-4px;min-width:18px;height:18px;border-radius:9px;background:var(--ac);color:#fff;font:700 11px/18px system-ui;padding:0 4px}",
".ic.send:active{transform:scale(.88)}.urow{transition:background .2s}"
].join("");
var st=document.createElement("style");st.textContent=CSS;document.head.appendChild(st);

function T(t){var d=new Date(t),n=new Date();if(d.toDateString()==n.toDateString())return(d.getHours()<10?"0":"")+d.getHours()+":"+(d.getMinutes()<10?"0":"")+d.getMinutes();return d.getDate()+"/"+(d.getMonth()+1)}
function seen(u){if(u.online)return "online";if(!u.seen)return "";var s=(Date.now()-u.seen)/1000;return s<3600?"last seen "+Math.max(1,Math.floor(s/60))+"m ago":s<86400?"last seen "+Math.floor(s/3600)+"h ago":"last seen "+Math.floor(s/86400)+"d ago"}
var GR=["#5ac8fa,#0a84ff","#ff9f0a,#ff453a","#34c759,#30b0c7","#bf5af2,#5e5ce6","#ff375f,#ff9f0a","#64d2ff,#5e5ce6","#ffd60a,#ff9f0a","#30d158,#0a84ff"];
function ava(u,s){
  var g=GR[Math.abs(u.id||0)%GR.length].split(","),F=' style="width:62%;height:62%" fill="rgba(255,255,255,.92)"';
  var inner=u.avatar&&u.id>0?'<img alt="" src="/api/avatar/'+u.id+'">':u.group?'<svg viewBox="0 0 24 24"'+F+'><circle cx="9" cy="9" r="3.2"/><circle cx="16.5" cy="10" r="2.6"/><path d="M3 20c0-3.6 2.7-5.6 6-5.6s6 2 6 5.6zM15 14.6c3 0 6 1.7 6 5.4h-4.6c0-2-.6-3.8-1.4-5.4z"/></svg>':'<svg viewBox="0 0 24 24"'+F+'><circle cx="12" cy="9" r="4"/><path d="M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7z"/></svg>';
  return '<span class="ava" style="width:'+s+'px;height:'+s+'px;background:linear-gradient(145deg,'+g[0]+','+g[1]+')">'+inner+(u.online?'<i class="dot"></i>':"")+"</span>";
}
function ov(title){
  var d=document.createElement("div");d.className="ov vin";
  d.innerHTML='<div class="ovh"><button class="ic ovb" type="button" aria-label="Back">&#8249;</button><div class="ovt"></div><div class="ovr"></div></div><div class="ovbd"></div>';
  d.querySelector(".ovt").textContent=title||"";d.bd=d.querySelector(".ovbd");d.hd=d.querySelector(".ovt");d.rt=d.querySelector(".ovr");
  d.close=function(){if(d.onclose)d.onclose();if(d.parentNode)d.parentNode.removeChild(d)};
  d.querySelector(".ovb").onclick=d.close;document.body.appendChild(d);return d;
}
function fbtn(b,u){b.textContent=u.isFollowing?"Following":"Follow";b.className="btn sm fbtn"+(u.isFollowing?" ghost":"")}
async function follow(u,b,after){
  var on=!u.isFollowing;b.disabled=true;
  try{await api("/api/follow",jp({id:u.id,on:on}));u.isFollowing=on;fbtn(b,u);if(after)after()}catch(e){toast(e.message)}
  b.disabled=false;
}
function urow(u,opt){
  var r=document.createElement("div");r.className="urow";
  r.innerHTML=ava(u,46)+'<div class="un"><b></b><span></span></div>';
  r.querySelector("b").textContent=u.nickname;r.querySelector("span").textContent="@"+u.username+(u.online?" · online":"");
  if(opt&&opt.follow&&u.id!=S.me.id&&!u.ghost){var b=document.createElement("button");b.type="button";fbtn(b,u);b.onclick=function(e){e.stopPropagation();follow(u,b)};r.appendChild(b)}
  if(opt&&opt.remove&&!u.ghost){var x=document.createElement("button");x.type="button";x.className="btn sm ghost";x.textContent="Remove";x.onclick=function(e){e.stopPropagation();api("/api/follower/remove",jp({id:u.id})).then(function(){r.remove();toast("Follower removed")}).catch(function(er){toast(er.message)})};r.appendChild(x)}
  if(u.ghost)r.style.cursor="default";r.onclick=function(){if(!u.ghost)SOC.profile(u.id)};return r;
}

/* ---------- Search tab ---------- */
$("#tbar").insertAdjacentHTML("beforebegin",'<div id="srch" class="vw" hidden><div class="bar"><h1 class="ttl2">Search</h1></div><input class="in" id="sq" placeholder="Search people by name or @username" autocomplete="off"><div id="sres"></div></div><div id="chat" class="vw" hidden><div class="bar"><h1 class="ttl2">Chats</h1></div><div id="clist"></div></div>');
var sT;$("#sq").addEventListener("input",function(){clearTimeout(sT);sT=setTimeout(doSearch,300)});
async function doSearch(){
  var q=$("#sq").value.trim();
  try{
    var j=await api("/api/search?q="+encodeURIComponent(q)),c=$("#sres");c.innerHTML="";
    if(!q&&j.online.length){
      var s=document.createElement("div");s.className="sec";s.textContent="Online now";c.appendChild(s);
      var sp=document.createElement("div");sp.className="strip";
      j.online.forEach(function(u){var a=document.createElement("button");a.type="button";a.className="sti";a.innerHTML=ava(u,56)+"<span></span>";a.lastChild.textContent=u.nickname;a.onclick=function(){SOC.profile(u.id)};sp.appendChild(a)});
      c.appendChild(sp);
    }
    var h=document.createElement("div");h.className="sec";h.textContent=q?"Results":"People";c.appendChild(h);
    if(!j.users.length){var e=document.createElement("p");e.className="sub";e.style.maxWidth="none";e.textContent=q?"No one found":"No other users yet";c.appendChild(e)}
    j.users.forEach(function(u){c.appendChild(urow(u,{follow:true}))});
  }catch(e){toast(e.message)}
}

/* ---------- Chat list ---------- */
async function loadChats(){
  try{
    var j=await api("/api/chats"),c=$("#clist"),tot=0;c.innerHTML="";
    if(!j.chats.length){c.innerHTML='<p class="sub" style="max-width:none;text-align:center;margin-top:40px">No chats yet. Find someone in Search and tap Message.</p>'}
    j.chats.forEach(function(ch){
      tot+=ch.unread;
      var r=document.createElement("div"),g=ch.kind=="g",nm=g?ch.name:ch.user.nickname;
      r.className="urow";
      r.innerHTML=(g?ava({group:1,id:ch.id},50):ava(ch.user,50))+'<div class="un"><b></b><span></span></div><div class="rt"><span class="tmr"></span><span class="ub" hidden></span></div>';
      r.querySelector("b").textContent=nm;
      r.querySelector(".un span").textContent=ch.last?(ch.last.del?"Message unsent":(ch.last.s==S.me.id?"You: ":"")+(ch.last.file?"📎 "+ch.last.file:ch.last.body)):"No messages yet";
      r.querySelector(".tmr").textContent=ch.last?T(ch.last.t):"";
      var ub=r.querySelector(".ub");if(ch.unread){ub.hidden=false;ub.textContent=ch.unread}
      r.onclick=function(){SOC.conv(ch.kind,ch.id)};c.appendChild(r);
    });
    var b=$("#chb");b.hidden=!tot;b.textContent=tot>99?"99+":tot;
  }catch(e){toast(e.message)}
}
var ct=null;
SOC.enter=function(t){
  clearInterval(ct);
  if(t=="srch")doSearch();
  if(t=="chat"){loadChats();ct=setInterval(function(){if(!document.hidden&&TAB=="chat"&&!document.querySelector(".ov"))loadChats()},8000)}
};

/* ---------- Drive file picker ---------- */
function pickFile(cb){
  var d=ov("Choose from your Drive");
  d.bd.innerHTML='<input class="in" placeholder="Search your files" style="margin-bottom:8px"><div class="mlist"></div>';
  var inp=d.bd.firstChild,L=d.bd.lastChild;
  function draw(){
    var q=inp.value.trim().toLowerCase();L.innerHTML="";
    S.files.forEach(function(f){
      if(q&&f.name.toLowerCase().indexOf(q)<0)return;
      var r=document.createElement("div");r.className="urow";
      r.innerHTML='<span class="ava" style="width:42px;height:42px;font-size:12px;border-radius:12px"></span><div class="un"><b></b><span></span></div>';
      r.firstChild.textContent=ext(f.name).slice(0,4);r.querySelector("b").textContent=f.name;r.querySelector(".un span").textContent=sz(f.size);
      r.onclick=function(){d.close();cb(f)};L.appendChild(r);
    });
    if(!L.firstChild)L.innerHTML='<p class="sub" style="max-width:none">No files found</p>';
  }
  inp.oninput=draw;draw();
}

/* ---------- Conversation ---------- */
function dayLabel(t){
  var d=new Date(t),n=new Date(),y=new Date(Date.now()-864e5),M=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
  if(d.toDateString()==n.toDateString())return "Today";
  if(d.toDateString()==y.toDateString())return "Yesterday";
  return d.getDate()+" "+M[d.getMonth()]+(d.getFullYear()!=n.getFullYear()?" "+d.getFullYear():"");
}
SOC.conv=function(ty,id){
  var d=ov("");d.classList.add("cv2");d.bd.style.position="relative";
  d.bd.innerHTML='<div class="msgs"></div><button class="jump" type="button" hidden aria-label="Latest">&#8595;</button><div class="cin"><button class="ic clip" type="button" aria-label="Attach from Drive" style="flex:none"><svg class="i" viewBox="0 0 24 24"><path d="M20 11.5l-8 8a5 5 0 0 1-7-7l8.5-8.5a3.3 3.3 0 0 1 4.7 4.7L9.5 17.3a1.7 1.7 0 0 1-2.4-2.4L14.5 7.5"/></svg></button><input class="in" placeholder="Message" maxlength="2000" autocomplete="off"><button class="ic send" type="button" aria-label="Send" style="flex:none"><svg class="i" viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6"/></svg></button></div>';
  var M=d.bd.querySelector(".msgs"),inp=d.bd.querySelector("input"),jb=d.bd.querySelector(".jump");
  var last=0,users={},first=true,pulling=false,lastM=null,lastEl=null,lastDay="",byId={},ticks=[],pend=[],unseen=0,peerRead=0,lp=null;
  function head(h,sub,p){d.hd.innerHTML='<div class="chd">'+h+'<div><b></b><small></small></div></div>';d.hd.querySelector("b").textContent=sub[0];d.hd.querySelector("small").textContent=sub[1];if(p)d.hd.firstChild.onclick=function(){SOC.profile(p)}}
  function gone(b,mine){b.className="bub "+(mine?"me":"them")+" gone";b.innerHTML='<div class="bt"></div>';b.firstChild.textContent=mine?"You unsent a message":"Message unsent"}
  function bubble(m,same){
    var me=m.s==S.me.id,u=users[m.s]||{nickname:"User"},b=document.createElement("div"),h="";
    b.setAttribute("data-id",m.id);
    if(m.d){gone(b,me);return b}
    b.className="bub "+(me?"me":"them");
    if(ty=="g"&&!me&&!same)h+='<div class="bn"></div>';
    if(m.f){
      var im=kind(m.f.mime,m.f.name)=="img";
      h+='<div class="fb">'+(im?'<a href="/api/mfile/'+m.id+'" target="_blank" rel="noopener"><img alt="" loading="lazy" src="/api/mfile/'+m.id+'"></a>':"")+'<div class="fn"></div><div class="fz">'+sz(m.f.size)+'</div><div class="fa"><a class="btn sm ghost" target="_blank" rel="noopener" href="/api/mfile/'+m.id+'">Open</a>'+(me?"":'<button type="button" class="btn sm" data-save="'+m.id+'">Save to my Drive</button>')+"</div></div>";
    }
    h+='<div class="bt"></div><div class="tm"><span>'+T(m.t)+"</span>"+(me&&ty=="u"?'<span class="tk">&#10003;</span>':"")+"</div>";
    b.innerHTML=h;
    if(ty=="g"&&!me&&!same)b.querySelector(".bn").textContent=u.nickname;
    if(m.f)b.querySelector(".fn").textContent=m.f.name;
    var t=b.querySelector(".bt");if(m.body)t.textContent=m.body;else t.remove();
    return b;
  }
  function add(m,anim){
    var day=dayLabel(m.t);
    if(day!=lastDay){var s=document.createElement("div");s.className="dsep";s.innerHTML="<span></span>";s.firstChild.textContent=day;M.appendChild(s);lastDay=day;lastM=null;lastEl=null}
    var same=!!(lastM&&lastM.s==m.s&&m.t-lastM.t<180000&&!lastM.d&&!m.d),b=bubble(m,same);
    if(same){b.classList.add("cont");if(lastEl)lastEl.classList.remove("tail")}
    b.classList.add("tail");if(anim)b.classList.add("new");
    M.appendChild(b);lastM=m;lastEl=b;byId[m.id]=b;
    if(m.s==S.me.id&&ty=="u"&&!m.d)ticks.push({id:m.id,el:b.querySelector(".tk")});
  }
  function tickUp(){ticks.forEach(function(t){if(!t.done&&t.el&&t.id<=peerRead){t.el.textContent="✓✓";t.el.classList.add("seen");t.done=true}})}
  function jumpUI(){var far=M.scrollHeight-M.scrollTop-M.clientHeight>220;jb.hidden=!far;jb.innerHTML="&#8595;"+(unseen?"<b>"+unseen+"</b>":"")}
  async function pull(){
    if(pulling)return;pulling=true;
    try{
      var j=await api("/api/chat?kind="+ty+"&id="+id+"&after="+last);
      for(var k in j.users)users[k]=j.users[k];
      if(j.peer)head(ava(j.peer,38),[j.peer.nickname,seen(j.peer)],j.peer.id);
      if(j.group)head(ava({group:1,id:j.group.id},38),[j.group.name,j.group.count+" members"]);
      var near=M.scrollHeight-M.scrollTop-M.clientHeight<140;
      j.msgs.forEach(function(m){
        if(m.id<=last)return;last=m.id;
        if(m.s==S.me.id&&pend.length)pend.shift().remove();
        add(m,!first&&m.s!=S.me.id);
        if(m.s!=S.me.id&&!first&&!near)unseen++;
      });
      (j.gone||[]).forEach(function(i){var b=byId[i];if(b&&!b.classList.contains("gone"))gone(b,b.classList.contains("me"))});
      if(j.peerRead!==undefined){peerRead=j.peerRead;tickUp()}
      if(first||near){if(first)M.scrollTop=M.scrollHeight;else M.scrollTo({top:M.scrollHeight,behavior:"smooth"});first=false;unseen=0}
      jumpUI();
    }catch(e){if(first){toast(e.message);first=false}}
    pulling=false;
  }
  async function pullNow(){var n=0;while(pulling&&n++<40)await new Promise(function(r){setTimeout(r,60)});await pull()}
  async function send(fid,fo){
    var v=inp.value.trim();if(!v&&!fid)return;
    inp.value="";try{navigator.vibrate(8)}catch(x){}
    var t=document.createElement("div");t.className="bub me sending new tail";
    t.innerHTML='<div class="bt"></div><div class="tm"><span>sending...</span></div>';
    t.firstChild.textContent=(fo?"📎 "+fo.name:"")+(fo&&v?" · ":"")+v;
    M.appendChild(t);pend.push(t);M.scrollTop=M.scrollHeight;
    try{await api("/api/send",jp({kind:ty,id:id,body:v,file:fid||0}));await pullNow()}
    catch(e){t.remove();pend=pend.filter(function(x){return x!==t});toast(e.message);inp.value=v}
  }
  function menu(b){
    if(b.classList.contains("gone")||b.classList.contains("sending"))return;
    var mine=b.classList.contains("me"),mid=+b.getAttribute("data-id"),bt=b.querySelector(".bt"),txt=bt?bt.textContent:"",acts=[];
    if(txt)acts.push({i:"&#128203;",l:"Copy text",f:function(){copyText(txt).then(function(ok){toast(ok?"Copied":"Could not copy")})}});
    if(mine||(S.me.admin&&ty=="g"))acts.push({i:"&#8617;",l:"Unsend for everyone",d:1,f:function(){
      b.classList.add("shrink");
      api("/api/msg/unsend",jp({id:mid})).then(function(){setTimeout(function(){gone(b,mine)},260)}).catch(function(e){b.classList.remove("shrink");toast(e.message)});
    }});
    if(acts.length)openSheet("Message",acts);
  }
  M.addEventListener("pointerdown",function(e){var b=e.target.closest(".bub");if(!b||e.target.closest("a,button"))return;clearTimeout(lp);lp=setTimeout(function(){menu(b)},450)});
  ["pointerup","pointermove","pointercancel","scroll"].forEach(function(ev){M.addEventListener(ev,function(){clearTimeout(lp)})});
  M.addEventListener("contextmenu",function(e){var b=e.target.closest(".bub");if(b){e.preventDefault();menu(b)}});
  M.addEventListener("scroll",function(){if(M.scrollHeight-M.scrollTop-M.clientHeight<120)unseen=0;jumpUI()});
  jb.onclick=function(){M.scrollTo({top:M.scrollHeight,behavior:"smooth"})};
  d.bd.querySelector(".clip").onclick=function(){pickFile(function(f){send(f.id,f)})};
  d.bd.querySelector(".send").onclick=function(){send(0)};
  inp.addEventListener("keydown",function(e){if(e.key=="Enter")send(0)});
  M.addEventListener("click",function(e){
    var id2=e.target.getAttribute("data-save");if(!id2)return;
    e.target.disabled=true;
    api("/api/msg/save",jp({id:id2})).then(function(){toast("Saved to your Drive");load({anim:"none"})}).catch(function(er){toast(er.message);e.target.disabled=false});
  });
  var timer=setInterval(function(){if(!document.hidden)pull()},3500);
  d.onclose=function(){clearInterval(timer);if(TAB=="chat")loadChats()};
  pull();
};

/* ---------- Profiles, followers ---------- */
SOC.people=async function(id,t){
  var d=ov(t=="followers"?"Followers":"Following");
  try{
    var j=await api("/api/follows?id="+id+"&t="+t);
    if(!j.users.length)d.bd.innerHTML='<p class="sub" style="max-width:none;text-align:center;margin-top:40px">Nobody here yet</p>';
    j.users.forEach(function(u){d.bd.appendChild(urow(u,{follow:true,remove:id==S.me.id&&t=="followers"}))});
  }catch(e){d.bd.textContent=e.message}
};
SOC.profile=async function(id){
  var d=ov("Profile");
  async function draw(){
    var u=await api("/api/user/"+id);
    d.hd.textContent=u.nickname;
    d.bd.innerHTML='<div class="pc2">'+ava(u,104)+'<div class="pnn" style="margin-top:12px"></div><div class="pun"></div><div class="pbio"></div><div class="cnts"><button type="button" data-t="followers"><b>'+u.followers+'</b><span>Followers</span></button><button type="button" data-t="following"><b>'+u.following+'</b><span>Following</span></button></div><div class="btns"></div></div>';
    d.bd.querySelector(".pnn").textContent=u.nickname;
    d.bd.querySelector(".pun").textContent="@"+u.username+(seen(u)?" · "+seen(u):"");
    d.bd.querySelector(".pbio").textContent=u.bio;
    var bx=d.bd.querySelector(".btns");
    if(u.self){bx.innerHTML='<p class="sub">This is you. Edit your profile from the Profile tab.</p>'}
    else{
      var f=document.createElement("button");f.type="button";fbtn(f,u);f.onclick=function(){follow(u,f,draw)};bx.appendChild(f);
      if(u.canMsg){var m=document.createElement("button");m.type="button";m.className="btn sm ghost";m.textContent="Message";m.onclick=function(){SOC.conv("u",u.id)};bx.appendChild(m)}
      else{var n=document.createElement("p");n.className="sub";n.textContent="Messages are turned off for this account.";bx.appendChild(n)}
      if(S.me.admin){var a=document.createElement("button");a.type="button";a.className="btn sm ghost";a.textContent="Admin: followers";a.onclick=function(){SOC.admFollowers(u,draw)};bx.appendChild(a)}
    }
    d.bd.querySelector(".cnts").onclick=function(e){var b=e.target.closest("button");if(b)SOC.people(id,b.getAttribute("data-t"))};
  }
  try{await draw()}catch(e){d.bd.textContent=e.message}
};

/* ---------- Admin ---------- */
function tags(u){return(u.admin?'<span class="tag a">ADMIN</span>':"")+(u.fake?'<span class="tag f">FAKE</span>':"")+(u.blocked?'<span class="tag b">BLOCKED</span>':"")}
function multi(c,users,sel,onch){
  c.innerHTML='<input class="in" placeholder="Search accounts" style="margin-bottom:8px"><div class="mlist"></div>';
  var inp=c.firstChild,L=c.lastChild;
  function draw(){
    var q=inp.value.trim().toLowerCase();L.innerHTML="";
    users.forEach(function(u){
      if(q&&(u.nickname+" "+u.username).toLowerCase().indexOf(q)<0)return;
      var r=document.createElement("div");r.className="urow"+(sel[u.id]?" on":"");
      r.innerHTML=ava(u,40)+'<div class="un"><b></b><span></span></div><span class="chk"></span>';
      r.querySelector("b").textContent=u.nickname;r.querySelector("b").insertAdjacentHTML("beforeend",tags(u));r.querySelector(".un span").textContent="@"+u.username;
      r.onclick=function(){if(sel[u.id]){delete sel[u.id];r.classList.remove("on")}else{sel[u.id]=1;r.classList.add("on")}onch()};
      L.appendChild(r);
    });
  }
  inp.oninput=draw;draw();
}
SOC.admFollowers=async function(u,done){
  var d=ov("Followers of "+u.nickname),sel={};
  try{
    var j=await api("/api/admin/users"),users=j.users.filter(function(x){return x.id!=u.id});
    d.bd.innerHTML='<div class="card2"><h4>Add random followers</h4><p class="sub" style="max-width:none;margin:0">Random names only. No accounts are created.</p><div class="row3"><input class="in" type="number" min="1" max="500" value="50"><button class="btn" type="button" style="flex:1">Add</button></div></div><div class="card2"><h4>Or pick accounts</h4><div id="mp"></div><button class="btn" type="button" id="sadd">Add selected (0)</button></div><button class="btn pink" type="button" id="rall" style="width:100%">Remove all followers</button>';
    var n=d.bd.querySelector("input"),b1=d.bd.querySelector(".row3 button"),sadd=d.bd.querySelector("#sadd");
    multi(d.bd.querySelector("#mp"),users,sel,function(){sadd.textContent="Add selected ("+Object.keys(sel).length+")"});
    async function run(body,msg){try{var r=await api("/api/admin/followers",jp(Object.assign({target:u.id},body)));toast(msg(r));if(done)done()}catch(e){toast(e.message)}}
    b1.onclick=function(){run({count:+n.value||0},function(r){return r.added+" followers added"})};
    sadd.onclick=function(){var ids=Object.keys(sel).map(Number);if(!ids.length){toast("Pick at least one account");return}run({ids:ids},function(r){return r.added+" followers added"})};
    d.bd.querySelector("#rall").onclick=function(){dlg({title:"Remove all followers?",ok:"Remove",danger:1},function(){run({remove:true,all:true},function(){return "All followers removed"})})};
  }catch(e){d.bd.textContent=e.message}
};
function userSheet(u,done){
  openSheet(u.nickname,[
    {i:"&#128100;",l:"View profile",f:function(){SOC.profile(u.id)}},
    {i:"&#10133;",l:"Add or remove followers",f:function(){SOC.admFollowers(u,done)}},
    {i:"&#128683;",l:u.blocked?"Unblock":"Block",d:!u.blocked,f:async function(){try{await api("/api/admin/block",jp({id:u.id,on:!u.blocked}));toast(u.blocked?"Unblocked":"Blocked");done()}catch(e){toast(e.message)}}}
  ]);
}
async function admUsers(box){
  try{
    var users=(await api("/api/admin/users")).users;
    box.innerHTML='<input class="in" placeholder="Search accounts" style="margin-bottom:8px"><div class="mlist"></div>';
    var inp=box.firstChild,L=box.lastChild;
    function draw(){
      var q=inp.value.trim().toLowerCase();L.innerHTML="";
      users.forEach(function(u){
        if(q&&(u.nickname+" "+u.username).toLowerCase().indexOf(q)<0)return;
        var r=document.createElement("div");r.className="urow";
        r.innerHTML=ava(u,42)+'<div class="un"><b></b><span></span></div>';
        r.querySelector("b").textContent=u.nickname;r.querySelector("b").insertAdjacentHTML("beforeend",tags(u));
        r.querySelector(".un span").textContent="@"+u.username+" · "+u.fc+" followers";
        r.onclick=function(){userSheet(u,function(){admUsers(box)})};L.appendChild(r);
      });
    }
    inp.oninput=draw;draw();
  }catch(e){box.textContent=e.message}
}
SOC.groupEdit=async function(g,done){
  var d=ov(g?"Edit group":"New group"),sel={};
  try{
    var users=(await api("/api/admin/users")).users;
    if(g)g.members.forEach(function(i){sel[i]=1});
    d.bd.innerHTML='<input class="in" id="gn" placeholder="Group name" maxlength="40"><div class="sec">Members</div><div id="mp"></div><button class="btn" type="button" id="gs" style="width:100%;margin-top:10px">Save group</button>'+(g?'<button class="btn pink" type="button" id="gd" style="width:100%;margin-top:8px">Delete group</button>':"");
    d.bd.querySelector("#gn").value=g?g.name:"";
    multi(d.bd.querySelector("#mp"),users,sel,function(){});
    d.bd.querySelector("#gs").onclick=async function(){
      var nm=d.bd.querySelector("#gn").value.trim();if(!nm){toast("Enter a group name");return}
      try{await api("/api/admin/group",jp({id:g?g.id:0,name:nm,members:Object.keys(sel).map(Number)}));toast("Group saved");d.close();done()}catch(e){toast(e.message)}
    };
    if(g)d.bd.querySelector("#gd").onclick=function(){dlg({title:"Delete group?",text:"All messages in this group will be deleted.",ok:"Delete",danger:1},async function(){try{await api("/api/admin/group/delete",jp({id:g.id}));toast("Group deleted");d.close();done()}catch(e){toast(e.message)}})};
  }catch(e){d.bd.textContent=e.message}
};
async function admGroups(box){
  try{
    var gs=(await api("/api/admin/groups")).groups;
    box.innerHTML='<button class="btn" type="button" style="width:100%;margin-bottom:10px">New group</button><div class="mlist"></div>';
    box.firstChild.onclick=function(){SOC.groupEdit(null,function(){admGroups(box)})};
    var L=box.lastChild;
    if(!gs.length)L.innerHTML='<p class="sub" style="max-width:none">No groups yet. Create the first one.</p>';
    gs.forEach(function(g){
      var r=document.createElement("div");r.className="urow";
      r.innerHTML=ava({group:1,id:g.id},42)+'<div class="un"><b></b><span></span></div>';
      r.querySelector("b").textContent=g.name;r.querySelector(".un span").textContent=g.members.length+" members";
      r.onclick=function(){SOC.groupEdit(g,function(){admGroups(box)})};L.appendChild(r);
    });
  }catch(e){box.textContent=e.message}
}
async function admFake(box){
  box.innerHTML='<div class="card2"><h4>Create a demo account</h4><input class="in" id="fn" placeholder="Name" maxlength="30"><input class="in" id="fu" placeholder="username (optional)" maxlength="20"><input class="in" id="fb" placeholder="Bio (optional)" maxlength="120"><label class="btn sm ghost" for="fp" id="fpl">Choose photo (optional)</label><input id="fp" type="file" accept="image/*" hidden><button class="btn" type="button" id="fc">Create</button></div><div class="card2"><h4>Generate random demo accounts</h4><div class="row3"><input class="in" id="fg" type="number" min="1" max="50" value="20"><button class="btn" type="button" id="fgo" style="flex:1">Generate</button></div></div><p class="sub" id="fcount" style="max-width:none"></p>';
  async function count(){try{var us=(await api("/api/admin/users")).users;$("#fcount").textContent=us.filter(function(x){return x.fake}).length+" demo accounts exist."}catch(e){}}
  count();
  var file=null;
  $("#fp").onchange=function(){file=this.files[0]||null;$("#fpl").textContent=file?file.name:"Choose photo (optional)"};
  $("#fc").onclick=function(){
    var nm=$("#fn").value.trim();if(!nm){toast("Enter a name");return}
    function go(bl){
      var fd=new FormData();fd.append("nickname",nm);fd.append("username",$("#fu").value);fd.append("bio",$("#fb").value);if(bl)fd.append("file",bl,"avatar.jpg");
      post("/api/admin/fake",fd,function(){}).then(function(r){if(r.ok){toast("Account created");$("#fn").value="";$("#fu").value="";$("#fb").value="";file=null;$("#fpl").textContent="Choose photo (optional)";count()}else toast(r.err)});
    }
    if(file)resizeSq(file,360,go);else go(null);
  };
  $("#fgo").onclick=async function(){try{var r=await api("/api/admin/fake/gen",jp({n:+$("#fg").value||0}));toast(r.made+" accounts created");count()}catch(e){toast(e.message)}};
}
SOC.admin=function(){
  var d=ov("Admin panel");
  d.bd.innerHTML='<div class="seg s3"><button type="button" class="on" data-a="u">Users</button><button type="button" data-a="g">Groups</button><button type="button" data-a="f">Demo accounts</button></div><div id="ab" style="margin-top:12px"></div>';
  var box=d.bd.querySelector("#ab");
  function tab(t){d.bd.querySelectorAll(".seg button").forEach(function(b){b.classList.toggle("on",b.getAttribute("data-a")==t)});box.innerHTML='<p class="sub" style="max-width:none">Loading...</p>';(t=="u"?admUsers:t=="g"?admGroups:admFake)(box)}
  d.bd.querySelector(".seg").onclick=function(e){var a=e.target.getAttribute("data-a");if(a)tab(a)};
  tab("u");
};
})();
`;
