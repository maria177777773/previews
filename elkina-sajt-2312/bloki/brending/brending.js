// Блок «Примерка брендинга». Всё считается в браузере: логотип никуда не отправляется.
(function () {
'use strict';
// Движок: перекрашивает ткань на фото и кладёт на неё надпись или логотип с учётом складок.
var Mockup = (function (window) {
(function () {
  'use strict';
  var ITEMS = [
    { id: 'kreslo',   name: 'Чехол на кресло-мешок',        zone: { x: 330, y: 560, w: 230, h: 115, lh: 165, rot: -2, sy: 0.97, kx: 0 } },
    { id: 'podushka', name: 'Подушка декоративная',         zone: { x: 402, y: 400, w: 400, h: 240, rot: -1, sy: 1, kx: 0 } },
    { id: 'koktejl',  name: 'Чехол на коктейльный стол',    zone: { x: 398, y: 300, w: 158, h: 92, lh: 140, rot: 0, sy: 1, kx: 0 } },
    { id: 'stol',     name: 'Стрейч-чехол на стол',         zone: { x: 460, y: 358, w: 420, h: 95, lh: 98, rot: -8, sy: 1, kx: 0 } },
    { id: 'krug',     name: 'Наперон круглый стрейчевый',   zone: { x: 400, y: 162, w: 330, h: 190, rot: 0, sy: 0.33, kx: 0 } },
    { id: 'svis',     name: 'Наперон квадратный со свисом', zone: { x: 552, y: 316, w: 210, h: 64, lh: 84, m: [0.961, -0.276, 0, 1] } },
    { id: 'pled',     name: 'Флисовый плед',                zone: { x: 365, y: 495, w: 180, h: 64, rot: 24, sy: 1, kx: 0 } },
    { id: 'shezlong', name: 'Полотно для шезлонга',         zone: { x: 312, y: 250, w: 175, h: 95, lh: 150, rot: -1.5, sy: 0.92, kx: 18 } }
  ];
  var COLORS = [
    { id: 'biruza',  name: 'Бирюзовый', hex: null },
    { id: 'white',   name: 'Белый',     hex: '#f3f3f1' },
    { id: 'beige',   name: 'Бежевый',   hex: '#d9c4a3' },
    { id: 'grey',    name: 'Серый',     hex: '#9da1a6' },
    { id: 'graphite',name: 'Графит',    hex: '#34363a' },
    { id: 'black',   name: 'Чёрный',    hex: '#151515' },
    { id: 'choco',   name: 'Шоколадный',hex: '#4a2c21' },
    { id: 'mocha',   name: 'Мокко',     hex: '#a47864' },
    { id: 'terra',   name: 'Терракота', hex: '#c8553d' },
    { id: 'red',     name: 'Красный',   hex: '#c8292f' },
    { id: 'wine',    name: 'Бордовый',  hex: '#7b2034' },
    { id: 'orange',  name: 'Ярко-оранжевый', hex: '#ff6a00' },
    { id: 'yellow',  name: 'Жёлтый',    hex: '#f0c330' },
    { id: 'mustard', name: 'Горчичный', hex: '#c99a1e' },
    { id: 'lime',    name: 'Кислотный лайм', hex: '#c6f400' },
    { id: 'green',   name: 'Зелёный',   hex: '#13995a' },
    { id: 'emerald', name: 'Изумрудный',hex: '#0e6b50' },
    { id: 'navy',    name: 'Синий',     hex: '#22407f' },
    { id: 'electric',name: 'Электрик',  hex: '#2b4cff' },
    { id: 'sky',     name: 'Небесный',  hex: '#8ec5ee' },
    { id: 'mint',    name: 'Мятный',    hex: '#8fe3c4' },
    { id: 'sage',    name: 'Шалфей',    hex: '#9caf88' },
    { id: 'lavender',name: 'Лавандовый',hex: '#b7a3e8' },
    { id: 'violet',  name: 'Фиолетовый',hex: '#6c2bd9' },
    { id: 'fuchsia', name: 'Неоновая фуксия', hex: '#ff2d95' },
    { id: 'powder',  name: 'Пудровый',  hex: '#e8b4b8' },
    { id: 'coral',   name: 'Коралловый',hex: '#ff6f61' },
    { id: 'g-sunset', g: 'grad', name: 'Закат',    grad: ['#ff6a00', '#ff2d95'] },
    { id: 'g-peach',  g: 'grad', name: 'Персик',   grad: ['#ffd3a5', '#fd6585'] },
    { id: 'g-lemon',  g: 'grad', name: 'Лимонад',  grad: ['#c6f400', '#13995a'] },
    { id: 'g-ocean',  g: 'grad', name: 'Океан',    grad: ['#1aa3b8', '#22407f'] },
    { id: 'g-aurora', g: 'grad', name: 'Северное сияние', grad: ['#8fe3c4', '#2b4cff', '#6c2bd9'] },
    { id: 'g-berry',  g: 'grad', name: 'Ягодный',  grad: ['#ff2d95', '#6c2bd9'] },
    { id: 'g-flame',  g: 'grad', name: 'Пламя',    grad: ['#f0c330', '#ff6a00', '#c8292f'] },
    { id: 'g-pastel', g: 'grad', name: 'Пастель',  grad: ['#b7a3e8', '#e8b4b8', '#ffd3a5'] },
    { id: 'g-rainbow',g: 'grad', name: 'Радуга',   grad: ['#ff2d95', '#ff6a00', '#f0c330', '#c6f400', '#1aa3b8', '#6c2bd9'] },
    { id: 'u-leopard', g: 'pat', name: 'Кошка на работе', pat: 'foto', a: '#915c25', b: '#915c25', w: 706, meh: 0.07 },
    { id: 'u-svirl', g: 'pat', name: 'Семидесятые до утра', pat: 'foto', a: '#c97a70', b: '#c97a70', w: 706 },
    { id: 'u-lapka', g: 'pat', name: 'Лапки прочь', pat: 'foto', a: '#d86e90', b: '#d86e90', w: 353 },
    { id: 'u-zebra', g: 'pat', name: 'Не всё чёрно-белое', pat: 'foto', a: '#a29c92', b: '#a29c92', w: 706, meh: 0.055 },
    { id: 'u-shahmat', g: 'pat', name: 'Шах и поплыл', pat: 'foto', a: '#a69dac', b: '#a69dac', w: 706 },
    { id: 'u-meh', g: 'pat', name: 'Гладить можно', pat: 'foto', a: '#ede9de', b: '#ede9de', w: 706, meh: 0.1 },
    { id: 'u-bukle', g: 'pat', name: 'Петля за петлёй', pat: 'foto', a: '#c56a7e', b: '#c56a7e', w: 353, rel: 5 },
    { id: 'u-gibiskus', g: 'pat', name: 'Отпуск не кончился', pat: 'foto', a: '#c84940', b: '#c84940', w: 706 },
    { id: 'u-loskut', g: 'pat', name: 'Всё лучшее сразу', pat: 'foto', a: '#a77175', b: '#a77175', w: 706, rel: 2.5 },
    { id: 'u-yolochka', g: 'pat', name: 'Профессор в загуле', pat: 'foto', a: '#be9c81', b: '#be9c81', w: 353 },
    { id: 'u-dzhins', g: 'pat', name: 'Карманы полны', pat: 'foto', a: '#586a84', b: '#586a84', w: 706, rel: 2.5 },
    { id: 'u-polosy', g: 'pat', name: 'Шезлонг занят', pat: 'foto', a: '#ec8b88', b: '#ec8b88', w: 706 }
  ];
  var SIZE = 800;
  function hexToRgb(h) {
    var n = parseInt(h.slice(1), 16);
    return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  }
  function smooth(a, b, x) {
    var t = (x - a) / (b - a);
    t = t < 0 ? 0 : t > 1 ? 1 : t;
    return t * t * (3 - 2 * t);
  }
  function loadImage(src) {
    return new Promise(function (ok, fail) {
      var im = new Image();
      im.onload = function () { ok(im); };
      im.onerror = fail;
      im.src = src;
    });
  }
  function mix(a, b, t) { return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t]; }
  var TAU = Math.PI * 2;
  var PAT = {
    dots: function (o, A, B) {
      var P = o.p || 36, r = P * (o.r || 0.21);
      return { w: P, h: P, fn: function (u, v) {
        var d = Math.min(Math.hypot(u - P / 4, v - P / 4), Math.hypot(u - 3 * P / 4, v - 3 * P / 4));
        return d < r ? B : A;
      } };
    },
    stripes: function (o, A, B) {
      var P = o.p || 32, k = o.k || 0.5;
      return { w: P, h: P, fn: function (u) { return u < P * k ? B : A; } };
    },
    bands: function (o) {
      var list = o.bands.map(function (x) { return [hexToRgb(x[0]), x[1]]; }), W = 0;
      list.forEach(function (x) { W += x[1]; });
      return { w: W, h: W, fn: function (u) { for (var i = 0, acc = 0; i < list.length; i++) { acc += list[i][1]; if (u < acc) return list[i][0]; } return list[0][0]; } };
    },
    gingham: function (o, A, B) {
      var P = o.p || 28, M = mix(A, B, 0.5);
      return { w: P, h: P, fn: function (u, v) { var x = u < P / 2, y = v < P / 2; return x && y ? B : x || y ? M : A; } };
    },
    wave: function (o, A, B) {
      var W = 64, S = 22;
      return { w: W, h: S, fn: function (u, v) { var s = v + 4.5 * Math.sin(TAU * u / W); s = ((s % S) + S) % S; return s < S * 0.42 ? B : A; } };
    },
    zebra: function (o, A, B) {
      var P = 20, W = 80, H = 120;
      return { w: W, h: H, fn: function (u, v) {
        var s = u + 7 * Math.sin(TAU * v / H) + 3 * Math.sin(TAU * (2 * v / H + u / W));
        var t = 0.46 + 0.16 * Math.sin(TAU * (v / H + 2 * u / W));
        return ((s % P) + P) % P / P < t ? B : A;
      } };
    },
    wavychess: function (o, A, B) {
      var C = 30, T = C * 4;
      return { w: T, h: T, fn: function (u, v) {
        var x = u + 6 * Math.sin(TAU * v / T), y = v + 6 * Math.sin(TAU * u / T);
        return (Math.floor(x / C) + Math.floor(y / C)) & 1 ? B : A;
      } };
    },
    cow: function (o, A, B) {
      var W = 220, seed = 7;
      function rnd() { seed = (seed * 16807) % 2147483647; return seed / 2147483647; }
      var parts = [];
      [[40, 50], [150, 30], [100, 120], [190, 150], [35, 175], [120, 205]].forEach(function (c) {
        var n = 3 + Math.floor(rnd() * 3), base = 16 + rnd() * 12;
        for (var i = 0; i < n; i++) parts.push([c[0] + (rnd() - 0.5) * base * 1.6, c[1] + (rnd() - 0.5) * base * 1.3, base * (0.55 + rnd() * 0.5)]);
      });
      function wrap(d) { return ((d + W / 2) % W + W) % W - W / 2; }
      return { w: W, h: W, fn: function (u, v) {
        for (var i = 0; i < parts.length; i++) { var q = parts[i]; if (Math.hypot(wrap(u - q[0]), wrap(v - q[1])) < q[2]) return B; }
        return A;
      } };
    },
    daisy: function (o, A, B, Cc) {
      var P = 72, R = P * 0.21;
      function fl(u, v) {
        var r = Math.hypot(u, v); if (r > R) return null;
        if (r < R * 0.3) return Cc;
        return r < R * (0.55 + 0.45 * Math.abs(Math.cos(4 * Math.atan2(v, u)))) ? B : null;
      }
      return { w: P, h: P, fn: function (u, v) { return fl(u - P / 4, v - P / 4) || fl(u - 3 * P / 4, v - 3 * P / 4) || A; } };
    },
    clover: function (o, A, B) {
      var P = 64, d = P * 0.1, rr = P * 0.082;
      function leaf(u, v) {
        var x = (u + v) * 0.7071, y = (v - u) * 0.7071;
        return Math.hypot(x - d, y) < rr || Math.hypot(x + d, y) < rr || Math.hypot(x, y - d) < rr || Math.hypot(x, y + d) < rr;
      }
      return { w: P, h: P, fn: function (u, v) { return leaf(u - P / 4, v - P / 4) || leaf(u - 3 * P / 4, v - 3 * P / 4) ? B : A; } };
    },
    snow: function (o, A, B) {
      var P = 64, R = o.R || 15, T = o.t || 1.1;
      function fl(u, v) {
        for (var k = 0; k < 3; k++) {
          var a = k * Math.PI / 3, c = Math.cos(a), s = Math.sin(a), d = Math.abs(-u * s + v * c), al = u * c + v * s;
          if (d < T && Math.abs(al) < R) return true;
          var m = Math.abs(al) - R * 0.55;
          if (m > 0 && m < R * 0.33 && Math.abs(d - m * 0.9) < T * 0.9) return true;
        }
        return false;
      }
      return { w: P, h: P, fn: function (u, v) { return fl(u - P / 4, v - P / 4) || fl(u - 3 * P / 4, v - 3 * P / 4) ? B : A; } };
    },
    santa: function (o, A, B) {
      var P = 120, HAT = [226, 18, 44], SKIN = [255, 208, 172], NOSE = [236, 110, 110], EYE = [34, 34, 34];
      function sa(u, v) {
        if (Math.hypot(u - 7, v + 38) < 5.2) return B;
        if (v > -14 && v < -8 && Math.abs(u) < 20 - Math.pow(v + 11, 2) * 0.3) return B;
        if (v >= -37 && v <= -14 && Math.abs(u - (v + 37) * 0.18) < (v + 37) * 0.78 + 1) return HAT;
        if (Math.hypot(u - 6, v + 3.5) < 1.9 || Math.hypot(u + 6, v + 3.5) < 1.9) return EYE;
        if (Math.hypot(u, v - 1) < 3.6) return NOSE;
        if ((Math.pow((Math.abs(u) - 6.5) / 8, 2) + Math.pow((v - 5) / 4, 2)) < 1) return B;
        if (Math.pow(u / 14, 2) + Math.pow((v + 1) / 10.5, 2) < 1 && v < 3) return SKIN;
        if (Math.pow(u / 21, 2) + Math.pow((v - 9) / 17, 2) < 1 && v > -1) return B;
        return null;
      }
      var K = 0.72;
      return { w: P, h: P, fn: function (u, v) { return sa((u - P / 4) * K, (v - P / 4) * K - 2) || sa((u - 3 * P / 4) * K, (v - 3 * P / 4) * K - 2) || A; } };
    },
    trees: function (o, A, B, Cc) {
      var P = 80;
      function tr(u, v) {
        if (Math.abs(u) < 2.6 && v > 11 && v < 16) return Cc;
        var t = [[-22, 0.4], [-14, 0.55], [-6, 0.7]];
        for (var i = 0; i < 3; i++) { var y = v - t[i][0]; if (y > 0 && y < 18 && Math.abs(u) < y * t[i][1]) return B; }
        return null;
      }
      return { w: P, h: P, fn: function (u, v) { return tr(u - P / 4, v - P / 4) || tr(u - 3 * P / 4, v - 3 * P / 4) || A; } };
    },
    deer: function (o, A, B, Cc) {
      var P = 120;
      function seg(u, v, x1, y1, x2, y2, w) {
        var dx = x2 - x1, dy = y2 - y1, t = Math.max(0, Math.min(1, ((u - x1) * dx + (v - y1) * dy) / (dx * dx + dy * dy)));
        return Math.hypot(u - x1 - t * dx, v - y1 - t * dy) < w;
      }
      function dr(u, v) {
        if (Math.hypot(u, v - 17) < 4.6) return Cc;
        if ((u * u) / 225 + ((v - 6) * (v - 6)) / 169 < 1) return B;
        for (var s = -1; s <= 1; s += 2) {
          var x = Math.abs(u) * s;
          if (((u * s - 17) * (u * s - 17)) / 49 + ((v + 4) * (v + 4)) / 16 < 1 && u * s > 0) return B;
          if (u * s > 0 && (seg(x, v, 8, -9, 20, -33, 2.4) || seg(x, v, 13, -19, 25, -22, 2) || seg(x, v, 17, -27, 10, -34, 2) || seg(x, v, 20, -33, 28, -36, 2))) return B;
        }
        return null;
      }
      return { w: P, h: P, fn: function (u, v) { return dr(u - P / 4, v - P / 4 - 2) || dr(u - 3 * P / 4, v - 3 * P / 4 - 2) || A; } };
    },
    snowman: function (o, A, B, Cc) {
      var P = 112;
      function sm(u, v) {
        if (Math.abs(u) < 6.5 && v > -29 && v < -22) return [34, 34, 34];
        if (Math.abs(u) < 9 && v >= -22 && v < -20) return [34, 34, 34];
        if (u > 3 && u < 13 && Math.abs(v + 14) < 1.8 * (13 - u) / 10 + 0.5) return Cc;
        if (Math.hypot(u, v + 13) < 7 || Math.hypot(u, v + 1) < 9 || Math.hypot(u, v - 14) < 12) return B;
        return null;
      }
      return { w: P, h: P, fn: function (u, v) { return sm(u - P / 4, v - P / 4 - 2) || sm(u - 3 * P / 4, v - 3 * P / 4 - 2) || A; } };
    }
  };
  var tileCache = {};
  function plitka(c, k) {
    var S = Math.max(2, Math.round(c.w * k)), cv = document.createElement('canvas'), g, d, s = [0, 0, 0], i;
    cv.width = cv.height = S; g = cv.getContext('2d', { willReadFrequently: true });
    g.imageSmoothingQuality = 'high'; g.drawImage(c.img, 0, 0, S, S); d = g.getImageData(0, 0, S, S).data;
    for (i = 0; i < d.length; i += 4) { s[0] += d[i]; s[1] += d[i + 1]; s[2] += d[i + 2]; }
    cv.avg = s.map(function (v) { return v / (S * S); });
    return cv;
  }
  function tile(c, k) {
    var key = c.id + '@' + k;
    if (tileCache[key]) return tileCache[key];
    var A = c.a ? hexToRgb(c.a) : null, B = c.b ? hexToRgb(c.b) : null, Cc = c.c ? hexToRgb(c.c) : null;
    if (c.pat === 'foto') return (tileCache[key] = plitka(c, k));
    var t = PAT[c.pat](c, A, B, Cc);
    var W = Math.max(2, Math.round(t.w * k)), H = Math.max(2, Math.round(t.h * k)), SS = 4;
    var cv = document.createElement('canvas'); cv.width = W; cv.height = H;
    var g = cv.getContext('2d'), id = g.createImageData(W, H), d = id.data, sum = [0, 0, 0];
    for (var y = 0; y < H; y++) for (var x = 0; x < W; x++) {
      var r = 0, gg = 0, b = 0;
      for (var sy = 0; sy < SS; sy++) for (var sx = 0; sx < SS; sx++) {
        var col = t.fn((x + (sx + 0.5) / SS) * t.w / W, (y + (sy + 0.5) / SS) * t.h / H);
        r += col[0]; gg += col[1]; b += col[2];
      }
      var q = (y * W + x) * 4, n2 = SS * SS;
      d[q] = r / n2; d[q + 1] = gg / n2; d[q + 2] = b / n2; d[q + 3] = 255;
      sum[0] += d[q]; sum[1] += d[q + 1]; sum[2] += d[q + 2];
    }
    g.putImageData(id, 0, 0);
    cv.avg = [sum[0] / (W * H), sum[1] / (W * H), sum[2] / (W * H)];
    tileCache[key] = cv;
    return cv;
  }
  function gradAvg(stops) {
    var s = [0, 0, 0];
    stops.forEach(function (h) { var c = hexToRgb(h); s[0] += c[0]; s[1] += c[1]; s[2] += c[2]; });
    return [s[0] / stops.length, s[1] / stops.length, s[2] / stops.length];
  }
  function fillGrad(g, stops, x0, y0, x1, y1) {
    var lg = g.createLinearGradient(x0, y0, x1, y1);
    stops.forEach(function (h, i) { lg.addColorStop(i / (stops.length - 1), h); });
    g.fillStyle = lg;
  }
  function zoneAngle(z) { return z.m ? Math.atan2(z.m[1], z.m[0]) : (z.rot || 0) * Math.PI / 180; }
  Mockup.tile = tile;
  Mockup.swatch = function (c, size, fallback) {
    var cv = document.createElement('canvas'); cv.width = size; cv.height = size;
    var g = cv.getContext('2d');
    if (c.grad) fillGrad(g, c.grad, 0, size, size, 0);
    else if (c.pat) {
      g.translate(size / 2, size / 2); g.rotate((c.rot || 0) * Math.PI / 180);
      g.fillStyle = g.createPattern(tile(c, size / 110), 'repeat');
      g.fillRect(-size, -size, size * 2, size * 2);
      return cv.toDataURL();
    } else g.fillStyle = c.hex || fallback || '#1aa3b8';
    g.fillRect(0, 0, size, size);
    return cv.toDataURL();
  };
  function Mockup(canvas, base) {
    this.canvas = canvas;
    canvas.width = SIZE; canvas.height = SIZE;
    this.ctx = canvas.getContext('2d', { willReadFrequently: true });
    this.base = base || 'img/';
    this.cache = {};
    this.print = document.createElement('canvas');
    this.print.width = SIZE; this.print.height = SIZE;
    this.pctx = this.print.getContext('2d', { willReadFrequently: true });
  }
  Mockup.prototype.prepare = function (id) {
    var self = this;
    if (self.cache[id]) return self.cache[id];
    self.cache[id] = loadImage(self.base + id + '.webp').then(function (im) {
      var c = document.createElement('canvas'); c.width = SIZE; c.height = SIZE;
      var x = c.getContext('2d', { willReadFrequently: true });
      x.drawImage(im, 0, 0, SIZE, SIZE);
      var d = x.getImageData(0, 0, SIZE, SIZE).data;
      var n = SIZE * SIZE, mask = new Float32Array(n), lum = new Float32Array(n);
      var hist = new Uint32Array(256), cnt = 0, rs = 0, gs = 0, bs = 0;
      for (var i = 0; i < n; i++) {
        var r = d[i * 4], g = d[i * 4 + 1], b = d[i * 4 + 2];
        var mx = Math.max(r, g, b), mn = Math.min(r, g, b);
        var s = mx ? (mx - mn) / mx : 0, h = 0;
        if (mx !== mn) {
          if (mx === r) h = 60 * (((g - b) / (mx - mn)) % 6);
          else if (mx === g) h = 60 * ((b - r) / (mx - mn) + 2);
          else h = 60 * ((r - g) / (mx - mn) + 4);
          if (h < 0) h += 360;
        }
        var hw = 1 - smooth(20, 38, Math.abs(h - 188));
        var m = hw * smooth(0.10, 0.30, s) * smooth(18, 45, mx);
        mask[i] = m;
        var L = 0.299 * r + 0.587 * g + 0.114 * b;
        lum[i] = L;
        if (m > 0.9) { hist[L | 0]++; cnt++; rs += r; gs += g; bs += b; }
      }
      var bx0 = SIZE, by0 = SIZE, bx1 = 0, by1 = 0;
      for (var yy = 0; yy < SIZE; yy += 2) for (var xx = 0; xx < SIZE; xx += 2) {
        if (mask[yy * SIZE + xx] > 0.5) { if (xx < bx0) bx0 = xx; if (xx > bx1) bx1 = xx; if (yy < by0) by0 = yy; if (yy > by1) by1 = yy; }
      }
      var acc = 0, ref = 128;
      for (var k = 0; k < 256; k++) { acc += hist[k]; if (acc >= cnt * 0.6) { ref = k; break; } }
      return { im: im, data: d, mask: mask, lum: lum, ref: Math.max(ref, 1),
               own: [rs / cnt, gs / cnt, bs / cnt], box: [bx0, by0, bx1, by1] };
    });
    self.cache[id].catch(function () { delete self.cache[id]; });
    return self.cache[id];
  };
  Mockup.prototype.texture = function (c, item, rec) {
    var key = item.id + '|' + c.id;
    this.tex = this.tex || {};
    if (this.tex[key]) return this.tex[key];
    var cv = document.createElement('canvas'); cv.width = SIZE; cv.height = SIZE;
    var g = cv.getContext('2d', { willReadFrequently: true }), z = item.zone, avg;
    if (c.grad) {
      var b = rec.box;
      fillGrad(g, c.grad, b[0], b[3], b[2], b[1]);
      g.fillRect(0, 0, SIZE, SIZE);
      avg = gradAvg(c.grad);
    } else {
      var t = tile(c, item.ps || 1);
      (item.pl || [{ m: [Math.cos(zoneAngle(z)), Math.sin(zoneAngle(z)), -Math.sin(zoneAngle(z)), Math.cos(zoneAngle(z)), z.x, z.y] }]).forEach(function (p) {
        g.save();
        if (p.k) { g.beginPath(); p.k.forEach(function (q) { g.lineTo(q[0], q[1]); }); g.clip(); }
        if (p.o) { g.beginPath(); g.ellipse(p.o[0], p.o[1], p.o[2], p.o[3], 0, 0, 7); g.clip(); }
        g.transform.apply(g, p.m);
        g.fillStyle = g.createPattern(t, 'repeat');
        g.fillRect(-SIZE * 4, -SIZE * 4, SIZE * 8, SIZE * 8);
        g.restore();
      });
      avg = t.avg;
    }
    var keys = Object.keys(this.tex);
    if (keys.length > 12) delete this.tex[keys[0]];
    return (this.tex[key] = { data: g.getImageData(0, 0, SIZE, SIZE).data, avg: avg });
  };
  function zoneTransform(g, z) {
    g.translate(z.x, z.y);
    if (z.m) { g.transform(z.m[0], z.m[1], z.m[2], z.m[3], 0, 0); return; }
    g.rotate((z.rot || 0) * Math.PI / 180);
    if (z.kx) g.transform(1, 0, Math.tan(z.kx * Math.PI / 180), 1, 0, 0);
    g.scale(1, z.sy || 1);
  }
  function fontCss(font, size) {
    font = font || { family: 'Mulish', weight: 900 };
    return font.weight + ' ' + size + 'px "' + font.family + '", Arial, sans-serif';
  }
  function fitText(ctx, text, w, h, maxLines, font) {
    var words = text.trim().split(/\s+/);
    var best = { size: 0, lines: [text] };
    function widthOf(lines, size) {
      ctx.font = fontCss(font, size);
      var m = 0;
      for (var i = 0; i < lines.length; i++) m = Math.max(m, ctx.measureText(lines[i]).width);
      return m;
    }
    var options = [[text.trim()]];
    if (words.length > 1 && maxLines !== 1) {
      for (var cut = 1; cut < words.length; cut++)
        options.push([words.slice(0, cut).join(' '), words.slice(cut).join(' ')]);
    }
    options.forEach(function (lines) {
      var lh = 1.05, maxByH = h / (lines.length * lh);
      var size = Math.min(maxByH, 400);
      var wv = widthOf(lines, size);
      if (wv > w) size = size * w / wv;
      if (size > best.size) best = { size: size, lines: lines };
    });
    return best;
  }
  Mockup.cleanLogo = function (im) {
    var maxSide = 700, sc = Math.min(1, maxSide / Math.max(im.naturalWidth || im.width, im.naturalHeight || im.height));
    var W = Math.max(1, Math.round((im.naturalWidth || im.width) * sc)), H = Math.max(1, Math.round((im.naturalHeight || im.height) * sc));
    var c = document.createElement('canvas'); c.width = W; c.height = H;
    var x = c.getContext('2d', { willReadFrequently: true });
    x.drawImage(im, 0, 0, W, H);
    var id = x.getImageData(0, 0, W, H), d = id.data, hasAlpha = false;
    for (var i = 3; i < d.length; i += 16) if (d[i] < 250) { hasAlpha = true; break; }
    if (!hasAlpha) {
      for (var j = 0; j < d.length; j += 4) {
        var mn = Math.min(d[j], d[j + 1], d[j + 2]);
        if (mn > 238) d[j + 3] = 0;
        else if (mn > 215) d[j + 3] = Math.round(255 * (238 - mn) / 23);
      }
    }
    var x0 = W, y0 = H, x1 = -1, y1 = -1;
    for (var y = 0; y < H; y++) for (var xx = 0; xx < W; xx++) {
      if (d[(y * W + xx) * 4 + 3] > 24) { if (xx < x0) x0 = xx; if (xx > x1) x1 = xx; if (y < y0) y0 = y; if (y > y1) y1 = y; }
    }
    x.putImageData(id, 0, 0);
    if (x1 < 0) return null;
    var out = document.createElement('canvas'); out.width = x1 - x0 + 1; out.height = y1 - y0 + 1;
    out.getContext('2d').drawImage(c, x0, y0, out.width, out.height, 0, 0, out.width, out.height);
    return out;
  };
  function monoAlpha(L) {
    if (L._monoA) return L._monoA;
    var W = L.width, H = L.height, d = L.getContext('2d').getImageData(0, 0, W, H).data, hist = new Array(256), tot = 0, i;
    for (i = 0; i < 256; i++) hist[i] = 0;
    for (i = 0; i < d.length; i += 4) if (d[i + 3] > 128) { hist[(0.299 * d[i] + 0.587 * d[i + 1] + 0.114 * d[i + 2]) | 0]++; tot++; }
    var sum = 0; for (i = 0; i < 256; i++) sum += i * hist[i];
    var sB = 0, wB = 0, best = -1, th = 128, m0 = 0, m1 = 0, w0 = 0;
    for (i = 0; i < 256; i++) {
      wB += hist[i]; if (!wB) continue;
      var wF = tot - wB; if (!wF) break;
      sB += i * hist[i];
      var mB = sB / wB, mF = (sum - sB) / wF, v = wB * wF * (mB - mF) * (mB - mF);
      if (v > best) { best = v; th = i; m0 = mB; m1 = mF; w0 = wB / tot; }
    }
    var opaque = 0; for (i = 3; i < d.length; i += 4) if (d[i] >= 250) opaque++;
    var split = tot > 0 && opaque / (W * H) > 0.6 && m1 - m0 > 70 && w0 > 0.04 && w0 < 0.96;
    var c = document.createElement('canvas'); c.width = W; c.height = H;
    var cx = c.getContext('2d'), out = cx.createImageData(W, H), o = out.data;
    for (i = 0; i < d.length; i += 4) {
      var a = d[i + 3];
      if (split) {
        var lum = 0.299 * d[i] + 0.587 * d[i + 1] + 0.114 * d[i + 2];
        a = a * Math.max(0, Math.min(1, (th + 14 - lum) / 28));
      }
      o[i + 3] = a;
    }
    cx.putImageData(out, 0, 0);
    L._monoA = c;
    return c;
  }
  Mockup.monoAlpha = monoAlpha;
  Mockup.prototype.render = function (opts) {
    var self = this, item = ITEMS.filter(function (i) { return i.id === opts.item; })[0];
    var seq = self.seq = (self.seq || 0) + 1;
    return self.prepare(item.id).then(function (rec) {
      if (seq !== self.seq) return self.canvas;
      var n = SIZE * SIZE, src = rec.data, mask = rec.mask, lum = rec.lum, ref = rec.ref;
      var out = self.ctx.createImageData(SIZE, SIZE), o = out.data;
      var col = typeof opts.color === 'string' ? { hex: opts.color } : opts.color || {};
      var tx = col.grad || col.pat ? self.texture(col, item, rec) : null;
      var T = tx ? tx.avg : col.hex ? hexToRgb(col.hex) : null, td = tx ? tx.data : null;
      var tLum = T ? 0.299 * T[0] + 0.587 * T[1] + 0.114 * T[2] : 0.299 * rec.own[0] + 0.587 * rec.own[1] + 0.114 * rec.own[2];
      var lift = tLum < 90 ? 0.75 : 1.15;
      for (var i = 0; i < n; i++) {
        var p = i * 4, m = mask[i];
        if (!T || m < 0.003) { o[p] = src[p]; o[p + 1] = src[p + 1]; o[p + 2] = src[p + 2]; o[p + 3] = 255; continue; }
        var s = lum[i] / ref;
        for (var c = 0; c < 3; c++) {
          var tc = td ? td[p + c] : T[c];
          var v = s <= 1 ? tc * s : tc + (255 - tc) * Math.min(1, (s - 1) * lift);
          o[p + c] = src[p + c] * (1 - m) + v * m;
        }
        o[p + 3] = 255;
      }
      var pc = self.pctx, z = item.zone;
      pc.setTransform(1, 0, 0, 1, 0, 0);
      pc.clearRect(0, 0, SIZE, SIZE);
      var ink = opts.ink || (tLum > 150 ? '#1c1c1c' : '#ffffff');
      var inkRgb = hexToRgb(ink), inkLum = 0.299 * inkRgb[0] + 0.587 * inkRgb[1] + 0.114 * inkRgb[2];
      var edge = col.pat ? (inkLum > 150 ? '#1c1c1c' : '#ffffff') : null;
      var hasPrint = false;
      zoneTransform(pc, z);
      if (opts.logo) {
        var L = opts.logo, sc = Math.min(z.w / L.width, (z.lh || z.h) / L.height);
        var lw = L.width * sc, lh = L.height * sc;
        if (opts.mono) {
          var t = document.createElement('canvas'); t.width = L.width; t.height = L.height;
          var tx = t.getContext('2d'); tx.drawImage(monoAlpha(L), 0, 0);
          tx.globalCompositeOperation = 'source-in'; tx.fillStyle = ink; tx.fillRect(0, 0, t.width, t.height);
          L = t;
        }
        if (edge) {
          var e = document.createElement('canvas'); e.width = L.width; e.height = L.height;
          var ex = e.getContext('2d'); ex.drawImage(L, 0, 0);
          ex.globalCompositeOperation = 'source-in'; ex.fillStyle = edge; ex.fillRect(0, 0, e.width, e.height);
          var rr = Math.max(2.5, Math.min(lw, lh) * 0.035);
          for (var a = 0; a < 16; a++) pc.drawImage(e, -lw / 2 + rr * Math.cos(a * Math.PI / 8), -lh / 2 + rr * Math.sin(a * Math.PI / 8), lw, lh);
        }
        pc.drawImage(L, -lw / 2, -lh / 2, lw, lh);
        hasPrint = true;
      } else if (opts.text && opts.text.trim()) {
        var f = fitText(pc, opts.text, z.w, z.h, z.lines, opts.font);
        pc.font = fontCss(opts.font, f.size);
        pc.fillStyle = ink; pc.textAlign = 'center'; pc.textBaseline = 'middle';
        var lh2 = f.size * 1.05, y0 = -lh2 * (f.lines.length - 1) / 2;
        if (edge) {
          pc.lineJoin = 'round'; pc.lineWidth = Math.max(3, f.size * 0.18); pc.strokeStyle = edge;
          f.lines.forEach(function (ln, idx) { pc.strokeText(ln, 0, y0 + idx * lh2 + f.size * 0.04); });
        }
        f.lines.forEach(function (ln, idx) { pc.fillText(ln, 0, y0 + idx * lh2 + f.size * 0.04); });
        hasPrint = true;
      }
      if (hasPrint) {
        var pd = pc.getImageData(0, 0, SIZE, SIZE).data;
        for (var j = 0; j < n; j++) {
          var q = j * 4, a = pd[q + 3];
          if (!a) continue;
          var pa = (a / 255) * Math.min(1, mask[j] * 1.25) * 0.96;
          if (pa <= 0) continue;
          var sh = lum[j] / ref; sh = sh < 0.5 ? 0.5 : sh > 1.06 ? 1.06 : sh;
          var shade = 0.18 + 0.82 * sh;
          for (var cc = 0; cc < 3; cc++) {
            var pv = Math.min(255, pd[q + cc] * shade);
            o[q + cc] = o[q + cc] * (1 - pa) + pv * pa;
          }
        }
      }
      self.ctx.putImageData(out, 0, 0);
      self.canvas.dataset.ready = item.id;
      if (opts.debug) {
        var g = self.ctx; g.save(); zoneTransform(g, z); g.strokeStyle = '#ff0040'; g.lineWidth = 3; g.strokeRect(-z.w / 2, -z.h / 2, z.w, z.h); g.restore();
      }
      return self.canvas;
    });
  };
  Mockup.FONTS = [
    { name: 'Строгий',    family: 'Mulish',           weight: 900 },
    { name: 'Классика',   family: 'Playfair Display', weight: 700 },
    { name: 'Рукописный', family: 'Caveat',           weight: 700 },
    { name: 'Широкий',    family: 'Unbounded',        weight: 700 },
    { name: 'Узкий',      family: 'Oswald',           weight: 600 },
    { name: 'Мягкий',     family: 'Comfortaa',        weight: 700 },
    { name: 'Ультра',     family: 'Science Gothic',   weight: 900 },
    { name: 'Ретро',      family: 'Lobster',          weight: 400 }
  ];
  Mockup.logoColor = function (L) {
    var d = L.getContext('2d').getImageData(0, 0, L.width, L.height).data, bins = [], dark = [0, 0, 0, 0], all = 0;
    for (var i = 0; i < d.length; i += 16) {
      if (d[i + 3] < 160) continue;
      var r = d[i], g = d[i + 1], b = d[i + 2], mx = Math.max(r, g, b), mn = Math.min(r, g, b); all++;
      if (mx < 1 || (mx - mn) / mx < 0.35 || mx < 50) { if (mx < 120) { dark[0] += r; dark[1] += g; dark[2] += b; dark[3]++; } continue; }
      var h = mx === r ? ((g - b) / (mx - mn) + 6) % 6 : mx === g ? (b - r) / (mx - mn) + 2 : (r - g) / (mx - mn) + 4;
      var k = Math.floor(h * 4) % 24;
      bins[k] = bins[k] || [0, 0, 0, 0]; bins[k][0] += r; bins[k][1] += g; bins[k][2] += b; bins[k][3]++;
    }
    var best = null; bins.forEach(function (x) { if (x && (!best || x[3] > best[3])) best = x; });
    var c = best && best[3] > all * 0.08 ? best : dark[3] ? dark : null;
    if (!c) return null;
    function h2(v) { v = Math.round(v / c[3]); return (v < 16 ? '0' : '') + v.toString(16); }
    return '#' + h2(c[0]) + h2(c[1]) + h2(c[2]);
  };
  Mockup.brandPairs = function (hex) {
    var B = hexToRgb(hex), lum = 0.299 * B[0] + 0.587 * B[1] + 0.114 * B[2];
    function nearest(t, skip) {
      var best = null, bd = 1e9;
      COLORS.forEach(function (c) {
        if (!c.hex || skip.indexOf(c.id) >= 0) return;
        var x = hexToRgb(c.hex), dd = (x[0] - t[0]) * (x[0] - t[0]) + (x[1] - t[1]) * (x[1] - t[1]) + (x[2] - t[2]) * (x[2] - t[2]);
        if (dd < bd) { bd = dd; best = c.id; }
      });
      return best;
    }
    var own = nearest(B, ['white', 'black']), tint = nearest(mix(B, [255, 255, 255], 0.62), ['white', own]);
    var ownLum = (function (c) { var x = hexToRgb(COLORS.filter(function (y) { return y.id === c; })[0].hex); return 0.299 * x[0] + 0.587 * x[1] + 0.114 * x[2]; })(own);
    return [
      { color: 'white', ink: hex, inkName: 'цветом логотипа' },
      { color: own, ink: ownLum > 150 ? '#111111' : '#ffffff', inkName: ownLum > 150 ? 'чёрным' : 'белым' },
      lum > 70 ? { color: 'black', ink: hex, inkName: 'цветом логотипа' } : { color: 'beige', ink: hex, inkName: 'цветом логотипа' },
      { color: tint, ink: hex, inkName: 'цветом логотипа' }
    ];
  };
  Mockup.PAIRS = [
    { color: 'lime',     ink: '#6c2bd9', inkName: 'фиолетовым' },
    { color: 'fuchsia',  ink: '#c6f400', inkName: 'кислотным лаймом' },
    { color: 'g-sunset', ink: '#ffffff', inkName: 'белым' },
    { color: 'electric', ink: '#c6f400', inkName: 'кислотным лаймом' },
    { color: 'g-aurora', ink: '#ffffff', inkName: 'белым' },
    { color: 'black',    ink: '#ff2d95', inkName: 'неоновой фуксией' },
    { color: 'orange',   ink: '#2b4cff', inkName: 'электриком' },
    { color: 'g-berry',  ink: '#c6f400', inkName: 'кислотным лаймом' }
  ];
  Mockup.fontCss = fontCss;
  Mockup.ITEMS = ITEMS;
  Mockup.SHORT = { kreslo: 'Кресло-мешок', podushka: 'Подушка', koktejl: 'Коктейльный стол', stol: 'Стол', krug: 'Круглый наперон', svis: 'Наперон со свисом', shezlong: 'Шезлонг', pled: 'Плед' };
  Mockup.COLORS = COLORS;
  Mockup.loadImage = loadImage;
  window.Mockup = Mockup;
})();
return window.Mockup;
})({});

var sek = document.getElementById('brending');
if (!sek) return;
var $ = function (s) { return sek.querySelector(s); };
var baza = sek.dataset.img || 'img/';
var tiho = matchMedia('(prefers-reduced-motion:reduce)');
var FONY = { sinij: '#2430e8', fiolet: '#5a1fd6', malina: '#d0105a' };
var RAMKI = { kreslo: [82, 104, 717, 689], podushka: [87, 105, 711, 694], koktejl: [207, 104, 592, 693], stol: [72, 229, 726, 570],
  krug: [141, 105, 657, 694], svis: [73, 161, 726, 636], pled: [73, 201, 726, 596], shezlong: [144, 105, 654, 693] };
var SHRIFTY = Mockup.FONTS.map(function (f) { return { name: f.name, family: 'br-' + f.family, weight: f.weight }; });
// у каждого изделия свой ровный цвет, без градиентов и узоров: ряд из восьми вещей не пестрит
var vid = {
  kreslo: { c: 'fuchsia', ink: null }, podushka: { c: 'beige', ink: null }, koktejl: { c: 'coral', ink: null },
  stol: { c: 'sky', ink: null }, krug: { c: 'yellow', ink: null }, svis: { c: 'mint', ink: null },
  pled: { c: 'lavender', ink: null }, shezlong: { c: 'orange', ink: null }
};
// как узор лежит на изделии: ps крупность, pl плоскости (k контур или o овал, m наклон ткани), zone место надписи
var LEZHIT = {
  podushka: { ps: 0.8 },
  koktejl: { ps: 0.62, pl: [{ m: [1, 0, 0, 1, 398, 300] }, { o: [399, 133, 194, 30], m: [1, 0, 0, 0.22, 398, 133] }] },
  stol: { ps: 0.5, pl: [{ m: [0.988, -0.153, 0, 1, 460, 358] }, { k: [[0, 230], [212, 336], [200, 800], [0, 800]], m: [0.75, 0.28, 0, 1, 140, 400] },
    { k: [[60, 284], [580, 220], [740, 253], [212, 336]], m: [0.988, -0.153, 0.62, 0.23, 400, 280] }] },
  krug: { ps: 0.5, zone: { x: 400, y: 162, w: 280, h: 165, sy: 0.33 }, pl: [{ m: [1, 0, 0, 0.36, 400, 162] }] },
  svis: { ps: 0.6, zone: { x: 552, y: 316, w: 250, h: 84, lh: 92, m: [0.961, -0.276, 0, 1] }, pl: [{ m: [0.961, -0.276, 0, 1, 552, 316] }, { k: [[0, 100], [394, 304], [394, 800], [0, 800]], m: [0.961, 0.276, 0, 1, 240, 320] },
    { k: [[108, 222], [406, 150], [700, 222], [394, 304]], m: [0.961, -0.256, 0.9, 0.258, 400, 228] }] },
  pled: { ps: 0.55, zone: { x: 352, y: 408, w: 270, h: 130, rot: 24 }, pl: [{ m: [0.914, 0.407, -0.5, 0.8, 365, 420] }] },
  shezlong: { ps: 0.62, pl: [{ m: [1, -0.026, 0.3, 0.95, 312, 250] }] }
};
Mockup.ITEMS.forEach(function (i) { for (var k in LEZHIT[i.id]) i[k] = LEZHIT[i.id][k]; });
Mockup.COLORS.splice(Mockup.COLORS.findIndex(function (c) { return c.id === 'g-rainbow'; }), 0, { id: 'g-nebo', g: 'grad', name: 'Голубое небо', grad: ['#18e0ff', '#2b6bff'] });
var UZORY = Mockup.COLORS.filter(function (c) { return c.g === 'pat'; }).map(function (c) { return c.id; });
var sost = { izd: 'kreslo', shrift: 0, tekst: '', logo: null, odnim: false };

var slovo = $('.br-slovo'), pole = $('.br-pole'), znak = $('.br-znak'), scena = $('.br-scena'), holst = $('.br-holst');
var kursor = $('.br-kursor'), tronuto = false;
var fajl = $('.br-fajl'), stat = $('.br-status'), perekl = $('.br-odnim'), galka = perekl.querySelector('input');
var PODSKAZKA = stat.textContent, NA_MESTE = 'Логотип на месте. Он остаётся в\u00a0вашем браузере.';
sost.tekst = pole.value;

function tkan(id) { return Mockup.COLORS.filter(function (c) { return c.id === id; })[0]; }
// плитка узора подгружается, когда понадобилась
function fotoUzora(c) { return baza + c.id.replace('u-', 'uzor-') + '.webp'; }
function gotovaTkan(id) {
  var c = tkan(vid[id].c);
  return !c.pat || c.img ? Promise.resolve() : Mockup.loadImage(fotoUzora(c)).then(function (i) { c.img = i; });
}
// в ленте изделия мелкие: им хватает маленькой плитки, большая грузится только при выборе
function melkaya(id) {
  var c = opcii(id, true).color;
  if (!c.pat) return Promise.resolve(c);
  if (!c.m) c.m = Mockup.loadImage(fotoUzora(c).replace('.webp', '-m.webp')).then(function (i) { return Object.assign({}, c, { id: c.id + '-m', img: i }); });
  c.m.catch(function () { c.m = null; });
  return c.m;
}
function rgb(h) { var n = parseInt(h.slice(1), 16); return [n >> 16 & 255, n >> 8 & 255, n & 255]; }
function sred(c) {
  var s = c.grad ? c.grad.map(function (h) { return [h, 1]; }) : c.bands ? c.bands : c.a ? [[c.a, 3], [c.b, 2]] : [[c.hex || '#1aa3b8', 1]];
  var o = [0, 0, 0], w = 0;
  s.forEach(function (x) { var q = rgb(x[0]); w += x[1]; for (var i = 0; i < 3; i++) o[i] += q[i] * x[1]; });
  return o.map(function (v) { return v / w; });
}
// фон спорит с тканью: на красном изделии синий, на зелёном фиолетовый, на синем малиновый
function fonDlya(c) {
  var q = sred(c), mx = Math.max.apply(0, q), mn = Math.min.apply(0, q), d = mx - mn, h;
  if (d < 38) return q[1] > 110 ? FONY.sinij : FONY.malina;
  h = 60 * (mx === q[0] ? ((q[1] - q[2]) / d + 6) % 6 : mx === q[1] ? (q[2] - q[0]) / d + 2 : (q[0] - q[1]) / d + 4);
  return h >= 45 && h < 192 ? FONY.fiolet : h >= 192 && h < 278 ? FONY.malina : FONY.sinij;
}

// ---- огромное слово ----
var zamer = document.createElement('canvas').getContext('2d');
var MEZH = 0.94;
// раскладывает название по строкам; rvat: слово длиннее строки делится по буквам, как это делает браузер
function stroki(slova, sh, pr, W, razmer, rvat) {
  var o = [], shir = 0;
  for (var i = 0; i < slova.length; i++) {
    if (o.length && (shir + pr + sh[i]) * razmer <= W) { o[o.length - 1] += ' ' + slova[i]; shir += pr + sh[i]; continue; }
    if (sh[i] * razmer <= W) { o.push(slova[i]); shir = sh[i]; continue; }
    if (!rvat) return null;
    var t = '';
    Array.from(slova[i]).forEach(function (b) {
      if (t && zamer.measureText(t + b).width / 100 * razmer > W) { o.push(t); t = b; } else t += b;
    });
    o.push(t); shir = zamer.measureText(t).width / 100;
  }
  return o;
}
function razlozhi(tekst, W, H, f) {
  var slova = tekst.trim().split(/\s+/), r = null;
  zamer.font = Mockup.fontCss(f, 100);
  var sh = slova.map(function (s) { return zamer.measureText(s).width / 100; }), pr = zamer.measureText(' ').width / 100;
  [false, true].forEach(function (rvat) {
    for (var razmer = Math.min(H / MEZH, W); !r && razmer > (rvat ? 7 : W / 20); razmer *= 0.97) {
      var o = stroki(slova, sh, pr, rvat ? W * 0.97 : W, razmer, rvat);
      if (o && o.length <= 3 && o.length * MEZH * razmer <= H) r = { razmer: razmer, stroki: o };
    }
  });
  r = r || { razmer: 7, stroki: [tekst] };
  // где на самом деле начинаются и кончаются буквы, от середины всего текста
  r.verh = 1e9; r.niz = -1e9; r.baza = [];
  r.stroki.forEach(function (t, i) {
    var m = zamer.measureText(t), k = r.razmer / 100;
    var b = (i - (r.stroki.length - 1) / 2) * r.razmer * MEZH + (m.fontBoundingBoxAscent - m.fontBoundingBoxDescent) / 2 * k;
    r.baza.push(b); r.verh = Math.min(r.verh, b - m.actualBoundingBoxAscent * k); r.niz = Math.max(r.niz, b + m.actualBoundingBoxDescent * k);
  });
  return r;
}
// изделие поднимается под самые буквы, но не закрывает их
function zahod(niz) {
  sek.style.setProperty('--br-zah', Math.round(slovo.clientHeight / 2 - niz - 6) + 'px'); risuj();
}
function pishi() {
  var f = SHRIFTY[sost.shrift], W = slovo.clientWidth, H = slovo.clientHeight;
  znak.hidden = !sost.logo; pole.parentNode.classList.toggle('br-est-logo', !!sost.logo);
  if (sost.logo) {
    var k = Math.min(window.devicePixelRatio || 1, 2), a = Mockup.monoAlpha(sost.logo), m = Math.min(W / a.width, H * 0.96 / a.height);
    znak.width = W * k; znak.height = H * k;
    siluet(znak.getContext('2d'), a, (W - a.width * m) / 2 * k, (H - a.height * m) / 2 * k, a.width * m * k, a.height * m * k);
    zahod(a.height * m / 2); return;
  }
  var r = razlozhi(sost.tekst || pole.placeholder, W * 0.955, H * 0.92, f), rz = Math.floor(r.razmer * 10) / 10;
  pole.style.fontFamily = '"' + f.family + '",Arial,sans-serif'; pole.style.fontWeight = f.weight;
  pole.style.fontSize = rz + 'px'; pole.style.height = Math.ceil(rz * (MEZH * r.stroki.length + 0.4)) + 'px';
  pole.scrollTop = 0; zahod(r.niz);
  // свой курсор стоит за последней буквой: видно, что сюда можно писать
  var posl = r.stroki[r.stroki.length - 1], n = r.stroki.length;
  zamer.font = Mockup.fontCss(f, 100);
  var pusto = !sost.tekst, sh = zamer.measureText(posl).width / 100 * rz, tol = Math.max(4, rz * 0.045);
  kursor.style.width = tol + 'px'; kursor.style.height = rz * 0.86 + 'px';
  kursor.style.left = Math.min(W - 6 - tol, W / 2 + (pusto ? -sh / 2 - tol * 2 : sh / 2 + rz * 0.05)) + 'px';
  kursor.style.top = H / 2 + (n - 1) / 2 * rz * MEZH - rz * 0.43 + 'px';
  gdeKursor();
}
// пока пишут в конце слова, виден наш крупный курсор; в середине и при выделении работает обычный
function gdeKursor() {
  var f = document.activeElement === pole, d = pole.value.length;
  var nash = !sost.logo && (!f || (pole.selectionStart === d && pole.selectionEnd === d));
  slovo.classList.toggle('br-nash', nash);
}
function siluet(g, a, x, y, w, h, cvet) {
  var t = document.createElement('canvas'); t.width = a.width; t.height = a.height;
  var q = t.getContext('2d'); q.drawImage(a, 0, 0); q.globalCompositeOperation = 'source-in'; q.fillStyle = cvet || '#fff'; q.fillRect(0, 0, t.width, t.height);
  g.imageSmoothingQuality = 'high'; g.drawImage(t, x, y, w, h);
}

// ---- предмет без белого фона ----
var maski = {};
function maska(id) {
  if (maski[id]) return maski[id];
  maski[id] = Promise.all([Mockup.loadImage(baza + id + '-a.webp'), Mockup.loadImage(baza + id + '-t.webp')]).then(function (k) {
    var c = document.createElement('canvas'); c.width = c.height = 800;
    var g = c.getContext('2d', { willReadFrequently: true }); g.drawImage(k[0], 0, 0);
    var d = g.getImageData(0, 0, 800, 800).data, al = new Uint8Array(640000), kraj = [], sosedi = [], i, x, y;
    for (i = 0; i < 640000; i++) al[i] = d[i * 4];
    for (y = -6; y <= 6; y++) for (x = -6; x <= 6; x++) if (x || y) sosedi.push([x * x + y * y, y * 800 + x]);
    sosedi.sort(function (a, b) { return a[0] - b[0]; });
    // на кромке фото белый фон подмешан в ткань: цвет берём у ближайшей точки внутри предмета
    for (y = 6; y < 794; y++) for (x = 6; x < 794; x++) {
      i = y * 800 + x;
      if (!al[i] || al[i] > 250) continue;
      for (var s = 0; s < sosedi.length; s++) if (al[i + sosedi[s][1]] > 250) { kraj.push(i, i + sosedi[s][1]); break; }
    }
    var t = document.createElement('canvas'); t.width = t.height = 400;
    var q = t.getContext('2d'); q.drawImage(k[1], 0, 0);
    var td = q.getImageData(0, 0, 400, 400), o = td.data;
    for (i = 0; i < o.length; i += 4) { o[i + 3] = o[i] < 4 ? 0 : o[i]; o[i] = 12; o[i + 1] = 6; o[i + 2] = 58; }
    q.putImageData(td, 0, 0);
    return { al: al, kraj: kraj, ten: t };
  });
  maski[id].catch(function () { delete maski[id]; });
  return maski[id];
}
function vyrezh(dv, m, kuda) {
  var im = dv.ctx.getImageData(0, 0, 800, 800), d = im.data, i, p, q;
  for (i = 0; i < m.kraj.length; i += 2) { p = m.kraj[i] * 4; q = m.kraj[i + 1] * 4; d[p] = d[q]; d[p + 1] = d[q + 1]; d[p + 2] = d[q + 2]; }
  for (i = 0; i < 640000; i++) d[i * 4 + 3] = m.al[i];
  kuda.getContext('2d').putImageData(im, 0, 0);
}
// кладёт предмет в прямоугольник x, y, w, h: целиком, по центру, снизу
function polozhi(g, vyrez, m, id, x, y, w, h, vniz) {
  var r = RAMKI[id], k = Math.min(w / (r[2] - r[0]), h / (r[3] - r[1]));
  var X = x + (w - (r[2] - r[0]) * k) / 2 - r[0] * k, Y = y + (h - (r[3] - r[1]) * k) * (vniz || 0.5) - r[1] * k;
  g.imageSmoothingEnabled = true; g.imageSmoothingQuality = 'high';
  g.drawImage(m.ten, X, Y, 800 * k, 800 * k); g.drawImage(vyrez, X, Y, 800 * k, 800 * k);
}
// ---- пуф: 3D-модель, надпись лежит на ткани по развёртке каждой стенки ----
// Модель «Bean Bag», автор Pixion, https://sketchfab.com/3d-models/bean-bag-2461c404fef444e186403b72e2d73c4d
// Лицензия CC BY 4.0, https://creativecommons.org/licenses/by/4.0/ Изменения: упрощена сетка, посчитано затенение, своя окраска и печать.
var PECH = [3, 1.5];                       // поле печати на стенке, в единицах развёртки
function Puf(baza) {
  var cv = document.createElement('canvas'), gl = cv.getContext('webgl', { alpha: true, antialias: true, premultipliedAlpha: true });
  if (!gl || !gl.getExtension('OES_standard_derivatives')) return null;
  var self = this, an = gl.getExtension('EXT_texture_filter_anisotropic'), n = 0, prog, progM, pol, buf, ram, mesto = {}, tex = {};
  cv.width = cv.height = 4;
  self.cv = cv; self.ugol = 0; self.zhiv = false; self.per = 1; self.sloi = 14;
  cv.addEventListener('webglcontextlost', function (e) { e.preventDefault(); self.zhiv = false; });
  cv.addEventListener('webglcontextrestored', function () { pusk(); if (self.vernut) self.vernut(); });
  var OBSH = 'uniform mat4 M;uniform mat3 R;uniform vec4 F;';
  // ворс: сетка рисуется слоями, каждый слой чуть дальше от ткани, на нём остаются только волоски
  var VS = 'attribute vec4 p;attribute vec3 n;attribute vec2 u;attribute vec4 s;uniform float sl,dl,per;uniform vec2 rost;' + OBSH +
    'varying vec3 N,V;varying vec2 U;varying vec4 S;varying float B,Y;' +
    'void main(){vec3 q=p.xyz/20000.;U=u/5000.;S=s/127.;B=p.w;Y=(q.y+.94)/1.6;float o=mix(rost.x,rost.y,1.-smoothstep(per-.16,per,Y));q+=(normalize(n)*sl-vec3(0.,.45*sl*sl,0.))*dl*o;q.y=max(q.y,-.94);N=R*n;vec4 c=M*vec4(q,1.);V=vec3(0.,0.,6.4)-vec3(c.x,c.y,c.z);' +
    'float w=6.4-c.z;gl_Position=vec4(c.x*F.x+F.z*w,c.y*F.y+F.w*w,(w-6.4)*.2*w,w);}';
  var FS = '#extension GL_OES_standard_derivatives:enable\nprecision highp float;uniform mat3 R;uniform sampler2D tk,rl,cv,cs,pc,vo;uniform float vid,vid2,per,rel,sl,dl;uniform vec2 pole,rost;' +
    'varying vec3 N,V;varying vec2 U;varying vec4 S;varying float B,Y;' +
    'vec3 lin(vec3 c){return pow(c,vec3(2.2));}' +
    'vec3 kr(sampler2D t,float w,vec2 u){return lin(w<.5?texture2D(t,vec2(.5,clamp(Y,.02,.98))).rgb:texture2D(t,u/3.7+.5).rgb);}' +
    // новая ткань поднимается снизу волной
    'float nov(){return 1.-smoothstep(per-.05,per,Y+.03*sin(U.x*5.));}' +
    'vec3 krasit(vec2 u){float m=nov();vec3 c=m<.99?kr(cs,vid2,u):vec3(0.);if(m>.01)c=mix(c,kr(cv,vid,u),m);' +
    'vec2 w=(u-vec2(0.,.07))/pole+.5;if(B>.5&&w.x>0.&&w.x<1.&&w.y>0.&&w.y<1.){vec4 t=texture2D(pc,w);c=mix(c,lin(t.rgb/max(t.a,.004)),t.a);}return c;}' +
    'vec3 svet(vec3 c,vec3 n,vec3 v,float mg){vec3 L=normalize(vec3(-.5,.78,.72)),L2=normalize(vec3(.9,.25,.55));' +
    'float ao=clamp(S.x*1.9,0.,1.);ao=mix(ao*ao,ao,.45);' +
    'vec3 lo=L*R,l2=L2*R;float t1=clamp((S.x+dot(S.yzw,lo))*1.15-.12,0.,1.),t2=clamp(S.x+dot(S.yzw,l2),0.,1.);' +
    'float d=max(dot(n,L)*(.88-mg)+.12+mg,0.)*t1,e=max(dot(n,L2),0.)*t2,k=pow(1.-max(dot(n,v),0.),3.);' +
    'vec3 o=c*(vec3(.30,.31,.36)*ao*(.72+.28*n.y)+vec3(1.02,.98,.93)*d+vec3(.20,.21,.27)*e)+(c*.5+.03)*k*(.28+mg)*ao;' +
    'return mix(o,1.-exp(-o*1.25),smoothstep(.55,1.3,max(o.r,max(o.g,o.b))));}' +
    '\n#ifdef MEH\n' +
    // волосок сходит к кончику, у корня темнее, прядь ложится вниз и чуть в сторону
    'void main(){vec4 p=texture2D(vo,U*.45);vec2 u=U+vec2((p.b-.5)*1.3,.75)*dl*sl*sl;' +
    'vec4 t=texture2D(vo,u*1.7);float h=t.r*(.62+.6*p.b),a=smoothstep(sl-.02,sl+.13,h);if(a<.04)discard;' +
    'vec3 n=normalize(N),v=normalize(V);n=normalize(n+vec3((p.b-.5)*.9,(t.g-.5)*.35,0.));' +
    'vec3 c=krasit(u)*(.8+.45*t.g)*mix(.42,1.16,smoothstep(0.,.75,sl));' +
    'vec3 o=svet(c,n,v,.16);gl_FragColor=vec4(pow(clamp(o,0.,1.),vec3(1./2.2))*a,a);}' +
    '\n#else\n' +
    'void main(){vec3 n=normalize(N),v=normalize(V);float m=nov(),mh=mix(rost.x,rost.y,m);' +
    'vec3 px=dFdx(V),py=dFdy(V);vec2 ux=dFdx(U),uy=dFdy(U);vec3 a=cross(py,n),b=cross(n,px);' +
    'vec3 T=a*ux.x+b*uy.x,K=a*ux.y+b*uy.y;float q=inversesqrt(max(max(dot(T,T),dot(K,K)),1e-12));' +
    'vec3 r=texture2D(rl,U*1.5).xyz*2.-1.;' +
    // рельеф узора: петли, стёжка и швы ловят свет
    'if(rel>0.&&m>.5){vec2 g=U/3.7+.5;const vec3 l=vec3(.3,.59,.11);const float e=.0022;float z=dot(texture2D(cv,g).rgb,l);' +
    'r.xy+=vec2(dot(texture2D(cv,g+vec2(e,0.)).rgb,l)-z,dot(texture2D(cv,g+vec2(0.,e)).rgb,l)-z)*rel;}' +
    'n=normalize(n-(T*r.x+K*r.y)*q*.38*(1.-mh));' +
    'vec3 c=krasit(U);float f=texture2D(tk,U*.42).g;' +
    'c*=mix(.82+.36*f/.62,.4,mh);' +
    'gl_FragColor=vec4(pow(clamp(svet(c,n,v,0.),0.,1.),vec3(1./2.2)),1.);}' +
    '\n#endif\n';
  // мягкая тень на полу под пуфом
  var VP = 'attribute vec2 p;' + OBSH + 'varying vec2 X;varying vec3 E;void main(){X=p;vec4 c=M*vec4(p.x,-.935,p.y,1.);float w=6.4-c.z;gl_Position=vec4(c.x*F.x+F.z*w,c.y*F.y+F.w*w,.0,w);E=gl_Position.xyw;}';
  var FP = 'precision highp float;varying vec2 X;varying vec3 E;void main(){vec2 e=E.xy/E.z;vec2 d=abs(X)-.72;float r=length(max(d,0.));float a=.62*pow(clamp(1.-r/.95,0.,1.),2.2);a*=(1.-smoothstep(.8,.99,abs(e.x)))*smoothstep(-.99,-.86,e.y);gl_FragColor=vec4(vec3(.04,.02,.2)*a,a);}';
  function sh(t, s) { var o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); if (!gl.getShaderParameter(o, gl.COMPILE_STATUS) && !gl.isContextLost()) throw Error(gl.getShaderInfoLog(o)); return o; }
  function pr(v, f, at) {
    var o = gl.createProgram(); gl.attachShader(o, sh(gl.VERTEX_SHADER, v)); gl.attachShader(o, sh(gl.FRAGMENT_SHADER, f));
    at.forEach(function (x, i) { gl.bindAttribLocation(o, i, x); }); gl.linkProgram(o);
    var u = {}; ['M', 'R', 'F', 'tk', 'rl', 'cv', 'pc', 'vid', 'pole', 'cs', 'vo', 'vid2', 'per', 'rel', 'sl', 'dl', 'rost'].forEach(function (x) { u[x] = gl.getUniformLocation(o, x); });
    return { o: o, u: u };
  }
  var MESTA = { tk: 0, rl: 1, cv: 2, pc: 3, cs: 4, vo: 5 }, OSI = ['p', 'n', 'u', 's'];
  function tx(imya, ist, povtor) {
    var i = MESTA[imya];
    if (!tex[imya]) tex[imya] = gl.createTexture();
    gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, tex[imya]);
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, imya === 'pc');
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, ist); gl.generateMipmap(gl.TEXTURE_2D);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
    [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T].forEach(function (w) { gl.texParameteri(gl.TEXTURE_2D, w, povtor ? gl.REPEAT : gl.CLAMP_TO_EDGE); });
    if (an) gl.texParameteri(gl.TEXTURE_2D, an.TEXTURE_MAX_ANISOTROPY_EXT, Math.min(8, gl.getParameter(an.MAX_TEXTURE_MAX_ANISOTROPY_EXT)));
  }
  var dan;
  function pusk() {
    tex = {}; var m = new DataView(dan[0]).getUint32(0, true); n = new DataView(dan[0]).getUint32(4, true);
    prog = pr(VS, FS, OSI); progM = null; mesto = {}; self.per = 1; pol = pr(VP, FP, ['p']);
    buf = [gl.createBuffer(), gl.createBuffer(), gl.createBuffer(), m];
    gl.bindBuffer(gl.ARRAY_BUFFER, buf[0]); gl.bufferData(gl.ARRAY_BUFFER, new Uint8Array(dan[0], 8, m * 20), gl.STATIC_DRAW);
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, buf[1]); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(dan[0], 8 + m * 20, n), gl.STATIC_DRAW);
    gl.bindBuffer(gl.ARRAY_BUFFER, buf[2]); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1.8, -1.8, 1.8, -1.8, -1.8, 1.8, 1.8, 1.8]), gl.STATIC_DRAW);
    tx('tk', dan[1], true); tx('rl', dan[2], true);
    self.zhiv = true;
  }
  function mat(a) {
    var c = Math.cos(a), s = Math.sin(a), t = 0.2, C = Math.cos(t), S = Math.sin(t);
    return [c, S * s, -C * s, 0, C, S, s, -S * c, C * c];
  }
  // рамка пуфа на экране за полный оборот: он не прыгает и не режется ни под каким углом
  function ramka() {
    var m = new DataView(dan[0]).getUint32(0, true), P = new Int16Array(dan[0], 8, m * 4), r = [9, 9, -9, -9];
    for (var k = 0; k < 24; k++) for (var i = 0, R = mat(k * Math.PI / 12); i < m; i += 7) {
      var x = P[i * 4] / 20000, y = P[i * 4 + 1] / 20000, z = P[i * 4 + 2] / 20000, w = 6.4 - (R[2] * x + R[5] * y + R[8] * z);
      var X = (R[0] * x + R[3] * y + R[6] * z) / w, Y = (R[1] * x + R[4] * y + R[7] * z) / w;
      r = [Math.min(r[0], X), Math.min(r[1], Y), Math.max(r[2], X), Math.max(r[3], Y)];
    }
    var q = Math.max(-r[0], r[2]); ram = [q, r[1], r[3]]; self.otn = (r[3] - r[1]) * 1.07 / (q * 2.12);
  }
  self.gotov = Promise.all([fetch(baza + 'puf.bin').then(function (r) { if (!r.ok) throw Error('puf'); return r.arrayBuffer(); }),
    Mockup.loadImage(baza + 'puf-tkan.webp'), Mockup.loadImage(baza + 'puf-rel.webp')]).then(function (d) { dan = d; ramka(); pusk(); });

  // карта ворса: высота волоска, его оттенок и завиток пряди. Считается один раз, когда выбран мех
  function vorsinki() {
    var S = 512, c = document.createElement('canvas'), z = 7, g, im, d, i, x, y, r, zr = function () { z = (z * 16807) % 2147483647; return z / 2147483647; };
    c.width = c.height = S; g = c.getContext('2d'); im = g.createImageData(S, S); d = im.data;
    var vol = []; for (i = 0; i < 7; i++) vol.push([Math.round(zr() * 6 - 3), Math.round(zr() * 6 - 3) || 2, zr() * 6.28]);
    for (i = 0, y = 0; y < S; y++) for (x = 0; x < S; x++, i += 4) {
      for (var v = 0, j = 0; j < 7; j++) v += Math.sin((x * vol[j][0] + y * vol[j][1]) / S * 6.2832 + vol[j][2]);
      d[i + 2] = Math.max(0, Math.min(255, 128 + v * 34)); d[i + 3] = 255;
    }
    for (i = 0; i < 9000; i++) {
      var X = zr() * S, Y = zr() * S, vys = 0.45 + 0.55 * zr(), ton = zr() * 255; r = 3 + zr() * 2.4;
      for (y = Math.floor(Y - r); y <= Y + r; y++) for (x = Math.floor(X - r); x <= X + r; x++) {
        var h = (1 - Math.sqrt((x - X) * (x - X) + (y - Y) * (y - Y)) / r) * vys * 330, q = (((y + S) % S) * S + (x + S) % S) * 4;
        if (h > d[q]) { d[q] = Math.min(255, h); d[q + 1] = ton; }
      }
    }
    g.putImageData(im, 0, 0); return c;
  }

  // ткань: цвет, градиент снизу вверх или узор
  self.tkan = function (c) {
    if (mesto.id === c.id) return;
    self.per = mesto.id ? 0 : 1;
    var st = tex.cs; tex.cs = tex.cv; tex.cv = st; mesto.vid2 = mesto.vid; mesto.meh2 = mesto.meh; mesto.dl2 = mesto.dl;
    if (tex.cs) { gl.activeTexture(gl.TEXTURE0 + MESTA.cs); gl.bindTexture(gl.TEXTURE_2D, tex.cs); }
    mesto.id = c.id; mesto.meh = c.meh ? 1 : 0; mesto.dl = c.meh || mesto.dl2 || 0; mesto.rel = c.rel || 0;
    if (c.meh && !progM) { progM = pr(VS, FS.replace('precision', '#define MEH\nprecision'), OSI); tx('vo', vorsinki(), true); }
    var k = document.createElement('canvas'), g; k.width = k.height = c.pat ? 1024 : 64; g = k.getContext('2d');
    if (c.grad) { var l = g.createLinearGradient(0, 64, 0, 0); c.grad.forEach(function (h, i) { l.addColorStop(i / (c.grad.length - 1), h); }); g.fillStyle = l; }
    else if (c.pat) { g.translate(512, 512); g.rotate((c.rot || 0) * Math.PI / 180); g.fillStyle = g.createPattern(Mockup.tile(c, 1.45), 'repeat'); g.translate(-512, -512); g.fillRect(-512, -512, 2048, 2048); }
    else g.fillStyle = c.hex || '#1aa3b8';
    if (!c.pat) g.fillRect(0, 0, 64, 64);
    mesto.vid = c.pat ? 1 : 0; tx('cv', k);
  };
  self.pechat = function (k) { tx('pc', k); };
  // рисует пуф в w×h точек; картинка лежит в левом нижнем углу self.cv
  self.kadr = function (w, h, a) {
    w = Math.round(w); h = Math.round(h);
    if (cv.width < w || cv.height < h) { cv.width = Math.max(cv.width, w); cv.height = Math.max(cv.height, h); }
    gl.viewport(0, 0, w, h); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    var R = mat(a), M = [R[0], R[1], R[2], 0, R[3], R[4], R[5], 0, R[6], R[7], R[8], 0, 0, 0, 0, 1];
    var m = Math.min(w / (ram[0] * 2.12), h / ((ram[2] - ram[1]) * 1.07)), fx = 2 * m / w, fy = 2 * m / h;
    var F = [fx, fy, 0, -1 + 0.4 * (h - (ram[2] - ram[1]) * m) / h - ram[1] * fy];   // пятая часть свободного места остаётся под пуфом
    var pushist = progM && (mesto.meh || (mesto.meh2 && self.per < 1));
    [pol, prog].concat(pushist ? progM : []).forEach(function (p, i) {
      gl.useProgram(p.o); gl.uniformMatrix4fv(p.u.M, false, M); if (p.u.R) gl.uniformMatrix3fv(p.u.R, false, R); gl.uniform4fv(p.u.F, F);
      for (var j = 0; j < 4; j++) gl[i || !j ? 'enableVertexAttribArray' : 'disableVertexAttribArray'](j);
      if (!i) {
        gl.disable(gl.DEPTH_TEST); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
        gl.bindBuffer(gl.ARRAY_BUFFER, buf[2]); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4); return;
      }
      gl.enable(gl.DEPTH_TEST); if (i < 2) gl.disable(gl.BLEND); else gl.enable(gl.BLEND);
      gl.bindBuffer(gl.ARRAY_BUFFER, buf[0]); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, buf[1]);
      gl.vertexAttribPointer(0, 4, gl.SHORT, false, 0, 0); gl.vertexAttribPointer(1, 3, gl.BYTE, false, 4, buf[3] * 8);
      gl.vertexAttribPointer(2, 2, gl.SHORT, false, 4, buf[3] * 12); gl.vertexAttribPointer(3, 4, gl.BYTE, false, 4, buf[3] * 16);
      gl.uniform1i(p.u.tk, 0); gl.uniform1i(p.u.rl, 1); gl.uniform1i(p.u.cv, 2); gl.uniform1i(p.u.pc, 3); gl.uniform1f(p.u.vid, mesto.vid); gl.uniform2fv(p.u.pole, PECH);
      gl.uniform1i(p.u.cs, MESTA.cs); gl.uniform1i(p.u.vo, MESTA.vo); gl.uniform1f(p.u.vid2, mesto.vid2 || 0); gl.uniform1f(p.u.per, self.per * 1.25); gl.uniform1f(p.u.rel, mesto.rel);
      gl.uniform1f(p.u.dl, mesto.dl); gl.uniform2f(p.u.rost, mesto.meh2 || 0, mesto.meh); gl.uniform1f(p.u.sl, 0);
      if (i < 2) return gl.drawElements(gl.TRIANGLES, n, gl.UNSIGNED_SHORT, 0);
      gl.depthMask(false);
      for (j = 1; j <= self.sloi; j++) { gl.uniform1f(p.u.sl, j / self.sloi); gl.drawElements(gl.TRIANGLES, n, gl.UNSIGNED_SHORT, 0); }
      gl.depthMask(true);
    });
  };
  self.polozhi = function (g, x, y, w, h, k, a) {
    self.kadr(w * k, h * k, a); var W = Math.round(w * k), H = Math.round(h * k);
    g.imageSmoothingEnabled = true; g.drawImage(cv, 0, cv.height - H, W, H, x, y, w, h);
  };
}
var puf = null, pufGotov = Promise.resolve(false), pufKl = null, vidno = true, stoit = false, inerc = 0, tyanut = null, tik = 0, bylo = 0, medl = 0, plotn = 2, UGOL0 = 0, fasDo = 0;
var LEGCHE = [[1.5, 9], [1, 7], [1, 5]], legche = 0;   // [плотность точек, слоёв меха]: шаг вниз, если кадры идут реже 40 в секунду
function naPufe(id) { return id === 'kreslo' && !!puf && puf.zhiv; }
// ткань и печать пуфа: название или логотип рисуются на отдельном прозрачном листе, лист ложится на каждую стенку
function naryad(mini) {
  var o = opcii('kreslo', mini), c = o.color, kl = [c.id, o.ink, o.text, sost.shrift, o.mono];
  if (pufKl && pufKl.logo === o.logo && pufKl.kl === kl.join('|')) return;
  pufKl = { logo: o.logo, kl: kl.join('|') };
  puf.tkan(c);
  var k = document.createElement('canvas'), g = k.getContext('2d'), W = 2048, H = 1024, s = sred(c), svet = 0.299 * s[0] + 0.587 * s[1] + 0.114 * s[2];
  k.width = W; k.height = H;
  var ink = o.ink || (svet > 150 ? '#1c1c1c' : '#ffffff'), i = rgb(ink), kont = c.pat ? (0.299 * i[0] + 0.587 * i[1] + 0.114 * i[2] > 150 ? '#1c1c1c' : '#ffffff') : null;
  if (o.logo) {
    var a = Mockup.monoAlpha(o.logo), m = Math.min(W * 0.72 / a.width, H * 0.9 / a.height), w = a.width * m, h = a.height * m, x = (W - w) / 2, y = (H - h) / 2, n;
    if (kont) for (n = 0; n < 16; n++) siluet(g, a, x + 16 * Math.cos(n * Math.PI / 8), y + 16 * Math.sin(n * Math.PI / 8), w, h, kont);
    if (o.mono) siluet(g, a, x, y, w, h, ink); else { g.imageSmoothingQuality = 'high'; g.drawImage(o.logo, x, y, w, h); }
  } else if (o.text) {
    var r = razlozhi(o.text, W * 0.76, H * 0.9, o.font), z = r.baza.length - 1, plotno = z > 1 ? 0.98 : 0.86,   // строки на ткани стоят ближе, чем на фото
      sd = H / 2 - (r.verh + r.niz - (r.baza[0] + r.baza[z]) * (1 - plotno)) / 2;
    r.baza = r.baza.map(function (b) { return b * plotno; });
    // высокие буквы не заходят за верхнюю кромку: вся надпись не выше 0.72 поля
    var vys = r.niz - r.verh - (r.baza[z] - r.baza[0]) * (1 / plotno - 1), km = Math.min(1, H * 0.72 / vys);
    r.razmer *= km; sd = H / 2 + (sd - H / 2) * km; r.baza = r.baza.map(function (b) { return b * km; });
    g.font = Mockup.fontCss(o.font, r.razmer); g.textAlign = 'center'; g.lineJoin = 'round'; g.lineWidth = r.razmer * 0.16; g.strokeStyle = kont; g.fillStyle = ink;
    if (kont) r.stroki.forEach(function (t, n) { g.strokeText(t, W / 2, sd + r.baza[n]); });
    r.stroki.forEach(function (t, n) { g.fillText(t, W / 2, sd + r.baza[n]); });
  }
  puf.pechat(k);
}
function mozhno() { return gotov && vidno && tekM && tekId === 'kreslo' && naPufe('kreslo'); }
function krutit() { if (!tik && mozhno()) { bylo = 0; tik = requestAnimationFrame(shag); } }
function shag(t) {
  tik = 0;
  if (!mozhno()) return;
  var dt = bylo ? Math.min(0.1, (t - bylo) / 1000) : 0.016, sam = stoit || t < fasDo || tiho.matches ? 0 : 0.42;
  // слабая видеокарта: рисуем в меньшей плотности
  if (bylo && legche < LEGCHE.length) { medl = t - bylo > 26 ? medl + 1 : Math.max(0, medl - 1); if (medl > 10) { var ur = LEGCHE[legche++]; plotn = ur[0]; puf.sloi = ur[1]; medl = 0; } }
  bylo = t;
  if (!tyanut) { inerc += (sam - inerc) * Math.min(1, dt * 1.8); if (tiho.matches) inerc = 0; puf.ugol += inerc * dt; }
  if (puf.per < 1) puf.per = tiho.matches ? 1 : Math.min(1, puf.per + dt / 0.9);
  risuj();
  if (t < fasDo || tyanut || Math.abs(inerc) > 0.004 || sam || puf.per < 1) tik = requestAnimationFrame(shag);
}
function list() { var c = document.createElement('canvas'); c.width = c.height = 800; return c; }

