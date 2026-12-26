/* Страница кейсов: команда, печь, презентации, экраны панели. Плеер живёт в raboty.js */
(()=>{'use strict';
const $=(s,k=document)=>k.querySelector(s),$$=(s,k=document)=>[...k.querySelectorAll(s)];
const tiho=matchMedia('(prefers-reduced-motion:reduce)');

// стена плакатов стоит, пока её не видно
const sten=$('.kj-sten');
new IntersectionObserver(e=>sten.classList.toggle('kj-mimo',!e[0].isIntersecting)).observe(sten);

// «Человеки»: нажали роль, человек вышел на сцену
{const kn=$$('.kj-roli button'),scena=$('.kj-lyudi'),lyudi=$$('img',scena),st=$('.kj-status');
const ris=()=>{const n=kn.filter(b=>b.getAttribute('aria-pressed')==='true').length;
  lyudi.forEach(m=>m.classList.toggle('kj-tut',kn[m.dataset.r].getAttribute('aria-pressed')==='true'));
  st.textContent=n===6?'Вся команда в заявке':`В заявке ${n} из 6`;};
const nazh=i=>{kn[i].setAttribute('aria-pressed',String(kn[i].getAttribute('aria-pressed')!=='true'));ris();};
kn.forEach((b,i)=>b.onclick=()=>nazh(i));
// рамки вырезок перекрываются, поэтому человека ищем по месту нажатия: x в точках исходного снимка
scena.onclick=e=>{const m=e.target.closest('img');if(!m)return;const r=m.getBoundingClientRect(),c=getComputedStyle(m),x=+c.getPropertyValue('--x')+(e.clientX-r.left)/r.width*c.getPropertyValue('--w');
  nazh([285,470,650,835,1010].filter(g=>x>g).length);};ris();}

// «Тендер-Печь»: 44 секунды проходят за три, черновик вылетает из печи
{const p=$('.kj-pech'),b=$('.kj-ispech'),tik=$('.kj-tik'),st=$('.kj-pst');
const gotovo=()=>{p.dataset.s=2;b.disabled=false;b.textContent='Испечь ещё раз';st.textContent='Готово за\u00a044\u00a0секунды. Дальше менеджер, и\u00a0через 15\u00a0минут смета готова.';};
b.onclick=()=>{
  if(tiho.matches)return gotovo();
  p.dataset.s=1;b.disabled=true;st.textContent='Печь читает задание и\u00a0подбирает позиции.';
  const t0=performance.now();
  const shag=t=>{const d=Math.min(1,Math.max(0,(t-t0)/3000));tik.textContent='0:'+String(Math.round(d*44)).padStart(2,'0');d<1?requestAnimationFrame(shag):setTimeout(gotovo,350);};
  requestAnimationFrame(shag);
};}

// презентации: мышь, палец, стрелки, кнопки
$$('.kj-prez').forEach(k=>{
  const kol=$('.kj-koloda',k),sl=$$('.kj-sl',k),[nazad,vpered]=$$('.kj-listat button',k),nom=$('.kj-nom',k),podp=$('.kj-podp',k);
  let i=0,x0=null,y0=0,dx=0,id=0;
  const ris=()=>{sl.forEach((s,n)=>{const d=n-i;s.style.setProperty('--d',d);s.classList.toggle('kj-tek',!d);s.classList.toggle('kj-ushel',d<0);s.classList.toggle('kj-dalshe',d>2);s.inert=!!d;});
    nom.textContent=`${i+1} из ${sl.length}`;podp.textContent=sl[i].dataset.t;nazad.disabled=!i;vpered.disabled=i===sl.length-1;};
  const idti=n=>{const bylo=document.activeElement;i=Math.max(0,Math.min(sl.length-1,n));
    // соседние картинки грузим заранее, чтобы слайд не приезжал пустым
    sl.slice(i,i+3).forEach(s=>$$('img',s).forEach(m=>m.loading='eager'));ris();
    if(bylo&&bylo.disabled)kol.focus({preventScroll:true});};
  nazad.onclick=()=>idti(i-1);vpered.onclick=()=>idti(i+1);
  k.addEventListener('keydown',e=>{const s={ArrowRight:1,ArrowLeft:-1}[e.key];if(s){e.preventDefault();idti(i+s);}else if(e.key==='Home'){e.preventDefault();idti(0);}else if(e.key==='End'){e.preventDefault();idti(sl.length-1);}});
  const sdvig=v=>{dx=v;kol.style.setProperty('--dx',v+'px');};
  kol.addEventListener('pointerdown',e=>{if(e.button||x0!==null)return;x0=e.clientX;y0=e.clientY;id=e.pointerId;});
  kol.addEventListener('pointermove',e=>{if(x0===null||e.pointerId!==id)return;const v=e.clientX-x0;
    if(!kol.classList.contains('kj-tyan')){if(Math.abs(v)<6||Math.abs(v)<Math.abs(e.clientY-y0))return;kol.classList.add('kj-tyan');kol.setPointerCapture(id);}
    sdvig((v>0&&!i)||(v<0&&i===sl.length-1)?v*.25:v);});
  const konec=e=>{if(x0===null||e.pointerId!==id)return;const tyanul=kol.classList.contains('kj-tyan'),v=dx;x0=null;kol.classList.remove('kj-tyan');sdvig(0);
    if(e.type==='pointercancel')return;
    if(tyanul){if(Math.abs(v)>Math.min(90,kol.clientWidth*.16))idti(i+(v<0?1:-1));}
    else if(e.pointerType==='mouse'){const r=kol.getBoundingClientRect();idti(i+(e.clientX<r.left+r.width*.3?-1:1));}};
  kol.addEventListener('pointerup',konec);kol.addEventListener('pointercancel',konec);
  ris();
  new IntersectionObserver((e,o)=>{if(e[0].isIntersecting){o.disconnect();sl.slice(0,3).forEach(s=>$$('img',s).forEach(m=>m.loading='eager'));}},{rootMargin:'600px'}).observe(k);
});

// HR-панель: три экрана
{const kn=$$('.kj-vkl button'),ok=$$('.kj-ekr,.kj-ttel');
kn.forEach((b,i)=>b.onclick=()=>{kn.forEach((x,n)=>x.setAttribute('aria-pressed',String(n===i)));ok.forEach(o=>[...o.children].forEach((e,n)=>e.hidden=n!==i));});}

// «Антарктида»: просили меньше движения, остаётся постер
if(tiho.matches){const v=$('.kj-antv');v.autoplay=false;v.pause();}

// клуб и «Джентльмены»: цвет и кадры меняются, только пока блок виден
$$('.kj-che,.kj-dz').forEach(s=>new IntersectionObserver(e=>s.classList.toggle('kj-zhiv',e[0].isIntersecting)).observe(s));

})();

