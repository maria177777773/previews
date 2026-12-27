// The panorama is a sibling of the iframe. Page scrolling stays native.
function createTour({select,stop,warm}){
  const block=window.frameElement?.closest('.pfm');
  if(!block)return {status(){}};
  const doc=block.ownerDocument,host=doc.createElement('div');
  host.dataset.tour='';block.append(host);
  const dom=host.attachShadow({mode:'open'}),$=s=>dom.querySelector(s);
  const url=path=>new URL(path,document.baseURI).href;
  const arrow='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12h16M13 5l7 7-7 7"/></svg>';
  dom.innerHTML=`
    <link rel="stylesheet" href="${url('tour.css')}">
    <section aria-labelledby="towns">
      <h2 id="towns">Как звучат <em>города</em></h2>
      <div class="view">
        <div class="photos"></div>
        <div class="place" aria-live="polite"><p></p><h3></h3></div>
        <div class="arrows"><button aria-label="Предыдущий город">${arrow}</button><button aria-label="Следующий город">${arrow}</button></div>
        <button class="listen"><i aria-hidden="true"></i><span></span></button>
      </div>
    </section>`;
  const places=[['tokyo','Токио'],['rio','Рио-де-Жанейро'],['paris','Париж']].map(([file,city])=>{
    const img=doc.createElement('img');img.alt='Панорама города '+city;img.loading='lazy';
    img.width=1760;img.height=1080;img.src=url('img/'+file+'.webp');$('.photos').append(img);
    const id=world.findIndex(s=>s[2]===city);
    return {img,id,time:new Intl.DateTimeFormat('ru-RU',{timeZone:world[id][8],hour:'2-digit',minute:'2-digit'})};
  });
  let place=0,playing=-1,state='',name;
  const current=()=>places[place].id;
  function update(){
    const i=current(),s=world[i],on=playing===i&&state!=="error";
    for(const p of places)p.img.classList.toggle('on',p.id===i);
    $('.place p').textContent=s[5]+' · '+places[place].time.format(new Date());
    $('h3').textContent=s[2];$('h3').classList.toggle('long',s[2].length>8);
    const button=$('.listen');
    button.setAttribute('aria-pressed',on);
    button.classList.toggle('pending',on&&state==='pending');
    $('button.listen span').textContent=on?'Пауза':state==='error'&&i===playing?'Повторить':'Слушать '+s[0];
    button.title=on?name:s[0];
  }
  function travel(direction){
    const listen=playing===current()&&state!=='error';
    place=(place+direction+places.length)%places.length;
    update();if(listen)select(current(),true);else warm(current());
  }
  $('.arrows button:first-child').onclick=()=>travel(-1);
  $('.arrows button:last-child').onclick=()=>travel(1);
  $('.listen').onclick=()=>playing===current()&&state!=='error'?stop():select(current(),true);
  $('.listen').onpointerenter=()=>warm(current());
  update();setInterval(()=>{if(!doc.hidden)update()},60000);
  return {status(i,mode,title){
    playing=mode==='idle'?-1:i;state=mode;name=title;update();
  }};
}
