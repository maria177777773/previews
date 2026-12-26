/* Плеер блоков работ. На .rb-kino: data-src адрес видео, data-dl длина в секундах (показываем до загрузки).
   Видео не грузится, пока не нажали кнопку. */
(()=>{'use strict';
const vse=[];
const min=s=>{s=Math.max(0,Math.round(s));return Math.floor(s/60)+':'+String(s%60).padStart(2,'0');};
document.querySelectorAll('.rb-kino').forEach(k=>{
  const v=k.querySelector('video'),q=n=>k.querySelector('[data-k='+n+']');
  const pusk=q('pusk'),pauza=q('pauza'),zvuk=q('zvuk'),ves=q('ves'),polz=q('polz'),chasy=q('chasy'),beda=q('beda');
  let dl=+k.dataset.dl||0,taskaem=false,pokoj=0;
  const ris=t=>{polz.style.setProperty('--rb-p',(dl?t/dl*100:0).toFixed(2)+'%');polz.setAttribute('aria-valuetext',min(t)+' из '+min(dl));const s=min(t)+' / '+min(dl);if(chasy.textContent!==s)chasy.textContent=s;};
  const slovo=s=>{pusk.querySelector('span').textContent=s;};
  const budi=()=>{k.classList.remove('rb-tiho-pult');clearTimeout(pokoj);pokoj=setTimeout(()=>{if(!v.paused&&!taskaem)k.classList.add('rb-tiho-pult');},2600);};
  const sboj=()=>{k.classList.remove('rb-krutit','rb-nachat','rb-tiho-pult');svernut();beda.hidden=false;slovo('Попробовать ещё раз');v.removeAttribute('src');};
  const igrat=()=>{for(const d of vse)if(d!==v)d.pause();beda.hidden=true;const o=v.play();if(o)o.catch(e=>{if(e.name!=='AbortError')sboj();});};
  const smena=()=>v.paused?igrat():v.pause();
  vse.push(v);polz.max=dl;ris(0);
  pusk.onclick=()=>{
    k.classList.add('rb-nachat','rb-krutit');
    if(!v.getAttribute('src'))v.src=k.dataset.src;
    igrat();budi();pauza.focus({preventScroll:true});
  };
  v.addEventListener('loadedmetadata',()=>{if(isFinite(v.duration)){dl=v.duration;polz.max=dl;ris(v.currentTime);}});
  v.addEventListener('playing',()=>k.classList.remove('rb-krutit'));
  v.addEventListener('waiting',()=>k.classList.add('rb-krutit'));
  v.addEventListener('timeupdate',()=>{if(!taskaem){polz.value=v.currentTime;ris(v.currentTime);}});
  v.addEventListener('play',()=>{pauza.setAttribute('aria-pressed','true');pauza.setAttribute('aria-label','Пауза');budi();});
  v.addEventListener('pause',()=>{pauza.setAttribute('aria-pressed','false');pauza.setAttribute('aria-label','Смотреть');k.classList.remove('rb-krutit');budi();});
  v.addEventListener('ended',()=>{k.classList.remove('rb-nachat','rb-tiho-pult','rb-krutit');slovo('Смотреть ещё раз');v.pause();v.currentTime=0;polz.value=0;ris(0);svernut();pusk.focus({preventScroll:true});});
  v.addEventListener('error',()=>{if(v.getAttribute('src'))sboj();});
  v.addEventListener('click',()=>{if(matchMedia('(hover:none)').matches&&k.classList.contains('rb-tiho-pult'))budi();else smena();});
  pauza.onclick=smena;
  zvuk.onclick=()=>{v.muted=!v.muted;zvuk.setAttribute('aria-pressed',String(v.muted));zvuk.setAttribute('aria-label',v.muted?'Включить звук':'Выключить звук');};
  polz.addEventListener('input',()=>{taskaem=true;ris(+polz.value);});
  polz.addEventListener('change',()=>{taskaem=false;v.currentTime=+polz.value;budi();});
  // во весь экран разворачиваем весь плеер, чтобы остались наши кнопки; где браузер не умеет, растягиваем на окно
  const znak=()=>{const da=document.fullscreenElement===k||k.classList.contains('rb-ves');ves.setAttribute('aria-pressed',String(da));ves.setAttribute('aria-label',da?'Свернуть':'Во весь экран');};
  const svernut=()=>{if(document.fullscreenElement===k)document.exitFullscreen();if(k.classList.contains('rb-ves')){k.classList.remove('rb-ves');document.documentElement.style.overflow='';}znak();};
  ves.onclick=()=>{if(document.fullscreenElement===k||k.classList.contains('rb-ves'))return svernut();
    const zapas=()=>{k.classList.add('rb-ves');document.documentElement.style.overflow='hidden';znak();};
    if(k.requestFullscreen)k.requestFullscreen().catch(zapas);else zapas();};
  document.addEventListener('fullscreenchange',znak);
  k.addEventListener('keydown',e=>{if(e.key==='Escape')svernut();budi();});
  k.addEventListener('pointermove',budi);
  new IntersectionObserver(e=>{if(!e[0].isIntersecting)v.pause();}).observe(k);
  document.addEventListener('visibilitychange',()=>{if(document.hidden)v.pause();});
});
// лента карточек на телефоне: точки показывают, сколько карточек и какая сейчас на экране
document.querySelectorAll('.rb-tri,.rb-ekrany').forEach(l=>{
  const t=document.createElement('div');t.className='rb-tochki';t.setAttribute('aria-hidden','true');
  const li=[...l.children],m=li.map(()=>t.appendChild(document.createElement('i')));l.after(t);
  const tut=()=>{const d=l.scrollWidth-l.clientWidth,n=d>0?Math.round(l.scrollLeft/d*(li.length-1)):0;m.forEach((e,i)=>e.classList.toggle('rb-tut',i===n));};
  l.addEventListener('scroll',tut,{passive:true});addEventListener('resize',tut);tut();
});
// появление: плакат, снимки «Тендер-Печи» и телефоны ждут, пока до них долистают, и раскрываются один раз
const tiho=matchMedia('(prefers-reduced-motion: reduce)');
if(!tiho.matches){
  const io=new IntersectionObserver(z=>z.forEach(e=>{if(e.isIntersecting){e.target.classList.remove('rb-zhdet');io.unobserve(e.target);}}),{threshold:.22});
  document.querySelectorAll('.rb-plakat,.rb-tender .rb-ryad,.rb-ekrany').forEach(e=>{if(e.getBoundingClientRect().top>innerHeight){e.classList.add('rb-zhdet');io.observe(e);}});
}
// телефоны: касание, затем следующий снимок. Порядок в data-shagi. За экраном и при спокойном режиме стоят
document.querySelectorAll('.rb-ekran').forEach((ek,nomer)=>{
  const kadry=[...ek.querySelectorAll('img')],shagi=ek.dataset.shagi.split(',').map(s=>s.trim().split(' ').map(Number));
  const palec=document.createElement('i');palec.className='rb-palec';palec.setAttribute('aria-hidden','true');ek.append(palec);
  let shag=0,vidno=false,taimer=0,idet=[];
  const stop=()=>{clearTimeout(taimer);taimer=0;idet.forEach(a=>a.cancel());idet=[];kadry.forEach((k,i)=>k.classList.toggle('rb-tut',i===shagi[shag][0]));};
  const zhdat=ms=>{taimer=setTimeout(dalee,ms);};
  // снимок с data-dlinnyj выше экрана: сам прокручивается вниз и обратно к шапке, затем касание
  function dalee(){
    const k=kadry[shagi[shag][0]],put=k.naturalWidth?k.naturalHeight/k.naturalWidth-1300/600:0;
    if(!('dlinnyj' in k.dataset)||put<=0)return nazhat();
    const v={objectPosition:'50% 0%',easing:'cubic-bezier(.45,0,.3,1)'},n={objectPosition:'50% 100%'};
    const a=k.animate([v,{...n,offset:.42},{...n,offset:.66,easing:'cubic-bezier(.45,0,.3,1)'},v],{duration:5200});
    idet=[a];a.onfinish=()=>{idet=[];taimer=setTimeout(nazhat,300);};
  }
  function nazhat(){
    const [tut,x,y]=shagi[shag],dalshe=(shag+1)%shagi.length,novyj=kadry[shagi[dalshe][0]];
    if(!novyj.complete||!novyj.naturalWidth){novyj.loading='eager';taimer=setTimeout(nazhat,400);return;}
    palec.style.left=x+'%';palec.style.top=y+'%';
    const a=palec.animate([{opacity:0,transform:'translate(26px,44px) scale(1.25)'},{opacity:1,transform:'none',offset:.5},{opacity:1,transform:'scale(.7)',offset:.72},{opacity:0,transform:'scale(1.7)'}],{duration:950,easing:'ease-in-out'});
    idet=[a];
    taimer=setTimeout(()=>{
      novyj.classList.add('rb-tut');novyj.style.zIndex=2;
      const r='circle(0% at '+x+'% '+y+'%)',b=novyj.animate([{clipPath:r},{clipPath:'circle(125% at '+x+'% '+y+'%)'}],{duration:700,easing:'cubic-bezier(.4,0,.2,1)'});
      idet.push(b);
      b.onfinish=()=>{kadry[tut].classList.remove('rb-tut');novyj.style.zIndex='';shag=dalshe;idet=[];zhdat(1900);};
      b.oncancel=()=>{novyj.style.zIndex='';};
    },700);
  }
  const reshit=()=>{const nado=vidno&&!document.hidden&&!tiho.matches;if(nado&&!taimer)zhdat(1300+nomer*650);else if(!nado)stop();};
  new IntersectionObserver(z=>{vidno=z[z.length-1].isIntersecting;reshit();},{threshold:.3}).observe(ek);
  document.addEventListener('visibilitychange',reshit);tiho.addEventListener('change',reshit);
});
// HR-панель, живой первый экран. Рисунок лент, движение и шесть цветов перенесены дословно
// из ai-ceh-hr/Demo.html, строки 98-150 и 244-273. Наше только: размеры от блока, остановка за экраном.
document.querySelectorAll('.rb-hr').forEach(form=>{
 const q=n=>form.querySelector('[data-h='+n+']'),canvas=form.querySelector('canvas'),ctx=canvas.getContext('2d');
 const query=q('pole'),box=query.parentNode,sozdat=q('sozdat'),dalshe=q('dalshe'),nad=q('nad'),zag=q('zag'),cveta=form.querySelector('.rb-hr-cveta');
 const pokoj=matchMedia('(prefers-reduced-motion: reduce)');
 let busy=0,boost=0,mouse=0,last=0,prev=0,buffer,W,H,L,R,cy,phase=0,raf=0,vidno=false,timer=0;
 let background,beam,cols=[[103,212,226,250,184,81],[95,140,246,193,142,250],[250,60,54,255,140,2]];
 const pusk=()=>{if(!raf&&vidno&&!document.hidden)raf=requestAnimationFrame(frame)};
 function resize(){
  if(!canvas.clientWidth||!canvas.clientHeight)return
  let r=canvas.getBoundingClientRect(),q=box.getBoundingClientRect()
  W=canvas.width=Math.min(1180,Math.round(r.width*1.35));H=canvas.height=Math.round(W*r.height/r.width);L=(q.left-r.left)/r.width*W;R=W-L;cy=H/2
  buffer=ctx.createImageData(W,H);prev=0;pusk()
 }
 function frame(now){
  raf=0;if(!vidno||document.hidden)return
  const still=pokoj.matches;if(still)boost=0;else raf=requestAnimationFrame(frame)
  if(!W||(now-prev<30&&!busy)||still&&prev&&!busy&&!boost)return
  let dt=Math.min(.09,(now-last)/1000);last=prev=now
  let p=busy?Math.min(1,(now-busy)/1050):0
  phase+=dt*(.85+boost*2.7+3*p);boost*=.903
  const t=phase,buf=buffer.data,pi=Math.PI,S=Math.min(W*.53,H),mul=1+boost*.16
  new Uint32Array(buf.buffer).fill(background)
  function line(x,y,r,b,red,gr,bl,alpha){
    const bound=r+2.35*b,a=Math.max(0,Math.floor(y-bound)),z=Math.min(H,Math.ceil(y+bound)),inv=1/b
    for(let j=a,k=4*(a*W+x);j<z;j++,k+=W*4){
     let u=(j-y)/Math.max(r,.01),d=Math.max(0,(Math.abs(j-y)-r)*inv)
     let e=d*d,op=alpha/(1+e*(1.9+e*(1.65+e*1.3))),v=1-op,w=op*(5+35*Math.max(0,Math.min(1,-u-.12)))
     buf[k]=v*buf[k]+red*op+w;buf[k+1]=v*buf[k+1]+gr*op+w;buf[k+2]=v*buf[k+2]+bl*op+w
    }
  }
  const end=Math.ceil(L+(R-L)*.26)
  for(let x=0;x<end;x++){
    let f=x/L,g=Math.min(1,f),u=1-g,sin=Math.sin
    let amp=(1-p*p*.85)*S*mul,dy=(mouse*.085+.044*sin(t*1.56))*sin(g*pi)
    let r=S*(.025+.027*u*u+.005*sin(t*1.22-g*4))*(1-p*.71)
    let b=S*(.009+.116*u*u+.002*sin(t+g*6))
    let opa=Math.min(1,Math.max(0,(end-x)/(end-L)))*(.8+.18*g)
    for(let i=0;i<3;i++){
      let c=cols[i],val=i===0?-.295-.105*sin(g*4.6+.35+sin(t*.72)*1.42)-.039*sin(t*1.25+g*5):i===1?-.129+.19*Math.cos(g*5.25+.12+sin(t*.73)*1.14)+.035*sin(t*1.44):.295+.137*sin(g*5.12+.38-sin(t*.7)*1.28)+.037*sin(t*1.43-g*5)
      let y=cy+amp*(dy+(val*(1-g*g)*(1-.18*g))*(i===1?.96:1)+(i-1)*g*.024)
      let m=i===1?.5+.48*sin(4.65*g-1.42+.4*sin(t)):g*g
      let red=c[0]*(1-m)+c[3]*m,green=c[1]*(1-m)+c[4]*m,blue=c[2]*(1-m)+c[5]*m
      let d=(g-((t*.58+i/3)%1.6-.32))/.18,glint=40/(1+d*d)
      line(x,y,r*1.1,b+S*.069,red,green,blue,.16*opa)
      line(x,y,r,b,red+glint,green+glint,blue+glint,opa)
    }
  }
  for(let x=Math.round(R);x<W;x++){
   let u=(x-R)/(W-R),m=Math.min(1,Math.abs((u-p*1.45)/.15)),shine=p>0?(1-m*m):0
   line(x,cy,S*(.009+boost*.009+shine*.05),S*(.002+u*u*.048),...beam,(.82-.8*u)*(.94+shine*.06))
   line(x,cy,0,S*(.026+u*.062+shine*.15),...beam,.35+shine*.45)
  }
  ctx.putImageData(buffer,0,0)
  if(p>.7){ctx.fillStyle='rgba(230,235,255,'+.2*Math.sin((p-.7)/.3*pi)+')';ctx.fillRect(0,0,W,H)}
 }
 const themes=[
  ['Жемчуг','#f3f2fa','#6745dc',['42b9c9','ffc34a','526df4','a356f7','fa3772','ff7c15']],
  ['Мята','#e9f4f1','#00775e',['29b7a3','7fc65b','5475d9','22b9b6','f77751','ffb747']],
  ['Бумага','#fcf1e4','#ad351d',['008783','c7a048','9151b8','de7652','ef3e21','e99314']],
  ['Лазурь','#edf4ff','#1654de',['00cbb2','46a5fe','2635dc','697cfc','ba5cfd','e781bb']],
  ['Сакура','#fff0f4','#b51e63',['7959ff','ff9185','f062ae','ae39aa','ff5457','fcaa27']],
  ['Фарфор','#f4f8fc','#283849',["5cbddd","8b95fa","8b95fa","fb96cc","fb96cc","fd9351"]]
 ]
 let rgb=s=>s.replace('#','').match(/../g).map(n=>parseInt(n,16))
 themes.forEach(([name,bg,color],i)=>{
  let b=document.createElement('button');b.type='button';b.title=name;b.setAttribute('aria-label',name);b.innerHTML='<i style="--color:'+color+';--shade:'+bg+'"></i>';b.onclick=()=>palette(i);cveta.appendChild(b)
 })
 function palette(i){
  const [,bg,color,colors]=themes[i];form.dataset.t=i+1
  let [r,g,b]=rgb(bg);background=(0xff000000|(b<<16)|(g<<8)|r)>>>0;beam=i===5?[139,149,250]:rgb(color)
  cols=[0,2,4].map(n=>[...rgb(colors[n]),...rgb(colors[n+1])])
  Array.from(cveta.children).forEach((e,n)=>e.setAttribute('aria-pressed',String(n===i)))
  prev=0;pusk()
 }
 palette(5);
 // панель один раз сама показывает все цвета; тронули её, показ окончен
 let pokaz=0,nachat=false;const krug=!!form.closest('.rb-okno'); // в «Приложениях» цвета идут по кругу
 const hvatit=()=>{nachat=true;clearTimeout(pokaz);};
 ['pointerdown','keydown','focusin'].forEach(s=>form.addEventListener(s,hvatit));
 const pokazat=n=>{pokaz=setTimeout(()=>{if(!vidno||document.hidden)return pokazat(n);palette(n);if(n<5||krug)pokazat((n+1)%6);},krug?2600:n?1700:2200);};
 new IntersectionObserver((e,o)=>{if(!e[e.length-1].isIntersecting||nachat)return;o.disconnect();nachat=true;if(!pokoj.matches)pokazat(0);},{threshold:.6}).observe(form);
 cveta.addEventListener('keydown',e=>{const d={ArrowRight:1,ArrowLeft:-1}[e.key];if(!d)return;e.preventDefault();
  const b=cveta.children,i=(Array.prototype.indexOf.call(b,document.activeElement)+d+b.length)%b.length;b[i].focus();palette(i)});
 // черновик собран: зовём дальше в демо; любая правка строки возвращает первый экран
 const vid=gotovo=>{nad.textContent=gotovo?query.value.trim():'Новая вакансия';zag.textContent=gotovo?'Черновик готов':'Кого ищем?';sozdat.hidden=gotovo;dalshe.hidden=!gotovo};
 form.onpointermove=e=>{const r=form.getBoundingClientRect();mouse=(e.clientY-r.top)/r.height-.5};
 query.oninput=()=>{boost=1;sozdat.disabled=!query.value.trim();query.style.fontSize=query.value.length>23?'17px':'';if(!dalshe.hidden)vid(false)};
 form.querySelectorAll('.rb-hr-idei button').forEach(b=>b.onclick=()=>{if(busy)return;query.value=b.textContent.toLowerCase();query.oninput()});
 form.onsubmit=e=>{e.preventDefault();if(busy||!query.value.trim()||!dalshe.hidden)return
  const sKnopki=document.activeElement===sozdat,konec=()=>{busy=0;query.readOnly=false;form.classList.remove('rb-zanyat');vid(true);if(sKnopki)dalshe.focus({preventScroll:true})};
  if(pokoj.matches)return konec();
  busy=performance.now();form.classList.add('rb-zanyat');query.readOnly=true;clearTimeout(timer);timer=setTimeout(konec,1070)};
 new ResizeObserver(resize).observe(form);
 new IntersectionObserver(e=>{vidno=e[e.length-1].isIntersecting;pusk()},{rootMargin:'80px'}).observe(form);
 // блок ушёл с экрана: отпускаем фокус, чтобы клавиши снова листали страницу
 new IntersectionObserver(z=>{const a=document.activeElement;if(!z[z.length-1].isIntersecting&&cveta.contains(a))a.blur();}).observe(cveta);
 document.addEventListener('visibilitychange',pusk);
});
})();

