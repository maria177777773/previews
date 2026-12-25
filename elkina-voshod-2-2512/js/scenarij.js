// Сценарий «Восхода»: путь по станциям, камера, солнце, надпись, переход к планете приложения.
// Каждый кадр считается только из времени t, накопления нет: нет скачков, любой момент можно заморозить, часы ведёт звук.
// Моменты голосов приходят из metki.json, здесь вписаны только общие вехи финала.
import { vek, mul, RAD, PUT } from './planeta.js';
export const KONEC = 14, UHOD = 10.8, D0 = 3.2, D1 = 4.2; // UHOD: надпись уходит, планеты меняются. D1 как в приложении
export const zh = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), pl = (a, b, x) => { x = zh((x - a) / (b - a)); return x * x * x * (x * (x * 6 - 15) + 10); };
const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], kr = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], nrm = a => { const l = Math.hypot(...a) || 1; return a.map(v => v / l); };
const duga = (a, b, x) => { const w = Math.acos(zh(dot(a, b), -1, 1)); if (w < 1e-4 || w > 3.1405) return x < .5 ? a : b; const p = Math.sin((1 - x) * w) / Math.sin(w), q = Math.sin(x * w) / Math.sin(w); return a.map((v, i) => v * p + b[i] * q); }; // по большому кругу
function put(k, t) { // гладкая кривая через опорные точки, без выбросов (монотонный кубический сплайн)
  const n = k.length; if (t <= k[0][0]) return k[0][1]; if (t >= k[n - 1][0]) return k[n - 1][1]; let i = 0; while (t > k[i + 1][0]) i++;
  const h = j => k[j + 1][0] - k[j][0], s = j => (k[j + 1][1] - k[j][1]) / h(j);
  const m = j => { if (j === 0 || j === n - 1) return 0; const a = s(j - 1), b = s(j); if (a * b <= 0) return 0; const p = 2 * h(j) + h(j - 1), q = h(j) + 2 * h(j - 1); return (p + q) / (p / a + q / b); };
  const H = h(i), x = (t - k[i][0]) / H, x2 = x * x, x3 = x2 * x; return (2 * x3 - 3 * x2 + 1) * k[i][1] + (x3 - 2 * x2 + x) * H * m(i) + (3 * x2 - 2 * x3) * k[i + 1][1] + (x3 - x2) * H * m(i + 1);
}
// Маршрут из меток: между концом одной фразы (do) и началом следующей (t) голова линии летит к новому городу
export function marshrut(metki) {
  const m = metki.map((q, i) => ({ ...q, do: q.do ?? (metki[i + 1] ? metki[i + 1].t - .4 : q.t + 1.3), v: vek(q.lat, q.lon) })), nogi = [];
  for (let i = 0; i + 1 < m.length; i++) {
    const a = m[i], b = m[i + 1], ug = Math.acos(zh(dot(a.v, b.v), -1, 1)); if (ug < .002) continue;
    const s1 = (a.t + a.do) / 2, s2 = (b.t + b.do) / 2; // камера трогается чуть раньше головы и доплывает чуть позже
    nogi.push({ a: a.v, b: b.v, os: nrm(kr(a.v, b.v)), ug, t0: a.do, t1: b.t, k0: Math.max(a.do - .35, s1), k1: Math.min(b.t + .5, s2) });
  }
  const p = m[m.length - 1]; return { m, nogi, TN: p ? zh(p.do + .3, 7.2, 9) : 7.9, konec: p ? p.do : 7.6 };
}
// Старт приложения: _src-2512v-planeta/js/app.js, функции R, cx, cy, razmer, start
export const start = (W, H, st) => { let R = Math.min(H * .6, W * (W < 760 ? .72 : .74)); if (W < 760) R = Math.max(R, H * .3); return { R, cx: W / 2, cy: H * (W < 760 ? .4 : .47), la: zh(st.la * .6, -30, 40), lo: st.lo - 8 }; };
function vid(C, naklon, ot) { // камера: точка C стоит на naklon градусов выше середины шара, ot: куда от севера смотрит верх кадра
  const c = Math.cos(ot * RAD), s = Math.sin(ot * RAD), vo = nrm([C[2], 0, -C[0]]), se = kr(C, vo), U = se.map((v, i) => v * c + vo[i] * s), X = vo.map((v, i) => v * c - se[i] * s), cn = Math.cos(naklon * RAD), sn = Math.sin(naklon * RAD);
  return [X, U.map((v, i) => v * cn + C[i] * sn), C.map((v, i) => v * cn - U[i] * sn)];
}
export function kadr(mr, st, sun, W, H, t, nd) { // nd: размеры надписи {w,h} в долях кегля
  const uz = W / H < .8, f = start(W, H, st), T = Math.min(t, KONEC), TN = mr.TN, R0 = uz ? H * .54 : Math.max(W * .8, H * 1.15), y0 = (y, r = R0) => H * y + r; // y0: горизонт снизу
  const g = k => put(k, T), KP = UHOD - .25, PP = 12.1;
  const z = g([[KP, R0 / f.R], [PP, .62], [KONEC, 1]]), R = z * f.R, cx = W / 2, cy = g([[0, y0(uz ? .46 : .42)], [3.4, y0(uz ? .485 : .46)], [TN - .5, y0(uz ? .50 : .48)], [TN + 1.15, y0(uz ? .60 : .665)], [KP, y0(uz ? .605 : .675)], [PP, f.cy]]);
  const D = D0 + (D1 - D0) * pl(KP, PP, T), F = R * Math.sqrt(D * D - 1);
  // куда смотрим: город, следующий город, потом стартовый вид приложения
  let C = mr.m.length ? mr.m[0].v : vek(f.la, f.lo); for (const n of mr.nogi) if (T > n.k0) C = duga(n.a, n.b, pl(n.k0, n.k1, T));
  const v = pl(KP - .3, PP + .3, T), posle = Math.max(0, t - KONEC), krut = posle ? 2.2 * (posle - 1.5 * (1 - Math.exp(-posle / 1.5))) : 0, lo = f.lo + krut; // после конца планета крутится сама, как в приложении
  C = duga(C, vek(f.la, lo), v); const m = vid(C, (g([[0, 36], [TN - .5, 40], [TN + 1.4, 49], [KONEC, 51]])) * (1 - v), (g([[0, 40], [KONEC, 24]])) * (1 - v));
  // солнце
  const az = Math.PI / 2, na = g([[0, 176], [2, 168], [3.5, 154], [TN - .4, 147], [TN + 1.2, 131], [KP, 127], [KONEC, 110]]) * RAD, sd = g([[0, .94], [2.2, .984], [3.5, 1.000], [TN - .3, 1.004], [TN + 1.1, 1.03], [KP, 1.034], [11.3, .95], [KONEC, .94]]);
  const L = duga([Math.cos(az) * Math.sin(na), Math.sin(az) * Math.sin(na), Math.cos(na)], mul(m, sun), pl(KP, PP - .3, T));
  const U = Math.min(H, W * 1.35), rs = .019 * U, sx = cx + Math.cos(az) * R * sd, sy = cy - Math.sin(az) * R * sd, E = pl(-rs * .9, rs * 1.6, R * (sd - 1)) * (1 - pl(11, 11.6, T));
  // надпись выходит из-за планеты
  const kg = uz ? W * .92 / nd.w : Math.min(W * .74 / nd.w, H * .5 / nd.h), tw = nd.w * kg, th = nd.h * kg, p = pl(TN - .1, TN + 1.25, T), tx = (W - tw) / 2, ty = (uz ? H * .215 : H * .385 - th / 2) + (1 - p) * H * (uz ? .46 : .44) - Math.max(0, T - TN - 1) * 4;
  const ta = pl(TN + .2, TN + .5, T) * (1 - pl(UHOD, UHOD + .55, T));
  // след пути
  const sl = { a: new Float32Array(PUT * 3), b: new Float32Array(PUT * 3), k: new Float32Array(PUT * 4) }, gas = 1 - pl(12.5, 13.6, T);
  mr.nogi.slice(-PUT).forEach((n, i) => { const e = pl(n.t0, n.t1, T), let_ = pl(n.t0, n.t0 + .1, T) * (1 - pl(n.t1, n.t1 + .7, T)); sl.a.set(n.a, i * 3); sl.b.set(n.os, i * 3); sl.k.set([n.ug * e, T > n.t0 ? gas : 0, let_, pl(n.t1, n.t1 + .3, T)], i * 4); });
  return { t, uz, W, H, z, laF: f.la, D, U, F, R, cx, cy, sx, sy, E, tx, ty, tw, th, ta, m, L, sl, lo, arc: pl(1.2, 3.4, T), og: pl(0, .9, T), fade: pl(0, .7, T), pril: pl(UHOD + .1, 11.95, T) }; // pril: доля планеты приложения
}
export function tochka(s, la, lo) { // место города на экране; v: насколько он повёрнут к зрителю
  const p = mul(s.m, vek(la, lo)), q = s.D - p[2]; return { x: s.cx + s.F * p[0] / q, y: s.cy - s.F * p[1] / q, v: p[2] - 1 / s.D, p };
}
