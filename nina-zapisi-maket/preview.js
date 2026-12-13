const screens = {
  list:'Список записей', all:'Все материалы', empty:'Пока нет записей', choose:'Выбор семинара',
  setup:'Параметры записи', draft:'Черновик страницы', published:'Страница опубликована',
  error:'Ошибка публикации', manage:'Каталоги сайтов', catalog:'Каталог на сайте', sale:'Страница продажи', mail:'Письмо и получатели',
  plan:'Проверка рассылки', scheduled:'Рассылка запланирована', sent:'Рассылка отправлена'
};
const sites=['ФКС-Центр','ЕЦПК','Аргентум'];
const navItems=[['list','Главная'],['folder','Материалы'],['month','Календарь мероприятий'],['calendar','График рассылок'],['image','Фото'],['file','Черновики'],['inbox','Анкеты'],['settings','Настройки'],['logout','Выйти']];
const select=document.querySelector('#screens'), view=document.querySelector('#view'), dialog=document.querySelector('#message');
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const ico=n=>'<svg class="ico" viewBox="0 0 24 24" aria-hidden="true">'+(icons[n]||'')+'</svg>';
const money=n=>Number(n).toLocaleString('ru-RU')+' ₽';
const dayWord=n=>n%10===1&&n%100!==11?'день':n%10>=2&&n%10<=4&&!(n%100>=12&&n%100<=14)?'дня':'дней';
const dayLabel=n=>n+' '+dayWord(n);
const dateLabel=date=>new Date(date+'T12:00:00Z').toLocaleDateString('ru',{day:'numeric',month:'long'});
const weekLater=date=>{const d=new Date(date+'T12:00:00Z');d.setUTCDate(d.getUTCDate()+7);return d.toISOString().slice(0,10)};
const defaults=i=>({i,price:programs[i].price,days:30,sites:i===2?[...sites]:[sites[0]],frame:'',subject:'Семинар в записи: '+programs[i].title,pre:'Видеозапись. '+programs[i].speaker+'. Доступ на 30 дней.',base:'',segment:'Вся база',when:'2026-12-16',time:'10:00',repeat:false});
const rowStates=['draft','sent','published'];
const states=programs.map((_,i)=>defaults(i));
let catalogSite=0;
let current='list',index=0,chosen=0,previous='list';
for(const [id,label] of Object.entries(screens))select.add(new Option(label,id));
function url(id,i=index){return '#'+id+(i?'~'+i:'')}
function link(id,label,primary=false,i=index,icon=''){return '<a class="btn '+(primary?'primary':'')+'" href="'+url(id,i)+'">'+(icon?ico(icon):'')+esc(label)+'</a>'}
function go(id,i=index){if(location.hash===url(id,i))draw();else location.hash=url(id,i)}
select.onchange=()=>go(select.value);
dialog.querySelector('button').onclick=()=>dialog.close();
function message(title,body){dialog.querySelector('h2').textContent=title;dialog.querySelector('p').textContent=body;dialog.showModal()}
function rail(){return '<aside class="rail"><a class="logo-home" href="#list" aria-label="Материалы"><img class="rail-logo" src="logo.svg" alt="ФКС-Центр" width="43" height="60"></a><nav aria-label="Разделы панели">'+navItems.map(([i,t])=>i==='folder'?'<a class="nav on" href="#list">'+ico(i)+'<span>'+t+'</span></a>':'<div class="nav '+(i==='settings'?'rail-settings':i==='logout'?'rail-end':'')+'" title="'+t+'">'+ico(i)+'<span>'+t+'</span></div>').join('')+'</nav></aside>'}
function tabs(all=false){return '<nav class="tabs" aria-label="Материалы"><a class="'+(all?'on':'')+'" href="#all">Все</a><span>Страницы</span><a class="'+(!all?'on':'')+'" href="#list">Семинары в записи</a><span>Рассылки</span><span>Карточки</span><span>Дайджест</span></nav>'}
const badge=(s,cls='')=>'<span class="pill '+cls+'">'+esc(s)+'</span>';
const action=(s,id,primary=true)=>'<button type="button" class="btn '+(primary?'primary':'')+'" id="'+id+'">'+esc(s)+'</button>';
function pageHead(title,cta=''){return '<div class="topline"><h1>'+esc(title)+'</h1>'+cta+'</div>'}
function record(i,state,mail,actionLabel){const p=programs[i];return '<article class="record" data-state="'+state+'" data-title="'+esc(p.title.toLowerCase())+'"><div class="tile">'+ico('monitor')+'</div><div><div class="badges">'+badge(state==='draft'?'Страница: черновик':'Страница: опубликована',state==='draft'?'':'done')+badge('Рассылка: '+mail,mail==='отправлена'?'done':'')+'</div><h3>'+esc(p.title)+'</h3><div class="meta">'+esc(p.date)+' · '+esc(states[i].sites.join(', '))+'</div></div>'+link(state,actionLabel,false,i)+'</article>'}
function listPage(empty=false,all=false){
 const create=link('choose','Сделать запись из прошедшего семинара',true,0,'plus');
 const rows=[2,0,1].map(i=>{const r=rowStates[i];return record(i,r,r==='sent'?'отправлена':r==='scheduled'?'запланирована':r==='draft'?'не создана':'черновик',r==='draft'?'Продолжить':'Открыть запись')}).join('');
 return pageHead('Материалы',empty?'':create)+tabs(all)+(empty?'<div class="empty"><div class="tile">'+ico('monitor')+'</div><h2>Пока нет записей семинаров</h2><p>Выберите прошедший семинар для первой страницы продажи.</p>'+create+'</div>':'<div class="filters"><input id="search" type="search" placeholder="Найти по названию" aria-label="Найти по названию"><select id="status" aria-label="Состояние"><option value="">Все состояния</option><option value="draft">Черновики страниц</option><option value="pub">Страницы опубликованы</option><option value="sent">Рассылки отправлены</option></select><a class="textlink" href="#manage">Каталоги записей на сайтах</a></div><section id="rows">'+(all?'<article class="record" data-state="letter" data-title="расписание вебинаров на декабрь"><div class="tile">'+ico('mail')+'</div><div>'+badge('Самостоятельное письмо')+'<h3>Расписание вебинаров на декабрь</h3><p class="meta">Без программы · Черновик</p></div></article>':'')+rows+'</section><p id="nomatch" hidden>Ничего не найдено. Измените поиск или состояние.</p>');
}
function fields(s){return '<fieldset><legend>На каких сайтах продавать</legend><div class="checks">'+sites.map(n=>'<label class="check"><input type="checkbox" name="site" value="'+n+'" '+(s.sites.includes(n)?'checked':'')+'>'+n+'</label>').join('')+'</div></fieldset>'}
function sheet(content){return pageHead('Материалы')+tabs()+'<div class="sheetback"><section class="sheet" role="region" aria-label="Сделать запись">'+content+'</section></div>'}
function choose(){return sheet('<div class="step">Шаг 1 из 2 · Выбор семинара</div><h2>Сделать запись</h2><fieldset><legend>Прошедший семинар</legend>'+programs.slice(0,2).map((p,i)=>'<label class="pick"><input type="radio" name="source" value="'+i+'" '+(i===chosen?'checked':'')+'><span><strong>'+esc(p.title)+'</strong><small>'+esc(p.date)+' · '+esc(p.speaker)+'</small></span></label>').join('')+'</fieldset><div class="btn-row2">'+link('list','Отмена')+action('Далее','next')+'</div>')}
function setup(s,p){return sheet('<div class="step">Шаг 2 из 2 · Параметры записи</div><h2>Сделать запись</h2><div class="source"><div class="tile">'+ico('copy')+'</div><div><strong>'+esc(p.title)+'</strong><div class="meta">Копия программы · Видеозапись</div></div></div><form id="settings"><div class="two"><label class="field">Цена записи, ₽<input value="'+s.price+'" id="price" type="number" min="1" max="9999999" required></label><label class="field">Доступ, дней<input value="'+s.days+'" id="days" type="number" min="1" max="365" required></label></div><strong>Кадр из записи</strong><div class="frame"><img id="thumb" width="112" height="63" src="'+esc(s.frame||p.photo)+'" alt="Обложка записи"><div><label class="btn">Выбрать кадр<input type="file" accept="image/*" id="frame" aria-label="Выбрать кадр"></label><div class="hint" id="framehint">'+(s.frame?'Свой кадр':'Пока используется фото лектора')+'</div></div></div>'+fields(s)+'<label class="check"><input type="checkbox" checked disabled>Доступна в записи</label><p class="hint">После публикации карточка появится в каталоге записей выбранных сайтов.</p><p class="error-msg" id="invalid" role="alert"></p><div class="btn-row2">'+link('choose','Назад')+'<button class="btn primary">Создать черновик</button></div></form>')}
function details(s,p){return '<dl class="details"><dt>Прошёл</dt><dd>'+esc(p.date)+'</dd><dt>Лектор</dt><dd>'+esc(p.speaker)+'</dd><dt>Стоимость</dt><dd>'+money(s.price)+'</dd><dt>Срок доступа</dt><dd>'+dayLabel(s.days)+'</dd><dt>Сайты</dt><dd>'+esc(s.sites.join(', '))+'</dd></dl>'}
function statePage(s,p){const draft=current==='draft',err=current==='error',sent=current==='sent',timed=current==='scheduled';
 const status=draft?'Черновик страницы':err?'Ошибка публикации':'Страница опубликована';
 let buttons=draft?link('sale','Посмотреть страницу')+link('published','Опубликовать',true):err?link('setup','Параметры записи')+link('published','Повторить публикацию',true):link('sale','Открыть страницу')+link('mail',sent||timed?'Посмотреть письмо':'Подготовить рассылку',true);
 return '<a class="textlink backline" href="#list">‹ Семинары в записи</a>'+pageHead('Запись семинара')+'<section class="card simple"><div class="badges">'+badge(status,draft?'':err?'warn':'done')+badge(sent?'Рассылка отправлена':timed?'Рассылка запланирована':'Рассылка не отправлена',sent?'done':timed?'plan':'')+'</div><h2 class="section-title" style="margin-top:18px">'+esc(p.title)+'</h2>'+details(s,p)+(err?'<div class="notice warn"><b>Сайт не подтвердил публикацию</b><p>Черновик сохранён. Повторите публикацию перед рассылкой.</p></div>':timed||sent?'<div class="notice"><b>'+esc(s.base||'База ФКС-Центра')+'</b><p>'+dateLabel(s.when)+' · '+s.time+' МСК'+(s.repeat?' · Напоминание '+dateLabel(weekLater(s.when)):'')+'</p></div>':'')+'<div class="btn-row2">'+buttons+'</div></section>'}
