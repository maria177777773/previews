// Заставка «Восход». Подключение: const z = await zapusk(узел, { put, zvuk, metki, planeta, stanciya, naShag, naKonec });
// planeta 1…6: вид планеты приложения; stanciya {la, lo}: станция, с которой стартует приложение; naKonec зовётся один раз, когда кадр совпал со стартом приложения.
// Методы: snachala, propustit, zvukVkl, zvukVykl, ubrat. Свойство kamera {la, lo, z}: с какого места приложению продолжить.
import { Planeta, vek, mul, VOLN } from './planeta.js';
import { Zemlya, solnce } from './prilozhenie.js';
import { kadr, tochka, marshrut, start, pl, KONEC } from './scenarij.js';
const MOSKVA = { la: 55.756, lo: 37.617 };
export async function zapusk(uz, { put = '', zvuk = null, metki = [], stop = null, planeta = 5, stanciya = MOSKVA, naShag = () => { }, naKonec = () => { } } = {}) {
  uz.innerHTML = `<div class="v-fon" aria-hidden="true"></div><canvas class="v-pole" aria-hidden="true"></canvas><div class="v-ten" aria-hidden="true"></div><h1 class="v-skr">Planet FM</h1><div class="v-metka" aria-hidden="true"></div><div class="v-tablo"><b></b><i></i></div><h2 class="v-final">Приготовься <span>к путешествию</span></h2>`;
  const $ = q => uz.querySelector(q), cv = $('.v-pole'), met = $('.v-metka'), tab = $('.v-tablo'), fin = $('.v-final'), ten = $('.v-ten'), mob = matchMedia('(max-width:820px),(pointer:coarse)').matches, tiho = matchMedia('(prefers-reduced-motion:reduce)').matches;
  const P = new Planeta(cv, put + 'karty/'), Z = new Zemlya(P, planeta), KEGL = 300, snimok = stop !== null, mr = marshrut(metki), sun = (s => vek(s.la, s.lo))(solnce());
  let nd, W, H, kach = 1, t = 0, zhdem = false, vkl = false, zhiv = true, prosh = 0, posl = '', zagr = 0, pol = '', schet = 0, summa = 0, konchil = false, poyav = 1;
  function bukvy(stolb) { // надпись рисуется один раз в текстуру
    const c = document.createElement('canvas'), x = c.getContext('2d'), st = stolb ? ['Planet', 'FM'] : ['Planet FM'], F = `600 ${KEGL}px Geologica`, ls = -.045 * KEGL, po = 26; x.font = F;
    const sh = s => x.measureText(s).width + ls * (s.length - 1), w = Math.max(...st.map(sh)), vys = KEGL * .735, shag = KEGL * .92, niz = stolb ? 0 : KEGL * .02;
    c.width = Math.ceil(w + po * 2); c.height = Math.ceil(vys + shag * (st.length - 1) + niz + po * 2); x.fillStyle = '#000'; x.fillRect(0, 0, c.width, c.height); x.font = F; x.fillStyle = '#fff';
    st.forEach((s, j) => { const x0 = stolb && j ? c.width - po - sh(s) : po; [...s].forEach((q, i) => x.fillText(q, x0 + x.measureText(s.slice(0, i + 1)).width - x.measureText(q).width + i * ls, po + vys + j * shag)); });
    P.nadpis(c); nd = { w: c.width, h: c.height };
  }
  function razmer() {
    W = uz.clientWidth; H = uz.clientHeight; if (!W || !H) return; vMetki.clear(); const u = W / H < .8; if (String(u) !== pol) { pol = String(u); bukvy(u); uz.classList.toggle('v-uz', u); }
    P.razmer(W, H, Math.min(devicePixelRatio || 1, mob ? 2 : 1.75) * kach); if (snimok || tiho) ris();
  }
  const kd = x => kadr(mr, stanciya, sun, W, H, x, nd);
  const vMetki = new Map(); // виден ли город метки в кадре, когда звучит его станция
  const vKadre = m => [.4, 1.2].every(d => { const s = kd(m.t + d), p = tochka(s, m.lat, m.lon); return p.v > .05 && p.x > 24 && p.x < W - 24 && p.y > 40 && p.y < H - (s.uz ? 96 : 100); });
  const vidna = m => { if (!vMetki.has(m.t)) vMetki.set(m.t, vKadre(m)); return vMetki.get(m.t); };
  const w = new Float32Array(VOLN * 4), wk = new Float32Array(VOLN);
  function ris() {
    if (!W || !P.tx.ogni) return; const s = kd(t); let n = 0; wk.fill(0);
    const volna = (v, vozr, sila) => { if (n >= VOLN || vozr <= 0 || sila <= .002) return; const p = mul(s.m, v); w.set([p[0], p[1], p[2], vozr], n * 4); wk[n++] = sila; };
    const gas = 1 - pl(10.5, 11.4, t);
    for (const m of mr.m) { const a = t - m.t; if (a > 0) volna(m.v, a * .15, 1.15 * gas * (1 - pl(1.7, 3.2, a))); const b = t - mr.konec - .05; if (b > 0) volna(m.v, b * .19, .8 * gas * (1 - pl(1.4, 3, b))); } // вместе с длинной волной звука откликаются все города пути
    P.proyavka(); s.w = w; s.wk = wk; if (s.pril > 0) Z.risuy(s, sun); if (s.pril < 1) P.risuy(s, 1 - s.pril);
    cv.style.opacity = poyav < 1 ? poyav.toFixed(3) : ''; ten.style.opacity = s.pril.toFixed(3);
    // табло приёмника: текущая станция всегда в одном месте на тёмном небе, смена ровно по метке, вместе со склейкой звука
    let m = null; for (const q of mr.m) if (q.t - .02 <= t) m = q;
    const v = m ? pl(-.02, .14, t - m.t) * (1 - pl(m.do, m.do + .16, t)) : 0;
    if (v > .01) {
      const kl = m.gorod + m.t; if (kl !== posl) { posl = kl; const imya = m.stanciya && m.chastota ? m.stanciya.replace(new RegExp('\\s*' + String(m.chastota).replace('.', '[.,]') + '(\\s*FM)?'), '').trim() : m.stanciya || ''; tab.firstChild.textContent = met.textContent = m.gorod; tab.lastChild.textContent = [imya, m.chastota].filter(Boolean).join(' '); met.sh = met.offsetWidth; met.vy = met.offsetHeight; }
    }
    tab.style.opacity = v.toFixed(3);
    let vp = 0; if (v > .01 && vidna(m)) { // подпись на самой планете
      const p = tochka(s, m.lat, m.lon); vp = v * pl(.02, .06, p.v) * (1 - pl(H - 130, H - 95, p.y)); const lev = p.x + 18 + met.sh > W - 12, x = lev ? p.x - 18 - met.sh : p.x + 18; met.style.transform = `translate(${x.toFixed(1)}px,${(p.y - met.vy / 2).toFixed(1)}px)`;
    }
    met.style.opacity = vp.toFixed(3); met.dataset.vidno = vp > 0 ? 1 : 0;
    const e = pl(11.55, 12.35, t); fin.style.opacity = e.toFixed(3); fin.style.transform = `translateY(${((1 - e) * 26).toFixed(1)}px)`; fin.style.visibility = e > 0 ? 'visible' : 'hidden';
    if (t >= KONEC && !konchil) { konchil = true; naKonec(api.kamera); }
  }
  // звук: часы заставки идут за дорожкой, маленькие расхождения сглаживаются
  const au = zvuk ? new Audio() : null; if (au) { au.preload = 'auto'; au.src = put + zvuk + (au.canPlayType('audio/mpeg') ? '.mp3' : '.m4a'); }
  function takt(sejchas) {
    if (!zhiv) return; requestAnimationFrame(takt); const syr = Math.max(0, (sejchas - prosh) / 1000 || 0), dt = Math.min(.1, syr); prosh = sejchas; if (zhdem) return;
    t += dt; if (vkl && au && !gasim && !au.paused && !au.ended) { const e = au.currentTime - t; t = Math.abs(e) > .25 ? au.currentTime : t + e * Math.min(1, syr * 4); }
    if (poyav < 1) poyav = Math.min(1, poyav + dt / .45);
    if (!document.hidden && dt < .1 && zagr) { summa += dt; if (++schet === 40) { const sr = summa / 40; if (sr > .024 && kach > .55) { kach = Math.max(.55, kach * (sr > .04 ? .7 : .84)); razmer(); } schet = summa = 0; } } // слабая видеокарта: меньше точек, но плавно
    ris(); naShag(t);
  }
  let hochu = false, gasim = 0, grom = au ? au.volume : 1; const neGasit = () => { if (gasim) { clearInterval(gasim); gasim = 0; au.volume = grom; } }; // hochu: звук включён человеком, поэтому повтор тоже со звуком
  const api = {
    get t() { return t; }, get tiho() { return tiho; }, get zvukEst() { return !!au; }, get zvukIdet() { return vkl; }, get zvukVremya() { return au?.currentTime; }, get kamera() { const s = kd(t), f = start(W, H, stanciya); return { la: f.la, lo: s.lo, z: s.z }; }, metkaVidna: m => vKadre(m), kadr: x => kd(x), marshrut: mr,
    postavit(x) { if (snimok) { t = x; ris(); naShag(t); } }, // только для снимков (?t=)
    async snachala() { if (tiho) return; neGasit(); t = 0; poyav = 1; konchil = false; vkl = hochu; if (vkl && au) { zhdem = true; au.currentTime = 0; try { await au.play(); } catch { vkl = hochu = false; } zhdem = false; } },
    async zvukVkl() { if (!au) return false; neGasit(); vkl = hochu = true; if (tiho) { au.currentTime = 0; try { await au.play(); } catch { vkl = hochu = false; } } else await api.snachala(); return vkl; },
    zvukVykl() { neGasit(); vkl = hochu = false; if (au) au.pause(); },
    propustit() { if (t >= KONEC - 1) return; t = KONEC - 1; poyav = 0; if (vkl && !gasim) { let n = 10; gasim = setInterval(() => { au.volume = grom * --n / 10; if (!n) { au.pause(); neGasit(); vkl = false; naShag(t); } }, 40); } }, // сразу к планете приложения, последняя секунда приближения остаётся
    ubrat() { zhiv = false; neGasit(); if (au) au.pause(); removeEventListener('resize', razmer); P.gl.getExtension('WEBGL_lose_context')?.loseContext(); uz.innerHTML = ''; }
  };
  if (au) au.onended = () => { vkl = false; naShag(t); };
  const IM = ['ogni', 'bereg', 'relef', 'more', 'susha'], sl = navigator.connection?.saveData, krup = !mob && (navigator.deviceMemory || 8) >= 8 && P.maks >= 8192 && !sl;
  await Promise.all([document.fonts.load(`600 ${KEGL}px Geologica`, 'Planet FM'), document.fonts.load('600 80px Geologica', 'Приготовься'), ...IM.map(n => P.karta(n, 4096, true))]);
  const dorisovat = async () => { if (krup) for (const n of IM) if (n !== 'more') await P.karta(n, 8192, snimok); };
  addEventListener('resize', razmer);
  if (snimok || tiho) { t = snimok ? stop : KONEC; razmer(); await dorisovat(); ris(); naShag(t); }
  else { razmer(); Z.risuy(kd(KONEC), sun); P.gl.readPixels(0, 0, 1, 1, P.gl.RGBA, P.gl.UNSIGNED_BYTE, new Uint8Array(4)); ris(); prosh = performance.now(); requestAnimationFrame(takt); dorisovat().catch(() => { }).finally(() => { zagr = 1; }); } // планета приложения готовится заранее, чтобы переход шёл ровно
  return api;
}
