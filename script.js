let t=null;const L=left,R=right;
function flash(){L.style.background="#333";R.style.background="#333";
let cols=[...document.querySelectorAll(".c:checked")].map(x=>x.value);if(!cols.length)cols=["#0f0"];
let c=cols[Math.floor(Math.random()*cols.length)];
(Math.random()<0.5?L:R).style.background=c;
let mn=+min.value,mx=+max.value;if(mx<mn)mx=mn;
t=setTimeout(flash,Math.random()*(mx-mn)+mn);}
start.onclick=()=>{clearTimeout(t);flash();}
stop.onclick=()=>{clearTimeout(t);L.style.background="#333";R.style.background="#333";}
if('serviceWorker' in navigator){navigator.serviceWorker.register('service-worker.js');}