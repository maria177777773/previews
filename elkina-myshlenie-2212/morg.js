/* Моргните: веки закрываются на миг, и на столе меняется одна вещь */
(function(){
  var R=document.getElementById('mysh-morg'); if(!R||R.hidden) return;
  // ключ, прямоугольник вещи на снимке 1536x1024, имя, [подмена, x, y, что случилось]
  var V=[
    ['arbuz',0,170,261,500,'Арбуз на\u00a0месте.'],['bokal',302,100,438,295,'Бокал тот\u00a0же.'],
    ['limony',457,15,768,287,'Лимоны прежние.',['lajm',505,130,165,138,'Лимон стал лаймом']],
    ['butylka',794,0,920,232,'Бутылка та\u00a0же.'],['stakan',1000,0,1156,264,'Стакан полный, как и\u00a0был.'],['tort',1167,124,1428,380,'Торт никто не\u00a0тронул.'],
    ['omar',698,232,1180,722,'Омар на\u00a0месте.'],['ustricy',279,295,602,608,'Устриц столько\u00a0же.'],
    ['svecha',561,310,706,706,'Свеча прежняя.',['ogon',596,282,80,130,'Свеча погасла']],
    ['yajco',1215,377,1536,667,'Яичница та\u00a0же.',['yajco',1296,455,162,135,'В\u00a0яичнице стало два желтка']],
    ['telefon',1172,667,1528,993,'Телефон всё ещё снят.'],['redis',0,520,390,915,'Редис на\u00a0месте.'],
    ['karta',395,625,556,838,'Карта та\u00a0же.',['karta',392,622,168,220,'Дама червей стала королём пик']],
    ['vilka',712,600,779,955,'Прибор тот\u00a0же.',['lozhka',700,596,88,364,'Вилка стала ложкой']],
    ['nozh',782,612,840,955,'Нож на\u00a0месте.'],['salfetka',845,734,1170,1024,'Салфетка лежит, как лежала.'],
    ['sobaka',484,722,686,970,'Собака та\u00a0же.',['sobaka',478,706,206,268,'Собака из\u00a0рыжей стала синей']]
  ];
  var ORDER=['limony','karta','svecha','vilka','yajco','sobaka'];
  var tiho=matchMedia('(prefers-reduced-motion:reduce)').matches,syomka=document.documentElement.classList.contains('syomka');
  var stol=R.querySelector('.morg-stol'),puti=R.querySelectorAll('path'),zag=R.querySelector('.morg-zag'),niz=R.querySelector('.morg-niz'),p=R.querySelector('.morg-p'),kn=R.querySelector('button.morg-b');
  var W,H,N,uzk,sk,ox,oy,mx=0,my=0,sost='vhod',ochered=[],seychas=null,morgov=0,zanyat=0,krug,img={},veshch={};
  V.forEach(function(v){veshch[v[0]]=v;var b=document.createElement('button');b.type='button';b.setAttribute('aria-label',v[5].replace(/\s.*$/,''));
    b.style.cssText='left:'+v[1]+'px;top:'+v[2]+'px;width:'+(v[3]-v[1])+'px;height:'+(v[4]-v[2])+'px';b.onclick=function(){tknul(v)};
    if(v[6]){var m=new Image();m.alt='';m.src='img/s-'+v[6][0]+'.webp';m.style.cssText='left:'+v[6][1]+'px;top:'+v[6][2]+'px;width:'+v[6][3]+'px;height:'+v[6][4]+'px';stol.appendChild(m);img[v[0]]=m}
    stol.appendChild(b)});
  krug=document.createElement('div');krug.className='morg-krug';stol.appendChild(krug);
  // форма глаза: ug — где уголки (0 у краёв, 1 далеко за ними), ot — раскрытие 0..1
  var ug=0,ot=1;
  function glaz(){
    var vh=sost==='vhod',cy=vh?(zagH+(H-N))/2:(H-N)*.52,r=vh?Math.max(20,Math.min((H-N-zagH)/2,uzk?W*.345:1e4))/.75:(H-N)*1.5,x0=-W*.7*ug,x1=W-x0,w=x1-x0,h=r*ot;
    function d(y,z){return 'M'+(x0-9)+' '+y+'V'+cy+'H'+x0+'C'+(x0+w*.24)+' '+(cy+z*h)+' '+(x1-w*.24)+' '+(cy+z*h)+' '+x1+' '+cy+'H'+(x1+9)+'V'+y+'Z'}
    puti[0].setAttribute('d',d(-9,-1));
    // нижнее веко держит строку с кнопками
    puti[1].setAttribute('d',d(H+9,1)+(vh?'':'M0 '+(H-N)+'H'+W+'V'+(H+9)+'H0Z'));
  }
  var zagH=200,shr=document.createElement('canvas').getContext('2d');
  function stolik(){
    var vys=H-N,s,x,y;
    if(uzk){s=Math.max(vys/900,W/640);x=-388*s;y=(vys-1024*s)*.62;if(sost==='vhod'){s=W/900;x=W/2-735*s;y=(zagH+vys)/2-490*s}}
    else{s=Math.max(W/1536,vys/1024);x=(W-1536*s)/2;y=Math.max(vys-1000*s,Math.min(0,-118*s));if(sost==='vhod')y=(zagH+vys)/2-480*s}
    if(sost==='vhod'){x+=mx*22;y+=my*14;x=Math.min(0,Math.max(W-1536*s,x))}
    sk=s;ox=x;oy=y;stol.style.transform='translate('+x.toFixed(1)+'px,'+y.toFixed(1)+'px) scale('+s+')'}
  function razmer(){
    W=R.clientWidth;H=R.clientHeight;uzk=W/H<1.05;R.classList.toggle('uzk',uzk);N=syomka?90:uzk?178:Math.max(104,H*.13);R.style.setProperty('--niz',N+'px');
    shr.font='900 200px "Alumni Sans"';
    // слово встаёт видимыми краями букв по полям, на телефоне вытягивается вверх
    var P=uzk?20:Math.min(64,Math.max(20,W*.034)),sl=shr.measureText('МОРГНИТЕ'),lb=-sl.actualBoundingBoxLeft/200,ink=(sl.actualBoundingBoxLeft+sl.actualBoundingBoxRight)/200-.084,f=Math.min((W-2*P)/ink,H*.62),ty=uzk&&H>640?1.9:1;
    zag.style.fontSize=f+'px';zag.style.lineHeight='1';zag.style.left=((W-ink*f)/2-lb*f)+'px';zag.style.setProperty('--ty',ty);
    // верх и высота заглавной буквы внутри строки с line-height 1
    var a=shr.measureText('Н'),kap=a.actualBoundingBoxAscent/200,verh=.5+(a.fontBoundingBoxAscent-a.fontBoundingBoxDescent)/400-kap,pad=uzk?24:30;zag.style.top=(pad-f*verh*ty)+'px';zagH=pad+f*kap*ty+(uzk?26:20);
    stolik();glaz();V.forEach(function(v){var a=v[1]*sk+ox,b=v[3]*sk+ox;v.vid=a<W-30&&b>30})}
  function vid(k){var b=veshch[k][6],x=b[1]*sk+ox,y=b[2]*sk+oy;return x>=-b[3]*sk*.12&&x+b[3]*sk<=W+b[3]*sk*.12&&y>=-b[4]*sk*.12&&y+b[4]*sk<=H-N+b[4]*sk*.12}
  function anim(ms,f,k){if(tiho){f(1);return k&&setTimeout(k,ms)}var t0=performance.now();(function sh(t){var q=Math.min(1,Math.max(0,(t-t0)/ms));f(q<.5?2*q*q:1-2*(1-q)*(1-q));q<1?requestAnimationFrame(sh):k&&k()})(t0)}
  function morgni(vnutri,posle){if(zanyat)return;zanyat=1;anim(110,function(q){ot=1-q;glaz()},function(){vnutri();setTimeout(function(){anim(170,function(q){ot=q;glaz()},function(){zanyat=0;posle&&posle()})},70)})}
  function skazhi(t,b){p.innerHTML='<span>'+t+'</span>';if(b)kn.textContent=b}
  function novaya(){if(!ochered.length)return finish();seychas=ochered.shift();morgov=0;sost='smotrim';krug.classList.remove('da');skazhi('Рассмотрите стол и\u00a0моргните. Одна вещь изменится.','Моргнуть')}
  function finish(){sost='konec';krug.classList.remove('da');skazhi('Вы нашли все перемены на\u00a0этом столе.','Сначала')}
  kn.onclick=function(){
    if(zanyat)return;
    if(sost==='vhod'||sost==='konec'){morgni(function(){sost='smotrim';ug=1;R.classList.add('igra');for(var k in img)img[k].classList.remove('est');krug.classList.remove('da');stolik();ochered=ORDER.filter(vid);novaya()});return}
    if(sost==='nashli'){novaya();return}
    morgni(function(){morgov++;img[seychas].classList.toggle('est');sost='ishchem'},function(){skazhi(morgov===1?'Что изменилось? Нажмите на\u00a0эту вещь. Не\u00a0видно, моргните ещё.':'Моргайте и\u00a0сравнивайте. Нашли, нажмите на\u00a0неё.','Моргнуть')});
  };
  function sclon(n){var a=n%10,b=n%100;return a===1&&b!==11?'моргание':a>1&&a<5&&(b<12||b>14)?'моргания':'морганий'}
  function tknul(v){
    if(zanyat||sost==='nashli'||sost==='konec')return;
    if(sost==='smotrim'){skazhi('Пока всё по-старому. Сначала моргните.');return}
    if(v[0]!==seychas){skazhi(v[5]+' Ищите дальше.');return}
    sost='nashli';var b=v[6],r=Math.max(b[3],b[4])*1.18;krug.style.cssText='width:'+r+'px;height:'+r+'px;left:'+(b[1]+b[3]/2-r/2)+'px;top:'+(b[2]+b[4]/2-r/2)+'px';krug.classList.add('da');
    img[seychas].classList.add('est');skazhi('<b>'+b[5]+'.</b> Вы\u00a0заметили это за\u00a0'+morgov+'\u00a0'+sclon(morgov)+'.',ochered.length?'Следующая вещь':'Готово');
  }
  R.addEventListener('pointermove',function(e){if(sost!=='vhod'||tiho||e.pointerType!=='mouse')return;mx=.5-e.clientX/W;my=.5-e.clientY/H;stolik()});
  skazhi('Тест мышления, разминка на\u00a0внимание. Моргнёте, и\u00a0на\u00a0столе изменится одна вещь.');
  razmer();document.fonts.ready.then(razmer);document.fonts.load('900 100px "Alumni Sans"','Морг').then(razmer);
  new ResizeObserver(function(){razmer()}).observe(R);
  if(!tiho&&!syomka)setInterval(function(){if(sost==='vhod'&&!document.hidden&&!R.matches(':hover .morg-b:active'))morgni(function(){})},4600);
})();
