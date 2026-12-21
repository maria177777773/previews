(()=>{
'use strict';
const $=id=>document.getElementById(id);
function read(key){try{return JSON.parse(localStorage.getItem(key))||{}}catch{return {}}}
function download(name,blob){
 const a=document.createElement('a');a.download=name;a.href=URL.createObjectURL(blob);a.click();
 setTimeout(()=>URL.revokeObjectURL(a.href),30000);
}
const lessons=[
 ['Читатель','Кому вы хотите помочь?','Вспомните одного человека, который недавно попросил вашего совета. Запишите его вопрос дословно. Опишите, что он сможет сделать после чтения.','Вместо «Для руководителей» попробуйте «Для продюсера, который впервые отвечает за вход 800 гостей и боится очереди».','Мой читатель и его вопрос'],
 ['Замысел','О чём ваша книга?','Сформулируйте одну мысль, которую сможете доказать на нескольких примерах. Вспомните, с каким привычным советом вы не согласны и почему.','«Чтобы найти причину очереди, пройдите путь гостя. Иногда новый указатель полезнее ещё двух администраторов».','Главная мысль книги'],
 ['Истории','Когда пришлось выбирать?','Расскажите о моменте, когда обычное решение не сработало. Что вы увидели, между чем выбирали и чем всё закончилось? Добавьте ещё два коротких эпизода и отметьте, что нужно проверить.','Запишите в трёх строках событие, решение и результат. Вынесите имена и цифры, которые надо сверить, в конец заметки.','Истории из практики'],
 ['Оглавление','В каком порядке читать?','Превратите истории в вопросы читателя. Что ему нужно узнать до начала работы, в трудный момент и после него? Введите по одной главе на строку.','Как проверить маршрут до открытия дверей?\nОткуда очередь, если есть свободные стойки?\nКак понять, помогли ли изменения?','Оглавление'],
 ['Первая глава','С какой сцены начнёте?','Возьмите один эпизод из третьего урока. Начните с действия, добавьте деталь, которая изменила решение, и объясните выбор. Прочитайте вслух и уберите слова, которые вы бы не произнесли.','«Очередь дошла до лестницы. Я встала в хвост и увидела то же, что и гости. Колонна закрывала обе свободные стойки регистрации».','Черновик первой главы']
];
const key='bureau-course-1',data=read(key);
let page=Number.isInteger(data.page)&&data.page>=0&&data.page<6?data.page:0;
const note=t=>$('saveNote').textContent=t;
function save(){
 data.page=page;
 try{localStorage.setItem(key,JSON.stringify(data));note('Текст сохранён в этом браузере')}
 catch{note('Не удалось сохранить текст. Скачайте ZIP до выхода.')}
 progress();
}
for(const id of ['draftName','draftTitle']){
 $(id).value=data[id]||'';
 $(id).oninput=()=>{data[id]=$(id).value;save();if(page===5)show()};
}
function progress(){
 let count=0;
 lessons.forEach(([name],i)=>{
   const done=!!data[i]?.trim();if(done)count++;
   const b=$('bookSteps').children[i];b.lastElementChild.textContent=(done?'✓ ':('0'+(i+1)+'  '))+name;
   b.setAttribute('aria-current',i===page?'step':'false');
 });
 $('done').textContent='Заполнено '+count+' из 5';$('draftProgress').value=count;
}
function manuscript(){
 return [data.draftTitle||'Моя книга',data.draftName,...lessons.map((l,i)=>l[4]+'\n'+(data[i]?.trim()||'Пока нет текста'))].filter(Boolean).join('\n\n');
}
function jump(n){
 if(active){note('Сначала завершите распознавание');return}
 if(page===n)return;
 page=n;show();save();
 const el=document.querySelector('.sheet'),reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
 if(!reduced)el.animate?.([{opacity:.55,transform:'perspective(1200px) rotateY(-7deg)'},{opacity:1,transform:'none'}],{duration:380,easing:'ease-out'});
 const desk=document.querySelector('.paperDesk');
 if(el.getBoundingClientRect().top<75||el.getBoundingClientRect().top>innerHeight*.65)
   (innerWidth<=760?el:desk).scrollIntoView?.({block:'start',behavior:reduced?'instant':'smooth'});
}
lessons.forEach((l,i)=>{const b=document.createElement('button');b.innerHTML='<span></span>';b.onclick=()=>jump(i);$('bookSteps').append(b)});
$('viewOutline').onclick=()=>jump(5);
$('backPage').onclick=()=>jump(page-1);
$('nextPage').onclick=()=>page===5?$('exportBook').click():jump(page+1);
const clips=new Map(),urls=[];
let active=null,db;
function show(){
 const q=$('questions');q.replaceChildren();progress();
 $('lessonImage').src=['window.jpg','plan.jpg','correspondence.jpg','press.jpg','hands.jpg','atelier.jpg'][page];
 $('lessonCaption').textContent=['Ваш читатель','Замысел книги','Истории из практики','Оглавление','Первая глава','Ваша рукопись'][page];
 $('clips').hidden=page===5;$('backPage').disabled=page===0;
 $('nextPage').textContent=page===5?'Скачать ZIP ↓':page===4?'Собрать основу →':'Дальше →';
 if(page===5){
  q.innerHTML='<h3>Основа вашей книги</h3><pre></pre><p></p>';
  q.querySelector('pre').textContent=manuscript();
  q.querySelector('p').textContent='Записей в архиве: '+clips.size+'. Для правок откройте нужный урок.';
 }else{
  const [,title,how,example,label]=lessons[page];
  q.innerHTML='<b>Урок '+(page+1)+' из 5</b><h3>'+title+'</h3><p>'+how+'</p><details><summary>Посмотреть пример</summary><p>'+example+'</p></details>';
  if(page&&data[page===4?2:page-1]){
   const ref=document.createElement('details');ref.innerHTML='<summary>Ваши записи из урока '+(page===4?3:page)+'</summary><p></p>';
   ref.lastChild.textContent=data[page===4?2:page-1];q.append(ref);
  }
  q.insertAdjacentHTML('beforeend','<label>'+label+'<textarea id="answer" rows="4" placeholder="Напишите здесь или ответьте голосом…"></textarea></label><button class="under" id="dictate">Продиктовать ответ</button><small id="speechStatus" role="status"></small>');
  $('answer').value=data[page]||'';$('answer').oninput=()=>{data[page]=$('answer').value;save()};
  $('dictate').onclick=()=>recognize(null);
 }
 showClips();
}
function showClips(){
 urls.splice(0).forEach(u=>URL.revokeObjectURL(u));$('clipList').replaceChildren();
 for(const clip of clips.values()){
  if(clip.page!==page)continue;
  const item=document.createElement('div');
  item.innerHTML='<b></b><audio controls preload="metadata"></audio><button class="under">Расшифровать</button> <button class="removeClip">Удалить запись</button>';
  item.firstChild.textContent=clip.file.name;
  const audio=item.querySelector('audio');audio.src=URL.createObjectURL(clip.file);urls.push(audio.src);
  item.querySelector('button').onclick=()=>recognize(audio);
  item.lastChild.onclick=async()=>{
   if(active||!confirm('Удалить эту запись из тетради? Текст останется.'))return;
   try{if(db)await transaction('delete',clip.id);clips.delete(clip.id);showClips()}catch{note('Не удалось удалить запись')}
  };
  $('clipList').append(item);
 }
}
function transaction(op,arg){
 return new Promise((ok,fail)=>{
   const tx=db.transaction('audio','readwrite'),store=tx.objectStore('audio');
   const r=op==='getAll'?store.getAll():store[op](arg);
   tx.oncomplete=()=>ok(r.result);tx.onabort=()=>fail(tx.error);
 });
}
async function loadClips(){
 try{
  db=await new Promise((ok,fail)=>{
    const req=indexedDB.open('bureau-notebook',1);
    req.onupgradeneeded=()=>req.result.createObjectStore('audio',{keyPath:'id'});
    req.onsuccess=()=>ok(req.result);req.onerror=fail;
  });
  for(const clip of await transaction('getAll'))clips.set(clip.id,clip);
  if(!active)showClips();
 }catch{db=null;$('recordings').parentElement.nextElementSibling.textContent='Хранилище аудио недоступно. Записи останутся только до закрытия страницы. Скачайте ZIP.'}
}
const loaded=loadClips();
$('recordings').onchange=async e=>{
 const files=[...e.target.files],target=page;e.target.value='';
 await loaded;
 let total=[...clips.values()].reduce((v,c)=>v+c.file.size,0);
 const warnings=[];
 for(const file of files){
   if(!/\.(mp3|wav|oga|ogg|opus|m4a|webm|aac|flac|mp4)$/i.test(file.name)||!file.size||file.size>25*1024**2||total+file.size>100*1024**2){
    warnings.push('Проверьте размер и формат файла '+file.name);continue;
   }
   const clip={page:target,id:Date.now()+'-'+Math.random(),file};
   try{if(!db)throw Error();await transaction('put',clip)}
   catch{warnings.push('Запись только до закрытия страницы. Скачайте архив.')}
   clips.set(clip.id,clip);total+=file.size;
 }
 if(!active)showClips();
 if(warnings.length)$('recordings').parentElement.nextElementSibling.textContent=warnings.join(' ');
};
$('exportBook').onclick=async()=>{
 await loaded;
 try{
  const files={'Основа книги.txt':fflate.strToU8('\ufeff'+manuscript())};
  let n=0;
  for(const c of clips.values()){
   const name=c.file.name.replace(/[^а-яА-ЯёЁa-z0-9._ -]/g,'_');
   files[(c.page+1)+' '+lessons[c.page][0]+'/'+(++n)+'-'+name]=new Uint8Array(await c.file.arrayBuffer());
  }
  download('Моя книга.zip',new Blob([fflate.zipSync(files,{level:0})],{type:'application/zip'}));
 }catch{note('Не удалось собрать архив. Скачиваю текст отдельно.');download('Моя книга.txt',new Blob([manuscript()]))}
};
function recognize(audio){
 const status=$('speechStatus');
 if(active){active.stop();return}
 const Speech=window.SpeechRecognition||window.webkitSpeechRecognition;
 const chrome=Number(navigator.userAgent.match(/Chrome\/(\d+)/)?.[1]||0);
 if(!Speech||audio&&(!audio.captureStream||chrome<135)){
  status.textContent='Распознавание здесь недоступно. Вставьте расшифровку вручную или используйте диктовку на клавиатуре.';return;
 }
 if(!confirm((audio?'Запись будет воспроизведена.':'Включится микрофон.')+' Браузер может отправить аудио своему сервису распознавания. Продолжить?'))return;
 const rec=new Speech();rec.lang='ru-RU';rec.continuous=true;active=rec;
 const field=$('answer'),btn=$('dictate');
 let received=false,failed=false;
 function finish(){
   if(active!==rec)return;
   active=null;if(audio){audio.onended=null;audio.pause()}
   btn.textContent='Продиктовать ответ';
   status.textContent=failed||!received?'Не удалось распознать всю запись. Проверьте текст или вставьте расшифровку вручную.':'Проверьте имена, цифры и полноту текста.';
 }
 rec.onresult=e=>{
   for(let i=e.resultIndex;i<e.results.length;i++)if(e.results[i].isFinal){
     field.value+=(field.value?' ':'')+e.results[i][0].transcript.trim();field.oninput();received=true;
   }
 };
 rec.onerror=()=>{failed=true;finish()};rec.onend=finish;
 btn.textContent='Остановить распознавание';status.textContent='Идёт распознавание…';
 try{
  if(audio){
   audio.currentTime=0;
   audio.play().then(()=>{
    if(active!==rec)return;
    const track=audio.captureStream().getAudioTracks()[0];
    if(!track)throw Error();
    audio.onended=()=>rec.stop();rec.start(track);
   }).catch(()=>{failed=true;finish()});
  }else rec.start();
 }catch{failed=true;finish()}
}
function route(){
 if(document.body.dataset.route!=='mine'){
  if(active){active.abort();active=null}document.querySelectorAll('#clipList audio').forEach(el=>{if(!el.paused)el.pause()});return;
 }
 for(const [id,prop] of [['draftTitle','title'],['draftName','author']]){
  if(!data[id]&&window.bookData?.[prop]){data[id]=$(id).value=window.bookData[prop];save()}
 }
 show();
}
window.addEventListener('bureauRoute',route);route();
})();