function manage(){return '<a class="textlink backline" href="#list">‹ Семинары в записи</a>'+pageHead('Каталоги записей на сайтах')+sites.map((site,i)=>'<article class="record"><div class="tile">'+ico('globe')+'</div><div>'+badge('Страница опубликована','done')+'<h3>'+site+'</h3><p class="meta">Семинары в записи · /zapisi</p></div><a class="btn" href="#catalog" data-catalog="'+i+'">Открыть каталог</a></article>').join('')+'<section class="card simple"><h2>Записи без программы в панели</h2><p>Здесь можно добавить старый семинар вручную.</p><details><summary class="textlink">Добавить запись</summary><label class="field">Название семинара<input></label><label class="field">Адрес программы, если есть<input type="url"></label></details></section>'}
function letter(s,p){return '<div class="envelope"><div class="mailhead">Входящие<b id="subj-preview">'+esc(s.subject)+'</b><span id="pre-preview">'+esc(s.pre)+'</span></div><article class="letter"><div class="org"><img src="'+['logo.svg','logo-pk.png','logo-arg.png'][sites.indexOf(s.sites[0])]+'" width="40" height="40" style="object-fit:contain" alt="">'+esc(s.sites[0])+'</div><h2>'+esc(p.title)+'</h2><p>Вы можете приобрести семинар «'+esc(p.title)+'» в записи.</p><p>Лектор: '+esc(p.speaker)+'. Вместе с записью вы получите методические материалы.</p><p><b>'+money(s.price)+'</b> · Доступ на '+dayLabel(s.days)+'</p>'+link('sale','Купить запись',true)+'</article></div>'}
function mail(s,p){return '<a class="textlink backline" href="'+url('published')+'">‹ Страница записи</a>'+pageHead('Рассылка о записи')+'<div class="split"><form id="mailform" class="card"><h2>Письмо и получатели</h2><label class="field">Тема письма<textarea id="subject" required>'+esc(s.subject)+'</textarea></label><label class="field">Прехедер<input id="pre" value="'+esc(s.pre)+'"></label><label class="field">База получателей<select id="base" required><option value="">Выберите базу</option>'+['База ФКС-Центра','База ЕЦПК','База Аргентума'].map(n=>'<option '+(n===s.base?'selected':'')+'>'+n+'</option>').join('')+'</select></label><label class="field">Сегмент · предложение<select id="segment">'+['Вся база','Интересовались темой'].map(n=>'<option '+(n===s.segment?'selected':'')+'>'+n+'</option>').join('')+'</select></label><div class="two"><label class="field">Дата отправки<input id="when" type="date" required value="'+s.when+'"></label><label class="field">Время, Москва<input id="time" type="time" required value="'+s.time+'"></label></div><label class="check"><input id="repeat" type="checkbox" '+(s.repeat?'checked':'')+'>Напомнить через неделю</label><p class="hint" id="repeat-date">Предложение · '+dateLabel(weekLater(s.when))+'</p><button class="btn primary">Проверить рассылку</button></form><section class="mailpaper" aria-label="Предпросмотр письма">'+letter(s,p)+'</section></div>'}
function plan(s,p){return pageHead('Проверка рассылки')+'<section class="card simple"><h2>'+esc(s.subject)+'</h2><dl class="details"><dt>База</dt><dd>'+esc(s.base||'База ФКС-Центра')+'</dd><dt>Сегмент</dt><dd>'+esc(s.segment)+'</dd><dt>Отправка</dt><dd>'+dateLabel(s.when)+' · '+s.time+' МСК</dd><dt>Напоминание</dt><dd>'+(s.repeat?dateLabel(weekLater(s.when))+' · '+s.time+' МСК':'Выключено')+'</dd><dt>Кнопка письма</dt><dd><a class="textlink" href="'+url('sale')+'">Купить запись</a></dd></dl><div class="btn-row2">'+link('mail','Изменить')+link('scheduled','Запланировать',true)+'</div></section>'}
function renderSale(s,p){
 const sale=document.createElement('div');sale.className='sale';sale.innerHTML=p.sale;
 const site=previous==='catalog'?catalogSite:sites.indexOf(s.sites[0]);if(site>0){const style=sale.querySelector('style');style.textContent=siteStyles[site];sale.querySelector('.na-program').dataset.site=['fks','ecpk','argentum'][site];
 const w=document.createTreeWalker(sale,NodeFilter.SHOW_TEXT);let t;while(t=w.nextNode()){if(!t.parentElement.closest('style,script'))t.nodeValue=t.nodeValue.replaceAll('ФКС-Центра',site===1?'ЕЦПК':'Аргентума')}}
 const walker=document.createTreeWalker(sale,NodeFilter.SHOW_TEXT);let n;
 while(n=walker.nextNode()){if(n.parentElement.closest('style,script'))continue;n.nodeValue=n.nodeValue.replace(new RegExp(programs[index].price.toLocaleString('ru-RU').replace(/\s/g,'[ \\u00a0\\u202f]?')+'(?=[ \\u00a0\\u202f]*(?:₽|руб))','g'),s.price.toLocaleString('ru-RU')).replace(/30[\s\u00a0]+дней/g,dayLabel(s.days))}
 if(s.frame){const fg=sale.querySelector('.na-rp-fg');if(fg){fg.src=s.frame;fg.className='na-rp-img';sale.querySelector('.na-rp-bg')?.remove();fg.parentElement.classList.remove('na-rp-lec')}}
 sale.querySelectorAll('a').forEach(a=>{const h=a.getAttribute('href');a.onclick=e=>{e.preventDefault();const target=h.startsWith('#')?sale.querySelector('[id="'+CSS.escape(h.slice(1))+'"]'):null;if(target)target.scrollIntoView({behavior:'smooth'});else buy()}});
 sale.querySelector('.na-rp')?.addEventListener('click',()=>message('Запись семинара','Полная запись доступна после оплаты.'));
 return sale;
}
function buy(){message('Заявка на запись','На сайте здесь откроется форма «Выставить счёт».')}
function bind(s){
 const el=id=>document.getElementById(id);
 if(['draft','published','scheduled','sent'].includes(current))rowStates[index]=current;
 document.querySelectorAll('[data-catalog]').forEach(a=>a.onclick=()=>{catalogSite=Number(a.dataset.catalog)});
 if(el('search')){const filter=()=>{let count=0;for(const r of document.querySelectorAll('#rows .record')){const val=el('status').value;r.hidden=!r.dataset.title.includes(el('search').value.trim().toLowerCase())||Boolean(val&&(val==='pub'?!['sent','scheduled','published'].includes(r.dataset.state):r.dataset.state!==val));if(!r.hidden)count++}el('nomatch').hidden=!!count};el('search').oninput=filter;el('status').onchange=filter}
 if(el('next'))el('next').onclick=()=>{chosen=Number(document.querySelector('input[name=source]:checked').value);go('setup',chosen)};
 if(el('settings')){
   let frame=s.frame;
   el('frame').onchange=e=>{const f=e.target.files[0];if(!f||!f.type.startsWith('image/'))return;frame=URL.createObjectURL(f);el('thumb').src=frame;el('framehint').textContent='Выбран свой кадр'};
   el('settings').onsubmit=e=>{e.preventDefault();const selected=[...document.querySelectorAll('input[name=site]:checked')].map(n=>n.value);if(!selected.length){el('invalid').textContent='Выберите хотя бы один сайт.';return}Object.assign(s,{price:Number(el('price').value),days:Number(el('days').value),sites:selected,frame});s.pre='Видеозапись. '+programs[index].speaker+'. Доступ на '+dayLabel(s.days)+'.';go('draft')};
 }
 if(el('mailform')){
   const save=()=>{for(const k of ['subject','pre','base','segment','when','time'])if(el(k).value||!['when','time'].includes(k))s[k]=el(k).value;s.repeat=el('repeat').checked;el('subj-preview').textContent=s.subject;el('pre-preview').textContent=s.pre;el('repeat-date').textContent='Предложение · '+dateLabel(weekLater(s.when))};
   el('mailform').oninput=save;el('mailform').onsubmit=e=>{e.preventDefault();save();go('plan')};
 }
 if(el('buy'))el('buy').onclick=buy;
}
function draw(){
 const [route,i]=location.hash.slice(1).split('~');previous=current;current=Object.hasOwn(screens,route)?route:'list';index=/^[012]$/.test(i||'')?Number(i):0;select.value=current;
 const s=states[index],p=programs[index];document.title=screens[current]+' · Семинары в записи';
 if(current==='sale')view.replaceChildren(renderSale(s,p));
 else if(current==='catalog'){
    view.innerHTML=catalogs[catalogSite];view.querySelector('.edition')?.remove();
    view.querySelectorAll('article.event').forEach(row=>{const route=row.querySelector('h3 a')?.hash||'';const i=Number(route.split('~')[1]||0);if(rowStates[i]==='draft'||!states[i].sites.includes(sites[catalogSite]))row.remove()});
    const buttons=[...view.querySelectorAll('[data-topic-btn]')];
    function filter(topic){const cards=[...view.querySelectorAll('.event')];cards.forEach(c=>c.hidden=topic!=='all'&&c.dataset.topic!==topic);const count=cards.filter(c=>!c.hidden).length;view.querySelector('#zp-count').textContent='Записей: '+count;view.querySelector('#zp-none').hidden=cards.length>0;view.querySelector('#zp-topic').hidden=count>0||cards.length===0;buttons.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.topicBtn===topic)))}
    filter('all');buttons.forEach(b=>b.onclick=()=>filter(b.dataset.topicBtn));view.querySelector('#zp-reset').onclick=()=>filter('all');
    view.querySelectorAll('[href="#order"]').forEach(a=>a.onclick=e=>{e.preventDefault();buy()});
 }
 else{const body=current==='manage'?manage():current==='choose'?choose():current==='setup'?setup(s,p):current==='mail'?mail(s,p):current==='plan'?plan(s,p):['empty','all','list'].includes(current)?listPage(current==='empty',current==='all'):statePage(s,p);
 view.innerHTML='<div class="app">'+rail()+'<main class="app-col"><div class="content">'+body+'</div></main></div>';bind(s)}
 window.scrollTo(0,0);
}
window.addEventListener('hashchange',draw);draw();
