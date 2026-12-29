// Lazy-loaded viewers (audio player, code viewer, ZIP browser). Served at /viewer.js
export const VIEWER_JS = `function tm(s){if(!isFinite(s))return "0:00";var m=Math.floor(s/60),x=Math.floor(s%60);return m+":"+(x<10?"0":"")+x}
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

var KW={},SQK={};
"function return const let var if else for while do class import from export default new this super try catch finally throw async await yield typeof instanceof in of delete void switch case break continue static public private protected final abstract extends implements interface enum package namespace using def lambda None True False self is not and or elif pass with as global nonlocal raise except fn mut pub use mod impl trait match struct func defer chan string int float double bool boolean char long short byte true false null nil undefined echo print then begin".split(" ").forEach(function(w){KW[w]=1});
"select from where insert into values update set delete create table alter drop join inner left right outer on and or not null as order by group having limit offset distinct union all index primary key foreign references default unique count sum avg min max like in between exists case when then else end".split(" ").forEach(function(w){SQK[w]=1});
function idc(ch,dg){var k=ch.charCodeAt(0);return(k>=65&&k<=90)||(k>=97&&k<=122)||k==95||k==36||k>127||(dg&&k>=48&&k<=57)}
function jsonPos(s){
  var i=0,n=s.length;
  function ws(){while(i<n&&s.charCodeAt(i)<=32)i++}
  function bad(){throw i}
  function str(){i++;while(i<n){var c=s.charCodeAt(i);if(c==34){i++;return}if(c==92)i++;else if(c<32)bad();i++}bad()}
  function val(){
    ws();var c=s.charAt(i),k;
    if(c=="{"){i++;ws();if(s.charAt(i)=="}"){i++;return}
      for(;;){ws();if(s.charAt(i)!='"')bad();str();ws();if(s.charAt(i)!=":")bad();i++;val();ws();if(s.charAt(i)==","){i++;continue}if(s.charAt(i)=="}"){i++;return}bad()}}
    if(c=="["){i++;ws();if(s.charAt(i)=="]"){i++;return}
      for(;;){val();ws();if(s.charAt(i)==","){i++;continue}if(s.charAt(i)=="]"){i++;return}bad()}}
    if(c=='"')return str();
    if(s.substr(i,4)=="true"||s.substr(i,4)=="null"){i+=4;return}
    if(s.substr(i,5)=="false"){i+=5;return}
    k=i;while(i<n&&"+-.eE0123456789".indexOf(s.charAt(i))>=0)i++;
    if(i==k||!isFinite(Number(s.slice(k,i)))){i=k;bad()}
  }
  try{val();ws();if(i<n)bad();return -1}catch(e){return typeof e=="number"?e:0}
}
function lexer(src,lang){
  var NL=String.fromCharCode(10),BT=String.fromCharCode(96),CR=String.fromCharCode(13),TAB=String.fromCharCode(9),BS=92;
  var SQ=String.fromCharCode(39),DQ=String.fromCharCode(34),T1=SQ+SQ+SQ,T2=DQ+DQ+DQ;
  var CL={"(":")","[":"]","{":"}"};
  src=src.split(CR).join("");
  var lines=[],cur="",ln=1,probs=[];
  function addP(l,m){if(probs.length<30)probs.push({line:l,msg:m})}
  function e1(t){return t.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;")}
  function put(cls,t){
    var parts=t.split(NL);
    for(var q=0;q<parts.length;q++){
      if(q>0){lines.push(cur);cur="";ln++}
      if(parts[q]!=="")cur+=cls?'<i class="'+cls+'">'+e1(parts[q])+"</i>":e1(parts[q]);
    }
  }
  function code(s,lg){
    var hash=" py sh bash yml yaml toml ini conf cfg env rb pl r ps1 properties ".indexOf(" "+lg+" ")>=0;
    var css=lg=="css"||lg=="scss",json=lg=="json",sql=lg=="sql",py=lg=="py",rs=lg=="rs";
    var rx=" js mjs cjs jsx ts tsx ".indexOf(" "+lg+" ")>=0,tpl=rx||lg=="go"||lg=="kt";
    var strict=" js mjs cjs jsx ts tsx java c cpp cc h hpp cs go json css scss kt dart php ".indexOf(" "+lg+" ")>=0;
    var br=" js mjs cjs jsx ts tsx java c cpp cc h hpp cs go kt swift php rs dart json css scss py sql ".indexOf(" "+lg+" ")>=0;
    var i=0,n=s.length,stack=[],prev="",lastW="",depth=0,c,d,j,k,w,cls,q3,t;
    while(i<n){
      c=s.charAt(i);d=s.charAt(i+1);
      if(c==" "||c==TAB){j=i+1;while(j<n&&(s.charAt(j)==" "||s.charAt(j)==TAB))j++;put("",s.slice(i,j));i=j;continue}
      if(c==NL){put("",NL);i++;continue}
      if((hash&&c=="#")||(sql&&c=="-"&&d=="-")||(!hash&&lg!="css"&&!json&&!sql&&c=="/"&&d=="/")){j=s.indexOf(NL,i);if(j<0)j=n;put("c",s.slice(i,j));i=j;continue}
      if(!hash&&!json&&c=="/"&&d=="*"){j=s.indexOf("*/",i+2);j=j<0?n:j+2;put("c",s.slice(i,j));i=j;continue}
      if(py&&(s.substr(i,3)==T2||s.substr(i,3)==T1)){q3=s.substr(i,3);j=s.indexOf(q3,i+3);j=j<0?n:j+3;put("s",s.slice(i,j));i=j;prev=DQ;continue}
      if(c==DQ||(c==SQ&&!json)||(c==BT&&tpl)){
        if(c==SQ&&rs&&!(s.charAt(i+2)==SQ||d==String.fromCharCode(BS))){put("",c);i++;continue}
        j=i+1;
        while(j<n&&s.charAt(j)!=c){if(s.charCodeAt(j)==BS){j+=2;continue}if(c!=BT&&s.charAt(j)==NL)break;j++}
        if(j>=n||s.charAt(j)!=c){if(strict&&c!=BT)addP(ln,"Unterminated string");if(j>n)j=n}else j++;
        k=j;while(k<n&&s.charAt(k)==" ")k++;
        cls=json&&s.charAt(k)==":"?"p":"s";
        put(cls,s.slice(i,j));i=j;prev=DQ;continue;
      }
      if(rx&&c=="/"&&(prev===""||"(,=:[!&|?{};+-*%<>~^".indexOf(prev)>=0)){
        j=i+1;var cl=false;
        while(j<n&&s.charAt(j)!=NL){k=s.charAt(j);if(s.charCodeAt(j)==BS){j+=2;continue}if(k=="[")cl=true;else if(k=="]")cl=false;else if(k=="/"&&!cl)break;j++}
        if(j<n&&s.charAt(j)=="/"){j++;while(j<n&&idc(s.charAt(j),false))j++;put("s",s.slice(i,j));i=j;prev="/";continue}
      }
      if((c>="0"&&c<="9")||(css&&c=="#"&&idc(d,true))){
        j=i+1;while(j<n&&(idc(s.charAt(j),true)||s.charAt(j)=="."||(css&&s.charAt(j)=="%")))j++;
        put(css&&c=="#"&&depth<=0?"t":"n",s.slice(i,j));i=j;prev="0";continue;
      }
      if(idc(c,false)||(css&&(c=="-"||c=="."||c=="@")&&idc(d,false))){
        j=i+1;while(j<n&&(idc(s.charAt(j),true)||(css&&s.charAt(j)=="-")))j++;
        w=s.slice(i,j);
        if(css){k=j;while(k<n&&s.charAt(k)==" ")k++;cls=c=="@"?"k":depth<=0?"t":(s.charAt(k)==":"?"p":"")}
        else if(sql)cls=SQK[w.toLowerCase()]?"k":"";
        else if(prev==".")cls=s.charAt(j)=="("?"f":"";
        else if(KW[w])cls="k";
        else if(s.charAt(j)=="(")cls="f";
        else if(lastW=="def"||lastW=="function"||lastW=="fn"||lastW=="func")cls="f";
        else if(lastW=="class"||lastW=="struct"||lastW=="interface"||lastW=="enum"||lastW=="trait")cls="e";
        else if(w.charAt(0)>="A"&&w.charAt(0)<="Z"&&w.length>1&&w!==w.toUpperCase())cls="e";
        else cls="";
        put(cls,w);lastW=w;i=j;prev=w.charAt(w.length-1);continue;
      }
      if("([{".indexOf(c)>=0){if(br)stack.push({ch:c,line:ln});if(c=="{")depth++;put("",c);i++;prev=c;continue}
      if(")]}".indexOf(c)>=0){
        if(c=="}")depth--;
        if(br){if(!stack.length)addP(ln,"Unmatched '"+c+"'");else{t=stack.pop();if(CL[t.ch]!==c)addP(ln,"Found '"+c+"' but '"+t.ch+"' from line "+t.line+" needs '"+CL[t.ch]+"'")}}
        put("",c);i++;prev=c;continue;
      }
      put("",c);i++;prev=c;
    }
    stack.forEach(function(u){addP(u.line,"'"+u.ch+"' is never closed")});
  }
  function markup(s){
    var lo=s.toLowerCase(),i=0,n=s.length,st=[],c,j,m,k,name,close,selfc,tl,ch,e,u,q,idx;
    var xml=lang=="xml";
    var VOID=xml?"":" area base br col embed hr img input link meta param source track wbr ",OPT=xml?"":" li p td tr th option dt dd thead tbody tfoot colgroup ";
    while(i<n){
      c=s.charAt(i);
      if(c!="<"){j=s.indexOf("<",i);if(j<0)j=n;put("",s.slice(i,j));i=j;continue}
      if(s.substr(i,4)=="<!--"){j=s.indexOf("-->",i+4);j=j<0?n:j+3;put("c",s.slice(i,j));i=j;continue}
      if(s.charAt(i+1)=="!"||s.charAt(i+1)=="?"){j=s.indexOf(">",i);j=j<0?n:j+1;put("c",s.slice(i,j));i=j;continue}
      close=s.charAt(i+1)=="/";k=i+(close?2:1);m=k;
      while(m<n&&(idc(s.charAt(m),true)||s.charAt(m)=="-"||s.charAt(m)==":"))m++;
      name=s.slice(k,m).toLowerCase();
      if(!name){put("",c);i++;continue}
      tl=ln;put("",close?"</":"<");put("t",s.slice(k,m));i=m;selfc=false;
      while(i<n&&s.charAt(i)!=">"){
        ch=s.charAt(i);
        if(ch==DQ||ch==SQ){j=s.indexOf(ch,i+1);j=j<0?n:j+1;put("s",s.slice(i,j));i=j}
        else if(ch=="/"&&s.charAt(i+1)==">"){selfc=true;put("",ch);i++}
        else if(idc(ch,false)||ch=="@"||ch==":"){j=i+1;while(j<n&&(idc(s.charAt(j),true)||s.charAt(j)=="-"||s.charAt(j)==":"||s.charAt(j)=="."))j++;put("a",s.slice(i,j));i=j}
        else{put("",ch);i++}
      }
      if(i<n){put("",">");i++}
      if(!close){
        if(!selfc&&VOID.indexOf(" "+name+" ")<0)st.push({n:name,l:tl});
        if(!selfc&&(name=="script"||name=="style")){e=lo.indexOf("</"+name,i);if(e<0)e=n;code(s.slice(i,e),name=="script"?"js":"css");i=e}
      }else{
        idx=-1;for(q=st.length-1;q>=0;q--){if(st[q].n==name){idx=q;break}}
        if(idx<0)addP(tl,"Unexpected closing tag </"+name+">");
        else{while(st.length-1>idx){u=st.pop();if(OPT.indexOf(" "+u.n+" ")<0)addP(u.l,"<"+u.n+"> is not closed")}st.pop()}
      }
    }
    st.forEach(function(u2){if(OPT.indexOf(" "+u2.n+" ")<0)addP(u2.l,"<"+u2.n+"> is never closed")});
  }
  var isMk=" html htm xml vue ".indexOf(" "+lang+" ")>=0;
  var plain=!lang||" txt md log csv tsv ".indexOf(" "+lang+" ")>=0;
  if(isMk)markup(src);else if(plain)put("",src);else code(src,lang);
  lines.push(cur);
  if(lines.length>1&&lines[lines.length-1]==="")lines.pop();
  if(lang=="json"&&!probs.length){
    var jp=jsonPos(src);
    if(jp>=0)addP(src.slice(0,jp).split(NL).length,"Invalid JSON: unexpected "+(jp>=src.length?"end of file":"'"+src.charAt(jp)+"'")+" here");
  }
  probs.sort(function(x,y){return x.line-y.line});
  var checked=isMk||" js mjs cjs jsx ts tsx java c cpp cc h hpp cs go kt swift php rs dart json css scss py sql ".indexOf(" "+lang+" ")>=0;
  return{lines:lines,probs:probs,checked:checked};
}
function codeView(el,name,text,trunc){
  var e=ex(name),isH=e=="html"||e=="htm",L=lexer(text,e),bad={},pl="";
  if(trunc){L.probs=[];L.checked=false}
  L.probs.forEach(function(q){bad[q.line]=(bad[q.line]?bad[q.line]+" | ":"")+q.msg;pl+='<button type="button" data-l="'+q.line+'"><b>Line '+q.line+'</b>'+esc(q.msg)+'</button>'});
  var rows=[];
  for(var q=0;q<L.lines.length;q++){var no=q+1,b=bad[no];rows.push('<div class="ln'+(b?" err":"")+'" id="L'+no+'"'+(b?' title="'+esc(b)+'"':"")+'><span class="no" data-n="'+no+'">'+no+'</span><span class="tx">'+L.lines[q]+'</span></div>')}
  var np=L.probs.length;
  el.innerHTML='<div class="cv"><div class="cbar"><span class="lang">'+esc(e||"txt")+'</span><span class="mut">'+L.lines.length+' lines · '+sz(text.length)+'</span><span class="grow"></span>'+(isH?'<button type="button" class="btn sm ghost on" id="cc">Code</button><button type="button" class="btn sm ghost" id="cpv">Preview</button>':'')+'<button type="button" class="btn sm ghost" id="cwr">Wrap</button><button type="button" class="btn sm ghost" id="ccp">Copy</button></div>'+
    (np?'<button type="button" class="pbar bad" id="pb">&#9888; '+np+(np>1?" problems":" problem")+' found (basic check) · tap to see</button><div class="plist2" id="pl" hidden>'+pl+'</div>':(L.checked?'<div class="pbar ok">&#10003; No syntax problems found (basic check)</div>':""))+
    '<div class="cbody" id="cbd"></div>'+(trunc?'<div class="trunc">Showing the first 300 KB. Download the file to see everything.</div>':"")+'</div>';
  var bd=$("#cbd");
  function code(){bd.innerHTML='<div class="lines">'+rows.join("")+"</div>"}
  code();
  bd.addEventListener("click",function(ev){var s=ev.target.closest(".no");if(!s)return;var r=s.parentNode,was=r.classList.contains("sel");var o=bd.querySelector(".ln.sel");if(o)o.classList.remove("sel");if(!was)r.classList.add("sel")});
  if(np){
    $("#pb").onclick=function(){var l=$("#pl");l.hidden=!l.hidden};
    $("#pl").addEventListener("click",function(ev){var b2=ev.target.closest("button");if(!b2)return;var r=document.getElementById("L"+b2.getAttribute("data-l"));if(!r)return;r.scrollIntoView({block:"center"});r.classList.remove("flash");void r.offsetWidth;r.classList.add("flash")});
  }
  $("#cwr").onclick=function(){bd.classList.toggle("wrap");this.classList.toggle("on")};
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

`;
