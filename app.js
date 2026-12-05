// ADVISOR PAGE
let cat="all",veg=false,hideBad=false;
const CAT={samosa:"starter",dhokla:"starter",tandoori_chicken:"starter",soya_chaap:"starter",fruit_chaat:"starter",masala_dosa:"breakfast",idli_sambar:"breakfast",poha:"breakfast",upma:"breakfast",gulab_jamun:"dessert",kheer:"dessert",jalebi:"dessert",til_ladoo:"dessert",mango_lassi:"dessert"};
const catOf=id=>CAT[id]||"main";
const MEAT=new Set(["chicken","prawns","kingfish","egg"]);
const shown=d=>(cat==="all"||catOf(d.id)===cat)&&(!veg||!d.ing.some(i=>MEAT.has(i)))&&(!hideBad||verdictOf(d.id).v!=="unsafe");
document.addEventListener("click",e=>{const t=e.target.closest("[data-cat],#veg,#hide");if(!t)return;
 if(t.dataset.cat)cat=t.dataset.cat;else if(t.id==="veg")veg=!veg;else hideBad=!hideBad;
 document.querySelectorAll("[data-cat]").forEach(x=>x.setAttribute("aria-pressed",x.dataset.cat===cat));
 document.getElementById("veg").setAttribute("aria-pressed",veg);document.getElementById("hide").setAttribute("aria-pressed",hideBad);render()});
function render(){
  infer();
  const vs={};DISHES.forEach(d=>vs[d.id]=verdictOf(d.id));
  document.getElementById("chips").innerHTML=ALLERGENS.map(([id,n])=>`<button class="chip" data-a="${id}" aria-pressed="${allergies.has(id)}">${n}</button>`).join("");
  document.getElementById("strict").setAttribute("aria-pressed",strict);
  document.getElementById("dishes").innerHTML=DISHES.filter(shown).map(d=>`<button class="dish v-${vs[d.id].v}${plate.has(d.id)?" on":""}" data-d="${d.id}"><div class="ring"><span>${d.e}</span></div><b>${d.n}</b><small>${label[vs[d.id].v]}</small></button>`).join("");
  const cnt={safe:0,caution:0,unsafe:0};plate.forEach(id=>cnt[vs[id].v]++);
  document.getElementById("sumTitle").textContent=plate.size?`Your plate: ${plate.size} dish${plate.size>1?"es":""}`:"Your plate is empty";
  document.getElementById("pills").innerHTML=plate.size?`<span style="color:var(--safe)">${cnt.safe} safe</span><span style="color:var(--warn)">${cnt.caution} to check</span><span style="color:var(--bad)">${cnt.unsafe} to avoid</span>`:"";
  const all=plate.size>0&&cnt.safe===plate.size,mf=document.getElementById("mfill");mf.style.width=plate.size?(cnt.safe/plate.size*100)+"%":"0";mf.style.background=all?"var(--safe)":cnt.unsafe?"var(--bad)":"var(--warn)";
  document.getElementById("mtxt").textContent=plate.size?`${cnt.safe} of ${plate.size} dishes safe for you${all?". Lovely plate!":""}`:"Add dishes to see your plate’s safety.";if(all&&!window.pa)burst();window.pa=all;
  const d=DISHES.find(x=>x.id===cur),v=vs[cur],c=v.v==="safe"?"var(--safe)":v.v==="caution"?"var(--warn)":"var(--bad)";
  let h=`<h3>${d.e} ${d.n}</h3><span class="badge" style="--c:${c}">${v.v==="safe"?"Safe for you":v.v==="caution"?"Check before eating":"Avoid"}</span>`;
  if(!allergies.size)h+=`<p class="note">Pick at least one allergen on the left to start the checks.</p>`;
  else if(v.v==="safe")h+=`<p class="reason" style="--c:${c}">No rule fired for your allergens. Safe here means nothing in the knowledge base matches, so confirm with the kitchen.</p>`;
  const swaps=new Set();
  [...v.u,...v.c].forEach(k=>{
    const r=F.get(k);
    h+=`<div class="reason" style="--c:${r.f[0]==="unsafe"?"var(--bad)":"var(--warn)"}">${reason(k)}<details><summary>Show the proof</summary>${tree(k,0)}</details></div>`;
    leaves(k).forEach(i=>{if(SWAP[i])swaps.add(i)});
  });
  if(swaps.size)h+=`<div class="swap"><b>Ask for a swap</b><br>${[...swaps].map(i=>`${nm(i)} → ${SWAP[i]}`).join("<br>")}</div>`;
  document.getElementById("insp").innerHTML=h;
}
document.addEventListener("click",e=>{
  const t=e.target.closest("[data-a],[data-d],#strict,[data-tab]");if(!t)return;
  if(t.dataset.a){allergies.has(t.dataset.a)?allergies.delete(t.dataset.a):allergies.add(t.dataset.a);render()}
  else if(t.dataset.d){plate.has(t.dataset.d)&&cur===t.dataset.d?plate.delete(t.dataset.d):plate.add(t.dataset.d);cur=t.dataset.d;render()}
  else if(t.id==="strict"){strict=!strict;render()}
  else if(t.dataset.tab){
    document.querySelectorAll(".tabs button").forEach(b=>b.setAttribute("aria-selected",b===t));
    document.getElementById("adv").hidden=t.dataset.tab!=="adv";document.getElementById("kb").hidden=t.dataset.tab!=="kb"}
});
render();
document.addEventListener("click",e=>{if(!e.target.closest("#rand"))return;
 const ok=DISHES.filter(d=>shown(d)&&!plate.has(d.id)&&verdictOf(d.id).v==="safe");
 if(!ok.length){document.getElementById("mtxt").textContent="No more safe dishes to add with these filters.";return}
 const d=ok[Math.floor(Math.random()*ok.length)];plate.add(d.id);cur=d.id;render()});
