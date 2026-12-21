(()=>{
'use strict';
const $=id=>document.getElementById(id),all=sel=>Array.from(document.querySelectorAll(sel)),reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
const money=x=>x.toLocaleString('ru-RU')+' ₽';
const packs=[
 ['Экспертная книга',449000,'expert.jpg',['100 книг в твёрдом переплёте','Формат А5, до 120 000 знаков','До 10 иллюстраций или схем','Авторская обложка и PDF']],
 ['Авторское издание',600000,'atelier.jpg',['100 книг в твёрдом переплёте','До 160 000 знаков и 20 иллюстраций','Тиснение фольгой на обложке','Закладка с QR-кодом и сайт книги']],
 ['Коллекционное издание',900000,'gift.jpg',['100 книг в твёрдом переплёте','До 180 000 знаков и 20 иллюстраций','Тканевый переплёт и 10 футляров','Аудиокнига, сайт и фотосессия']]
];
const crew=[
 ['Литературный автор','Редактор выстраивает главы и убирает повторы','Корректор вычитывает готовый макет'],
 ['Автор деловой литературы','Ведущий редактор разбирает с вами методику и примеры','Корректор проверяет рукопись и вёрстку'],
 ['Шеф-редактор лично','Второй редактор сверяет факты, цифры и логику глав','Корректор проверяет рукопись, вёрстку и печатную пробу']
];
const folios=['Свой<br>курс','Дело<br>жизни','Мосты<br>между нами'];
const roles=['Кто пишет','Редактура','Корректура'];
const more=[
 ['Фотосессия автора',30000,[2],'Снимем портреты для обложки, разворота об авторе и анонсов.'],
 ['Сайт книги',45000,[1,2],'Страница с отрывком, рассказом об авторе и ссылками на книгу.'],
 ['Видеообращение автора',35000,[],'Запишем ваше приветствие. Читатель наведёт камеру на QR-код в книге и увидит вас.'],
 ['Ваша книга в аудио',60000,[2],'Подберём голос цифрового диктора, проверим ударения и разделим запись на главы.'],
 ['Перевод на иностранный язык',70000,[],'Переведём текст на один согласованный язык. Редактор-носитель проверит смысл и естественность речи.']
];
let priced=false,pack=0,clock=0,seenDemo=false,route='home';
const selected=new Set();
$('format').innerHTML+=packs.map(([name,price],i)=>`<option value="${i}">${name} · ${money(price)}</option>`).join('');
$('offers').innerHTML=packs.map(([title,cost,img,items],i)=>`<article>
 <div class="volume"><div class="cloth v${i}" aria-hidden="true">${folios[i]}</div></div>
 <h3>${title}</h3><strong>${money(cost)}</strong>
 <ul>${items.map(x=>'<li>'+x+'</li>').join('')}</ul>
 ${crew[i].map((line,j)=>`<p><small>${roles[j]}</small>${line}</p>`).join('')}
 <button class="offer" aria-pressed="false" aria-label="Выбрать формат «${title}»">Выбрать формат</button></article>`).join('');
$('compare').onclick=()=>{
 const table=$('offers').classList.toggle('table');
 $('compare').setAttribute('aria-pressed',String(table));
 $('compare').textContent=table?'Показать карточки':'Сравнить в таблице';
};
$('format').onchange=()=>{
 priced=$('format').value!=='';
 pack=Number($('format').value);estimate();
};
$('options').innerHTML=more.map(([name,cost,inc,detail])=>'<label><input type="checkbox"><div><b>'+name+'</b><small>'+detail+'</small></div><span></span></label>').join('');
const picks=all('.offer'),opts=all('#options input');
function estimate(){
 const add=more.filter((m,i)=>selected.has(i)&&!m[2].includes(pack)),sum=add.reduce((v,m)=>v+m[1],packs[pack][1]);
 const name=packs[pack][0],d=window.bookData||{};
 const personal=seenDemo?[d.title?'«'+d.title+'»':'',d.author,d.style].filter(Boolean).join(' · '):'';
 $('summaryName').textContent=(personal?personal+' / ':'')+name;
 $('total').textContent=money(sum);$('packageGo').textContent=priced?'Обсудить издание за '+money(sum)+' ↗':'Получить консультацию бесплатно ↗';
 $('online').textContent='Предварительная стоимость. '+($('pitch').checked?'Переговоры и доставка оплачиваются отдельно.':'Без доставки.');
 $('fromDemo').textContent=(personal?personal+'. ':'')+'В каждом издании 100 экземпляров в твёрдом переплёте. В цену входят до 10 часов встреч с редактором и три раунда правок.';
 $('format').value=priced?String(pack):'';
 picks.forEach((b,i)=>{b.setAttribute('aria-pressed',String(priced&&i===pack));b.textContent=priced&&i===pack?'Выбрано':'Выбрать формат';});
 opts.forEach((b,i)=>{const included=more[i][2].includes(pack);b.disabled=included;b.checked=included||selected.has(i);b.parentElement.querySelector('span').textContent=included?'Включено':'+ '+money(more[i][1])});
 $('ready').hidden=true;$('fields').hidden=false;
 {
  $('chosen').hidden=!priced;
  $('chosen').textContent=priced?name+' · 100 экз. · '+money(sum):'';
 }
 return [personal,name+' · '+money(packs[pack][1]),...crew[pack].map((t,i)=>roles[i]+": "+t),...packs[pack][3],'Подача электронной версии в подарок',...add.map(m=>m[0]+' · '+money(m[1])),$('pitch').checked?'Прошу отдельно рассчитать переговоры с издательствами и сетями.':'','Стоимость проекта '+money(sum),'Срок стандартного издания: 3 месяца. Консультация бесплатная.','Расчёт предварительный. Доставка и нестандартные работы оплачиваются отдельно.'].filter(Boolean).join('\n');
}
picks.forEach((b,i)=>b.onclick=()=>{priced=true;pack=i;estimate();if(route==='home')goToPage('#start');else $('calc').scrollIntoView?.({block:'start',behavior:reduced?'instant':'smooth'})});
opts.forEach((b,i)=>b.onchange=()=>{priced=true;if(b.checked)selected.add(i);else selected.delete(i);estimate()});
$('pitch').onchange=()=>{priced=true;estimate()};
function download(name,t){const link=document.createElement('a');link.download=name+'.txt';const url=URL.createObjectURL(new Blob(['\ufeff',t],{type:'text/plain;charset=utf-8'}));link.href=url;document.body.append(link);link.click();link.remove();setTimeout(()=>URL.revokeObjectURL(url),12000)}
$('save').onclick=()=>download('Расчёт издания',estimate());
$('request').onsubmit=e=>{
 e.preventDefault();const quote=estimate();
 $('draft').value=['Здравствуйте! Хочу получить бесплатную консультацию по изданию книги.', 'Меня зовут '+$('person').value.trim()+'. Мой контакт: '+$('contact').value.trim(),$('interview').value?'Формат интервью: '+$('interview').value.toLowerCase()+'.':'',$('idea').value.trim(),priced?quote:['Помогите выбрать формат',...(seenDemo?[window.bookData.title,window.bookData.author,window.bookData.style]:[])].filter(Boolean).join(' · ')].filter(Boolean).join('\n\n');
 $('fields').hidden=true;$('ready').hidden=false;$('status').textContent='Черновик готов. Заявка не отправлена.';
};
$('request').oninput=()=>{$('ready').hidden=true;$('fields').hidden=false};
$('dl').onclick=()=>download('Заявка в бюро',$('draft').value);
$('copy').onclick=async()=>{try{await navigator.clipboard.writeText($('draft').value);$('status').textContent='Скопировано. Письмо можно вставить в мессенджер.'}catch{$('draft').select();$('status').textContent='Скопируйте выделенный текст.'}};
const term=bookTerm(new Date()).days; $('duration').textContent=term; $('days').max=term;
const phases=[
 [1,'Замысел','hands.jpg','До встречи читаем ваши заметки, выступления и Telegram-канал. На интервью находим главную мысль и намечаем оглавление.','Расскажите, кому вы хотите вручить книгу.'],
 [11,'Первая глава','window.jpg','Разбираем одну историю по минутам. Пишем главу, в которой слышны ваши слова, юмор и интонация.','Прочитайте главу. Если голос чужой, сменим автора или остановимся.'],
 [24,'Рукопись','expert.jpg','Пишем главы по интервью. Собираем примеры, проверяем цифры и выносим практические приёмы в отдельные врезки.','Сверьте факты и пришлите замечания к тексту.'],
 [61,'Дизайн','album.jpg','Покажем обложки, сверстаем развороты, подготовим иллюстрации и подписи. Корректор вычитает макет.','Выберите обложку и утвердите развороты.'],
 [71,'Бумага и переплёт','press.jpg','Вместе с типографией проверяем бумагу, качество фотографий и пробный оттиск. Уточняем отделку перед печатью всего тиража.','Утвердите пробный экземпляр.'],
 [77,'Печать тиража','atelier.jpg','Собираем переплёт, проверяем корешки и углы, упаковываем книги. К концу третьего месяца тираж готов к отправке.','Осталось решить, кому вы подпишете первый экземпляр.']
];
const range=i=>'с '+phases[i][0]+' по '+(phases[i+1]?phases[i+1][0]-1:term)+' день';
document.querySelector('.mk-scale span:last-child').textContent='день '+term;
$('phases').innerHTML=phases.map(([start,t,img,work,client],i)=>'<li><button type="button" aria-pressed="false"><span class="mk-when">'+range(i)+'</span><span class="mk-name">'+t+'</span><span class="mk-what"><span>'+work+'</span><span class="mk-you"><b>Ваша часть.</b> '+client+'</span></span></button></li>').join('');
const stepBtns=all('#phases button');let current=-1;
function day(n){
 const r=$('days');r.value=n;r.style.setProperty('--p',((n-1)/(term-1)*100)+'%');$('day').textContent=n;const k=phases.filter(v=>v[0]<=n).length-1;
 if(k===current)return;current=k;
 stepBtns.forEach((b,i)=>{b.setAttribute('aria-pressed',String(i===k));b.classList.toggle('done',i<k)});
 $('prev').disabled=k===0;$('next').disabled=k===phases.length-1;
}
$('prev').onclick=()=>{day(phases[Math.max(0,current-1)][0]);pause()};
$('next').onclick=()=>{day(phases[Math.min(phases.length-1,current+1)][0]);pause()};
function pause(){clearInterval(clock);clock=0;$('play').textContent=+$('days').value===term?'Заново':'Весь путь'}
stepBtns.forEach((b,i)=>b.onclick=()=>{day(phases[i][0]);pause()});
$('days').oninput=e=>{day(+e.target.value);pause()};
$('play').onclick=()=>{if(clock)return pause();if(+$('days').value===term)day(1);$('play').textContent='Пауза';clock=setInterval(()=>{let n=+$('days').value+1;day(n);if(n>=term)pause()},reduced?60:140)};
day(1);
function toggle(on){$('navList').classList.toggle('open',on);$('navToggle').setAttribute('aria-expanded',String(on));document.documentElement.classList.toggle('navOpen',on)}
$('navToggle').onclick=()=>toggle(!$('navList').classList.contains('open'));
document.addEventListener('keydown',e=>{if(e.key==='Escape')toggle(false)});
if('scrollRestoration' in history)history.scrollRestoration='manual';
function navigate(){
 const hash=location.hash.slice(1)||'home';
 const example=['reese','family','business','events','rome','custom','pets'].includes(hash);
 if(example){window.applyExample(hash);seenDemo=true}
 route=['founder','story'].includes(hash)?'about':example?'demo':['trial','booking','order'].includes(hash)?'start':['demo','price','about','story','start','founder','mine'].includes(hash)?hash:'home';
 if(route==='price')priced=true;
 pause();document.body.dataset.route=route;
 all('[data-page]').forEach(n=>n.hidden=!n.dataset.page.split(' ').includes(route));
 all('#masthead .mh-nav a:not(.mh-btn)').forEach(n=>{
   const selected=n.hash==='#'+route||(n.hash==='#process'&&location.hash==='#process');
   n.classList.toggle('active',selected&&(route!=='home'||n.hash==='#process'));
   if(selected)n.setAttribute('aria-current','page');else n.removeAttribute('aria-current');
 });
 document.title=({mine:'Курс: Моя книга',home:'Книга за 3 месяца',founder:'Слово основательницы',about:'Об основательнице',price:'Форматы издания',process:'План на 3 месяца',start:'Бесплатная консультация',demo:'Конструктор обложек'})[route]+' · Бюро авторской книги';
 const d=window.bookData||{};
 if(seenDemo&&d.author&&document.getElementById('bk-author').dataset.typed&&!$('person').dataset.changed)$('person').value=d.author;

 $('chosen').textContent=priced?packs[pack][0]+' · 100 экз. · '+$('total').textContent:'';
 $('chosen').hidden=!priced;
 $('ready').hidden=true;$('fields').hidden=false;
 if(route==='start'||route==='home'){
   const picture=$('proofImg');picture.hidden=!seenDemo;
   picture.previousElementSibling.style.display=seenDemo?'none':'';
   if(seenDemo){try{picture.src=document.querySelector('.bk-face').toDataURL('image/jpeg',.91)}catch{picture.hidden=true;picture.previousElementSibling.style.display=''}}
 }
 estimate();toggle(false);window.scrollTo(0,0);if(hash==='process')requestAnimationFrame(()=>$('kak').scrollIntoView({block:'start'}));window.dispatchEvent(new Event('bureauRoute'));
}
$('person').oninput=()=>$('person').dataset.changed=1;
document.querySelector('.try').onclick=()=>{priced=true};
all('#pricing a[href="#start"]').forEach(a=>a.addEventListener('click',()=>priced=true));
$('demo').addEventListener('input',()=>{seenDemo=true;estimate()});
$('bk-author').addEventListener('input',e=>e.target.dataset.typed=1);
$('demo').addEventListener('click',e=>{if(e.target.closest('button,.sample'))seenDemo=true;estimate()});
document.addEventListener('click',e=>{
 if(!e.target.closest('#navToggle,.mh-label,.mh-sheetFoot p'))toggle(false);
 const a=e.target.closest('a[href^="#"]');
 if(!a||e.defaultPrevented||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||e.button!==0)return;
 e.preventDefault();goToPage(a.hash);
});
function transition(){
 const switchPage=()=>{
  navigate();
  const heading=document.querySelector('main [data-page]:not([hidden]) :is(h1,h2)');
  if(heading){heading.tabIndex=-1;heading.focus({preventScroll:true})}
 };
 if(!reduced&&document.startViewTransition)document.startViewTransition(switchPage);
 else{
  switchPage();
  if(!reduced)document.querySelector('main').animate?.([{opacity:.25,transform:'translateY(12px)'},{opacity:1,transform:'none'}],{duration:340,easing:'ease-out'});
 }
}
function goToPage(hash){
 if(hash==='#process'&&route==='home'){toggle(false);if(location.hash!==hash)history.pushState(null,'',hash);$('kak').scrollIntoView({block:'start',behavior:reduced?'instant':'smooth'});return}
 if(hash===location.hash){toggle(false);window.scrollTo({top:0,behavior:reduced?'instant':'smooth'});return}
 history.pushState(null,'',hash);transition();
}
window.addEventListener('hashchange',transition);
navigate();
})();
