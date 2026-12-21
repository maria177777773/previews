(() => {
  'use strict';
  const root = document.getElementById('demo');
  if (!root || root.querySelector('.bk-workspace')) return;
  const $ = sel => root.querySelector(sel);
  const $$ = sel => [...root.querySelectorAll(sel)];
  const themes = ['Иллюстрация', 'Тиснение', 'Коллаж', 'Своё фото','Ривьера','Вишни','Дикие лилии','Кинокадр','Полет','Архитектура','Италия','Пекарня','Высокая кухня','Точка роста','Стратегия','Новая идея','Порядок','В фокусе','Масштаб','Волна','Первый шаг','Вершина','Воспоминания','Характер','Семейный стол','Лето','Буквы','Голос','Вечер','Прорыв','Композиция','Зерно','Рим','Переход','Крыши Парижа','Петербург','Амальфи','Токио','Рим в деталях','Прыжок','Пёс из книжного','Своя обложка','Монография','Библиотека','Плакат','Поля','Контраст','Афиша','Зелёный лён','Бордо','Тёмно-синий'];
  themes.push(...'Будущее|Прибой|Корона|Луна|На берегу|Закат|Наследница|Поле|Взгляд|Тропики|Букет|Маяк|Арка|Взгляд в сторону|Цветение|Лесной дом|Манго|Авиаторы|Бабочка|Озеро|Лабиринт|Слышать|Лестница|Ход конём|Диалог|Баланс|Айсберг|Подача|Мышление|Связь|Терьер|Детство|Окно|Поезд|Портрет|Парус|Чемодан|Сказка|Такса|Письма|Апельсины|Круассан|Паста|Черешня|Торт|Груши|Кофе|Рынок|Омар|Равиоли|Ступени|Шахматы|Скульптура|На мосту|На море|Путешествие|Семейный архив|Под парусом|Рассвет|Аврора|Кобальт|Малина|Сумерки|Хвойный|Лимон'.split('|'));
  const span=(i,n)=>Array.from({length:n},(_,k)=>i+k);
  const shelves={10:[71,75,73,79,72,78,80,74,76,77,13,16,26,29,1],1:[14,17,15,18,19,20,21,23,27,30,31,9,38,28,48],9:span(51,20),3:[40,...span(81,10),22,25,7,4],6:[32,33,34,36,37,38,39,...span(101,8)],2:[...span(91,10),10,11,12,24,5],7:[...span(109,7),...span(41,7),3]};
  const categories=[10,1,9,3,6,2,7],labels=['Экспертные','Бизнес','Фантазийные','Истории','Чёрно-белые','Еда','Свой дизайн'];
  const families=['Onest','Cormorant','Cormorant','Oswald','Brygada','Russo','Alegreya','Prata'];
  const custom=i=>i>=109||i>=41&&i<=47;
  const settings={},preset=i=>({mode:i>=109?1+i%2:0,angle:(i*45)%360,second:['#ffbd33','#ff516a','#03c6ff','#5537d5','#ae81ff','#5acd88','#f96342'][i-109]||'#e04d38',pos:0,zoom:100});
  const style=i=>settings[i]||(settings[i]=preset(i));
  const paths = {
    right:'M5 12h14m-6-6 6 6-6 6',
    left:'M19 12H5m6-6-6 6 6 6',
    open:'M12 6C8 3 4 4 2 5v14c3-1 6-2 10 1 4-3 7-2 10-1V5c-2-1-6-2-10 1v14',
    spin:'M6 8H2V4m0 4c3-5 18-5 20 3 2 7-12 10-18 5m5-5 3 3-3 3m3-3H2',
    upload:'M4 16v4h16v-4M12 4v11m-5-6 5-5 5 5',
    cross:'M5 5l14 14m0-14L5 19',
    out:'M5 19 19 5M6 5h13v13'
  };
  const icon = key => '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+paths[key]+'"/></svg>';
  root.innerHTML = `
    <div class="demoHeader shell"><h2>Конструктор обложек</h2><p>Введите имя и название, затем выберите обложку. Потяните книгу в сторону, чтобы повернуть её.</p></div>
    <div class="bk-workspace">
      <div class="bk-editor">
        
        <div class="bk-inputs">
          <label>Имя автора<input id="bk-author" autocomplete="off" maxlength="50" value="" placeholder="Имя и фамилия"></label>
          <label>Название книги<input id="bk-title" autocomplete="off" maxlength="48" value="" placeholder="Дело жизни"></label>
        </div>
        <div class="bk-themes">
          <div class="bk-line">Обложка<span id="bk-theme"></span></div>
          <div class="quickHead"><button id="allCovers">Все обложки ↗</button><button id="mono">Чёрно-белые</button></div><div class="mini"></div>
          <div id="gallery" aria-label="Обложки"><div class="galHead"><h3>Обложки</h3><button id="dismiss" aria-label="Закрыть">×</button></div>
          <div id="genres" role="group" aria-label="Коллекции обложек">
${categories.map((n,k)=>`<button data-genre="${n}">${labels[k]} <sup>${shelves[n].length}</sup></button>`).join('')}</div>
<div class="rackNav"><button id="sPrev" aria-label="Назад по полке">←</button><span id="sCount"></span><button id="sNext" aria-label="Вперёд по полке">→</button></div>
<div class="bk-row" role="group" aria-label="Обложка">
            ${themes.map((name,i)=>`<button type="button" class="bk-thumb" data-index="${i}" aria-label="${name}" title="${name}"><canvas width="222" height="306"></canvas></button>`).join('')}
          </div></div>
        </div>
        <div class="surprise"><button id="randomize" type="button">Случайная обложка</button><button type="button" id="undoCover" disabled>↶ &nbsp; Назад</button></div><div class="bk-tools">
          <label>Шрифт <select id="fontPick">${['Onest','Cormorant','Курсив','Oswald','Brygada','Russo One','Alegreya','Prata'].map((x,i)=>`<option value="${i}">${x}</option>`).join('')}</select></label>
          <button type="button" id="bk-upload">${icon('upload')} Своё фото</button>
          <button type="button" id="bk-remove" hidden aria-label="Убрать своё фото" title="Убрать своё фото">${icon('cross')}</button>
          <input type="file" id="bk-file" accept="image/jpeg,image/png,image/webp,.jpeg,.jpg,.png,.webp" hidden>
        </div>
        <div class="palette">
          <label>Текст <input id="fgTone" type="color"></label>
          <label>Размер <input id="scaleTitle" type="range" min="65" max="120" value="100"></label>
          <label>По высоте <input id="moveTitle" type="range" min="-200" max="200" value="0"></label>
          <button id="resetTone">Сбросить</button></div>
          <div id="paintPanel" hidden><label>Заливка<select id="fillMode"><option>Один цвет</option><option>Градиент</option><option>Сияние</option></select></label>
          <label>Фон<input id="bgTone" type="color"></label><label>Второй цвет<input id="second" type="color"></label><label>Угол<input id="angle" type="range" min="0" max="360"></label></div><small id="toneInfo" role="status"></small>
        <small class="photoNote">JPG, PNG, WebP · до 20 МБ</small><div id="bk-alert" role="status" hidden></div>
      </div>
      <div class="bk-view">
        <div class="bk-stage" tabindex="0" role="button" aria-label="Открыть книгу. Поворачивайте мышью или используйте стрелки на клавиатуре.">
          <div class="bk-scene" aria-hidden="true">
            <div class="bk-book">
              <div class="bk-shadow"></div>
              <div class="bk-block bk-block-left"></div>
              <div class="bk-block bk-block-right"></div>
              <div class="bk-spine"></div>
              <div class="bk-pivot">
                <div class="bk-board">
                  <canvas class="bk-face"></canvas>
                  <canvas class="bk-inside"></canvas>
                  <div class="bk-lip"></div>
                  <div class="bk-side"></div>
                  <div class="bk-shine"></div>
                </div>
              </div>
              <div class="bk-sheet"></div>
            </div>
          </div>
        </div>
        <div class="bk-controls" hidden>
          <button type="button" id="bk-spin" title="Повернуть книгу" aria-label="Повернуть книгу">${icon('spin')}</button>
          <button type="button" id="bk-prev" title="Предыдущий разворот" aria-label="Предыдущий разворот">${icon('left')}</button>
          <button type="button" id="bk-next">${icon('open')} <span>Открыть книгу</span></button>
          <button type="button" id="bk-forward" title="Следующий разворот" aria-label="Следующий разворот">${icon('right')}</button>
          <button type="button" id="bk-close" title="К обложке" aria-label="К обложке">${icon('cross')}</button>
        </div>
        <div id="credit"></div><span class="bk-hint" aria-live="polite"></span><button type="button" id="getCover">Скачать обложку ↓</button>
      </div>
      <a class="bk-cta" href="#start" hidden>Обсудить книгу бесплатно ${icon('out')}</a>
    </div>
    <div class="sampleRack shell">
    <h3>О чём могла бы быть ваша книга?</h3>
    <div class="sampleSet"></div>
    </div>`;
  $('.bk-workspace').append($('#gallery'));
  const desk=document.createElement('div');desk.className='desk';
  $('.bk-workspace').prepend(desk);desk.append($('.bk-view'),$('.bk-cta'));
  $('#gallery').prepend($('.bk-editor'));
  $('.bk-inputs').prepend(Object.assign(document.createElement('strong'),{textContent:'Введите имя и название книги'}));
  $('.bk-view').append($('#bk-spin'));$('#bk-spin').textContent='Повернуть';
  $('.bk-view').append($('#bk-next'));
  const indexLabel=document.createElement('span');indexLabel.className='editionNo';
  $('.bk-view').prepend(indexLabel);
  const bar=document.createElement('div');bar.className='viewerbar';
  $('.bk-view').append(bar);bar.append($('#bk-spin'),$('#bk-next'),$('#getCover'));
  const W=400,H=552,D=42,N=28,last=4;
  const sans=getComputedStyle(root).getPropertyValue('--sans').trim() || 'Arial, sans-serif';
  const serif='Cormorant, Georgia, "Times New Roman", serif';
  const inks=['#fff2cc','#f6d490','#142047','#fff8e4'];
  const bases=['#174b8b','#600b15','#eee5d1','#30241b'];
  const images={};
  const faces=[1,1,0,2,1,0,2,0,0,1,0,2,1,0,1,0,0,0,0,1];
  inks.push('#fff7cf','#5b061d','#f7da94','#fcf755','#102ca7','#fff2c7','#ffedb9','#472014','#f4e3bf','#102042','#fff8e6','#251933','#222a51','#f1f0cc','#111','#fff');
  bases.push('#0924a7','#fa3383','#132a1a','#232324','#ffe202','#92340e','#b52317','#afd8ea','#15151b','#fbfbf8','#111','#ff6f1b','#fcf7e9','#181d62','#c6f63e','#22325e');
  faces.push(0,1,1,0,2,1,0,1,1,0,0,0);
  inks.push('#112960','#ffecd6','#45241e','#172334','#8b0a1f','#172b0e','#fbead0','#171615','#f2ca89','#181b21','#171415','#743431');
  bases.push('#6bbade','#103634','#edbdad','#ffd843','#f3acb0','#e6b337','#172cc9','#efece3','#142231','#ed6336','#f4e3bf','#eee3d8');
  inks.push(...Array(6).fill('#121212'),'#fffdf0','#fff','#192b37','#ffedc5','#132349','#fef1d2','#151417','#231922','#fff','#c8fc52');
  bases.push(...Array(6).fill('#eeeeea'),'#1e1e1e','#101010','#f3eddf','#802332','#f1e7ce','#153c32','#f3ab33','#fcebdc','#192d8b','#1d1b20');
  faces.push(1,0,2,1,1,0,0,1,1,1,0,1,0,2,0,0);
  inks.push('#ffdc94','#ffdc94','#ffdc94');bases.push('#10332e','#650d1b','#0c1a34');faces.push(1,1,1);
  const colors='441369 ffffd9 ffea53 fff5cb 701441 fff5bb 8d1022 44300f fff196 263c25 fff6cf 1c3548 ffea60 171203 155041 fdebc3 fff06b fff8c9 39271f fff9e7 ffffff 232126 a41019 fff5da 28165e 171717 d4ffff daff35 ffffff fff8d8 512e1a 22334a 59152b fffade f7dfad ffffff 3a1c12 ffe3ae 173763 fff1c0 72172b f4dcba 7c2719 092659 663349 f4e7c2 ffeaba 603113 fff2b6 ffffea 151515 ffffff 151515 ffffff 111111 ffffff ffffff ffffff 2b1928 ffffff ffffff ffffff ffffff ffffff 202310'.split(' ');
  const faceList=[3,5,5,3,6,7,3,4,5,6,2,7,4,3,6,3,5,7,4,2,5,0,3,7,5,3,0,5,3,4,6,4,7,2,6,7,4,1,5,6,4,2,7,5,6,4,1,3,7,6,3,4,0,5,4,1,7,3,4,5,3,2,7,6,5];
  for(let i=51;i<themes.length;i++){inks[i]='#'+colors[i-51];bases[i]=['#ffd6ba','#251061','#101988','#ce1351','#291437','#082819','#ffff71'][i-109]||'#1b2532';faces[i]=faceList[i-51]}
  for(const i of [35,49,50])themes[i]='Архив';
  const originalInk=inks.slice(), originalBase=bases.slice();
  const stocks=[
   ['rome','1713693813257-c1b1f45b4b05','Fabio Romano','YITTPSPF_hM'],
   ['pool','1600022768745-8b6aef83bd9d','Jo Leonhardt','1czDWYhQHLM'],

  ];
  let shelf=10,offset=0;
  const pageSize=themes.length;
  function filter(n,focus=-1){
    shelf=n;offset=Math.floor(Math.max(0,shelves[n].indexOf(focus))/pageSize)*pageSize;
    showShelf();
  }
  function showShelf(){
    const items=shelves[shelf];
    $$('.bk-row .bk-thumb').forEach((el,i)=>{el.hidden=!items.includes(i);el.style.order=items.indexOf(i)});
    $$('#genres button').forEach(e=>e.setAttribute('aria-pressed',String(+e.dataset.genre===shelf)));
    $('#sCount').textContent=(offset+1)+'–'+(offset+items.length)+' из '+shelves[shelf].length;
    $('#sPrev').disabled=offset===0;$('#sNext').disabled=offset+pageSize>=shelves[shelf].length;
    const desc=['','Деловые издания','Книги рецептов','Истории и мемуары','Вся коллекция','Типографика, портрет и один сильный образ'];
    $('.bk-line').firstChild.textContent=desc[shelf]||'Дизайн';
  }

  $('#sNext').onclick=()=>{offset+=pageSize;showShelf();refresh()};
  $('#sPrev').onclick=()=>{offset-=pageSize;showShelf();refresh()};
  let theme=71,font=faces[71],own=null,author,title,index=0,busy=false,dirty=false;
  const stage=$('.bk-stage'), scene=$('.bk-scene'), book=$('.bk-book'), board=$('.bk-board'), pivot=$('.bk-pivot'), sheet=$('.bk-sheet'), spine=$('.bk-spine');
  const prefersReduced=matchMedia('(prefers-reduced-motion: reduce)');
  const clamp=(n,lo,hi)=>Math.min(hi,Math.max(lo,n));
  const sin=Math.sin,cos=Math.cos,pi=Math.PI;
  const make=(tag,cls,parent)=>{
    const el=document.createElement(tag); el.className=cls; parent.append(el); return el;
  };
  const canvas=()=>document.createElement('canvas');
  const fit=(c,w=W,h=H)=>{
    if(c.dataset.thumb){c.width=222;c.height=306;const ctx=c.getContext("2d",{alpha:false});ctx.scale(222/W,306/H);return ctx}
    c.width=w*2;c.height=h*2;
    const g=c.getContext('2d',{alpha:false});g.scale(2,2);
    return g;
  };
  const copy=(to,from)=>{
    to.width=from.width;to.height=from.height;
    to.getContext('2d',{alpha:false}).drawImage(from,0,0);
  };
  const box=(g,color,x=0,y=0,w=W,h=H)=>{g.fillStyle=color;g.fillRect(x,y,w,h)};
  const line=(g,color,x,y,xx,yy,l=1)=>{
    g.beginPath();g.strokeStyle=color;g.lineWidth=l;g.moveTo(x,y);g.lineTo(xx,yy);g.stroke();
  };
  const disc=(g,color,x,y,r)=>{g.beginPath();g.arc(x,y,r,0,2*pi);g.fillStyle=color;g.fill()};
  const type=(g,s,x,y,size,ink,family=sans,weight='400',align='left',max=W-58)=>{
    g.fillStyle=ink;g.textAlign=align;g.font=weight+' '+size+'px '+family;g.fillText(s,x,y,max);
  };
  const photo=(g,img,x=0,y=0,w=W,h=H,fx=.5)=>{
    if(!img) return;
    const iw=img.naturalWidth,ih=img.naturalHeight,ratio=Math.min(iw/w,ih/h);
    g.drawImage(img,(iw-w*ratio)*fx,(ih-h*ratio)*.5,w*ratio,h*ratio,x,y,w,h);
  };
  const shade=(g,cols,x=0,y=0,x2=W,y2=0)=>{
    const grad=g.createLinearGradient(x,y,x2,y2);
    for(const [p,c] of cols)grad.addColorStop(p,c);
    return grad;
  };
  function random(seed){
    return ()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296};
  }
  const grain=canvas();grain.width=grain.height=240;
  {
    const g=grain.getContext('2d'), r=random(5),data=g.createImageData(240,240);
    for(let i=0;i<data.data.length;i+=4){
      data.data[i]=data.data[i+1]=data.data[i+2]=r()>.5?235:21;data.data[i+3]=r()*22;
    }
    g.putImageData(data,0,0);
  }
  function finish(g){
    g.save();g.scale(.5,.5);box(g,g.createPattern(grain,'repeat'),0,0,W*2,H*2);g.restore();
  }
  function contours(g,ink,mid=390){
    g.save();g.translate(220,mid);g.rotate(-.43);
    for(let n=0;n<55;n++){
      const radius=7+5.7*n;
      g.beginPath();
      for(let j=0;j<=250;j++){
        const a=2*pi*j/250,amp=radius*(1+.11*sin(3*a+n*.055)+.065*cos(5*a-.2)+.04*sin(8*a+n*.028));
        const x=amp*cos(a)*1.25-1.6*n, y=amp*sin(a)*.69+1.5*n;
        j===0?g.moveTo(x,y):g.lineTo(x,y);
      }
      g.closePath();g.strokeStyle=ink;g.lineWidth=1.35+1.4*(1+sin(n*.31));g.stroke();
    }
    g.restore();
  }
  function engraving(g,gold){
    const r=random(43);
    g.save();g.beginPath();g.ellipse(203,304,137,142,0,0,2*pi);g.clip();
    for(let i=0;i<188;i++){
      const a=i/94*pi, rad=36+12*r();
      line(g,gold,213+rad*cos(a),277+rad*sin(a),213+195*cos(a),277+195*sin(a),.45);
    }
    disc(g,gold,213,277,28);
    for(let n=0;n<7;n++){
      g.beginPath();g.moveTo(50,455);
      for(let x=50;x<365;x++){
        const y=298+n*20+sin(.019*x+1.4*n)*29+cos(.071*x+n)*4+3*r();
        g.lineTo(x,y);
      }
      g.lineTo(365,455);g.closePath();g.fillStyle=bases[1];g.fill();
      g.lineWidth=1.1;g.strokeStyle=gold;g.stroke();
      for(let j=0;j<90;j++){
        const x=50+315*r(),y=301+n*20+sin(.019*x+1.4*n)*29+cos(.071*x+n)*4+6*r();
        line(g,gold,x,y,x-5*r(),y+10*r(),.65);
      }
    }
    g.restore();
    for(const s of [0,4]){g.beginPath();g.ellipse(203,304,137+s,142+s,0,0,2*pi);g.strokeStyle=gold;g.lineWidth=.85;g.stroke()}
  }
  function titleBlock(g,ink,x,y,sz,width,rows,center=false,f=font){
    const family=families[f]||sans,weight=f===2?'italic 400':f===0?'700':'400';
    const current=g.canvas.classList.contains('bk-face')||g.canvas.dataset.thumb||g.canvas.dataset.export?style(painting):{zoom:100,pos:0};
    sz=Math.round(sz*current.zoom/100);
    y+=current.pos;
    let parts;
    do{
      g.font=weight+' '+sz+'px '+family;
      parts=[''];
      for(const word of title.split(/\s+/)){
        const n=parts.length-1, str=(parts[n]+' '+word).trim();
        if(g.measureText(str).width>width && parts[n])parts.push(word);
        else parts[n]=str;
      }
      if(parts.length<=rows && parts.every(s=>g.measureText(s).width<=width))break;
      sz-=1;
    }while(sz>16);
    const step=sz*1.03;
    const half=step*(parts.length-1)*(center?.5:0);
    y=Math.min(H-20-(center?half:(parts.length-1)*step),Math.max(sz+half+4,y));
    parts.forEach((s,i)=>type(g,s,x,y+step*(i-(center?(parts.length-1)/2:0)),sz,ink,family,weight,center?'center':'left',width));
  }
  let painting=0;
  function cover(c,i){
    painting=i;
    const g=fit(c),ink=inks[i],f=theme===i?font:faces[i];
    box(g,bases[i]);
    if(i<3 && images.covers){
      const art=images.covers,w=art.naturalWidth/3;
      g.drawImage(art,[1,0,2][i]*w+3,0,w-6,art.naturalHeight,0,0,W,H);
    }
    if(custom(i)){
      const opt=style(i),a=opt.angle*Math.PI/180,dx=Math.sin(a)*240,dy=Math.cos(a)*240;
      if(opt.mode){
        const grad=opt.mode===2?g.createRadialGradient(200+dx*.6,276-dy*.7,0,200+dx*.6,276-dy*.7,465):g.createLinearGradient(200-dx,276+dy,200+dx,276-dy);
        grad.addColorStop(0,bases[i]);grad.addColorStop(1,opt.second);box(g,grad)
      }
      if([43,110].includes(i)){g.strokeStyle=ink;g.strokeRect(21,21,358,510);g.strokeRect(26,26,348,500)}
      if([42,44,46,47,111,114].includes(i)){
        type(g,author,31,53,18,ink,sans,'600');
        if(i===42||i===47)line(g,ink,31,80,370,80,2);
        titleBlock(g,ink,30,172,78,342,3,false,f);
        if(i===44||i===46)for(let j=0;j<7;j++)line(g,ink,30,436+j*11,373,436+j*11,1+j);
        if(i===47)disc(g,ink,314,454,55)
      }else{
        type(g,author,202,72,17,ink,sans,'500','center');
        titleBlock(g,ink,202,i===45?330:266,68,310,3,true,f);
        if(i===43||i===113){line(g,ink,150,428,254,428);disc(g,ink,202,451,4)}
      }
    }else if(i>=51){
      const mono=i>=101,n=mono?[22,23,24,29,31,33,34,35][i-101]:i-51;
      const art=images['print-'+'abcde'[Math.floor(n/10)]];
      if(art){
        const w=art.naturalWidth/5,h=art.naturalHeight/2;
        g.save();if(mono)g.filter='grayscale(100%)';
        g.drawImage(art,(n%5)*w+4,(Math.floor(n/5)%2)*h+4,w-8,h-8,0,0,W,H);g.restore()
      }
      const y=[183,215,119,255,140,151,108,119,107,257,453,138,302,325,128,141,445,435,400,159,168,132,147,122,126,102,117,144,122,147,131,144,126,132,113,168,138,164,119,106,154,151,140,152,138,142,158,142,144,106][n];
      const dark=parseInt(ink.slice(1,3),16)<170;
      const ay=y<265?42:514,shadow=dark?'#ffffff':'#000000';
      const tint=g.createLinearGradient(0,ay===42?0:H,0,ay===42?y+94:y-100);
      tint.addColorStop(0,shadow+(dark?'52':'73'));tint.addColorStop(1,shadow+'00');box(g,tint);
      g.save();g.shadowColor=shadow+'88';g.shadowBlur=5;
      type(g,author,202,ay,18,ink,sans,'600','center',341);
      const saved=title;
      if([3,5].includes(f))title=title.toUpperCase();
      
      const tight=y<150||y>415;
      titleBlock(g,ink,201,Math.max(133,y),tight?49:n===9?48:64,n===9?237:345,tight?2:3,true,f);
      title=saved;g.restore();
    }else if(i>=48){
      if(images.folios)g.drawImage(images.folios,(i-48)*512+3,0,506,1024,0,0,W,H);
      type(g,author,202,46,16,ink,serif,'400','center',310);
      titleBlock(g,ink,202,143,60,320,3,true,f);
    }else if(i===0){
      box(g,shade(g,[[0,'#08266477'],[.5,'#08266415'],[.75,'#04194600'],[1,'#0e133bca']],0,0,0,H));
      titleBlock(g,ink,205,127,59,334,2,true,f);
      type(g,author,204,512,19,ink,sans,'600','center',340);
    }else if(i===1){
      const gold=ink!==originalInk[i]?ink:shade(g,[[0,'#b67e39'],[.33,'#fce2a3'],[.64,'#dfad4e'],[1,'#ffeeb1']],0,0,340,135);
      titleBlock(g,gold,204,163,70,321,2,true,f);
      type(g,author,204,51,15,gold,serif,'400','center',305);
    }else if(i===2){
      type(g,author,33,420,15,ink,sans,'600','left',325);
      titleBlock(g,ink,31,471,44,344,2,false,f);
    }else if(i===40){
      box(g,'#f3eddf');
      type(g,author,202,31,13,'#77291b',sans,'600','center');
      titleBlock(g,ink,202,83,39,338,2,true,f);
      const dog=images['paris-dog'];
      if(dog)g.drawImage(dog,46,137,311,395);
    }else if(i>=32){
      const stock=stocks[i-38],im=stock&&images[stock[0]];
      if(im){
        g.save();g.filter='grayscale(100%)';photo(g,im);g.restore();
      }else if(i===40)photo(g,own||images.library);
      else if(images.noir){
        const n=i===38?0:i===39?4:i-32,a=images.noir,w=a.naturalWidth/3,h=a.naturalHeight/2,sw=w-8,sh=sw*H/W;
        g.drawImage(a,w*(n%3)+4,h*Math.floor(n/3)+(h-sh)/2,sw,sh,0,0,W,H)
      }
      if(stock){
        box(g,shade(g,[[0,'#0001'],[.47,'#0000'],[1,'#000e']],0,0,0,H));
        type(g,author,29,381,16,ink,sans,'600');titleBlock(g,ink,27,453,55,346,2,false,f)
      }else{
        box(g,shade(g,[[0,'#fffa'],[.32,'#ffffff00']],0,0,0,H));
        type(g,author,202,37,15,ink,sans,'500','center');
        titleBlock(g,ink,202,114,52,i===37?262:342,2,true,f)
      }
    }else if(i>3){
      const art=i<10?images.shelf:i<16?images.table:images.more;
      if((i<16||i>=20&&i<26) && art){
        const n=(i>=20?i-20:i-4)%6,w=art.naturalWidth/3,h=art.naturalHeight/2;
        const sw=Math.min(w-8,(h-10)*W/H),sh=sw*H/W;
        g.drawImage(art,w*(n%3)+(w-sw)/2,h*Math.floor(n/3)+(h-sh)/2,sw,sh,0,0,W,H);
      }
      if(i===26){
        type(g,author,28,44,16,'#fefbd5',sans,'600');line(g,ink,29,66,368,66,1);
        titleBlock(g,ink,27,174,90,349,3,false,f);
        for(let l=0;l<11;l++)line(g,'#ffb37d',28,414+l*9,372,414+l*9,l*.65);
      }else if(i===27){
        for(let j=0;j<39;j++){
          const a=j*.161;
          g.beginPath();g.ellipse(203,185,116,42,a,0,Math.PI*2);g.strokeStyle='#191516';g.lineWidth=.85;g.stroke()
        }
        disc(g,'#b23729',201,185,20);titleBlock(g,ink,200,395,59,350,2,true,f);
        type(g,author,200,506,17,ink,sans,'600','center');
      }else if(i===28){
        const r=random(100);for(let n=0;n<200;n++)disc(g,ink,22+356*r(),215+r()*250,.32+r()*.9);
        disc(g,ink,207,335,88);disc(g,bases[i],244,309,83);
        type(g,author,202,48,16,ink,serif,'400','center');titleBlock(g,ink,200,155,62,325,2,true,f);
        line(g,ink,50,495,350,495);
      }else if(i===29){
        titleBlock(g,ink,29,132,88,340,3,false,f);
        g.fillStyle='#ffedda';g.beginPath();g.moveTo(0,480);g.lineTo(400,295);g.lineTo(400,348);g.fill();
        type(g,author,30,512,19,ink,sans,'700');
      }else if(i===30){
        disc(g,'#2d4d8c',228,78,144);box(g,'#d44024',27,136,188,115);
        disc(g,'#e893a0',207,187,78);box(g,'#161713',274,170,86,109);
        titleBlock(g,ink,30,377,65,344,2,false,f);type(g,author,31,514,17,ink,sans,'600')
      }else if(i===31){
        const r=random(83);
        for(let k=0;k<69;k++){let a=k*.38,m=(k+15)*1.95;disc(g,k%5===1?'#ba3829':'#bd9353',200+Math.cos(a)*m,350+Math.sin(a)*m*.77,3+6*r())}
        titleBlock(g,ink,201,133,66,348,2,true,f);type(g,author,201,518,17,ink,serif,'400','center');
      }else if(i===7){
        box(g,shade(g,[[0,'#0000'],[1,'#090815ad']],0,200,0,H));
        titleBlock(g,ink,28,352,69,348,2,false,f);type(g,author,28,510,18,'#fff',sans,'600');
      }else if(i===16){
        const r=random(12);
        for(let j=0;j<20;j++)for(let k=0;k<14;k++)disc(g,j===16&&k===1?'#e73b13':'#1c2550',39+17*j,291+15*k,j===16&&k===1?10:1+(k+1)*.31*r()+k*.18);
        titleBlock(g,ink,29,127,65,344,2,false,f);type(g,author,30,44,16,ink,sans,'700');
      }else if(i===17){
        for(let j=0;j<25;j++){g.beginPath();g.ellipse(203,365,45+j*5.2,45+j*3,-.48,0,2*pi);g.lineWidth=1.5;g.strokeStyle='#ff6c47';g.stroke()}
        disc(g,'#ff6c47',203,365,34);titleBlock(g,ink,200,153,72,344,2,true,f);type(g,author,200,51,17,ink,sans,'600','center');
      }else if(i===18){
        g.save();g.translate(0,70);g.rotate(-.12);for(let n=0;n<3;n++){g.globalAlpha=[1,.5,.18][n];titleBlock(g,ink,10,65+n*145,69,350,2,false,f)}g.restore();type(g,author,26,516,19,ink,sans,'700')
      }else if(i===19){
        contours(g,'#5e91fd',461);box(g,shade(g,[[0,'#141943'],[1,'#14194300']],0,60,0,440));
        type(g,author,33,54,18,ink,sans,'500');titleBlock(g,ink,32,158,66,340,2,false,f);
      }else if([13,15,8,9].includes(i)){
        type(g,author,31,45,17,ink,sans,'600');line(g,ink,32,65,368,65);
        titleBlock(g,ink,29,144,64,345,2,false,f);
      }else{
        if(i===5)box(g,'#ffb3cfef',23,68,354,172);
        if(i===6)box(g,'#10180d54');
        type(g,author,201,45,16,i===5?'#fff':ink,sans,'600','center',329);
        titleBlock(g,ink,201,i===6?234:172,i===6?55:65,i===6?291:331,2,true,f);
      }
    }else{
      photo(g,own||images.library);
      box(g,shade(g,[[0,'#090a0d99'],[.35,'#05050405'],[.62,'#1910093a'],[1,'#0e0a0bf0']],0,0,0,H));
      type(g,author,205,53,18,ink,sans,'500','center');
      line(g,ink,41,390,367,390);
      titleBlock(g,ink,204,463,46,325,2,true,f);
    }
    finish(g);
    box(g,shade(g,[[0,'#0006'],[.009,'#fff3'],[.026,'#0003'],[.034,'#0005'],[.041,'#fff3'],[.052,'#fff0'],[.992,'#0000'],[1,'#0003']]));
  }
  function page(number,left){
    const c=canvas(),g=fit(c),ink='#20241e',ivory='#fbf6e8',accent='#ba4a22';
    box(g,ivory);
    const label=(s,y=48)=>type(g,s,39,y,10,ink,sans,'500');
    const pageNum=()=>type(g,'0'+(2*number-(left?1:0)),left?39:353,512,12,ink,serif);
    if(number===1&&theme>=32&&theme<40){
      if(left){const sheet=canvas();cover(sheet,theme);g.drawImage(sheet,0,0,W,H)}
      else{label('I    /    ПУТЕВЫЕ ЗАМЕТКИ');type(g,'Пешком',37,141,42,ink,serif);
        ['В каждом городе я оставляю себе','одно утро без карты. Первые два','поворота решаю сам. Дальше иду','за запахом кофе, за звуком мяча','из соседнего двора или за тенью,','которая легла поперёк улицы.'].forEach((t,k)=>type(g,t,39,204+k*25,17,ink,'Georgia,serif'));pageNum()}
    }else if(number===1&&[10,11,12,24].includes(theme)){
      if(left){
        box(g,'#b01f1a');
        if(images.table){const art=images.table;g.drawImage(art,5,5,art.naturalWidth/3-10,art.naturalHeight/2-10,0,0,W,H)}
        type(g,'Мамины',30,74,45,'#fff4d2',serif);type(g,'спагетти',30,124,45,'#fff4d2',serif,'italic');
      }else{
        label('ВОСКРЕСЕНЬЕ    /    НА ДВОИХ');line(g,ink,39,62,361,62);
        type(g,'За общим столом',35,124,33,ink,serif);
        ['По воскресеньям мама ставила','на стол две тарелки и оставляла','кастрюлю на плите. Она знала, что','на запах чеснока заглянут соседи.'].forEach((t,i)=>type(g,t,39,168+22*i,17,ink,serif,'italic'));
        line(g,accent,39,265,80,265);
        ['200 г спагетти, 2 зубчика чеснока,','3 ложки оливкового масла, лимон.','','Сварите пасту. Прогрейте чеснок','в масле. Добавьте пасту, пару ложек','воды из кастрюли и цедру лимона.','Перемешайте и зовите всех к столу.'].forEach((t,i)=>type(g,t,39,301+23*i,16,ink,serif));
        pageNum();
      }
    }else if(number===1&&theme===4){
      photo(g,images.album,left?0:-W,0,2*W,472);
      type(g,left?'50 событий мира':'07    /    Coachella',35,517,21,ink,serif);
    }else if(number===1&&[48,49,50,13,14,15,16,17,18,19,26,27,29,30,31].includes(theme)){
      if(left){
        box(g,bases[theme]);type(g,'01',36,100,66,'#ff7258',sans,'700');
        ['Сколько стоит','ещё одна','встреча?'].forEach((t,i)=>type(g,t,28,241+i*53,43,'#fff0cc',serif));
        type(g,author,32,502,16,'#fff',sans);
      }else{
        label('ГЛАВА 1    /    ПЕРЕГОВОРЫ');line(g,ink,39,62,361,62);
        ['В пятницу мы открыли таблицу сделок.','Семь строк подряд заканчивались','словами «Клиенту понравилось».','','Я стёр заголовок последнего столбца','и написал «Когда мы снова увидимся?».','В шести строках поставить было нечего.','','Так я впервые увидел, сколько встреч','мы заканчивали на комплименте.'].forEach((t,i)=>type(g,t,39,125+23*i,16,ink,serif));
        line(g,accent,39,374,88,374);
        type(g,'Что вы обычно записываете',35,416,20,accent,serif,'italic');
        type(g,'после встречи?',35,441,20,accent,serif,'italic');pageNum();
      }
    }else if(number===1&&left){
      photo(g,images.library,0,0,W,H,.26);box(g,'#1b140c26');
      line(g,'#ffeaca',35,462,99,462);type(g,'Ex libris',34,503,27,'#fff7dd',serif,'italic');
    }else if(number===1){
      type(g,author,200,101,17,ink,sans,'400','center');
      titleBlock(g,ink,200,243,50,327,3,true);
      for(let j=0;j<17;j++){
        g.beginPath();g.ellipse(200,361,34,10,pi*j/17,0,pi*2);g.strokeStyle=ink;g.lineWidth=.62;g.stroke();
      }
      type(g,'БЮРО АВТОРСКОЙ КНИГИ',200,495,10,ink,sans,'500','center');
    }else if(number===2&&left){
      box(g,'#203c84');disc(g,'#ff7650',231,212,85);contours(g,'#d7e99d',276);
      type(g,'I',40,91,62,'#edf4dd',serif);
    }else if(number===2){
      label(title);line(g,ink,39,61,361,61,.7);
      type(g,'Первая репетиция',38,155,42,ink,serif);
      const lines=['Грузовик стоял в пробке. На площадке','стояли двести человек. И тут я','попросила режиссёра начать.','','Мы прошли весь первый акт в пустом','зале. В финале, когда должна была','наступить полная тишина, из кухни','донёсся звон тарелок.'];
      lines.forEach((s,i)=>type(g,s,40,208+23*i,17,ink,serif));pageNum();
    }else if(number===3){
      photo(g,images.atelier,left?0:-W,0,2*W,355);
      box(g,left?'#e7582d':ivory,0,355,W,197);
      if(left){
        type(g,'II',36,412,26,ink,serif);
        type(g,'В мастерской',33,500,49,ink,serif);
      }else{
        ['Из типографии я принесла домой','лист с пробным оттиском. Поставила','его на полку между двумя любимыми','книгами. С краю оставалось место.'].forEach((s,i)=>type(g,s,39,407+i*22,17,ink,serif));
        pageNum();
      }
    }else if(number===4&&left){
      box(g,'#e9dfc9');label('III    /    КОЛЛЕКЦИЯ');
      photo(g,images.album,30,118,340,227);
      type(g,'Цвет и форма',29,399,34,ink,serif,'italic');line(g,ink,30,422,369,422,.7);pageNum();
    }else{
      type(g,author,200,135,18,ink,serif,'400','center');
      titleBlock(g,ink,200,219,33,314,2,true);
      for(let a=0;a<8;a++)line(g,accent,200,333,200+14*cos(a*pi/4),333+14*sin(a*pi/4),1.4);
      type(g,'Экземпляр № 01',200,436,15,ink,serif,'italic','center');
      type(g,'БЮРО АВТОРСКОЙ КНИГИ',200,473,10,ink,sans,'500','center');
    }
    finish(g);
    box(g,shade(g,[[0,'#271a0f67'],[.02,'#38271435'],[.07,'#3017050f'],[.16,'#31160100'],[.83,'#31160100'],[1,'#2513010b']],left?W:0,0,left?0:W,0));
    return c;
  }
  const memo=new Map();
  function getPage(n,l){
    const key=n+'-'+l;
    if(!memo.has(key))memo.set(key,page(n,l));
    return memo.get(key);
  }
  const blocks=$$('.bk-block').map((block,i)=>{
    const base=make('div','bk-base',block), edge=make('div','bk-edge',block),bottom=make('div','bk-bottom',block),top=make('div','bk-top',block);
    const print=make('canvas','bk-print',block),shadow=make('div','bk-shade',block);
    return {block,base,edge,bottom,top,print,shadow,left:!i};
  });
  // Each panel follows a chord of the rounded spine in the XZ plane.
  for(let i=0;i<14;i++){
    const f=make('div','bk-rib',spine);
    const a=pi*i/14,b=pi*(i+1)/14;
    const dx=14*(sin(a)-sin(b)),dz=D/2*(cos(b)-cos(a));
    f.style.width=(Math.hypot(dx,dz)+.55)+'px';
    f.style.transform='translate3d('+(-14*sin(a))+'px,0,'+(D/2+D/2*cos(a))+'px) rotateY('+Math.atan2(-dz,dx)+'rad)';
    f.style.filter='brightness('+(1-.43*sin(a))+')';
  }
  const spineLabel=make('div','bk-label',spine);
  const strips=Array.from({length:N},()=>{
    const el=make('div','bk-strip',sheet);
    return {el,front:make('canvas','bk-a',el),back:make('canvas','bk-b',el),light:make('div','bk-light',el)};
  });
  function prepareStrips(n){
    const a=getPage(n,false),b=getPage(n+1,true);
    strips.forEach(({front,back},i)=>{
      for(const [c,source,x] of [[front,a,i],[back,b,N-1-i]]){
        c.width=32;c.height=H*2;
        c.getContext('2d',{alpha:false}).drawImage(source,x*W*2/N,0,W*2/N,H*2,0,0,c.width,c.height);
      }
    });
  }
  // Integrate the sheet tangent along its width to preserve arc length.
  function curl(t,n){
    const s=sin(t*pi),step=392/N;
    let x=0,z=thickness(false,n)*(1-t)+thickness(true,n+1)*t+1;
    strips.forEach(({el,light},i)=>{
      const u=(i+.5)/N;
      const theta=t*pi+s*(.82*cos(u*pi)-.19);
      el.style.transform='translate3d('+x+'px,0,'+z+'px) rotateY('+(-theta)+'rad)';
      light.style.transform='translateZ('+(cos(theta)>0?.22:-.22)+'px)';
      light.style.background='rgba(38,23,9,'+(s*(.16+.14*sin(theta*2+u)))+')';
      x+=step*cos(theta);z+=step*sin(theta);
    });
    blocks[0].shadow.style.opacity=s*t*.56;
    blocks[1].shadow.style.opacity=s*(1-t)*.56;
  }
  function thickness(left,n){
    const d=3+Math.max(0,n-1)*(D-7)/last;
    return left?d:D-d;
  }
  function setBlock(b,n,depth){
    const key=n+'-'+b.left;
    if(b.print.dataset.key!==key){
      copy(b.print,getPage(n,b.left));b.print.dataset.key=key;
    }
    b.print.style.transform='translateZ('+depth+'px)';
    b.edge.style.width=depth+'px';b.bottom.style.height=b.top.style.height=depth+'px';
    b.shadow.style.transform='translateZ('+(depth+.45)+'px)';b.shadow.style.opacity=0;
  }
  let openness=0,yaw=10,pitch=-5,zoom=1;
  function pose(){
    const t=openness;
    const rx=9-5*t+pitch,ry=-28+26*t+yaw,rz=-3+3*t;
    const width=stage.clientWidth,height=stage.clientHeight;
    if(!width||!height)return;
    const scaleClosed=Math.min(width/542,height/668);
    const scaleOpen=Math.min(width/(width<540?831:861),height/640);
    zoom=scaleClosed+(scaleOpen-scaleClosed)*t;
    scene.style.transform='scale3d('+zoom+','+zoom+','+zoom+')';
    book.style.transform='rotateX('+rx+'deg) rotateY('+ry+'deg) rotateZ('+rz+'deg) translate3d('+(-190*(1-t))+'px,-276px,-21px)';
    $('.bk-shine').style.opacity=clamp(.21+.21*sin(yaw*pi/180),.03,.5);
    $('.bk-shadow').style.width=(448+388*t)+'px';
    $('.bk-shadow').style.left=(-24-388*t)+'px';
  }
  function opening(t){
    openness=t;
    pivot.style.transform='translateZ('+(D*(1-t)+t*3)+'px) rotateY('+(-t*180)+'deg)';
    spine.style.opacity=1-Math.min(1,t*3);
    blocks[0].block.style.visibility=t>=.9999?'visible':'hidden';
    pose();
  }
  function sync(){
    const opened=index>0;
    blocks[0].block.style.visibility=opened?'visible':'hidden';
    sheet.style.display='none';
    pivot.style.display=opened?'none':'block';
    spine.style.display=opened?'none':'block';
    setBlock(blocks[1],index||1,thickness(false,index));
    if(opened)setBlock(blocks[0],index,thickness(true,index));
    opening(opened?1:0);
    $('#bk-prev').disabled=!opened;
    $('#bk-forward').disabled=index>=last;
    $('#bk-close').disabled=!opened;
    $('#bk-next span').textContent=opened?(index===last?'Закрыть книгу':'Листать дальше'):'Открыть книгу';
    $('.bk-hint').textContent=opened?'Разворот '+index+' из '+last:'Потяните, чтобы повернуть книгу';
    stage.setAttribute('aria-label',$('#bk-next span').textContent);
  }
  const examples=[
    [10,'Рецепты нашей семьи','Анна Морозова','Книга рецептов','Любимые блюда, записи от руки и истории за семейным столом.'],
    [13,'Цена решения','Илья Ветров','Бизнес-книга','Как руководителю выбирать, когда у команды нет единого ответа.'],
    [4,'50 событий мира','Мария Варламова','Альбом путешествий','Фестивали и выставки глазами продюсера. Фотографии и видео по QR-коду.'],
    [32,'Рим пешком','Анна Левина','Город в кадре','Улицы, люди и маленькие открытия одного путешествия.']
  ];
  $('.sampleSet').innerHTML=examples.map(([i,t,a,name,desc])=>'<a href="#demo" class="sample"><div><canvas></canvas></div><b>'+name+'</b><p>'+desc+'</p><em>Примерить ↗</em></a>').join('');
  let rackKey='';
  function drawRack(){
    const key=Object.keys(images).join();if(key===rackKey)return;rackKey=key;
    const prev=[title,author,theme,font];
    $$('.sample').forEach((el,j)=>{
      const [i,t,a]=examples[j];title=t;author=a;theme=i;font=faces[i];cover(el.querySelector('canvas'),i);
    });[title,author,theme,font]=prev;
  }
  function refresh(){
    showShelf();
    author=$('#bk-author').value.trim()||'';
    title=$('#bk-title').value.trim()||'Дело жизни';
    window.bookData={author:$('#bk-author').value.trim(),title:$('#bk-title').value.trim(),style:themes[theme]};
    if(busy){dirty=true;return}
    dirty=false;
    memo.clear();for(const b of blocks)b.print.dataset.key='';
    $('#fgTone').value=inks[theme].length===4?'#'+inks[theme].slice(1).split('').map(v=>v+v).join(''):inks[theme];
    $('#bgTone').value=theme>=41?bases[theme]:bases[41];
    const st=stocks[theme-38];
    $('#getCover').hidden=theme===40;coverReady();
    $('#credit').innerHTML=theme===40?'<a target="_blank" rel="noopener" href="https://www.shakespeareandcompany.com/merch/sh-co-year-of-reading-bundle">Источник фото · Только для примерки ↗</a>':st&&images[st[0]]?'<a target="_blank" rel="noopener" href="https://unsplash.com/photos/'+st[3]+'">Фото · '+st[2]+' / Unsplash ↗</a>':'';
    const opt=style(theme);
    $('#paintPanel').hidden=!custom(theme);
    $('#fillMode').selectedIndex=opt.mode;
    $('#fontPick').value=font;
    for(const [id,key] of Object.entries({scaleTitle:'zoom',moveTitle:'pos',angle:'angle',second:'second'}))$('#'+id).value=opt[key];
    $('#angle').disabled=$('#second').disabled=!opt.mode;
    $('#toneInfo').textContent='';
    if(custom(theme)){
      const lum=c=>{const a=c.slice(1).match(/../g).map(s=>parseInt(s,16)/255).map(v=>v<.04?v/12.92:((v+.055)/1.055)**2.4);return a[0]*.2126+a[1]*.7152+a[2]*.0722};
      const l=lum(inks[theme]),b=lum(bases[theme]);
      if((Math.max(l,b)+.05)/(Math.min(l,b)+.05)<3)$('#toneInfo').textContent='Низкий контраст. Попробуйте сменить цвет надписи.';
    }
    $('#bk-theme').textContent=themes[theme];indexLabel.textContent=themes[theme]+'  /  '+String(shelves[shelf].indexOf(theme)+1).padStart(2,'0');
    $$('.bk-row .bk-thumb').forEach((el,i)=>{
      if(el.hidden && i!==theme)return;
      const key=[title,author,i,i===theme?font:faces[i],Object.keys(images).length,inks[i],bases[i],JSON.stringify(style(i))].join('|');
      if(i!==theme && i!==3 && el.dataset.paint===key){el.setAttribute('aria-pressed','false');return}
      el.dataset.paint=key;
      const thumb=el.querySelector('canvas');thumb.dataset.thumb='1';
      el.setAttribute('aria-pressed',String(i===theme));
      if(i===theme){cover($('.bk-face'),i);thumb.getContext('2d').setTransform(1,0,0,1,0,0);thumb.getContext('2d').drawImage($('.bk-face'),0,0,222,306)}
      else cover(thumb,i);
    });
    $$('.bk-fonts button').forEach((el,i)=>el.setAttribute('aria-pressed',String(i===font)));
    book.style.setProperty('--binding',bases[theme]);book.style.setProperty('--ink',inks[theme]);
    spineLabel.textContent=title+'      ·      '+author;
    copy($('.bk-inside'),getPage(1,true));
    sync();
  }
  function animate(ms,draw,done){
    const start=performance.now();
    function frame(time){
      const t=prefersReduced.matches?1:clamp((time-start)/ms,0,1);
      draw(.5-.5*cos(pi*t));
      if(t<1)requestAnimationFrame(frame);else done();
    }
    requestAnimationFrame(frame);
  }
  function go(to){
    if(busy||to===index||to<0||to>last)return;
    busy=true;
    const startYaw=(yaw%360+540)%360-180,startPitch=pitch,from=index;
    const finishTurn=()=>{
      busy=false;index=to;
      if(dirty)refresh();else sync();
    };
    if(!to||!index){
      if(!to){
        setBlock(blocks[1],1,thickness(false,1));
        copy($('.bk-inside'),getPage(index,true));
      }else copy($('.bk-inside'),getPage(1,true));
      pivot.style.display=spine.style.display='block';
      animate(950,t=>{
        yaw=startYaw*(1-t);pitch=startPitch*(1-t);
        opening(to?t:1-t);
      },finishTurn);
    }else{
      const n=Math.min(from,to);
      prepareStrips(n);
      setBlock(blocks[0],n,thickness(true,n));
      setBlock(blocks[1],n+1,thickness(false,n+1));
      sheet.style.display='block';curl(to>from?0:1,n);
      animate(840,t=>curl(to>from?t:1-t,n),finishTurn);
    }
  }
  const next=()=>go(index===last?0:index+1);
  $('#bk-next').onclick=next;
  $('#bk-forward').onclick=()=>go(index+1);
  $('#bk-prev').onclick=()=>go(index-1);
  $('#bk-close').onclick=()=>go(0);
  $('#bk-spin').onclick=()=>{
    if(busy)return;
    busy=true;
    const y=yaw,p=pitch,end=index?(y>5?-17:17):y+360;
    animate(index?670:1800,t=>{yaw=y+(end-y)*t;pitch=p*(1-t);pose()},()=>{busy=false;if(dirty)refresh()});
  };
  let raf;
  function update(){
    window.bookData={author:$('#bk-author').value.trim(),title:$('#bk-title').value.trim(),style:themes[theme]};
    cancelAnimationFrame(raf);raf=requestAnimationFrame(refresh);
  }
  $$('.bk-inputs input').forEach(el=>el.addEventListener('input',update));
  function displayCover(){
    yaw=10;pitch=-5;
    refresh();if(index)go(0);
  }
  const past=[];
  const keep=()=>{past.push([theme,font,inks.slice(),bases.slice(),shelf,JSON.stringify(settings)]);if(past.length>50)past.shift();$('#undoCover').disabled=false};
  for(const id of ['scaleTitle','moveTitle','angle','second','fillMode','bgTone','fgTone','fontPick']){
    const ctl=$('#'+id);ctl.onpointerdown=keep;ctl.onkeydown=e=>{if(!e.repeat)keep()};
    ctl.oninput=()=>{
      if(id==='fontPick')font=+ctl.value;
      else if(id==='bgTone')bases[theme]=ctl.value;
      else if(id==='fgTone')inks[theme]=ctl.value;
      else style(theme)[{scaleTitle:'zoom',moveTitle:'pos',angle:'angle',second:'second',fillMode:'mode'}[id]]=id==='second'?ctl.value:id==='fillMode'?ctl.selectedIndex:+ctl.value;
      if(index)displayCover();else update()
    }
  }
  $('#resetTone').onclick=()=>{keep();inks[theme]=originalInk[theme];bases[theme]=originalBase[theme];font=faces[theme];settings[theme]=preset(theme);displayCover()};
  $('#randomize').onclick=()=>{
    if(busy)return;
    keep();const choose=shelves[shelf].filter(i=>i!==theme&&i!==3&&!past.slice(-4).some(([t])=>t===i));
    theme=choose[Math.floor(Math.random()*choose.length)];font=faces[theme];filter(shelf,theme);displayCover();

  };
  $('#undoCover').onclick=()=>{
    if(busy||!past.length)return;
    const [t,f,ic,bc,sh,prevSettings]=past.pop();Object.assign(settings,JSON.parse(prevSettings));theme=t;font=f;Object.assign(inks,ic);Object.assign(bases,bc);filter(sh,theme);displayCover();$('#undoCover').disabled=!past.length;

  };
  $$('.sample').forEach((el,j)=>el.onclick=()=>{
    const [i,t,a]=examples[j];theme=i;font=faces[i];filter([2,10,3,6][j],i);$('#bk-title').value=t;$('#bk-author').value=a;
    yaw=-6;pitch=0;displayCover();
  });
  $$('.bk-row .bk-thumb').forEach((el,i)=>el.onclick=()=>{
    keep();theme=i;font=faces[theme];displayCover();
  });
  $$('.bk-fonts button').forEach((el,i)=>el.onclick=()=>{keep();font=i;displayCover()});
  window.applyExample=key=>{
    if(key==='reese'){theme=51;font=faces[theme];filter(9);displayCover();return}
    if(key==='custom'||key==='pets'){
      theme=key==='pets'?40:41;font=faces[theme];filter(key==='pets'?3:7,theme);$('#bk-title').value=key==='pets'?'Пёс из книжного':'Дело жизни';$('#bk-author').value='';displayCover()
    }else $$('.sample')[['family','business','events','rome'].indexOf(key)].onclick()
  };
  $('.bk-cta').addEventListener('click',update);
  const readyLink=document.createElement('a');
  readyLink.href='#price';readyLink.className='coverPrice';readyLink.textContent='Рассчитать стоимость ↗';
  desk.append(readyLink);
  function coverReady(){
    const ready=!!$('#bk-title').value.trim();
    $('.bk-cta').hidden=!ready;
    readyLink.hidden=ready;
  }
  $('#bk-title').addEventListener('input',coverReady);
  coverReady();
  $$('#genres button').forEach(button=>button.onclick=()=>{const n=+button.dataset.genre;keep();filter(n);if(!shelves[n].includes(theme)){theme=shelves[n][0];font=faces[theme]}displayCover();$('#gallery').scrollTop=0});
  $('#getCover').onclick=()=>{
    const c=canvas();c.dataset.export=1;cover(c,theme);
    c.toBlob(blob=>{if(!blob)return;const a=document.createElement('a');a.download='Обложка, '+title+'.png';a.href=URL.createObjectURL(blob);a.click();setTimeout(()=>URL.revokeObjectURL(a.href),10000)},'image/png');
  };
  $('#bk-upload').onclick=()=>$('#bk-file').click();
  $('#bk-file').onchange=e=>{
    const f=e.target.files[0];if(!f)return;
    e.target.value='';
    if(f.size>20*1024*1024 || !/\.(png|webp|jpe?g)$/i.test(f.name)){
      $('#bk-alert').hidden=false;$('#bk-alert').textContent=f.size>20*1024*1024?'Размер больше 20 МБ. Выберите фото поменьше.':'Выберите JPG, PNG или WebP. На Mac откройте фото в «Просмотре» и выберите «Файл» → «Экспортировать» → JPEG.';return
    }
    const url=URL.createObjectURL(f),img=new Image();
    img.onload=()=>{
      URL.revokeObjectURL(url);own=img;filter(7,3);theme=3;font=faces[3];$('#bk-remove').hidden=false;$('#bk-alert').hidden=true;displayCover();
    };
    img.onerror=()=>{
      URL.revokeObjectURL(url);$('#bk-alert').hidden=false;$('#bk-alert').textContent='Не удалось открыть фото. Попробуйте JPG или PNG.';
    };
    img.src=url;e.target.value='';
  };
  $('#bk-remove').onclick=()=>{own=null;$('#bk-remove').hidden=true;displayCover()};
  let drag=null;
  stage.addEventListener('pointerdown',e=>{
    if(busy||!e.isPrimary||e.button!==0)return;
    drag={x:e.clientX,y:e.clientY,yaw,pitch,id:e.pointerId};
    stage.setPointerCapture(e.pointerId);
  });
  stage.addEventListener('pointermove',e=>{
    if(!drag||e.pointerId!==drag.id)return;
    const dx=e.clientX-drag.x,dy=e.clientY-drag.y;
    if(Math.hypot(dx,dy)>6)drag.moved=true;
    if(!drag.moved||index&&e.pointerType==='touch')return;
    yaw=index?clamp(drag.yaw+dx*.32,-35,40):drag.yaw+dx*.48;
    pitch=clamp(drag.pitch-dy*.21,-29,26);pose();
  });
  stage.addEventListener('pointercancel',()=>{drag=null});
  stage.addEventListener('pointerup',e=>{
    if(!drag||drag.id!==e.pointerId)return;
    const {x,moved}=drag;drag=null;
    if(moved){
      if(index&&e.pointerType==='touch'&&Math.abs(e.clientX-x)>32)e.clientX<x?next():go(index-1);
      return;
    }
    next()
  });
  stage.addEventListener('keydown',e=>{
    if(e.key==='ArrowLeft'){yaw-=12;pose()}
    else if(e.key==='ArrowRight'){yaw+=12;pose()}else if(['Enter',' '].includes(e.key))next();
    else if(e.key==='Escape')go(0);
    else return;
    e.preventDefault();
  });
  filter(10);refresh();
  new ResizeObserver(pose).observe(stage);
  for(const name of ['print-c','folios']){
    const img=new Image();
    img.onload=()=>{images[name]=img;update()};
    img.src=name+'.jpg';
  }
  stocks.slice(0,0).forEach(([key,id])=>{
    const img=new Image();img.crossOrigin='anonymous';
    img.onload=()=>{images[key]=img;update()};
    img.src='https://images.unsplash.com/photo-'+id+'?auto=format&fit=crop&w=1200&q=85';
  });
  if(document.fonts)Promise.all(families.map((name,i)=>document.fonts.load((i===2?'italic ':'')+'400 40px '+name,'Ваша книга'))).then(()=>{rackKey='';$$('.bk-row .bk-thumb').forEach(el=>delete el.dataset.paint);update()});
})();
