// Футер: кот быстро печатает, лапы стучат по очереди. Кадры собраны _src/lapy.py. Корпус неподвижен; вне экрана стоит
(()=>{'use strict';
const img=document.querySelector('#futer .ft-kot');if(!img)return;
const tiho=matchMedia('(prefers-reduced-motion:reduce)');
const X=270,Y=300,W=270,H=200;                      // кусок снимка с лапами, тот же R, что в lapy.py
const RYAD=[0,1,2,1,3,1,4,1],SHAG=70;               // кадры полосы: левая вверху, обе на полпути, правая вверху, перебор вбок
const c=document.createElement('canvas');c.className='ft-kot';c.width=820;c.height=547;c.setAttribute('role','img');c.setAttribute('aria-label',img.alt);
const g=c.getContext('2d'),polosa=new Image();
let gotov=false,vidno=false,id=0,byl=-1,vyshel=false;
const shag=t=>{const k=RYAD[Math.floor(t/SHAG)%RYAD.length];
  if(k!==byl){byl=k;g.clearRect(X,Y,W,H);g.drawImage(polosa,k*W,0,W,H,X,Y,W,H);c.dataset.kadr=k;}
  id=requestAnimationFrame(shag);};
const pusk=()=>{const nado=gotov&&vidno&&!tiho.matches;
  if(gotov){img.hidden=!tiho.matches;if(tiho.matches)c.remove();else if(!c.isConnected)img.after(c);}
  if(nado&&!id)id=requestAnimationFrame(shag);else if(!nado&&id){cancelAnimationFrame(id);id=0;}};
const zagruzit=()=>{polosa.src=img.dataset.img;img.loading='eager';
  Promise.all([img.decode(),polosa.decode()]).then(()=>{g.drawImage(img,0,0);gotov=true;pusk();}).catch(()=>{});};   // не загрузилось: остаётся обычный снимок
const scena=document.querySelector('#futer .ft-scena');
// кадры грузятся заранее, за экран до футера
const blizko=new IntersectionObserver(z=>{if(z.some(e=>e.isIntersecting)){blizko.disconnect();zagruzit();}},{rootMargin:'900px'});blizko.observe(scena);
new IntersectionObserver(z=>{vidno=z[z.length-1].isIntersecting;pusk();
  if(vidno&&!vyshel&&!tiho.matches){vyshel=true;(c.isConnected?c:img).animate([{translate:'-50% 60%',opacity:0},{translate:'-50% -8%',opacity:1,offset:.6},{translate:'-50% 0',opacity:1}],{duration:900,easing:'ease-out'});}
}).observe(scena);
tiho.addEventListener('change',pusk);
})();
