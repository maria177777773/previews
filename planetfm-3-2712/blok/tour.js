// «Города»: живой коллаж и местное радио. Стоит под блоком Planet FM, прокрутка страницы родная.
function createTour(api){
  const block=window.frameElement?.closest('.pfm');
  if(!block)return {status(){}};
  const host=block.ownerDocument.createElement('div');host.dataset.tour='';block.append(host);
  return buildTour(host,document.baseURI,api);
}
function buildTour(host,base,{select,stop,warm}){
  const doc=host.ownerDocument,win=doc.defaultView,CDN='https://cdn.kp-catalyst.ru/previews/elkina-sajt-2712/goroda-3/';
  const dom=host.attachShadow({mode:'open'}),$=s=>dom.querySelector(s);
  // файл, город в world.js, короткое имя, заголовок в две строки, флаг, где время
  const TOWNS=[
    ['tokyo','Токио','Токио','У\u00a0Токио','свой голос','jp','в\u00a0Токио'],
    ['paris','Париж','Париж','Париж','на\u00a0одну песню','fr','в\u00a0Париже'],
    ['la','Лос-Анджелес','Лос-Анджелес','Лос-Анджелес','на\u00a0волне West\u00a0Coast','us','в\u00a0Лос-Анджелесе'],
    ['newyork','Нью-Йорк','Нью-Йорк','Нью-Йорк','не\u00a0выключает радио','us','в\u00a0Нью-Йорке'],
    ['spb','Санкт-Петербург','Петербург','Чем сегодня','дышит Петербург','ru','в\u00a0Петербурге'],
    ['rio','Рио-де-Жанейро','Рио','Рио','на\u00a0одну песню','br','в\u00a0Рио'],
    ['istanbul','Стамбул','Стамбул','Что сейчас играет','в\u00a0Стамбуле','tr','в\u00a0Стамбуле']];
  const CREDIT={paris:'Видео: <a href="https://commons.wikimedia.org/wiki/File:Eiffel_Tower_on_the_New_Year_Eve_at_midnight.webm" target="_blank" rel="noopener">Yann Forget</a>, <a href="https://www.flickr.com/photos/la_bretagne_a_paris/" target="_blank" rel="noopener">Yann Caradec</a>, CC BY-SA'};
  dom.innerHTML=`
    <link rel="stylesheet" href="${new URL('tour.css',base).href}">
    <section aria-labelledby="towns">
      <div class="collage" aria-hidden="true">
        <div class="shot main"></div>
        <div class="shot detail"></div>
        <canvas class="flag" width="400" height="336"></canvas>
        <div class="clock"><b></b><span></span></div>
      </div>
      <h2 id="towns"><span></span> <em></em></h2>
      <div class="air">
        <p class="live" role="status"><i></i><span></span></p>
        <p class="name"></p>
        <div class="bars" aria-hidden="true"></div>
        <div class="pair">
          <button class="listen" type="button"><svg viewBox="0 0 24 24" aria-hidden="true"><path class="start" d="M5 4a1.6 1.6 0 0 1 2.4-1.4l14 8a1.6 1.6 0 0 1 0 2.8l-14 8A1.6 1.6 0 0 1 5 20Z"/><path class="pause" d="M5 3h5v18H5zM14 3h5v18h-5z"/></svg><span></span></button>
          <button class="next" type="button">Следующий город</button>
        </div>
      </div>
      <p class="credit"></p>
      <div class="towns" role="group" aria-label="Города"></div>
    </section>`;
  const section=$('section'),calm=win.matchMedia('(prefers-reduced-motion: reduce)');
  const film=(name,box)=>{
    const v=doc.createElement('video');Object.assign(v,{muted:true,loop:true,playsInline:true,preload:'none'});
    v.setAttribute('playsinline','');v.dataset.name=name;$(box).append(v);return v;
  };
  const places=TOWNS.map((t,n)=>{
    const id=world.findIndex(s=>s[2]===t[1]),tab=doc.createElement('button');
    tab.type='button';tab.append(t[2],doc.createElement('small'));$('.towns').append(tab);tab.onclick=()=>go(n);
    const flag=new Image();flag.src=new URL('img/flagi/'+t[5]+'.svg',base).href;flag.onload=()=>wave(0);
    return {t,id,tab,flag,films:[film(t[0]+'-1','.main'),film(t[0]+'-2','.detail')],
      time:new Intl.DateTimeFormat('ru-RU',{timeZone:world[id][8],hour:'2-digit',minute:'2-digit'})};
  });
  $('.bars').innerHTML=Array.from({length:44},(_,i)=>{
    const h=22+Math.round(70*Math.abs(Math.sin(i*1.93)*Math.cos(i*.61+.5)));
    return `<i style="--h:${h}%;--p:${(.34+(i*17%13)*.034).toFixed(2)}s;--l:${(-i*.071).toFixed(2)}s"></i>`;
  }).join('');
  let place=0,playing=-1,state='idle',title='',near=false,seen=false;
  // Обложки грузятся на подходе к блоку, ролики только у открытого города
  function films(){
    for(const [n,p] of places.entries())for(const v of p.films){
      const src=CDN+v.dataset.name;v.classList.toggle('on',n===place);
      if(near&&!v.poster)v.poster=src+'.webp';
      if(seen&&n===place&&!calm.matches&&!doc.hidden){
        if(!v.src)v.src=src+'.mp4';
        v.play().catch(()=>{});
      }else v.pause();
    }
    fly();
  }
  // Флаг на ветру: полосы по 4 пикселя, волна растёт от древка
  const canvas=$('.flag'),ctx=canvas.getContext('2d');let raf=0,then=0;
  function wave(t){
    const img=places[place].flag;ctx.clearRect(0,0,400,336);
    if(!img.complete||!img.naturalWidth)return;
    const k=t/1000,W=376,H=270,sx=img.naturalWidth/W;
    for(let x=0;x<W;x+=2){
      const u=x/W,a=k*3.1-u*7.4,y=33+Math.sin(a)*22*u**.8+Math.sin(a*1.7+1)*5*u;
      ctx.drawImage(img,x*sx,0,2*sx,img.naturalHeight,x+12,y,2.6,H);
      const s=Math.cos(a)*.24*u**.6;ctx.fillStyle=s>0?`rgba(255,255,255,${s})`:`rgba(4,2,40,${-s*1.5})`;
      ctx.fillRect(x+12,y,2,H);
    }
  }
  function fly(){
    win.cancelAnimationFrame(raf);raf=0;
    if(!seen||doc.hidden||calm.matches){wave(400);return}
    const step=t=>{raf=win.requestAnimationFrame(step);if(t-then>30){then=t;wave(t)}};
    raf=win.requestAnimationFrame(step);
  }
  function update(){
    const p=places[place],s=world[p.id],mine=playing===p.id,on=mine&&(state==='live'||state==='pending'),now=new Date();
    section.dataset.town=p.t[0];$('h2 span').textContent=p.t[3];$('h2 em').textContent=p.t[4];
    $('.live span').textContent=mine&&state==='error'?'Эфир недоступен':mine&&state==='pending'?'Настраиваю волну':'Сейчас в эфире';
    $('.name').textContent=mine&&title?title:s[0];
    $('.clock b').textContent=p.time.format(now);$('.clock span').textContent=p.t[6];
    $('.credit').innerHTML=CREDIT[p.t[0]]||'';
    for(const q of places){q.tab.setAttribute('aria-pressed',q===p);q.tab.lastChild.textContent=q.time.format(now)}
    const button=$('.listen');button.setAttribute('aria-pressed',on);section.dataset.sound=on?state:'idle';
    $('.listen span').textContent=on?'Пауза':mine&&state==='error'?'Повторить':'Слушать';
  }
  function go(n){
    const listen=playing>=0&&(state==='live'||state==='pending');
    place=n;update();films();if(listen)select(places[n].id,true);else warm(places[n].id);
  }
  $('.listen').onclick=()=>$('.listen').getAttribute('aria-pressed')==='true'?stop():select(places[place].id,true);
  $('.listen').onpointerenter=()=>warm(places[place].id);
  $('.next').onclick=()=>go((place+1)%places.length);
  new win.IntersectionObserver(([e])=>{if(e.isIntersecting&&!near){near=true;films()}},{rootMargin:'900px'}).observe(section);
  new win.IntersectionObserver(([e])=>{seen=e.isIntersecting;films()},{threshold:.05}).observe(section);
  doc.addEventListener('visibilitychange',films);calm.addEventListener('change',films);
  update();setInterval(()=>{if(!doc.hidden)update()},30000);
  return {status(i,mode,name){playing=mode==='idle'?-1:i;state=mode;title=name;update()}};
}