var dv, dvM, vyrez = list(), vyrezM = list(), tekM = null, tekId = '', nomer = 0, zhdu = 0, taj = 0, gotov = false;
function opcii(id, mini) {
  var v = mini && vid[id].svoj || vid[id];
  return { item: id, color: tkan(v.c), ink: v.ink, text: sost.tekst, font: SHRIFTY[sost.shrift], logo: sost.logo, mono: sost.odnim };
}
function shriftGotov() {
  var t = (sost.tekst || 'Аа') + ' Aa';
  return document.fonts && document.fonts.load ? document.fonts.load(Mockup.fontCss(SHRIFTY[sost.shrift], 40), t).catch(function () {}) : Promise.resolve();
}
function risuj() {
  if (!tekM) return;
  var na3d = naPufe(tekId), k = Math.min(window.devicePixelRatio || 1, na3d ? plotn : 2), W = holst.clientWidth, H = holst.clientHeight, pol = 40;
  if (!W) return;
  if (holst.width !== Math.round(W * k) || holst.height !== Math.round(H * k)) { holst.width = Math.round(W * k); holst.height = Math.round(H * k); }
  var g = holst.getContext('2d'); g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, holst.width, holst.height); g.setTransform(k, 0, 0, k, 0, 0);
  if (na3d) return puf.polozhi(g, 0, 0, W, H, k, puf.ugol);
  polozhi(g, vyrez, tekM, tekId, pol, 4, W - pol * 2, H - 30, 0.8);
}
// skok: предмет сменился, показываем его с прыжком
function obnovi(skok, odno, sam) {
  if (!gotov) return;
  if (stat.classList.contains('br-beda')) skazhi(sost.logo ? NA_MESTE : PODSKAZKA);
  var id = sost.izd, n = ++nomer;
  sek.style.setProperty('--br-fon', fonDlya(tkan(vid[id].c)));
  return shriftGotov().then(function () {
    if (n !== nomer) return;
    pishi();
    return Promise.all([gotovaTkan(id), id === 'kreslo' && pufGotov]).then(function () {
      return naPufe(id) ? null : Promise.all([dv.render(opcii(id)), maska(id)]);
    }).then(function (k) {
      if (n !== nomer) return;
      if (k) { vyrezh(dv, k[1], vyrez); tekM = k[1]; } else { naryad(); tekM = {}; }
      tekId = id; scena.classList.toggle('br-3d', !k); scena.tabIndex = k ? -1 : 0;
      if (skok && !k) { puf.ugol = UGOL0; inerc = 0; }
      risuj(); krutit();
      holst.setAttribute('aria-label', podpis());
      sek.dataset.gotov = n;
      if (skok && !tiho.matches && holst.animate) holst.animate([{ transform: 'translateY(26px) scale(.9)', opacity: 0.2 }, { transform: 'translateY(-10px) scale(1.03)', opacity: 1, offset: 0.55 }, { transform: 'none' }], { duration: 460, easing: 'cubic-bezier(.2,.8,.2,1)' });
      // автосмена красит только большой предмет: в ряду у вещи остаётся её цвет
      if (!sam) clearTimeout(taj), taj = setTimeout(function () { pauza(function () { miniatyury(odno); }); }, 350);
    });
  }).catch(function () { if (n === nomer) skazhi('Фото не загрузилось. Проверьте интернет и нажмите на изделие ещё раз.', true); });
}
function skoro() { if (!zhdu) zhdu = requestAnimationFrame(function () { zhdu = 0; obnovi(); }); }
function podpis() {
  var i = Mockup.ITEMS.filter(function (x) { return x.id === sost.izd; })[0];
  return i.name + ', ткань «' + tkan(vid[i.id].c).name + '», ' + (sost.logo ? 'ваш логотип' : sost.tekst ? 'надпись «' + sost.tekst + '»' : 'без надписи');
}

