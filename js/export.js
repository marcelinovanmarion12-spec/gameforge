const Export={notes:{
web:"Zet deze map in je GitHub-repo en deploy op Vercel. Klaar: de game is een PWA (installeerbaar).",
android:"Google Play: ga naar pwabuilder.com, plak je Vercel-URL, kies Android en upload de .aab naar Play Console (eenmalig $25 developer account).",
ios:"App Store: pwabuilder.com > iOS levert een Xcode-project. Je hebt een Mac + Apple Developer account ($99/jaar) nodig.",
microsoft:"Microsoft Store: pwabuilder.com > Windows geeft een .msix. Upload in Partner Center (eenmalig developer account).",
xbox:"Xbox: kan via de Microsoft Store (UWP/PWA) met een Xbox Live/ID@Xbox account. Deze PWA draait als basis; controllersupport moet je zelf toevoegen.",
playstation:"PlayStation: Sony geeft alleen toegang via het PlayStation Partners-programma (devkit + goedkeuring). Dit kan GameForge niet automatisch. Deze ZIP is de webbasis voor een toekomstige port."},
async run(g,t,log){if(t==="json")return this.dl(new Blob([JSON.stringify(g)],{type:"application/json"}),g.name+".json");
try{const z=new JSZip(),f=async p=>(await fetch(p)).text();
z.file("index.html",await f("play.html"));z.file("js/engine.js",await f("js/engine.js"));z.file("game.json",JSON.stringify(g));
g.scripts.forEach(s=>z.file("scripts/"+s.name+".lua",s.code));
z.file("manifest.json",JSON.stringify({name:g.name,short_name:g.name.slice(0,12),start_url:"./index.html",display:"fullscreen",background_color:"#000000",theme_color:"#000000",icons:[{src:"icon-512.png",sizes:"512x512",type:"image/png"}]}));
z.file("sw.js","const C='gf1';self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(['./','index.html','game.json','js/engine.js']))));self.addEventListener('fetch',e=>e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request))));");
const cv=document.createElement("canvas");cv.width=cv.height=512;const x=cv.getContext("2d");x.fillStyle="#3b5bdb";x.fillRect(0,0,512,512);x.fillStyle="#fff";x.font="bold 300px sans-serif";x.textAlign="center";x.textBaseline="middle";x.fillText((g.name[0]||"G").toUpperCase(),256,270);
z.file("icon-512.png",await new Promise(r=>cv.toBlob(r)),{binary:true});
z.file("PUBLISH-"+t.toUpperCase()+".txt",this.notes[t]);
this.dl(await z.generateAsync({type:"blob"}),g.name+"-"+t+".zip");log("🚀 "+t+" ZIP gemaakt")}catch(e){log("Export mislukt: "+e)}},
dl(b,n){const a=document.createElement("a");a.href=URL.createObjectURL(b);a.download=n;a.click()}};
