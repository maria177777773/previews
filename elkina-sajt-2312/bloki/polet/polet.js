// Блок «Полёт»: прокрутка, мышь, палец или стрелки двигают камеру сквозь снимки, нажатие пролетает внутрь работы.
// Прокрутка страницы не перехватывается: сцена липнет к экрану обычным position:sticky.
(()=>{'use strict';
const V=document.querySelector('.polet');if(!V)return;
const RAB=/*DANNYE*/[
{"k":"dzhentlmeny","w":880,"h":495,"z":1,"c":"#e2a51f","n":"«Джентльмены»","t":"Сайт о сериале с досье на каждого героя."},
{"k":"che-chitay","w":780,"h":1040,"z":1,"c":"#c6ff2e","n":"Плакат «Читай как Чегевара»","t":"Зовёт сотрудников в книжный клуб: навёл камеру на плакат и записался."},
{"k":"multik-balet","w":1040,"h":585,"z":1,"c":"#b4501e","n":"Мультфильм про Тендер-Печь","t":"Рассказывает, как печь помогла тендерному отделу."},
{"k":"antarktida","w":1040,"h":585,"z":1,"c":"#1450e0","n":"Сайт экспедиции в Антарктиду","t":"Листаете вниз, лёд расступается, и корабль идёт к пингвинам.","u":"https://maria177777773.github.io/previews/elkina-antarktida-2312/"},
{"k":"chel-plakat","w":1040,"h":650,"z":1,"c":"#ff2e93","n":"Плакат «Человеки»","t":"Сразу видно, кого можно позвать на мероприятие."},
{"k":"volna-fm","w":880,"h":495,"z":1,"c":"#3a2be0","n":"Planet FM","t":"Радиостанции всего мира: повернули планету, нажали на точку и слушаете."},
{"k":"noonward","w":1040,"h":608,"z":1,"c":"#ff9a3c","n":"Бюро путешествий","t":"Летим вслед за полуднем: туры на Байкал, в Африку и Антарктиду.","f":4,"u":"https://maria177777773.github.io/previews/elkina-noonward-2312/"},
{"k":"afrika","w":880,"h":496,"z":1,"c":"#e08a2c","n":"Сайт путешествия в Африку","t":"Закат у баобабов и маршрут на 21 день."},
{"k":"tender","w":1040,"h":601,"z":1,"c":"#1c36d6","n":"«Тендер-Печь»","t":"Смета по тендерному заданию за 15 минут, а не за несколько дней."},
{"k":"che-chitaem","w":780,"h":1040,"z":1,"c":"#ffe100","n":"Плакат «Че читаем?»","t":"Объясняет клуб за минуту: книга в месяц, встречи с командой, песо за главы."},
{"k":"kniga","w":880,"h":495,"z":1,"c":"#ff7a26","n":"Обложка книги","t":"Листается прямо на сайте, и цвет страницы меняется вместе с историей."},
{"k":"ogonek","w":1040,"h":585,"z":1,"c":"#1d3f7a","n":"Новогодний мультфильм «Огонёк»","t":"Бурундучок несёт домой огонёк для ёлки. История без слов.","u":"kejsy/#ogonek","s":"Смотреть"},
{"k":"film-kot","w":900,"h":506,"z":0,"c":"#c9853c","n":"Кадр фильма «Человеки»","t":"Крёстная с белым котом представляет проект на защите."},
{"k":"che-ryad","w":1040,"h":585,"z":1,"c":"#ff2e93","n":"Обложка «Книжный клуб»","t":"Узнаваемое лицо клуба Че для экрана и чата."},
{"k":"baikal","w":880,"h":495,"z":1,"c":"#2f5f7d","n":"Зимний тур на Байкал","t":"Семь дней тура за три минуты: лёд, юрты, нерпы и погружение."},
{"k":"ant-pingviny","w":1040,"h":585,"z":1,"c":"#ee3f1a","n":"Антарктида: пингвины","t":"Пингвины прыгают в воду прямо на странице, и хочется поехать.","u":"https://maria177777773.github.io/previews/elkina-antarktida-2312/"},
{"k":"chel-sajt","w":1040,"h":650,"z":1,"c":"#ff2e93","n":"Сайт «Человеки»","t":"Команда на мероприятие одной заявкой, от хостес до ведущего."},
{"k":"koreshki","w":900,"h":506,"z":0,"c":"#1f3cff","n":"Обложка «Корешки»","t":"У клуба Че есть свои герои: книги, с которыми дружат."},
{"k":"hlyup","w":880,"h":495,"z":1,"c":"#ff4a17","n":"Раменная «Хлюп»","t":"Гость сам собирает миску рамена и сразу видит её на экране."},
{"k":"multik-nachalo","w":900,"h":506,"z":0,"c":"#a8561c","n":"Героиня мультфильма","t":"Тендерный отдел в старинной избе: рассказ о сметах смотрят как сказку."},
{"k":"che-revolyuciya","w":900,"h":506,"z":0,"c":"#ffb000","n":"Плакат «Революция»","t":"«Начинается с одной страницы»: первый шаг в клуб совсем небольшой."},
{"k":"tigry","w":880,"h":495,"z":1,"c":"#ffdb3c","n":"Игра «Голодные тигры»","t":"Надиктовали, что съели, и ИИ посчитал калории, белки, жиры и углеводы."},
{"k":"pomestie","w":1040,"h":585,"z":1,"c":"#3a1430","n":"«Джентльмены»: поместье в разрезе","t":"Листаете вниз и проходите сквозь землю: сверху газон, снизу тайная ферма.","f":4},
{"k":"che-vozhd","w":1040,"h":585,"z":1,"c":"#ffe600","n":"Обложка «Вождь смотрит»","t":"Шутка, после которой неловко не открыть книгу."},
{"k":"film-lyudi","w":900,"h":319,"z":0,"c":"#e6006e","n":"Кадр «Кого позвать»","t":"Показывает на защите проекта, кого можно заказать на праздник."},
{"k":"che-ekrany","w":880,"h":495,"z":1,"c":"#1f1fff","n":"Приложение клуба Че","t":"Голосование за книгу, вызовы недели и награды в телефоне."},
{"k":"multik-pech","w":900,"h":506,"z":0,"c":"#b4501e","n":"Печь из мультфильма","t":"Объясняет сервис для смет без схем и терминов."},
{"k":"che-neon","w":900,"h":506,"z":0,"c":"#b04a34","n":"Неоновая вывеска «Читай!»","t":"Зовёт в книжный клуб прямо с кирпичной стены."},
{"k":"chel-girlyanda","w":900,"h":428,"z":0,"c":"#ff2e93","n":"Баннер «Человеки»","t":"Пять ролей в одном кадре: клиент сразу видит выбор."},
{"k":"che-ochki","w":900,"h":506,"z":0,"c":"#ff8a00","n":"Обложка «Читай до победы»","t":"Клуб для тех, кто меняет правила: идея понятна с первого взгляда."},
{"k":"hr-panel","w":920,"h":518,"z":1,"c":"#d9d4ff","n":"HR-панель","t":"Вакансия создаётся из одной строки. Отклики и расписание в той же панели.","vl":"farfor"},
{"k":"chel-moroz","w":1040,"h":529,"z":1,"c":"#e0185f","n":"Плакат «Человеки» к праздникам","t":"Дед Мороз, промо и официант: на праздник можно позвать всех сразу."},
{"k":"che-polka","w":864,"h":806,"z":0,"c":"#fff1dc","n":"Плакат «Всё это ты прочитаешь»","t":"Показывает книжную полку клуба: сразу ясно, что будем читать."},
{"k":"stend","w":1040,"h":880,"z":1,"c":"#ffd23f","n":"Примерка бренда","t":"Гость сразу видит своё название на мебели и меняет цвет, градиент и узор.","f":6},
{"k":"chel-propuska","w":900,"h":507,"z":0,"c":"#ffc6de","n":"Пропуска «Человеки»","t":"Имя и роль: видно, кто пришёл на смену."},
{"k":"che-vesti","w":900,"h":506,"z":0,"c":"#e9e2d0","n":"Газета «Вести книжного клуба»","t":"Новости клуба подаются как экстренный выпуск."},
{"k":"komandnaya","w":590,"h":720,"z":0,"c":"#ffd42e","n":"Командная игра","t":"Учит менеджера предлагать клиенту сопутствующие услуги."},
{"k":"che-stena","w":900,"h":506,"z":0,"c":"#ff8a00","n":"Обложка «А ты читаешь?»","t":"Один вопрос, на который хочется ответить «да»."},
{"k":"chel-stikery","w":900,"h":501,"z":0,"c":"#ff2e93","n":"Стикеры «Человеки»","t":"Исполнители отвечают на смену стикером: «Беру смену!»"},
{"k":"che-sup","w":864,"h":779,"z":0,"c":"#fff1dc","n":"Плакат «Книжный суп»","t":"Делает из корпоративного чтения вкусную историю."},
{"k":"hr-sakura","w":900,"h":507,"z":0,"c":"#ffc2dc","n":"HR-панель, тема «Сакура»","t":"Написали, кого ищете, и вакансия уже создаётся.","vl":"sakura"},
{"k":"ant-marshrut","w":1040,"h":585,"z":1,"c":"#1238b8","n":"Антарктида: маршрут по дням","t":"Путешественник заранее видит, где окажется в каждый день экспедиции.","u":"https://maria177777773.github.io/previews/elkina-antarktida-2312/"},
{"k":"bot-kp","w":900,"h":737,"z":0,"c":"#cfe0ec","n":"Бот для предложений","t":"Короткий диалог, и коммерческое предложение готово в PDF."},
{"k":"bot-dogovor","w":900,"h":737,"z":0,"c":"#cfe0ec","n":"Бот для договоров","t":"Договор и счёт за 3-5 минут диалога."},
{"k":"bot-nalog","w":900,"h":900,"z":0,"c":"#cfe0ec","n":"Налоговый бот","t":"Считает налоги, готовит платёжку и напоминает о сроках."},
{"k":"totalizator","w":701,"h":537,"z":0,"c":"#bdf0d2","n":"Тотализатор баннеров","t":"Команда угадывает лучшие баннеры ещё до запуска."}
]/*KONETS*/;
const N=RAB.length,mod=(a,n)=>((a%n)+n)%n,zazh=(a,b,c)=>Math.max(b,Math.min(c,a));
const tihoM=matchMedia('(prefers-reduced-motion:reduce)'),BAZA=V.dataset.img||'img/',PLAV='cubic-bezier(.2,.75,.2,1)';
const el=(t,k,x)=>{const e=document.createElement(t);if(k)e.className=k;if(x!=null)e.textContent=x;return e;};
const strelka=d=>`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`;
const put=(i,m,n)=>BAZA+RAB[i].k+(n?'-'+n:'')+(m?'-m':'')+'.webp';
/* живой снимок: кадры одной работы сменяют друг друга, их число в поле f; b с названием остаётся сверху */
const poverh=(kuda,x)=>kuda.insertBefore(x,kuda.querySelector('b'));
const smena=(i,m,kuda)=>{const n=RAB[i].f;if(!n||tiho)return;for(let j=1;j<n;j++){const x=el('img','pl-smena');x.alt='';x.decoding='async';x.draggable=false;x.style.animationName='pl-smena'+n;x.style.animationDuration=n*3+'s';x.style.animationDelay=(j*3-.09*n)+'s';x.src=put(i,m,j+1);poverh(kuda,x);}};
/* ролик (поле v) и живые волны (поле vl). Идут только у работы, которую сейчас видно: остальные на паузе */
const ZHIV=[];
const zhivoe=(i,kuda,krupno)=>{
  const r=RAB[i];if(tiho||!(r.v||r.vl))return;const z={i,krupno,idet:false,t:Math.random()*20};
  if(r.v){const v=z.v=el('video','pl-zhiv');v.muted=v.loop=v.playsInline=true;v.setAttribute('muted','');v.preload='none';v.tabIndex=-1;v.setAttribute('aria-hidden','true');v.disablePictureInPicture=true;v.addEventListener('playing',()=>v.classList.add('pl-est'),{once:true});v.src=r.v;z.e=v;}
  else{const s=z.e=el('span','pl-zhiv'),c=el('canvas'),t=el('img');c.width=560;c.height=Math.round(560*r.h/r.w);z.x=c.getContext('2d');t.alt='';t.draggable=false;t.addEventListener('load',()=>{z.gotov=true;volna(z,0);s.classList.add('pl-est');dyshat();},{once:true});t.src=BAZA+r.k+'-t.webp';s.append(c,t);}
  poverh(kuda,z.e);ZHIV.push(z);dyshat();
};
function dyshat(){
  for(let n=ZHIV.length;n--;){
    const z=ZHIV[n];if(!z.e.isConnected){if(z.v){z.v.pause();z.v.removeAttribute('src');z.v.load();}ZHIV.splice(n,1);continue;}
    const d=z.krupno?0:glub(z.i),da=!tiho&&naEkrane&&!document.hidden&&(z.krupno||otkr<0&&K[z.i].vid&&d<9*S);
    if(da===z.idet)continue;z.idet=da;
    if(z.v){if(da)z.v.play().catch(()=>{z.idet=false;});else z.v.pause();}
  }
  if(!volnaId&&ZHIV.some(z=>z.x&&z.idet&&z.gotov))volnaId=requestAnimationFrame(volny);
}
let volnaId=0,volnaT=0,naEkrane=false;
function volny(t){
  volnaId=0;const zh=ZHIV.filter(z=>z.x&&z.idet&&z.gotov&&z.e.isConnected);if(!zh.length)return;volnaId=requestAnimationFrame(volny);
  if(t-volnaT<38)return;const dt=Math.min(.09,(t-volnaT)/1000);volnaT=t;zh.forEach(z=>volna(z,dt));
}
/* рисунок лент тот же, что в самой панели (блок «Работы»): три ленты сходятся к полю, справа выходит луч */
const TEMY={farfor:{f:[244,248,252],l:[139,149,250],c:[[92,189,221,139,149,250],[139,149,250,251,150,204],[251,150,204,253,147,81]]},sakura:{f:[255,240,244],l:[181,30,99],c:[[121,89,255,255,145,133],[240,98,174,174,57,170],[255,84,87,252,170,39]]}};
function volna(z,dt){
  const x=z.x,W=x.canvas.width,H=x.canvas.height,T=TEMY[RAB[z.i].vl],b=z.b||(z.b=x.createImageData(W,H)),d=b.data,sin=Math.sin,t=z.t+=dt*.85,L=W*.3152,R=W-L,cy=H/2,S=Math.min(W*.53,H);
  new Uint32Array(d.buffer).fill((0xff000000|T.f[2]<<16|T.f[1]<<8|T.f[0])>>>0);
  const line=(X,y,r,bl,c0,c1,c2,al)=>{const g=r+2.35*bl,a=Math.max(0,Math.floor(y-g)),q=Math.min(H,Math.ceil(y+g));
    for(let j=a,k=4*(a*W+X);j<q;j++,k+=W*4){const u=(j-y)/Math.max(r,.01),D=Math.max(0,(Math.abs(j-y)-r)/bl),e=D*D,o=al/(1+e*(1.9+e*(1.65+e*1.3))),v=1-o,w=o*(5+35*zazh(-u-.12,0,1));d[k]=v*d[k]+c0*o+w;d[k+1]=v*d[k+1]+c1*o+w;d[k+2]=v*d[k+2]+c2*o+w;}};
  const end=Math.ceil(L+(R-L)*.26);
  for(let X=0;X<end;X++){
    const f=X/L,g=Math.min(1,f),u=1-g,dy=.044*sin(t*1.56)*sin(g*Math.PI),r=S*(.025+.027*u*u+.005*sin(t*1.22-g*4)),bl=S*(.009+.116*u*u+.002*sin(t+g*6)),op=zazh((end-X)/(end-L),0,1)*(.8+.18*g);
    for(let i=0;i<3;i++){
      const c=T.c[i],val=i===0?-.295-.105*sin(g*4.6+.35+sin(t*.72)*1.42)-.039*sin(t*1.25+g*5):i===1?-.129+.19*Math.cos(g*5.25+.12+sin(t*.73)*1.14)+.035*sin(t*1.44):.295+.137*sin(g*5.12+.38-sin(t*.7)*1.28)+.037*sin(t*1.43-g*5);
      const y=cy+S*(dy+val*(1-g*g)*(1-.18*g)*(i===1?.96:1)+(i-1)*g*.024),m=i===1?.5+.48*sin(4.65*g-1.42+.4*sin(t)):g*g,D=(g-((t*.58+i/3)%1.6-.32))/.18,bk=40/(1+D*D),A=c[0]*(1-m)+c[3]*m,B=c[1]*(1-m)+c[4]*m,C=c[2]*(1-m)+c[5]*m;
      line(X,y,r*1.1,bl+S*.069,A,B,C,.16*op);line(X,y,r,bl,A+bk,B+bk,C+bk,op);
    }
  }
  for(let X=Math.round(R);X<W;X++){const u=(X-R)/(W-R);line(X,cy,S*.009,S*(.002+u*u*.048),...T.l,(.82-.8*u)*.94);line(X,cy,0,S*(.026+u*.062),...T.l,.35);}
  x.putImageData(b,0,0);
}

/* разметка: заголовок уже в HTML, остальное собираем здесь */
const shapka=V.querySelector('.pl-shapka'),scena=el('div','pl-scena'),mir=el('div','pl-mir'),kor=el('div','pl-koridor'),pult=el('div','pl-pult'),okno=el('div','pl-okno'),golos=el('p','pl-golos');
kor.setAttribute('role','group');kor.setAttribute('aria-label','Снимки работ, листайте стрелками влево и вправо');golos.setAttribute('aria-live','polite');
pult.innerHTML=`<button type="button" aria-label="Лететь назад">${strelka('M15 5l-7 7 7 7')}</button><button type="button" aria-label="Лететь вперёд">${strelka('M9 5l7 7-7 7')}</button>`;
okno.setAttribute('role','group');okno.setAttribute('aria-labelledby','pl-imya');
okno.innerHTML=`<button class="pl-nazad" type="button">${strelka('M15 5l-7 7 7 7')}<span>Назад в полёт</span></button><div class="pl-tekst"><h3 id="pl-imya" tabindex="-1"></h3><p></p><div class="pl-knopki"><button class="pl-dalshe" type="button">Дальше</button><button class="pl-hochu" type="button">Хочу похожее</button><a class="pl-sajt" target="_blank" rel="noopener" hidden>Открыть сайт</a></div></div>`;
const K=RAB.map((r,i)=>{
  const b=el('button','pl-karta'),l=el('span','pl-lico'),im=el('img');
  b.type='button';b.tabIndex=-1;b.setAttribute('aria-label',r.n);b.style.setProperty('--pl-r',r.w+'/'+r.h);l.style.background=r.c;
  im.dataset.uiSnimok='';im.alt='';im.width=r.w;im.height=r.h;im.decoding='async';im.draggable=false;im.addEventListener('load',()=>im.classList.add('pl-est'));
  l.append(im,el('b','',r.n));b.append(l);kor.append(b);
  return{b,im,z:null,vid:null,o:-1};
});
mir.append(kor);scena.append(shapka,mir,pult,okno,golos);V.append(scena);
const[kNazad,kVpered]=pult.querySelectorAll('button'),tekst=okno.querySelector('.pl-tekst'),h3=tekst.querySelector('h3'),stroka=tekst.querySelector('p'),bDalshe=tekst.querySelector('.pl-dalshe'),bHochu=tekst.querySelector('.pl-hochu'),bSajt=tekst.querySelector('.pl-sajt'),bVyhod=okno.querySelector('.pl-nazad');

let W=0,H=0,uz=false,P=1100,S=330,L=N*S,BL=550;   // экран, перспектива, шаг, длина круга, где снимок остаётся позади
let sv=0,pos=0,id=0,pt=0,ryadom=false,vidno=false,otkr=-1,fig=null,cvet=null,tyan=null,svoy=0,mx=0,my=0,cx=0,cy=0,samo=0,fokI=0,tiho=tihoM.matches,verh=0,letit=0;

/* место каждой работы в коридоре */
const M=RAB.map((r,i)=>{const a=(i*137.508+200)*Math.PI/180;return{c:Math.cos(a),s:Math.sin(a),q:r.z?.86:1.04};});
function razmer(){
  const w=scena.clientWidth,h=scena.clientHeight;if(!w)return;
  W=w;H=h;uz=W<=900;P=uz?900:1100;S=uz?300:330;L=N*S;BL=P*.5;
  kor.style.perspective=P+'px';
  RAB.forEach((r,i)=>{
    const k=r.w/r.h,pl=(uz?(r.z?.8:.62)*Math.min(W,H*.8):(r.z?.36:.26)*Math.min(W,H*1.75)); // ширина для снимка 16:10
    const sh=pl*Math.sqrt(k/1.6),vy=sh/k,m=M[i];
    m.w=sh;m.h=vy;m.x=m.c*W*(uz?.44:.43)*m.q;m.y=m.s*H*(uz?.36:.42)*m.q;
    K[i].b.style.width=sh.toFixed(1)+'px';if(!tiho)K[i].b.style.height=vy.toFixed(1)+'px';else K[i].b.style.height='';
  });
  if(otkr>=0)postavit();
  prokrutka();pusk();
}
/* вклад прокрутки страницы в положение камеры */
const HOD=()=>V.offsetHeight-H;
const vklad=()=>verh<0?-verh*(uz?4.2:4):-verh*1.4;
function prokrutka(){verh=zazh(V.getBoundingClientRect().top,-HOD()-H,H);mir.classList.toggle('pl-kromka',!tiho&&(verh>2||verh<-HOD()-2));}
const glub=(i,p=pos)=>mod(i*S-p+BL,L)-BL;           // расстояние от камеры до работы i
const gruz=(i,m)=>{const k=K[i];if(!k.zagr){k.zagr=true;k.im.src=put(i,m);if(RAB[i].f||RAB[i].v||RAB[i].vl)k.im.addEventListener('load',()=>{smena(i,m,k.im.parentNode);zhivoe(i,k.im.parentNode,false);},{once:true});}};

function kadr(t){
  id=0;if(tiho)return;
  const dt=Math.min(.05,(t-pt)/1000||.016);pt=t;let zh=false;
  if(samo>0&&vidno&&otkr<0){samo-=dt;sv+=dt*620*Math.min(1,samo/1.6);zh=true;}
  if((!tyan||tyan.vse)&&Math.abs(svoy)>4){sv+=svoy*dt;svoy*=Math.exp(-dt*3.2);zh=true;}
  const cel=otkr<0?vklad()+sv:sv,r=cel-pos;
  if(Math.abs(r)>.4){pos+=r*(1-Math.exp(-dt*(otkr<0?7:4.5)));zh=true;}else pos=cel;
  cx+=(mx-cx)*.07;cy+=(my-cy)*.07;if(Math.abs(mx-cx)+Math.abs(my-cy)>.004)zh=true;
  risovat();
  if(zh&&ryadom)pusk();else pokoy();
}
function risovat(){
  const D=uz?14:17;kor.style.transform=`translate(${(-cx*26).toFixed(1)}px,${(-cy*18).toFixed(1)}px)`;
  for(let i=0;i<N;i++){
    const d=glub(i),k=K[i],m=M[i];
    if(ryadom&&d<(D+2)*S)gruz(i,uz);
    const o=i===letit-1?0:d<-.26*P?zazh((d+BL)/(.24*P),0,1):zazh((D*S-d)/(8*S),0,1),v=o>.01||i===letit-1; // летящую карточку не прячем через visibility: с неё слетает фокус
    
    if(k.vid!==v){k.vid=v;k.b.style.visibility=v?'visible':'hidden';}
    if(!v)continue;
    k.b.style.transform=`translate3d(${(m.x-m.w/2).toFixed(1)}px,${(m.y-m.h/2).toFixed(1)}px,${(-d).toFixed(1)}px) rotateY(${(-m.c*22).toFixed(1)}deg)`;
    if(Math.abs(k.o-o)>.004){k.o=o;k.b.style.opacity=o.toFixed(3);k.b.style.pointerEvents=o<.35?'none':'';}
    const z=5000-Math.round((d+pos)/S);if(k.z!==z){k.z=z;k.b.style.zIndex=z;}
  }
  if(ZHIV.length)dyshat();
  let q=zazh((Math.max(0,-verh)/(H*.5)+Math.abs(sv-samoSv())/(S*7)),0,1);if(q>=1&&-verh<H*.4)proshlo=true;if(proshlo)q=1;
  shapka.style.opacity=(1-zazh((q-.15)/.6,0,1)).toFixed(3);shapka.style.transform=`scale(${(1+q*q*1.1).toFixed(3)})`;shapka.style.visibility=q>=.75?'hidden':'';
}
/* самодвижение в начале заголовок не прячет */
let samoPut=0,proshlo=false;const samoSv=()=>{if(samo>0)samoPut=sv;return samoPut;};
const pusk=()=>{if(!id&&!tiho&&!document.hidden){pt=performance.now();id=requestAnimationFrame(kadr);}};
/* камера встала: в Tab попадает ближайшая работа перед ней */
function pokoy(){if(otkr>=0||kor.contains(document.activeElement))return;let l=1e9,n=0;for(let i=0;i<N;i++){const d=glub(i);if(d>60&&d<l){l=d;n=i;}}tab(n);}
function tab(n){K[fokI].b.tabIndex=-1;fokI=n;K[n].b.tabIndex=0;}
/* лететь так, чтобы работа i оказалась перед зрителем; рядом, а не через весь круг */
const pered=i=>{const c=vklad()+sv,d=mod(i*S-c-P*.3+L/2,L)-L/2;return c+d;};
function kI(i){samo=svoy=0;sv=pered(i)-vklad();pusk();}
const shagom=n=>{samo=svoy=0;if(tiho)kor.scrollBy({left:n*kor.clientWidth*.7});else{sv+=n*S*2;pusk();}};
kNazad.addEventListener('click',()=>shagom(-1));kVpered.addEventListener('click',()=>shagom(1));

/* мышь и палец */
mir.addEventListener('pointerdown',q=>{
  if(q.button||tiho||otkr>=0)return;samo=svoy=0;sv=pos-vklad();
  const k=q.target.closest('.pl-karta');tyan={id:q.pointerId,x:q.clientX,lx:q.clientX,lt:q.timeStamp,v:0,byl:false,i:k?K.findIndex(a=>a.b===k):-1,sv};
});
addEventListener('pointermove',q=>{
  if(tyan&&q.pointerId===tyan.id&&!tyan.vse){
    const d=q.clientX-tyan.x;if(Math.abs(d)>7&&!tyan.byl){tyan.byl=true;mir.classList.add('pl-tyanet');}
    if(tyan.byl){const k=uz?6:3.4,t=Math.max(1,q.timeStamp-tyan.lt);sv=tyan.sv-d*k;tyan.v=tyan.v*.6-(q.clientX-tyan.lx)*k/t*1000*.4;tyan.lx=q.clientX;tyan.lt=q.timeStamp;pusk();}
    return;
  }
  if(q.pointerType==='mouse'&&vidno&&!tiho&&otkr<0){mx=q.clientX/W*2-1;my=q.clientY/H*2-1;pusk();}
},{passive:true});
const otpustil=q=>{
  if(!tyan||q.pointerId!==tyan.id||tyan.vse)return;const z=tyan;z.vse=true;mir.classList.remove('pl-tyanet');
  if(z.byl&&q.timeStamp-z.lt<90)svoy=zazh(z.v,-5200,5200);
  setTimeout(()=>{if(tyan===z)tyan=null;},60);pusk();
};
addEventListener('pointerup',otpustil);addEventListener('pointercancel',otpustil);
/* снимок под пальцем мог сдвинуться, поэтому открываем тот, на который нажали */
mir.addEventListener('click',q=>{
  if(otkr>=0||(tyan&&tyan.byl))return;const k=q.target.closest('.pl-karta'),i=tyan&&tyan.i>=0?tyan.i:k?K.findIndex(a=>a.b===k):-1;
  if(i>=0)otkryt(i);
});
scena.addEventListener('wheel',q=>{if(otkr<0&&!tiho&&Math.abs(q.deltaX)>Math.abs(q.deltaY)){samo=svoy=0;sv+=q.deltaX*3;pusk();}},{passive:true});

/* клавиши: только влево, вправо и Esc и только внутри блока */
V.addEventListener('keydown',q=>{
  if(q.altKey||q.ctrlKey||q.metaKey)return;const d=q.key==='ArrowRight'?1:q.key==='ArrowLeft'?-1:0;
  if(q.key==='Escape'&&otkr>=0){q.preventDefault();q.stopPropagation();zakryt(true);return;}
  if(!d)return;q.preventDefault();
  if(otkr>=0){sled(d);return;}
  if(kor.contains(document.activeElement)){const n=mod(fokI+d,N);k2(n);}else shagom(d);
});
/* спрятанной карточке фокус не поставить, поэтому сначала показываем */
function k2(n){tab(n);if(!tiho)K[n].b.style.visibility='visible',K[n].vid=true;K[n].b.focus({preventScroll:!tiho});if(!tiho)kI(n);}
// блок ушёл с экрана: отпускаем фокус, чтобы клавиши снова листали страницу
new IntersectionObserver(z=>{const a=document.activeElement;if(!z[z.length-1].isIntersecting&&V.contains(a))a.blur();}).observe(V);
kor.addEventListener('focusin',q=>{const i=K.findIndex(a=>a.b===q.target);if(i>=0&&i!==fokI)tab(i);if(i>=0&&!tiho&&q.target.matches(':focus-visible')&&otkr<0&&!tyan)kI(i);});

/* внутри работы */
const svet=h=>{const f=x=>{x=parseInt(h.substr(x,2),16)/255;return x<=.04045?x/12.92:((x+.055)/1.055)**2.4;};return .2126*f(1)+.7152*f(3)+.0722*f(5);};
function mesto(i){ // где встают снимок и текст; высоту берём по видимой части экрана
  const r=RAB[i],vy=tiho?okno.clientHeight:Math.min(H,innerHeight),kr=parseFloat(getComputedStyle(bVyhod).left)||20,st=W<=900&&W<vy;
  if(st){
    const tw=Math.min(W-2*kr,560);tekst.style.width=tw+'px';const th=tekst.offsetHeight,v0=80,mh=Math.max(120,Math.min(vy*.52,vy-v0-th-24-22)),k=Math.min((W-2*kr)/r.w,mh/r.h),w=r.w*k,h=r.h*k,y=v0+Math.max(0,(vy-v0-22-h-24-th)*.42);
    return{x:(W-w)/2,y,w,h,tx:(W-tw)/2,ty:y+h+24};
  }
  const tw=Math.min(W*.3,470),g=zazh(W*.045,28,76),v0=vy<560?76:84,mw=W-2*kr-tw-g,mh=vy-v0-(vy<560?16:52),k=Math.min(mw/r.w,mh/r.h,1.25),w=r.w*k,h=r.h*k;
  tekst.style.width=tw+'px';const x=(W-w-g-tw)/2,s=v0+mh/2;
  return{x,y:s-h/2,w,h,tx:x+w+g,ty:Math.max(v0,s-tekst.offsetHeight/2)};
}
function postavit(){
  const m=mesto(otkr);Object.assign(fig.style,{left:m.x+'px',top:m.y+'px',width:m.w+'px',height:m.h+'px'});Object.assign(tekst.style,{left:m.tx+'px',top:m.ty+'px'});return m;
}
const krug=(x,y,r)=>`circle(${r.toFixed(1)}px at ${x.toFixed(1)}px ${y.toFixed(1)}px)`;
const dalR=(x,y)=>Math.hypot(Math.max(x,W-x),Math.max(y,H-y))+4;
function vnutr(i){ // наполнить окно работой i: новый цвет и новый снимок поверх прежних
  const r=RAB[i],L0=svet(r.c),temn=(L0+.05)/(svet('#100b33')+.05)>=1.05/(L0+.05);
  /* цвет ставим и на сами строки с кнопками: после закончившейся анимации Chrome иногда оставляет им прежний унаследованный цвет.
     pl-srazu на это время выключает плавную смену цвета кнопок: она нужна только наведению */
  tekst.classList.add('pl-srazu');
  [okno,h3,stroka,bDalshe.parentNode,bDalshe,bHochu,bSajt].forEach(x=>{x.style.setProperty('--pl-ink',temn?'#100b33':'#ffffff');x.style.setProperty('--pl-paper',temn?'#ffffff':'#100b33');});
  bSajt.hidden=!r.u;if(r.u){bSajt.href=r.u;bSajt.textContent=r.s||'Открыть сайт';}h3.textContent=r.n;stroka.textContent=r.t;void tekst.offsetHeight;tekst.classList.remove('pl-srazu');
  const c=el('div','pl-cvet'),f=el('div','pl-krupno'),im=el('img');c.style.background=f.style.background=r.c;im.alt='Снимок работы: '+r.n;
  im.src=put(i,uz); // на телефоне тот же файл, что и в полёте: уже загружен
  f.append(im);smena(i,uz,f);okno.append(c,f);const st=[cvet,fig];cvet=c;fig=f;otkr=i;zhivoe(i,f,true);return st;
}
const poyav=(zad)=>[...tekst.querySelectorAll('h3,p,.pl-knopki')].forEach((x,n)=>x.animate([{opacity:0,transform:'translateY(26px)'},{opacity:1,transform:'none'}],{duration:480,delay:zad+n*70,easing:PLAV,fill:'backwards'}));
const ubrat=a=>a.forEach(x=>x&&x.remove());
/* сцена видна не целиком: после нажатия подвинуть страницу так, чтобы работа встала в экран */
function vkadr(){const t=scena.getBoundingClientRect().top;if(Math.abs(t)>4)scrollBy({top:t,behavior:tiho?'auto':'smooth'});}
function otkryt(i){
  const b=K[i].b.getBoundingClientRect(),s=scena.getBoundingClientRect();samo=svoy=0;tyan=null;tekst.style.visibility=bVyhod.style.visibility='';
  sv=pos;const st=vnutr(i);ubrat(st);V.classList.add('pl-otkryto');mir.inert=pult.inert=true;okno.inert=false;
  const m=postavit();tab(i);vkadr();h3.focus({preventScroll:true});
  if(tiho)return;
  letit=i+1;sv=pos+glub(i)+P*.9;pusk();
  const x=b.left-s.left,y=b.top-s.top,cX=x+b.width/2,cY=y+b.height/2;
  cvet.animate([{clipPath:krug(cX,cY,0)},{clipPath:krug(cX,cY,dalR(cX,cY))}],{duration:900,delay:120,easing:'cubic-bezier(.55,0,.25,1)',fill:'backwards'});
  fig.animate([{transform:`translate(${x-m.x}px,${y-m.y}px) scale(${b.width/m.w},${b.height/m.h})`},{transform:'none'}],{duration:850,easing:'cubic-bezier(.3,.05,.1,1)'});
  bVyhod.animate([{opacity:0},{opacity:0},{opacity:1}],{duration:800});poyav(430);
}
function sled(d){
  const i=mod(otkr+d,N),st=vnutr(i),m=postavit();tab(i);sv=pos+S*d;h3.focus({preventScroll:true});
  if(tiho){ubrat(st);return;}
  letit=i+1;pusk();const X=W/2-m.x-m.w/2,Y=H*.45-m.y-m.h/2,mal=`translate(${X}px,${Y}px) scale(.12)`,big='scale(1.9)';
  const vp=d>0,c=cvet,f=fig;f.style.zIndex=vp?2:3;f.style.transformOrigin='50% 50%';if(st[1]){st[1].style.zIndex=vp?3:2;st[1].style.transformOrigin='50% 50%';}
  c.animate([{clipPath:krug(W/2,H*.45,0)},{clipPath:krug(W/2,H*.45,dalR(W/2,H*.45))}],{duration:700,easing:'cubic-bezier(.5,0,.2,1)'}).finished.then(()=>ubrat([st[0]]),()=>{});
  f.animate(vp?[{transform:mal,opacity:0},{opacity:1,offset:.3},{transform:'none',opacity:1}]:[{transform:big,opacity:0},{transform:'none',opacity:1}],{duration:760,easing:'cubic-bezier(.25,.4,.1,1)'});
  if(st[1])st[1].animate(vp?[{transform:'none',opacity:1},{transform:`translateX(${-W*.5}px) ${big}`,opacity:0}]:[{transform:'none',opacity:1},{transform:mal,opacity:0}],{duration:480,easing:'cubic-bezier(.5,0,.9,.6)',fill:'forwards'}).finished.then(()=>ubrat([st[1]]),()=>{});
  poyav(300);
}
function zakryt(fokus){
  if(otkr<0)return;const i=otkr,f=fig,c=cvet;otkr=-1;fig=cvet=null;
  okno.querySelectorAll('.pl-cvet,.pl-krupno').forEach(x=>{if(x!==f&&x!==c)x.remove();});
  mir.inert=pult.inert=false;okno.inert=true;
  const konec=()=>{ubrat([f,c]);if(otkr<0){letit=0;V.classList.remove('pl-otkryto');if(!tiho){risovat();pusk();}}};
  if(tiho){konec();if(fokus)K[i].b.focus();return;}
  /* камера встаёт перед снимком, пока коридор закрыт цветом, и снимок возвращается на своё место */
  sv=0;sv=pered(i)-vklad();pos=vklad()+sv;proshlo=true;letit=0;risovat();
  if(fokus)K[i].b.focus({preventScroll:true});
  const b=K[i].b.getBoundingClientRect(),s=scena.getBoundingClientRect();letit=i+1;risovat();
  if(!fokus||!vidno){konec();return;}
  const m={x:f.offsetLeft,y:f.offsetTop,w:f.offsetWidth,h:f.offsetHeight},x=b.left-s.left,y=b.top-s.top,cX=x+b.width/2,cY=y+b.height/2;
  f.style.transformOrigin='0 0';tekst.style.visibility=bVyhod.style.visibility='hidden';
  c.animate([{clipPath:krug(cX,cY,dalR(cX,cY))},{clipPath:krug(cX,cY,0)}],{duration:600,easing:'cubic-bezier(.4,0,.3,1)',fill:'forwards'});
  f.animate([{transform:'none'},{transform:`translate(${x-m.x}px,${y-m.y}px) scale(${b.width/m.w},${b.height/m.h})`}],{duration:640,easing:'cubic-bezier(.4,0,.2,1)',fill:'forwards'}).finished.then(()=>{tekst.style.visibility=bVyhod.style.visibility='';konec();},()=>{});
}
bVyhod.addEventListener('click',()=>zakryt(true));bDalshe.addEventListener('click',()=>sled(1));
bHochu.addEventListener('click',()=>{
  const r=RAB[otkr];if(!r)return;
  dispatchEvent(new CustomEvent('elkina:rabota',{detail:{imya:r.n,img:new URL(put(otkr,uz),document.baseURI).href}}));
  /* в форме «Диалог» на первом вопросе есть поле «Или своими словами»: кладём туда выбранную работу, чужой текст не затираем */
  const p=document.getElementById('dialog'),s=document.getElementById('dlg-svoe');
  if(s&&(!s.value.trim()||s.value.startsWith('Хочу похожее: '))){s.value='Хочу похожее: '+r.n;s.dispatchEvent(new Event('input',{bubbles:true}));}
  if(p)p.scrollIntoView({behavior:tiho?'auto':'smooth'});else golos.textContent='Работа отмечена: '+r.n;
});
/* палец вбок внутри работы листает работы */
let zh0=null;okno.addEventListener('pointerdown',q=>{zh0=q.pointerType==='mouse'||q.target.closest('button,a')?null:{x:q.clientX,y:q.clientY};});
okno.addEventListener('pointerup',q=>{if(!zh0||otkr<0)return;const d=q.clientX-zh0.x;if(Math.abs(d)>45&&Math.abs(d)>Math.abs(q.clientY-zh0.y)*1.4)sled(d<0?1:-1);zh0=null;});
okno.style.touchAction='pan-y pinch-zoom';

function rezhim(){
  if(otkr>=0)zakryt(false);tiho=tihoM.matches;V.classList.toggle('pl-tiho',tiho);okno.inert=true;
  K.forEach(k=>{if(tiho)k.im.loading='lazy';k.b.tabIndex=-1;k.vid=k.z=null;k.o=-1;});
  if(tiho&&ryadom)RAB.forEach((_,i)=>gruz(i,uz));razmer();tab(fokI);if(!tiho)risovat();
}
/* загрузка и движение только рядом с экраном */
new IntersectionObserver(z=>{ryadom=z[z.length-1].isIntersecting;if(ryadom){if(tiho)RAB.forEach((_,i)=>gruz(i,uz));prokrutka();pusk();}},{rootMargin:'70% 0px'}).observe(V);
let vpervye=true;
new IntersectionObserver(z=>{const e=z[z.length-1];vidno=e.intersectionRatio>=.3;naEkrane=e.isIntersecting;dyshat();if(!e.isIntersecting&&proshlo){proshlo=false;samoPut=sv;}if(vidno&&vpervye){vpervye=false;if(!tiho&&otkr<0){samo=4.5;pusk();}}if(!e.isIntersecting&&otkr>=0)zakryt(false);},{threshold:[0,.3,.6]}).observe(scena);
addEventListener('scroll',()=>{if(!ryadom||tiho)return;prokrutka();if(otkr<0)pusk();},{passive:true});
addEventListener('resize',razmer);document.addEventListener('visibilitychange',()=>{pusk();dyshat();});tihoM.addEventListener('change',rezhim);
rezhim();
window.ElkinaPolet={otkryt:k=>{const i=RAB.findIndex(r=>r.k===k);if(i>=0&&otkr<0)otkryt(i);},zakryt:()=>zakryt(false)};
})();
