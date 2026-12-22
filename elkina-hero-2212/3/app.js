/* Аквариум. Приём взят из Aquarium Prompt (MIT), см. LICENSE. Чистый canvas 2D, WebGL не нужен. */
(() => {
'use strict';
const $ = s => document.querySelector(s);
const tiho = matchMedia('(prefers-reduced-motion:reduce)');
const {sin, cos, abs, min, max, hypot, atan2, random, round, floor, PI} = Math;
const clamp = (v, a, b) => v < a ? a : v > b ? b : v;
const rgb = (r, g, b, a = 255) => ((a << 24) | (clamp(b, 0, 255) << 16) | (clamp(g, 0, 255) << 8) | clamp(r, 0, 255)) >>> 0;
const c3 = a => rgb(a[0], a[1], a[2]);

/* Четыре вида рыб = четыре направления */
const VIDY = [
  {body: [255,128,34], belly: [255,170,80], fin: [214,82,16], stripe: [255,255,255], len: 14, tall: .52, n: 6, speed: 1},
  {body: [36,92,220], belly: [70,140,240], fin: [255,214,40], len: 14, tall: .55, n: 6, speed: 1.05},
  {body: [255,214,32], belly: [255,236,110], fin: [240,170,0], len: 11, tall: .64, n: 6, speed: 1.1},
  {body: [150,190,218], belly: [226,242,250], fin: [96,138,172], len: 8, tall: .4, n: 11, speed: 1.35},
].map(v => ({...v, cb: c3(v.body), cl: c3(v.belly), cf: c3(v.fin), cs: v.stripe && c3(v.stripe)}));
const GLAZ = rgb(18, 22, 30);
const BAYER = [0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5].map(v => (v + .5) / 16);

function risuyRybu(put, v, cx, cy, size, phase, dir, tilt) {
  const g = v.len * size, m = g * v.tall, w = sin(phase) * .35, R = floor(g) + 2, c = cos(tilt), s = sin(tilt);
  for (let dy = -R; dy <= R; dy++) for (let dx = -R; dx <= R; dx++) {
    const ex = dx * dir, L = ex * c + dy * s, Q = -ex * s + dy * c;
    const a = L / (g * .5), b = Q / (m * .5);
    let col = 0;
    if (a * a + b * b <= 1) {
      col = Q > m * .12 ? v.cl : Q < -m * .22 && !v.cs ? v.cf : v.cb;
      if (v.cs && (abs(L - g * .12) < .9 || abs(L + g * .18) < .8)) col = v.cs;
      if (abs(L - g * .3) < .75 && abs(Q + m * .08) < .75) col = GLAZ;
    } else {
      const ht = -L - g * .42, T = Q - w * ht;
      if (ht > 0 && ht < g * .32 && abs(T) < ht * .95 + .4) col = v.cf;
      else if (Q < 0 && Q > -m * .72 && L > -g * .25 && L < g * .12 && Q < -m * .36) col = v.cf;
    }
    if (col) put(round(cx + dx), round(cy + dy), col);
  }
}

/* Рыбки-знаки у направлений */
(() => {
  const st = document.createElement('style'); let css = '';
  VIDY.forEach((v, i) => {
    const c = document.createElement('canvas'); c.width = 80; c.height = 12;
    const x = c.getContext('2d'); if (!x) return;
    for (let k = 0; k < 4; k++) risuyRybu((px, py, col) => {
      if (px < k * 20 || px >= k * 20 + 20) return;
      x.fillStyle = `rgb(${col & 255},${col >> 8 & 255},${col >> 16 & 255})`; x.fillRect(px, py, 1, 1);
    }, v, k * 20 + 11, 6, i === 3 ? 1.5 : i === 2 ? 1.2 : 1, k * PI / 2, 1, 0);
    css += `.r${i}{display:block;background-image:url(${c.toDataURL()})}`;
  });
  css += '@media (prefers-reduced-motion:no-preference){.ryba{animation:hvost .9s steps(4) infinite}}@keyframes hvost{to{background-position-x:133.333%}}';
  st.textContent = css; document.head.append(st);
})();

/* Работы для поля */
const RABOTY = [
  [0, 'prokat', 'Сайт проката оборудования', 'сайт каталог прокат аренда магазин смета заявка лендинг'],
  [0, 'byuro-knigi', 'Сайт бюро авторских книг', 'сайт лендинг книга услуга страница обложка', 'https://maria177777773.github.io/previews/byuro-knigi-v8-2026-12-19/'],
  [0, 'event-rating', 'Рейтинг ивент-агентств', 'сайт рейтинг сравнение агентство мероприятие'],
  [1, 'dogovor-bot', 'Бот договоров и счетов', 'бот телеграм договор счет документ'],
  [1, 'kp-bot', 'Бот для КП и смет', 'бот телеграм предложение прайс pdf продажи смета'],
  [1, 'cheloveki', 'Подбор персонала на смену', 'бот телеграм персонал подбор смена калькулятор мероприятие'],
  [2, 'hr-panel', 'Панель рекрутера с ИИ', 'ии ai нейросеть автоматизация панель рекрутер найм подбор отклик резюме персонал hr crm', 'https://maria177777773.github.io/previews/elkina-hr-demo-2212/'],
  [2, 'voronka-podbora', 'Калькулятор воронки найма', 'автоматизация таблица excel отчет калькулятор воронка найм подбор'],
  [2, 'stend-qr-2', 'Примерка логотипа на мебели', 'автоматизация стенд qr логотип примерка бренд выставка приложение'],
  [3, 'golodnye-tigry-3', 'Игровой дневник питания', 'игра инструмент питание еда калории дневник ии трекер', 'https://hr-bot.online/_s/golodnye-tigry/'],
  [3, 'kognitivnyy-profil-2', 'Тест мышления', 'тест инструмент игра мышление опрос квиз', 'https://maria177777773.github.io/kognitivnyy-profil/'],
  [3, 'totalizator', 'Игра «Угадай баннер»', 'игра реклама баннер команда геймификация'],
  [3, 'tigry-komandnaya-igra', 'Тренажёр продаж', 'игра тренажер продажи обучение команда геймификация'],
];
const osnova = w => w.length > 4 ? w.replace(/(ами|ями|ов|ев|ей|ой|ый|ий|ая|ое|ые|ие|ия|ию|ам|ям|ах|ях|ом|ем|ы|и|а|я|у|ю|е|о|ь)$/, '') : w.length === 4 ? w.replace(/[ыиаяуюе]$/, '') : w;
const LISHNIE = new Set('мне нужен нужна нужно нужны хочу сделать для и на с в по надо как что это или под'.split(' '));
function najti(q) {
  const slova = q.toLowerCase().replace(/ё/g, 'е').split(/[^a-zа-я0-9]+/).filter(w => w && !LISHNIE.has(w)).map(osnova);
  if (!slova.length) return null;
  return RABOTY.map((r, i) => {
    const t = (r[3] + ' ' + r[2]).toLowerCase().replace(/ё/g, 'е').split(/[^a-zа-я0-9]+/);
    return {r, i, o: slova.reduce((s, w) => { const k = t.findIndex(x => w.length < 3 ? x === w : x.startsWith(w)); return s + (k < 0 ? 0 : 10 + (k === 0 ? 3 : 0)); }, 0)};
  }).filter(x => x.o).sort((a, b) => b.o - a.o || a.i - b.i).slice(0, 3).map(x => x.r);
}

const hero = $('#hero'), pole = $('#pole'), out = $('#nashlos'), pods = $('#podskazki'), forma = $('#poisk');
let vid = -1, glotokDo = 0, pishetDo = 0, proshloe = '';
function pokazhi() {
  const q = pole.value.trim(), r = najti(q);
  if (r === null || (q.length < 2)) { out.hidden = true; pods.hidden = false; vid = -1; proshloe = ''; return; }
  const kl = r.map(x => x[1]).join() || '-';
  vid = r.length ? r[0][0] : -1;
  if (kl !== proshloe) {
    proshloe = kl; out.replaceChildren();
    if (r.length) {
      const ul = document.createElement('ul');
      for (const [, id, nazv, , url] of r) {
        const li = document.createElement('li'), box = document.createElement(url ? 'a' : 'div'), im = new Image(720, 450), s = document.createElement('span');
        if (url) box.href = url;
        im.src = `img/${id}.webp`; im.alt = ''; s.textContent = nazv; box.append(im, s); li.append(box); ul.append(li);
      }
      out.append(ul);
    } else {
      const p = document.createElement('p'), a = document.createElement('a');
      a.href = '#napisat'; a.textContent = 'Расскажите о задаче';
      p.append('Похожей работы здесь нет. ', a, '.'); out.append(p);
    }
  }
  out.hidden = false; pods.hidden = true;
}
pole.addEventListener('input', () => { pokazhi(); pishetDo = performance.now() + 2200; });
forma.addEventListener('submit', e => { e.preventDefault(); if (!pole.value.trim()) { pole.focus(); return; } pokazhi(); glotokDo = performance.now() + 2600; pishetDo = 0; if (matchMedia('(pointer:coarse)').matches) pole.blur(); });
pods.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; pole.value = b.textContent; pokazhi(); pishetDo = performance.now() + 3200; if (!matchMedia('(pointer:coarse)').matches) pole.focus({preventScroll: true}); });
$('#k-poisku').addEventListener('click', e => { e.preventDefault(); $('.hero').scrollIntoView({behavior: tiho.matches ? 'auto' : 'smooth'}); pole.focus({preventScroll: true}); });