// ---- миниатюры: все изделия сразу с вашим брендом ----
var minN = 0, krutili = 0;
addEventListener('scroll', function () { krutili = performance.now(); }, { passive: true });
// миниатюры режутся, когда страницу не листают; если листают без остановки, каждая ждёт не дольше 1,5 с
function pauza(f) {
  var s = performance.now();
  setTimeout(function zhdi() { var t = performance.now(); if (t - krutili < 220 && t - s < 1500) setTimeout(zhdi, 80); else f(); }, 16);
}
var zhdut = {};   // какие миниатюры ещё не перерисованы
function miniatyury(odno) {
  Mockup.ITEMS.forEach(function (i) { if (!odno || i.id === odno) zhdut[i.id] = 1; });
  var n = ++minN, ocher = Object.keys(RAMKI).filter(function (id) { return zhdut[id]; });
  (function dalshe() {
    var id = ocher.shift();
    if (!id || n !== minN) { if (!id) sek.dataset.mini = n; return; }
    var c = $('.br-mini[data-id="' + id + '"] canvas'), g = c.getContext('2d');
    if (naPufe(id)) {
      return gotovaTkan(id).then(function () {
        if (n !== minN) return;
        naryad(true); g.clearRect(0, 0, c.width, c.height); c.style.background = '';
        var per = puf.per; puf.per = 1; puf.polozhi(g, 8, 8, c.width - 16, c.height - 24, 1, UGOL0); puf.per = per;
        if (vid[id].svoj) { naryad(); puf.per = 1; risuj(); }   // на сцену возвращается цвет автосмены
        delete zhdut[id]; pauza(dalshe);
      }).catch(function () { pauza(dalshe); });
    }
    melkaya(id).then(function (t) { var o = opcii(id, true); o.color = t; return Promise.all([dvM.render(o), maska(id)]); }).then(function (k) {
      if (n !== minN) return;
      vyrezh(dvM, k[1], vyrezM);
      g.clearRect(0, 0, c.width, c.height); c.style.background = '';
      polozhi(g, vyrezM, k[1], id, 16, 14, c.width - 32, c.height - 28);
      delete zhdut[id];
      pauza(dalshe);
    }).catch(function () { pauza(dalshe); });
  })();
}

