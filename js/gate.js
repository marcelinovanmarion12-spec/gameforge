(function(){if(!window.ACCESS_CODE||localStorage.gf_ok===window.ACCESS_CODE)return;
const c=prompt("Toegangscode:");if(c===window.ACCESS_CODE)localStorage.gf_ok=c;else{document.body.innerHTML="<h2 style='padding:40px'>Geen toegang</h2>";throw new Error("no access")}})();
