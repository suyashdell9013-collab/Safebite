infer();
document.getElementById("s1").textContent=DISHES.length;document.getElementById("s2").textContent=RULES.length;document.getElementById("s3").textContent=BASE.length;
const WORDS=["peanuts","shellfish","milk","gluten","eggs","sesame","soy"],rot=document.getElementById("rot");let wi=0;
setInterval(()=>{rot.classList.add("out");setTimeout(()=>{wi=(wi+1)%WORDS.length;rot.textContent=WORDS[wi];rot.classList.remove("out")},300)},2200);
const TILES=[["milk","🥛","Milk"],["egg","🥚","Egg"],["fish","🐟","Fish"],["shellfish","🦐","Shellfish"],["tree_nut","🌰","Tree nuts"],["peanut","🥜","Peanut"],["wheat","🌾","Wheat"],["soy","🍢","Soy"],["sesame","🌱","Sesame"],["mustard","🟡","Mustard"],["coconut","🥥","Coconut"],["legume","🫘","Legumes"]];
allergies=new Set(["peanut"]);
function draw(){infer();
 document.getElementById("tiles").innerHTML=TILES.map(([i,e,n])=>`<button class="tile" data-t="${i}" aria-pressed="${allergies.has(i)}"><span>${e}</span>${n}</button>`).join("");
 const vs=DISHES.map(d=>verdictOf(d.id).v),n=v=>vs.filter(x=>x===v).length;
 document.getElementById("demoSum").textContent=allergies.size?`${n("safe")} safe, ${n("caution")} to check, ${n("unsafe")} to avoid`:"Pick an allergen to begin";
 document.getElementById("rings").innerHTML=DISHES.map((d,i)=>`<div class="dish v-${vs[i]}"><div class="ring"><span>${d.e}</span></div><b>${d.n}</b><small>${label[vs[i]]}</small></div>`).join("")}
document.addEventListener("click",e=>{const t=e.target.closest(".tile");if(!t)return;const i=t.dataset.t;allergies.has(i)?allergies.delete(i):allergies.add(i);draw()});
document.querySelector(".hero").addEventListener("click",e=>{if(!e.target.closest("a"))burst(e.clientX,e.clientY)});
draw();