/* Бегущая строка */
(() => {
  const l = $('.lenta'), ul = $('#dorozhka');
  const pusk = () => {
    if (tiho.matches || l.classList.contains('edet')) return;
    const w = ul.scrollWidth;
    [...ul.children].forEach(li => { const k = li.cloneNode(true); k.setAttribute('aria-hidden', 'true'); const i = k.querySelector('img'); if (i) i.alt = ''; ul.append(k); });
    l.style.setProperty('--t', round(w / 62) + 's'); l.classList.add('edet');
  };
  pusk();
  l.addEventListener('click', () => l.classList.toggle('stoit'));
  new IntersectionObserver(([e]) => { ul.style.animationPlayState = e.isIntersecting ? '' : 'paused'; }).observe(l);
})();

/* Сцена */
const A = $('#voda'), B = $('#pered'), foto = $('#maria');
const ax = A.getContext('2d', {alpha: false}), bx = B.getContext('2d');
if (!ax || !bx) return;

let P, W, H, gw, gh, ia, ib, fa, fb, voda, nakl, telo, sila, luch, teplo, dno, zony = [], ryby = [], trava = [], puz = [], ryab = [];
const kursor = {x: -999, y: -999, do: 0};
const LUT = 2048, TS = new Float32Array(LUT); for (let i = 0; i < LUT; i++) TS[i] = sin(i / LUT * 2 * PI);
const K = LUT / (2 * PI), bs = v => TS[(v * K) & (LUT - 1)];