// ---- палитра и ленты ----
function radio(imya, znach, nazv, klass) {
  var l = document.createElement('label'), i = document.createElement('input'), s = document.createElement('span');
  l.className = klass; l.title = nazv; i.type = 'radio'; i.name = imya; i.value = znach; s.className = 'br-chtec'; s.textContent = nazv;
  l.append(i, s); return l;
}
var GRUPPY = { cvet: function (c) { return !c.g; }, grad: function (c) { return c.g === 'grad'; }, uzor: function (c) { return c.g === 'pat'; } };
function stroj() {
  Object.keys(GRUPPY).forEach(function (g) {
    var p = $('#br-p-' + g + ' .br-obr');
    Mockup.COLORS.filter(GRUPPY[g]).forEach(function (c) {
      var l = radio('br-' + g, c.id, c.name, c.pat ? 'br-krug br-obrazec' : 'br-krug'), f = document.createElement('i');
      f.style.background = c.hex || (c.pat ? 'url(' + baza + c.id.replace('u-', 'obr-') + '.webp) center/cover' : c.g ? 'url(' + Mockup.swatch(c, 96) + ') center/cover' : '#1aa3b8');
      l.append(f); p.append(l);
    });
    p.addEventListener('change', function (e) { vid[sost.izd] = { c: e.target.value, ink: null }; sverka(); obnovi(); });
  });
  var ps = $('#br-p-shrift .br-shr');
  SHRIFTY.forEach(function (f, n) {
    var l = radio('br-shrift', n, f.name, 'br-sh'); l.lastChild.className = 'br-shi';
    l.lastChild.style.cssText = 'font-family:"' + f.family + '",Arial,sans-serif;font-weight:' + f.weight; ps.append(l);
  });
  ps.addEventListener('change', function (e) { sost.shrift = +e.target.value; if (sost.logo) kNazvaniyu(); obnovi(); });
  var len = $('.br-lenta');
  Mockup.ITEMS.forEach(function (i) {
    var l = radio('br-izd', i.id, i.name, 'br-mini'), c = document.createElement('canvas');
    c.width = 232; c.height = 208; c.setAttribute('aria-hidden', 'true'); c.style.background = 'url(' + baza + 'mini-' + i.id + '.webp) center/contain no-repeat'; l.dataset.id = i.id; l.append(c); len.append(l);
  });
  len.addEventListener('change', function (e) { izdelie(e.target.value); });
}
function vkladka(imya, fokus) {
  sek.querySelectorAll('[role=tab]').forEach(function (t) {
    var da = t.dataset.v === imya; t.setAttribute('aria-selected', da); t.tabIndex = da ? 0 : -1; if (da && fokus) t.focus();
    $('#br-p-' + t.dataset.v).hidden = !da;
  });
}
function tekVkladka() { return $('[role=tab][aria-selected=true]').dataset.v; }
// приводит палитру, подписи и ленту к состоянию
function sverka(otkryt) {
  var v = vid[sost.izd], c = tkan(v.c), g = c.g === 'grad' ? 'grad' : c.g === 'pat' ? 'uzor' : 'cvet';
  $('.br-izd').textContent = Mockup.SHORT[sost.izd]; $('.br-tkan').textContent = c.name;
  sek.querySelectorAll('.br-obr input').forEach(function (i) { i.checked = i.value === v.c; });
  sek.querySelectorAll('.br-shr input').forEach(function (i) { i.checked = +i.value === sost.shrift; });
  sek.querySelectorAll('.br-mini input').forEach(function (i) { i.checked = i.value === sost.izd; });
  perekl.hidden = !sost.logo; galka.checked = sost.odnim;
  if (otkryt && tekVkladka() !== 'shrift') vkladka(g);
  [['.br-mini', '.br-lenta'], ['.br-krug', '.br-obr']].forEach(function (p) {
    sek.querySelectorAll(p[1]).forEach(function (l) {
      var i = l.querySelector('input:checked'), e = i && i.parentNode;
      if (e && l.scrollWidth > l.clientWidth) l.scrollTo({ left: e.offsetLeft - (l.clientWidth - e.offsetWidth) / 2, behavior: tiho.matches ? 'auto' : 'smooth' });
    });
  });
}
function izdelie(id) { if (!RAMKI[id]) return; sost.izd = id; sverka(true); obnovi(true); }
function sdvig(n) {
  var s = Mockup.ITEMS.map(function (i) { return i.id; });
  izdelie(s[(s.indexOf(sost.izd) + n + s.length) % s.length]);
}

