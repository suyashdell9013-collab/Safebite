// KNOWLEDGE LAB PAGE
document.getElementById("rules").innerHTML=RULES.map(r=>`<span class="rule"><b>${r.id}</b>  ${r.t}</span><p class="say">${r.say}</p>`).join("");
document.getElementById("counts").textContent=`${DISHES.length} dishes, ${BASE.filter(f=>f[0]==="has").length} ingredient facts, ${DERIVED.length} ingredient-to-allergen links and ${BASE.filter(f=>f[0]==="may_contain").length} kitchen trace notes.`;
document.getElementById("cross").innerHTML=CROSS.map(([a,b])=>`<li>${nm(a)} may react with ${nm(b)}</li>`).join("");
document.getElementById("swaps").innerHTML=Object.entries(SWAP).map(([a,b])=>`<li>${nm(a)} → ${b}</li>`).join("");
const ld=document.getElementById("labDish"),la=document.getElementById("labAl");
ld.innerHTML=DISHES.map(d=>`<option value="${d.id}">${d.n}</option>`).join("");
la.innerHTML=ALLERGENS.map(([i,n])=>`<option value="${i}">${n}</option>`).join("");
document.getElementById("labGo").onclick=()=>{allergies=new Set([la.value]);infer();
 const a=la.value==="latex"?"latex_fruit":la.value,k="contains|"+ld.value+"|"+a,o=document.getElementById("labOut");
 o.innerHTML=F.has(k)?`<p><b>Proved.</b> The dish contains ${nm(a)}:</p>`+tree(k,0):`<p><b>No proof found.</b> No chain of rules links this dish to ${nm(a)}. Under the closed-world assumption, the engine treats it as free of it.</p>`};
