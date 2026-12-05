document.getElementById("cf").onsubmit=e=>{e.preventDefault();const v=id=>document.getElementById(id).value;
 location.href=`mailto:safebites@gmail.com?subject=${encodeURIComponent("SafeBite: "+v("t"))}&body=${encodeURIComponent(v("m")+"\n\nFrom: "+v("n")+" ("+v("e")+")")}`;
 document.getElementById("st").textContent="Opening your email app. If nothing opens, write to safebites@gmail.com directly.";burst()};
document.getElementById("thx").onclick=e=>{burst(e.clientX,e.clientY);e.target.textContent="Thank you too! 💚"};
