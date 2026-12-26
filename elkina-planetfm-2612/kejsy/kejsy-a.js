// Боты: переписка идёт сама, пока карточка на экране; документ рядом заполняется по ответам
(()=>{
const S=document.querySelector(".ka-bot");if(!S||!window.IntersectionObserver||matchMedia("(prefers-reduced-motion:reduce)").matches)return;
const nabor=k=>{
  const ch=k.querySelector(".ka-chat"),li=[...ch.children],dok=[...k.querySelectorAll("[data-i]")];
  let n=0,t=0,idet=false,konec=false;
  const pech=document.createElement("li");pech.className="ka-pech ka-v";pech.setAttribute("aria-hidden","true");pech.innerHTML="<i></i><i></i><i></i>";
  const plavno=f=>{const r=li.filter(x=>x.offsetParent).map(x=>[x,x.getBoundingClientRect().top]);f();
    r.forEach(([x,y])=>{const d=y-x.getBoundingClientRect().top;if(d)x.animate([{transform:`translateY(${d}px)`},{transform:"none"}],{duration:260,easing:"ease-out"})})};
  const vidno=()=>{li.forEach((x,i)=>x.classList.toggle("ka-v",i<n));dok.forEach(x=>x.classList.toggle("ka-v",+x.dataset.i<=n))};
  const pokaz=()=>{plavno(()=>{pech.remove();n++;vidno()});
    li[n-1].animate([{opacity:0,transform:"translateY(18px) scale(.9)"},{opacity:1,transform:"none"}],{duration:320,easing:"cubic-bezier(.2,1.4,.4,1)"});
    if(n<li.length)t=setTimeout(shag,li[n-1].classList.contains("ka-ya")?350:950);else konec=true};
  const shag=()=>{if(!idet)return;if(li[n].classList.contains("ka-ya"))return pokaz();
    plavno(()=>ch.append(pech));t=setTimeout(()=>idet&&pokaz(),620)};
  n=1;vidno();k.classList.add("ka-idet");
  return{start(){if(idet||konec)return;idet=true;t=setTimeout(shag,500)},stop(){idet=false;clearTimeout(t);pech.remove()},snova(){if(konec){konec=false;n=1;vidno()}}}
};
const m=new Map([...S.querySelectorAll(".ka-b")].map(k=>[k,nabor(k)]));
const io=new IntersectionObserver(a=>a.forEach(e=>{const x=m.get(e.target);if(e.intersectionRatio>=.35)x.start();else if(!e.isIntersecting){x.stop();x.snova()}}),{threshold:[0,.35]});
m.forEach((x,k)=>io.observe(k));
document.addEventListener("visibilitychange",()=>{if(document.hidden)m.forEach(x=>x.stop());else m.forEach((x,k)=>{io.unobserve(k);io.observe(k)})});
})();