/* палитра: 7 глубин на 5 степеней закатного света */
const PAL = []; for (let d = 0; d < 7; d++) { PAL.push([]); for (let t = 0; t < 5; t++) { const w = d / 6, k = t / 4 * .82; const mix = (a, b) => round(a + (b - a) * k); PAL[d].push(rgb(mix(176 - 126 * w, 255), mix(236 - 62 * w, 226), mix(241 - 47 * w, 158))); } }

function zamer() {
  const h = hero.getBoundingClientRect();
  const nw = round(h.width), nh = round(h.height);
  const novyj = nw !== W || nh !== H;
  W = nw; H = nh; P = W < 761 ? 3 : 4;
  if (novyj) {
    gw = Math.ceil(W / P); gh = Math.ceil(H / P);
    for (const c of [A, B]) { c.width = gw; c.height = gh; c.style.width = gw * P + 'px'; c.style.height = gh * P + 'px'; }
    ia = ax.createImageData(gw, gh); ib = bx.createImageData(gw, gh);
    fa = new Uint32Array(ia.data.buffer); fb = new Uint32Array(ib.data.buffer);
    voda = new Uint32Array(gw * gh); nakl = new Uint32Array(gw * gh); telo = new Uint8Array(gw * gh);
    dno = new Float32Array(gw);
  }
  const rel = (r, p) => ({x0: r.left - h.left - p, y0: r.top - h.top - p, x1: r.right - h.left + p, y1: r.bottom - h.top + p});
  const f = foto.getBoundingClientRect(), fx = f.left - h.left, fy = f.top - h.top;
  const im = $('#imya'), z = rel(im.getBoundingClientRect(), P === 3 ? 10 : 18), kn = rel($('.knopki').getBoundingClientRect(), 0);
  if (P === 3) { z.x0 = -80; z.x1 = W + 80; z.y0 = -80; } else { z.x0 = min(z.x0, kn.x0); z.x1 = max(z.x1, kn.x1); z.y1 = kn.y1 + 4; }
  /* на телефоне кнопки лежат на песке, на компьютере под фигурой песчаный холм */
  const niz = P === 3 ? (kn.y0 - 21) / P : gh - 10, volna = P === 3 ? .5 : 1, hx = (fx + f.width * .45) / P, hw = f.width * .5 / P;
  for (let x = 0; x < gw; x++) dno[x] = niz - (sin(x * .045 + 1) * 2.4 + sin(x * .017) * 2.6) * volna - (P === 3 ? 0 : gh * .062 * Math.exp(-(((x - hx) / hw) ** 2)));
  zony = [z, {x0: fx + f.width * .43, x1: fx + f.width * .9, y0: P === 3 ? -80 : fy - f.height * .05, y1: fy + f.height * .3}];
  if (novyj) {
    /* солнце за её волосами, лучи расходятся вниз */
    const sx = (fx + f.width * .92) / P, sy = -gh * .08;
    sila = new Float32Array(gw * gh); luch = new Float32Array(gw * gh); teplo = new Float32Array(gw * gh);
    for (let y = 0; y < gh; y++) for (let x = 0; x < gw; x++) {
      const i = y * gw + x, dx = x - sx, dy = y - sy, d = hypot(dx, dy) / gh;
      sila[i] = clamp(y / gh * 1.02 - .02, 0, 1); luch[i] = atan2(dx, dy) * 15 + 40; teplo[i] = max(0, 1 - d / .82);
    }
    trava = [];
    for (let x = 2; x < gw; x += 5 + random() * 9) {
      const u = x / gw, kr = P === 3 ? .5 : (u < .035 || u > .88 ? 1 : u > .46 && u < .56 ? .8 : .42);
      trava.push({x, h: gh * (.07 + random() * .15) * kr + 4, f: random() * 6, c: random() < .5, per: random() < .34});
    }
  }
  maska(fx, fy, f.width, f.height);
}
function maska(fx, fy, fw, fh) {
  telo.fill(0); nakl.fill(0);
  if (!foto.complete || !foto.naturalWidth) return;
  const c = document.createElement('canvas'); c.width = gw; c.height = gh;
  const x = c.getContext('2d', {willReadFrequently: true}); x.imageSmoothingQuality = 'high';
  x.drawImage(foto, fx / P, fy / P, fw / P, fh / P);
  let d; try { d = x.getImageData(0, 0, gw, gh).data; } catch (e) { return; }
  const y0 = (fy + fh * .655) / P, y1 = (fy + fh * .80) / P, pl = (fy + fh * .3) / P;
  for (let y = 0; y < gh; y++) for (let k = 0; k < gw; k++) {
    const i = y * gw + k, a = d[i * 4 + 3];
    if (a < 120) continue;
    if (y > pl) telo[i] = 1;
    /* пайетки рассыпаются в пиксели */
    if ((y - y0) / (y1 - y0) > BAYER[(y & 3) * 4 + (k & 3)]) {
      const r = d[i * 4], g = d[i * 4 + 1], b = d[i * 4 + 2], m = r > 60 ? 1.28 : 1, j = r > 60 ? ((k * 7 + y * 13) % 5 - 2) * 9 : 0;
      nakl[i] = rgb(round((r * m + j) / 12) * 12, round((g * m + j) / 12) * 12, round((b * m + j) / 12) * 12);
    }
  }
}