/* новые кейсы: календарь, игра, брендинг, глобус */
(function(){
  var tiho=matchMedia('(prefers-reduced-motion:reduce)').matches;
  var ekran=document.querySelector('.kj-ekran');
  if(ekran){
    var v=ekran.querySelector('video'),kn=ekran.querySelector('.kj-pauza'),vidno=false,stop=tiho;
    var rolik=function(){
      if(vidno&&!stop){
        if(!v.getAttribute('src'))v.src=ekran.dataset[matchMedia('(max-width:760px)').matches?'telefon':'shiroko'];
        var p=v.play();if(p)p.catch(function(){stop=true;kn.textContent='Смотреть ролик';});
      }else v.pause();
      kn.textContent=stop?'Смотреть ролик':'Пауза';
    };
    v.addEventListener('playing',function(){ekran.classList.add('kj-igraet');});
    kn.hidden=false;
    kn.addEventListener('click',function(){stop=!stop;vidno=true;rolik();});
    if('IntersectionObserver' in window)new IntersectionObserver(function(e){vidno=e[0].isIntersecting;rolik();},{threshold:.25}).observe(ekran);
  }
  var nov=document.querySelectorAll('.kj-nov,.kj-igra');
  if('IntersectionObserver' in window){
    var io=new IntersectionObserver(function(es){es.forEach(function(e){
      e.target.classList.toggle('kj-vidno',e.isIntersecting);
      if(e.isIntersecting&&!tiho)e.target.classList.add('kj-byl');
    });},{rootMargin:'0px 0px -12% 0px'});
    nov.forEach(function(s){io.observe(s);});
  }else nov.forEach(function(s){s.classList.add('kj-vidno');});

  var igra=document.querySelector('.kj-igra');
  if(igra){
    var pary=igra.querySelectorAll('.kj-para'),rech=igra.querySelector('.kj-rech'),est=0;
    var otkryt=function(b){b.querySelector('b').textContent=b.dataset.top?'берут':'мимо';b.classList.add(b.dataset.top?'kj-da':'kj-net');};
    pary.forEach(function(b){b.addEventListener('click',function(){
      if(b.classList.contains('kj-da')||b.classList.contains('kj-net'))return;
      otkryt(b);
      if(b.dataset.top)est++;
      var t=(b.dataset.top?'Точно! «'+b.dataset.f+'» ':'Мимо. '+b.dataset.f+' ')+'Найдено '+est+' из 3.';
      if(est===3){pary.forEach(otkryt);t+=' Шатёр собран!';}
      rech.textContent=t;
    });});
    igra.querySelector('.kj-snova').addEventListener('click',function(){
      est=0;rech.textContent='Найдено 0 из 3.';
      pary.forEach(function(b){b.classList.remove('kj-da','kj-net');b.querySelector('b').textContent='';});
    });
  }
})();