// Клуб в телефоне: цвет карточки плавно меняется, средний экран, где плакаты меняются вместе с дорожками голоса Че
(()=>{'use strict';
const S=document.querySelector('#klub-ekrany'),Z=S&&S.querySelector('.rb-zv');if(!Z)return;
const el=(t,c)=>{const e=document.createElement(t);if(c)e.className=c;return e;},tiho=matchMedia('(prefers-reduced-motion: reduce)');
const lenta=S.querySelector('.rb-ekrany');
// звук лежит там же, где голос большого блока Че
const ZVUK='https://cdn.kp-catalyst.ru/previews/elkina-sajt-2312/';
const D=[
 {i:'hola',ru:'Привет, товарищ! Добро пожаловать в клуб!',c:'#ff2c1c',t:'#ffe600',v:'sptm105uozorro50000000000lyqrsqqqmrm100000000000'},
 {i:'venceremos',ru:'Мы победим! Страница за страницей!',c:'#ffe600',t:'#15141b',v:'ytostrtmoa0000000000izltppvpyiwqqn40000000000000'},
 {i:'r-buena-pregunta',ru:'Хороший вопрос! Думай дальше!',c:'#ff4fa3',t:'#15141b',v:'rwvvvuxtszg200000000008gxwtxrvzuut50000000000000'},
 {i:'desafio',ru:'Вызов принят! Погнали на полную!',c:'#6a2cf5',t:'#ffe600',v:'tppmqnlphzuro60000000000ksnnosmuorl1000000000000'}];
const pl=[...Z.querySelectorAll('.rb-zv-stena img')],ekv=Z.querySelector('.rb-zv-ekv'),dor=Z.querySelector('.rb-zv-dor'),N=24;
for(let i=0;i<13;i++)ekv.append(el('i'));
let n=0,zv=null,kadr=0,taimer=0,vidno=false;
const kn=D.map((d,i)=>{const b=el('button');b.type='button';b.style.cssText=`--c:${d.c};--t:${d.t}`;b.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path class="rb-p1" d="M7 3v18l15-9z"/><path class="rb-p2" d="M5 3h5v18H5zM14 3h5v18h-5z"/></svg>';
 d.o=[...d.v].map(c=>parseInt(c,36)/35);const w=el('span','rb-zv-volna');
 for(let j=0;j<N;j++){const x=el('i');x.style.cssText=`--h:${Math.max(9,Math.max(d.o[j*2],d.o[j*2+1])*100)}%;--n:${j}`;w.append(x);}
 b.append(w);b.addEventListener('click',()=>{if(i===n&&igraet())zv.pause();else igrat(i);});dor.append(b);return b;});
const igraet=()=>!!zv&&!zv.paused&&!zv.ended;
const podpisi=()=>kn.forEach((b,i)=>b.setAttribute('aria-label',(i===n&&igraet()?'Пауза: ':'Послушать: ')+D[i].ru));
const stavit=i=>{if(i!==n){pl.forEach(p=>p.classList.remove('rb-ushel'));pl[n].classList.replace('rb-tut','rb-ushel');pl[i].classList.add('rb-tut');n=i;const v=lenta.classList.contains('rb-volna-a');lenta.classList.toggle('rb-volna-a',!v);lenta.classList.toggle('rb-volna-b',v);}
 kn.forEach((b,j)=>b.classList.toggle('rb-tut',j===i));ekv.style.setProperty('--rb-c',D[i].c==='#6a2cf5'?'#a98bff':D[i].c);podpisi();};
const risuj=()=>{if(!igraet())return;const q=zv.duration?zv.currentTime/zv.duration:0,g=D[n].o[Math.min(47,Math.floor(q*48))]||0;
 pl[n].style.setProperty('--gr',tiho.matches?0:g.toFixed(2));[...kn[n].lastChild.children].forEach((x,j)=>x.classList.toggle('rb-byl',j/N<=q));
 kadr=requestAnimationFrame(risuj);};
const stoj=()=>{cancelAnimationFrame(kadr);Z.classList.remove('rb-igraet');pl.forEach(p=>p.style.removeProperty('--gr'));Z.querySelectorAll('.rb-byl').forEach(x=>x.classList.remove('rb-byl'));podpisi();krutit();};
const igrat=async i=>{clearTimeout(taimer);const che=document.querySelector('section.che');if(che&&che.cheZvuk)che.cheZvuk.pause();
 if(!zv){zv=new Audio();zv.addEventListener('pause',()=>{if(!zv.ended)stoj();});
  zv.addEventListener('ended',()=>{if(n<D.length-1)igrat(n+1);else stoj();});
  zv.addEventListener('playing',()=>{Z.classList.add('rb-igraet');podpisi();cancelAnimationFrame(kadr);risuj();});}
 Z.querySelectorAll('.rb-byl').forEach(x=>x.classList.remove('rb-byl'));stavit(i);
 const u=ZVUK+D[i].i+'.mp3';if(zv.src!==u)zv.src=u;
 try{await zv.play();}catch(e){if(e.name!=='AbortError')stoj();}};
// без звука плакаты сменяют друг друга сами
const krutit=()=>{clearTimeout(taimer);if(!vidno||tiho.matches||igraet())return;taimer=setTimeout(()=>{stavit((n+1)%D.length);krutit();},3400);};
// редкий такт на всё медленное: цвет карточки и столбики сверху. За шаг цвет сдвигается незаметно для глаза, а рисовать надо в разы реже
const karta=S.querySelector('.rb-klub-karta');let takt=0,shag=0;
const cvet=()=>karta.style.setProperty('--cv',(50-50*Math.cos(shag/400*Math.PI+1.1)).toFixed(2)+'%');
const tik=()=>{shag++;if(shag%3===0)cvet();const ig=igraet(),g=ig&&zv.duration?D[n].o[Math.min(47,Math.floor(zv.currentTime/zv.duration*48))]||0:.45;
 [...ekv.children].forEach((x,j)=>x.style.setProperty('--v',(.15+g*(.3+.7*Math.abs(Math.sin(shag*(ig?1.1:.32)+j*1.7)))).toFixed(2)));};
const hod=()=>{clearInterval(takt);if(vidno&&!tiho.matches)takt=setInterval(tik,120);};
cvet();S.classList.add('rb-klub-stoit');stavit(0);
new IntersectionObserver(e=>{vidno=e[e.length-1].isIntersecting;S.classList.toggle('rb-klub-stoit',!vidno);if(!vidno&&igraet())zv.pause();krutit();hod();},{rootMargin:'80px'}).observe(S);
// на телефоне лента открывается на среднем экране
const seredina=()=>{const l=Z.parentElement;if(lenta.scrollWidth>lenta.clientWidth+4)lenta.scrollLeft=l.offsetLeft-lenta.offsetLeft-(lenta.clientWidth-l.offsetWidth)/2;};
seredina();addEventListener('load',seredina,{once:true});
})();

