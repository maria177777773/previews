// Заставка «Восход». Подключение: const z = await zapusk(узел, {vid, put, zvuk, metki, naGorod}); методы: snachala, propustit, zvukVkl, zvukVykl, ubrat.
import { Planeta, vek, mul, VOLN } from './planeta.js';
import { kadr, tochka, pl, zh, KONEC } from './scenarij.js';
export const GORODA = [ // станции и частоты из каталога dannye/stancii.json
  { n: 'Лондон', st: 'Riverside Radio', la: 51.507, lo: -.128 }, { n: 'Москва', st: 'Радио JAZZ', f: '89.1', la: 55.756, lo: 37.617 },
  { n: 'Каир', st: 'Radio Hits', f: '88.2', la: 30.044, lo: 31.236 }, { n: 'Дубай', shir: 1, st: 'Virgin Radio Dubai', f: '104.4', la: 25.205, lo: 55.271 },
  { n: 'Мумбаи', st: 'bombaybeats', la: 19.076, lo: 72.877 }, { n: 'Дакар', st: 'RTS', f: '92.5', la: 14.711, lo: -17.456 },
  { n: 'Найроби', st: 'Elixir.fm', la: -1.292, lo: 36.822 }, { n: 'Кейптаун', st: 'Ramkat Radio', la: -33.928, lo: 18.418 }];
