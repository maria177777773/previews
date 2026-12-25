/* Блок «Обо мне»: щит из трёхгранных планок. На гранях сейчас, следующее и предыдущее изображение.
   Нажал направление или щит: по планкам идёт волна от точки нажатия. Потянул: волна идёт за рукой. Провёл мышью: планки качаются и встают на место. */
(() => {
const blok = document.getElementById('shchit');
if (!blok) return;
const shit = blok.querySelector('.shc-shit'), knopki = [...blok.querySelectorAll('.shc-kn')], slova = [...blok.querySelectorAll('.shc-slova p')];
const BAZA = blok.dataset.img || 'img/', IMENA = ['maria', 'sajty', 'boty', 'ii', 'paneli', 'avto', 'igry'], N = IMENA.length;
const uzkQ = matchMedia('(max-width:760px)'), tiho = matchMedia('(prefers-reduced-motion:reduce)');
const q = new URLSearchParams(location.search), stoit = q.has('shc-g') ? +q.get('shc-g') : null; // съёмка: ?shc-g=0..1&shc-n=3
const krug = n => ((n % N) + N) % N, ogr = (x, a, b) => Math.max(a, Math.min(b, x));
const plavno = x => x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;

const pole = document.createElement('div');
pole.className = 'shc-planki';
pole.setAttribute('aria-hidden', 'true');
shit.append(pole);

let pl = [], shag = 0, R = 0;            // планки, ширина планки, радиус вписанной окружности
let tek = 0, cel = 0, napr = -1, osn = 0; // что на щите, куда едем, сторона поворота, целые трети оборота
let g = 0, ot = 0, W = 1;                 // ход волны 0..1, планка, от которой она идёт
let anim = null, tyan = null, rano = null, id = 0, pt = 0, vid = false, gotov = false, pokazan = false, ozhid = null;

const url = n => `url("${BAZA}${uzkQ.matches ? 'uzk' : 'shir'}-${IMENA[krug(n)]}.webp?v=3")`;
const gran = s => (((-osn + s) % 3) + 3) % 3; // s: 0 перед, 1 справа, 2 слева
const nakleit = (s, n) => { const u = url(n), f = gran(s); if (pl[0] && pl[0].u[f] === u) return; for (const p of pl) { p.f[f].style.backgroundImage = u; p.u[f] = u; } };
const sosedi = () => { nakleit(0, tek); nakleit(1, tek + 1); nakleit(2, tek - 1); };

const postroit = () => {
  W = shit.clientWidth;
  const H = shit.clientHeight, n = uzkQ.matches ? 10 : ogr(Math.round(W / 60), 14, 24);
  shag = W / n; R = shag / (2 * Math.sqrt(3));
  pole.style.perspective = Math.round(W * 1.5) + 'px';
  pole.textContent = '';
  pl = Array.from({ length: n }, (_, i) => {
    // края планок по целым пикселям, чтобы между ними не было щелей
    const x0 = Math.round(i * shag), x1 = Math.round((i + 1) * shag), w = x1 - x0, r = w / (2 * Math.sqrt(3));
    const d = document.createElement('div'), f = [0, 1, 2].map(k => {
      const e = document.createElement('i');
      e.style.cssText = `background-size:${W}px ${H}px;background-position:${-x0}px 0;transform:rotateY(${k * 120}deg) translateZ(${r}px)`;
      d.append(e); return e;
    });
    d.className = 'shc-pl'; d.style.left = x0 + 'px'; d.style.width = w + 'px';
    pole.append(d);
    return { d, f, r, u: [], a: 0, v: 0, bylo: null, ten: [-1, -1, -1] };
  });
  sosedi(); if (anim || tyan && tyan.s) nastroit(cel, napr); // размер сменился на ходу
  risuy();
};

const hod = i => { const m = Math.max(ot, pl.length - 1 - ot) || 1; return plavno(ogr(g * 2.1 - 1.1 * Math.abs(i - ot) / m, 0, 1)); };
const risuy = () => pl.forEach((p, i) => {
  const u = osn * 120 + napr * 120 * hod(i) + p.a;
  if (u === p.bylo || g && p.bylo !== null && Math.abs(u - p.bylo) < .01) return; // в покое угол ставим точно
  p.bylo = u;
  p.d.style.transform = `translateZ(${-p.r}px) rotateY(${u}deg)`;
  for (let k = 0; k < 3; k++) {
    const c = Math.cos((u + k * 120) * Math.PI / 180), s = Math.sin((u + k * 120) * Math.PI / 180);
    const t = c <= -.3 ? 1 : Math.round(ogr((1 - c) * .85 + s * .16, 0, .9) * 100) / 100;
    if (t !== p.ten[k]) { p.ten[k] = t; p.f[k].style.setProperty('--shc-t', t); }
  }
});

const podpisi = n => {
  slova.forEach((s, i) => s.classList.toggle('shc-vidno', i === n));
  knopki.forEach(k => k.setAttribute('aria-pressed', String(+k.dataset.shcN === n)));
};
// поворот закончен: новая сторона становится передней, на две скрытые клеим соседей
const vstal = () => { osn += napr; tek = cel; delete blok.dataset.shcZastavka; g = 0; anim = null; sosedi(); dalshe(); };
const dalshe = () => { if (ozhid) { const o = ozhid; ozhid = null; poehali(o.n, o.ot, o.st); } };
// что будет на щите, когда всё остановится
const itog = () => ozhid ? ozhid.n : anim && anim.b ? cel : tek;
const nastroit = (n, storona) => { cel = krug(n); napr = storona; nakleit(storona < 0 ? 1 : 2, cel); };
const poehali = (n, otkuda, st = 0) => { // st: сторона поворота, 0 = решить по порядку работ
  n = krug(n);
  if (tyan) return;
  podpisi(n);
  if (!gotov) { tek = n; return; }
  if (anim) { ozhid = n === (anim.b ? cel : tek) ? null : { n, ot: otkuda, st }; return; }
  if (n === tek) return;
  if (tiho.matches || !vid) { tek = n; sosedi(); risuy(); return; }
  ot = ogr(otkuda, 0, pl.length - 1);
  nastroit(n, st || (n > tek ? -1 : 1));
  anim = { a: 0, b: 1, t: 0, ms: 1500 }; zapusk();
};

const kadr = now => {
  id = 0;
  if (!vid || document.hidden || stoit !== null) { pt = 0; return; }
  const d = Math.min(40, now - (pt || now - 16)); pt = now;
  let zhiv = false;
  if (anim) {
    anim.t += d;
    const k = ogr(anim.t / anim.ms, 0, 1);
    g = anim.a + (anim.b - anim.a) * k; zhiv = true;
    if (k === 1) { if (anim.b === 1) vstal(); else { anim = null; g = 0; podpisi(tek); dalshe(); } }
  }
  for (const p of pl) if (p.a || p.v) {
    p.v += (-p.a * 90 - p.v * 7) * d / 1000; p.a += p.v * d / 1000;
    if (Math.abs(p.a) < .05 && Math.abs(p.v) < .6) p.a = p.v = 0; else zhiv = true;
  }
  risuy();
  if (zhiv || tyan || anim) id = requestAnimationFrame(kadr); else pt = 0;
};
const zapusk = () => { if (!id) id = requestAnimationFrame(kadr); };

const nomer = x => ogr(Math.floor((x - shit.getBoundingClientRect().left) / shag), 0, pl.length - 1);
let px = null;
shit.addEventListener('pointerdown', e => {
  if (!gotov || e.button || !e.isPrimary) return;
  shit.setPointerCapture(e.pointerId);
  const t = { x: e.clientX, id: e.pointerId, n: nomer(e.clientX), s: 0 };
  if (anim) { rano = t; return; } // щит ещё крутится: жест не теряем, подхватим, когда встанет
  tyan = t; ot = t.n; g = 0;
});
shit.addEventListener('pointermove', e => {
  if (!gotov || tiho.matches) return;
  if (rano && !anim) { tyan = rano; rano = null; tyan.x = e.clientX; ot = tyan.n = nomer(e.clientX); g = 0; }
  if (rano) return;
  if (tyan) {
    const dx = e.clientX - tyan.x;
    if (!tyan.s && Math.abs(dx) < 6) return;
    shit.classList.add('shc-tyanut');
    const s = dx < 0 ? -1 : 1;
    if (s !== tyan.s) { tyan.s = s; nastroit(tek - s, s); }
    g = ogr(Math.abs(dx) / (W * .62), 0, 1);
    zapusk(); return;
  }
  // мышь проходит по щиту и раскачивает планки, как занавеску
  if (e.pointerType !== 'mouse') return;
  const x = e.clientX, v = px === null ? 0 : ogr(x - px, -60, 60); px = x;
  if (!v) return;
  const c = (x - shit.getBoundingClientRect().left) / shag - .5;
  pl.forEach((p, i) => { const b = Math.exp(-Math.pow((i - c) / 1.5, 2)); if (b > .03) p.v = ogr(p.v + v * b * 7, -330, 330); });
  zapusk();
});
shit.addEventListener('pointerleave', () => px = null);
const otpustil = e => {
  if (rano) { // весь жест прошёл, пока щит крутился: листаем следом
    const t = rano, dx = e.clientX - t.x; rano = null;
    if (e.type !== 'pointercancel' && Math.abs(dx) > W * .15) poehali(itog() - Math.sign(dx), t.n, Math.sign(dx));
    return;
  }
  if (!tyan) return;
  const t = tyan, dx = e.clientX - t.x; tyan = null; shit.classList.remove('shc-tyanut');
  if (e.type === 'pointercancel' && !t.s) return;
  if (!t.s) { const s = Math.abs(dx) > 30 ? Math.sign(dx) : -1; poehali(tek - s, t.n, s); return; } // без анимации протягивание тоже листает
  const da = g > .24;
  anim = { a: g, b: da ? 1 : 0, t: 0, ms: 200 + 900 * (da ? 1 - g : g) };
  if (da) podpisi(cel);
  zapusk();
};
shit.addEventListener('pointerup', otpustil);
shit.addEventListener('pointercancel', otpustil);
// повторное нажатие на выбранное направление возвращает фото
knopki.forEach(k => k.addEventListener('click', () => {
  const n = +k.dataset.shcN, b = k.getBoundingClientRect();
  poehali(n === itog() ? 0 : n, shag ? nomer(b.left + b.width / 2) : 0);
}));

const zagruzit = async () => {
  const vse = IMENA.map((_, n) => { const i = new Image(); i.src = url(n).slice(5, -2); return i.decode().catch(() => {}); });
  await Promise.all([vse[0], vse[N - 1], vse[1]]);
};
let nachato = false;
const nachat = async () => {
  if (nachato) return; nachato = true;
  await zagruzit();
  // щит приезжает с работой на планках и один раз переворачивается на фото
  if (stoit !== null) { cel = tek = krug(+(q.get('shc-n') || 0)); podpisi(tek); }
  else if (!tiho.matches && tek === 0) { tek = N - 1; blok.dataset.shcZastavka = ''; } // пока щит не повернулся на фото, кнопки «Обо мне» нет
  gotov = true; postroit(); shit.classList.add('shc-gotov');
  if (stoit !== null) { ot = Math.round(pl.length * .3); nastroit(tek + 1, -1); g = stoit; risuy(); blok.dataset.shcGotov = ''; return; }
  povorotNaFoto();
};
const povorotNaFoto = () => {
  if (pokazan || !gotov || !vid) return;
  pokazan = true;
  if (tek === N - 1 && !anim) setTimeout(() => { if (tek === N - 1 && !anim && !tyan && slova[0].classList.contains('shc-vidno')) { ot = 0; nastroit(0, -1); anim = { a: 0, b: 1, t: 0, ms: 2100 }; zapusk(); } }, 450);
};
new IntersectionObserver((e, o) => { if (e[e.length - 1].isIntersecting) { o.disconnect(); nachat(); } }, { rootMargin: '700px' }).observe(shit);
new IntersectionObserver(e => { vid = e[e.length - 1].intersectionRatio >= .35; if (vid) { povorotNaFoto(); zapusk(); } }, { threshold: [0, .35, .6] }).observe(shit);
document.addEventListener('visibilitychange', () => { if (!document.hidden && gotov) zapusk(); });
let rid = 0;
addEventListener('resize', () => { cancelAnimationFrame(rid); rid = requestAnimationFrame(() => { if (gotov && shit.clientWidth !== W) postroit(); }); });
})();
