// «Города»: видео на весь экран и местное радио. Стоит под блоком Planet FM, прокрутка страницы родная.
function createTour(api){
  const block=window.frameElement?.closest('.pfm');
  if(!block)return {status(){}};
  const host=block.ownerDocument.createElement('div');host.dataset.tour='';block.append(host);
  return buildTour(host,document.baseURI,api);
}
function buildTour(host,base,{select,stop,warm,text=1}){
  const doc=host.ownerDocument,win=doc.defaultView,CDN='https://cdn.kp-catalyst.ru/previews/elkina-sajt-2712/goroda/';
  const dom=host.attachShadow({mode:'open'}),$=s=>dom.querySelector(s);
  const TOWNS=[
    ['tokyo','Токио','Токио','в\u00a0Токио','Ночь, огни и\u00a0красная башня.'],
    ['rio','Рио-де-Жанейро','Рио','в\u00a0Рио','Солнце над заливом, город у\u00a0ног.'],
    ['paris','Париж','Париж','в\u00a0Париже','Крыши, розовое небо и\u00a0башня вдалеке.'],
    ['newyork','Нью-Йорк','Нью-Йорк','в\u00a0Нью-Йорке','Огни Манхэттена и\u00a0машины на\u00a0мосту.'],
    ['istanbul','Стамбул','Стамбул','в\u00a0Стамбуле','Босфор и\u00a0красные крыши на\u00a0солнце.']];
  const TEXTS={
    1:t=>['Что сейчас играет',t[3],'Местная волна, прямой эфир.'],
    2:t=>['Закрой глаза,','и\u00a0ты '+t[3],'Дальше всё сделает радио.'],
    3:t=>[t[2],'на\u00a0одну песню','Без чемодана, виз и\u00a0пересадок.'],
    4:t=>['У\u00a0каждого города','свой голос',t[4]]};
  dom.innerHTML=`
    <link rel="stylesheet" href="${new URL('tour.css',base).href}">
    <section aria-labelledby="towns">
      <div class="films" aria-hidden="true"></div>
      <div class="copy"><h2 id="towns"><span></span> <em></em></h2><p></p></div>
      <div class="foot">
        <button class="listen" type="button"><svg viewBox="0 0 24 24" aria-hidden="true"><path class="start" d="M5 4a1.6 1.6 0 0 1 2.4-1.4l14 8a1.6 1.6 0 0 1 0 2.8l-14 8A1.6 1.6 0 0 1 5 20Z"/><path class="pause" d="M5 3h5v18H5zM14 3h5v18h-5z"/></svg><i aria-hidden="true"></i><span></span></button>
        <div class="towns" role="group" aria-label="Города"></div>
      </div>
    </section>`;
  const section=$('section'),calm=win.matchMedia('(prefers-reduced-motion: reduce)'),tall=win.matchMedia('(max-width:900px) and (orientation:portrait)');
  const places=TOWNS.map((t,n)=>{
    const id=world.findIndex(s=>s[2]===t[1]),film=doc.createElement('video'),tab=doc.createElement('button');
    Object.assign(film,{muted:true,loop:true,playsInline:true,preload:'none'});film.setAttribute('playsinline','');
    $('.films').append(film);tab.type='button';tab.append(t[2],doc.createElement('small'));$('.towns').append(tab);
    tab.onclick=()=>go(n);
    return {t,id,film,tab,time:new Intl.DateTimeFormat('ru-RU',{timeZone:world[id][8],hour:'2-digit',minute:'2-digit'})};
  });
  let place=0,playing=-1,state='idle',near=false,seen=false;
  const src=p=>CDN+p.t[0]+(tall.matches?'-m':'-w');
  // Обложки грузятся на подходе к блоку, ролик только у открытого города
  function films(){
    for(const [n,p] of places.entries()){
      p.film.classList.toggle('on',n===place);
      if(near&&p.film.dataset.src!==src(p)){p.film.dataset.src=src(p);p.film.poster=src(p)+'.webp';p.film.removeAttribute('src');p.film.load()}
      if(seen&&n===place&&!calm.matches&&!doc.hidden){if(!p.film.src)p.film.src=src(p)+'.mp4';p.film.play().catch(()=>{})}
      else p.film.pause();
    }
  }
  function update(){
    const p=places[place],s=world[p.id],on=playing===p.id&&state!=='error'&&state!=='idle',[a,b,c]=TEXTS[text](p.t);
    $('h2 span').textContent=a;$('h2 em').textContent=b;$('.copy p').textContent=c;
    for(const q of places){q.tab.setAttribute('aria-pressed',q===p);q.tab.lastChild.textContent=q.time.format(new Date())}
    const button=$('.listen');button.setAttribute('aria-pressed',on);button.classList.toggle('pending',on&&state==='pending');
    $('.listen span').textContent=on?'Пауза':state==='error'&&playing===p.id?'Повторить':'Слушать '+s[0];
  }
  function go(n){
    const listen=playing>=0&&(state==='live'||state==='pending');
    place=n;update();films();if(listen)select(places[n].id,true);else warm(places[n].id);
  }
  $('.listen').onclick=()=>$('.listen').getAttribute('aria-pressed')==='true'?stop():select(places[place].id,true);
  $('.listen').onpointerenter=()=>warm(places[place].id);
  new win.IntersectionObserver(([e])=>{if(e.isIntersecting&&!near){near=true;films()}},{rootMargin:'900px'}).observe(section);
  new win.IntersectionObserver(([e])=>{seen=e.isIntersecting;films()},{threshold:.05}).observe(section);
  doc.addEventListener('visibilitychange',films);tall.addEventListener('change',films);calm.addEventListener('change',films);
  update();setInterval(()=>{if(!doc.hidden)update()},30000);
  return {
    status(i,mode){playing=mode==='idle'?-1:i;state=mode;update()},
    text(n){text=n;update()}
  };
}
