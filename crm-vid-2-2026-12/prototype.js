import {samples,checks,initialDeals} from './sample.js';

const screenNames={today:'Сегодня',pipeline:'Воронка',deal:'Сделка',offer:'Проверка КП',report:'Отчёт',phone:'Телефон'};
const views={1:{name:'Рабочая очередь', intro:'Менеджер начинает с ближайшего срока и ведёт одну сделку за раз.', home:'today'},2:{name:'Обзор воронки',intro:'Сделки сгруппированы по этапам.',home:'pipeline'}};
const shell=document.querySelector('#shell');
const modal=document.querySelector('#dialog');
const narrowBoard=matchMedia('(max-width: 670px)');
let brand,concept,view,selected,phone,role,range,month,reportMode;
let query='',filter='',order='active',preview=false,toastTimer,dragId;
const states={};
const moneyFormat=new Intl.NumberFormat('ru-RU');
const dealPlural=new Intl.PluralRules('ru-RU');
const rub=n=>moneyFormat.format(Math.round(n))+' ₽';
const dealCount=n=>n+' '+({one:'сделка',few:'сделки'}[dealPlural.select(n)]||'сделок');
const searchIcon='<svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="10.5" cy="10.5" r="6.5"/><path d="m15.2 15.2 4.8 4.8"/></svg>';
const dragGrip='<span class="drag-grip" aria-hidden="true"><svg width="18" height="20" viewBox="0 0 18 20" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><path d="M6 5h.1m5.8 0h.1M6 10h.1m5.8 0h.1M6 15h.1m5.8 0h.1"/></svg></span>';
const percent=n=>new Intl.NumberFormat('ru-RU',{maximumFractionDigits:1}).format(n)+' %';
const esc=(v='')=>String(v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const opts=(values,current)=>values.map(([key,text])=>`<option value="${esc(key)}"${String(current)===String(key)?' selected':''}>${esc(text)}</option>`).join('');
const button=(label,action,style='plain',extra='')=>`<button type="button" class="button ${style}" data-action="${action}" ${extra}>${label}</button>`;
const stamp=(text,kind='')=>`<span class="stamp ${kind}">${text}</span>`;
const field=(label,input)=>`<label class="field"><span>${label}</span>${input}</label>`;
const input=(name,value='',attrs='')=>`<input name="${name}" value="${esc(value)}" ${attrs}>`;
const textarea=(name,value='',attrs='')=>`<textarea name="${name}" ${attrs}>${esc(value)}</textarea>`;
const pair=(label,value)=>`<div class="pair"><dt>${label}</dt><dd>${value}</dd></div>`;
const activeRole=()=>role==='lead';
const sample=()=>samples[brand];
function deals(){
  const key=`${brand}-${concept}`;
  if(!states[key]){
    try {states[key]=JSON.parse(sessionStorage.getItem('crm-vid-'+key)) || initialDeals(sample());}
    catch {states[key]=initialDeals(sample());}
    if(brand==='rental'){
      for(const d of states[key]){
        if(d.who==='Решение вместе с руководителем площадки')d.who=sample().who;
      }
    }
  }
  return states[key];
}
function persist(){
  try {sessionStorage.setItem(`crm-vid-${brand}-${concept}`,JSON.stringify(deals()));} catch { /* optional for the prototype */ }
}
const deal=()=>deals().find(d=>d.id===selected) || deals()[0];
const stage=d=>sample().stages[d.stage];
const log=(d,text)=>d.history.unshift(text);
const dateLabel=value=>value?new Date(value+'T12:00:00').toLocaleDateString('ru-RU',{day:'numeric',month:'long'}):'';
const discounted=d=>d.amount-Math.round(d.amount*d.discount/100);
const totalFor=d=>d.discountStatus==='approved'?discounted(d):d.amount;
const costFor=d=>Math.round(d.amount*(brand==='rental'?.52:.63));
const marginFor=(d, withDiscount=false)=>{
  const revenue=withDiscount?discounted(d):totalFor(d);
  return (revenue-costFor(d))/revenue*100;
};

function href(changes={}){
  const values={concept,screen:view,brand,deal:selected,phone,role,...changes};
  const params=new URLSearchParams({variant:String(values.concept),screen:values.screen,business:values.brand});
  if(values.deal!==1)params.set('deal',values.deal);
  if(values.phone==='deal')params.set('phone','deal');
  if(values.role==='lead')params.set('role','lead');
  return '?'+params;
}
function readURL(){
  const p=new URLSearchParams(location.search);
  concept=p.get('variant')==='2'?2:1;
  const name=p.get('screen');
  view=Object.hasOwn(screenNames,name)?name:views[concept].home;
  brand=p.get('business')==='catalyst'?'catalyst':'rental';
  selected=Number(p.get('deal'))||1;
  phone=p.get('phone')==='deal'?'deal':'today';
  role=p.get('role')==='lead'?'lead':'manager';
}
function go(changes,focus=true){
  history.pushState(null,'',href(changes));
  readURL();
  render(focus);
  if(focus)window.scrollTo(0,0);
}
function announce(message){
  const node=document.querySelector('#live');
  node.textContent=message;
  node.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer=setTimeout(()=>node.classList.remove('show'),3200);
}
function pageLink(label,screen,cls='',extra={}){
  return `<a class="${cls}" data-route href="${href({screen, ...extra})}"${view===screen&&cls==='navlink'?' aria-current="page"':''}>${label}</a>`;
}
function segmented(items,label,cls=''){
  return `<nav class="segments ${cls}" aria-label="${label}">${items.map(([title,route,current])=>`<a href="${route}" data-route ${current?'aria-current="page"':''}>${title}</a>`).join('')}</nav>`;
}
function header(){
  return `<header class="compare"><div class="compare-top"><a class="compare-title" href="./">Два варианта CRM</a>
    ${segmented(Object.entries(views).map(([id,v])=>[`${id}. ${v.name}`,href({concept:id,screen:v.home,deal:1,phone:'today'}),concept===Number(id)]),'Концепции','concepts')}
    <a href="references.html" class="refs-link">Референсы</a>
  </div></header>`;
}
function workspaceHeader(){
  const links=Object.entries(screenNames).map(([name,value])=>pageLink(value,name,'navlink')).join('');
  return `<header class="workspace">
    <div class="work-top">
      <div class="business"><span class="business-label">Бизнес</span>${segmented(Object.entries(samples).map(([key,data])=>[data.label,href({brand:key,deal:1}),brand===key]),'Бизнес','brands')}</div>
      ${field('Роль',`<select id="role" data-change="role" aria-label="Роль">${opts([['manager','Менеджер'],['lead','Руководитель']],role)}</select>`)}
    </div>
    <nav class="workspace-nav" aria-label="Экраны CRM">${links}</nav>
  </header>`;
}
const heading=(title,sub='',aside='')=>`<div class="page-heading"><div>${sub?'<p class="eyebrow">'+sub+'</p>':''}<h1 tabindex="-1">${title}</h1></div>${aside}</div>`;
const empty=(title,text,action='')=>`<div class="empty"><strong>${title}</strong><p>${text}</p>${action}</div>`;
function filtered(list){
  const q=query.trim().toLocaleLowerCase('ru');
  return list.filter(d=>(!filter||String(d.stage)===filter)&&(!q||[d.name,d.contact,d.company,d.source,d.task,d.who,d.why,'№ '+d.id].some(x=>x.toLocaleLowerCase('ru').includes(q))));
}
function filters(){
  return `<div class="filters"><label class="search">${searchIcon}<input type="search" id="search" placeholder="Поиск сделок" aria-label="Поиск сделок" value="${esc(query)}"></label>
  <select data-change="filter" aria-label="Этап сделки">${opts([['','Все этапы'],...sample().stages.map((s,i)=>[i,s])],filter)}</select></div>`;
}
function taskRow(d){
  const label=d.done?'Выполнено':d.time;
  return `<article class="task-row"><span class="task-time ${d.priority==='Срочно'?'urgent':''}">${label}</span>
  <div>${pageLink(d.task,view==='phone'?'phone':'deal','task-title',{deal:d.id,phone:view==='phone'?'deal':phone})}<p>${d.company} · ${stage(d)}${d.priority==='Срочно'?' <span class="task-priority">Срочно</span>':''}</p></div>
  ${d.done?'':button('Готово','complete','small',`data-id="${d.id}" aria-label="Готово: ${esc(d.task)}"`)}</article>`;
}
function inTaskOrder(a,b){
  return Number(b.priority==='Срочно')-Number(a.priority==='Срочно')||a.time.localeCompare(b.time);
}
const priorityTask=()=>deals().filter(d=>!d.done).sort(inTaskOrder)[0];
function todayResults(){
  const featured=concept===1&&!query.trim()&&!filter?priorityTask():null;
  const items=filtered(deals()).filter(d=>d!==featured&&(order==='done'?d.done:!d.done)).sort(inTaskOrder);
  const extra=deals().flatMap(d=>d.tasks.map((t,i)=>({d,t,i}))).filter(({d,t})=>filtered([d]).length&&(order==='done'?t.done:!t.done));
  const tasks=extra.map(({d,t,i})=>`<article class="task-row"><span class="task-time">${dateLabel(t.date)}</span><div>${pageLink(esc(t.title),view==='phone'?'phone':'deal','task-title',{deal:d.id,phone:'deal'})}<p>${d.company} · ${stage(d)} · ${esc(t.owner)}</p></div>${t.done?'':button('Готово','finish-extra','small',`data-id="${d.id}" data-index="${i}"`)}</article>`).join('');
  return items.length||extra.length?items.map(taskRow).join('')+tasks:empty(order==='done'?'Пока нет завершённых задач':'Задач не найдено',query||filter?'Измените поиск или этап.':'Здесь появятся задачи по сделкам.',query||filter?button('Сбросить поиск','reset','soft'):'');
}
function today(compact=false){
  const first=priorityTask();
  const quick=next=>button('Открыть задачу','open','primary',`data-id="${next.id}"`);
  const wait=deals().filter(d=>!d.done);
  const timer=first?.priority==='Срочно'?'В первую очередь':'Ближайшая задача';
  const spotlight=first?`<section class="spot"><div class="spot-top"><span>${timer}</span><strong>${first.time}</strong></div>
    <h2>${first.task}</h2><p>${first.company} · ${stage(first)}</p><div class="spot-foot">${quick(first)}${button('Готово','complete','on-dark',`data-id="${first.id}"`)}</div></section>`:
    `<section class="spot"><h2>Все задачи выполнены</h2><p>Новые действия появятся здесь.</p></section>`;
  const counts={work:[wait.length,'В работе'],silent:[wait.filter(d=>d.stage===0).length,'Без ответа'],missed:[wait.filter(d=>d.priority==='Пропущенный звонок').length,'Пропущено'],control:[wait.filter(d=>d.priority==='Контроль КП').length,'Контроль КП']};
  const keys=concept===1?['silent','missed','work','control']:['work','silent','missed','control'];
  const overview=`<div class="today-overview">${keys.map(key=>`<div${concept===1&&(key==='silent'||key==='missed')&&counts[key][0]?' class="alert"':''}><strong>${counts[key][0]}</strong><span>${counts[key][1]}</span></div>`).join('')}</div>`;
  return `${compact?'<h2 class="phone-heading">Сегодня</h2>':heading('Сегодня','Вторник, 16 марта')}
    <div class="today-grid">
      <div class="today-side">
        ${concept===1?`${compact?'':`<aside class="today-summary"><h2>На сегодня</h2>${overview}</aside>`}
        <div class="featured-task" ${query.trim()||filter?'hidden':''}>${spotlight}</div>`:overview}
      </div>
      <section class="queue"><div class="section-head"><h2>${concept===1?'Очередь задач':'Действия по сделкам'}</h2><select data-change="order" aria-label="Состояние задач">${opts([['active','Активные'],['done','Выполненные']],order)}</select></div>
      ${compact?'':filters()}<div id="results">${todayResults()}</div></section>
    </div>`;
}
function boardResults(){
  const result=filtered(deals());
  if(!result.length) return empty('Сделок не найдено','Измените поиск или этап.',button('Сбросить поиск','reset','soft'));
  const active=range===0?[0,1,2,3]:range===1?[4,5,6,7]:[8];
  const columns=filter?[Number(filter)]:query?sample().stages.map((_,i)=>i).filter(i=>result.some(d=>d.stage===i)):active;
  if(concept===1){
    return `<div class="ledger">${columns.map(i=>{
      const items=result.filter(d=>d.stage===i);
      return `<section class="ledger-stage" data-drop="${i}"><header><h2>${sample().stages[i]}</h2><span>${dealCount(items.length)} · ${rub(items.reduce((n,d)=>n+totalFor(d),0))}</span></header>
      ${items.length?items.map(d=>`<article class="ledger-row" draggable="true" data-drag="${d.id}"><div class="draggable-heading">${pageLink(d.name,'deal','task-title',{deal:d.id})}${dragGrip}<p>${d.source} · ${d.manager}</p></div><span>${d.done?'Следующая задача запланирована':d.task}</span><strong>${rub(totalFor(d))}</strong>${button('Сменить этап','move','small',`data-id="${d.id}"`)}</article>`).join(''):'<p class="stage-empty">Пока без сделок</p>'}</section>`;
    }).join('')}</div>`;
  }
  return `<div class="board">${columns.map(i=>{
    const items=result.filter(d=>d.stage===i);
    return `<section class="lane" data-drop="${i}"><header><h2>${sample().stages[i]}</h2><p>${dealCount(items.length)} · ${rub(items.reduce((n,d)=>n+totalFor(d),0))}</p></header>
     ${items.length?items.map(d=>`<article class="board-card ${d.id===selected?'selected':''}" draggable="true" data-drag="${d.id}">
     <div class="draggable-heading">${button(d.name,'inspect','card-title',`data-id="${d.id}" ${narrowBoard.matches?'aria-haspopup="dialog"':`aria-pressed="${d.id===selected}"`}`)}${dragGrip}</div>
     <strong>${rub(totalFor(d))}</strong><p>${d.done?'Шаг выполнен':d.task}</p>
     <footer><span>${d.time}</span>${button('Сменить этап','move','small',`data-id="${d.id}"`)}</footer></article>`).join(''):'<p class="stage-empty">Пока без сделок</p>'}</section>`;
  }).join('')}</div>`;
}
function inspector(d,isSheet=false){
  const start=isSheet?'<dialog class="inspector deal-sheet" aria-labelledby="sheet-title">':'<aside class="inspector" id="inspector" aria-label="Быстрая карточка">';
  return `${start}
    <div class="inspector-head">${stamp(stage(d),'accent')}
    ${isSheet?button('Закрыть','close','soft','autofocus'):''}
    <h2 tabindex="-1" ${isSheet?'id="sheet-title"':''}>${d.name}</h2><p>${d.company} · ${d.source}</p><strong>${rub(totalFor(d))}</strong></div>
    <section><h3>Следующий шаг</h3><p><strong>${d.done?'Шаг выполнен':d.task}</strong> · ${d.time}</p></section>
    <section><h3>Из разговора</h3><p>${sample().quote}</p></section>
    <dl>${pair('Кто ещё решает',esc(d.who))}${pair('Ответственный',d.manager)}</dl>
    <div class="action-row">${pageLink('Открыть сделку','deal','button primary',{deal:d.id})}</div>
  ${isSheet?'</dialog>':'</aside>'}`;
}
function pipeline(){
  return `${heading('Воронка',concept===1?'Рабочая очередь':'Продажи')}
  <div class="pipeline ${concept===2?'with-inspector':''}">
    <section class="pipeline-main">${filters()}<div class="phase" role="group" aria-label="Группа этапов">
      ${[['Продажи',0],['Исполнение',1],['Отказы',2]].map(([name,i])=>button(name,'phase','soft',`data-index="${i}" aria-pressed="${range===i}"`)).join('')}</div>
      <div id="results">${boardResults()}</div>
    </section>${concept===2?inspector(deal(),narrowBoard.matches):''}
  </div>`;
}
function quote(d){
  return `<section class="surface conversation"><div class="section-head"><div><h2>Разговор</h2><p>16 марта, 10:24 · Входящий звонок</p></div>${stamp('Расшифровано','accent')}</div>
    <ol class="transcript"><li><time>00:38</time><div><strong>${d.contact}</strong><p>${sample().quote}</p></div></li>
    <li><time>01:25</time><div><strong>${d.manager}</strong><p>Кто ещё согласует предложение? Когда удобнее вернуться с ответом?</p></div></li>
    <li><time>01:53</time><div><strong>${d.contact}</strong><p>«Пришлите предложение, я сегодня покажу коллегам».</p></div></li></ol></section>`;
}
function follow(d){
  return `<section class="surface follow"><p class="eyebrow">Следующий шаг</p><h2>${d.done?'Шаг выполнен':d.task}</h2><p>${d.done?(d.tasks.find(t=>!t.done)?.title||'Новый срок сохранится здесь'):`${d.time} · ${d.manager}`}</p>
  <div class="action-row">${d.done?'':button('Готово','complete','soft',`data-id="${d.id}"`)}${pageLink('Проверить КП','offer','button primary',{deal:d.id})}</div></section>`;
}
function details(d){
  const u=d.actionData;
  return `<section class="surface deal-fields"><h2>Договорённости</h2>
   <dl>${pair('Кто ещё решает',esc(d.who))}${pair('Зачем мероприятие и почему эта дата',esc(d.why))}${sample().fields.slice(0,4).map(([k,v])=>pair(k,esc(u[k]||v))).join('')}</dl>
   <details><summary>Контакт, источник и исполнение</summary><dl>
   ${pair('Контакт',esc(d.contact))}${pair('Телефон',esc(d.telephone||'+7 (000) 000-00-00'))}${pair('Почта','kontakt@example.invalid')}${pair('ИНН','Запрашиваем для счёта')}
   ${pair('Источник',d.source)}${pair('Метка обращения','Весна · Заявка на мероприятие')}
   ${sample().fields.slice(4).map(([k,v])=>pair(k,esc(u[k]||v))).join('')}</dl></details>
   <div class="action-row">${button('Изменить поля','edit','soft')}</div></section>`;
}
function dealExtras(d){
  const items=[
    ['Клиент посмотрел КП и состав подходит',d.offerAccepted?'Подтверждено':d.offerSent?'Ждём подтверждение':'КП ещё готовится','accept','Ответ по КП'],
    ['Письменное подтверждение',d.written?esc(d.depositNote):'Нужно перед предоплатой','written','Записать'],
    ['После '+sample().post,d.tasks.find(x=>x.type==='feedback')?'Задача «Как прошло?» запланирована':'Связаться на следующий день','feedback','Обратная связь'],
    ['Следующий повод',d.tasks.find(x=>x.type==='occasion')?'Дата сохранена':'Рекламное касание с согласия клиента','occasion','Запланировать'],
  ];
  return `<section class="surface deal-extra"><h2>Согласования и сопровождение</h2>
   ${items.map(([name,status,action,label])=>`<div class="extra-row"><div><strong>${name}</strong><p>${status}</p></div>${button(label,action,'small')}</div>`).join('')}
   ${d.stage===8?`<div class="callout"><h3>Отказ</h3><p>${esc(d.loss)} · ${esc(d.lossWho)}</p><p>«${esc(d.lossQuote)}»</p><p>Вернуться ${dateLabel(d.lossDate)}</p></div>`:button('Зафиксировать отказ','loss','soft')}</section>`;
}
function historyView(d){
  return `<section class="surface"><h2>История</h2><ul class="history">${[...d.history,'Входящий звонок добавлен','Заявка получена'].map(x=>`<li>${esc(x)}</li>`).join('')}</ul>
     ${button('Добавить заметку','note','soft')}</section>`;
}
function dealScreen(compact=false){
  const d=deal();
  const cap=compact?`<h2 class="phone-heading">${d.name}</h2>`:heading(d.name,`Сделка № ${String(d.id).padStart(3,'0')}`);
  return `${cap}<div class="deal-meta">${stamp(stage(d),'accent')}<strong>${rub(totalFor(d))}</strong><span>${d.source}</span>${button('Сменить этап','move','soft',`data-id="${d.id}"`)}</div>
  <div class="deal-grid">
    <div class="deal-main">${concept===2||compact?follow(d):''}${quote(d)}${details(d)}${concept===1?historyView(d):dealExtras(d)}</div>
    <aside class="deal-side">${concept===1&&!compact?follow(d):''}${concept===1?dealExtras(d):historyView(d)}
    ${activeRole()?`<section class="surface"><h2>Прибыль сделки</h2><dl>${pair('Цена партнёра',rub(costFor(d)))}${pair('Маржа',percent(marginFor(d)))}</dl></section>`:''}</aside>
  </div>`;
}
function offer(){
  const d=deal();
  const rows=sample().products;
  const multiplier=d.amount/sample().rows[0][2];
  const lines=rows.map(([name,qty,unit],i)=>{
    const value=i===rows.length-1?d.amount-rows.slice(0,-1).reduce((sum,[,q,p])=>sum+Math.round(q*p*multiplier),0):Math.round(qty*unit*multiplier);
    return `<div class="offer-line"><span>${name}</span><span>${qty} ${qty===1?'усл.':'шт.'}</span><strong>${rub(value)}</strong></div>`;
  }).join('');
  const doc=`<section class="surface proposal"><div class="section-head"><div><p class="eyebrow">${sample().label} · Версия 1</p><h2>Предложение для «${d.company}»</h2></div>${stamp(d.offerSent?'Отправлено':preview?'Вид клиента':'Черновик','accent')}</div>
    <p>18 марта · ${brand==='rental'?'Аренда и монтаж':'Тимбилдинг и координация'}</p><div class="offer-list">${lines}</div>
    ${d.discount&&d.discountStatus==='approved'?pair('Скидка',percent(d.discount)):''}
    <div class="offer-total"><span>Итого</span><strong>${rub(d.discountStatus==='approved'?totalFor(d):d.amount)}</strong></div>
    <p>${brand==='rental'?'Наличие на дату подтверждает партнёр.':'Программу и время подтверждаем после согласования состава.'}</p>
    <p>Предложение действует до 22 марта.</p>
  </section>`;
  const verification=`<section class="surface verify"><div class="section-head"><h2>Перед отправкой</h2><strong>${d.offerChecked.length} из ${checks.length}</strong></div>
    <progress aria-label="Проверка КП" max="${checks.length}" value="${d.offerChecked.length}"></progress>
    <div class="checklist">${checks.map((item,index)=>`<label><input type="checkbox" data-check="${index}" ${d.offerChecked.includes(index)?'checked':''}><span>${item}</span></label>`).join('')}</div>
    ${d.offerSent?`<div class="callout"><strong>КП отправлено</strong><p>Касания на следующий день и через 3 дня.</p>${button('Записать ответ','accept','soft')}</div>`:button('Отправить КП','send','primary wide')}
    <p id="offer-error" class="error" role="alert" hidden></p></section>`;
  const extras=`<section class="surface offer-extras"><h2>Состав и скидка</h2>
    ${d.stage<4?`<div class="callout"><strong>Предложить дополнение</strong><p>${sample().extra}</p><p>${sample().quote}</p></div>`:''}
    ${d.discountStatus?`<p>${percent(d.discount)} · ${esc(d.discountReason)} · ${d.discountStatus==='approved'?'Одобрена':'Ждёт подтверждения'}</p>`:''}
    ${activeRole()?pair('Новая маржа',percent(marginFor(d,true))):''}
    <div class="action-row">${button(d.discountStatus?'Изменить скидку':'Запросить скидку','discount','soft')}
    ${activeRole()&&d.discountStatus==='pending'?button('Одобрить скидку','approve','primary'):''}</div></section>`;
  return `${heading('Проверка КП',d.name,button(preview?'К проверке':'Вид клиента','preview','soft'))}
    <div class="offer-grid">${doc}${preview?'':`<aside class="offer-side">${verification}${extras}</aside>`}</div>`;
}
function reportStats(key,period){
  const base=key==='rental'?36:28;
  const months=['2027-02','2027-03'];
  const selectedMonth=period==='march'?months[1]:months[0];
  const asOf='2027-03-31';
  const sources=key==='rental'?['Форма на сайте','Авито','Звонок','Почта']:['Форма на сайте','Звонок','Почта','Рекомендация'];
  const appeals=months.flatMap((month,monthIndex)=>{
    const count=monthIndex===0?base-8:base;
    const first=Array.from({length:count},(_,i)=>{
      const paid=i%4===0||i%7===0;
      const paymentMonth=i%8===0?(months[monthIndex+1]||'2027-04'):month;
      return {
        id:month+'-'+i,
        date:month+'-'+String(i%21+1).padStart(2,'0'),
        source:sources[i%4],
        paidAt:paid?paymentMonth+'-26':null,
        priceOnly:!paid&&i%6===0,
        proposal:paid||i%3===0,
        manager:i%2?'Саша Ветрова':'Лена Круглова',
      };
    });
    const repeat=first.slice(0,4).map(record=>({...record,date:month+'-25',source:'Почта'}));
    return [...first,...repeat];
  });
  const firstByClient=new Map();
  for(const appeal of appeals){
    const first=firstByClient.get(appeal.id);
    if(!first||appeal.date<first.date)firstByClient.set(appeal.id,appeal);
  }
  const unique=[...firstByClient.values()]
    .filter(appeal=>appeal.date.startsWith(selectedMonth))
    .map(appeal=>({...appeal,paid:Boolean(appeal.paidAt&&appeal.paidAt<=asOf)}));
  const incoming=appeals.filter(appeal=>appeal.date.startsWith(selectedMonth)).length;
  return {unique,incoming,dup:incoming-unique.length,
    paid:unique.filter(x=>x.paid).length,price:unique.filter(x=>x.priceOnly).length,sources};
}
function report(){
  if(!activeRole())return `${heading('Отчёт','Доступ руководителя')}${empty('Финансовый отчёт доступен руководителю','Выберите роль руководителя для просмотра.',button('Роль руководителя','lead','primary'))}`;
  const period=month==='march'?'Март 2027':'Февраль 2027';
  const metrics=(key)=>samples[key].report.map(x=>month==='march'?x:Math.round(x*.73/1000)*1000);
  const values=metrics(brand).map((x,i)=>reportMode==='all'?metrics('rental')[i]+metrics('catalyst')[i]:x);
  const [revenue,gross,ads,paid,waiting]=values;
  const stat=reportStats(brand,month);
  const charts=(labels,prop)=>labels.map(label=>{
    const matched=stat.unique.filter(x=>x[prop]===label);
    return `<li><div><strong>${label}</strong><span>${matched.length} обращений · ${matched.filter(x=>x.paid).length} с оплатой</span></div><div class="bar"><i style="--value:${100*matched.length/stat.unique.length}%"></i></div></li>`;
  }).join('');
  return `${heading('Отчёт по продажам','Руководитель',`<div class="report-filters"><select data-change="report-mode" aria-label="Бизнес в отчёте">${opts([['current',sample().label],['all','Вместе: только деньги']],reportMode)}</select><select data-change="month" aria-label="Месяц обращения">${opts([['march','Март 2027'],['february','Февраль 2027']],month)}</select></div>`)}
  <section class="report-hero"><div><p>Прибыль после рекламы</p><strong>${rub(gross-ads)}</strong><span>${period} · По реестру проектов и расходам на рекламу</span></div>
    <dl>${pair('Выручка',rub(revenue))}${pair('Реклама',rub(ads))}${pair('Предоплаты',rub(paid))}${pair('Ждём денег',rub(waiting))}</dl></section>
  ${reportMode==='all'?'':`<div class="report-grid">
    <section class="surface"><h2>Конверсия обращений</h2><p>Месяц первого обращения · ${period}</p>
    <div class="cohort"><strong>${percent(stat.paid/stat.unique.length*100)}</strong><p>${stat.paid} с оплатой из ${stat.unique.length} клиентов</p></div>
    <dl>${pair('Все обращения',stat.incoming)}${pair('Повторные обращения',stat.dup)}${pair('Уникальные клиенты',stat.unique.length)}${pair('Спросили только цену',stat.price)}${pair('Получили КП',stat.unique.filter(x=>x.proposal).length)}</dl>
    ${button('Состав обращений','cohort','soft')}</section>
    <section class="surface"><h2>Источники</h2><ul class="bars">${charts(stat.sources,'source')}</ul><h2>Менеджеры</h2><ul class="bars">${charts(['Лена Круглова','Саша Ветрова'],'manager')}</ul></section>
  </div>`}`;
}
function phoneScreen(){
  return `<div class="phone-page">${heading('Телефон')}
   <div class="phone-stage"><div class="phone-device"><header class="phone-top"><div class="brand"><span class="mark" aria-hidden="true">${brand==='rental'?'П':'К'}</span><strong>${sample().label}</strong></div>
   ${segmented([['Сегодня',href({phone:'today'}),phone==='today'],['Сделка',href({phone:'deal'}),phone==='deal']],'Телефонные экраны')}</header>
   <div class="phone-body">${phone==='today'?today(true):dealScreen(true)}</div></div></div></div>`;
}
const pages={today,pipeline,deal:dealScreen,offer,report,phone:phoneScreen};
function render(focus=false){
  document.body.dataset.concept=concept;
  document.body.dataset.brand=brand;
  document.title=`${screenNames[view]} · ${views[concept].name} · CRM`;
  shell.innerHTML=`${header()}<div class="app">${workspaceHeader()}<main id="main" tabindex="-1" class="screen view-${view}">${pages[view]()}</main></div>`;
  if(focus)shell.querySelector('h1')?.focus({preventScroll:true});
}
function updateResults(){
  const result=document.querySelector('#results');
  if(result)result.innerHTML=view==='pipeline'?boardResults():todayResults();
  const featured=shell.querySelector('.featured-task');
  if(featured)featured.hidden=Boolean(query.trim()||filter);
}
function form(title,action,body,label='Сохранить'){
  const dialogTitle=`<div class="dialog-heading"><h2 id="dialog-title">${title}</h2>${button('Закрыть','close','soft')}</div>`;
  modal.innerHTML=`${dialogTitle}<form data-form="${action}">${body}<p class="error" role="alert" hidden></p><div class="action-row"><button class="button primary" type="submit">${label}</button></div></form>`;
  if(!modal.open)modal.showModal();
}
function fail(message){
  const p=modal.querySelector('.error');
  p.hidden=false;
  p.textContent=message;
  p.tabIndex=-1;
  p.focus();
}
function inlineError(message){
  const p=document.querySelector('#offer-error');
  p.hidden=false;
  p.textContent=message;
  p.tabIndex=-1;
  p.focus();
}
function addTask(d,type,title,date,owner=d.manager){
  const index=d.tasks.findIndex(t=>t.type===type&&!t.done);
  const task={type,title,date,owner,done:false};
  if(index<0)d.tasks.push(task); else d.tasks[index]=task;
}
function find(id){return deals().find(d=>d.id===Number(id))||deal();}
function refresh(message){
  const focus=document.activeElement;
  const action=focus?.dataset.action;
  const changed=focus?.dataset.change;
  const id=focus?.dataset.id;
  persist();
  render();
  let next;
  if(changed)next=shell.querySelector(`[data-change="${changed}"]`);
  if(action)next=shell.querySelector(`[data-action="${action}"]${id?`[data-id="${id}"]`:''}`);
  (next||shell.querySelector('h1'))?.focus({preventScroll:true});
  if(message)announce(message);
}
function checked(d){
  return d.offerChecked.length===checks.length;
}
function sendOffer(d){
  d.offerSent=true;
  d.stage=3;
  d.done=false;
  d.task='Узнать, подходит ли КП';
  d.time='10:00';
  d.priority='Контроль КП';
  addTask(d,'offer-one','Уточнить, подходит ли КП','2027-03-17');
  addTask(d,'offer-three','Вернуться к КП через 3 дня','2027-03-19');
  log(d,'КП отправлено. Запланированы два касания');
}
function closeOfferTask(d){
  d.offerAccepted=true;
  d.done=true;
  d.tasks.filter(t=>t.type.startsWith('offer-')).forEach(t=>{t.done=true;});
  addTask(d,'written','Получить письменное подтверждение','2027-03-17');
  log(d,'Клиент посмотрел КП, состав подходит');
}
function phoneInput(d){
  return `<div class="phone-input"><span aria-label="Россия" role="img" class="ru-flag"></span>${input('telephone',d.telephone||'+7 (___) ___-__-__','type="tel" autocomplete="tel" inputmode="numeric" aria-label="Телефон"')}</div>`;
}
function moveDialog(d){
  form('Сменить этап сделки','move',`<p>${d.name} · ${stage(d)}</p>${input('id',d.id,'type="hidden"')}${field('Новый этап',`<select name="to" required>${opts(sample().stages.map((x,i)=>[i,x]),Math.min(d.stage+1,8))}</select>`)}`,'Сменить этап');
}
function showLoss(d){
  form('Зафиксировать отказ','loss',`${input('id',d.id,'type="hidden"')}
    ${field('Причина',`<select name="reason">${opts([['Цена','Цена'],['Наличие','Наличие'],['Дата','Дата'],['Пропал','Пропал'],['Нецелевой','Нецелевой']],'Цена')}</select>`)}
    ${field('Кто назвал причину',`<select name="speaker"><option>Клиент</option><option>Менеджер</option></select>`)}
    ${field('Слова клиента дословно',textarea('quote',d.lossQuote,'required'))}
    ${field('Когда вернуться',input('date',d.lossDate||'2027-04-16','type="date" required'))}`);
}
function tryMove(d,to){
  if(to===d.stage)return 'Сделка уже на этом этапе.';
  if(to===8){showLoss(d);return false;}
  if(to>d.stage+1)return 'Переведите сделку через предыдущий этап.';
  if(to>d.stage){
    const rules={
      1:()=>d.intro||'Сначала возьмите заявку в работу в карточке.',
      2:()=>d.verifiedBrief||'Сохраните дату, площадку и состав в карточке.',
      3:()=>d.offerSent||'Проверьте и отправьте КП.',
      4:()=>d.offerAccepted&&d.written||'Нужны подтверждённый состав КП и письменное согласование.',
      5:()=>d.actionData.ready||'Подтвердите исполнение, договор и предоплату в карточке.',
      6:()=>d.actionData.finished||'Отметьте выполнение и время возврата или проведения.',
      7:()=>d.finishVerified||'Отметьте полную оплату в карточке.',
    };
    const result=rules[to]();
    if(result!==true)return result;
  }
  d.stage=to;
  if(to===6)scheduleFeedback(d);
  log(d,'Этап изменён: '+stage(d));
  range=to>3?1:0;
  return true;
}
function scheduleFeedback(d){
  const next=new Date(d.eventDate+'T12:00:00Z');
  next.setUTCDate(next.getUTCDate()+1);
  addTask(d,'feedback','Как прошло?',next.toISOString().slice(0,10));
}
function handleComplete(d){
  if(d.priority==='Контроль КП'&&!d.offerAccepted){
    form('Клиент посмотрел КП?','accept',`${input('id',d.id,'type="hidden"')}${field('Результат разговора','<select name="result"><option value="yes">Посмотрел, состав подходит</option><option value="later">Ещё не посмотрел</option><option value="change">Нужно изменить состав</option></select>')}`);
    return;
  }
  d.done=true;
  log(d,'Задача выполнена: '+d.task);
  if(d.stage===0){
    d.intro=true;
    addTask(d,'brief','Уточнить задачу и дату','2027-03-16');
  }
  if(d.stage===1)addTask(d,'draft','Проверить черновик КП','2027-03-16');
  if(d.stage===2&&!d.offerSent)addTask(d,'send','Проверить отправку КП','2027-03-16');
  refresh('Задача выполнена');
}
function handleAction(name,control){
  const d=find(control.dataset.id);
  switch(name){
    case 'inspect':
      go({deal:d.id},false);
      shell.querySelector(`[data-action="inspect"][data-id="${d.id}"]`)?.focus({preventScroll:true});
      shell.querySelector('.deal-sheet')?.showModal();
      return;
    case 'open':
      go(view==='phone'?{screen:'phone',phone:'deal',deal:d.id}:{screen:'deal',deal:d.id});
      return;
    case 'lead':go({role:'lead'});return;
    case 'close':control.closest('dialog')?.close();return;
    case 'complete':handleComplete(d);return;
    case 'finish-extra':{
      const task=d.tasks[Number(control.dataset.index)];
      if(task.type.startsWith('offer-')&&!d.offerAccepted){
        handleAction('accept',control);
        return;
      }
      task.done=true;
      log(d,'Задача выполнена: '+task.title);
      refresh('Задача выполнена');
      return;
    }
    case 'reset':
      query='';filter='';
      render();
      shell.querySelector('#search')?.focus();
      return;
    case 'phase':
      range=Number(control.dataset.index);
      filter='';
      render();
      shell.querySelector(`[data-action="phase"][data-index="${range}"]`)?.focus();
      return;
    case 'move':moveDialog(d);return;
    case 'loss':showLoss(d);return;
    case 'edit':
      form('Поля сделки','edit',`${field('Контакт',input('contact',d.contact,'required'))}
        ${field('Телефон',phoneInput(d))}
        ${field('Кто ещё решает',input('who',d.who,'required'))}
        ${field('Зачем мероприятие и почему эта дата',textarea('why',d.why,'required'))}
        ${sample().fields.slice(0,6).map(([name,value])=>field(name,input(name,d.actionData[name]||value,'required'))).join('')}
        ${field('Состав заказа',input('composition',d.actionData.composition||sample().products.slice(0,2).map(x=>x[0]).join(', '),'required'))}
        ${field('Дата завершения',input('eventDate',d.eventDate,'type="date" required'))}
        <div class="checklist">
        <label><input type="checkbox" name="ready" ${d.actionData.ready?'checked':''}>Договор, предоплата и исполнение подтверждены</label>
        <label><input type="checkbox" name="finished" ${d.actionData.finished?'checked':''}>Работы завершены</label>
        <label><input type="checkbox" name="paid" ${d.finishVerified?'checked':''}>Оплата получена полностью</label></div>`);
      return;
    case 'note':form('Заметка','note',field('Текст',textarea('note','','required')));return;
    case 'accept':
      form('Ответ по КП','accept',`${input('id',d.id,'type="hidden"')}${field('Результат разговора','<select name="result"><option value="yes">Посмотрел, состав подходит</option><option value="later">Ещё не посмотрел</option><option value="change">Нужно изменить состав</option></select>')}`);
      return;
    case 'written':form('Письменное подтверждение','written',field('Что подтвердил клиент',textarea('written',d.depositNote,'required')));return;
    case 'feedback':
      form('Обратная связь','feedback',`<p>Задача «Как прошло?» на следующий день после ${sample().post}.</p>
        ${field('Комментарий клиента',textarea('feedback'))}
        <div class="checklist"><label><input type="checkbox" name="complaint">Клиент сообщил о проблеме</label></div>
        ${field('Ответственный за жалобу','<select name="owner"><option>Лена Круглова</option><option>Саша Ветрова</option></select>')}`);
      return;
    case 'occasion':
      form('Следующий повод','occasion',`${field('Повод',input('occasion',d.occasion||'Годовщина открытия','required'))}
        ${field('Дата',input('date','2027-10-18','type="date" required'))}
        <div class="checklist"><label><input type="checkbox" name="consent" ${d.consent?'checked':''}>Клиент согласен получать предложения</label></div>
        ${field('Действие','<select name="outreach"><option value="plan">Внутренняя задача</option><option value="ad">Рекламное касание</option></select>')}`);
      return;
    case 'discount':
      form('Скидка','discount',`${field('Скидка, %',input('discount',d.discount||5,'type="number" min="1" max="30" required'))}
         ${field('Причина скидки',textarea('reason',d.discountReason,'required'))}`,'Запросить подтверждение');
      return;
    case 'approve':
      if(!activeRole()||d.discountStatus!=='pending')return;
      d.discountStatus='approved';
      log(d,'Руководитель согласовал скидку');
      refresh('Скидка одобрена');
      return;
    case 'preview':
      preview=!preview;
      refresh();
      return;
    case 'send':
      if(!checked(d)){inlineError('Проверьте все пять пунктов перед отправкой.');return;}
      if(d.discountStatus==='pending'){inlineError('Руководитель ещё не согласовал скидку.');return;}
      form('Отправить предложение','send',`${field('Канал отправки','<select name="channel"><option value="mail">Почта</option><option value="messenger">Мессенджер</option></select>')}`,'Отправить КП');
      return;
    case 'cohort':{
      const s=reportStats(brand,month);
      form('Состав обращений','cohort',`<dl>${pair('Первичных контактов',s.unique.length)}${pair('Повторных контактов',s.dup)}${pair('Уточняли только цену',s.price)}${pair('С оплатой к дате отчёта',s.paid)}</dl>`,'Закрыть');
      return;
    }
  }
}
modal.addEventListener('submit',event=>{
  event.preventDefault();
  const f=event.target;
  const formData=new FormData(f);
  const v=name=>formData.get(name)?.trim()||'';
  const d=find(v('id'));
  let message='Сохранено';
  switch(f.dataset.form){
    case 'move':{
      const result=tryMove(d,Number(v('to')));
      if(result===false)return;
      if(result!==true){fail(result);return;}
      message='Сделка перенесена';
      break;
    }
    case 'loss':
      if(!v('quote')){fail('Запишите слова клиента.');return;}
      Object.assign(d,{stage:8,loss:v('reason'),lossWho:v('speaker'),lossQuote:v('quote'),lossDate:v('date'),done:true});
      addTask(d,'return','Вернуться к разговору после отказа',d.lossDate);
      log(d,'Зафиксирован отказ и назначена дата возврата');
      range=2;
      message='Отказ сохранён. Задача создана';
      break;
    case 'edit':{
      const number=v('telephone');
      if(number!=='+7 (___) ___-__-__'&&!/^\+7 \(\d{3}\) \d{3}-\d{2}-\d{2}$/.test(number)){
        fail('В номере не хватает цифр.');return;
      }
      d.contact=v('contact');d.who=v('who');d.why=v('why');d.eventDate=v('eventDate');
      d.telephone=number.includes('_')?'':number;
      d.verifiedBrief=true;d.intro=true;d.finishVerified=formData.has('paid');
      sample().fields.slice(0,6).forEach(([name])=>{d.actionData[name]=v(name);});
      Object.assign(d.actionData,{composition:v('composition'),ready:formData.has('ready'),finished:formData.has('finished')});
      log(d,'Договорённости обновлены');
      break;
    }
    case 'note':if(!v('note')){fail('Введите текст заметки.');return;}log(d,v('note'));break;
    case 'accept':
      if(!d.offerSent){fail('Сначала отправьте КП.');return;}
      if(v('result')==='yes')closeOfferTask(d);
      else {
        const change=v('result')==='change';
        log(d,change?'Клиент попросил изменить состав':'Клиент ещё не посмотрел КП');
        addTask(d,'offer-one',change?'Уточнить новый состав':'Уточнить, подходит ли КП','2027-03-17');
        if(change){d.offerSent=false;d.offerChecked=[];d.stage=2;d.task='Проверить новую версию КП';}
      }
      break;
    case 'written':
      if(!v('written')){fail('Запишите подтверждение клиента.');return;}
      d.written=true;d.depositNote=v('written');log(d,'Получено письменное подтверждение');
      break;
    case 'feedback':
      if(formData.has('complaint')&&!v('feedback')){fail('Опишите проблему клиента.');return;}
      scheduleFeedback(d);
      if(formData.has('complaint'))addTask(d,'complaint','Разобрать жалобу клиента','2027-03-20',v('owner'));
      if(v('feedback'))log(d,'Обратная связь: '+v('feedback'));
      message='Задача сохранена';
      break;
    case 'occasion':
      if(v('outreach')==='ad'&&!formData.has('consent')){fail('Для рекламного касания нужно согласие клиента.');return;}
      if(!v('occasion')){fail('Запишите следующий повод.');return;}
      d.occasion=v('occasion');d.consent=formData.has('consent');
      addTask(d,'occasion',v('outreach')==='ad'?'Предложить к дате: '+d.occasion:d.occasion,v('date'));
      log(d,'Запланирован следующий повод');
      message='Задача создана';
      break;
    case 'discount':
      if(!v('reason')){fail('Укажите причину скидки.');return;}
      d.discount=Number(v('discount'));d.discountReason=v('reason');d.discountStatus='pending';
      log(d,'Скидка отправлена на согласование');
      message='Скидка ждёт подтверждения';
      break;
    case 'send':
      if(v('channel')==='messenger'){fail('Мессенджер недоступен. Выберите почту или повторите позже.');return;}
      if(!checked(d)||d.discountStatus==='pending'){fail('Сначала завершите проверку КП.');return;}
      sendOffer(d);
      message='КП отправлено';
      break;
    case 'cohort':modal.close();return;
  }
  modal.close();
  refresh(message);
});
document.addEventListener('click',event=>{
  const a=event.target.closest('[data-route]');
  if(a&&!event.ctrlKey&&!event.metaKey&&!event.shiftKey&&!event.altKey){
    event.preventDefault();
    const p=new URL(a.href).searchParams;
    const changedContext=Number(p.get('variant'))!==concept||p.get('business')!==brand;
    const changedScreen=p.get('screen')!==view;
    if(changedContext||changedScreen){query='';filter='';range=0;order='active';preview=false;reportMode='current';}
    history.pushState(null,'',a.href);
    readURL();render(true);window.scrollTo(0,0);
    return;
  }
  const control=event.target.closest('[data-action]');
  if(control)handleAction(control.dataset.action,control);
});
document.addEventListener('input',event=>{
  const field=event.target;
  if(field.id==='search'){query=field.value;updateResults();}
  if(field.name==='telephone'){
    const raw=field.value;
    let digits=raw.replace(/\D/g,'');
    if(raw.startsWith('+7')||/^[78]$/.test(raw)||digits.length===11&&/^[78]/.test(digits))digits=digits.slice(1);
    digits=digits.slice(0,10);
    let i=0;
    field.value='+7 (___) ___-__-__'.replaceAll('_',()=>digits[i++]||'_');
    const next=field.value.indexOf('_');
    field.setSelectionRange(next<0?field.value.length:next,next<0?field.value.length:next);
  }
});
modal.addEventListener('keydown',event=>{
  const target=event.target;
  if(target.name!=='telephone'||event.key!=='Backspace'||target.selectionStart!==target.selectionEnd)return;
  const caret=target.selectionStart;
  const left=target.value.slice(4,caret);
  const digit=left.search(/\d[^\d]*$/);
  if(digit<0)return;
  event.preventDefault();
  target.value=target.value.slice(0,4+digit)+target.value.slice(5+digit);
  target.dispatchEvent(new InputEvent('input',{bubbles:true,inputType:'deleteContentBackward'}));
});
modal.addEventListener('focusin',event=>{
  if(event.target.name==='telephone'&&event.target.value.includes('_')){
    const index=event.target.value.indexOf('_');
    event.target.setSelectionRange(index,index);
  }
});
document.addEventListener('change',event=>{
  const node=event.target;
  if(Object.hasOwn(node.dataset,'check')){
    const d=deal();
    const idx=Number(node.dataset.check);
    d.offerChecked=d.offerChecked.filter(x=>x!==idx);
    if(node.checked)d.offerChecked.push(idx);
    document.querySelector('.verify progress').value=d.offerChecked.length;
    document.querySelector('.verify .section-head strong').textContent=`${d.offerChecked.length} из ${checks.length}`;
    document.querySelector('#offer-error').hidden=true;
    persist();
  }
  switch(node.dataset.change){
    case 'filter':filter=node.value;updateResults();break;
    case 'order':order=node.value;updateResults();break;
    case 'role':go({role:node.value},false);shell.querySelector('#role').focus();break;
    case 'month':month=node.value;refresh();break;
    case 'report-mode':reportMode=node.value;refresh();break;
  }
});
document.addEventListener('dragstart',event=>{
  const card=event.target.closest('[data-drag]');
  if(!card)return;
  dragId=card.dataset.drag;
  event.dataTransfer.setData('text/plain',dragId);
  event.dataTransfer.effectAllowed='move';
});
document.addEventListener('dragover',event=>{
  const lane=event.target.closest('[data-drop]');
  if(!lane||!dragId)return;
  event.preventDefault();
  event.dataTransfer.dropEffect='move';
  highlightDrop(lane);
});
function highlightDrop(lane){
  shell.querySelectorAll('[data-drop].over').forEach(marked=>{if(marked!==lane)marked.classList.remove('over');});
  lane?.classList.add('over');
}
function dropDeal(id,lane){
  highlightDrop(null);
  if(!lane)return;
  const d=find(id);
  const to=Number(lane.dataset.drop);
  if(to===d.stage)return;
  const result=tryMove(d,to);
  if(result===true)refresh('Сделка перенесена');
  if(typeof result==='string'){
    moveDialog(d);
    modal.querySelector('select').value=String(to);
    fail(result);
  }
}
document.addEventListener('dragend',()=>{
  dragId=null;
  highlightDrop(null);
});
document.addEventListener('drop',event=>{
  const lane=event.target.closest('[data-drop]');
  if(!lane||!dragId)return;
  event.preventDefault();
  dropDeal(dragId,lane);
  dragId=null;
});

let touchDrag;
const laneAt=(x,y)=>document.elementFromPoint(x,y)?.closest('[data-drop]');
function followTouchDrag(){
  if(!touchDrag)return;
  const {x,y}=touchDrag;
  const edge=52;
  if(y<edge)window.scrollBy(0,-8);
  else if(y>window.innerHeight-edge)window.scrollBy(0,8);
  highlightDrop(laneAt(x,y));
  touchDrag.frame=requestAnimationFrame(followTouchDrag);
}
shell.addEventListener('pointerdown',event=>{
  const grip=event.target.closest('.drag-grip');
  if(!grip||event.pointerType==='mouse'||touchDrag)return;
  grip.setPointerCapture(event.pointerId);
  touchDrag={id:grip.closest('[data-drag]').dataset.drag,pointer:event.pointerId,x:event.clientX,y:event.clientY};
  touchDrag.frame=requestAnimationFrame(followTouchDrag);
});
shell.addEventListener('pointermove',event=>{
  if(touchDrag?.pointer!==event.pointerId)return;
  touchDrag.x=event.clientX;
  touchDrag.y=event.clientY;
});
function endTouchDrag(event){
  if(touchDrag?.pointer!==event.pointerId)return;
  const {id,frame}=touchDrag;
  touchDrag=null;
  cancelAnimationFrame(frame);
  dropDeal(id,event.type==='pointerup'?laneAt(event.clientX,event.clientY):null);
}
shell.addEventListener('pointerup',endTouchDrag);
shell.addEventListener('pointercancel',endTouchDrag);
shell.addEventListener('lostpointercapture',endTouchDrag);
narrowBoard.addEventListener('change',()=>{
  if(concept!==2||view!=='pipeline')return;
  shell.querySelector('.deal-sheet[open]')?.close();
  render();
});
window.addEventListener('popstate',()=>{readURL();query='';filter='';preview=false;render(true);});
range=0;month='march';reportMode='current';
readURL();
render();
