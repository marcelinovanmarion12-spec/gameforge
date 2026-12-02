const $=id=>document.getElementById(id);const id=new URLSearchParams(location.search).get("id");let G=Store.get(id),selO=null,selS=0;
if(!G){alert("Game niet gevonden");location.href="index.html"}
const log=s=>{$("out").textContent+=s+"\n";$("out").scrollTop=1e9};
Engine.init($("view"),n=>{if(!Engine.isPlaying())pick(n)});Engine.load(G);$("title").textContent="✏️ "+G.name;
function sync(){const m=Engine.get(selO);if(!m)return;const o=G.objects.find(x=>x.name===selO);o.pos=m.position.toArray();o.scale=m.scale.toArray()}
function pick(n){selO=n;Engine.highlight(n);list();props()}
function list(){$("objs").innerHTML="";G.objects.forEach(o=>{const d=document.createElement("div");d.className="item"+(o.name===selO?" sel":"");d.textContent=o.name;d.onclick=()=>pick(o.name);$("objs").appendChild(d)})}
function props(){const p=$("props"),o=G.objects.find(x=>x.name===selO);if(!o){p.innerHTML="<i>Klik een object</i>";return}
p.innerHTML=`<label>Naam<input id="pn" value="${o.name}"></label>`+["X","Y","Z"].map((a,i)=>`<label>${a}<input type="number" step="0.5" data-p="${i}" value="${o.pos[i]}"></label>`).join("")+["SX","SY","SZ"].map((a,i)=>`<label>${a}<input type="number" step="0.5" data-s="${i}" value="${o.scale[i]}"></label>`).join("")+`<label>Kleur<input type="color" id="pc" value="${o.color}"></label><button class="d" id="po">Verwijder object</button>`;
const ap=()=>{Engine.put(o);Engine.highlight(selO)};
p.querySelectorAll("[data-p]").forEach(e=>e.oninput=()=>{o.pos[e.dataset.p]=+e.value;ap()});p.querySelectorAll("[data-s]").forEach(e=>e.oninput=()=>{o.scale[e.dataset.s]=+e.value;ap()});
$("pc").oninput=e=>{o.color=e.target.value;ap()};
$("pn").onchange=e=>{const n=e.target.value.trim();if(!n||G.objects.some(x=>x.name===n))return alert("Naam ongeldig of bestaat al");Engine.rm(o.name);o.name=n;selO=n;ap();list()};
$("po").onclick=()=>{Engine.rm(o.name);G.objects=G.objects.filter(x=>x!==o);selO=null;list();props()}}
document.querySelectorAll("[data-add]").forEach(b=>b.onclick=()=>{const t=b.dataset.add;let n=t+(G.objects.length+1);while(G.objects.some(x=>x.name===n))n+="_";const o={name:n,type:t,color:"#3b82f6",pos:[0,1,0],scale:[1,1,1]};G.objects.push(o);Engine.put(o);pick(n)});
function scripts(){$("scripts").innerHTML="";G.scripts.forEach((s,i)=>{const d=document.createElement("div");d.className="item"+(i===selS?" sel":"");d.textContent=s.name+".lua";d.onclick=()=>{keep();selS=i;scripts();$("src").value=s.code};$("scripts").appendChild(d)});if(G.scripts[selS])$("src").value=G.scripts[selS].code}
function keep(){if(G.scripts[selS])G.scripts[selS].code=$("src").value}
$("nscript").onclick=()=>{const n=prompt("Scriptnaam:","Script"+(G.scripts.length+1));if(!n)return;keep();G.scripts.push({name:n,code:"-- "+n+"\n"});selS=G.scripts.length-1;scripts()};
$("dscript").onclick=()=>{if(G.scripts.length&&confirm("Script wissen?")){G.scripts.splice(selS,1);selS=0;scripts();if(!G.scripts.length)$("src").value=""}};
$("play").onclick=()=>{if(Engine.isPlaying())return;keep();Engine.highlight(null);G.objects.forEach(Engine.put);$("out").textContent="▶ Start\n";Engine.run(G.scripts,log)};
$("stop").onclick=()=>{if(!Engine.isPlaying())return;Engine.stop(G);log("■ Gestopt")};
function save(){keep();Store.save(G);log("💾 Opgeslagen")}
$("save").onclick=save;$("home").onclick=()=>{save();location.href="index.html"};
$("pub").onclick=()=>{if(Engine.isPlaying())Engine.stop(G);save();$("dlg").showModal()};$("close").onclick=()=>$("dlg").close();
document.querySelectorAll("[data-t]").forEach(b=>b.onclick=()=>Export.run(G,b.dataset.t,log));
addEventListener("keydown",e=>{if((e.ctrlKey||e.metaKey)&&e.key==="s"){e.preventDefault();save()}});
list();scripts();
