const Engine=(()=>{let R,S,C,box,meshes=new Map(),ups=[],keys={},clk,cam={th:.8,ph:.6,r:16},logf=console.log,onPick=()=>{},playing=false;
const geo={cube:()=>new THREE.BoxGeometry(1,1,1),sphere:()=>new THREE.SphereGeometry(.5,24,16),cylinder:()=>new THREE.CylinderGeometry(.5,.5,1,24),plane:()=>new THREE.BoxGeometry(1,.1,1)};
function init(el,pick){box=el;onPick=pick||onPick;R=new THREE.WebGLRenderer({antialias:true});el.appendChild(R.domElement);S=new THREE.Scene();S.background=new THREE.Color(0x87ceeb);
C=new THREE.PerspectiveCamera(60,1,.1,500);S.add(new THREE.HemisphereLight(0xffffff,0x444455,1.1));const d=new THREE.DirectionalLight(0xffffff,.8);d.position.set(5,10,5);S.add(d);S.add(new THREE.GridHelper(40,40));
let dn=null,mv=0;const cv=R.domElement;
cv.onpointerdown=e=>{dn=[e.clientX,e.clientY];mv=0};
cv.onpointermove=e=>{if(!dn)return;const dx=e.clientX-dn[0],dy=e.clientY-dn[1];mv+=Math.abs(dx)+Math.abs(dy);cam.th-=dx*.01;cam.ph=Math.max(.05,Math.min(1.5,cam.ph+dy*.01));dn=[e.clientX,e.clientY]};
cv.onpointerup=e=>{dn=null;if(mv<5&&!playing){const r=cv.getBoundingClientRect(),rc=new THREE.Raycaster();rc.setFromCamera(new THREE.Vector2((e.clientX-r.left)/r.width*2-1,-((e.clientY-r.top)/r.height)*2+1),C);
const h=rc.intersectObjects([...meshes.values()])[0];onPick(h?h.object.userData.name:null)}};
cv.onwheel=e=>{cam.r=Math.max(3,Math.min(80,cam.r+e.deltaY*.02));e.preventDefault()};
addEventListener("keydown",e=>keys[e.key]=1);addEventListener("keyup",e=>keys[e.key]=0);addEventListener("resize",size);clk=new THREE.Clock();size();loop()}
function size(){R.setSize(box.clientWidth,box.clientHeight);C.aspect=box.clientWidth/box.clientHeight;C.updateProjectionMatrix()}
function loop(){requestAnimationFrame(loop);const dt=Math.min(clk.getDelta(),.1);if(playing)ups.forEach(f=>{try{f(dt)}catch(e){logf("Fout: "+e)}});
C.position.set(cam.r*Math.cos(cam.th)*Math.cos(cam.ph),cam.r*Math.sin(cam.ph),cam.r*Math.sin(cam.th)*Math.cos(cam.ph));C.lookAt(0,1,0);R.render(S,C)}
function put(o){rm(o.name);const m=new THREE.Mesh((geo[o.type]||geo.cube)(),new THREE.MeshStandardMaterial({color:o.color}));m.position.fromArray(o.pos);m.scale.fromArray(o.scale);m.userData.name=o.name;S.add(m);meshes.set(o.name,m);return m}
function rm(n){const m=meshes.get(n);if(m){S.remove(m);meshes.delete(n)}}
function load(g){[...meshes.keys()].forEach(rm);g.objects.forEach(put);ups=[]}
function highlight(n){meshes.forEach((m,k)=>m.material.emissive.setHex(k===n?0x333333:0))}
const GF={print:s=>logf(String(s)),onUpdate:f=>ups.push(f),isKey:k=>!!keys[k],
spawn:(t,x,y,z,c)=>{const n=t+Math.floor(Math.random()*1e6);put({name:n,type:t,color:c||"#ffffff",pos:[x,y,z],scale:[1,1,1]});return n},
move:(n,x,y,z)=>{const m=meshes.get(n);m&&m.position.add(new THREE.Vector3(x,y,z))},setPos:(n,x,y,z)=>{const m=meshes.get(n);m&&m.position.set(x,y,z)},
rotate:(n,x,y,z)=>{const m=meshes.get(n);m&&(m.rotation.x+=x,m.rotation.y+=y,m.rotation.z+=z)},setColor:(n,c)=>{const m=meshes.get(n);m&&m.material.color.set(c)},
setScale:(n,x,y,z)=>{const m=meshes.get(n);m&&m.scale.set(x,y,z)},remove:n=>rm(n)};
window.GF=GF;
const pre='local GF=js.global.GF;local function ts(...) local t={} for i=1,select("#",...) do t[i]=tostring((select(i,...))) end return table.concat(t," ") end;print=function(...) GF:print(ts(...)) end;';
function run(scripts,log){if(log)logf=log;ups=[];playing=true;scripts.forEach(s=>{try{fengari.load(pre+s.code,"="+s.name)()}catch(e){logf("Lua-fout in "+s.name+": "+e)}})}
function stop(g){playing=false;ups=[];load(g)}
return{init,load,put,rm,run,stop,highlight,get:n=>meshes.get(n),isPlaying:()=>playing}})();
