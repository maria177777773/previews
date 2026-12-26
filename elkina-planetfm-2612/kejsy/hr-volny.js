/* Живые волны HR-панели, скопировано из bloki/raboty/raboty.js. Два экрана, окно и телефон, меняют цвет вместе */
(()=>{'use strict';
// HR-панель, живой первый экран. Рисунок лент, движение и шесть цветов перенесены дословно
// из ai-ceh-hr/Demo.html, строки 98-150 и 244-273. Наше только: размеры от блока, остановка за экраном.
const vse=[...document.querySelectorAll('.rb-hr')];
vse.forEach(form=>{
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
  let b=document.createElement('button');b.type='button';b.title=name;b.setAttribute('aria-label',name);b.innerHTML='<i style="--color:'+color+';--shade:'+bg+'"></i>';b.onclick=()=>vse.forEach(f=>f.palitra(i));cveta.appendChild(b)
 })
 function palette(i){
  const [,bg,color,colors]=themes[i];form.dataset.t=i+1
  let [r,g,b]=rgb(bg);background=(0xff000000|(b<<16)|(g<<8)|r)>>>0;beam=i===5?[139,149,250]:rgb(color)
  cols=[0,2,4].map(n=>[...rgb(colors[n]),...rgb(colors[n+1])])
  Array.from(cveta.children).forEach((e,n)=>e.setAttribute('aria-pressed',String(n===i)))
  prev=0;pusk()
 }
 form.palitra=palette;palette(5);
 // панель один раз сама показывает все цвета; тронули её, показ окончен
 let pokaz=0,nachat=false;
 const hvatit=()=>{nachat=true;clearTimeout(pokaz);};
 ['pointerdown','keydown','focusin'].forEach(s=>vse.forEach(f=>f.addEventListener(s,hvatit)));
 const pokazat=n=>{pokaz=setTimeout(()=>{if(!vidno||document.hidden)return pokazat(n);palette(n);if(n<5)pokazat(n+1);},n?1700:2200);};
 new IntersectionObserver((e,o)=>{if(!e[e.length-1].isIntersecting||nachat)return;o.disconnect();nachat=true;if(!pokoj.matches)pokazat(0);},{threshold:.6}).observe(form);
 cveta.addEventListener('keydown',e=>{const d={ArrowRight:1,ArrowLeft:-1}[e.key];if(!d)return;e.preventDefault();
  const b=cveta.children,i=(Array.prototype.indexOf.call(b,document.activeElement)+d+b.length)%b.length;b[i].focus();vse.forEach(f=>f.palitra(i))});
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