// ---- название и логотип ----
function skazhi(t, beda) { stat.textContent = t; stat.classList.toggle('br-beda', !!beda); }
function kNazvaniyu() { sost.logo = null; sost.odnim = false; skazhi(PODSKAZKA); sverka(); }
pole.addEventListener('input', function () {
  zatronuto();
  if (/[\r\n]/.test(pole.value)) pole.value = pole.value.replace(/\s*[\r\n]+\s*/g, ' ');
  sost.tekst = pole.value.replace(/\s+/g, ' ').trim(); pishi(); skoro();
});
pole.addEventListener('keydown', function (e) { if (e.key === 'Enter' && !e.isComposing) { e.preventDefault(); pole.blur(); } });

// до первой правки слово зовёт рамкой, а нажатие выделяет его целиком: печатаешь сразу своё
function zatronuto() { tronuto = true; slovo.classList.remove('br-zovet'); }
slovo.classList.add('br-zovet');
pole.addEventListener('click', function () { if (!tronuto && pole.selectionStart === pole.selectionEnd) pole.select(); gdeKursor(); });
['focus', 'blur', 'keyup', 'select'].forEach(function (s) { pole.addEventListener(s, gdeKursor); });
document.addEventListener('selectionchange', function () { if (document.activeElement === pole) gdeKursor(); });

