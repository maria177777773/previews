// All positions use the same orthographic axes as the globe shader.
function createAtlas({select, turn, release, current}) {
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
  let visible=[],drag=null,limits;
  function step(d){
    const j=countries.indexOf(world[current()][5]);
    return world.findIndex(s=>s[5]===countries[(j+d+countries.length)%countries.length]);
  }
  dial.firstElementChild.onclick=()=>select(step(-1));
  dial.lastElementChild.onclick=()=>select(step(1));
  function update(){
    const ids=[step(-1),current(),step(1)];
    const long=ids.some(i=>world[i][5].length>10);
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
    const origin=canvas.getBoundingClientRect();
    limits=['h1','h2','.invitation','.player'].map(sel=>{
      const r=document.querySelector(sel).getBoundingClientRect();
      return {x:r.right-origin.left+10,y:r.top-origin.top-10,b:r.bottom-origin.top+10};
    });
  }
  // Cache the three halo sizes. Only the positions change while dragging.
  function halo(radius,selected=false){
    const c=document.createElement('canvas');c.width=c.height=96;
    const g=c.getContext('2d');g.scale(2,2);g.translate(24,24);
    const a=g.createRadialGradient(0,0,0,0,0,radius*3.5);
    a.addColorStop(0,'#fff');a.addColorStop(.26,'#70feff');a.addColorStop(.55,'#008aff85');a.addColorStop(1,'#087dff00');
    g.fillStyle=a;g.fillRect(-24,-24,48,48);
    g.beginPath();g.arc(0,0,radius,0,2*Math.PI);
    g.lineWidth=1.5;g.strokeStyle='#025778';g.stroke();g.fillStyle='#fff';g.fill();
    if(selected){
      for(const r of [10,17]){
        g.beginPath();g.arc(0,0,r,0,2*Math.PI);g.strokeStyle=r===10?'#73ffff':'#a2ffffae';g.lineWidth=r===10?3:1.5;g.stroke();
      }
    }
    return c;
  }
  const lights=[halo(2.6),halo(4),halo(6,true)];
  function paint(ax,box){
    ctx.clearRect(0,0,box.w,box.h);
    visible=[];
    const gap=compact.matches?20:24;
    function place(p){
      const z=p.x*ax[6]+p.y*ax[7]+p.z*ax[8];if(z<.095)return;
      const x=box.x+box.r*(p.x*ax[0]+p.y*ax[1]+p.z*ax[2]);
      const y=box.y-box.r*(p.x*ax[3]+p.y*ax[4]+p.z*ax[5]);
      if(x<9||y<9||x>box.w-9||y>box.h-9||limits.some(l=>x<l.x&&y>l.y&&y<l.b))return;
      const active=p.i===current();
      if(visible.some(a=>(a.x-x)**2+(a.y-y)**2<(a.active?32:gap)**2))return;
      visible.push({x,y,i:p.i,active});
      ctx.globalAlpha=active?1:Math.min(1,z*3)*(p.big?1:.88);
      ctx.drawImage(lights[active?2:p.big],x-24,y-24,48,48);
    }
    place(entries[current()]);
    for(const p of entries)if(p.i!==current())place(p);
    ctx.globalAlpha=1;
  }
  function hit(e){
    const r=canvas.getBoundingClientRect();
    let dist=e.pointerType==='mouse'?16:24,found;
    for(const p of visible){
      const d=Math.hypot(p.x-e.clientX+r.left,p.y-e.clientY+r.top);
      if(d<dist){dist=d;found=p.i}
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