function zaselit() {
  ryby = [];
  VIDY.forEach((v, s) => { const n = P === 3 ? Math.ceil(v.n * .55) : round(v.n * clamp(W / 1440, .8, 1.35));
    const cx = W * (.5 + .38 * sin(s * 1.9 + 1)), cy = H * (.5 + .22 * cos(s * 2.7));
    for (let i = 0; i < n; i++) ryby.push({x: cx + (random() - .5) * 240, y: cy + (random() - .5) * 160, vx: random() < .5 ? -1 : 1, vy: 0, s, size: (P === 3 ? .92 : 1.05) + random() * .3, phase: random() * 6, dart: 0, gone: 0, dir: 1});
  });
  for (let k = 0; k < 60; k++) ryby.forEach(vytolkni);
}
function vytolkni(f) {
  const r = VIDY[f.s].len * f.size * P * .62;
  for (const z of zony) {
    const l = f.x - (z.x0 - r), p = z.x1 + r - f.x, v = f.y - (z.y0 - r * .6), n = z.y1 + r * .6 - f.y;
    if (l <= 0 || p <= 0 || v <= 0 || n <= 0) continue;
    const vv = z.y0 < 60 ? 1e9 : v, ll = z.x0 < 60 ? 1e9 : l, pp = z.x1 > W ? 1e9 : p, m = min(ll, pp, vv, n), d = min(m, 9);
    if (m === ll) { f.x -= d; f.vx = min(f.vx, -.4); } else if (m === pp) { f.x += d; f.vx = max(f.vx, .4); }
    else if (m === vv) { f.y -= d; f.vy = min(f.vy, -.2); } else { f.y += d; f.vy = max(f.vy, .3); }
  }
}
const merka = document.createElement('canvas').getContext('2d');
let karetka = {x: 0, y: 0};
function gdeKaretka() {
  const h = hero.getBoundingClientRect(), r = pole.getBoundingClientRect(), s = forma.getBoundingClientRect(), cs = getComputedStyle(pole);
  merka.font = `${cs.fontWeight} ${cs.fontSize} Onest`;
  karetka = {x: r.left - h.left + 16 + min(merka.measureText(pole.value).width, r.width - 30), y: (r.top + r.bottom) / 2 - h.top, v: s.top - h.top, n: s.bottom - h.top, p: s.right - h.left};
}
function shag(t, k) {
  const now = performance.now(), pishet = now < pishetDo, glot = now < glotokDo;
  if ((pishet || glot) && (karetka.p === undefined || !(kadr & 7))) gdeKaretka();
  const strah = now < kursor.do;
  ryby.forEach((f, i) => {
    const v = VIDY[f.s];
    if (f.gone) { if (now > f.gone) { f.gone = 0; const l = random() < .5; f.x = l ? -40 : W + 40; f.y = H * (.55 + random() * .3); f.vx = l ? 2 : -2; f.vy = 0; } else return; }
    let fx = 0, fy = 0, sx = 0, sy = 0, ux = 0, uy = 0, n = 0;
    for (let j = 0; j < ryby.length; j++) {
      if (j === i) continue; const o = ryby[j]; if (o.gone) continue;
      const dx = o.x - f.x, dy = o.y - f.y, d = hypot(dx, dy) || 1, bl = (v.len * f.size + VIDY[o.s].len * o.size) * P * .56;
      if (d < bl) { fx -= dx / d * (bl - d) * .012; fy -= dy / d * (bl - d) * .012; }
      if (o.s === f.s && d < 80) { sx += o.x; sy += o.y; ux += o.vx; uy += o.vy; n++; }
    }
    if (n) { fx += (sx / n - f.x) * 5e-4 + (ux / n - f.vx) * .022; fy += (sy / n - f.y) * 5e-4 + (uy / n - f.vy) * .022; }
    const moj = vid < 0 || vid === f.s;
    if (glot && moj) {
      const dx = karetka.x - f.x, dy = karetka.y - f.y, d = hypot(dx, dy) || 1;
      fx += dx / d * .32; fy += dy / d * .32; f.dart = 1;
      if (d < 46) { f.gone = now + 500 + random() * 1500; puz.push({x: f.x, y: f.y, r: 1.5, s: .8}, {x: f.x + 8, y: f.y + 5, r: 1, s: 1}); }
    } else if (pishet && moj) {
      /* собираются вокруг стеклянного поля, у каретки */
      const q = i * 2.4, rad = 40 + (i % 5) * 15, verh = P === 3;
      const cx = clamp(karetka.x + cos(q) * rad * 2.4, 30, max(W * .46, karetka.p)), cy = verh ? karetka.v - 26 - (i % 4) * 17 : karetka.n + 24 + (i % 4) * 19;
      fx += (cx - f.x) * .0021 - f.vx * .03; fy += (min(cy, dno[0] * P - 24) - f.y) * .0028 - f.vy * .04; f.dart = max(f.dart, .35);
    } else {
      fx += (W * (.5 + .4 * sin(t * .07 + f.s * 1.9)) - f.x) * 3e-5; fy += (H * (.5 + .27 * cos(t * .09 + f.s * 2.7)) - f.y) * 5e-5;
      fx += (f.vx < 0 ? -1 : 1) * .006;
    }
    const kr = 40;
    if (f.x < kr) fx += (kr - f.x) * .006; if (f.x > W - kr) fx -= (f.x - W + kr) * .006;
    if (f.y < kr) fy += (kr - f.y) * .006; const niz = dno[0] * P - 26; if (f.y > niz) fy -= (f.y - niz) * .012;
    if (strah) { const dx = f.x - kursor.x, dy = f.y - kursor.y, d = hypot(dx, dy) || 1; if (d < 130) { const q = (1 - d / 130) * .7; fx += dx / d * q; fy += dy / d * q; f.dart = 1; } }
    for (const r of ryab) { const a = (now - r.t) / 1000; if (a < .6) { const dx = f.x - r.x, dy = f.y - r.y, d = hypot(dx, dy) || 1; if (d < 190) { fx += dx / d * .55; fy += dy / d * .55; f.dart = 1; } } }
    f.vx += fx * k; f.vy = (f.vy + fy * k) * .985; f.dart *= .965 ** k;
    const sp = hypot(f.vx, f.vy) || .01, mx = 1.2 * v.speed * (1 + f.dart * 2.4), mn = .35 * v.speed, q = sp > mx ? mx / sp : sp < mn ? mn / sp : 1;
    f.vx *= q; f.vy *= q; f.x += f.vx * k; f.y += f.vy * k; if (!(glot && moj)) vytolkni(f);
    if (abs(f.vx) > .12) f.dir = f.vx < 0 ? -1 : 1;
    f.phase += (.12 + min(sp, 4) * .1) * k;
  });
  ryab = ryab.filter(r => now - r.t < 1200);
  if (random() < .022 * k && puz.length < 26) { const u = random(); puz.push({x: u < .5 ? random() * W : W * (P === 3 ? .1 + .8 * random() : .5 + .48 * random()), y: H - 40, r: .8 + random() * 2.4, s: .5 + random() * .7}); }
  for (const b of puz) { b.y -= b.s * k * 1.3; b.x += sin(b.y * .04) * .3 * k; }
  puz = puz.filter(b => { for (const z of zony) if (b.x > z.x0 - 10 && b.x < z.x1 + 10 && b.y > z.y0 && b.y < z.y1 + 8) return false; return b.y > 6; });
}
const PES = [rgb(236,214,170), rgb(222,194,144), rgb(246,228,190)], TR = [rgb(34,130,96), rgb(52,160,110), rgb(24,104,82)], BEL = rgb(255,255,255), BELP = rgb(255,255,255,170);
function volny(t) {
  const sy = new Float32Array(gh), sx = new Float32Array(gw);
  for (let y = 0; y < gh; y++) sy[y] = t * .9 + sin(y * .1 + t * .6) * 1.5 + 60;
  for (let x = 0; x < gw; x++) sx[x] = -t * .7 + sin(x * .085 - t * .5) * 1.4 + 6000;
  for (let y = 0; y < gh; y++) for (let x = 0; x < gw; x++) {
    const i = y * gw + x, by = BAYER[(y & 3) * 4 + (x & 3)];
    const g = abs(bs(x * .105 + sy[y]) + bs(y * .125 + sx[x])), blik = g < .1 + .16 * by;
    let l = bs(luch[i] + t * .12) * .6 + bs(luch[i] * .43 - t * .09 + 9) * .4; l = l > 0 ? l * l * (1 - sila[i] * .75) : 0;
    const v = clamp(sila[i] - (blik ? .17 * (1 - sila[i] * .45) : 0) - l * .2, 0, 1), w = clamp(teplo[i] * (.62 + l * 1.1) + l * .16, 0, 1);
    voda[i] = PAL[min(6, floor(v * 6 + by * .98))][min(4, floor(w * 4 + by * .98))];
    if (telo[i]) fbaza[i] = nakl[i];
  }
}
let fbaza;
function risuj(t) {
  fa.set(voda); fb.set(fbaza);
  const put = b => (x, y, c) => { if (x >= 0 && y >= 0 && x < gw && y < gh) b[y * gw + x] = c; }, pa = put(fa), pb = put(fb);
  const kust = (g, p) => { const h = g.h; for (let j = 0; j < h; j++) { const x = round(g.x + sin(t * .9 + g.f + j * .16) * j * .07), y = round(dno[clamp(round(g.x), 0, gw - 1)] + 1 - j), c = TR[p === pb ? 2 : g.c ? 0 : 1]; p(x, y, c); if (j < h * .8) p(x + 1, y, c); if (j % 5 === 2 && j < h - 2) { p(x + (j % 2 ? 2 : -1), y - 1, c); p(x + (j % 2 ? 3 : -2), y - 2, c); } } };
  for (const g of trava) if (!g.per) kust(g, pa);
  for (const f of ryby) if (!f.gone) risuyRybu(pa, VIDY[f.s], f.x / P, f.y / P, f.size, f.phase, f.dir, clamp(atan2(f.vy, abs(f.vx)), -.6, .6));
  for (const b of puz) { const x = round(b.x / P), y = round(b.y / P), r = round(b.r); if (r < 2) { pa(x, y, BEL); pa(x + 1, y, BELP); pa(x, y + 1, BELP); pa(x + 1, y + 1, BELP); continue; } for (let q = -r; q <= r; q++) for (let w = -r; w <= r; w++) { const d = q * q + w * w; if (d <= r * r + 1 && d > (r - 1) * (r - 1) + 1) pa(x + q, y + w, BELP); } pa(x - 1, y - 1, BEL); }
  const now = performance.now();
  for (const r of ryab) { const a = (now - r.t) / 1000; if (a < 0) continue; const R = a * 150 / P, n = floor(R * 5) + 8; for (let q = 0; q < n; q++) { const x = round(r.x / P + cos(q / n * 2 * PI) * R), y = round(r.y / P + sin(q / n * 2 * PI) * R * .8); if (BAYER[(y & 3) * 4 + (x & 3)] > a / 1.2) pa(x, y, BEL); } }
  for (const g of trava) if (g.per) kust(g, pb);
  for (let x = 0; x < gw; x++) for (let y = floor(dno[x]); y < gh; y++) if (y >= 0) { const k = (x * 7 + y * 11 + ((x * y) % 13)) % 17; fb[y * gw + x] = y < gh - 2 && k < 2 ? PES[1] : k === 5 && y < gh - 2 ? PES[2] : PES[0]; }
  for (let i = 0; i < fa.length; i++) if (fa[i] >>> 24 !== 255) fa[i] = BEL;
  ax.putImageData(ia, 0, 0); bx.putImageData(ib, 0, 0);
}