function vzyat(f) {
  if (!f) return;
  if (!/^image\/(png|jpeg|webp)$/.test(f.type)) return skazhi('Этот файл не подойдёт. Нужна картинка PNG или JPG.', true);
  if (f.size > 25e6) return skazhi('Файл больше 25 МБ. Возьмите картинку поменьше.', true);
  var u = URL.createObjectURL(f);
  Mockup.loadImage(u).then(function (im) {
    var L = Mockup.cleanLogo(im);
    if (!L) return skazhi('Картинка пустая или совсем белая. Попробуйте другой файл.', true);
    var k = document.createElement('canvas'); k.width = L.width; k.height = L.height;
    k.getContext('2d', { willReadFrequently: true }).drawImage(L, 0, 0); L = sost.logo = k;
    var h = Mockup.logoColor(L), a = h && rgb(h), b = sred(tkan(vid[sost.izd].c));
    // логотип сливается с тканью: сразу печатаем одним контрастным цветом
    sost.odnim = !a || Math.abs(a[0] - b[0]) + Math.abs(a[1] - b[1]) + Math.abs(a[2] - b[2]) < 150;
    if (tekVkladka() === 'shrift') vkladka('cvet');
    skazhi(NA_MESTE); sverka(true); return obnovi(true);
  }, function () { skazhi('Картинка не открылась. Попробуйте сохранить её как PNG.', true); }).then(function () { URL.revokeObjectURL(u); });
}
fajl.addEventListener('change', function () { vzyat(fajl.files[0]); fajl.value = ''; });
galka.addEventListener('change', function () { sost.odnim = galka.checked; obnovi(); });
var gl = 0;
function sFajlom(e) { return e.dataTransfer && Array.prototype.indexOf.call(e.dataTransfer.types, 'Files') >= 0; }
sek.addEventListener('dragenter', function (e) { if (sFajlom(e)) { e.preventDefault(); gl++; sek.classList.add('br-tashchat'); } });
sek.addEventListener('dragover', function (e) { if (sFajlom(e)) e.preventDefault(); });
sek.addEventListener('dragleave', function (e) { if (sFajlom(e) && --gl <= 0) { gl = 0; sek.classList.remove('br-tashchat'); } });
sek.addEventListener('drop', function (e) { if (!sFajlom(e)) return; e.preventDefault(); gl = 0; sek.classList.remove('br-tashchat'); vzyat(e.dataTransfer.files[0]); });

