/* Плеер блоков работ. На .rb-kino: data-src адрес видео, data-dl длина в секундах (показываем до загрузки).
   Видео не грузится, пока не нажали кнопку. */
(()=>{'use strict';
const vse=[];
const min=s=>{s=Math.max(0,Math.round(s));return Math.floor(s/60)+':'+String(s%60).padStart(2,'0');};
document.querySelectorAll('.rb-kino').forEach(k=>{
  const v=k.querySelector('video'),q=n=>k.querySelector('[data-k='+n+']');
  const pusk=q('pusk'),pauza=q('pauza'),zvuk=q('zvuk'),ves=q('ves'),polz=q('polz'),chasy=q('chasy'),beda=q('beda');
  let dl=+k.dataset.dl||0,taskaem=false,pokoj=0;
  const ris=t=>{polz.style.setProperty('--rb-p',(dl?t/dl*100:0).toFixed(2)+'%');polz.setAttribute('aria-valuetext',min(t)+' из '+min(dl));const s=min(t)+' / '+min(dl);if(chasy.textContent!==s)chasy.textContent=s;};
  const slovo=s=>{pusk.querySelector('span').textContent=s;};
  const budi=()=>{k.classList.remove('rb-tiho-pult');clearTimeout(pokoj);pokoj=setTimeout(()=>{if(!v.paused&&!taskaem)k.classList.add('rb-tiho-pult');},2600);};
  const sboj=()=>{k.classList.remove('rb-krutit','rb-nachat','rb-tiho-pult');svernut();beda.hidden=false;slovo('Попробовать ещё раз');v.removeAttribute('src');};
  const igrat=()=>{for(const d of vse)if(d!==v)d.pause();beda.hidden=true;const o=v.play();if(o)o.catch(e=>{if(e.name!=='AbortError')sboj();});};
  const smena=()=>v.paused?igrat():v.pause();
  vse.push(v);polz.max=dl;ris(0);
  pusk.onclick=()=>{
    k.classList.add('rb-nachat','rb-krutit');
    if(!v.getAttribute('src'))v.src=k.dataset.src;
    igrat();budi();pauza.focus({preventScroll:true});
  };
  v.addEventListener('loadedmetadata',()=>{if(isFinite(v.duration)){dl=v.duration;polz.max=dl;ris(v.currentTime);}});
  v.addEventListener('playing',()=>k.classList.remove('rb-krutit'));
  v.addEventListener('waiting',()=>k.classList.add('rb-krutit'));
  v.addEventListener('timeupdate',()=>{if(!taskaem){polz.value=v.currentTime;ris(v.currentTime);}});
  v.addEventListener('play',()=>{pauza.setAttribute('aria-pressed','true');pauza.setAttribute('aria-label','Пауза');budi();});
  v.addEventListener('pause',()=>{pauza.setAttribute('aria-pressed','false');pauza.setAttribute('aria-label','Смотреть');k.classList.remove('rb-krutit');budi();});
  v.addEventListener('ended',()=>{k.classList.remove('rb-nachat','rb-tiho-pult','rb-krutit');slovo('Смотреть ещё раз');v.pause();v.currentTime=0;polz.value=0;ris(0);svernut();pusk.focus({preventScroll:true});});
  v.addEventListener('error',()=>{if(v.getAttribute('src'))sboj();});
  v.addEventListener('click',()=>{if(matchMedia('(hover:none)').matches&&k.classList.contains('rb-tiho-pult'))budi();else smena();});
  pauza.onclick=smena;
  zvuk.onclick=()=>{v.muted=!v.muted;zvuk.setAttribute('aria-pressed',String(v.muted));zvuk.setAttribute('aria-label',v.muted?'Включить звук':'Выключить звук');};
  polz.addEventListener('input',()=>{taskaem=true;ris(+polz.value);});
  polz.addEventListener('change',()=>{taskaem=false;v.currentTime=+polz.value;budi();});
  // во весь экран разворачиваем весь плеер, чтобы остались наши кнопки; где браузер не умеет, растягиваем на окно
  const znak=()=>{const da=document.fullscreenElement===k||k.classList.contains('rb-ves');ves.setAttribute('aria-pressed',String(da));ves.setAttribute('aria-label',da?'Свернуть':'Во весь экран');};
  const svernut=()=>{if(document.fullscreenElement===k)document.exitFullscreen();if(k.classList.contains('rb-ves')){k.classList.remove('rb-ves');document.documentElement.style.overflow='';}znak();};
  ves.onclick=()=>{if(document.fullscreenElement===k||k.classList.contains('rb-ves'))return svernut();
    const zapas=()=>{k.classList.add('rb-ves');document.documentElement.style.overflow='hidden';znak();};
    if(k.requestFullscreen)k.requestFullscreen().catch(zapas);else zapas();};
  document.addEventListener('fullscreenchange',znak);
  k.addEventListener('keydown',e=>{if(e.key==='Escape')svernut();budi();});
  k.addEventListener('pointermove',budi);
  new IntersectionObserver(e=>{if(!e[0].isIntersecting)v.pause();}).observe(k);
  document.addEventListener('visibilitychange',()=>{if(document.hidden)v.pause();});
});
// лента карточек на телефоне: точки показывают, сколько карточек и какая сейчас на экране
document.querySelectorAll('.rb-tri').forEach(l=>{
  const t=document.createElement('div');t.className='rb-tochki';t.setAttribute('aria-hidden','true');
  const li=[...l.children],m=li.map(()=>t.appendChild(document.createElement('i')));l.after(t);
  const tut=()=>{const d=l.scrollWidth-l.clientWidth,n=d>0?Math.round(l.scrollLeft/d*(li.length-1)):0;m.forEach((e,i)=>e.classList.toggle('rb-tut',i===n));};
  l.addEventListener('scroll',tut,{passive:true});addEventListener('resize',tut);tut();
});
})();
