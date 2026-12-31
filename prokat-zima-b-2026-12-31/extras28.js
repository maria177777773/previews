(()=>{for (const el of document.querySelectorAll('.shelf28')){
const filters=[...el.querySelectorAll('[data-filter]')],tiles=[...el.querySelectorAll('.tile28')],more=el.querySelector('.expand28')
const pageSize=()=>el.querySelector('.kit28')?(innerWidth>1199?8:innerWidth>830?6:innerWidth>440?4:2):4
// Карточка уже присутствует в основном каталоге. В закрытой подборке
// оставляем доступными название, цену и ссылку даже при отключённом JS.
let originals113
function expand113(tile) {
 if(!tile.hasAttribute('data-copy113'))return
 if(!originals113) originals113=new Map(Array.from(document.querySelectorAll('#goods17 .goodsGrid > .product .objectPhoto'),a=>[a.getAttribute('href'),a]))
 const link=tile.querySelector('a')
 const original=originals113.get(link.getAttribute('href'))?.querySelector('img')
 if(!original)return
 const frame=document.createElement('span'),image=original.cloneNode()
 image.removeAttribute('class')
 frame.className='frame28'
 frame.append(image)
 link.prepend(frame)
 const id=tile.dataset.copy113
 if(id){
  const button=document.createElement('button')
  button.type='button'
  button.className='basket28'
  button.dataset.act='add:'+id
  button.setAttribute('aria-label','В корзину · '+tile.querySelector('.name28').textContent.trim())
  const row=cart.find(x=>x.id===id)
  if(row){button.textContent=row.qty;button.classList.add('has')}
  else button.innerHTML=I('add')
  tile.append(button)
 }
 tile.removeAttribute('data-copy113')
}
function visible113(){
 if(el.open)for(const tile of tiles)if(!tile.hidden)expand113(tile)
}
if(el.querySelector('[data-copy113]'))el.addEventListener('toggle',visible113)
let category='0',limit=pageSize()
function render(){
 let n=0
 for(const tile of tiles)tile.hidden=(category!=='0'&&tile.dataset.g!==category&&tile.dataset.extraG!==category)||++n>limit
 visible113()
 more.hidden=n<=limit
 for(const b of filters)b.setAttribute('aria-pressed',String(b.dataset.filter===category))
}
for(const b of filters)b.onclick=()=>{category=b.dataset.filter;limit=el.hasAttribute('data-zimnie-tovary')?tiles.length:pageSize();render()}
more.onclick=()=>{const hidden=tiles.filter(t=>t.hidden);limit+=8;render();hidden.find(t=>!t.hidden)?.querySelector('a').focus({preventScroll:true})}
el.classList.add('js28');render()
function jump(){if(location.hash==='#extras'){if(!document.querySelector('.otherIdeas'))el.open=true;el.scrollIntoView({block:'start',behavior:'instant'})}}
window.addEventListener('hashchange',jump);window.addEventListener('load',jump);jump()
}})()

;(()=>{
 const nav=document.getElementById('dates44')
 if(!nav)return
 const controls=document.querySelector('#ideas44 .ideasControls')
 controls.hidden=false
 function progress(){
  controls.firstElementChild.disabled=nav.scrollLeft<2
  controls.lastElementChild.disabled=nav.scrollLeft+nav.clientWidth>=nav.scrollWidth-2
 }
 controls.addEventListener('click',event=>{
  const direction=Number(event.target.closest('button')?.dataset.go)
  if(direction)nav.scrollBy({left:direction*nav.clientWidth*.8,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'})
 })
 nav.addEventListener('scroll',progress,{passive:true})
 window.addEventListener('resize',progress)
 document.fonts.ready.then(progress)
 progress()
})()
