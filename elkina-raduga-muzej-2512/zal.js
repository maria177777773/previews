/* Зал музея: комната, камера и состояния. Картины берёт из kartiny.js, живое полотно из dvizhok-*.js.
   Состояния: vhod → zal → igra | istoriya | rasskaz → zal */
(() => {
'use strict';
const $ = i => document.getElementById(i);
const scena = $('scena'), kamera = $('kamera'), kartina = $('kartina'), polotno = $('polotno'), rama = $('rama'), otr = $('otr');
const tiho = matchMedia('(prefers-reduced-motion:reduce)'), mysh = matchMedia('(hover:hover) and (pointer:fine)');
const uzko = matchMedia('(max-width:1100px)'), stoya = matchMedia('(max-aspect-ratio:11/10)');
const K = window.KARTINY, zapros = new URLSearchParams(location.search);
// короткие слова не остаются в конце строки
const nb = t => t.replace(/(^|[\s«(])([а-яёА-ЯЁ]{1,2}) (?=\S)/g, '$1$2\u00a0').replace(/([А-Я]\.) (?=[А-Я])/g, '$1\u00a0');
let nz = 0, k = K[0], dv = null, sost = 'vhod', skan, holst, video, vblizi;
const zazhat = (x, a, b) => a > b ? (a + b) / 2 : Math.min(b, Math.max(a, x));
const plavno = x => x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;

/* ---------- комната ---------- */
let W, H, P, P0 = {}; // P0: прямоугольник полотна на стене в точках экрана при s = 1
const v = (n, x) => scena.style.setProperty(n, typeof x === 'number' ? Math.round(x * 100) / 100 + 'px' : x);
const naRame = () => k.rama[uzko.matches ? 'malaya' : 'bolshaya'];
function komnata() {
  W = scena.clientWidth; H = scena.clientHeight; P = 1.1 * Math.max(W, H);
  const s = stoya.matches, r = naRame(), kr = r.w / r.h;
  const polY = H * (s ? .935 : .885), hw = Math.max(W * .98, H * .86);
  v('--W', W); v('--H', H); v('--P', P); v('--polY', polY); v('--hw', hw); v('--verh', -.34 * H);
  v('--dlina', P * 2.4); v('--panel', s ? Math.max(H * .5, Math.min(505, H * .62)) : zazhat(W * .35, 380, 620));
  const rw = s ? Math.min(W - 12, H * .46 * kr) : Math.min(H * .74 * kr, W * .575);
  v('--ramaW', rw); v('--ramaK', String(kr)); v('--knopka', s ? zazhat(rw * .24, 84, 128) : zazhat(rw * .155, 76, 150));
  v('--imya', s ? Math.min(W * .245, H * .115) : zazhat(W * .078, 60, 150));
  Object.assign(polotno.style, { top: r.sverhu * 100 + '%', bottom: r.sverhu * 100 + '%', left: r.sboku * 100 + '%', right: r.sboku * 100 + '%' });
  const f = k.papka + r.fail; if (!rama.src.endsWith(f)) rama.src = f;
  let x = 0, y = 0; for (let e = kartina; e && e !== kamera; e = e.offsetParent) { x += e.offsetLeft; y += e.offsetTop; }
  const kw = kartina.offsetWidth, kh = kartina.offsetHeight;
  v('--kx', x + kw / 2); v('--ky', y + kh / 2);
  P0 = { x: x + kw * r.sboku, y: y + kh * r.sverhu, w: kw * (1 - 2 * r.sboku), h: kh * (1 - 2 * r.sverhu) };
  Object.assign(otr.style, { left: x + hw - W / 2 + 'px', top: polY - (y + kh) + 'px', width: kw + 'px', height: kh + 'px' });
  // шов панелей встаёт между картиной и текстом и текст не режет
  const shov = s ? W + 40 : Math.max(H * .62, W - (x + kw) - 20), uShva = s ? -20 : x + kw + (parseFloat(getComputedStyle(kartina.parentElement).columnGap) || 0) / 2;
  v('--shov', Math.round(shov)); v('--faza', Math.round((uShva - W / 2 + hw) % shov - shov));
  if (dv) dv.razmer(Math.max(1, cel.s));
}

/* ---------- камера: точка стены (x, y) в центре свободной части экрана, s = во сколько раз крупнее ---------- */
let tek = { x: 0, y: 0, s: .5 }, cel = { x: 0, y: 0, s: 1 }, ot = null, nach = 0, dlit = 0, prihod = null;
let mx = 0, my = 0, px = 0, py = 0, raf = 0, bylo = 0, pan = 0, panRuka = 0;
const domoj = () => ({ x: W / 2, y: H / 2, s: 1 });
function kuda([x, y, sh, sRamoj], sv) { // sv: свободная часть экрана {x, y, w, h}
  let s = sv.w / (P0.w * sh);
  if (sh <= 1) s = Math.max(s, sv.w / P0.w, sv.h / P0.h); else s = Math.min(s, sv.h / (P0.h * 1.3));
  let fx = P0.x + P0.w * x, fy = P0.y + P0.h * y;
  if (sh <= 1 && !sRamoj) { const a = sv.w / s / 2, b = sv.h / s / 2; fx = zazhat(fx, P0.x + a, P0.x + P0.w - a); fy = zazhat(fy, P0.y + b, P0.y + P0.h - b); }
  return { x: fx + (W / 2 - (sv.x + sv.w / 2)) / s, y: fy + (H / 2 - (sv.y + sv.h / 2)) / s, s };
}
const ves = () => ({ x: 0, y: 0, w: W, h: H });
function svobodno() { const p = parseFloat(scena.style.getPropertyValue('--panel')); return stoya.matches ? { x: 0, y: 0, w: W, h: H - p } : { x: 0, y: 0, w: W - p, h: H }; }
function ehat(t, ms, posle) {
  cel = t; ot = { ...tek }; nach = performance.now(); dlit = tiho.matches ? 0 : ms; prihod = posle || null;
  if (!dlit) { tek = { ...t }; ot = null; postavit(); const f = prihod; prihod = null; if (f) f(); } else krutit();
}
function postavit() {
  const s = tek.s, sila = tiho.matches ? 0 : sost === 'zal' ? 1 : sost === 'igra' ? .25 : 0;
  px += (mx * sila - px) * .07; py += (my * sila - py) * .07;
  kamera.style.transformOrigin = '50% 50% 0';
  kamera.style.transform = `translate3d(${(px * -10).toFixed(2)}px,${(py * -6).toFixed(2)}px,${(P * (1 - 1 / s)).toFixed(2)}px) rotateY(${(px * 2.2).toFixed(3)}deg) rotateX(${(py * -1.3).toFixed(3)}deg) translate3d(${(W / 2 - tek.x).toFixed(2)}px,${(H / 2 - tek.y).toFixed(2)}px,0)`;
  return Math.abs(mx * sila - px) + Math.abs(my * sila - py) > .002;
}
function shag(n) {
  raf = 0; const dt = Math.min(.05, (n - bylo) / 1000 || 0); bylo = n; let idet = false;
  if (ot) {
    const q = Math.min(1, (n - nach) / dlit), e = plavno(q), s = Math.exp(Math.log(ot.s) + (Math.log(cel.s) - Math.log(ot.s)) * e);
    // точка едет вместе с масштабом, поэтому цель не уплывает из кадра
    const d = 1 / cel.s - 1 / ot.s, u = Math.abs(d) < .02 ? e : (1 / s - 1 / ot.s) / d;
    tek = { x: ot.x + (cel.x - ot.x) * u, y: ot.y + (cel.y - ot.y) * u, s };
    if (q >= 1) { ot = null; tek = { ...cel }; const f = prihod; prihod = null; if (f) f(); } else idet = true;
  } else if (sost === 'igra' && shireEkrana() && !tiho.matches && !panRuka) { pan += dt; tek.x = putX(pan); idet = true; }
  if (postavit() || idet || ot) krutit();
}
function krutit() { if (!raf && !document.hidden) { if (performance.now() - bylo > 200) bylo = performance.now(); raf = requestAnimationFrame(shag); } }
const shireEkrana = () => k.put && P0.w * cel.s > W * 1.25;
function putX(t) { // медленно от первой точки ко второй и назад, 26 с на круг
  const u = (1 - Math.cos(t / 26 * 2 * Math.PI)) / 2, a = W / cel.s / 2, x = P0.x + P0.w * (k.put[0][0] + (k.put[1][0] - k.put[0][0]) * u);
  return zazhat(x, P0.x + a, P0.x + P0.w - a);
}
addEventListener('pointermove', e => { if (e.pointerType === 'touch' || tiho.matches) return; mx = e.clientX / W * 2 - 1; my = e.clientY / H * 2 - 1; krutit(); }, { passive: true });

/* ---------- состояния ---------- */
function stat(s) {
  sost = scena.dataset.sost = s;
  $('pult').inert = s !== 'igra'; $('istoriya').inert = s !== 'istoriya'; document.querySelector('.razveska').inert = s !== 'zal'; $('zaly').inert = s !== 'zal';
}
let vozvrat = false; // фокус вернул код, а не человек: картина остаётся в покое
function fokus(e, n = 0) { // скрытое становится видимым не в тот же миг, поэтому пробуем до секунды
  if (e) setTimeout(() => { if (e.closest('[inert]')) return; vozvrat = true; e.focus({ preventScroll: true }); vozvrat = false; if (document.activeElement !== e && n < 16) fokus(e, n + 1); }, 60);
}
const klava = () => document.activeElement && document.activeElement !== document.body && document.activeElement.matches(':focus-visible');
function domojEhat(kudaFokus) {
  stat('zal'); if (dv) dv.stop(); vblizi && vblizi.classList.remove('vidno'); scena.classList.remove('pult-viden');
  ehat(domoj(), 1700, () => { if (dv && sost === 'zal') dv.razmer(1); });
  fokus(kudaFokus);
}

/* запуск */
const mozhno = () => sost === 'zal' || (sost === 'vhod' && !!ot); // пока камера подходит, кнопки уже работают
let pultT = 0;
function pokazatPult(ms) { scena.classList.add('pult-viden'); clearTimeout(pultT); pultT = setTimeout(() => { if (sost === 'igra' && !$('pult').matches(':focus-within:has(:focus-visible)')) scena.classList.remove('pult-viden'); }, ms || 2000); }
function igrat() {
  if (!mozhno() || !k.zhivaya) return; const kl = klava();
  stat('igra'); pan = 0; panRuka = 0;
  const kryt = stoya.matches, t = kryt ? kuda([k.put[0][0], .5, 1], ves()) : (s => ({ x: P0.x + P0.w / 2, y: P0.y + P0.h / 2, s }))(Math.min(W / P0.w, H / P0.h) * .985);
  if (dv) { dv.razmer(t.s); dv.igrat(); }
  ehat(t, 2400); pokazatPult(3200); if (kl) fokus($('pauza'));
}
function pauza() { if (sost === 'igra') domojEhat($('igrat')); }
$('igrat').addEventListener('click', e => { e.stopPropagation(); igrat(); });
polotno.addEventListener('click', () => { if (mozhno()) igrat(); });
$('pauza').addEventListener('click', e => { e.stopPropagation(); pauza(); });
$('zvuk').addEventListener('click', e => { e.stopPropagation(); const da = $('zvuk').getAttribute('aria-pressed') !== 'true'; $('zvuk').setAttribute('aria-pressed', String(da)); if (dv) dv.zvuk(da); pokazatPult(); });
let vzyal = null, tyanul = false;
scena.addEventListener('pointerdown', e => { tyanul = false; if (sost === 'igra' && !e.target.closest('button')) vzyal = { x: e.clientX, t: tek.x, v: performance.now() }; });
scena.addEventListener('pointermove', e => {
  if (sost !== 'igra') return; if (e.pointerType !== 'touch') pokazatPult();
  if (vzyal && !ot && shireEkrana()) { const d = e.clientX - vzyal.x; if (Math.abs(d) > 8) { tyanul = true; panRuka = 1; } if (tyanul) { const a = W / cel.s / 2; tek.x = zazhat(vzyal.t - d / cel.s, P0.x + a, P0.x + P0.w - a); postavit(); } }
});
addEventListener('pointerup', () => { vzyal = null; }); addEventListener('pointercancel', () => { vzyal = null; });
scena.addEventListener('click', e => { if (sost === 'igra' && !tyanul && performance.now() - nach > 350 && !e.target.closest('button')) pauza(); });
kartina.addEventListener('pointerenter', e => { if (e.pointerType !== 'touch' && sost === 'zal' && dv && !tiho.matches) dv.shevel(); });
kartina.addEventListener('pointerleave', () => { if (sost === 'zal' && dv) dv.stop(); });
$('igrat').addEventListener('focus', () => { if (!vozvrat && sost === 'zal' && dv && !tiho.matches && $('igrat').matches(':focus-visible')) dv.shevel(); });
$('igrat').addEventListener('blur', () => { if (sost === 'zal' && dv) dv.stop(); });

/* история */
let shagI = 0;
function krupno() { // большой снимок полотна грузится, только когда к нему подходят
  if (vblizi || !k.polotno.vblizi) { if (vblizi) vblizi.classList.add('vidno'); return; }
  const i = vblizi = new Image(); i.className = 'vblizi'; i.alt = ''; i.src = k.papka + k.polotno.vblizi;
  i.decode().then(() => { skan.after(i); requestAnimationFrame(() => requestAnimationFrame(() => { if (sost === 'istoriya') i.classList.add('vidno'); })); }).catch(() => { if (vblizi === i) vblizi = null; });
}
function istoriya(n) {
  const pervyj = sost !== 'istoriya'; shagI = n; const o = k.istoriya[n], posl = n === k.istoriya.length - 1;
  if (pervyj) { stat('istoriya'); if (dv) dv.stop(); krupno(); }
  $('istTelo').innerHTML = `<div class="ist-kadr"><h2>${o.imya}</h2>${o.tekst.map(t => `<p>${nb(t)}</p>`).join('')}${o.citata ? `<blockquote>«${nb(o.citata[0])}»<cite>${o.citata[1]}</cite></blockquote>` : ''}${posl ? `<details><summary>Источники</summary>${nb(k.istochniki)}</details>` : ''}</div>`;
  $('istTelo').scrollTop = 0; $('nazad').disabled = !n; $('dalshe').disabled = posl;
  $('hod').innerHTML = k.istoriya.map((_, i) => `<i class="${i <= n ? 'est' : ''}"></i>`).join('');
  ehat(kuda(o.mesto, svobodno()), pervyj ? 2000 : 1900); if (pervyj) fokus($('istTelo'));
}
const dalee = d => { const n = shagI + d; if (sost === 'istoriya' && n >= 0 && n < k.istoriya.length) istoriya(n); };
$('nazad').addEventListener('click', () => dalee(-1)); $('dalshe').addEventListener('click', () => dalee(1));
$('zakryt').addEventListener('click', () => domojEhat($('kIstorii')));
let kasX = null; $('istoriya').addEventListener('touchstart', e => { kasX = [e.touches[0].clientX, e.touches[0].clientY]; }, { passive: true });
$('istoriya').addEventListener('touchend', e => { if (!kasX) return; const t = e.changedTouches[0], x = t.clientX - kasX[0], y = t.clientY - kasX[1]; kasX = null; if (Math.abs(x) > 60 && Math.abs(x) > 2 * Math.abs(y)) dalee(x < 0 ? 1 : -1); });

/* рассказ: фразы идут по длине текста, с голосом растягиваются на длину записи */
let golos = null, rasT = 0;
function rasskaz(nv) {
  const r = k.rasskaz, w = r && r.varianty[nv || r.variant]; if (!w || sost === 'rasskaz') return;
  stat('rasskaz'); $('pometka').textContent = w.pometka; if (dv) { dv.razmer(2); dv.igrat(.35); }
  const ves_ = w.stroki.map(x => Math.max(30, x[0].length)), vsego = ves_.reduce((a, b) => a + b, 0); let sek = vsego / 13.5;
  const idti = i => {
    if (sost !== 'rasskaz') return; if (i >= w.stroki.length) return konecRasskaza();
    const [t, m] = w.stroki[i], sv = ves(); $('fraza').textContent = t;
    if (stoya.matches) sv.h = H * .74;
    if (m) ehat(kuda(m, sv), 2600); rasT = setTimeout(idti, sek * ves_[i] / vsego * 1000, i + 1);
  };
  if (r.golos && !nv) { golos = new Audio(r.golos); golos.addEventListener('loadedmetadata', () => { sek = golos.duration; idti(0); }, { once: true }); golos.play().catch(konecRasskaza); } else idti(0);
}
function konecRasskaza() { clearTimeout(rasT); if (golos) { golos.pause(); golos = null; } if (sost === 'rasskaz') domojEhat($('kRasskazu')); }
scena.addEventListener('click', () => { if (sost === 'rasskaz' && performance.now() - nach > 350) konecRasskaza(); });

addEventListener('keydown', e => {
  if (e.key === 'Escape') { if (sost === 'igra') pauza(); else if (sost === 'istoriya') domojEhat($('kIstorii')); else konecRasskaza(); }
  else if (sost === 'istoriya' && (e.key === 'ArrowRight' || e.key === 'ArrowLeft')) { e.preventDefault(); dalee(e.key === 'ArrowRight' ? 1 : -1); }
  else if (sost === 'igra' && e.key === 'Tab') pokazatPult(4000);
});

/* ---------- развеска одной картины ---------- */
function povesit() {
  if (dv) { dv.ubrat(); dv = null; } vblizi = null;
  const p = k.polotno, src = k.papka + (uzko.matches ? p.maloe : p.bolshoe);
  polotno.innerHTML = ''; skan = new Image(p.w, p.h); skan.alt = k.alt; skan.src = src; skan.fetchPriority = 'high'; polotno.append(skan);
  otr.innerHTML = `<img src="${k.papka + p.maloe}" alt="" style="inset:auto;left:${naRame().sboku * 100}%;top:${naRame().sverhu * 100}%;width:${100 - naRame().sboku * 200}%;height:${100 - naRame().sverhu * 200}%"><img src="${k.papka + naRame().fail}" alt="">`;
  $('igrat').hidden = !k.zhivaya; polotno.style.cursor = k.zhivaya ? '' : 'default';
  if (k.zhivaya && k.zhivaya.dvizhok) { holst = document.createElement('canvas'); holst.setAttribute('aria-hidden', 'true'); polotno.append(holst); dv = window.DVIZHKI[k.zhivaya.dvizhok]({ pol: polotno, holst, puti: k.papka, zvuk: k.zhivaya.zvuk, tiho, uzko }); }
  else if (k.zhivaya) { video = document.createElement('video'); Object.assign(video, { src: k.papka + k.zhivaya.video, loop: true, playsInline: true, preload: 'none' }); video.style.transition = 'opacity .6s'; polotno.append(video); const x = video;
    dv = { podgotovit() {}, shevel() {}, razmer() {}, igrat() { x.play().then(() => { x.style.opacity = 1; }, () => {}); }, stop() { x.pause(); x.style.opacity = 0; }, zvuk(da) { x.muted = !da; }, ubrat() { x.pause(); } }; }
  $('tablichka').innerHTML = `<h1>${k.nazvanie}</h1><p class="avtor">${k.avtor}</p>${k.tablichka.map(t => `<p>${t}</p>`).join('')}<div class="knopki">${k.istoriya ? '<button type="button" class="belaya" id="kIstorii">История картины</button>' : ''}<button type="button" class="belaya" id="kRasskazu" hidden>Рассказ художника</button></div>`;
  if ($('kIstorii')) $('kIstorii').addEventListener('click', () => { if (mozhno()) istoriya(0); });
  $('kRasskazu').hidden = !(k.rasskaz && k.rasskaz.golos); $('kRasskazu').addEventListener('click', () => rasskaz());
  document.title = `«${k.nazvanie}», ${k.avtor}, зал музея`;
  komnata();
}
function vojti() {
  stat('vhod'); povesit(); tek = { x: W / 2, y: H * .46, s: stoya.matches ? .56 : .5 }; cel = domoj(); mx = my = px = py = 0; postavit();
  const gotovo = Promise.race([Promise.all([skan.decode(), rama.decode ? rama.decode() : 0, document.fonts.ready]).catch(() => {}), new Promise(d => setTimeout(d, 4000))]);
  gotovo.then(() => {
    scena.classList.remove('temno', 'bez-sveta');
    const posle = () => { stat('zal'); if (dv) (window.requestIdleCallback || setTimeout)(() => dv && dv.podgotovit()); const n = zapros.get('rasskaz'); if (n && k.rasskaz && k.rasskaz.varianty[n]) rasskaz(n); };
    if (tiho.matches) ehat(domoj(), 0, posle); else setTimeout(() => { ehat(domoj(), 3600, posle); document.querySelector('.razveska').inert = false; }, 250);
  });
}
function zal(d) { if (sost !== 'zal') return; stat('vhod'); scena.classList.add('temno', 'bez-sveta'); setTimeout(() => { nz = (nz + d + K.length) % K.length; k = K[nz]; vojti(); }, tiho.matches ? 0 : 480); }
$('zaly').hidden = K.length < 2; $('zalNazad').addEventListener('click', () => zal(-1)); $('zalDalshe').addEventListener('click', () => zal(1));

let rzT = 0;
addEventListener('resize', () => { komnata(); // после поворота экрана камера сразу встаёт на своё место
  const t = sost === 'istoriya' ? kuda(k.istoriya[shagI].mesto, svobodno()) : sost === 'igra' ? (stoya.matches ? kuda([k.put[0][0], .5, 1], ves()) : { x: P0.x + P0.w / 2, y: P0.y + P0.h / 2, s: Math.min(W / P0.w, H / P0.h) * .985 }) : domoj();
  if (sost === 'vhod' && ot) { cel = t; return; }
  if (sost !== 'rasskaz') { ot = null; cel = t; tek = { ...t }; const f = prihod; prihod = null; if (f) f(); postavit(); krutit(); }
  clearTimeout(rzT); rzT = setTimeout(() => { if (dv) dv.razmer(Math.max(1, cel.s)); }, 200);
});
document.addEventListener('visibilitychange', () => { if (!document.hidden) krutit(); });

scena.classList.add('temno', 'bez-sveta'); vojti();
window.__zal = { get sost() { return sost; }, get edet() { return !!ot; }, get kamera() { return { ...tek }; }, get P0() { return P0; }, get dv() { return dv && dv.proba; }, kadr(t) { ot = null; tek = { ...t }; postavit(); }, rasskaz, konecRasskaza };
})();