const ZHIVYE = [[28.678, 77.18, 1.5], [41.01, 28.97, 2.3], [-1.29, 36.82, 2.7], [13.73, 100.51, 3.5], [48.85, 2.35, 3.9], [24.7, 46.7, 4.5], [41.31, 69.28, 5.4]]; // тихие волны без подписи
export async function zapusk(uz, { vid = 1, put = '', zvuk = null, metki = [], stop = null, naGorod = () => { }, naShag = () => { } } = {}) {
  uz.innerHTML = `<canvas class="v-pole" aria-hidden="true"></canvas><h1 class="v-skr">Planet FM</h1><div class="v-metka" aria-hidden="true"></div><div class="v-tablo"><b></b><i></i></div><div class="v-vybor"><h2>Выбирай,<br>куда отправимся</h2><p class="v-vybran" aria-live="polite"></p></div><div class="v-goroda"></div>`;
  const $ = q => uz.querySelector(q), cv = $('.v-pole'), met = $('.v-metka'), tab = $('.v-tablo'), vyb = $('.v-vybor'), spis = $('.v-goroda'), mob = matchMedia('(max-width:820px),(pointer:coarse)').matches, tiho = matchMedia('(prefers-reduced-motion:reduce)').matches;
  const P = new Planeta(cv, put + 'karty/'), KEGL = 300; let nd, W, H, kach = 1, t = 0, zhdem = false, vkl = false, vybran = null, vybT = 0, zhiv = true, prosh = 0, posl = '', zagr = 0, pol = '', schet = 0, summa = 0;
  const snimok = stop !== null;
  spis.innerHTML = GORODA.map((g, i) => `<button type="button" data-i="${i}">${g.n}</button>`).join('');
  const knopki = [...spis.children]; knopki.forEach((b, i) => { b.shir = 0; b.onclick = () => vybrat(i); });
  function vybrat(i) { vybran = i; vybT = t; knopki.forEach((b, j) => b.setAttribute('aria-pressed', j === i)); const g = GORODA[i]; $('.v-vybran').textContent = `${g.n}: ${g.st}${g.f ? ' ' + g.f : ''}`; naGorod(g); if (snimok || tiho) ris(); }
  function bukvy(stolb) { // надпись рисуется один раз в текстуру
    const c = document.createElement('canvas'), x = c.getContext('2d', { willReadFrequently: false }), st = stolb ? ['Planet', 'FM'] : ['Planet FM'], F = `600 ${KEGL}px Geologica`, ls = -.045 * KEGL, po = 26; x.font = F;
    const sh = s => x.measureText(s).width + ls * (s.length - 1), w = Math.max(...st.map(sh)), vys = KEGL * .735, shag = KEGL * .92, niz = stolb ? 0 : KEGL * .02;
    c.width = Math.ceil(w + po * 2); c.height = Math.ceil(vys + shag * (st.length - 1) + niz + po * 2); x.fillStyle = '#000'; x.fillRect(0, 0, c.width, c.height); x.font = F; x.fillStyle = '#fff';
    st.forEach((s, j) => { const x0 = stolb && j ? c.width - po - sh(s) : po; [...s].forEach((q, i) => x.fillText(q, x0 + x.measureText(s.slice(0, i + 1)).width - x.measureText(q).width + i * ls, po + vys + j * shag)); });
    P.nadpis(c); nd = { w: c.width, h: c.height };
  }
  function razmer() {
    W = uz.clientWidth; H = uz.clientHeight; vMetki.clear(); const u = W / H < .8; uz.dataset.vid = vid; if (String(u) !== pol) { pol = String(u); bukvy(u); uz.classList.toggle('v-uz', u); }
    knopki.forEach((b, i) => { b.hidden = u && !!GORODA[i].shir; }); P.razmer(W, H, Math.min(devicePixelRatio || 1, mob ? 2 : 1.75) * kach); knopki.forEach(b => b.shir = b.offsetWidth); if (snimok || tiho) ris();
  }
  const vMetki = new Map(); // виден ли город метки в кадре, когда звучит его станция
  const vKadre = (m, v) => [.1, 1.2].every(d => { const s = kadr(v, W, H, m.t + d, nd), p = tochka(s, m.lat, m.lon); return p.v > .09 && p.x > 24 && p.x < W - 24 && p.y > 40 && p.y < H - (s.uz ? 160 : 100); });
  const vidna = m => { const k = vid + '|' + m.t; if (!vMetki.has(k)) vMetki.set(k, vKadre(m, vid)); return vMetki.get(k); };
  const w = new Float32Array(VOLN * 4), wk = new Float32Array(VOLN);
  function ris() {
    if (!W || !P.tx.ogni) return; const s = kadr(vid, W, H, t, nd), k = Math.max(0, t - KONEC); let n = 0; wk.fill(0);
    const volna = (la, lo, vozr, sila) => { if (n >= VOLN || vozr <= 0 || sila <= .002) return; const p = mul(s.m, vek(la, lo)); w.set([p[0], p[1], p[2], vozr], n * 4); wk[n++] = sila; };
    const gas = 1 - pl(7, 8.4, t);
    for (const m of metki) { const a = t - m.t; if (a > 0 && vidna(m)) volna(m.lat, m.lon, a * .15, gas * (1 - pl(1.6, 3.2, a))); }
    for (const [la, lo, t0] of ZHIVYE) { const a = t - t0; volna(la, lo, a * .13, .34 * gas * (1 - pl(1.4, 3, a))); }
    const vid2 = pl(8.7, 9.6, t); if (vid2 > 0 && vybran !== null) { const g = GORODA[vybran], a = (t - vybT) % 3.2 + (tiho || snimok ? 1.2 : 0); volna(g.la, g.lo, a * .14, 1.2 * pl(0, .15, a) * (1 - pl(2, 3.2, a))); }
    else if (vid2 > 0) { const e = k / 1.5, i = Math.floor(e); for (const j of [i, i - 1]) { const g = GORODA[(j * 3 + 8 * 9 + 1) % 8], a = (e - j) * 1.5; if (!(s.uz && g.shir)) volna(g.la, g.lo, a * .11, .55 * vid2 * (1 - pl(1.6, 3, a))); } }
    P.risuy({ ...s, w, wk });
    // табло приёмника: текущая станция всегда в одном месте на тёмном небе, смена ровно по метке, вместе со склейкой звука
    let m = null, sl = 1e9; for (const q of metki) { if (q.t <= t) m = q; else { sl = q.t; break; } }
    const v = m && t < 8.3 ? pl(-.02, .14, t - m.t) * (1 - pl(sl - .08, sl, t)) * (1 - pl(7.8, 8.25, t)) : 0;
    if (v > .01) {
      const kl = m.gorod + m.t; if (kl !== posl) { posl = kl; const imya = m.chastota ? m.stanciya.replace(new RegExp('\\s*' + String(m.chastota).replace('.', '[.,]') + '(\\s*FM)?'), '').trim() : m.stanciya; tab.firstChild.textContent = met.textContent = m.gorod; tab.lastChild.textContent = [imya, m.chastota].filter(Boolean).join(' '); met.sh = met.offsetWidth; met.vy = met.offsetHeight; }
      tab.style.transform = `scale(${(1 - (s.uz ? .16 : .3) * pl(3.7, 5, t)).toFixed(4)})`; // к выходу надписи табло отступает
    }
    tab.style.opacity = v.toFixed(3);
    // подпись на самой планете: только у города, который в кадре; у светлой стороны текст уходит в ночь
    let vp = 0; if (v > .01 && vidna(m)) {
      const p = tochka(s, m.lat, m.lon), svet = p.p[0] * s.L[0] + p.p[1] * s.L[1] + p.p[2] * s.L[2]; vp = v * pl(.02, .1, p.v) * (1 - pl(1.7, 2.1, t - m.t));
      const lev = svet > -.35 && p.x - 16 - met.sh > 12, x = lev ? p.x - 16 - met.sh : p.x + 16; met.style.transform = `translate(${x.toFixed(1)}px,${(p.y - met.vy / 2).toFixed(1)}px)`;
    }
    met.style.opacity = vp.toFixed(3); met.dataset.vidno = vp > 0 ? 1 : 0;
    vyb.style.opacity = pl(9.35, 9.95, t).toFixed(3); vyb.style.transform = `translateY(${((1 - pl(9.3, 9.98, t)) * 22).toFixed(1)}px)`; vyb.style.visibility = t > 9.35 ? 'visible' : 'hidden'; spis.style.visibility = t > 8.7 ? 'visible' : 'hidden';
    if (t > 8.7) knopki.forEach((b, i) => {
      const g = GORODA[i], p = tochka(s, g.la, g.lo), a = pl(8.75 + i * .07, 9.25 + i * .07, t) * pl(.02, .1, p.v), lev = p.x > s.cx + s.R * .5 && p.x + b.shir - 14 > Math.min(W - 6, s.cx + Math.sqrt(Math.max(0, s.R * s.R - (p.y - s.cy) ** 2)) - 4);
      b.style.opacity = a.toFixed(3); b.style.pointerEvents = a > .5 ? '' : 'none'; b.classList.toggle('v-lev', lev); b.style.transform = `translate(${(lev ? p.x - b.shir + 14 : p.x - 14).toFixed(1)}px,${(p.y - 22).toFixed(1)}px)`;
    });
  }
  // звук: часы заставки идут за дорожкой, маленькие расхождения сглаживаются
  const au = zvuk ? new Audio() : null; if (au) { au.preload = 'auto'; au.src = put + zvuk + (au.canPlayType('audio/mpeg') ? '.mp3' : '.m4a'); }
  function takt(sejchas) {
    if (!zhiv) return; requestAnimationFrame(takt); const syr = (sejchas - prosh) / 1000 || 0, dt = Math.min(.1, syr); prosh = sejchas; if (zhdem) return;
    t += dt; if (vkl && au && !au.paused && !au.ended) { const e = au.currentTime - t; t = Math.abs(e) > .25 ? au.currentTime : t + e * Math.min(1, syr * 4); }
    if (!document.hidden && dt < .1 && zagr) { summa += dt; if (++schet === 40) { const sr = summa / 40; if (sr > .024 && kach > .55) { kach = Math.max(.55, kach * (sr > .04 ? .7 : .84)); razmer(); } schet = summa = 0; } } // слабая видеокарта: меньше точек, но плавно
    ris(); naShag(t);
  }
  let hochu = false, gasim = 0, grom = au ? au.volume : 1; const neGasit = () => { if (gasim) { clearInterval(gasim); gasim = 0; au.volume = grom; } }; // hochu: звук включён человеком, поэтому повтор тоже со звуком
  const api = {
    get t() { return t; }, get zvukEst() { return !!au; }, get zvukIdet() { return vkl; }, get zvukVremya() { return au?.currentTime; }, vybrat, metkaVidna: (m, v = vid) => vKadre(m, v),
    async snachala() { if (vybran !== null) { knopki[vybran].setAttribute('aria-pressed', false); vybran = null; $('.v-vybran').textContent = ''; } if (tiho) return; neGasit(); t = 0; vkl = hochu; if (vkl && au) { zhdem = true; au.currentTime = 0; try { await au.play(); } catch { vkl = hochu = false; } zhdem = false; } },
    async zvukVkl() { if (!au) return false; neGasit(); vkl = hochu = true; if (tiho) { au.currentTime = 0; try { await au.play(); } catch { vkl = hochu = false; } } else await api.snachala(); return vkl; },
    zvukVykl() { neGasit(); vkl = hochu = false; if (au) au.pause(); },
    propustit() { if (t < KONEC) { t = KONEC; if (vkl && !gasim) { let n = 10; gasim = setInterval(() => { au.volume = grom * --n / 10; if (!n) { au.pause(); neGasit(); vkl = false; naShag(t); } }, 40); } } },
    pomenyat(v) { vid = v; uz.dataset.vid = v; return api.snachala(); }, ubrat() { zhiv = false; if (au) au.pause(); removeEventListener('resize', razmer); P.gl.getExtension('WEBGL_lose_context')?.loseContext(); uz.innerHTML = ''; }
  };
  if (au) au.onended = () => { vkl = false; naShag(t); };
  const IM = ['ogni', 'bereg', 'relef', 'more', 'susha'], sl = navigator.connection?.saveData, krup = !mob && (navigator.deviceMemory || 8) >= 8 && P.maks >= 8192 && !sl;
  await document.fonts.load(`600 ${KEGL}px Geologica`, 'Planet FM'); await Promise.all(IM.map(n => P.karta(n, 4096, true)));
  const dorisovat = async () => { if (krup) for (const n of IM) if (n !== 'more') await P.karta(n, 8192, snimok); };
  addEventListener('resize', razmer);
  if (snimok || tiho) { t = snimok ? stop : KONEC; razmer(); await dorisovat(); ris(); naShag(t); if (tiho && !snimok) prosh = 0; }
  else { razmer(); prosh = performance.now(); requestAnimationFrame(takt); dorisovat().catch(() => { }).finally(() => { zagr = 1; }); }
  return api;
}
