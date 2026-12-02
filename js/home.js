function render(){const l=document.getElementById("list");l.innerHTML="";const a=Store.all();if(!a.length)l.innerHTML="<p>Nog geen games. Maak er een!</p>";
a.forEach(g=>{const c=document.createElement("div");c.className="card";c.innerHTML=`<b>${g.name.replace(/</g,"&lt;")}</b><small>${g.objects.length} objecten · ${g.scripts.length} scripts</small><div class="row"><button class="p">Bewerken</button><button>Spelen</button><button class="d">🗑</button></div>`;
const b=c.querySelectorAll("button");b[0].onclick=()=>location.href="editor.html?id="+g.id;b[1].onclick=()=>location.href="play.html?id="+g.id;b[2].onclick=()=>{if(confirm("Verwijderen?")){Store.del(g.id);render()}};l.appendChild(c)})}
document.getElementById("new").onclick=()=>{const n=prompt("Naam van je game:","Mijn game");if(n)location.href="editor.html?id="+Store.create(n).id};
document.getElementById("share").onclick=()=>navigator.clipboard.writeText(location.href).then(()=>alert("Link gekopieerd! Deel ook de toegangscode."));
document.getElementById("imp").onclick=()=>document.getElementById("file").click();
document.getElementById("file").onchange=e=>{const r=new FileReader();r.onload=()=>{try{const g=JSON.parse(r.result);g.id="g"+Date.now();Store.save(g);render()}catch(x){alert("Ongeldig bestand")}};r.readAsText(e.target.files[0])};
render();
