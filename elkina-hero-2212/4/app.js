/* Кольца: приём из Prism Orbit Rings (moonshot, 21st.dev, MIT), см. LICENSE */
(function () {
  'use strict';
  var $ = function (id) { return document.getElementById(id); };
  var hero = $('hero'), scene = $('scene'), me = $('me'), orbit = $('orbit'), cap = $('cap'), txt = $('txt');
  var still = matchMedia('(prefers-reduced-motion: reduce)');
  var WORKS = [
    ['w01', 'Сайт аренды оборудования'], ['w02', 'Сайт бюро авторских книг'], ['w05', 'Примерка логотипа на мебели'],
    ['w16', 'Персональный сайт практика'], ['w06', 'Подбор персонала на события'], ['w09', 'Игра про рекламные баннеры']
  ];

  /* бегущая строка */
  (function () {
    var rows = [['Сайты', 'w07', 'w17'], ['Боты', 'w15', 'w19', 'w20'], ['ИИ и автоматизация', 'w21', 'w11'], ['Игры', 'w23', 'w24'], ['Микро-инструменты', 'w22']];
    var h = rows.map(function (r) {
      return '<span>' + r[0] + '</span>' + r.slice(1).map(function (w) { return '<img src="img/' + w + '-s.webp" srcset="img/' + w + '-s.webp 440w,img/' + w + '.webp 880w" sizes="(max-width:760px) 190px,304px" width="440" height="275" alt="" decoding="async">'; }).join('');
    }).join('');
    $('track').innerHTML = '<div class="set">' + h + '</div><div class="set" aria-hidden="true">' + h + '</div>';
    var line = $('raboty'), touch = false;
    line.addEventListener('pointerdown', function (e) { touch = e.pointerType !== 'mouse'; });
    line.addEventListener('click', function () { if (touch) line.classList.toggle('stop'); });
    if ('IntersectionObserver' in window) new IntersectionObserver(function (e) { line.classList.toggle('away', !e[0].isIntersecting); }, { rootMargin: '100px' }).observe(line);
  })();

  /* геометрия: одна на кольца, карточки и запасной вид */
  var G = {}, small = false;
  function layout() {
    var W = hero.clientWidth, H = hero.clientHeight;
    small = W <= 760;
    var P = small ? Math.min(W * 1.9, H * 0.88) : Math.min(H * 1.14, W * (W < H ? 1.24 : 0.84));
    var head = H * (small ? 0.165 : 0.18);
    G.W = W; G.H = H; G.P = P;
    G.cx = W / 2; G.cy = head + P * (0.44 - 0.147);
    G.r0 = P * 0.176 * (small ? 1.2 : 1.36);
    G.r1 = small ? Math.max(W * 0.8, G.r0 * 1.8) : Math.min(W * 0.56, H * 0.94);
    G.rc = small ? W * 0.385 : G.r0 + (G.r1 - G.r0) * 0.6;
    G.tilt = small ? 0.4 : 0.27;
    G.roll = small ? -0.13 : -0.1;
    G.cw = small ? Math.round(W * 0.235) : Math.round(Math.min(W * 0.125, H * 0.2));
    /* карточки не заходят под имя */
    G.rc = Math.max(G.r0 * 1.12, Math.min(G.rc, (txt.offsetTop - 14 - G.cy - G.cw * 0.3125) / (G.tilt + 0.05)));
    me.style.width = me.style.height = P + 'px';
    me.style.transform = 'translate(' + (G.cx - P * 0.489) + 'px,' + (head - P * 0.147) + 'px)';
    /* фигура гаснет до верха имени */
    var end = (txt.offsetTop + txt.firstElementChild.offsetHeight * (small ? 0.06 : 0.1) - head + P * 0.147) / P * 100;
    me.style.setProperty('--b', end.toFixed(1) + '%'); me.style.setProperty('--a', (end - 7).toFixed(1) + '%');
    orbit.style.setProperty('--cw', G.cw + 'px');
    var ry = G.r1 * (G.tilt + 0.04) + G.r1 * 0.17 + 70;
    G.top = Math.max(0, Math.floor(G.cy - ry)); G.h = Math.min(H, Math.ceil(G.cy + ry)) - G.top;
    size();
  }

  /* карточки */
  var cards = WORKS.map(function (w) {
    var b = document.createElement('button');
    b.type = 'button'; b.className = 'card'; b.setAttribute('aria-label', w[1]);
    b.innerHTML = '<img src="img/' + w[0] + '-s.webp" width="440" height="275" alt="" draggable="false">';
    orbit.appendChild(b);
    b.addEventListener('pointerenter', function (e) { if (e.pointerType === 'mouse') pick(b); });
    b.addEventListener('pointerleave', function (e) { if (e.pointerType === 'mouse') pick(null); });
    b.addEventListener('focus', function () { if (b.matches(':focus-visible')) pick(b); });
    b.addEventListener('blur', function () { if (picked === b) pick(null); });
    b.addEventListener('click', function (e) { e.stopPropagation(); pick(b); });
    b._t = w[1];
    return b;
  });
  var picked = null;
  function pick(b) {
    if (picked) picked.classList.remove('on');
    picked = b;
    cap.classList.toggle('on', !!b);
    if (b) { b.classList.add('on'); cap.textContent = b._t; }
    place();
    if (still.matches) return;
    wake();
  }
  document.addEventListener('pointerdown', function (e) { if (picked && !e.target.closest('.card')) pick(null); });

  var angle = 0.55, live = { tilt: 0, roll: 0, dx: 0, dy: 0 }, aim = { x: 0, y: 0 }, cur = { x: 0, y: 0 };
  function place() {
    var n = cards.length, T = G.tilt + live.tilt, cr = Math.cos(G.roll + live.roll), sr = Math.sin(G.roll + live.roll);
    cards.forEach(function (b, i) {
      var a = angle + i / n * 6.28318, x = Math.cos(a) * G.rc, y = Math.sin(a) * G.rc * T, d = Math.sin(a); /* d>0 ближе к зрителю */
      var X = G.cx + live.dx + x * cr - y * sr, Y = G.cy + live.dy + x * sr + y * cr;
      var s = 0.8 + 0.2 * d, h = G.cw * 0.625;
      b.style.transform = 'translate3d(' + (X - G.cw / 2).toFixed(2) + 'px,' + (Y - h / 2).toFixed(2) + 'px,0) scale(' + s.toFixed(3) + ')';
      b.style.zIndex = d > (small ? -0.4 : -0.5) ? 40 + Math.round(d * 4) : 10; /* сбоку от плеч карточка уже поверх колец */
      b.style.filter = d > -0.15 ? '' : 'brightness(' + (0.86 + 0.5 * (d + 0.15) * 0.5).toFixed(2) + ')';
      var hid = d < 0 && Math.abs(X - G.cx) < G.P * 0.13; /* за головой: ни мыши, ни клавиатуры */
      b.style.pointerEvents = hid ? 'none' : 'auto';
      if (b.tabIndex !== (hid ? -1 : 0)) b.tabIndex = hid ? -1 : 0;
      if (b === picked) {
        var w = cap.offsetWidth, l = Math.max(10, Math.min(G.W - w - 10, X - w / 2));
        var ch = cap.offsetHeight, top = Y - h * s / 2 - ch - 12, face = G.P * 0.125, chin = G.cy - G.P * 0.06;
        if (small) { l = (G.W - w) / 2; top = txt.offsetTop - ch - 4; } /* телефон: одно место под кольцами */
        else if (top < chin && l < G.cx + face && l + w > G.cx - face) l = X < G.cx ? Math.max(10, G.cx - face - w) : Math.min(G.W - w - 10, G.cx + face);
        cap.style.transform = 'translate(' + l + 'px,' + top + 'px)';
      }
    });
  }

  /* кольца на WebGL */
  var VS = 'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}';
  var FS = [
    'precision highp float;',
    'uniform vec2 u_res;uniform vec3 u_c;uniform vec2 u_r;uniform vec2 u_tr;uniform float u_t,u_half,u_gain,u_px;',
    'vec3 pal(float u){',
    ' vec3 a=vec3(.16,.42,1.),b=vec3(.47,.27,1.),c=vec3(1.,.36,.86),d=vec3(1.,.66,.2);',
    ' return u<.36?mix(a,b,u/.36):u<.7?mix(b,c,(u-.36)/.34):mix(c,d,clamp((u-.7)/.24,0.,1.));}',
    'float wrap(float a){return mod(a+3.14159,6.28318)-3.14159;}',
    'void main(){',
    ' vec2 s=vec2(gl_FragCoord.x,u_res.y-gl_FragCoord.y)/u_px-u_c.xy;',
    ' float c=cos(u_tr.y),n=sin(u_tr.y);s=vec2(c*s.x+n*s.y,-n*s.x+c*s.y);',
    ' if(s.y*u_half<0.)discard;',
    ' vec2 q=vec2(s.x,s.y/u_tr.x);float r=length(q);',
    ' float g=length(vec2(q.x,q.y/u_tr.x))/max(r,1.);',            /* градиент: толщина линии в пикселях экрана */
    ' float a=atan(q.y,q.x);float near=q.y/max(r,1.);',
    ' float w=u_r.y-u_r.x;float u=(r-u_r.x)/w;',
    ' if(u<-.35||u>1.95)discard;',
    ' vec3 col=vec3(0.);',
    ' float depth=.5+.5*near;',
    ' for(int k=0;k<9;k++){',
    '  float i=float(k),f=i/8.;',
    '  float rr=u_r.x+w*(f+.018*sin(i*2.4));',
    '  float d=abs(r-rr)/g;',
    '  float th=mix(1.3,3.1,depth)*u_c.z*(.75+.5*fract(i*.618));',
    '  float core=exp(-d*d/(th*th));',
    '  float halo=exp(-d/(th*5.5))*.34;',
    '  float g1=exp(-pow(wrap(a-u_t*(.26+.055*i)-i*1.3),2.)*2.6);',
    '  float g2=exp(-pow(wrap(a-u_t*(.26+.055*i)-i*1.3-2.7),2.)*5.);',
    '  float lit=.5+1.05*g1+.7*g2;',
    '  vec3 tone=pal(f);',
    '  col+=tone*(core*1.15+halo)*lit+vec3(1.)*core*.55*(g1+g2*.6)*lit;',
    ' }',
    /* мягкая слитная полоса между линиями */
    ' float band=smoothstep(-.06,.12,u)*(1.-smoothstep(.86,1.1,u));',
    ' float str=.72+.28*sin(a*3.-u_t*.5+u*5.)+.1*sin(a*9.-u_t*.8-u*21.);',
    ' col+=pal(clamp(u,0.,1.))*band*str*mix(.27,.36,depth);',
    /* свет за пределами колец */
    ' float o=u>1.?u-1.:max(-u,0.);col+=pal(clamp(u,0.,1.))*exp(-o*11.)*.07;',
    ' float edge=(1.-smoothstep(1.1,1.9,u))*smoothstep(-.35,-.08,u);col*=edge;',
    ' col*=mix(.92,1.12,depth)*u_gain;',
    ' col=1.-exp(-col*1.35);',
    ' float z=fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453);col+=(z-.5)/255.;',
    ' gl_FragColor=vec4(max(col,0.),u_half>0.?.74*band*smoothstep(0.,.5,near):0.);}'  /* спереди кольцо плотнее, тело не просвечивает */
  ].join('\n');

  function Ring(cv, half) {
    var gl = null;
    try { gl = cv.getContext('webgl', { alpha: true, premultipliedAlpha: true, antialias: false, depth: false, powerPreference: 'high-performance' }); } catch (e) {}
    if (!gl) return null;
    function sh(t, s) { var o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); return gl.getShaderParameter(o, gl.COMPILE_STATUS) ? o : null; }
    var v = sh(gl.VERTEX_SHADER, VS), f = sh(gl.FRAGMENT_SHADER, FS), p = gl.createProgram();
    if (!v || !f) return null;
    gl.attachShader(p, v); gl.attachShader(p, f); gl.linkProgram(p);
    if (!gl.getProgramParameter(p, gl.LINK_STATUS)) return null;
    gl.useProgram(p);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0); gl.bindAttribLocation(p, 0, 'p');
    gl.vertexAttribPointer(gl.getAttribLocation(p, 'p'), 2, gl.FLOAT, false, 0, 0);
    var U = {}; ['u_res', 'u_c', 'u_r', 'u_tr', 'u_t', 'u_half', 'u_gain', 'u_px'].forEach(function (n) { U[n] = gl.getUniformLocation(p, n); });
    cv.addEventListener('webglcontextlost', function (e) { e.preventDefault(); fallback(); });
    return {
      size: function (px) { cv.style.top = G.top + 'px'; cv.style.height = G.h + 'px'; cv.width = Math.round(G.W * px); cv.height = Math.round(G.h * px); gl.viewport(0, 0, cv.width, cv.height); },
      draw: function (t, gain, px) {
        gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT);
        gl.uniform2f(U.u_res, cv.width, cv.height);
        gl.uniform3f(U.u_c, G.cx + live.dx, G.cy + live.dy - G.top, small ? 0.8 : Math.max(0.85, G.H / 900));
        gl.uniform2f(U.u_r, G.r0, G.r1);
        gl.uniform2f(U.u_tr, G.tilt + live.tilt, G.roll + live.roll);
        gl.uniform1f(U.u_t, t); gl.uniform1f(U.u_half, half); gl.uniform1f(U.u_gain, gain); gl.uniform1f(U.u_px, px);
        gl.drawArrays(gl.TRIANGLES, 0, 3);
      }
    };
  }
  var A = Ring($('back'), -1), B = A && Ring($('front'), 1), plain = !(A && B);
  var px = 1;
  function size() {
    if (plain) return svg();
    A.size(px); B.size(px);
  }

  /* без WebGL: те же дуги на SVG */
  function svg() {
    [].forEach.call(scene.querySelectorAll('.ringsvg'), function (n) { n.remove(); });
    var C = ['#2f74ff', '#4c5cff', '#6d4bff', '#9550ff', '#c257ff', '#ee5fe0', '#ff70b4', '#ff9a78', '#ffc24a'];
    [0, 1].forEach(function (front) {
      var o = '';
      C.forEach(function (c, i) {
        var r = G.r0 + (G.r1 - G.r0) * i / 8, y = r * G.tilt;
        var d = 'M' + (G.cx - r) + ' ' + G.cy + 'A' + r + ' ' + y + ' 0 0 ' + (front ? 0 : 1) + ' ' + (G.cx + r) + ' ' + G.cy;
        [[26, .1], [9, .22], [front ? 3 : 1.6, .95]].forEach(function (s) { o += '<path d="' + d + '" fill="none" stroke="' + c + '" stroke-width="' + s[0] + '" stroke-opacity="' + s[1] + '"/>'; });
      });
      var h = document.createElement('div');
      h.innerHTML = '<svg class="ringsvg ' + (front ? 'front' : 'back') + '" aria-hidden="true" width="' + G.W + '" height="' + G.H + '" viewBox="0 0 ' + G.W + ' ' + G.H + '"><g transform="rotate(' + G.roll * 57.2958 + ' ' + G.cx + ' ' + G.cy + ')">' + o + '</g></svg>';
      scene.appendChild(h.firstChild);
    });
  }
  function fallback() { if (plain) return; plain = true; $('back').style.display = $('front').style.display = 'none'; live = { tilt: 0, roll: 0, dx: 0, dy: 0 }; svg(); place(); }

  /* движение */
  var raf = 0, last = 0, t = 4, sway = 0, seen = true, gain = 0.35, speed = 1, slow = 0, cnt = 0;
  function frame(now) {
    raf = 0;
    if (!seen || document.hidden || still.matches) return;
    raf = requestAnimationFrame(frame);
    var gap = now - last;
    if (small && gap < 30) return;
    last = now;
    var dt = Math.min(gap, 60) / 1000;
    speed += ((picked ? 0 : 1) - speed) * Math.min(1, dt * 7); if (picked && speed < 0.03) speed = 0;
    t += dt * (0.35 + 0.65 * speed) * 1.5;
    angle += dt * 0.085 * speed;
    gain += (1 - gain) * Math.min(1, dt * 1.8);
    sway += dt * speed;
    if (!picked) { cur.x += (aim.x - cur.x) * Math.min(1, dt * 3); cur.y += (aim.y - cur.y) * Math.min(1, dt * 3); }
    if (!plain) {
      live.tilt = 0.014 * Math.sin(sway * 0.33) + cur.y * 0.035; live.roll = cur.x * 0.045;
      live.dx = cur.x * 12; live.dy = cur.y * 6;
      A.draw(t, gain, px); B.draw(t, gain, px);
    }
    place();
    /* долгие кадры: снижаем чёткость колец */
    if (++cnt > 12 && !plain) { slow = slow * 0.9 + gap * 0.1; if (slow > (small ? 52 : 34) && px > 0.5) { px = Math.max(0.5, px * 0.75); size(); A.draw(t, gain, px); B.draw(t, gain, px); slow = 0; cnt = 0; } }
  }
  function wake() { if (!raf && seen && !document.hidden && !still.matches) { last = performance.now(); raf = requestAnimationFrame(frame); } }
  function once() { live.tilt = live.roll = live.dx = live.dy = 0; if (!plain) { A.draw(t, 1, px); B.draw(t, 1, px); } place(); }
  function start() { px = Math.min(window.devicePixelRatio || 1, hero.clientWidth <= 760 ? 1.25 : 1.5); layout(); once(); wake(); }

  addEventListener('pointermove', function (e) { if (e.pointerType !== 'mouse') return; aim.x = e.clientX / innerWidth * 2 - 1; aim.y = Math.max(-1, Math.min(1, e.clientY / innerHeight * 2 - 1)); }, { passive: true });
  document.addEventListener('visibilitychange', wake);
  if ('IntersectionObserver' in window) new IntersectionObserver(function (e) { seen = e[0].isIntersecting; wake(); }).observe(hero);
  still.addEventListener && still.addEventListener('change', function () { once(); wake(); });
  var rw = 0, rh = 0;
  function onsize() { if (hero.clientWidth === rw && hero.clientHeight === rh) return; rw = hero.clientWidth; rh = hero.clientHeight; layout(); once(); }
  window.ResizeObserver ? new ResizeObserver(onsize).observe(hero) : addEventListener('resize', onsize);
  start();
})();