// ---- кнопки ----
$('[data-d=nazvanie]').addEventListener('click', function () {
  if (sost.logo) { kNazvaniyu(); pishi(); obnovi(); }
  pole.focus(); pole.select();
});
$('[data-d=logotip]').addEventListener('click', function () { fajl.click(); });
function peremeshat(m) { for (var i = m.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = m[i]; m[i] = m[j]; m[j] = t; } return m; }
$('[data-d=meshaj]').addEventListener('click', function () {
  var h = sost.logo && Mockup.logoColor(sost.logo), byl = vid[sost.izd].c;
  var pary = peremeshat(Mockup.PAIRS.map(function (p) { return { c: p.color, ink: p.ink }; }).concat(UZORY.map(function (u) { return { c: u, ink: null }; })));
  if (h) pary = Mockup.brandPairs(h).map(function (p) { return { c: p.color, ink: p.ink }; }).concat(pary.slice(0, 6));
  pary = peremeshat(pary.filter(function (p) { return p.c !== byl; }));
  vid[sost.izd] = pary.shift();
  Mockup.ITEMS.forEach(function (i) { if (i.id !== sost.izd && pary.length) vid[i.id] = pary.shift(); });
  if (sost.logo) sost.odnim = true;
  else sost.shrift = (sost.shrift + 1 + Math.floor(Math.random() * (SHRIFTY.length - 1))) % SHRIFTY.length;
  sverka(true); obnovi(true);
});
function kartinka() {
  if (puf) puf.per = 1;
  var c = document.createElement('canvas'), g = c.getContext('2d'), S = 1600; c.width = c.height = S;
  g.fillStyle = fonDlya(tkan(vid[sost.izd].c)); g.fillRect(0, 0, S, S);
  var s = g.createRadialGradient(S / 2, 980, 0, S / 2, 980, 860); s.addColorStop(0, 'rgba(255,255,255,.3)'); s.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = s; g.fillRect(0, 0, S, S);
  // название и изделие стоят друг под другом и вместе по центру картинки
  var ram = RAMKI[tekId], a, m, r, f = SHRIFTY[sost.shrift], vys = 0;
  if (sost.logo) { a = Mockup.monoAlpha(sost.logo); m = Math.min(1400 / a.width, 400 / a.height); vys = a.height * m; }
  else if (sost.tekst) { r = razlozhi(sost.tekst, 1420, 420, f); vys = r.niz - r.verh; }
  var zazor = vys ? 44 : 0, mesto = Math.min(1060, S - 180 - vys - zazor);
  var na3d = naPufe(tekId), h = Math.min(mesto, na3d ? 1400 * puf.otn : 1300 / (ram[2] - ram[0]) * (ram[3] - ram[1])), y = (S - vys - zazor - h) / 2;
  if (a) siluet(g, a, (S - a.width * m) / 2, y, a.width * m, vys);
  if (r) {
    g.font = Mockup.fontCss(f, r.razmer); g.fillStyle = '#fff'; g.textAlign = 'center';
    r.stroki.forEach(function (t, i) { g.fillText(t, S / 2, y - r.verh + r.baza[i]); });
  }
  if (na3d) puf.polozhi(g, 100, y + vys + zazor, 1400, Math.min(h + 70, S - y - vys - zazor), 1, puf.ugol);
  else polozhi(g, vyrez, tekM, tekId, 150, y + vys + zazor, 1300, h);
  return c;
}
$('[data-d=skachat]').addEventListener('click', function () {
  if (!tekM) return;
  kartinka().toBlob(function (b) {
    if (!b) return skazhi('Картинка не сохранилась. Попробуйте ещё раз.', true);
    var a = document.createElement('a'), u = URL.createObjectURL(b);
    a.href = u; a.download = 'primerka-' + tekId + '.png'; sek.append(a); a.click(); a.remove();
    setTimeout(function () { URL.revokeObjectURL(u); }, 20000);
    skazhi('Картинка сохранена в загрузки.');
  }, 'image/png');
});

