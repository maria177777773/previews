/* Плашка про cookie. Вид выбирает data-vid у <script> (в превью меняет переключатель) */
;(()=>{
 const css=`
.ck{position:fixed;z-index:90;font-family:var(--body);color:var(--ink);opacity:0;transform:translateY(16px);transition:opacity .25s,transform .25s}
.ck.on{opacity:1;transform:none}
.ck p{margin:0;font-size:16px;line-height:1.45;font-weight:500}
.ck p a{color:inherit;text-decoration:underline;text-underline-offset:3px}
.ck .ckb{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}
.ck button{display:flex;align-items:center;justify-content:center;text-align:center;box-sizing:border-box;height:52px;width:100%;min-width:0;padding:0 12px;border:0;border-radius:15px;font:600 16px var(--face);cursor:pointer;transition:background .15s}
.ck .no{background:var(--gray);color:var(--ink)}
.ck .yes{background:var(--teal);color:#fff}
.ck .no:hover{background:#e7e7ed}
.ck .yes:hover{background:#035e5a}
.ck button:focus-visible,.ck a:focus-visible{outline:3px solid var(--red);outline-offset:2px}
.ck1{left:0;right:0;bottom:0;background:var(--ink);color:#fff;border-radius:22px 22px 0 0;box-shadow:0 0 0 1px #ffffff2e,0 -10px 40px #191d3333}
.ck1 .in{max-width:1300px;margin:auto;padding:20px 24px;display:flex;align-items:center;justify-content:space-between;gap:36px}
.ck1 p{font-size:17px}
.ck1 .no{background:#33334a;color:#fff}
.ck1 .no:hover{background:#42425c}
.ck1 .ckb,.ck3 .ckb{flex:0 0 330px}
.ck2{left:24px;bottom:24px;width:408px;background:#fff;border-radius:24px;box-shadow:0 14px 50px #191d3333;padding:24px}
.ck2 b{display:block;font:700 22px/1.2 var(--face);margin-bottom:8px}
.ck2 .ckb{margin-top:18px}
.ck3{left:50%;bottom:24px;width:min(860px,calc(100vw - 200px));margin-left:calc(min(860px,100vw - 200px) / -2);background:var(--ice);border-radius:24px;box-shadow:0 14px 50px #191d3326}
.ck3 .in{padding:18px 18px 18px 28px;display:flex;align-items:center;justify-content:space-between;gap:28px}
.ck3 .no{background:#fff}
.guide20{transition:bottom .25s}
html.ckon #invite225{bottom:calc(var(--ckh) + 14px)!important}
@media(max-width:760px){
 .ck p{font-size:15px;line-height:1.4}
 .ck button{height:50px}
 .ck1 .in,.ck3 .in{display:block;padding:16px}
 .ck .ckb{margin-top:14px;gap:8px}
 .ck2,.ck3{left:12px;right:12px;bottom:12px;width:auto;margin:0}
 .ck2{padding:18px 16px 16px;border-radius:20px}
 .ck2 b{font-size:20px;margin-bottom:6px}
 .ck3{border-radius:20px}
}
@media(prefers-reduced-motion:reduce){.ck,.guide20{transition:none}}`
 const st=document.createElement('style');st.textContent=css;document.head.append(st)
 const btns='<div class="ckb"><button type="button" class="no">Отказаться</button><button type="button" class="yes">Хорошо</button></div>'
 const link='<a href="/politika/">Политика\u00a0сайта</a>'
 const text='Сайт хранит файлы cookie и считает посещения через Яндекс Метрику. '+link
 const vid={
  1:'<div class="in"><p>'+text+'</p>'+btns+'</div>',
  2:'<b>Файлы cookie</b><p>Помогают считать посещения через Яндекс Метрику. '+link+'</p>'+btns,
  3:'<div class="in"><p>'+text+'</p>'+btns+'</div>'
 }
 let box
 const eye=new ResizeObserver(()=>place())
 const chat=()=>document.querySelector('.guide20')
 const place=()=>{
  const c=chat();if(!c)return
  const root=document.documentElement
  c.style.bottom=''
  root.classList.toggle('ckon',!!box)
  if(!box)return
  root.style.setProperty('--ckh',innerHeight-box.offsetTop+'px')
  const b=box.getBoundingClientRect(),g=c.getBoundingClientRect()
  if(b.right>g.left-8)c.style.bottom=Math.round(innerHeight-box.offsetTop+14)+'px'
 }
 const hide=()=>{if(box){eye.disconnect();box.remove();box=null}place()}
 const show=n=>{
  hide()
  box=document.createElement('section')
  box.className='ck ck'+n
  box.setAttribute('aria-label','Файлы cookie')
  box.innerHTML=vid[n]
  box.querySelector('.yes').onclick=()=>{done('da')}
  box.querySelector('.no').onclick=()=>{done('net')}
  document.body.append(box)
  eye.observe(box)
  place()
  requestAnimationFrame(()=>box&&box.classList.add('on'))
 }
 const done=v=>{hide();dispatchEvent(new CustomEvent('ck',{detail:v}))}
 addEventListener('resize',place)
 window.plashka={show,hide}
})()
