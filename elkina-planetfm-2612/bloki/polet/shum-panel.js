// Примерка шума фона, только по адресу с ?shum. На обычной странице не загружается.
(()=>{'use strict';
const st=document.createElement('style');st.textContent=`
#shp{position:fixed;left:50%;bottom:18px;transform:translateX(-50%);z-index:99999;width:min(560px,calc(100vw - 24px));padding:16px 18px 18px;border-radius:22px;background:#fff;color:#150a38;font:500 17px/1.3 Geologica,sans-serif;box-shadow:0 18px 60px rgba(5,1,34,.5)}
#shp .v{display:flex;justify-content:space-between;align-items:baseline;gap:12px}#shp b{font-size:30px;font-weight:650;letter-spacing:-.03em;font-variant-numeric:tabular-nums;white-space:nowrap}
#shp input{display:block;width:100%;height:40px;margin:4px 0 8px;accent-color:#5a22c8;cursor:pointer}
#shp div.k{display:grid;grid-template-columns:repeat(4,1fr);gap:8px}#shp button{height:46px;border:0;border-radius:14px;background:#e9e3ff;color:#150a38;font:600 16px Geologica,sans-serif;cursor:pointer;padding:0;white-space:nowrap}
#shp button[aria-pressed=true]{background:#5a22c8;color:#fff}#shp :focus-visible{outline:3px solid #1b62d8;outline-offset:2px}
@media(max-width:480px){#shp{font-size:15px;bottom:10px;padding:12px 14px 14px}#shp b{font-size:24px}#shp button{font-size:14px}}`;
document.head.append(st);
const p=document.createElement('div');p.id='shp';p.setAttribute('role','group');p.setAttribute('aria-label','Шум на фоне');
p.innerHTML='<div class="v"><label for="shr">Шум на фоне</label><b></b></div><input id="shr" type="range" min="0" max="250" step="5"><div class="k">'+[[100,'Как было'],[115,'+15%'],[120,'+20%'],[150,'+50%']].map(([v,t])=>`<button type="button" data-v="${v}">${t}</button>`).join('')+'</div>';
const r=p.querySelector('input'),b=p.querySelector('b'),kn=[...p.querySelectorAll('button')];
const stav=v=>{r.value=v;v=+r.value;window.fonShum(v/100);b.textContent=v===0?'без шума':v===100?'как было':(v>100?'+':'−')+Math.abs(v-100)+'%';kn.forEach(k=>k.setAttribute('aria-pressed',+k.dataset.v===v));
  const u=new URL(location);u.searchParams.set('shum',v);history.replaceState(history.state,'',u);};
r.addEventListener('input',()=>stav(r.value));kn.forEach(k=>k.addEventListener('click',()=>stav(k.dataset.v)));
document.body.append(p);const n=new URLSearchParams(location.search).get('shum');stav(n===null||n===''||isNaN(n)?120:n);
})();
