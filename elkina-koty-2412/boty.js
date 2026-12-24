(function(){
'use strict';
var blok=document.getElementById('boty');if(!blok||blok.dataset.gotov)return;blok.dataset.gotov='1';
var q=function(s,k){return(k||blok).querySelector(s)},qq=function(s,k){return[].slice.call((k||blok).querySelectorAll(s))};
var scena=q('.bt-scena'),tel=q('.bt-tel'),ek=q('.bt-ek'),lenta=q('.bt-lenta'),pole=q('.bt-pole span'),otpr=q('.bt-otpr'),klav=q('.bt-klav'),palec=q('.bt-palec'),dok=q('.bt-dok'),emo=q('.bt-emo'),salut=q('.bt-salut'),zhiv=q('.bt-zhiv'),svet=q('.bt-svet'),taby=qq('.bt-tab'),knP=q('[data-d=pauza]'),knR=q('[data-d=povtor]');
var img=q('[data-koren]').getAttribute('src').replace(/[^/]*$/,'');
/* выбранный набор и роль картинки по сцене */
var URLP=new URLSearchParams(location.search),V=/^[1-7]$/.test(URLP.get('v'))?+URLP.get('v'):1;
var ROLI={kp:'kp',smeta:'kp',publ:'kp',dogovor:'dogovor',nalog:'nalog',otchet:'nalog',zayavka:'zayavka',otklik:'zayavka'};
function put(r){return img+'v'+V+'-'+r+'.webp'}
var tiho=matchMedia('(prefers-reduced-motion:reduce)').matches,uzko=matchMedia('(max-width:760px)');
var N='&nbsp;';

/* ---------- документы ---------- */
function I(f,a){return'<img src="'+img+f+'" alt="'+(a||'')+'" decoding="async">'}
function kot(u){return '<img src="'+put({telefon:'zayavka',chek:'nalog',boss:'nalog'}[u])+'" alt="" decoding="async">'}
function rub(n){return Math.round(n).toString().replace(/\B(?=(\d{3})+$)/g,' ')+' ₽'}
var ban='<div class="bt-ban"><b>Формула 1</b><i>Ф1</i></div>';
/* смета: из этих строк бот считает сумму прямо на экране */
var USL=[['Площадка',100000],['Банкет, 100 гостей',500000],['Ведущий',60000],['Диджей и звук',40000],['Логистика',20000]];
function stroki(a){return a.map(function(x){return'<div class="bt-str"><span>'+x[0]+'</span><b>'+x[1]+'</b></div>'}).join('')}
function polosy(a){return'<div class="bt-pl">'+a.map(function(x){return'<span>'+x[0]+'</span><b>'+x[1]+'</b><i style="--w:'+x[2]+'%"></i>'}).join('')+'</div>'}
var zv='<svg viewBox="0 0 24 24" class="KL"><path d="M12 1.800l3.100 6.600 7.200.9-5.300 5 1.400 7.100L12 17.900l-6.400 3.500L7 14.300l-5.300-5 7.200-.9z"/></svg>';
var DOK={
kp:['<div class="bt-l bt-kp">'+ban+'<div class="bt-kz">Коммерческое предложение</div><div class="bt-foto">'+I('f-kachayut.webp','Победительницу гонки качают на руках')+'<p>Команды сами строят болиды и'+N+'выходят на'+N+'старт</p></div><div class="bt-polya"><div><small>Участники</small><b>100 человек</b></div><div><small>Длительность</small><b>2,5 часа</b></div><div><small>Менеджер</small><b>Анна</b></div></div><div class="bt-chip">Включено в'+N+'стоимость</div><div class="bt-dva"><div class="bt-kk"><b>Гонки на'+N+'болидах</b><p>Постройка, заезды по'+N+'трассе, награждение чемпионов</p></div><div class="bt-kk"><b>Команда площадки</b><p>Куратор, ведущий и'+N+'4'+N+'инструктора</p></div></div></div>',
'<div class="bt-l bt-kp">'+ban+'<div class="bt-cena"><small>Итого за'+N+'100'+N+'участников</small><strong data-sch="352000">352 000 ₽</strong><span>с'+N+'логистикой и'+N+'налогом</span></div><div class="bt-tab2"><div>Программа<b>300 000 ₽</b></div><div>Логистика<b>20 000 ₽</b></div><div>Налог 10%<b>32 000 ₽</b></div><div class="bt-it">Итого<b>352 000 ₽</b></div></div><div class="bt-dva"><div class="bt-kk"><b>Бонусы</b><p>Медали с'+N+'гравировкой, шампанское, фотосессия с'+N+'болидами</p></div><div class="bt-kk"><b>Отдельно</b><p>Звук, аренда площадки, мерч для'+N+'участников</p></div></div></div>',
'<div class="bt-l bt-kp">'+ban+'<div class="bt-kz">Как это выглядит</div><div class="bt-gal"><span class="bt-sh">'+I('f-start.webp','Болиды на старте')+'</span><span>'+I('f-tolkayut.webp','Команда толкает свой болид')+'</span><span>'+I('f-pobeda.webp','Награждение победителей')+'</span><span class="bt-sh">'+I('f-nejro.webp','Команда рисует картину с нейросетью')+'<p>Ещё вариант: Нейрогалерея, картины с'+N+'нейросетью</p></span></div><div class="bt-men"><b>Менеджер Анна</b><span>Написать</span></div></div>'],
dogovor:['<div class="bt-l">'+I('dogovor.webp','Договор № 1 на оказание услуг')+'</div>',
'<div class="bt-l bt-sch"><table><tr><td>ИНН 0000000000</td><td>Счёт получателя 00000</td></tr><tr><td>ИП Пример</td><td>АО «Банк Пример»</td></tr></table><div class="bt-bz">Счёт № 1</div><p>Плательщик: <b>ООО «Пример»</b><br>Мероприятие 20 декабря, Лофт «Пример»</p><table><tr><td>Организация мероприятия по'+N+'договору №'+N+'1</td><td class="bt-r">352 000 ₽</td></tr></table><div class="bt-vs">К оплате<b data-sch="352000">352 000 ₽</b></div></div>'],
smeta:['<div class="bt-l bt-kp bt-korp"><div class="bt-ban"><b>Корпоратив «Пример»</b><i>К</i></div><div class="bt-cena"><small>Итого за'+N+'100'+N+'гостей</small><strong data-sch="792000">792 000 ₽</strong><span>с'+N+'логистикой и'+N+'налогом</span></div><div class="bt-polya"><div><small>Дата</small><b>20 декабря</b></div><div><small>Длительность</small><b>5 часов</b></div><div><small>Площадка</small><b>Лофт «Пример»</b></div></div><div class="bt-tab2">'+[['Площадка','100 000 ₽'],['Банкет, 100 × 5 000 ₽','500 000 ₽'],['Ведущий','60 000 ₽'],['Диджей и звук','40 000 ₽'],['Логистика','20 000 ₽'],['Налог 10%','72 000 ₽']].map(function(r){return'<div>'+r[0]+'<b>'+r[1]+'</b></div>'}).join('')+'<div class="bt-it">Итого<b>792 000 ₽</b></div></div></div>',
'<div class="bt-l bt-xl"><div class="bt-ban"><b>Смета корпоратива</b></div><div class="bt-fx"><i>fx</i>=СУММ(D2:D7)</div><table><tr><td></td><td>A</td><td>B</td><td>C</td><td>D</td></tr>'+[['Услуга','Кол-во','Цена','Сумма'],['Площадка','1','100 000','100 000'],['Банкет','100','5 000','500 000'],['Ведущий','1','60 000','60 000'],['Диджей и звук','1','40 000','40 000'],['Логистика','1','20 000','20 000'],['Налог 10%','1','72 000','72 000'],['Итого','','','792 000']].map(function(r,i){return'<tr'+(i==7?' class="bt-itr"':'')+'><td>'+(i+1)+'</td><td>'+r[0]+'</td>'+r.slice(1).map(function(c){return'<td class="bt-r">'+c+'</td>'}).join('')+'</tr>'}).join('')+'</table></div>'],
zayavka:['<div class="bt-l bt-k"><div class="bt-kv">'+kot('telefon')+'<div><strong>Новый лид</strong><span>Заявка с'+N+'сайта, уже у'+N+'менеджера</span></div></div><div class="bt-ogr">100-200</div><p>гостей на'+N+'тимбилдинг</p>'+stroki([['Программа','Тимбилдинг'],['Когда','Через 1-2 месяца'],['Источник','Сайт'],['Контакт','Получен в'+N+'один тап']])+'</div>'],
otklik:['<div class="bt-l bt-k"><div class="bt-kv"><div class="bt-krug"><svg viewBox="0 0 44 44"><g transform="scale(.44)"><circle cx="50" cy="50" r="42" pathLength="100"/><circle class="bt-duga" cx="50" cy="50" r="42" pathLength="100" style="stroke-dashoffset:20"/></g></svg><b>8/10</b></div><div><strong>Кандидат'+N+'А</strong><span>Менеджер по'+N+'продажам, приоритет'+N+'A</span></div></div><div style="height:2em"></div>'+stroki([['Опыт','3 года'],['Ожидания','100 000 ₽']])+'<p class="bt-pz">Приглашение отправлено. Время интервью:</p><div class="bt-vr">'+['10:00','11:00','12:00','13:00','14:00','15:00','16:00','17:00','18:00','19:00'].map(function(x){return'<span'+(x=='10:00'||x=='14:00'?' class="bt-da"':'')+'>'+x+'</span>'}).join('')+'</div></div>'],
nalog:['<div class="bt-l bt-k"><div class="bt-kv"><div><strong>Платёжка готова</strong><span>Единый налоговый платёж</span></div></div><div class="bt-ogr" data-sch="10000">10 000 ₽</div><p>взносы за'+N+'сотрудников</p>'+stroki([['Плательщик','ИП «Пример»'],['Получатель','Казначейство России (ФНС)'],['Назначение','Единый налоговый платёж']])+'</div>',
'<div class="bt-l bt-k"><div class="bt-kv">'+kot('chek')+'<div><strong>Налоговый календарь</strong><span>Бот напомнит сам</span></div></div><div class="bt-mes"><div><b>Январь</b><strong>40 000 ₽</strong><span>до 28 января</span></div><div><b>Февраль</b><strong>30 000 ₽</strong><span>до 1 марта</span></div><div><b>Апрель</b><strong>50 000 ₽</strong><span>до 28 апреля</span></div></div><p class="bt-pz">Напоминания: за'+N+'месяц, за'+N+'2'+N+'недели, за'+N+'неделю и'+N+'в'+N+'день срока</p></div>'],
otchet:['<div class="bt-l bt-k"><div class="bt-kv"><div><strong>Сайт за вчера</strong><span>20 декабря, воскресенье</span></div></div><div class="bt-ogr" data-sch="100">100</div><p>визитов, на'+N+'10 больше, чем позавчера</p>'+polosy([['Поиск без рекламы','40',100],['Реклама','30',75],['Ссылки с других сайтов','20',50],['Нейросети','10',25]])+'</div>',
'<div class="bt-l bt-k"><div class="bt-kv">'+kot('boss')+'<div><strong>Неделя к'+N+'неделе</strong><span>Заявок с'+N+'телефоном: 10, было'+N+'9</span></div></div><div style="height:1em"></div>'+polosy([['Поиск','120, +20%',100],['Реклама','80, -11%',67],['Ссылки','40, +60%',33],['Нейросети','30, +50%',25]])+'</div>'],
publ:['<div class="bt-l bt-k"><div class="bt-kv"><div><strong>Оценка записана</strong><span>Материал №'+N+'1, example.com</span></div></div><div class="bt-st">'+I('f-pobeda.webp')+'<div><b>Как выбрать формат тимбилдинга</b></div></div><div class="bt-zv">'+[1,1,1,1,0].map(function(x){return zv.replace('KL',x?'bt-da':'')}).join('')+'</div><p class="bt-cit">Заход живой, концовка слабая</p></div>']
};

/* ---------- сценарии: j пишу я, t моё нажатие, jf мой файл, b бот, g галочки со счётом, k кнопки (n нажата), f файлы бота ---------- */
var SC={
kp:{bot:'Бот КП',z:'КП',cv:['#ff4d2e','#ff2e88','#8a1fff','#4a0fb0'],e:['noutbuk','boss','shok'],s:[
 {j:'КП на Формулу 1, 100 чел, 20 декабря, клиент Пример'},{b:'Логистика 20К, ок?'},{k:['ок'],n:0},{b:'Персональная скидка?'},{k:['Пропустить'],n:0},
 {b:'Итоговая стоимость:<br>300 000 + 20 000 + налог 32 000 = <b>352 000 ₽</b><br>Верно?'},{k:['Окей','Изменить'],w:2,n:0},{b:'Принял! Собираю КП…'},{f:[['PDF','КП Формула 1.pdf','Итого: 352 000 ₽']]}]},
dogovor:{bot:'Бот договоров',z:'Д',cv:['#1f7bff','#12b5d8','#5b2bff','#1c1a9a'],e:[],s:[
 {b:'Договор будет от ИП'+N+'Пример. Пришли карточку Заказчика: текстом, файлом или фото'},{jf:['DOC','Карточка заказчика.docx','']},
 {b:'Вот что распознал:<br><b>ООО «Пример»</b><br>ИНН: 0000000000<br>г. Пример, ул. Примерная, 1<br>АО «Банк Пример»<br>Генеральный директор<br><b>Всё верно?</b>'},{k:['Да','Изменить'],w:2,n:0},
 {b:'Дата мероприятия?'},{j:'20 декабря'},{b:'Место проведения?'},{j:'Лофт «Пример»'},{f:[['DOC','Договор 1 ООО «Пример».docx',''],['PDF','Счёт 1 ООО «Пример».pdf','']]}]},
smeta:{bot:'КП корпоратива',z:'К',cv:['#ff2e88','#ff7a1f','#c21fff','#6a0f9e'],e:['boss','shok','lapa'],s:[
 {b:'<b>Корпоратив «Пример»</b><br>20 декабря, 100 гостей, 5 часов. Отметь, что берём'},{g:USL},
 {b:'Правки пиши текстом или голосом: «убери диджея, гостей 150»'},{k:['Собрать КП'],n:0},{b:'Всё понял! Генерирую КП…'},{f:[['PDF','КП корпоратив, 20 декабря.pdf','Для клиента'],['XLS','Смета, 20 декабря.xlsx','Формулы живые']]}]},
zayavka:{bot:'Бот заявок',z:'З',cv:['#ff7a00','#ff2e6a','#7a2bff','#5a0fae'],e:['telefon','lapa','shok'],s:[
 {b:'Здравствуйте! Подберу формат и'+N+'рассчитаю смету за'+N+'минуту. Сколько человек планируете?'},{k:['до 50','50-100','100-200','200-400'],w:2,n:2},{t:'100-200'},
 {b:'Отлаженная логистика, яркая ярмарка. Когда планируете провести?'},{k:['В этом месяце','Через 1-2 месяца','Дата уже есть','Пока выбираем'],w:2,n:1},{t:'Через 1-2 месяца'},
 {b:'Отлично! Оставьте контакт: менеджер перезвонит, пришлёт смету и'+N+'программу.'},{k:['Оставить контакт'],n:0},{t:'Контакт отправлен'},{b:'Спасибо! Передал заявку менеджеру.',o:1}]},
otklik:{bot:'Бот найма',z:'Н',cv:['#ff2e9a','#ff6a3d','#4a35ff','#7a0f8e'],e:['kot-hr','lapa','boss'],s:[
 {b:'<b>Отклик 1 из 12</b><br>Менеджер по'+N+'продажам<br><br><b>Кандидат А</b><br>Опыт: 3 года<br>Ожидания: 100 000 ₽<br>Моя оценка: <b>8/10</b>, приоритет'+N+'A'},{k:['Пригласить','Анализ резюме'],w:2,n:0},
 {b:'Приглашение отправлено! Кандидат'+N+'А получил вводное сообщение.'},{b:'Отметь время сеансов: можно сразу несколько'},{k:['10:00','12:00','14:00','18:00'],w:4,n:[0,2]},{k:['Добавить выбранные (2)'],n:0},{b:'Готово, жду ответа кандидата.',o:1}]},
nalog:{bot:'Налоговый бот',z:'Н',cv:['#00a37a','#0a7bff','#3a2bff','#0f3a8e'],e:['chek','shok','boss'],s:[
 {j:'/start'},{b:'Я налоговый агент. Веду налоги ИП'+N+'«Пример» (УСН 6% + НДС 5%): считаю сам, напоминаю заранее, готовлю платёжки.'},{k:['Платёжка на 10 000 ₽','Весь календарь'],n:0},
 {b:'<b>Платёжка на 10 000 ₽</b><br>Взносы за сотрудников<br>Получатель: Казначейство России (ФНС)'},{f:[['PDF','Платёжка 10 000 ₽.pdf','Можно оплачивать']]}]},
otchet:{bot:'Отчёты по сайту',z:'О',cv:['#2b6bff','#00a8d8','#a02bff','#2a149a'],e:['spit','boss','lapa'],s:[
 {b:'<b>Сайт за вчера, 20.12</b><br><br>Визиты: <b>100</b> (+10)<br>Поиск без рекламы: 40, заявок 2<br>Реклама: 30<br>Ссылки с сайтов: 20<br>Нейросети: 10, заявок 1',p:1300},
 {b:'Переходы по кнопкам связи: 4<br>Telegram 2, Max 1, номер телефона 1'},{k:['Открыть отчёт'],n:0},{b:'Собрал наглядно, с'+N+'неделей для сравнения.',o:1}]},
publ:{bot:'Бот публикаций',z:'П',cv:['#ff3d6a','#ff9a1f','#6a2bff','#8a0f7a'],e:['shok','lapa','kot-hr'],s:[
 {b:'Доброе утро! Материалы прошлой недели на'+N+'оценку. Оцени каждый от'+N+'1 до'+N+'5.'},{b:'<b>№1</b> Как выбрать формат тимбилдинга<br>example.com<br><br><b>№2</b> Корпоратив на 100 человек<br>example.org'},
 {j:'№1 4 заход живой, концовка слабая'},{b:'Записал: №1, оценка 4, комментарий сохранил',o:1}]}
};
var PORYADOK=taby.map(function(t){return t.dataset.s});

/* ---------- часы съёмки: стоят на паузе и вне экрана ---------- */
var chas=0,posl=0,ochered=[],kadrId=0,pauza=tiho,vidno=false,tek=0,etap={ot:0,do_:0,t0:0},vsego=1,idetRolik=null;
function idet(){return vidno&&!pauza&&!document.hidden}
function zhdat(ms){return new Promise(function(r){ochered.push({t:chas+ms,r:r})})}
function kadr(ts){
  kadrId=0;var d=Math.min(ts-posl,250);posl=ts;chas+=d;
  for(var i=0;i<ochered.length;i++)if(ochered[i].t<=chas){var x=ochered.splice(i--,1)[0];x.r()}
  var p=Math.min(1,(etap.ot+Math.min(chas-etap.t0,etap.do_))/vsego);
  taby[tek].lastElementChild.style.transform='translateX('+(p*100-101)+'%)';
  if(idet())kadrId=requestAnimationFrame(kadr);
}
function hod(){
  var i=idet();
  scena.classList.toggle('bt-pauza',!i);
  if(scena.getAnimations)scena.getAnimations({subtree:true}).forEach(function(a){if(a.playState=='finished')return;i?a.playState=='paused'&&a.play():a.pause()});
  if(idetRolik)i?idetRolik.play().catch(function(){}):idetRolik.pause();
  knP.classList.toggle('bt-st0',pauza);knP.lastElementChild.textContent=pauza?'Пуск':'Пауза';
  if(i&&!kadrId){posl=performance.now();kadrId=requestAnimationFrame(kadr)}
}
function anim(el,k,o){var a=el.animate(k,o);if(!idet())a.pause();return a}

/* ---------- клавиатура ---------- */
var KL={};
['1234567890','йцукенгшщзхъ','фывапролджэ','ячсмитьбю.'].forEach(function(r){var d=document.createElement('div');d.className='bt-klr';r.split('').forEach(function(c){var s=document.createElement('span');s.textContent=c;KL[c]=s;d.appendChild(s)});klav.appendChild(d)});
(function(){var d=document.createElement('div');d.className='bt-klr';[',',' ','/'].forEach(function(c){var s=document.createElement('span');s.textContent=c==' '?'пробел':c;if(c==' ')s.className='bt-shir';KL[c]=s;d.appendChild(s)});klav.appendChild(d)})();

/* ---------- чат ---------- */
function dobav(kl,html,bystro){
  var e=document.createElement('div');e.className=kl;e.innerHTML=html;lenta.appendChild(e);
  if(!bystro){
    var h=e.offsetHeight+9,ya=/bt-ya/.test(kl);
    [].forEach.call(lenta.children,function(c){if(c!==e)anim(c,[{transform:'translateY('+h+'px)'},{transform:'none'}],{duration:380,easing:'cubic-bezier(.2,.8,.2,1)'})});
    anim(e,[{opacity:0,transform:'translateY(24px) scale(.7)',transformOrigin:ya?'100% 100%':'0 100%'},{opacity:1,transform:'none',transformOrigin:ya?'100% 100%':'0 100%'}],{duration:420,easing:'cubic-bezier(.2,1.500,.4,1)'});
  }
  while(lenta.children.length>14)lenta.firstChild.remove();
  return e;
}
function mesto(el){var x=el.offsetWidth/2,y=el.offsetHeight/2;while(el&&el!==ek){x+=el.offsetLeft;y+=el.offsetTop;el=el.offsetParent}return[x,y]}
function tyk(el){
  var p=mesto(el),k=function(dx,dy,s,o){return{transform:'translate('+(p[0]+dx)+'px,'+(p[1]+dy)+'px) scale('+s+')',opacity:o}};
  anim(palec,[k(70,110,1.300,0),Object.assign(k(8,12,1.150,1),{offset:.5}),Object.assign(k(0,0,.72,1),{offset:.68}),Object.assign(k(0,0,1.100,1),{offset:.82}),k(14,30,1.200,0)],{duration:1000,easing:'ease-out'});
}
function fajl(f){return'<u class="'+(f[0]=='XLS'?'bt-xls':'')+'">'+f[0]+'</u><div>'+f[1]+(f[2]?'<small>'+f[2]+'</small>':'')+'</div>'}
function knopki(s){var d=dobav('bt-knp',s.k.map(function(x){return'<button type="button" tabindex="-1">'+x+'</button>'}).join(''),s.bystro);d.style.setProperty('--k',s.w||1);return d}
function chitat(h){return Math.max(650,Math.min(2300,h.replace(/<[^>]*>|&nbsp;/g,' ').length*17))}
function dlit(s){
  if(s.j)return 650+s.j.length*46+650;
  if(s.t)return 500;if(s.jf)return 1100;
  if(s.b)return(s.p||750)+chitat(s.b);
  if(s.g)return 700+s.g.length*1150+1900;
  if(s.k)return 1300*[].concat(s.n).length;
  if(s.f)return 900+s.f.length*650;
  return 0;
}
/* галочки: сумма складывается из отмеченных строк, крупная копия идёт на сцене */
function dobezhat(e,k){
  var ot=+e.dataset.z||0,t0=chas;e.dataset.z=k;
  (function sh(){if(+e.dataset.z!==k)return;var p=Math.min(1,(chas-t0)/520);e.textContent=rub(ot+(k-ot)*(1-Math.pow(1-p,3)));if(p<1)zhdat(16).then(sh)})();
}
function strokaSmety(k,a,b,kl){
  var d=document.createElement('div');d.className='bt-zs '+(kl||'');d.innerHTML='<span>'+a+'</span><b>'+rub(b)+'</b>';k.appendChild(d);
  if(!tiho)anim(d,[{opacity:0,transform:'translateX(-60px) scale(.9)'},{opacity:1,transform:'none'}],{duration:460,easing:'cubic-bezier(.2,1.3,.4,1)'});
}
function spisok(g,bystro){
  var d=dobav('bt-m bt-gal2',g.map(function(x){return'<button type="button" tabindex="-1"><i><svg viewBox="0 0 24 24"><path d="M5 12.500l4.500 4.500L19 7.500"/></svg></i><span>'+x[0]+'</span><b>'+rub(x[1])+'</b></button>'}).join('')+'<div class="bt-su"><span>Сумма</span><b>0 ₽</b></div>',bystro);
  zhiv.innerHTML='<div class="bt-zss"></div><div class="bt-zi"><span>Сумма</span><b>0 ₽</b></div>';
  var kn=qq('button',d),su=q('.bt-su b',d),zi=q('.bt-zi b',zhiv),zs=q('.bt-zss',zhiv),o={kn:kn,sum:0};
  function vse(k){if(bystro){su.textContent=zi.textContent=rub(k)}else{dobezhat(su,k);dobezhat(zi,k)}}
  o.otm=function(i){if(kn[i].classList.contains('bt-da'))return;kn[i].classList.add('bt-da');o.sum+=g[i][1];strokaSmety(zs,g[i][0],g[i][1]);vse(o.sum)};
  o.nalog=function(){
    var n=o.sum*.1;strokaSmety(zs,'Налог 10%',n,'bt-zn');
    var e=document.createElement('div');e.className='bt-su bt-sn';e.innerHTML='<span>Налог 10%</span><b>'+rub(n)+'</b>';d.insertBefore(e,d.lastChild);
    d.lastChild.firstChild.textContent=q('.bt-zi span',zhiv).textContent='Итого';d.lastChild.classList.add('bt-vsyo');zhiv.classList.add('bt-vsyo');vse(o.sum+n);
  };
  return o;
}
var LIST=3300;
async function shag(s){
  if(s.j){
    scena.classList.add('bt-pish');await zhdat(600);
    for(var i=0;i<s.j.length;i++){
      var c=s.j[i],n=KL[c.toLowerCase()];pole.textContent+=c;
      if(n)n.classList.add('bt-nazh');await zhdat(34);if(n)n.classList.remove('bt-nazh');await zhdat(4);
    }
    await zhdat(180);tyk(otpr);await zhdat(660);otpr.classList.add('bt-nazh');
    pole.textContent='';dobav('bt-m bt-ya',s.j);scena.classList.remove('bt-pish');await zhdat(180);otpr.classList.remove('bt-nazh');
  }else if(s.t){dobav('bt-m bt-ya',s.t);await zhdat(500)}
  else if(s.jf){await zhdat(300);dobav('bt-m bt-ya bt-fl',fajl(s.jf));await zhdat(800)}
  else if(s.b){
    var t=dobav('bt-m bt-toch','<i></i><i></i><i></i>');await zhdat(s.p||750);t.remove();
    dobav('bt-m',s.b);await zhdat(chitat(s.b));
  }else if(s.k){
    var d=knopki(s),nn=[].concat(s.n);
    for(var a=0;a<nn.length;a++){
      var b=d.children[nn[a]];
      await new Promise(function(r){
        var x={t:chas+660,r:r};ochered.push({t:chas+250,r:function(){if(!x.vse)tyk(b)}});ochered.push(x);
        [].forEach.call(d.children,function(e){e.onclick=function(){if(x.vse)return;x.vse=1;var i=ochered.indexOf(x);if(i>=0)ochered.splice(i,1);if(pauza){pauza=false;hod()}r()}});
      });
      b.classList.add('bt-nazh');await zhdat(a<nn.length-1?300:520);
    }
  }else if(s.g){
    var o=spisok(s.g);scena.classList.add('bt-schitaet');await zhdat(700);
    for(var y=0;y<s.g.length;y++)await new Promise(function(r){
      var i=y,x={t:chas+640,r:r};if(o.kn[i].classList.contains('bt-da'))return r();
      ochered.push({t:chas+60,r:function(){if(!x.vse)tyk(o.kn[i])}});ochered.push(x);
      o.kn.forEach(function(e,m){e.onclick=function(){o.otm(m);if(m==i&&!x.vse){x.vse=1;var z=ochered.indexOf(x);if(z>=0)ochered.splice(z,1);r()}if(pauza){pauza=false;hod()}}});
    }).then(function(){o.otm(y);return zhdat(510)});
    o.kn.forEach(function(e){e.onclick=null});
    await zhdat(300);o.nalog();await zhdat(1600);
  }else if(s.f){
    var t2=dobav('bt-m bt-toch','<i></i><i></i><i></i>');await zhdat(800);t2.remove();
    for(var f=0;f<s.f.length;f++){dobav('bt-m bt-fl',fajl(s.f[f]));await zhdat(550)}
  }
}

/* ---------- документ и салют ---------- */
function polozhit(k){dok.innerHTML='<div class="bt-stopka">'+DOK[k].join('')+'</div>';qq('.bt-l',dok).forEach(function(l,i){l.dataset.p=Math.min(i,2)})}
function schet(l){
  qq('[data-sch]',l).forEach(function(e){
    var k=+e.dataset.sch,h=e.textContent,rub=/₽/.test(h),t0=chas;
    (function sh(){var p=Math.min(1,(chas-t0)/1100);p=1-Math.pow(1-p,3);e.textContent=p<1?Math.round(k*p).toString().replace(/\B(?=(\d{3})+$)/g,' ')+(rub?' ₽':''):h;if(p<1)zhdat(16).then(sh)})();
  });
  qq('.bt-pl i',l).forEach(function(e,i){anim(e,[{clipPath:'inset(0 100% 0 0)'},{clipPath:'inset(0 0 0 0)'}],{duration:900,delay:250+i*140,easing:'cubic-bezier(.2,.8,.2,1)',fill:'backwards'})});
  qq('.bt-zv svg,.bt-vr .bt-da',l).forEach(function(e,i){anim(e,[{transform:'scale(.3) rotate(-80deg)',opacity:0},{transform:'scale(1.250)',opacity:1},{transform:'none'}],{duration:620,delay:700+i*160,easing:'ease-out',fill:'backwards'})});
  qq('.bt-duga',l).forEach(function(e){anim(e,[{strokeDashoffset:100},{strokeDashoffset:20}],{duration:1300,delay:400,easing:'cubic-bezier(.2,.8,.2,1)',fill:'backwards'})});
}
function kotik(u){var m=new Image();m.alt='';m.decoding='async';m.src=put(ROLI[PORYADOK[tek]]);return m}
/* у каждого кота свой выход; петля живёт в css на картинке */
var VYHOD={
noutbuk:[[{transform:'translateY(110%)'},{transform:'translateY(-9%)',offset:.6},{transform:'none'}],900],
telefon:[[{transform:'translate(90%,60%) rotate(50deg)'},{transform:'translate(-6%,-5%) rotate(-9deg)',offset:.65},{transform:'none'}],1000],
'kot-hr':[[{transform:'translateY(110%) rotate(14deg)'},{transform:'translateY(38%) rotate(-7deg)',offset:.45},{transform:'translateY(38%) rotate(-7deg)',offset:.65},{transform:'none'}],1500],
chek:[[{transform:'translateX(120%)'},{transform:'translate(70%,-16%) rotate(7deg)',offset:.3},{transform:'translateX(38%)',offset:.55},{transform:'translate(14%,-14%) rotate(5deg)',offset:.78},{transform:'none'}],1300],
spit:[[{transform:'translateY(-260%) rotate(-24deg)',easing:'cubic-bezier(.6,0,.9,.5)'},{transform:'scale(1.180,.72)',offset:.55},{transform:'scale(.95,1.070)',offset:.75},{transform:'none'}],1100],
shok:[[{transform:'translateY(100%) scale(.4)'},{transform:'translateY(-14%) scale(1.150,1.200)',offset:.45},{transform:'scale(.95)',offset:.7},{transform:'none'}],800]
};
function vyjti(u){
  var d=document.createElement('div');d.className='bt-kot bt-kot-'+u;d.appendChild(kotik(u));emo.appendChild(d);
  if(!tiho)anim(d,VYHOD[u][0],{duration:VYHOD[u][1],delay:650,easing:'ease-out',fill:'backwards'});
}
function pyat(){
  var d=document.createElement('div');d.className='bt-lapa';d.appendChild(kotik('lapa'));salut.innerHTML='';salut.appendChild(d);
  if(!tiho)anim(d,[{transform:'translateY(130%) rotate(30deg)'},{transform:'translateY(-14%) rotate(-10deg)',offset:.6},{transform:'none'}],{duration:850,delay:900,easing:'ease-out',fill:'backwards'});
}
function salyut(k,x,y){
  if(k=='dogovor')return pyat();
  var e=SC[k].e,n=uzko.matches?9:14,w=scena.clientWidth,h=scena.clientHeight;salut.innerHTML='';
  for(var i=0;i<n;i++){
    var m=kotik(e[i%e.length]),r=(uzko.matches?58:104)+(i*37%5)*(uzko.matches?6:12),ug=-Math.PI*(.08+.84*(i+.5)/n),d=(.42+(i*53%7)/14)*(uzko.matches?h*.62:w*.5);
    m.style.setProperty('--r',r+'px');salut.appendChild(m);
    var x1=x+Math.cos(ug)*d-r/2,y1=y+Math.sin(ug)*d*.8-r/2,ro=(i%2?1:-1)*(20+i*7);
    anim(m,[{transform:'translate('+(x-r/2)+'px,'+(y-r/2)+'px) scale(.3)',opacity:0,easing:'cubic-bezier(.1,.8,.3,1)'},{transform:'translate('+x1+'px,'+y1+'px) scale(1.100) rotate('+ro/2+'deg)',opacity:1,offset:.42,easing:'cubic-bezier(.5,0,.9,.6)'},{transform:'translate('+(x1+Math.cos(ug)*60)+'px,'+(h+r)+'px) scale(.9) rotate('+ro+'deg)',opacity:1}],{duration:2700+i*70,delay:i*22,fill:'both'}).onfinish=(function(m){return function(){m.remove()}})(m);
  }
}
async function raskryt(k){
  var it=lenta.lastElementChild,S=scena.getBoundingClientRect(),a=it.getBoundingClientRect(),D=dok.getBoundingClientRect(),
      x=a.left+a.width/2-S.left,y=a.top+a.height/2-S.top,dx=a.left+a.width/2-D.left-D.width/2,dy=a.top+a.height/2-D.top-D.height/2;
  polozhit(k);
  var st=dok.firstChild,ll=qq('.bt-l',dok);
  await Promise.all(qq('img',dok).map(function(m){return m.decode?m.decode().catch(function(){}):0}));
  scena.classList.add('bt-gotovo');
  anim(st,[{transform:'translate('+dx+'px,'+dy+'px) scale(.1) rotateY(-80deg) rotate(-16deg)',opacity:0},{opacity:1,offset:.12},{transform:'translate('+dx*.25+'px,'+(dy*.25-40)+'px) scale(.8) rotateY(24deg) rotate(5deg)',offset:.5},{transform:'scale(1.040) rotateY(-5deg)',offset:.78},{transform:'none',opacity:1}],{duration:1250,easing:'cubic-bezier(.3,.6,.3,1)'});
  schet(ll[0]);salyut(k,x,y);
  await zhdat(LIST);
  for(var i=1;i<ll.length;i++){
    var u=ll[i-1];
    ll.forEach(function(l,j){l.dataset.p=Math.min(2,(j-i+ll.length)%ll.length)});
    anim(u,[{transform:'none',zIndex:5},{transform:'translate(-112%,-3%) rotate(-13deg)',zIndex:5,offset:.48},{transform:'translate(-112%,-3%) rotate(-13deg)',zIndex:0,offset:.5},{transform:u.dataset.p=='1'?'translate(5%,1%) rotate(4deg) scale(.96)':'translate(9%,2%) rotate(8deg) scale(.92)',zIndex:0}],{duration:1050,easing:'cubic-bezier(.4,0,.2,1)'});
    schet(ll[i]);await zhdat(LIST);
  }
}

/* ---------- ролики: адреса ставит сборка в data-v16, p16, v9, p9 ---------- */
function adres(el,c){return el.getAttribute('data-'+c+(uzko.matches?'9':'16'))||''}
function video(el,krug){
  var v=document.createElement('video');v.muted=true;v.playsInline=true;v.loop=!!krug;v.preload=krug?'none':'auto';v.setAttribute('muted','');v.setAttribute('playsinline','');v.disablePictureInPicture=true;v.poster=adres(el,'p');v.src=adres(el,'v');return v;
}
async function pokazRolik(){
  var v=video(scena,false);v.setAttribute('aria-label','Ролик: бот готовит договор и счёт');
  /* ролик виден целиком и стоит на нижнем крае сцены; место над ним продолжает верхнюю кромку кадра */
  var o=document.createElement('div'),c=document.createElement('canvas'),x=c.getContext('2d');o.className='bt-rv';c.width=32;c.height=4;c.setAttribute('aria-hidden','true');o.appendChild(c);o.appendChild(v);scena.appendChild(o);idetRolik=v;
  (function kraj(){if(!o.isConnected)return;if(v.readyState>1&&x)x.drawImage(v,0,0,v.videoWidth,v.videoHeight*.04,0,0,32,4);requestAnimationFrame(kraj)})();
  await new Promise(function(r){v.onended=r;v.onerror=r;anim(o,[{transform:'scale(1.080)'},{transform:'none'}],{duration:500});if(idet())v.play().catch(function(){});ochered.push({t:chas+30000,r:r})});
  if(idetRolik===v)idetRolik=null;o.remove();
}
(function(){
  var el=q('.bt-rolik');if(!adres(el,'v'))return;
  el.hidden=false;var v=video(el,true),stoit=tiho,vid=false;el.appendChild(v);el.setAttribute('role','group');
  var b=document.createElement('button');b.type='button';b.className='bt-stop';el.appendChild(b);
  function o(){(vid&&!stoit)?v.play().catch(function(){}):v.pause();b.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+(stoit?'M7 4.500v15a1 1 0 0 0 1.500.9l12-7.500a1 1 0 0 0 0-1.800l-12-7.500A1 1 0 0 0 7 4.500z':'M6 4h4v16H6zM14 4h4v16h-4z')+'"/></svg>';b.setAttribute('aria-label',stoit?'Включить ролик':'Остановить ролик')}
  b.onclick=function(){stoit=!stoit;o()};o();
  new IntersectionObserver(function(e){vid=e[e.length-1].isIntersecting;o()},{threshold:.35}).observe(el);
  uzko.addEventListener('change',function(){v.poster=adres(el,'p');v.src=adres(el,'v');o()});
  tek=1;
})();

/* ---------- запуск ---------- */
PORYADOK.forEach(function(k){var i=document.createElement('i'),c=SC[k].cv;'abcd'.split('').forEach(function(x,n){i.style.setProperty('--'+x,c[n])});i.dataset.s=k;svet.appendChild(i)});
function podgotov(n){
  ochered=[];tek=n;var k=PORYADOK[n],s=SC[k];
  if(idetRolik){idetRolik.parentNode.remove();idetRolik=null}
  taby.forEach(function(t,i){var on=i==n;t.setAttribute('aria-selected',on);t.tabIndex=on?0:-1;t.lastElementChild.style.transform=''});
  var lt=taby[n].parentNode;if(lt.scrollWidth>lt.clientWidth)lt.scrollTo({left:taby[n].offsetLeft-lt.offsetLeft-lt.clientWidth/2+63,behavior:tiho?'auto':'smooth'});
  scena.dataset.s=k;scena.setAttribute('aria-labelledby',taby[n].id);scena.classList.remove('bt-gotovo','bt-pish','bt-schitaet');zhiv.innerHTML='';zhiv.classList.remove('bt-vsyo');
  qq('.bt-pro,.bt-svet i').forEach(function(e){e.classList.toggle('bt-on',e.dataset.s==k)});
  lenta.innerHTML='';dok.innerHTML='';salut.innerHTML='';emo.innerHTML='';pole.textContent='';otpr.classList.remove('bt-nazh');qq('.bt-klr .bt-nazh').forEach(function(e){e.classList.remove('bt-nazh')});
  q('.bt-shap b').textContent=s.z;q('.bt-shap strong').textContent=s.bot;
  if(k!='smeta')vyjti(s.e[0]||'noutbuk');
  if(s.s[0].b)dobav('bt-m',s.s[0].b,1);/* первое сообщение сразу: экран телефона не бывает пустым */
  return s;
}
var ROL=14400;
async function pusk(n){
  var s=podgotov(n),k=PORYADOK[n],rol=k=='dogovor'&&adres(scena,'v'),dl=s.s.map(function(x,i){return !i&&x.b?chitat(x.b):dlit(x)}),dd=DOK[k].length*LIST;
  vsego=dl.reduce(function(a,b){return a+b},0)+400+dd+(rol?ROL:0);
  function et(ot,d){etap={ot:ot,do_:d,t0:chas}}
  if(!tiho)anim(q('.bt-pro.bt-on'),[{transform:'translateY(50px)'},{transform:'none'}],{duration:700,easing:'cubic-bezier(.2,.8,.2,1)'});
  var ot=0;
  if(rol){et(0,ROL);hod();await pokazRolik();if(tek!=n)return;ot=ROL}
  et(ot,400);hod();await zhdat(400);ot+=400;
  for(var i=0;i<s.s.length;i++){et(ot,dl[i]);await(!i&&s.s[0].b?zhdat(dl[0]):shag(s.s[i]));ot+=dl[i]}
  et(ot,dd);await raskryt(k);ot+=dd;
  pusk((n+1)%PORYADOK.length);
}
/* без движения: сразу итог */
function itog(n){
  var s=podgotov(n),k=PORYADOK[n];
  s.s.forEach(function(x,i){
    if(!i&&x.b)return;
    if(x.j||x.t)dobav('bt-m bt-ya',x.j||x.t,1);else if(x.jf)dobav('bt-m bt-ya bt-fl',fajl(x.jf),1);else if(x.b)dobav('bt-m',x.b,1);else if(x.g){var o=spisok(x.g,1);x.g.forEach(function(_,i){o.otm(i)});o.nalog()}
    else if(x.k){var d=knopki({k:x.k,w:x.w,bystro:1});[].concat(x.n).forEach(function(i){d.children[i].classList.add('bt-nazh')})}
    else if(x.f)x.f.forEach(function(f){dobav('bt-m bt-fl',fajl(f),1)});
  });
  polozhit(k);if(k=='dogovor')pyat();scena.classList.add('bt-gotovo');hod();
}
var nachato=false;
function vybor(n){nachato=true;if(tiho&&pauza)return itog(n);pauza=false;pusk(n)}
taby.forEach(function(t,i){t.addEventListener('click',function(){vybor(i)})});
taby[0].parentNode.addEventListener('keydown',function(e){
  var d={ArrowRight:1,ArrowDown:1,ArrowLeft:-1,ArrowUp:-1}[e.key],n;
  if(d)n=(tek+d+taby.length)%taby.length;else if(e.key=='Home')n=0;else if(e.key=='End')n=taby.length-1;else return;
  e.preventDefault();vybor(n);taby[n].focus({preventScroll:true});
});
knP.addEventListener('click',function(){pauza=!pauza;if(!pauza&&tiho&&!ochered.length)pusk(tek);else hod()});
knR.addEventListener('click',function(){pauza=false;nachato=true;pusk(tek)});
if(matchMedia('(hover:hover)').matches&&!tiho){
  scena.addEventListener('pointermove',function(e){var r=scena.getBoundingClientRect();scena.style.setProperty('--mx',((e.clientX-r.left)/r.width*2-1).toFixed(3));scena.style.setProperty('--my',((e.clientY-r.top)/r.height*2-1).toFixed(3))});
  scena.addEventListener('pointerleave',function(){scena.style.setProperty('--mx',0);scena.style.setProperty('--my',0)});
}
tek=Math.max(0,PORYADOK.indexOf(URLP.get('s')));
podgotov(tek);
new IntersectionObserver(function(e){
  vidno=e[e.length-1].isIntersecting;
  if(vidno&&!nachato){nachato=true;tiho?itog(tek):pusk(tek)}else hod();
},{threshold:.25}).observe(scena);
document.addEventListener('visibilitychange',hod);
hod();
})();