// ---- вкладки, жест, наклон ----
$('[role=tablist]').addEventListener('click', function (e) { var t = e.target.closest('[role=tab]'); if (t) vkladka(t.dataset.v); });
$('[role=tablist]').addEventListener('keydown', function (e) {
  var v = ['cvet', 'grad', 'uzor', 'shrift'], i = v.indexOf(tekVkladka()), k = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: 3 }[e.key];
  if (k === undefined) return;
  e.preventDefault(); vkladka(v[(k + 4) % 4], true);
});
var start = null;
scena.addEventListener('pointerdown', function (e) {
  if (e.button) return;
  start = [e.clientX, e.clientY];
  if (tekId !== 'kreslo' || !naPufe(tekId)) return;
  tyanut = { x: e.clientX, t: e.timeStamp, v: 0, put: 0 }; inerc = 0;
  try { scena.setPointerCapture(e.pointerId); } catch (_) {}
  krutit();
});
scena.addEventListener('pointermove', function (e) {
  if (!tyanut) return;
  var d = (e.clientX - tyanut.x) * 4.4 / Math.max(320, scena.clientWidth), dt = Math.max(1, e.timeStamp - tyanut.t) / 1000;
  tyanut.v = tyanut.v * 0.6 + d / dt * 0.4; tyanut.x = e.clientX; tyanut.t = e.timeStamp; tyanut.put += Math.abs(d);
  if (tyanut.put > 0.03) hvatit();
  puf.ugol += d; krutit();
});
function otpustil(e, klik) {
  if (!tyanut) return;
  // короткое нажатие останавливает пуф и запускает снова
  if (klik && tyanut.put < 0.03) stoit = !stoit;
  else inerc = e.timeStamp - tyanut.t > 90 ? 0 : Math.max(-7, Math.min(7, tyanut.v));
  tyanut = null; krutit();
}
scena.addEventListener('keydown', function (e) {
  if (!naPufe(tekId)) return;
  if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') { stoit = true; inerc = 0; puf.ugol += e.key === 'ArrowLeft' ? -0.26 : 0.26; }
  else if (e.key === ' ') stoit = !stoit;
  else return;
  e.preventDefault(); risuj(); krutit();
});
scena.addEventListener('pointerup', function (e) {
  if (tyanut) { start = null; return otpustil(e, true); }
  if (!start) return;
  var dx = e.clientX - start[0], dy = e.clientY - start[1]; start = null;
  if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.4) sdvig(dx < 0 ? 1 : -1);
});
scena.addEventListener('pointercancel', function (e) { start = null; otpustil(e); });
if (tiho.addEventListener) tiho.addEventListener('change', krutit);
sek.addEventListener('pointermove', function (e) {
  if (e.pointerType !== 'mouse' || tiho.matches || naPufe(tekId)) return;
  var r = sek.getBoundingClientRect();
  scena.style.setProperty('--br-nx', ((e.clientX - r.left) / r.width - 0.5) * 9 + 'deg');
  scena.style.setProperty('--br-ny', ((e.clientY - r.top) / r.height - 0.5) * -6 + 'deg');
});

// ---- автосмена цвета: каждые 3 секунды, по кругу; после действий посетителя пауза 12 секунд и дальше ----
// порядок Марии 25.12: цвет, «Шезлонг занят», цвет, яркий голубой градиент, цвет, радуга
var ROVNYE = ['fuchsia', 'u-polosy', 'coral', 'g-nebo', 'yellow', 'g-rainbow'];
var KADR = 3000, PEREDYSHKA = 12000, zhdiDo = 0, proshl = 0, tajP = 0, naEkrane = false;
function zavod() {
  clearTimeout(tajP);
  if (!tiho.matches && gotov && tekM && naEkrane && !document.hidden) tajP = setTimeout(smena, Math.max(300, (proshl || Date.now()) + KADR - Date.now(), zhdiDo - Date.now()));
}
function smena() {
  if (!naEkrane || tiho.matches || document.hidden) return;
  var a = document.activeElement;
  // пока посетитель пишет название, цвет под рукой не меняем
  if (Date.now() < zhdiDo || (a && sek.contains(a) && a.matches('textarea,input:not([type=radio]):not([type=checkbox])'))) return zavod();
  var id = sost.izd; proshl = Date.now();
  vid[id] = { c: ROVNYE[(ROVNYE.indexOf(vid[id].c) + 1) % ROVNYE.length], ink: null, svoj: vid[id].svoj || vid[id] };
  sverka();
  obnovi(false, id, true).then(function () {
    if (!naPufe(id) && holst.animate) holst.animate([{ opacity: 0.4 }, { opacity: 1 }], { duration: 600, easing: 'ease-out' });
    zavod();
  });
}
function hvatit() { zhdiDo = Date.now() + PEREDYSHKA; zavod(); }
['click', 'input', 'change', 'drop'].forEach(function (s) { sek.addEventListener(s, hvatit, true); });
sek.addEventListener('keydown', function (e) { if (e.key !== 'Tab') hvatit(); }, true);
// ленту образцов листают пальцем или колесом: не выдёргиваем её из-под руки
['touchstart', 'wheel'].forEach(function (s) { sek.addEventListener(s, function (e) { if (e.target.closest && e.target.closest('.br-obr, .br-lenta')) hvatit(); }, { capture: true, passive: true }); });
document.addEventListener('visibilitychange', zavod);

function start0() {
  if (gotov) return;
  gotov = true;
  dv = new Mockup(document.createElement('canvas'), baza); dvM = new Mockup(document.createElement('canvas'), baza);
  dvM.cache = dv.cache; dvM.tex = dv.tex = {};
  try { puf = {}; if (Puf.call(puf, baza) === null) puf = null; } catch (_) { puf = null; }
  if (puf && matchMedia('(pointer:coarse)').matches) puf.sloi = 10;
  if (puf) {
    pufGotov = puf.gotov.then(function () { return true; }, function () { puf = null; return false; });
    puf.vernut = function () { pufKl = null; if (sost.izd === 'kreslo') obnovi(); };
    if ('IntersectionObserver' in window) new IntersectionObserver(function (z) { vidno = z[z.length - 1].isIntersecting; if (vidno && !fasDo) { fasDo = performance.now() + 3000; puf.ugol = UGOL0; inerc = 0; } krutit(); }).observe(scena);
  }
  stroj(); sverka(true); obnovi(true).then(zavod);
  // узор из автосмены грузится заранее, чтобы его кадр не задерживался
  ROVNYE.forEach(function (c) { c = tkan(c); if (c.pat && !c.img) Mockup.loadImage(fotoUzora(c)).then(function (i) { c.img = i; }, function () {}); });
  if ('IntersectionObserver' in window) new IntersectionObserver(function (z) { var v = z[z.length - 1].isIntersecting; if (v && !naEkrane) proshl = Date.now(); naEkrane = v; zavod(); }, { threshold: 0.25 }).observe(scena);
  else naEkrane = true;
}
pishi();
if (document.fonts && document.fonts.ready) document.fonts.ready.then(pishi);
if ('ResizeObserver' in window) new ResizeObserver(function () { pishi(); risuj(); }).observe(slovo);
if ('IntersectionObserver' in window) {
  var io = new IntersectionObserver(function (z) { if (z.some(function (x) { return x.isIntersecting; })) { io.disconnect(); start0(); } }, { rootMargin: '600px 0px' });
  io.observe(sek);
} else start0();

window.ElkinaBrending = {
  nazvanie: function (t) { kNazvaniyu(); pole.value = String(t).slice(0, 40); sost.tekst = pole.value.trim(); pishi(); return obnovi(); },
  izdelie: izdelie
};
})();
