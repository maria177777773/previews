/* Обложка книги: движок и three.js грузятся при подходе к блоку. Прокрутка ведёт книгу: обложка → чёрный лак → блик → раскрылась; открыть, закрыть и листать можно руками */
(()=>{const S=document.getElementById('kniga');if(!S||!S.classList.contains('kn'))return;
const b=new URL('.',document.currentScript.src).href,$=s=>S.querySelector(s),H=$('.kn-holst'),C=$('.kn-scena'),gl=$('.kn-gl');let k,o=false;
const smena=(s,SOB)=>{o=s.otkryta;const e=SOB[s.k];S.classList.toggle('otkr',o);S.classList.toggle('svet',o&&/vikingi|fonari/.test(e.f));gl.textContent=o?'Закрыть книгу':'Открыть книгу';if(o)$('.kn-pod').innerHTML=`${e.m}<b>${e.n}</b>${e.t.replace('|',' ')}`};
const pusk=async()=>{try{const m=await import(b+'dvizhok.js');const uzk=()=>H.clientWidth<=H.clientHeight;
  k=await m.knigaWow(H,{baza:b.slice(0,-1),fonEl:S,malyj:Math.min(innerWidth,innerHeight)<700,naSmenu:s=>smena(s,m.SOB),hod:()=>{const d=S.offsetHeight-C.offsetHeight;return d>40?Math.min(1,Math.max(0,C.offsetTop/d)):0},sdvig:()=>uzk()?(C.clientHeight<800?[0,.013,0,-.24,.88]:[0,.065,0,-.1]):[.2,0,0,0]});S.kniga=k}
  catch(e){console.warn('книга:',e);H.replaceChildren();S.classList.remove('otkr');S.classList.add('bez')}};
S.addEventListener('click',e=>{const q=e.target.closest('[data-k]');if(!q||!k)return;q.dataset.k=='gl'?(o?k.zakryt():k.otkryt()):k[q.dataset.k]()});
S.addEventListener('keydown',e=>{if(!k||!o)return;if(e.key=='ArrowRight')k.vpered();if(e.key=='ArrowLeft')k.nazad();if(e.key=='Escape')k.zakryt()});
new IntersectionObserver((q,io)=>{if(q.some(x=>x.isIntersecting)){io.disconnect();pusk()}},{rootMargin:'120% 0px'}).observe(S)})();
