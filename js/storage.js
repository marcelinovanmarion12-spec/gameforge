const Store={all(){try{return JSON.parse(localStorage.gf_games||"[]")}catch(e){return[]}},
saveAll(a){localStorage.gf_games=JSON.stringify(a)},get(id){return this.all().find(g=>g.id===id)},
save(g){const a=this.all(),i=a.findIndex(x=>x.id===g.id);i<0?a.push(g):a[i]=g;this.saveAll(a)},
del(id){this.saveAll(this.all().filter(g=>g.id!==id))},
create(name){const g={id:"g"+Date.now(),name,objects:[{name:"Grond",type:"plane",color:"#4caf50",pos:[0,0,0],scale:[20,1,20]},{name:"Blok",type:"cube",color:"#e53935",pos:[0,1,0],scale:[2,2,2]}],
scripts:[{name:"Main",code:'-- Lua script\nGF:print("Hallo wereld!")\nGF:onUpdate(function(dt)\n  GF:rotate("Blok", 0, dt, 0)\n  if GF:isKey("ArrowRight") then GF:move("Blok", dt*4, 0, 0) end\n  if GF:isKey("ArrowLeft") then GF:move("Blok", -dt*4, 0, 0) end\nend)\n'}]};this.save(g);return g}};
