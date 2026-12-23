/* Блок «Календарь в amoCRM»: ролик играет сам, пока виден; экран выпрямляется при прокрутке */
(()=>{
const blok=document.getElementById('kalendar');if(!blok||blok.dataset.gotov)return;blok.dataset.gotov=1;
const ekran=blok.querySelector('.kl-ekran'),video=ekran.querySelector('video'),knopka=ekran.querySelector('.kl-knopka'),
scena=blok.querySelector('.kl-scena'),snimki=blok.querySelector('.kl-snimki'),
tiho=matchMedia('(prefers-reduced-motion:reduce)'),uzko=matchMedia('(max-width:760px)');
let viden=false,sam=!tiho.matches,kadr=0; // sam: ролик должен идти, когда виден
video.muted=true;

const adres=()=>uzko.matches?ekran.dataset.telefon:ekran.dataset.shiroko;
function pusk(){
  if(video.getAttribute('src')!==adres()){ekran.classList.remove('kl-idet');video.src=adres()}
  const p=video.play();if(p)p.catch(()=>{});
}
function reshit(){if(viden&&sam&&!document.hidden)pusk();else video.pause()}
function vid(){
  const idet=!video.paused;ekran.classList.toggle('kl-igraet',idet);
  knopka.setAttribute('aria-label',idet?'Остановить ролик':'Включить ролик');
}
video.addEventListener('play',vid);video.addEventListener('pause',vid);
video.addEventListener('playing',()=>ekran.classList.add('kl-idet'));
video.addEventListener('error',()=>{ekran.classList.remove('kl-idet','kl-igraet')});
knopka.addEventListener('click',()=>{sam=video.paused;if(sam)pusk();else video.pause()});
document.addEventListener('visibilitychange',reshit);
uzko.addEventListener('change',()=>{if(video.getAttribute('src'))reshit()});
tiho.addEventListener('change',()=>{sam=!tiho.matches;reshit();dvizh()});
new IntersectionObserver(z=>{viden=z[z.length-1].isIntersecting;reshit()},{threshold:.35}).observe(ekran);

const mezhdu=(x,a,b)=>Math.min(b,Math.max(a,x));
function dvizh(){
  kadr=0;const v=innerHeight,a=scena.getBoundingClientRect(),b=snimki.getBoundingClientRect(),t=tiho.matches;
  const n=t?0:mezhdu((a.top-v*.22)/(v*.7),0,1);
  scena.style.setProperty('--kl-n',(n*n*(3-2*n)).toFixed(4));
  snimki.style.setProperty('--kl-s',t?0:mezhdu((v/2-b.top-b.height/2)/(v*.8),-1,1).toFixed(4));
}
const zovi=()=>{if(!kadr)kadr=requestAnimationFrame(dvizh)};
// вне экрана прокрутку не слушаем
new IntersectionObserver(z=>{
  if(z[z.length-1].isIntersecting){addEventListener('scroll',zovi,{passive:true});addEventListener('resize',zovi);zovi()}
  else{removeEventListener('scroll',zovi);removeEventListener('resize',zovi)}
},{rootMargin:'20% 0px'}).observe(blok);
})();
