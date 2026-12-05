// INFERENCE ENGINE: forward chaining + proof tracking
const isVar=s=>/^[A-Z]/.test(s), nm=s=>s.replace(/_/g," "), fmt=f=>f[0]+"("+f.slice(1).join(", ")+")";
let allergies=new Set(["peanut","shellfish"]), strict=false, plate=new Set(), cur="butter_chicken", F=new Map();

function infer(){
  F=new Map();
  const add=(f,rule,from)=>{const k=f.join("|");if(F.has(k))return false;F.set(k,{f,rule,from});return true};
  BASE.forEach(f=>add(f,"fact",[]));
  allergies.forEach(a=>add(["allergic",a],"fact",[]));
  if(strict)add(["severe","on"],"fact",[]);
  const solve=(body,i,b,from,cb)=>{
    if(i===body.length)return cb(b,from);
    const p=body[i];
    for(const [k,r] of Array.from(F)){
      if(r.f[0]!==p[0]||r.f.length!==p.length)continue;
      const nb={...b};let ok=true;
      for(let j=1;j<p.length;j++){
        if(isVar(p[j])){if(p[j] in nb){if(nb[p[j]]!==r.f[j]){ok=false;break}}else nb[p[j]]=r.f[j]}
        else if(p[j]!==r.f[j]){ok=false;break}
      }
      if(ok)solve(body,i+1,nb,[...from,k],cb);
    }
  };
  let ch=true;
  while(ch){ch=false;for(const r of RULES)solve(r.body,0,{},[],(b,from)=>{if(add(r.head.map(x=>isVar(x)?b[x]:x),r.id,from))ch=true})}
}
const verdictOf=id=>{let u=[],c=[];F.forEach((r,k)=>{if(r.f[1]===id){if(r.f[0]==="unsafe")u.push(k);if(r.f[0]==="caution")c.push(k)}});
  const cu=c.filter(k=>!u.includes(k.replace("caution","unsafe")));
  return {v:u.length?"unsafe":cu.length?"caution":"safe",u,c:cu}};
const leaves=k=>{const r=F.get(k);if(r.rule==="fact")return r.f[0]==="has"?[r.f[2]]:[];return r.from.flatMap(leaves)};
function reason(k){const r=F.get(k),a=r.f[2];
  if(r.rule==="R3")return `Contains ${nm(a)} (from ${leaves(k).map(nm).join(", ")}).`;
  if(r.rule==="R6")return reason(r.from[0])+" Severe mode treats this as unsafe.";
  if(r.rule==="R4")return `Cross-reacts with ${nm(a)} through ${leaves(k).map(nm).join(", ")}.`;
  return `Kitchen notes it may contain traces of ${nm(a)}.`}
const tree=(k,d)=>{const r=F.get(k);return `<div class="node" style="--d:${d}"><code>${fmt(r.f)}</code><span class="tag">${r.rule==="fact"?"given":r.rule}</span></div>`+r.from.map(x=>tree(x,d+1)).join("")};
const label={safe:"Safe",caution:"Check",unsafe:"Avoid"};
