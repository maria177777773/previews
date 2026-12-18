// Общий слой концепций «Праздники»: иконки категорий (одно семейство, штрих 24px), подсчёт состава, цены, картинки.
(function(){
const A='fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"';
const P={
 zvuk:'<rect x="5" y="2.5" width="14" height="19" rx="2.5"/><circle cx="12" cy="14.5" r="3.8"/><circle cx="12" cy="6.8" r=".9"/>',
 svet:'<path d="M15 14c.2-1 .7-1.7 1.5-2.5A5.5 5.5 0 1 0 6.5 8c0 1 .3 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5"/><path d="M9 18h6"/><path d="M10 21.5h4"/>',
 fotobudka:'<path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3z"/><circle cx="12" cy="13" r="3.2"/>',
 fotozona:'<rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.1-3.1a2 2 0 0 0-2.8 0L6 21"/>',
 elka:'<path d="m17 14 3 3.3a1 1 0 0 1-.7 1.7H4.7a1 1 0 0 1-.7-1.7L7 14h-.3a1 1 0 0 1-.7-1.7L9 9h-.2A1 1 0 0 1 8 7.3L12 3l4 4.3a1 1 0 0 1-.8 1.7H15l3 3.3a1 1 0 0 1-.7 1.7z"/><path d="M12 22v-3"/>',
 effekty:'<path d="M9.9 15.5a2 2 0 0 0-1.4-1.4l-6.1-1.6a.5.5 0 0 1 0-1l6.1-1.6a2 2 0 0 0 1.4-1.4l1.6-6.1a.5.5 0 0 1 1 0l1.6 6.1a2 2 0 0 0 1.4 1.4l6.1 1.6a.5.5 0 0 1 0 1l-6.1 1.6a2 2 0 0 0-1.4 1.4l-1.6 6.1a.5.5 0 0 1-1 0z"/><path d="M20 3v4M22 5h-4"/>',
 scena:'<path d="M2 16h20v5H2z"/><path d="M4 16V4h16v12"/><path d="M4 4c2 3 2 7 0 12M20 4c-2 3-2 7 0 12"/>',
 ekran:'<rect x="2" y="3" width="20" height="13" rx="1.5"/><path d="M12 16v5M8 21h8"/>',
 shater:'<path d="M3.5 21 12 4l8.5 17"/><path d="M15.5 21 12 15l-3.5 6"/><path d="M2 21h20"/><path d="M12 4V2"/>',
 igry:'<path d="M6 11h4M8 9v4"/><path d="M15 12h.01M18 10h.01"/><path d="M17.3 5H6.7a4 4 0 0 0-4 3.6C2.6 9.4 2 14.5 2 16a3 3 0 0 0 3 3c1 0 1.5-.5 2-1l1.4-1.4A2 2 0 0 1 9.8 16h4.4a2 2 0 0 1 1.4.6L17 18c.5.5 1 1 2 1a3 3 0 0 0 3-3c0-1.5-.6-6.6-.7-7.3A4 4 0 0 0 17.3 5z"/>',
 detskoe:'<path d="M12 15.5c3.3 0 6-3 6-6.5S15.3 3 12 3 6 5.5 6 9s2.7 6.5 6 6.5z"/><path d="m11 17.5 1-2 1 2z"/><path d="M12 17.5c0 2-2 2-2 4"/>',
 mebel:'<path d="M19 9V6a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v3"/><path d="M3 16a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-5a2 2 0 0 0-4 0v1.5a.5.5 0 0 1-.5.5h-9a.5.5 0 0 1-.5-.5V11a2 2 0 0 0-4 0z"/><path d="M5 18v2M19 18v2"/>',
 eda:'<path d="M10 2v2M14 2v2M6 2v2"/><path d="M16 8a1 1 0 0 1 1 1v8a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V9a1 1 0 0 1 1-1h14a4 4 0 1 1 0 8h-1"/>',
 teplo:'<path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.4-.5-2-1-3-1.1-2.1-.2-4.1 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.2.4-2.3 1-3a2.5 2.5 0 0 0 2.5 2.5z"/>',
 gost:'<circle cx="12" cy="8" r="4"/><path d="M4 21v-1a6 6 0 0 1 6-6h4a6 6 0 0 1 6 6v1"/>'
};
const ORDER=['elka','fotozona','fotobudka','zvuk','svet','scena','ekran','effekty','shater','igry','detskoe','mebel','eda','teplo'];
const NAME={};(window.KATEGORII||[]).forEach(k=>NAME[k.k]=k.name);
function icon(c,size){size=size||24;return '<svg class="ic ic-'+c+'" width="'+size+'" height="'+size+'" viewBox="0 0 24 24" '+A+' aria-hidden="true">'+(P[c]||'')+'</svg>';}
function cats(set){const m={};set.items.forEach(i=>m[i.c]=(m[i.c]||0)+i.q);return ORDER.filter(c=>m[c]).map(c=>({c:c,name:NAME[c],q:m[c],items:set.items.filter(i=>i.c===c)}));}
function rub(n){return n.toLocaleString('ru-RU').replace(/ |\s/g,' ')+' ₽';}
function guests(s){return s.guests.split(',')[0];}
// стиль картинок: a = студия, b = зал с гостями; переключатель запоминается в адресе (?img=a|b)
const q=new URLSearchParams(location.search);
let STYLE=q.get('img')||document.documentElement.dataset.img||'a';
function img(key){return 'https://cdn.kp-catalyst.ru/previews/prokat-prazdniki-koncepcii-2026-11-30/shared/img/'+STYLE+'-'+key+'.jpg';}
function setStyle(s){STYLE=s;document.querySelectorAll('img[data-occ]').forEach(el=>el.src=img(el.dataset.occ));document.querySelectorAll('[data-imgsw]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.imgsw===s));const u=new URL(location);u.searchParams.set('img',s);history.replaceState(null,'',u);}
function imgSwitch(){return '<div class="imgsw" role="group" aria-label="Стиль картинок"><button type="button" data-imgsw="a" aria-pressed="'+(STYLE==='a')+'">Картинки: студия</button><button type="button" data-imgsw="b" aria-pressed="'+(STYLE==='b')+'">Картинки: зал с гостями</button></div>';}
document.addEventListener('click',e=>{const b=e.target.closest('[data-imgsw]');if(b)setStyle(b.dataset.imgsw);});
window.KIT={icon,cats,rub,guests,img,imgSwitch,setStyle,ORDER,NAME,get style(){return STYLE}};
})();