let kadr = 0, pred = 0, volna = 0, vidno = true, id = 0, vremya = 20;
const shagMs = matchMedia('(pointer:coarse)').matches ? 30 : 15;
function cikl(now) {
  id = requestAnimationFrame(cikl);
  const d = now - pred; if (d < shagMs) return;
  pred = now; kadr++; const dt = min(d, 50); vremya += dt / 1000;
  if (now - volna > 66) { volna = now; volny(vremya); }
  shag(vremya, dt / 16.7); risuj(vremya);
}
function pusk() {
  cancelAnimationFrame(id); id = 0;
  if (!tiho.matches && vidno && !document.hidden) { pred = performance.now(); id = requestAnimationFrame(cikl); }
}
function sobrat() {
  const bw = W, bh = H; zamer(); fbaza = fbaza && fbaza.length === fb.length ? fbaza : new Uint32Array(gw * gh); fbaza.fill(0);
  if (!ryby.length || abs((bw || 0) - W) > 60) zaselit(); else if (bh !== H) ryby.forEach(f => { f.y *= H / bh; });
  if (tiho.matches) for (let i = 0; i < 90; i++) shag(vremya, 1);
  volny(vremya); risuj(vremya);
}
sobrat(); pusk();
if (!foto.complete) foto.addEventListener('load', sobrat, {once: true});
document.fonts && document.fonts.ready.then(sobrat);
let rt; new ResizeObserver(() => { clearTimeout(rt); rt = setTimeout(sobrat, 80); }).observe(hero);
new IntersectionObserver(([e]) => { vidno = e.isIntersecting; pusk(); }).observe(hero);
document.addEventListener('visibilitychange', pusk);
tiho.addEventListener('change', () => { sobrat(); pusk(); });
const gde = e => { const h = hero.getBoundingClientRect(); return [e.clientX - h.left, e.clientY - h.top]; };
hero.addEventListener('pointermove', e => { [kursor.x, kursor.y] = gde(e); kursor.do = performance.now() + 700; }, {passive: true});
hero.addEventListener('pointerleave', () => { kursor.do = 0; });
hero.addEventListener('pointerdown', e => { const [x, y] = gde(e); if (!e.target.closest('form,a')) ryab.push({x, y, t: performance.now()}); if (e.pointerType !== 'mouse') { kursor.x = x; kursor.y = y; kursor.do = performance.now() + 500; } }, {passive: true});
window.__akvarium = () => ({ryby, zony, W, H, kadr, P});
})();
