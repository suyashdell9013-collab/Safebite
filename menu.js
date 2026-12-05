infer();const sel=document.getElementById("free"),q=document.getElementById("q");
sel.innerHTML='<option value="">Any dish</option>'+ALLERGENS.map(([i,n])=>`<option value="${i}">Free of ${n.toLowerCase()}</option>`).join("");
function draw(){const f=sel.value==="latex"?"latex_fruit":sel.value,s=q.value.toLowerCase();
 document.getElementById("lib").innerHTML=DISHES.map(d=>{
  const al=[...new Set([...F.keys()].filter(k=>k.startsWith("contains|"+d.id+"|")).map(k=>k.split("|")[2]))];
  return{d,al}}).filter(({d,al})=>(!f||!al.includes(f))&&(d.n+d.ing.join(" ")).toLowerCase().includes(s)).map(({d,al})=>
  `<article class="card mcard"><div class="big">${d.e}</div><h3>${d.n}</h3><p class="say">${d.ing.map(nm).join(", ")}</p>
  <div>${al.length?al.map(a=>`<span class="al">${nm(a)}</span>`).join(""):'<span class="al ok">no known allergens</span>'}</div>
  ${d.may.length?`<p class="note">Kitchen note: may contain ${d.may.map(nm).join(", ")}</p>`:""}</article>`).join("")||"<p>No dishes match. Clear a filter to see more.</p>"}
sel.onchange=q.oninput=draw;draw();
