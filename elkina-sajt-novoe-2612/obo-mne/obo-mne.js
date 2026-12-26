/* Блок «Обо мне»: стол со снимками. От 1200 px снимки лежат россыпью: их берут, бросают, стрелками двигают с клавиатуры;
   быстрая мышь шевелит бумагу. Уже 1200 px те же снимки собраны в колоду, листается пальцем вбок, страница крутится вверх-вниз.
   Нажатие открывает снимок крупно. */
(() => {
const blok = document.getElementById('obo-mne');
if (!blok) return;
const okno = blok.querySelector('.om-okno'), krupno = okno.querySelector('.om-krupno');
const shirQ = matchMedia('(min-width:1200px)'), tiho = matchMedia('(prefers-reduced-motion:reduce)');
const ogr = (x, a, b) => Math.max(a, Math.min(b, x));
let z = 10, id = 0, pt = 0;

const stoly = [...blok.querySelectorAll('.om-stol')].map(el => ({ el, pole: el.querySelector('.om-pole'), sn: [], verh: 0 }));
const vse = [];
for (const st of stoly) st.pole.querySelectorAll('.om-sn').forEach(el => {
  const s = { el, st, i: st.sn.length, n: vse.length, list: el.firstElementChild, kn: el.querySelector('.om-kadr'), img: el.querySelector('img'),
    x: 0, y: 0, r: 0, m: 1, vx: 0, vy: 0, vr: 0, cx: 0, cy: 0, cr: 0, beg: false, pod: el.querySelector('figcaption').textContent };
  st.sn.push(s); vse.push(s);
});

const polozhit = s => { s.el.style.setProperty('--px', s.x.toFixed(1) + 'px'); s.el.style.setProperty('--py', s.y.toFixed(1) + 'px'); s.el.style.setProperty('--pr', s.r.toFixed(2) + 'deg'); s.el.style.setProperty('--pm', s.m.toFixed(3)); };
const naverh = s => { if (shirQ.matches) s.el.style.zIndex = ++z; };

/* ---- движение: на столе бросок с трением, в колоде пружина к месту */
let tyan = null;
const predely = s => { // снимок не улетает дальше края стола
  const W = s.st.pole.clientWidth, H = s.st.pole.clientHeight, e = s.el, k = 24;
  return [-e.offsetLeft - k, W - e.offsetLeft - e.offsetWidth + k, -e.offsetTop - k, H - e.offsetTop - e.offsetHeight + k];
};
const kadr = now => {
  id = 0;
  const d = Math.min(32, now - (pt || now - 16)) / 1000; pt = now;
  let zhiv = false;
  for (const s of vse) {
    const moj = tyan && tyan.s === s && tyan.edet;
    if (!s.beg && !moj) continue;
    const kr = moj ? ogr(tyan.vx * .012, -14, 14) : s.cr;
    s.vr += ((kr - s.r) * 130 - s.vr * 11) * d; s.r += s.vr * d;
    s.m += ((moj ? 1.05 : 1) - s.m) * Math.min(1, d * 14);
    if (moj) { tyan.vx *= Math.exp(-d * 9); tyan.vy *= Math.exp(-d * 9); }
    else if (shirQ.matches) {
      const t = Math.exp(-d * 4.5); s.vx *= t; s.vy *= t; s.x += s.vx * d; s.y += s.vy * d;
      if (s.vx || s.vy) {
        const [a, b, c, e] = predely(s);
        if (s.x < a || s.x > b) { s.x = ogr(s.x, a, b); s.vx *= -.4; }
        if (s.y < c || s.y > e) { s.y = ogr(s.y, c, e); s.vy *= -.4; }
        if (Math.hypot(s.vx, s.vy) < 6) s.vx = s.vy = 0;
      }
    } else {
      s.vx += ((s.cx - s.x) * 150 - s.vx * 21) * d; s.x += s.vx * d;
      s.vy += ((s.cy - s.y) * 150 - s.vy * 21) * d; s.y += s.vy * d;
      if (Math.abs(s.cx - s.x) + Math.abs(s.cy - s.y) < .4 && Math.abs(s.vx) + Math.abs(s.vy) < 4) { s.x = s.cx; s.y = s.cy; s.vx = s.vy = 0; }
    }
    if (!moj && !s.vx && !s.vy && Math.abs(s.r - s.cr) < .05 && Math.abs(s.vr) < .5 && Math.abs(s.m - 1) < .002) { s.r = s.cr; s.vr = 0; s.m = 1; s.beg = false; }
    polozhit(s); zhiv = true;
  }
  if (zhiv) id = requestAnimationFrame(kadr); else pt = 0;
};
const pusk = s => { s.beg = true; if (!id) id = requestAnimationFrame(kadr); };
const srazu = s => { s.x = s.cx; s.y = s.cy; s.r = s.cr; s.m = 1; s.vx = s.vy = s.vr = 0; s.beg = false; polozhit(s); };

/* ---- колода */
const MESTA = [[0, 0, 0], [15, 4, 4], [-15, 6, -4.5], [7, 11, 1.5]];
let blizko = false; // верх колоды грузим заранее, но не раньше, чем до блока осталось полтора экрана
const koloda = (st, tik) => {
  const N = st.sn.length;
  st.sn.forEach(s => {
    const g = (s.i - st.verh + N) % N, m = MESTA[Math.min(g, 3)], bylo = +s.el.style.zIndex;
    s.el.inert = g > 0; s.el.style.zIndex = N - g; s.el.style.opacity = g < 4 ? 1 : 0;
    if (g < 4 && blizko) s.img.loading = 'eager';
    s.cx = m[0]; s.cy = m[1]; s.cr = m[2] - parseFloat(s.el.style.getPropertyValue('--r')) * (g ? 1 : .6);
    if (tik || tiho.matches) srazu(s); else pusk(s);
  });
  st.schet.textContent = `${st.verh + 1} из ${N}`;
};
const listat = (st, sh, brosok) => {
  const N = st.sn.length, s = st.sn[st.verh], fokus = s.el.contains(document.activeElement);
  st.verh = (st.verh + sh + N) % N;
  if (tiho.matches) koloda(st, true);
  else {
    // верхний снимок улетает вбок и ложится под низ колоды
    const w = s.el.offsetWidth * 1.25 * -sh;
    const kuda = brosok || s.x;
    const kopiya = s.el.cloneNode(true); kopiya.inert = true; kopiya.setAttribute('aria-hidden', 'true');
    kopiya.style.zIndex = N + 5; st.pole.append(kopiya);
    kopiya.animate([{ translate: '0 0', rotate: '0deg', opacity: 1 }, { translate: `${w - kuda * .3}px 30px`, rotate: `${-sh * 16}deg`, opacity: 0 }], { duration: 380, easing: 'cubic-bezier(.3,.5,.6,1)' }).finished.catch(() => {}).then(() => kopiya.remove());
    koloda(st); srazu(s);
    const v = st.sn[st.verh]; v.el.classList.remove('om-nadel'); void v.el.offsetWidth; v.el.classList.add('om-nadel');
  }
  if (fokus) st.sn[st.verh].kn.focus({ preventScroll: true });
};
for (const st of stoly) {
  const n = document.createElement('div');
  n.className = 'om-listat';
  n.innerHTML = '<p aria-live="polite"></p><div class="om-knopki"><button class="om-kn" type="button">Назад</button><button class="om-kn" type="button">Дальше</button></div>';
  st.el.append(n); st.schet = n.firstChild;
  n.querySelectorAll('button').forEach((b, i) => b.addEventListener('click', () => listat(st, i ? 1 : -1)));
}
const razlozhit = () => {
  tyan = null;
  for (const st of stoly) {
    st.el.classList.toggle('om-koloda', !shirQ.matches);
    if (!shirQ.matches) { koloda(st, true); continue; }
    st.sn.forEach(s => { s.el.inert = false; s.el.style.zIndex = s.el.style.opacity = ''; s.cx = s.cy = s.cr = 0; srazu(s); });
  }
};
razlozhit();
shirQ.addEventListener('change', razlozhit);
let sh0 = innerWidth;
addEventListener('resize', () => { // стол сжался: сдвиги сжимаются вместе с ним
  if (innerWidth === sh0) return; const k = innerWidth / sh0; sh0 = innerWidth;
  if (shirQ.matches) for (const s of vse) if (s.x || s.y) { s.x *= k; s.y *= k; polozhit(s); }
});

/* ---- рука */
let glotat = false;
for (const s of vse) {
  s.el.addEventListener('pointerdown', e => {
    if (e.button || !e.isPrimary) return;
    glotat = false; s.vx = s.vy = 0;
    tyan = { s, id: e.pointerId, x: e.clientX, y: e.clientY, x0: s.x, y0: s.y, px: e.clientX, py: e.clientY, t: e.timeStamp, vx: 0, vy: 0, edet: false };
  });
  s.kn.addEventListener('click', e => { if (glotat) { glotat = false; return; } otkryt(s.n); });
  s.el.querySelector('figcaption').addEventListener('click', () => { if (glotat) glotat = false; else otkryt(s.n); });
  s.kn.addEventListener('focus', () => { if (s.kn.matches(':focus-visible')) naverh(s); });
  s.kn.addEventListener('keydown', e => {
    const k = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.key];
    if (!k || e.altKey || e.ctrlKey || e.metaKey) return;
    if (!shirQ.matches) { if (k[0]) { e.preventDefault(); listat(s.st, k[0]); } return; }
    e.preventDefault(); naverh(s);
    const [a, b, c, d] = predely(s); s.x = ogr(s.x + k[0] * 40, a, b); s.y = ogr(s.y + k[1] * 40, c, d);
    if (!tiho.matches) { s.vr += k[0] * 60; pusk(s); } polozhit(s);
  });
  s.el.addEventListener('dragstart', e => e.preventDefault());
}
addEventListener('pointermove', e => {
  if (!tyan) return shoroh(e);
  if (e.pointerId !== tyan.id) return;
  const s = tyan.s, dx = e.clientX - tyan.x, dy = e.clientY - tyan.y;
  if (!tyan.edet) {
    if (Math.hypot(dx, dy) < 7) return;
    if (e.pointerType !== 'mouse' && Math.abs(dy) > Math.abs(dx)) { tyan = null; return; } // палец крутит страницу
    tyan.edet = true; glotat = true; s.el.setPointerCapture(e.pointerId); s.el.classList.add('om-tyanut'); naverh(s);
  }
  const dt = Math.max(4, e.timeStamp - tyan.t) / 1000;
  tyan.vx += ((e.clientX - tyan.px) / dt - tyan.vx) * .4; tyan.vy += ((e.clientY - tyan.py) / dt - tyan.vy) * .4;
  if (shirQ.matches && !tiho.matches) for (const d of s.st.sn) if (d !== s) { // соседние листы шевелятся под рукой
    const w = d.el.offsetWidth, a = Math.hypot(d.el.offsetLeft + d.x - s.el.offsetLeft - s.x, d.el.offsetTop + d.y - s.el.offsetTop - s.y) / w;
    if (a < .8) { d.vr = ogr(d.vr + (e.clientX - tyan.px) * (.8 - a) * 2.2, -50, 50); pusk(d); }
  }
  tyan.px = e.clientX; tyan.py = e.clientY; tyan.t = e.timeStamp;
  if (shirQ.matches) { const [a, b, c, d] = predely(s); s.x = ogr(tyan.x0 + dx, a, b); s.y = ogr(tyan.y0 + dy, c, d); } else { s.x = tyan.x0 + dx; s.y = tyan.y0 + dy * .25; }
  if (tiho.matches) polozhit(s); else pusk(s);
});
const otpustil = e => {
  if (!tyan || e.pointerId !== tyan.id) return;
  const { s, vx, vy, edet, t } = tyan; tyan = null;
  if (!edet) return;
  s.el.classList.remove('om-tyanut');
  setTimeout(() => glotat = false, 60);
  const svezho = e.timeStamp - t < 80 ? 1 : 0;
  if (shirQ.matches) { if (!tiho.matches) { s.vx = ogr(vx, -2600, 2600) * svezho; s.vy = ogr(vy, -2600, 2600) * svezho; pusk(s); } return; }
  const put = s.x - s.cx + vx * .12 * svezho;
  if (e.type !== 'pointercancel' && Math.abs(put) > 70) listat(s.st, put < 0 ? 1 : -1, s.x);
  else if (tiho.matches) srazu(s); else pusk(s);
};
addEventListener('pointerup', otpustil); addEventListener('pointercancel', otpustil);
// мышь быстро прошла над столом: бумага качнулась
let mx = null;
const shoroh = e => {
  if (e.pointerType !== 'mouse' || !shirQ.matches || tiho.matches) return;
  const v = mx === null ? 0 : e.clientX - mx; mx = e.clientX;
  const el = Math.abs(v) > 5 && e.target.closest && e.target.closest('.om-sn'); if (!el || okno.open) return;
  const s = vse.find(a => a.el === el); if (s) { s.vr = ogr(s.vr + ogr(v, -40, 40) * .9, -45, 45); pusk(s); }
};

/* ---- снимки падают на стол, следом надеваются очки */
const upal = (s, zad) => {
  const el = s.el;
  if (tiho.matches || !el.classList.contains('om-zhdet')) { el.classList.remove('om-zhdet', 'om-bez'); return; }
  const st = s.n % 2 ? 1 : -1;
  setTimeout(() => {
    el.classList.remove('om-zhdet');
    s.list.animate([{ opacity: 0, transform: `translate(${st * 160}px,-260px) rotate(${st * 38}deg) scale(1.55)` }, { opacity: 1, offset: .3 }, { transform: 'translate(0,4px) rotate(-1.5deg) scale(.985)', offset: .8 }, { transform: 'none' }], { duration: 780, easing: 'cubic-bezier(.25,.6,.3,1)' });
    setTimeout(() => { el.classList.remove('om-bez'); el.classList.add('om-nadel'); setTimeout(() => el.classList.remove('om-nadel'), 800); }, 640);
  }, zad);
};
const podhod = new IntersectionObserver(e => {
  if (!e.some(z => z.isIntersecting)) return;
  podhod.disconnect(); blizko = true;
  vse.forEach(s => { if ((s.i - s.st.verh + s.st.sn.length) % s.st.sn.length < 4) s.img.loading = 'eager'; });
}, { rootMargin: '150% 0px' });
podhod.observe(blok);
if (!tiho.matches) {
  // прилетает только треть снимков (каждый третий), остальные уже на местах
  const letyat = vse.filter(s => s.i % 3 === 0);
  letyat.forEach(s => s.el.classList.add('om-zhdet', 'om-bez'));
  const o = new IntersectionObserver(zz => {
    let k = 0;
    for (const e of zz) if (e.isIntersecting) { const s = vse.find(a => a.el === e.target); o.unobserve(e.target); upal(s, shirQ.matches ? 110 * k++ : 90 * Math.max(0, 3 - (s.i - s.st.verh + s.st.sn.length) % s.st.sn.length)); }
  }, { threshold: .12 });
  letyat.forEach(s => o.observe(s.el));
}

/* ---- ролик играет, только пока виден */
const rolik = (img, roditel) => {
  const v = document.createElement('video');
  v.muted = v.loop = v.playsInline = true; v.preload = 'auto'; v.setAttribute('aria-hidden', 'true'); v.tabIndex = -1;
  v.src = 'https://cdn.kp-catalyst.ru/previews/elkina-sajt-2312/' + img.dataset.b.split('/').pop().replace('-b.webp', '.mp4'); v.style.objectPosition = `50% ${img.dataset.y || '50%'}`; roditel.append(v); return v;
};
const igrat = v => v.play().catch(() => {});
const rolikov = vse.filter(s => s.img.hasAttribute('data-video'));
const resheniya = [];
if (!tiho.matches) rolikov.forEach(s => {
  let v = null, vidno = false, zhdet = 0; // сначала видно фото, потом ролик
  const reshit = () => {
    const g = vidno && !document.hidden && !okno.open && !s.el.inert;
    if (!g) { clearTimeout(zhdet); zhdet = 0; if (v) v.pause(); return; }
    if (v) return igrat(v);
    if (!zhdet) zhdet = setTimeout(() => { zhdet = 0; v = rolik(s.img, s.kn); igrat(v); }, +s.img.dataset.video || 0);
  };
  new IntersectionObserver(e => { vidno = e[e.length - 1].isIntersecting; reshit(); }, { threshold: .2 }).observe(s.el);
  new MutationObserver(reshit).observe(s.el, { attributes: true, attributeFilter: ['inert'] });
  document.addEventListener('visibilitychange', reshit); okno.addEventListener('close', reshit); resheniya.push(reshit);
});

/* ---- крупно */
const tekst = okno.querySelector('.om-tekst'), schet = okno.querySelector('.om-schet');
let tek = 0, bol = null, zakr = false;
const bolshoj = n => {
  const s = vse[n], d = document.createElement('div'), v = document.createElement('div');
  const i = new Image();
  d.className = 'om-bol'; v.style.backgroundImage = `url("${s.img.currentSrc || s.img.src}")`; i.alt = s.pod; i.draggable = false; i.src = s.img.dataset.b;
  v.append(i); d.append(v);
  if (rolikov.includes(s)) { const r = rolik(s.img, v); if (tiho.matches) { r.controls = true; r.style.pointerEvents = 'auto'; } else igrat(r); }
  const o = s.kn.querySelector('svg'); if (o) { v.append(o.cloneNode(true)); if (!tiho.matches) d.classList.add('om-nadel'); }
  d.dataset.ar = s.img.dataset.ar; return d;
};
const razmer = d => {
  const W = krupno.clientWidth - 24, H = krupno.clientHeight - 24, a = +d.dataset.ar, w = Math.min(W, H * a, 960);
  d.style.setProperty('--bw', w + 24 + 'px'); d.style.setProperty('--bh', w / a + 24 + 'px');
};
const podpis = n => { tekst.textContent = vse[n].pod; tekst.classList.toggle('om-melko', vse[n].el.classList.contains('om-melko')); schet.textContent = `${n + 1} из ${vse.length}`; };
const otkryt = n => {
  tek = n; zakr = false; podpis(n); okno.showModal(); document.documentElement.style.overscrollBehavior = 'none';
  krupno.textContent = ''; bol = bolshoj(n); krupno.append(bol); razmer(bol); resheniya.forEach(f => f());
  if (tiho.matches) return;
  const a = vse[n].el.getBoundingClientRect(), b = bol.getBoundingClientRect(); // снимок поднимается со своего места
  bol.animate([{ transform: `translate(${a.left + a.width / 2 - b.left - b.width / 2}px,${a.top + a.height / 2 - b.top - b.height / 2}px) rotate(${getComputedStyle(vse[n].el).getPropertyValue('--r')}) scale(${a.width / b.width})` }, { transform: 'none' }], { duration: 480, easing: 'cubic-bezier(.2,.8,.2,1)' });
  okno.animate([{ backgroundColor: 'rgba(13,7,62,0)' }, { backgroundColor: 'rgba(13,7,62,.985)' }], 300);
  okno.querySelector('.om-ryadom').animate([{ opacity: 0, transform: 'translateY(16px)' }, { opacity: 1, transform: 'none' }], { duration: 420, easing: 'ease-out' });
};
const dalshe = (sh, ot = 0) => {
  const star = bol; tek = (tek + sh + vse.length) % vse.length;
  podpis(tek); bol = bolshoj(tek); krupno.prepend(bol); razmer(bol);
  [1, -1].forEach(k => { new Image().src = vse[(tek + k + vse.length) % vse.length].img.dataset.b; });
  if (tiho.matches) { star.remove(); return; }
  star.animate([{ transform: `translateX(${ot}px) rotate(${ot * .03}deg)`, opacity: 1 }, { transform: `translate(${-sh * Math.max(420, innerWidth * .6)}px,60px) rotate(${-sh * 22}deg)`, opacity: 0 }], { duration: 420, easing: 'cubic-bezier(.4,.2,.7,1)', fill: 'forwards' }).finished.catch(() => {}).then(() => star.remove());
  bol.animate([{ transform: `rotate(${sh * 6}deg) scale(.86)`, opacity: .3 }, { transform: 'none', opacity: 1 }], { duration: 460, easing: 'cubic-bezier(.2,.9,.3,1.15)' });
};
const zakryt = () => {
  if (zakr) return; zakr = true;
  if (tiho.matches) return okno.close();
  okno.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 200, fill: 'none' }).finished.catch(() => {}).then(() => okno.close());
};
okno.addEventListener('cancel', e => { e.preventDefault(); zakryt(); });
okno.addEventListener('close', () => {
  document.documentElement.style.overscrollBehavior = ''; krupno.textContent = '';
  const s = vse[tek]; if (!shirQ.matches) { s.st.verh = s.i; koloda(s.st, true); } s.kn.focus({ preventScroll: true });
});
okno.querySelector('.om-zakryt').addEventListener('click', zakryt);
okno.querySelectorAll('[data-om-shag]').forEach(b => b.addEventListener('click', () => dalshe(+b.dataset.omShag)));
okno.addEventListener('keydown', e => { const k = { ArrowLeft: -1, ArrowRight: 1 }[e.key]; if (k) { e.preventDefault(); dalshe(k); } });
okno.addEventListener('wheel', e => e.preventDefault(), { passive: false });
let sv = null;
okno.addEventListener('pointerdown', e => { if (e.button || !e.isPrimary || e.target.closest('button,video')) return; sv = { x: e.clientX, id: e.pointerId, v: krupno.contains(e.target), mimo: !e.target.closest('.om-bol,.om-ryadom') }; if (sv.v) krupno.setPointerCapture(e.pointerId); });
okno.addEventListener('pointermove', e => { if (sv && sv.v && e.pointerId === sv.id && !tiho.matches) { const d = e.clientX - sv.x; bol.style.transform = `translateX(${d}px) rotate(${d * .03}deg)`; } });
okno.addEventListener('pointerup', e => {
  if (!sv || e.pointerId !== sv.id) return; const d = e.clientX - sv.x, { v, mimo } = sv; sv = null;
  bol.style.transform = '';
  if (v && Math.abs(d) > 60) return dalshe(d < 0 ? 1 : -1, d);
  if (v && d && !tiho.matches) bol.animate([{ transform: `translateX(${d}px) rotate(${d * .03}deg)` }, { transform: 'none' }], { duration: 260, easing: 'ease-out' });
  if (mimo && Math.abs(d) < 6) zakryt();
});
okno.addEventListener('pointercancel', () => { sv = null; if (bol) bol.style.transform = ''; });
addEventListener('resize', () => { if (okno.open && bol) razmer(bol); });
})();
