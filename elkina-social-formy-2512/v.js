// Варианты окна «Социальные проекты»: ?v=1|2|3. Заявка отсюда не уходит, это примерка
addEventListener('DOMContentLoaded',()=>{'use strict';
const S=document.getElementById('social'),v=Math.min(3,Math.max(1,+new URLSearchParams(location.search).get('v')||1)),I='bloki/social/img/';
const O=window.ElkinaFormy.dlya(S,'soc-'),{el,tiho,dvig}=O;
const PRO='А&nbsp;если у&nbsp;вас социальный проект, расскажите мне о&nbsp;нём, и&nbsp;я сделаю всё <b>бесплатно</b>. Например, помощь пенсионерам, приют для животных или вам просто нужна помощь.';
const NAZ='<button class="soc-nazad" type="button"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19 12H5m6-6-6 6 6 6"/></svg>Назад</button>';
S.className='soc vv v'+v;S.removeAttribute('aria-labelledby');S.setAttribute('aria-label','Социальные проекты');
const X=S.querySelector('.soc-x'),T=el('div');S.replaceChildren(X,T);S.append(...[...document.querySelectorAll('#social>.soc-chtec')]);T.style.height='100%';
const per=document.createElement('nav');per.className='vv-per';per.setAttribute('aria-label','Варианты');
[1,2,3].forEach(n=>{const a=document.createElement('a');a.href=location.pathname+'?v='+n;a.textContent=n;if(n===v)a.setAttribute('aria-current','true');per.append(a);});S.append(per);
const html=s=>{T.innerHTML=s;return T;},q=s=>T.querySelector(s);
let rasskaz='';
const pole=()=>{const t=q('textarea'),o=q('.oo');t.value=rasskaz;t.oninput=()=>{rasskaz=t.value;if(o.textContent)O.osh(o,t,'');};return()=>/[a-zа-яё]{3}/i.test(t.value)||(O.osh(o,t,'Напишите пару слов о проекте'),t.focus(),false);};
// шаг связи один на все варианты
function svyaz(k,nazad,gotovo){
  k.innerHTML=`<div class="vv-svyaz">${NAZ}<p class="soc-nomer">Шаг 2 из 2</p><h2>Как с&nbsp;вами связаться?</h2><div class="sv"></div><div class="sg"></div><button class="soc-kn" type="button">Отправить</button></div>`;
  const s=O.svyaz(k.querySelector('.sv')),g=O.soglasie(k.querySelector('.sg'));
  k.querySelector('.soc-sogl span').firstChild.data='Даю согласие на обработку контакта, чтобы получить ответ. ';
  const r=k.querySelector('input[value=tel]');r.closest('.soc-sv-t').prepend(r.closest('label'));r.checked=true;r.dispatchEvent(new Event('change'));
  k.querySelector('.soc-nazad').onclick=nazad;k.querySelector('.soc-kn').onclick=()=>{if(O.vse(s,g))gotovo(s.tekst);};
}
const spas=t=>`<div class="vv-spas"><h2>Спасибо!</h2><p>Прочитаю и&nbsp;отвечу, смогу ли взяться.</p><p>Отвечу сюда: <span style="white-space:nowrap">${t.replace(/</g,'&lt;')}</span></p></div>`;

if(v===1){
  const K=[['babushka','Пенсионерам','Как помогаете пенсионерам?'],['sobaka','Животным','Как помогаете животным?'],['deti','Детям','Как помогаете детям?'],['kot-ochki','Помощь нужна мне','Чем вам помочь?']];
  const nachalo=()=>{html(`<div class="a"><h2 class="z">Кому помогаем?</h2><p class="p">${PRO}</p><div class="r">${K.map((k,i)=>`<button class="f${i===3?' kot':''}" type="button"><img src="${I+k[0]}.webp" alt=""><span>${k[1]}</span></button>`).join('')}</div></div>`);
    T.querySelectorAll('.f').forEach((b,i)=>{dvig(b,[{opacity:0,transform:'translateY(60px)'},{opacity:1,transform:'none'}],{duration:500,delay:i*70,fill:'backwards'});b.onclick=()=>shag(i,b);});};
  const shag=(i,b)=>{const r=b&&b.getBoundingClientRect(),k=K[i];
    html(`<div class="b"><div class="k${i===3?' kot':''}"><img src="${I+k[0]}.webp" alt=""></div><div class="t">${NAZ}<p class="soc-nomer">Шаг 1 из 2</p><h2>${k[2]}</h2><textarea aria-label="${k[2]}" maxlength="700"></textarea><p class="soc-osh oo"></p><button class="soc-kn" type="button">Дальше</button></div></div>`);
    const f=q('.k'),n=f.getBoundingClientRect();if(r)dvig(f,[{transformOrigin:'0 0',transform:`translate(${r.left-n.left}px,${r.top-n.top}px) scale(${r.width/n.width},${r.height/n.height})`,borderRadius:'30px'},{transformOrigin:'0 0',transform:'none',borderRadius:'0'}],{duration:620});
    const ok=pole();q('.soc-nazad').onclick=nachalo;q('textarea').focus({preventScroll:true});
    q('.soc-kn').onclick=()=>{if(ok())svyaz(q('.t'),()=>shag(i),t=>{q('.t').innerHTML=spas(t);});};};
  nachalo();
}
if(v===2){
  html(`<div class="c"><div class="o" data-s="1"><div class="l l1"><img src="${I}sobaka.webp" alt=""></div><div class="l l2"><div class="lev"><h2 class="z">Привет!</h2><div class="mar mm"><img src="${I}sobaka.webp" alt=""></div><p class="p">${PRO}</p><textarea aria-label="Расскажите о проекте" maxlength="700" placeholder=""></textarea><p class="soc-osh oo"></p></div><div class="pr2"></div><svg class="sht" viewBox="0 0 230 150" fill="none" stroke="#26308f" stroke-width="4" aria-hidden="true"><circle cx="75" cy="75" r="62"/><circle cx="75" cy="75" r="42"/><path d="M137 45q12-10 24 0t24 0 24 0M141 65q12-10 24 0t24 0 24 0M141 85q12-10 24 0t24 0 24 0M137 105q12-10 24 0t24 0 24 0"/><path d="M58 76l12 12 24-26" stroke-width="7"/></svg></div></div></div>`);
  const o=q('.o'),lev=q('.lev'),pr=q('.pr2'),ok=pole();
  const kn=el('button','kn','Дальше');kn.type='button';
  const adres=()=>{o.dataset.s=1;pr.innerHTML=`<div class="mar"><img src="${I}sobaka.webp" alt=""></div><div class="kom"><p>Кому: Марии</p><p>Куда: maria-works.ru</p></div>`;lev.append(kn);if(innerWidth>860)pr.append(kn);};
  kn.onclick=()=>{if(!ok())return;o.dataset.s=2;kn.remove();svyaz(pr,adres,async t=>{
    const sh=q('.sht');sh.style.opacity=1;await dvig(sh,[{scale:2.6,opacity:0},{scale:.94,opacity:1,offset:.7},{scale:1}],{duration:380,easing:'ease-in'});await O.zhdu(tiho.matches?0:650);
    await dvig(o,[{transform:'none'},{transform:'translate(-6vw,4vh) rotate(-6deg)',offset:.3},{transform:'translate(120vw,-70vh) rotate(24deg) scale(.4)'}],{duration:950,easing:'ease-in'});q('.c').innerHTML=spas(t);});};
  adres();dvig(o,[{transform:'rotateY(180deg)'},{transform:'rotateY(180deg)',offset:.45},{transform:'none'}],{duration:2000,easing:'ease-in-out'});
}
if(v===3){
  html(`<div class="a"><p class="p">${PRO}</p><div class="w"><p class="pr" aria-hidden="true"></p><textarea aria-label="Расскажите о проекте" maxlength="300"></textarea></div><p class="soc-osh oo"></p><button class="soc-kn" type="button">Дальше</button><div class="kot" aria-hidden="true"><canvas width="820" height="547"></canvas></div></div>`);
  const a=q('.a'),w=q('.w'),oo=q('.oo'),kn=q('.soc-kn'),g=q('canvas').getContext('2d'),im=new Image(),po=new Image();im.src='bloki/futer/img/v/kot.webp';po.src='bloki/futer/img/v/kot-lapy.webp';
  let est=false,do_=0,k=0;const RYAD=[0,1,2,1,3,1,4,1];
  Promise.all([im.decode(),po.decode()]).then(()=>{g.drawImage(im,0,0);est=true;}).catch(()=>{});
  setInterval(()=>{if(!est||tiho.matches||performance.now()>do_)return;k++;g.clearRect(270,300,270,200);g.drawImage(po,RYAD[k%8]*270,0,270,200,270,300,270,200);},70);
  const pechat=()=>{do_=performance.now()+450;};
  const ok=pole(),t=q('textarea'),pr=q('.pr'),F=['Мы кормим бездомных собак','Учим бабушек звонить внукам','Я ищу помощь для мамы'];
  let zh=true;const est2=()=>{pr.hidden=!!t.value;};t.addEventListener('input',()=>{pechat();est2();});est2();
  (async()=>{if(tiho.matches){pr.textContent=F[0];return;}for(let n=0;zh;n=(n+1)%F.length){const f=F[n];for(let i=1;i<=f.length;i++){pr.textContent=f.slice(0,i);if(!pr.hidden&&w.isConnected&&!w.hidden)pechat();await O.zhdu(70);}await O.zhdu(1900);for(let i=f.length;i>=0;i-=2){pr.textContent=f.slice(0,i);await O.zhdu(22);}}})();
  t.focus({preventScroll:true});
  const d=document.createElement('div');d.style.cssText='display:contents';
  const verh=[q('.p'),w,oo,kn];
  kn.onclick=()=>{if(!ok())return;verh.forEach(e=>{e.hidden=true;});a.dataset.s=2;a.append(d);svyaz(d,()=>{d.remove();delete a.dataset.s;verh.forEach(e=>{e.hidden=false;});est2();t.focus();},x=>{d.innerHTML=spas(x);do_=performance.now()+2500;});};
}
const otkr=()=>{if(!S.open)S.showModal();};X.onclick=()=>S.close();
document.addEventListener('click',e=>{const a=e.target.closest?.('a[href$="#social"]');if(a){e.preventDefault();e.stopPropagation();otkr();}},true);
otkr();
});
