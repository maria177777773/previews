// Движение камеры, солнца и надписи. Каждый кадр считается только из времени t, накопления нет: поэтому нет скачков,
// можно заморозить любой момент и вести заставку по часам звука.
import { matr, vek, mul, RAD } from './planeta.js';
export const KONEC = 10, D = 3.2;
export const zh = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), pl = (a, b, x) => { x = zh((x - a) / (b - a)); return x * x * x * (x * (x * 6 - 15) + 10); };
function put(k, t) { // гладкая кривая через опорные точки, без выбросов (монотонный кубический сплайн)
  const n = k.length; if (t <= k[0][0]) return k[0][1]; if (t >= k[n - 1][0]) return k[n - 1][1]; let i = 0; while (t > k[i + 1][0]) i++;
  const h = j => k[j + 1][0] - k[j][0], s = j => (k[j + 1][1] - k[j][1]) / h(j);
  const m = j => { if (j === 0 || j === n - 1) return 0; const a = s(j - 1), b = s(j); if (a * b <= 0) return 0; const p = 2 * h(j) + h(j - 1), q = h(j) + 2 * h(j - 1); return (p + q) / (p / a + q / b); };
  const H = h(i), x = (t - k[i][0]) / H, x2 = x * x, x3 = x2 * x; return (2 * x3 - 3 * x2 + 1) * k[i][1] + (x3 - 2 * x2 + x) * H * m(i) + (3 * x2 - 2 * x3) * k[i + 1][1] + (x3 - x2) * H * m(i + 1);
}
// final: последний вид, одинаковый для обоих вариантов
export const final = (W, H, uz) => uz ? { cx: W * .5, cy: H * .50, R: Math.min(W * .455, H * .26) } : { cx: W * .7, cy: H * .5, R: Math.min(H * .42, W * .27) };
function klyuchi(z, W, H, uz) {
  const f = final(W, H, uz);
  if (z === 1) { // край планеты сбоку
    const R = uz ? H * .74 : Math.max(H * .98, W * .56), kr = (x) => W * x - R;
    return uz ? {
      R: [[0, R * 1.03], [3.6, R], [6.4, R * 1.02], [KONEC, f.R]], cx: [[0, kr(.82)], [3.6, kr(.76)], [6.2, -W * .62], [7.0, -W * .64], [KONEC, f.cx]], cy: [[0, H * .5], [3.6, H * .5], [6.2, H * .97], [7.0, H * .98], [KONEC, f.cy]],
      la: [[0, 15], [6.6, 17], [KONEC, 14]], lo: [[0, 57], [3.6, 51], [7, 46], [KONEC, 34]], kr: [[0, 0], [7, 0], [KONEC, 0]],
      az: [[0, -2], [3.4, 1], [6.2, 37], [7.2, 40], [KONEC, 30]], nak: [[0, 176], [2, 166], [3.4, 127], [6.6, 118], [KONEC, 86]],
      sd: [[0, .93], [2.2, .975], [3.4, 1.022], [6.6, 1.05], [8.4, 1.9], [KONEC, 3]]
    } : {
      R: [[0, R * 1.03], [3.6, R], [6.4, R], [KONEC, f.R]], cx: [[0, kr(.62)], [3.4, kr(.57)], [6.2, kr(.335)], [7.0, kr(.325)], [KONEC, f.cx]], cy: [[0, H * .5], [6.8, H * .5], [KONEC, f.cy]],
      la: [[0, 15], [6.6, 17], [KONEC, 14]], lo: [[0, 57], [3.6, 51], [7, 46], [KONEC, 34]], kr: [[0, 0], [KONEC, 0]],
      az: [[0, -1], [3.4, 3], [6.4, 12], [7.4, 14], [KONEC, 26]], nak: [[0, 176], [2, 166], [3.4, 127], [6.6, 118], [KONEC, 86]],
      sd: [[0, .94], [2.2, .98], [3.4, 1.02], [6.6, 1.05], [8.4, 1.9], [KONEC, 3]]
    };
  }
  const R = uz ? H * .66 : Math.max(W * .8, H * 1.15), k = y => H * y + R; // горизонт снизу
  return {
    R: [[0, R * 1.03], [4, R], [6.6, R], [KONEC, f.R]], cx: [[0, W * .5], [6.8, W * .5], [KONEC, f.cx]], cy: [[0, k(uz ? .47 : .42)], [3.4, k(uz ? .50 : .47)], [6.2, k(uz ? .60 : .665)], [7, k(uz ? .605 : .675)], [KONEC, f.cy]],
    la: [[0, 26], [6.6, 27], [KONEC, 14]], lo: [[0, -26], [3.6, -20], [7, -12], [KONEC, 34]], kr: [[0, 46], [6.6, 44], [KONEC, 0]],
    az: [[0, 90], [6.6, 90], [KONEC, 26]], nak: [[0, 176], [2, 168], [3.5, 133], [6.6, 128], [KONEC, 86]],
    sd: [[0, .94], [2.2, .982], [3.4, 1.012], [6.6, 1.03], [8.4, 1.9], [KONEC, 3]]
  };
}
export function kadr(z, W, H, t, nd) { // nd: размеры надписи {w,h} в долях кегля
  const uz = W / H < .8, k = klyuchi(z, W, H, uz), g = n => put(k[n], Math.min(t, KONEC)), R = g('R'), cx = g('cx'), cy = g('cy'), az = g('az') * RAD, na = g('nak') * RAD, sd = g('sd');
  const posle = Math.max(0, t - KONEC), kach = posle ? 5 * Math.sin(posle * .16) * pl(0, 4, posle) : 0, U = Math.min(H, W * 1.35), F = R * Math.sqrt(D * D - 1);
  const rs = .019 * U, sx = cx + Math.cos(az) * R * sd, sy = cy - Math.sin(az) * R * sd, E = pl(-rs * .9, rs * 1.6, R * (sd - 1)) * (1 - pl(7.5, 9.4, t));
  let tw, th, tx, ty, kg;
  if (z === 1) {
    if (uz) { kg = W * .92 / nd.w; tw = nd.w * kg; th = nd.h * kg; const p = pl(3.9, 6.3, t); tx = W * .04 + (p - 1) * W * .55 + (t > 6 ? (t - 6) * 2 : 0); ty = H * .16 + (1 - p) * H * .42; }
    else { kg = Math.min(W * .56 / nd.w, H * .42 / nd.h); tw = nd.w * kg; th = nd.h * kg; const p = pl(3.8, 6.2, t); tx = W * .385 + (p - 1) * (tw + W * .10) + (t - 6.2) * 5 * pl(5.5, 6.5, t); ty = H * .54 - th / 2; }
  } else { kg = uz ? W * .92 / nd.w : Math.min(W * .74 / nd.w, H * .5 / nd.h); tw = nd.w * kg; th = nd.h * kg; const p = pl(3.7, 6.2, t); tx = (W - tw) / 2; ty = (uz ? H * .215 : H * .385 - th / 2) + (1 - p) * H * (uz ? .46 : .44) - Math.max(0, t - 6.2) * 4; }
  const ta = (t > 3.6 ? 1 : 0) * (1 - pl(7.2, 8.1, t));
  return { t, bl: -.25 + 1.6 * zh((t - 5.2) / 1.9), uz, W, H, D, U, F, R, cx, cy, sx, sy, E, tx, ty, tw, th, ta, m: matr(g('la'), g('lo') - kach, g('kr')), L: [Math.cos(az) * Math.sin(na), Math.sin(az) * Math.sin(na), Math.cos(na)], arc: pl(1.5, 3.6, t), og: pl(0, .9, t), fade: pl(0, .7, t) };
}
export function tochka(s, la, lo) { // место города на экране; v: насколько он повёрнут к зрителю
  const p = mul(s.m, vek(la, lo)), q = s.D - p[2]; return { x: s.cx + s.F * p[0] / q, y: s.cy - s.F * p[1] / q, v: p[2] - 1 / s.D, p };
}
