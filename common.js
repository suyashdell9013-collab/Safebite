const PG=[["index.html","Home"],["advisor.html","Advisor"],["menu.html","Dish library"],["knowledge.html","Knowledge lab"],["about.html","How it works"],["contact.html","Contact"]];
const cur0=location.pathname.split("/").pop()||"index.html",root=document.documentElement;
try{const t=localStorage.getItem("sb-theme");if(t)root.dataset.theme=t}catch(e){}
const LOGO=`<svg class="mark" viewBox="0 0 40 40" aria-hidden="true"><defs><linearGradient id="lg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#2DD4A0"/><stop offset="1" stop-color="#5B4BFF"/></linearGradient></defs><path d="M20 3 35 8.5v10.2C35 28 28.6 34.6 20 37 11.4 34.6 5 28 5 18.7V8.5z" fill="url(#lg)"/><circle cx="20" cy="20" r="8.5" fill="none" stroke="#fff" stroke-width="2.2"/><circle cx="20" cy="20" r="4.6" fill="#fff" opacity=".25"/><path d="m15.8 20.4 3 3 5.6-6.2" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
document.getElementById("top").innerHTML=`<div class="nav"><a class="logo" href="index.html">${LOGO}<span>Safe<span class="g">Bite</span></span></a><nav>${PG.map(([h,n])=>`<a href="${h}"${h===cur0?' class="act"':""}>${n}</a>`).join("")}<button class="tgl" id="tgl" aria-label="Toggle dark mode">🌓</button></nav></div>`;
document.getElementById("foot").innerHTML="<footer>SafeBite is a symbolic AI teaching demo (Topic 15). Not medical advice. Always confirm with the kitchen.<br>Thanks for visiting 💚</footer>";
document.getElementById("tgl").onclick=()=>{const d=(root.dataset.theme||(matchMedia("(prefers-color-scheme:dark)").matches?"dark":"light"))==="dark"?"light":"dark";root.classList.add("tx");root.dataset.theme=d;try{localStorage.setItem("sb-theme",d)}catch(e){}setTimeout(()=>root.classList.remove("tx"),700)};
document.head.insertAdjacentHTML("beforeend",`<link rel="icon" href="data:image/svg+xml,<svg xmlns=%27http://www.w3.org/2000/svg%27 viewBox=%270 0 40 40%27><path d=%27M20 3 35 8.5v10.2C35 28 28.6 34.6 20 37 11.4 34.6 5 28 5 18.7V8.5z%27 fill=%27%234b5be8%27/></svg>">`);
// food rain on every page, same positions and wall-clock phase so it carries across pages
const EM="🍕🍣🥑🍓🍩🧀🥨🌮🍜🥐🍌🍪🥕🍇🍔🥗🍤🥭".match(/./gu),home=cur0==="index.html",fl=document.createElement("div"),sd=i=>{const x=Math.sin(i*127.1+311.7)*43758.5453;return x-Math.floor(x)};
fl.className="float"+(home?"":" soft");document.body.prepend(fl);
for(let i=0;i<26;i++){const s=document.createElement("span"),dur=14+sd(i)*16;s.textContent=EM[i%EM.length];
 s.style.cssText=`left:${(i*3.85+sd(i+50)*3)%97}%;font-size:${26+sd(i+99)*34}px;animation-duration:${dur}s;animation-delay:-${(Date.now()/1000)%dur}s`;fl.appendChild(s)}
// scroll progress + reveal
document.body.insertAdjacentHTML("afterbegin",'<div id="prog"></div>');
addEventListener("scroll",()=>{const h=document.documentElement;document.getElementById("prog").style.width=(h.scrollTop/(h.scrollHeight-h.clientHeight||1)*100)+"%"},{passive:true});
document.querySelectorAll(".steps .card,.kb .card,.three .card").forEach(c=>c.classList.add("reveal"));
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}}),{threshold:.15});
document.querySelectorAll(".reveal").forEach(el=>io.observe(el));
function burst(x,y){const E=["🍓","🥑","🍕","✨","🍩","🥨","🍣"];x=x??innerWidth/2;y=y??innerHeight*.4;
 for(let i=0;i<12;i++){const s=document.createElement("span"),a=Math.random()*6.28,r=70+Math.random()*110;s.className="pop";s.textContent=E[i%E.length];
 s.style.cssText=`left:${x}px;top:${y}px;--x:${Math.cos(a)*r}px;--y:${Math.sin(a)*r-40}px;--r:${Math.random()*360}deg`;document.body.appendChild(s);setTimeout(()=>s.remove(),1100)}}
if(root.classList.contains("novt")){document.addEventListener("click",e=>{const a=e.target.closest("a[href]");
 if(!a||e.defaultPrevented||e.button||e.metaKey||e.ctrlKey||e.shiftKey||a.target||a.origin!==location.origin||!/\.html$/.test(a.pathname))return;
 e.preventDefault();document.body.classList.add("leaving");setTimeout(()=>location.href=a.href,240)});
 addEventListener("pageshow",()=>document.body.classList.remove("leaving"))}