// «Мур. Питер». До клика нет ни iframe, ни запросов к музыкальным сервисам.
(()=>{
  const shot=document.querySelector('#kover .rb-salyut');
  if(!shot)return;
  const button=shot.querySelector('.rb-kv-muz');
  const panel=shot.querySelector('figure');
  const box=panel.querySelector('.rb-kv-video');
  const portrait=shot.querySelector('source'),media=portrait.media;
  const radio=()=>document.querySelector('.pfm-main iframe');
  let sdk,current;

  function loadVK(){
    if(window.VK?.VideoPlayer)return Promise.resolve();
    if(sdk)return sdk;
    sdk=new Promise((resolve,reject)=>{
      const script=document.createElement('script');
      script.src='https://vk.ru/js/api/videoplayer.js';
      const fail=()=>{script.remove();sdk=null;reject()};
      script.onerror=fail;
      script.onload=()=>window.VK?.VideoPlayer?resolve():fail();
      document.head.append(script);
    });
    return sdk;
  }
  function embed(src,title){
    const frame=document.createElement('iframe');
    frame.title=title;
    frame.allow='autoplay; encrypted-media; fullscreen; picture-in-picture; screen-wake-lock';
    frame.referrerPolicy='strict-origin-when-cross-origin';
    frame.src=src;
    box.replaceChildren(frame);
    return frame;
  }
  function stop(){
    if(!current)return;
    clearTimeout(current.timer);
    current.player?.destroy();
    current.listeners.abort();
    current=null;
    box.replaceChildren();
    panel.hidden=true;
    portrait.media=media;
    button.setAttribute('aria-expanded','false');
    button.textContent='Включить «Ленинград»';
  }
  function start(){
    const session=current={listeners:new AbortController()};
    const {signal}=session.listeners;
    const fm=radio();
    fm?.contentWindow?.planeta?.stop();
    document.querySelectorAll('audio,video').forEach(el=>{if(!el.muted&&!el.paused)el.pause()});
    // У Planet FM собственный документ. Событие play не всплывает в родительское окно.
    const listen=doc=>doc?.addEventListener('play',e=>{
      if(e.target.matches('audio,video')&&!e.target.muted)stop();
    },{capture:true,signal});
    listen(document);
    listen(fm?.contentDocument);
    fm?.addEventListener('load',()=>listen(fm.contentDocument),{signal});
    panel.hidden=false;
    portrait.media='not all';
    button.setAttribute('aria-expanded','true');
    button.textContent='Выключить «Ленинград»';
    shot.scrollIntoView({block:'center',behavior:'instant'});

    const vk=embed('https://vkvideo.ru/video_ext.php?oid=-23053131&id=456241076&js_api=1&autoplay=0&t=62s','Ленинград, «В Питере пить». VK Видео');
    const fallback=()=>{
      if(current!==session||session.backup||session.ad)return;
      session.backup=true;
      clearTimeout(session.timer);
      session.player?.destroy();
      session.player=null;
      embed('https://www.youtube.com/embed/qUnF9oPMFSU?autoplay=1&playsinline=1','Ленинград, «В Питере пить». YouTube');
    };
    session.timer=setTimeout(fallback,6000);
    loadVK().then(()=>{
      if(current!==session||session.backup)return;
      const player=session.player=window.VK.VideoPlayer(vk);
      player.on('error',fallback);
      player.on('adStarted',()=>{session.ad=true;clearTimeout(session.timer)});
      player.on('adCompleted',()=>{session.ad=false});
      player.on('inited',()=>{
        clearTimeout(session.timer);
        // Первая метка припева из сцены салюта v8. Рекламой управляет VK.
        if(!session.ad)player.seek(62);
        player.unmute();
        player.play();
      });
    }).catch(fallback);
  }
  button.addEventListener('click',()=>current?stop():start());
  const visible=new IntersectionObserver(entries=>{
    for(const entry of entries){
      if(entry.target===shot)shot.classList.toggle('rb-v-kadre',entry.isIntersecting);
      if(!entry.isIntersecting&&current){
        const rect=box.getBoundingClientRect();
        if(rect.bottom<=0||rect.top>=innerHeight)stop();
      }
    }
  });
  visible.observe(shot);
  visible.observe(box);
  document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()});
  window.addEventListener('pagehide',stop);
  document.querySelector('.ek-m-kn')?.addEventListener('click',stop);
})();

// Пример одной смены из калькулятора «Человеков».
(()=>{
  const box=document.querySelector('.rb-schet');
  if(!box)return;
  const rows=[...box.querySelectorAll('.rb-stavka')];
  const total=box.querySelector('output');
  const rub=new Intl.NumberFormat('ru-RU');
  const sum=()=>rows.reduce((result,row)=>{
    const [people,hours]=row.querySelectorAll('[data-min]');
    return result+Number(people.textContent)*Number(hours.textContent)*Number(row.dataset.rate);
  },0);
  box.addEventListener('click',event=>{
    const button=event.target.closest('button[data-step]');
    if(!button)return;
    const control=button.parentElement;
    const value=control.querySelector('[data-min]');
    const min=Number(value.dataset.min);
    const next=Math.min(999,Math.max(min,Number(value.textContent)+Number(button.dataset.step)));
    value.textContent=next;
    control.firstElementChild.disabled=next===min;
    control.lastElementChild.disabled=next===999;
    total.textContent=rub.format(sum())+' ₽';
  });
})();
