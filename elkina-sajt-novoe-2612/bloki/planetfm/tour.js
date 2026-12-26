// Mount below the single-screen iframe so the browser owns the whole page scroll.
function createTour({select,stop}){
  const parentBlock=window.frameElement?.closest('.pfm');
  const doc=parentBlock?.ownerDocument||document;
  if(!parentBlock)document.documentElement.dataset.standalone='';
  const host=doc.createElement('div');host.dataset.tour='';
  const dom=host.attachShadow({mode:'open'});
  const url=path=>new URL(path,document.baseURI).href;
  const $=s=>dom.querySelector(s);
  const arrow='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12h16M13 5l7 7-7 7"/></svg>';
  const heart='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20.5S3.5 15.6 3.5 9.4A4.7 4.7 0 0 1 12 6.7a4.7 4.7 0 0 1 8.5 2.7c0 6.2-8.5 11.1-8.5 11.1Z"/></svg>';
  dom.innerHTML=`
  <link rel="stylesheet" href="${url('tour.css')}">
  <section class="view" aria-label="Панорамы городов">
    <div class="photos"></div>
    <div class="destination">
      <div class="place" aria-live="polite"><p class="local"></p><h2></h2></div>
      <div class="arrows"><button aria-label="Предыдущий город">${arrow}</button><button aria-label="Следующий город">${arrow}</button></div>
    </div>
    <div class="listen">
      <p>Собрала панорамы городов и&nbsp;подобрала к&nbsp;каждой местные радиостанции.</p>
      <button class="action city-play"></button>
    </div>
  </section>
  <section class="daily" aria-labelledby="daily-title">
    <div class="words">
      <h2 id="daily-title">Где сейчас <em>утро?</em></h2>
      <p>Сделала поиск по&nbsp;городам, языкам и&nbsp;времени суток. Можно поймать утренний эфир даже ночью.</p>
      <p>Любимые станции можно сохранить.</p>
    </div>
    <div class="radio">
      <label><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10" cy="10" r="7"/><path d="m15 15 6 6"/></svg>
      <input type="search" placeholder="Город, страна или язык" aria-label="Город, страна, станция или язык"></label>
      <div class="filters"><button aria-pressed="true">Сейчас утро</button><button aria-pressed="false">Избранное</button></div>
      <div class="results"></div>
      <div class="feedback" role="status"></div>
    </div>
    <a class="action" href="https://planet-fm.online/" target="_blank" rel="noopener noreferrer">Путешествовать<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 19 19 5M5 5h14v14"/></svg></a>
  </section>`;
  const places=[['tokyo','Токио'],['rio','Рио-де-Жанейро'],['paris','Париж']].map(([file,city])=>{
    const img=doc.createElement('img');img.alt='Панорама города '+city;img.loading='lazy';
    img.width=1760;img.height=1080;img.src=url('img/'+file+'.webp');$('.photos').append(img);
    return {img,id:world.findIndex(s=>s[2]===city)};
  });
  const times=new Map();
  function time(i){
    const zone=world[i][8];
    if(!times.has(zone))times.set(zone,new Intl.DateTimeFormat('ru-RU',{timeZone:zone,hour:'2-digit',minute:'2-digit'}));
    return times.get(zone).format(new Date());
  }
  let place=0,playing=-1,state='',mode='morning',mounted=false;
  const current=()=>places[place].id;
  function updatePlace(){
    const i=current(),s=world[i];
    for(const p of places)p.img.classList.toggle('on',p.id===i);
    $('.local').textContent=s[5]+' · '+time(i);
    $('.place h2').textContent=s[2];$('.place').classList.toggle('long',s[2].length>8);
    const button=$('.city-play');
    button.setAttribute('aria-pressed',playing===i);
    button.textContent=playing===i?(state==='Подключение'?state:'Пауза'):'Слушать '+s[0];
  }
  function travel(direction){
    const listen=playing===current();
    place=(place+direction+places.length)%places.length;
    updatePlace();if(listen)select(current(),true);
  }
  $('.arrows button:first-child').onclick=()=>travel(-1);
  $('.arrows button:last-child').onclick=()=>travel(1);
  const toggle=i=>playing===i?stop():select(i,true);
  $('.city-play').onclick=()=>toggle(current());
  const key='planetfm.portfolio.favorites';
  let favorites=new Set();
  try{favorites=new Set(JSON.parse(localStorage.getItem(key)||'[]'))}catch{}
  const normalize=s=>s.toLowerCase().replace(/ё/g,'е').trim();
  const names=new Intl.DisplayNames('ru',{type:'language'});
  const languages={JP:'ja',RU:'ru',DE:'de',BR:'pt',EG:'ar',NZ:'en',TH:'th'};
  const index=world.map(([name,,city,,,country,cc,,,langs])=>{
    const codes=langs.length?langs:languages[cc]?[languages[cc]]:[];
    return normalize([name,city,country,...codes.map(code=>names.of(code))].join(' '));
  });
  const input=$('input'),results=$('.results');
  function refresh(){
    const q=normalize(input.value);
    const ids=world.map((_,i)=>i).filter(i=>{
      if(mode==='favorites')return favorites.has(world[i][1]);
      if(mode==='morning'){const h=parseInt(time(i),10);return h>5&&h<9}
      return index[i].includes(q);
    });
    const rows=ids.map(i=>{
      const [name,stream,city,,,,cc]=world[i];
      const row=doc.createElement('div');row.className='row';row.dataset.i=i;
      row.innerHTML=`<button class="station"><img alt="" width="40" height="30"><span><strong></strong><span class="meta"></span></span></button><button class="fav">${heart}</button>`;
      const b=row.firstElementChild,f=row.lastElementChild;
      const flag=row.querySelector('img');flag.loading='lazy';flag.src=url('../globus/img/flagi/'+cc.toLowerCase()+'.svg');
      row.querySelector('strong').textContent=name;
      row.querySelector('.meta').textContent=city+' · '+time(i);
      b.onclick=()=>toggle(i);
      const label=()=>{
        f.setAttribute('aria-pressed',favorites.has(stream));
        f.setAttribute('aria-label',(favorites.has(stream)?'Убрать из избранного ':'В избранное ')+name);
      };
      label();f.onclick=()=>{
        if(favorites.has(stream))favorites.delete(stream);else favorites.add(stream);
        try{localStorage.setItem(key,JSON.stringify([...favorites]))}catch{}
        if(mode==='favorites')refresh();else label();
      };
      return row;
    });
    results.replaceChildren(...rows);
    if(!rows.length)results.textContent=mode==='favorites'?'Здесь появятся любимые станции.':'Станций не найдено.';
    results.scrollTop=0;highlight();
  }
  function highlight(){
    for(const row of results.children){
      const i=+row.dataset.i,b=row.firstElementChild;
      b.setAttribute('aria-pressed',i===playing);
      b.setAttribute('aria-label',(i===playing?'Пауза, ':'Слушать ')+world[i][0]+', '+world[i][2]);
    }
  }
  function filter(next){
    mode=mode===next?'all':next;
    if(mode!=='all')input.value='';
    $('.filters button:first-child').setAttribute('aria-pressed',mode==='morning');
    $('.filters button:last-child').setAttribute('aria-pressed',mode==='favorites');
    refresh();
  }
  input.oninput=()=>filter('all');
  $('.filters button:first-child').onclick=()=>filter('morning');
  $('.filters button:last-child').onclick=()=>filter('favorites');
  function show(on){
    host.hidden=!on;
    if(!on||mounted)return;
    mounted=true;(parentBlock||document.body).append(host);
    updatePlace();refresh();
    setInterval(()=>{
      if(host.hidden||doc.hidden)return;
      updatePlace();
      if(mode==='morning'&&new Date().getMinutes()%15===0)refresh();
      else for(const row of results.children){
        const i=+row.dataset.i;row.querySelector('.meta').textContent=world[i][2]+' · '+time(i);
      }
    },60000);
  }
  function status(i,active,message){
    playing=active?i:-1;state=message;
    updatePlace();highlight();
    $('.feedback').textContent=active?message+' · '+world[i][0]:message==='Эфир недоступен'?message:'';
  }
  return {show,status};
}
