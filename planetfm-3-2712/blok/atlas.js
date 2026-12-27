// All positions use the same orthographic axes as the globe shader.
function createAtlas({select, turn, release, current, options, refresh}) {
  const canvas=document.querySelector('.atlas'), ctx=canvas.getContext('2d');
  const choices=document.querySelector('.choices'), dial=choices.parentElement;
  const compact=matchMedia('(max-width:900px)');
  const countries=[...new Set(world.map(s=>s[5]))];
  // Put two familiar destinations on either side of Paris.
  countries.push(...countries.splice(countries.indexOf('США'),1));
  const entries=world.map((s,i)=>{
    const lat=s[3]*Math.PI/180, lon=s[4]*Math.PI/180;
    return {i,x:Math.cos(lat)*Math.sin(lon),y:Math.sin(lat),z:Math.cos(lat)*Math.cos(lon),big:s[7]};
  });
  let visible=[],drag=null;
  function step(d){
    const j=countries.indexOf(world[current()][5]);
    return world.findIndex(s=>s[5]===countries[(j+d+countries.length)%countries.length]);
  }
  dial.firstElementChild.onclick=()=>select(step(-1));
  dial.lastElementChild.onclick=()=>select(step(1));
  function update(){
    const ids=[step(-1),current(),step(1)];
    const long=ids.reduce((sum,i)=>sum+world[i][5].length,0)*11+76>choices.clientWidth;
    choices.classList.toggle('long',long);
    const focus=choices.contains(document.activeElement);
    choices.replaceChildren(...(long?[current()]:ids).map(i=>{
      const b=document.createElement('button');
      b.textContent=world[i][5];b.setAttribute('aria-pressed',i===current());
      b.onclick=()=>select(i);return b;
    }));
    if(focus)choices.querySelector('[aria-pressed=true]').focus({preventScroll:true});
  }
  function resize(box){
    const k=Math.min(devicePixelRatio,2);
    canvas.width=Math.round(box.w*k);canvas.height=Math.round(box.h*k);
    ctx.setTransform(k,0,0,k,0,0);
  }
  const photos=new Map();
  let cities;
  function imageFor(i){
    cities??=import('./cities.js').then(({default:names})=>{
      for(const [city,file] of Object.entries(names)){
        const img=new Image();img.src='img/krug/'+file+'.webp';
        img.onload=()=>{photos.set(city,img);refresh()};
      }
    });
    return photos.get(world[i][2]);
  }
  // Подписи главных городов: сначала те, что есть в блоке ниже, без наездов друг на друга
  const FIRST=['Токио','Париж','Лос-Анджелес','Нью-Йорк','Санкт-Петербург','Рио-де-Жанейро','Стамбул'];
  const rank=i=>{const n=FIRST.indexOf(world[i][2]);return i===current()?-1:n<0?9:n};
  const shown=new Map();let clock=0;
  function label(names,small){
    const taken=[],now=performance.now(),dt=Math.min(120,now-clock);clock=now;
    const size=small?16:19;ctx.textBaseline='middle';ctx.lineJoin='round';
    names.sort((a,b)=>rank(a.p.i)-rank(b.p.i));
    const live=new Set();
    for(const {p,x,y,active} of names){
      const name=world[p.i][2];ctx.font=`${active?600:480} ${size+(active?3:0)}px Geologica,system-ui,sans-serif`;
      const w=ctx.measureText(name).width,h=size+8,side=shown.get(p.i)?.side??1;
      const options=[side,-side].map(d=>({d,l:d>0?x+13:x-13-w}));
      const edge=small?4:canvas.clientWidth*.075;
      const free=o=>o.l>edge&&o.l+w<canvas.clientWidth-4&&!taken.some(t=>o.l<t.r+6&&o.l+w>t.l-6&&Math.abs(t.y-y)<h)&&
        !visible.some(v=>v.i!==p.i&&v.x>o.l-6&&v.x<o.l+w+6&&Math.abs(v.y-y)<11);
      const spot=options.find(free);if(!spot)continue;
      live.add(p.i);taken.push({l:spot.l,r:spot.l+w,y});
      const old=shown.get(p.i),a=Math.min(1,(old&&old.side===spot.d?old.a:0)+dt/260);
      shown.set(p.i,{side:spot.d,a});
      ctx.save();ctx.globalAlpha=a;ctx.lineWidth=4;ctx.strokeStyle='#03102ecc';ctx.fillStyle=active?'#7cfcff':'#fff';
      ctx.strokeText(name,spot.l,y+1);ctx.fillText(name,spot.l,y+1);ctx.restore();
    }
    for(const i of shown.keys())if(!live.has(i))shown.delete(i);
  }
  function paint(ax,box,flight,real){
    const opt=options(),small=compact.matches;
    const project=(p,h=0)=>{
      const dot=i=>p.x*ax[i]+p.y*ax[i+1]+p.z*ax[i+2];
      const z=dot(6)*(1+h),k=box.r*(1+h)*(real?Math.sqrt(4.2**2-1)/(4.2-z):1);
      return {x:box.x+k*dot(0),y:box.y-k*dot(3),z};
    };
    ctx.clearRect(0,0,box.w,box.h);
    visible=[];
    function circle(x,y,r,fill,stroke,width=1){
      ctx.beginPath();ctx.arc(x,y,r,0,2*Math.PI);
      if(fill){ctx.fillStyle=fill;ctx.fill()}
      if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=width;ctx.stroke()}
    }
    const color=opt.color;
    let count=0;const names=[];
    function place(p){
      const {x,y,z}=project(p);
      if(z<(real ? .245 : .045))return;
      const active=p.i===current(),origin=flight?.old===p.i;
      const r=(active?6.8:p.big?5:3.3)*opt.size*(small ? .85 : 1);
      const img=opt.cities&&!active&&!origin&&count<(small?3:6)&&z>.52&&imageFor(p.i);
      const radius=img?(small?19:22):r;
      if(!origin&&visible.some(a=>Math.hypot(a.x-x,a.y-y)<a.pad+radius+6))return;
      visible.push({x,y,i:p.i,active,pad:active?18:radius+(img?3:small?4:8),photo:!!img});
      if(!origin&&(p.big||active)&&z>.4)names.push({p,x,y,z,active});
      if(p.big||active){
        // Ореол живого города: спокойно дышит, у каждого своя фаза
        const R=(active?54:40)*(small?.8:1)*(1+.16*Math.sin(performance.now()/620+p.i*1.7));
        const g=ctx.createRadialGradient(x,y,0,x,y,R);
        g.addColorStop(0,'#a8ffffe6');g.addColorStop(.3,'#4fe4ff80');g.addColorStop(1,'#2aa8ff00');
        ctx.globalAlpha=Math.min(1,(z-.2)*2.2);circle(x,y,R,g);ctx.globalAlpha=1;
      }
      ctx.save();
      ctx.globalAlpha=Math.min(1,opt.glow*(p.big||active||origin?1:.88));
      ctx.shadowColor=color;ctx.shadowBlur=(p.big?14:8)*opt.glow;
      if(img){
        count++;circle(x,y,radius,null,'white',4);
        ctx.clip();ctx.shadowBlur=0;ctx.drawImage(img,x-radius,y-radius,2*radius,2*radius);
      }else{
        circle(x,y,r+.8,color);ctx.shadowBlur=0;circle(x,y,r*.55,'#fff');
        if(active||origin){
          circle(x,y,r*.5,'#fffde3');
          circle(x,y,r+6,null,color,2.5);
          circle(x,y,r+9,null,'#fff7b47a',1);
        }
      }
      ctx.restore();
    }
    place(entries[current()]);
    if(flight&&flight.old!==current())place(entries[flight.old]);
    for(const big of [1,0])for(const p of entries)
      if(p.i!==current()&&p.i!==flight?.old&&p.big===big)place(p);
    label(names,small);
    if(!flight)return;
    // Sample a great-circle route elevated above the sphere. Clip hidden points
    // against the limb and curve short routes sideways to separate them from land.
    const {old,t}=flight,A=entries[old],B=entries[current()];
    const angle=Math.acos(Math.min(1,Math.max(-1,A.x*B.x+A.y*B.y+A.z*B.z)));
    if(angle<.001)return;
    const a=project(A),b=project(B),dist=Math.hypot(a.x-b.x,a.y-b.y)||1;
    const head=Math.min(1,Math.max(0,(t-.1)/.61)),fade=Math.min(1,(1-t)/.23);
    const width=opt.trail==='wide'?5:opt.trail==='thin'?2:3.5;
    const arc=f=>{
      const left=Math.sin((1-f)*angle)/Math.sin(angle),right=Math.sin(f*angle)/Math.sin(angle);
      const v={x:A.x*left+B.x*right,y:A.y*left+B.y*right,z:A.z*left+B.z*right};
      const lift=Math.sin(Math.PI*f),p=project(v,.12*lift*Math.min(1,angle));
      const bend=lift*Math.min(dist*.27,box.r*.16);
      p.x+=(b.y-a.y)/dist*bend;p.y-=(b.x-a.x)/dist*bend;
      return p;
    };
    ctx.save();ctx.lineCap='round';ctx.lineJoin='round';
    const comet=opt.trail==='comet';
    let last;
    for(let j=0;j<=64;j++){
      const u=j/64,f=head-(1-u)*Math.min(head,comet?.64:1),p=arc(f);
      if(p.z<(real?.238:0)&&Math.hypot(p.x-box.x,p.y-box.y)<box.r){last=null;continue}
      if(last){
        ctx.globalAlpha=fade*(comet?.08+.92*u*u:1);
        ctx.beginPath();ctx.moveTo(last.x,last.y);ctx.lineTo(p.x,p.y);
        ctx.lineWidth=width*(comet?.4+u:1);ctx.strokeStyle=color;
        ctx.shadowColor='#ffac00';ctx.shadowBlur=8;ctx.stroke();
      }
      last=p;
    }
    if(last){
      const pulse=Math.max(0,(t-.71)/.29);
      ctx.globalAlpha=fade;ctx.shadowColor=color;ctx.shadowBlur=18;
      circle(last.x,last.y,5+9*Math.sin(pulse*Math.PI),'#fffde7',color,3);
      if(pulse)circle(last.x,last.y,8+34*pulse,null,color,3);
    }
    ctx.restore();
  }
  function hit(e){
    const r=canvas.getBoundingClientRect();
    let dist=e.pointerType==='mouse'?16:24,found;
    for(const p of visible){
      const d=Math.hypot(p.x-e.clientX+r.left,p.y-e.clientY+r.top);
      if(d<dist || (found==null && p.photo && d<23)){dist=d;found=p.i}
    }
    return found;
  }
  canvas.onpointerdown=e=>{
    if(e.button||!e.isPrimary)return;
    canvas.setPointerCapture(e.pointerId);
    drag={id:e.pointerId,x:e.clientX,y:e.clientY,t:e.timeStamp,moved:false,point:hit(e)};
    release(0,0,true);
  };
  canvas.onpointermove=e=>{
    if(!drag){if(e.pointerType==='mouse')canvas.style.cursor=hit(e)==null?'grab':'pointer';return}
    if(drag.id!==e.pointerId)return;
    const dx=e.clientX-drag.x,dy=e.clientY-drag.y;
    if(!drag.moved){
      if(Math.hypot(dx,dy)<6||e.pointerType==='touch'&&Math.abs(dy)>Math.abs(dx))return;
      drag.moved=true;
    }
    const dt=Math.max(12,e.timeStamp-drag.t);
    drag.vx=dx/dt;drag.vy=dy/dt;
    drag.x=e.clientX;drag.y=e.clientY;drag.t=e.timeStamp;
    turn(dx,dy);
  };
  canvas.onlostpointercapture=canvas.onpointercancel=canvas.onpointerup=e=>{
    if(!drag||e.pointerId!==drag.id)return;
    const tap=e.type==='pointerup'&&!drag.moved;
    const coast=!tap&&e.type==='pointerup'&&e.timeStamp-drag.t<90;
    const point=drag.point;
    release(coast?drag.vx:0,coast?drag.vy:0,false);drag=null;
    if(tap&&point!=null)select(point);
  };
  return {paint,resize,update};
}
