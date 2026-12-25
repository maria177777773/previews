// Варианты футера: переключатель ?v=1…4 и движение каждого варианта
(()=>{'use strict';
const v=Math.min(4,Math.max(1,parseInt(new URLSearchParams(location.search).get('v'),10)||1));
const F=document.querySelector(`[data-v="${v}"]`),tiho=matchMedia('(prefers-reduced-motion:reduce)').matches;
F.hidden=false;document.querySelector(`.fv-vybor a[href="?v=${v}"]`).setAttribute('aria-current','page');
const $$=s=>[...F.querySelectorAll(s)];

if(v===1){ // строки раскрываются сами по очереди, под курсором остаётся выбранная
  const li=$$('.f1-stroki li');let n=0,stoj=false;
  const otkr=k=>{n=k;li.forEach((e,i)=>e.classList.toggle('otkryt',i===k));};otkr(0);
  li.forEach((e,i)=>{e.addEventListener('pointerenter',s=>{if(s.pointerType==='mouse'){stoj=true;otkr(i);}});e.addEventListener('focusin',()=>{stoj=true;otkr(i);});e.addEventListener('pointerleave',()=>{stoj=false;});e.addEventListener('focusout',()=>{stoj=false;});});
  if(!tiho)setInterval(()=>{if(!stoj&&!document.hidden)otkr((n+1)%li.length);},2600);
}

if(v===2&&!tiho){ // кот наклоняется за курсором, буквы имени подпрыгивают
  const k=F.querySelector('.f2-kot');let c=0,t=0;
  F.addEventListener('pointermove',e=>{c=(e.clientX/innerWidth-.5)*9;});
  const kadr=ms=>{t+=(c-t)*.07;k.style.transform=`rotate(${t.toFixed(2)}deg) scaleY(${(1+Math.sin(ms/700)*.01).toFixed(4)})`;requestAnimationFrame(kadr);};requestAnimationFrame(kadr);
  k.animate([{translate:'-50% 60%',opacity:0},{translate:'-50% -8%',opacity:1,offset:.6},{translate:'-50% 0',opacity:1}],{duration:900,easing:'ease-out'});
}

if(v===3&&!tiho){ // сообщения приходят по одному
  const p=[...$$('.f3-p'),F.querySelector('.f3-otvety'),F.querySelector('.f3-pole')];
  p.forEach(e=>{e.style.visibility='hidden';});
  const chat=F.querySelector('.f3-chat'),tochki=document.createElement('div');tochki.className='f3-pishet';tochki.setAttribute('aria-hidden','true');tochki.innerHTML='<i></i><i></i><i></i>';
  Object.assign(tochki.style,{position:'absolute',left:0});chat.style.position='relative';chat.append(tochki);
  const zhdi=ms=>new Promise(r=>setTimeout(r,ms));
  (async()=>{for(const e of p){const slovo=e.classList.contains('f3-p');tochki.style.top=e.offsetTop+'px';tochki.hidden=!slovo;tochki.style.display=slovo?'':'none';await zhdi(slovo?650:180);tochki.style.display='none';
    e.style.visibility='';e.animate([{opacity:0,transform:'scale(.7) translateY(20px)'},{opacity:1,transform:'none'}],{duration:420,easing:'cubic-bezier(.3,1.5,.5,1)'});await zhdi(220);}tochki.remove();})();
}

if(v===4){ // шары: падают, сталкиваются, их можно бросать; ссылка срабатывает, если шар не тащили
  const P=F.querySelector('.f4-pole');let W,H,b,ruka=null,tashil=false;
  const mera=()=>{W=P.clientWidth;H=P.clientHeight;const r=W<760?W*.142:Math.min(W*.0735,H*.168);
    b.forEach(s=>{s.r=r*s.k;s.e.style.width=s.e.style.height=2*s.r+'px';s.e.style.fontSize=(s.dlin?s.r*.27:s.r*.35)+'px';});};
  b=$$('.f4-shar').map((e,i)=>({e,i,k:+e.dataset.r,dlin:e.textContent.trim().length>10,vx:0,vy:0,a:0}));mera();
  b.forEach(s=>{s.x=W*(.1+.8*((s.i*.37+.12)%1));s.y=-s.r-s.i*s.r*1.1;s.vx=((s.i*7)%5-2)*1.2;});
  const shag=()=>{
    for(const s of b){if(s===ruka)continue;s.vy+=.55;s.vx*=.992;s.vy*=.996;s.x+=s.vx;s.y+=s.vy;}
    for(let q=0;q<5;q++){
      for(let i=0;i<b.length;i++)for(let j=i+1;j<b.length;j++){const A=b[i],B=b[j],dx=B.x-A.x,dy=B.y-A.y,d=Math.hypot(dx,dy)||1,n=A.r+B.r-d;if(n<=0)continue;
        const nx=dx/d,ny=dy/d,wa=A===ruka?0:B===ruka?1:.5,wb=1-wa;A.x-=nx*n*wa;A.y-=ny*n*wa;B.x+=nx*n*wb;B.y+=ny*n*wb;
        const vn=(B.vx-A.vx)*nx+(B.vy-A.vy)*ny;if(vn<0){const J=-vn*(vn<-1.5?1.45:1);A.vx-=J*nx*wa;A.vy-=J*ny*wa;B.vx+=J*nx*wb;B.vy+=J*ny*wb;}}
      for(const s of b){if(s.x<s.r){s.x=s.r;s.vx=Math.abs(s.vx)*.6;}if(s.x>W-s.r){s.x=W-s.r;s.vx=-Math.abs(s.vx)*.6;}if(s.y>H-s.r){s.y=H-s.r;if(s.vy>0)s.vy=s.vy>2?-s.vy*.5:0;s.vx*=.985;}}
    }
    for(const s of b)s.a+=(Math.max(-22,Math.min(22,s.vx*3))-s.a)*.08;
  };
  const risuj=()=>b.forEach(s=>{s.e.style.transform=`translate(${(s.x-s.r).toFixed(1)}px,${(s.y-s.r).toFixed(1)}px) rotate(${s.a.toFixed(1)}deg)`;});
  addEventListener('resize',()=>{mera();if(tiho){for(let i=0;i<200;i++)shag();risuj();}});
  if(tiho){for(let i=0;i<900;i++)shag();b.forEach(s=>{s.a=0;});risuj();return;}
  let bylo=0,ost=0;const kadr=ms=>{ost+=Math.min(50,ms-(bylo||ms));bylo=ms;while(ost>=16.6){shag();ost-=16.6;}risuj();requestAnimationFrame(kadr);};requestAnimationFrame(kadr);
  // раз в несколько секунд один шар подпрыгивает сам
  let k=0;setInterval(()=>{if(ruka||document.hidden)return;const s=b[k=(k+4)%b.length];s.vy-=13;s.vx+=(k%2?4:-4);},3200);
  let lx,ly,x0,y0;
  P.addEventListener('dragstart',e=>e.preventDefault());
  P.addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse'||e.button)return;const el=e.target.closest('.f4-shar');if(!el)return;ruka=b.find(s=>s.e===el);tashil=false;lx=x0=e.clientX;ly=y0=e.clientY;ruka.vx=ruka.vy=0;});
  addEventListener('pointermove',e=>{if(!ruka)return;const dx=e.clientX-lx,dy=e.clientY-ly;lx=e.clientX;ly=e.clientY;ruka.x+=dx;ruka.y+=dy;ruka.vx=ruka.vx*.5+dx*.5;ruka.vy=ruka.vy*.5+dy*.5;if(Math.hypot(lx-x0,ly-y0)>6)tashil=true;});
  addEventListener('pointerup',()=>{if(!ruka)return;const m=28;ruka.vx=Math.max(-m,Math.min(m,ruka.vx));ruka.vy=Math.max(-m,Math.min(m,ruka.vy));ruka=null;});
  P.addEventListener('click',e=>{if(tashil){e.preventDefault();tashil=false;}},true);
  // на телефоне шары подпрыгивают от прокрутки
  let py=scrollY;addEventListener('scroll',()=>{const d=Math.max(-9,Math.min(9,(scrollY-py)*.12));py=scrollY;b.forEach(s=>{s.vy-=Math.abs(d)*.5;s.vx+=d*(s.i%2?.25:-.25);});},{passive:true});
}
})();
