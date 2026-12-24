/* かさじぞう えほん（自動生成: src/build.js）*/
(function(){
var PG=[];
/* かさじぞう — 共通の 道具（乱数・なめらかな形・defs/フィルター・紙・雪） */
var K = {};
K.lite = function () { return window.EHON_LITE === true; };
K.rng = function (seed) {
  var a = seed >>> 0;
  return function () {
    a = (a + 0x6D2B79F5) | 0;
    var t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
};
var r1 = K.r = function (v) { return Math.round(v); };
var r0 = function (v) { return Math.round(v); };
var t1 = K.t = function (v) { return Math.round(v * 10) / 10; };
// catmull-rom → cubic bezier
K.smooth = function (pts, closed, t) {
  t = t == null ? 1 : t;
  var n = pts.length, d = 'M' + r1(pts[0][0]) + ' ' + r1(pts[0][1]);
  var segs = closed ? n : n - 1;
  for (var i = 0; i < segs; i++) {
    var p0 = pts[(i - 1 + n) % n], p1 = pts[i], p2 = pts[(i + 1) % n], p3 = pts[(i + 2) % n];
    if (!closed) { if (i === 0) p0 = p1; if (i + 2 >= n) p3 = p2; }
    d += 'C' + r1(p1[0] + (p2[0] - p0[0]) / 6 * t) + ' ' + r1(p1[1] + (p2[1] - p0[1]) / 6 * t) + ' ' +
      r1(p2[0] - (p3[0] - p1[0]) / 6 * t) + ' ' + r1(p2[1] - (p3[1] - p1[1]) / 6 * t) + ' ' + r1(p2[0]) + ' ' + r1(p2[1]);
  }
  return d + (closed ? 'Z' : '');
};
// ゆがんだ だえん
K.blobPts = function (cx, cy, rx, ry, R, jit, k, rot) {
  k = k || 10; jit = jit == null ? 0.12 : jit; rot = rot || 0;
  var pts = [], ph = R() * 6.283, cr = Math.cos(rot), sr = Math.sin(rot);
  for (var i = 0; i < k; i++) {
    var a = ph + i / k * 6.283, j = 1 + (R() * 2 - 1) * jit;
    var x = Math.cos(a) * rx * j, y = Math.sin(a) * ry * j;
    pts.push([cx + x * cr - y * sr, cy + x * sr + y * cr]);
  }
  return pts;
};
K.blob = function (cx, cy, rx, ry, R, jit, k, rot) { return K.smooth(K.blobPts(cx, cy, rx, ry, R, jit, k, rot), true); };
// 点列に ゆらぎを 足す
K.jit = function (pts, R, a) { return pts.map(function (p) { return [p[0] + (R() * 2 - 1) * a, p[1] + (R() * 2 - 1) * a]; }); };
K.P = function (d, fill, extra) { return '<path d="' + d + '" fill="' + fill + '"' + (extra || '') + '/>'; };
K.E = function (cx, cy, rx, ry, fill, extra) { return '<ellipse cx="' + r1(cx) + '" cy="' + r1(cy) + '" rx="' + r1(rx) + '" ry="' + r1(ry) + '" fill="' + fill + '"' + (extra || '') + '/>'; };
K.Cc = function (cx, cy, r, fill, extra) { return '<circle cx="' + r1(cx) + '" cy="' + r1(cy) + '" r="' + r1(r) + '" fill="' + fill + '"' + (extra || '') + '/>'; };
K.S = function (d, col, w, extra) { return '<path d="' + d + '" fill="none" stroke="' + col + '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round"' + (extra || '') + '/>'; };
K.G = function (inner, extra) { return '<g' + (extra || '') + '>' + inner + '</g>'; };
K.tr = function (x, y, s, rot, flip) {
  var t = 'translate(' + r1(x) + ' ' + r1(y) + ')';
  if (rot) t += ' rotate(' + r1(rot) + ')';
  if (s != null && (s !== 1 || flip)) t += ' scale(' + (flip ? -s : s) + (flip ? ' ' + s : '') + ')';
  return ' transform="' + t + '"';
};
K.op = function (o) { return ' opacity="' + o + '"'; };
K.mix = function (a, b, t) {
  var pa = parseInt(a.slice(1), 16), pb = parseInt(b.slice(1), 16);
  var c = [16, 8, 0].map(function (s) { var x = (pa >> s) & 255, y = (pb >> s) & 255; return Math.round(x + (y - x) * t); });
  return '#' + ((1 << 24) + (c[0] << 16) + (c[1] << 8) + c[2]).toString(16).slice(1);
};

/* ---------------------------------------------------------------- ページの いれもの */
K.ctx = function (pfx, seed) {
  var c = { p: pfx, lite: K.lite(), seed: seed || 1, defs: '', css: '', made: {}, n: 0 };
  c.id = function (n) { return pfx + '-' + n; };
  c.u = function (n) { return 'url(#' + pfx + '-' + n + ')'; };
  c.cl = function (n) { return 'kz' + n; };
  c.sel = function (n) { return '.' + pfx + ' .kz' + n; };
  c.uid = function (n) { c.n++; return (n || 'u') + c.n; };
  function stops(st) {
    return st.map(function (s) { return '<stop offset="' + s[0] + '" stop-color="' + s[1] + '"' + (s[2] != null ? ' stop-opacity="' + s[2] + '"' : '') + '/>'; }).join('');
  }
  // linear: v=[x1,y1,x2,y2]（0..1）, u=true で userSpace
  c.lg = function (n, v, st, u) {
    if (!c.made[n]) {
      c.made[n] = 1;
      c.defs += '<linearGradient id="' + c.id(n) + '" x1="' + v[0] + '" y1="' + v[1] + '" x2="' + v[2] + '" y2="' + v[3] + '"' + (u ? ' gradientUnits="userSpaceOnUse"' : '') + '>' + stops(st) + '</linearGradient>';
    }
    return c.u(n);
  };
  // radial: v=[cx,cy,r,fx,fy]
  c.rg = function (n, v, st, u) {
    if (!c.made[n]) {
      c.made[n] = 1;
      c.defs += '<radialGradient id="' + c.id(n) + '" cx="' + v[0] + '" cy="' + v[1] + '" r="' + v[2] + '"' + (v[3] != null ? ' fx="' + v[3] + '" fy="' + v[4] + '"' : '') + (u ? ' gradientUnits="userSpaceOnUse"' : '') + '>' + stops(st) + '</radialGradient>';
    }
    return c.u(n);
  };
  c.def = function (n, s) { if (!c.made[n]) { c.made[n] = 1; c.defs += s; } };
  c.add = function (css) { c.css += css; };
  // フィルター（かるいモードでは おもい ものを はぶく）
  c.f = function (n) {
    var F = K.FILTERS[n];
    if (!F) return '';
    if (c.lite && F.heavy) {
      if (!F.liteDef) return '';
      c.def('L' + n, F.liteDef(c.id(n)));
      return ' filter="' + c.u(n) + '"';
    }
    c.def(n, F.def(c.id(n), c.seed));
    return ' filter="' + c.u(n) + '"';
  };
  c.svg = function (label, body) {
    var css = c.css + '@media (prefers-reduced-motion: reduce){.' + pfx + ' *{animation:none!important}.' + pfx + ' .kzfall{display:none}}';
    var paper = '';
    if (!c.lite) paper = '<rect pointer-events="none" x="0" y="0" width="1600" height="1200"' + c.f('paper') + ' opacity="0.6"/>';
    paper += '<rect pointer-events="none" x="0" y="0" width="1600" height="1200" fill="' + c.rg('vig', [0.5, 0.48, 0.75], [[0.55, '#3a2a40', 0], [1, '#3a2a40', 0.28]]) + '"/>';
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 1200" role="img" aria-label="' + label + '" class="' + pfx + '">' +
      '<defs>' + c.defs + '</defs><style>' + css + '</style>' + body + paper + '</svg>';
  };
  return c;
};

/* ---------------------------------------------------------------- フィルター */
function wf(id, o, seed) {
  // o: bf, oct, sc(displace), mot:[mul,add](アルファのむら), blur(にじみ), edge(ふちの たまり), ea(ふちの こさ), reg
  var g = o.reg || 8;
  var s = '<filter id="' + id + '" x="-' + g + '%" y="-' + g + '%" width="' + (100 + 2 * g) + '%" height="' + (100 + 2 * g) + '%" color-interpolation-filters="sRGB">' +
    '<feTurbulence type="fractalNoise" baseFrequency="' + o.bf + '" numOctaves="' + o.oct + '" seed="' + (seed + (o.sd || 0)) + '" result="t"/>' +
    '<feDisplacementMap in="SourceGraphic" in2="t" scale="' + o.sc + '" xChannelSelector="R" yChannelSelector="G" result="d"/>';
  var cur = 'd';
  if (o.blur) { s += '<feGaussianBlur in="d" stdDeviation="' + o.blur + '" result="d1"/>'; cur = 'd1'; }
  if (o.mot) {
    s += '<feColorMatrix in="t" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 ' + o.mot[0] + ' 0 ' + o.mot[1] + '" result="m"/>' +
      '<feComposite in="' + cur + '" in2="m" operator="in" result="mo"/>';
    cur = 'mo';
  }
  if (o.gr) {
    // がんりょうの つぶつぶ（いろの ある ところだけ すこし こく）
    s += '<feTurbulence type="fractalNoise" baseFrequency="' + o.gr[0] + '" numOctaves="2" seed="' + (seed + 13) + '" result="t2"/>' +
      '<feColorMatrix in="t2" type="matrix" values="0 0 0 0 0.12 0 0 0 0 0.1 0 0 0 0 0.16 ' + (o.gr[1] * 3) + ' 0 0 0 ' + (-o.gr[1] * 1.2) + '" result="g2"/>' +
      '<feComposite in="g2" in2="' + cur + '" operator="atop" result="gr"/>';
    cur = 'gr';
  }
  if (o.edge) {
    var ea = o.ea || 1.4, dk = o.dk || 0.55;
    s += '<feGaussianBlur in="' + cur + '" stdDeviation="' + o.edge + '" result="b"/>' +
      '<feComposite in="' + cur + '" in2="b" operator="arithmetic" k2="1" k3="-1" result="e"/>' +
      '<feColorMatrix in="e" type="matrix" values="' + dk + ' 0 0 0 0 0 ' + (dk * 0.95) + ' 0 0 0 0 0 ' + (dk * 1.08) + ' 0 0 0 0 0 ' + ea + ' 0" result="ed"/>' +
      '<feMerge><feMergeNode in="' + cur + '"/><feMergeNode in="ed"/></feMerge>';
  }
  if (o.tint) s += '<feColorMatrix type="matrix" values="' + o.tint + '"/>';
  return s + '</filter>';
}
function bf(id, sd, reg) {
  reg = reg || 30;
  return '<filter id="' + id + '" x="-' + reg + '%" y="-' + reg + '%" width="' + (100 + 2 * reg) + '%" height="' + (100 + 2 * reg) + '%"><feGaussianBlur stdDeviation="' + sd + '"/></filter>';
}
K.TINT = {
  N: '0.7 0.06 0.04 0 0.02 0.04 0.72 0.08 0 0.03 0.06 0.1 0.84 0 0.07 0 0 0 1 0',
  D: '0.86 0.02 0.04 0 0.01 0.02 0.86 0.06 0 0.02 0.04 0.06 0.92 0 0.06 0 0 0 1 0',
  F: '1 0.04 0 0 0.05 0.02 0.9 0 0 0.02 0 0 0.74 0 0 0 0 0 1 0'
};
K.FILTERS = {
  // 空や 雪原など おおきな ぬり
  wash: { heavy: 1, def: function (id, s) { return wf(id, { bf: '0.006 0.009', oct: 3, sc: 46, mot: [1.0, 0.45], blur: 1.2, edge: 10, ea: 1.0, dk: 0.75, reg: 4 }, s); } },
  // とおくの 山（にじませる）
  far: { heavy: 1, def: function (id, s) { return wf(id, { bf: '0.008 0.012', oct: 3, sc: 34, mot: [1.3, 0.15], blur: 3, edge: 12, ea: 0.9, dk: 0.7, reg: 6 }, s + 3); }, liteDef: function (id) { return bf(id, 2.5, 5); } },
  // 中くらいの もの（木・いえ）
  wc: { heavy: 1, def: function (id, s) { return wf(id, { bf: '0.02', oct: 3, sc: 18, mot: [1.1, 0.42], blur: 0.6, gr: [0.28, 0.1], edge: 4, ea: 1.6, dk: 0.5, reg: 8 }, s + 5); } },
  // ひとや おじぞうさま（ふちを すこし ゆらし、ふちに いろを ためる）
  ch: { heavy: 1, def: function (id, s) { return wf(id, { bf: '0.03', oct: 2, sc: 9, mot: [0.9, 0.58], blur: 0.4, gr: [0.45, 0.06], edge: 3.5, ea: 1.5, dk: 0.55, reg: 6 }, s + 7); } },
  // いろみを かえた ひと用（N: つきよ, D: ゆうぐれ, F: ひの あかり）
  chN: { heavy: 1, def: function (id, s) { return wf(id, { bf: '0.03', oct: 2, sc: 9, mot: [0.9, 0.58], blur: 0.4, gr: [0.45, 0.06], edge: 3.5, ea: 1.5, dk: 0.55, reg: 6, tint: K.TINT.N }, s + 7); }, liteDef: function (id) { return '<filter id="' + id + '" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values="' + K.TINT.N + '"/></filter>'; } },
  chD: { heavy: 1, def: function (id, s) { return wf(id, { bf: '0.03', oct: 2, sc: 9, mot: [0.9, 0.58], blur: 0.4, gr: [0.45, 0.06], edge: 3.5, ea: 1.5, dk: 0.55, reg: 6, tint: K.TINT.D }, s + 7); }, liteDef: function (id) { return '<filter id="' + id + '" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values="' + K.TINT.D + '"/></filter>'; } },
  chF: { heavy: 1, def: function (id, s) { return wf(id, { bf: '0.03', oct: 2, sc: 9, mot: [0.9, 0.58], blur: 0.4, gr: [0.45, 0.06], edge: 3.5, ea: 1.5, dk: 0.55, reg: 6, tint: K.TINT.F }, s + 7); }, liteDef: function (id) { return '<filter id="' + id + '" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values="' + K.TINT.F + '"/></filter>'; } },
  // くも（ぬれた かみに にじむ）
  cloud: { heavy: 1, def: function (id, s) { return wf(id, { bf: '0.007 0.012', oct: 3, sc: 60, mot: [1.2, 0.2], blur: 16, reg: 12 }, s + 17); }, liteDef: function (id) { return bf(id, 14, 12); } },
  // かすれ（わら・ふでの はしり）
  dry: {
    heavy: 1, def: function (id, s) {
      return '<filter id="' + id + '" x="-6%" y="-6%" width="112%" height="112%" color-interpolation-filters="sRGB">' +
        '<feTurbulence type="fractalNoise" baseFrequency="0.06 0.35" numOctaves="2" seed="' + (s + 11) + '" result="t"/>' +
        '<feColorMatrix in="t" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 2.6 0 0 0 -0.75" result="m"/>' +
        '<feComposite in="SourceGraphic" in2="m" operator="in" result="s"/>' +
        '<feDisplacementMap in="s" in2="t" scale="4" xChannelSelector="G" yChannelSelector="B"/></filter>';
    }
  },
  // 紙の ざらざら
  paper: {
    heavy: 1, def: function (id, s) {
      return '<filter id="' + id + '" x="0" y="0" width="1600" height="1200" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">' +
        '<feTurbulence type="fractalNoise" baseFrequency="0.55" numOctaves="2" seed="' + (s + 2) + '" result="g"/>' +
        '<feColorMatrix in="g" type="matrix" values="0 0 0 0 0.32 0 0 0 0 0.27 0 0 0 0 0.24 0 0 -0.9 0 0.52" result="dk"/>' +
        '<feColorMatrix in="g" type="matrix" values="0 0 0 0 1 0 0 0 0 1 0 0 0 0 0.97 0 -0.9 0 0 0.5" result="lt"/>' +
        '<feTurbulence type="fractalNoise" baseFrequency="0.01 0.016" numOctaves="3" seed="' + (s + 9) + '" result="lo"/>' +
        '<feColorMatrix in="lo" type="matrix" values="0 0 0 0 0.5 0 0 0 0 0.42 0 0 0 0 0.36 0 0.9 0 0 -0.36" result="lw"/>' +
        '<feMerge><feMergeNode in="lw"/><feMergeNode in="dk"/><feMergeNode in="lt"/></feMerge></filter>';
    }
  },
  b1: { def: function (id) { return bf(id, 1.2, 10); } },
  b3: { def: function (id) { return bf(id, 3, 20); } },
  b8: { def: function (id) { return bf(id, 8, 30); } },
  b20: { def: function (id) { return bf(id, 20, 50); } }
};

/* ---------------------------------------------------------------- ふでの タッチ（クリップした なかに うすい ストローク） */
// d: クリップ形, box:[x,y,w,h], cols: いろ配列, n: 本数, o: {w:[min,max], op:[min,max], ang, len}
K.strokes = function (c, d, box, cols, n, R, o) {
  o = o || {};
  var id = c.uid('cp');
  c.defs += '<clipPath id="' + c.id(id) + '"><path d="' + d + '"/></clipPath>';
  var s = '', wmin = (o.w || [6, 18])[0], wmax = (o.w || [6, 18])[1];
  for (var i = 0; i < n; i++) {
    var x = box[0] + R() * box[2], y = box[1] + R() * box[3];
    var ang = (o.ang == null ? R() * 3.14 : o.ang + (R() - 0.5) * (o.angJ == null ? 0.6 : o.angJ));
    var len = (o.len || 60) * (0.6 + R() * 0.8);
    var dx = Math.cos(ang) * len / 2, dy = Math.sin(ang) * len / 2, bend = (R() - 0.5) * len * 0.3;
    var w = wmin + R() * (wmax - wmin);
    s += K.S('M' + r1(x - dx) + ' ' + r1(y - dy) + 'Q' + r1(x - dy / len * bend * 2) + ' ' + r1(y + dx / len * bend * 2) + ' ' + r1(x + dx) + ' ' + r1(y + dy),
      cols[(R() * cols.length) | 0], r1(w), ' opacity="' + r1((o.op || [0.08, 0.2])[0] * 100 + R() * ((o.op || [0.08, 0.2])[1] - (o.op || [0.08, 0.2])[0]) * 100) / 100 + '"');
  }
  return '<g clip-path="' + c.u(id) + '">' + s + '</g>';
};

/* ---------------------------------------------------------------- ゆき */
// o: {n, seed, x0,x1, rmin,rmax, dur:[min,max], sway, op, cls}
K.snow = function (c, o) {
  o = o || {};
  var R = K.rng(o.seed || 5), n = o.n || 40;
  if (c.lite) n = Math.ceil(n / 2);
  c.rg('flake', [0.5, 0.5, 0.5], [[0, '#ffffff', 1], [0.55, '#ffffff', 0.85], [1, '#f4f6ff', 0]]);
  if (!c.made.snowcss) {
    c.made.snowcss = 1;
    c.add(c.sel('fall') + '{animation:' + c.id('kfall') + ' var(--d) linear var(--e) infinite}' +
      c.sel('sway') + '{animation:' + c.id('ksway') + ' var(--d) ease-in-out var(--e) infinite alternate}' +
      '@keyframes ' + c.id('kfall') + '{from{transform:translateY(-80px)}to{transform:translateY(1360px)}}' +
      '@keyframes ' + c.id('ksway') + '{from{transform:translateX(-22px)}to{transform:translateX(22px)}}');
  }
  var s = '', x0 = o.x0 == null ? -20 : o.x0, x1 = o.x1 == null ? 1620 : o.x1;
  var rmin = o.rmin || 3, rmax = o.rmax || 9, d0 = (o.dur || [9, 16])[0], d1 = (o.dur || [9, 16])[1];
  for (var i = 0; i < n; i++) {
    var r = rmin + Math.pow(R(), 1.6) * (rmax - rmin), x = x0 + R() * (x1 - x0);
    var dur = d1 - (r - rmin) / (rmax - rmin + 0.01) * (d1 - d0) + R() * 1.5;
    var del = -R() * dur, sd = 2.5 + R() * 3, sdel = -R() * sd;
    s += '<g class="kzfall" style="--d:' + t1(dur) + 's;--e:' + t1(del) + 's"><circle class="kzsway" style="--d:' + t1(sd) + 's;--e:' + t1(sdel) + 's" cx="' + r0(x) + '" cy="0" r="' + r1(r) + '" opacity="' + r1((o.op || 0.9) * (0.55 + R() * 0.45) * 100) / 100 + '"/></g>';
  }
  return '<g pointer-events="none" fill="' + c.u('flake') + '">' + s + '</g>';
};
// とまって いる ゆきの つぶ（空中・地面の きらめき）
K.specks = function (c, n, R, box, col, rr, op) {
  var s = '';
  for (var i = 0; i < n; i++) s += K.Cc(box[0] + R() * box[2], box[1] + R() * box[3], rr[0] + R() * (rr[1] - rr[0]), col, ' opacity="' + r1((op[0] + R() * (op[1] - op[0])) * 100) / 100 + '"');
  return s;
};
// やわらかい かげ・ひかり（グラデーションの だえん・ぼかし不要）
K.soft = function (c, cx, cy, rx, ry, col, op, name) {
  var g = c.rg(name || ('sf' + col.slice(1)), [0.5, 0.5, 0.5], [[0, col, 1], [0.5, col, 0.55], [1, col, 0]]);
  return K.E(cx, cy, rx, ry, g, op != null ? ' opacity="' + op + '"' : '');
};

/* かさじぞう — とうじょう じんぶつ（おじいさん・おばあさん・おじぞうさま・かさ・てぬぐい）
   ・おじいさん: あい色の つぎはぎの きもの、黄土色の おび、しろい まゆと ひげ、まるい あたま。そとでは わらの みの・あかい てぬぐい。
   ・おばあさん: れんが色の きもの、こげ茶の おび、しろい かみの おだんご。
   ・おじぞうさま: はい色の いし、あかい よだれかけ、とじた やさしい め。 */
var CH = {};
CH.col = {
  skin: '#f3cfae', skinD: '#dca27f', cheek: '#ef8f86', ink: '#3b2a26',
  hair: '#f4f1ea', hairD: '#c9c4bd',
  ji: '#3f5b8a', jiL: '#6582b0', jiD: '#283a5e', patch1: '#7d93b8', patch2: '#8f7556',
  obiJ: '#c39a4c', ba: '#b25a43', baL: '#d47f5f', baD: '#7d3a2c', obiB: '#5a4334',
  stone: '#a9a8a3', stoneL: '#cfcdc6', stoneD: '#77757a', bib: '#c9473c', bibD: '#962f2b',
  straw: '#d8b064', strawL: '#efd394', strawD: '#9a7036', tenu: '#c4473f'
};
// 共通の グラデーション
CH.grads = function (c) {
  var C = CH.col;
  c.lg('ji', [0.15, 0, 0.85, 1], [[0, C.jiL], [0.45, C.ji], [1, C.jiD]]);
  c.lg('ba', [0.15, 0, 0.85, 1], [[0, C.baL], [0.5, C.ba], [1, C.baD]]);
  c.lg('obiJ', [0, 0, 0, 1], [[0, '#dcb469'], [1, '#a77d36']]);
  c.lg('obiB', [0, 0, 0, 1], [[0, '#76594a'], [1, '#463328']]);
  c.rg('skin', [0.4, 0.36, 0.7], [[0, '#fbe3cb'], [0.6, C.skin], [1, C.skinD]]);
  c.rg('hand', [0.4, 0.35, 0.7], [[0, '#f8dcc2'], [1, '#d9a07c']]);
  c.rg('hair', [0.35, 0.3, 0.8], [[0, '#ffffff'], [0.6, C.hair], [1, C.hairD]]);
  c.rg('cheek', [0.5, 0.5, 0.5], [[0, C.cheek, 0.75], [1, C.cheek, 0]]);
  c.lg('vol', [0, 0, 1, 0], [[0, '#fff6e8', 0.22], [0.38, '#fff6e8', 0], [0.62, '#1c2240', 0], [1, '#1c2240', 0.42]]);
  c.lg('volL', [0, 0, 1, 0], [[0, '#1c2240', 0.4], [0.4, '#1c2240', 0], [0.66, '#fff6e8', 0], [1, '#fff6e8', 0.25]]);
  c.lg('volB', [0, 0, 0, 1], [[0, '#1c2240', 0], [0.7, '#1c2240', 0], [1, '#1c2240', 0.3]]);
  c.rg('stone', [0.38, 0.3, 0.8], [[0, C.stoneL], [0.55, C.stone], [1, C.stoneD]]);
  c.lg('stoneB', [0.1, 0, 0.9, 1], [[0, '#c2c0b9'], [0.5, C.stone], [1, '#6f6d74']]);
  c.lg('bib', [0, 0, 0.3, 1], [[0, '#dc5a45'], [0.6, C.bib], [1, C.bibD]]);
  c.lg('straw', [0, 0, 1, 0.4], [[0, C.strawL], [0.45, C.straw], [1, C.strawD]]);
  c.lg('snowC', [0, 0, 0, 1], [[0, '#ffffff'], [0.55, '#f3f5fb'], [1, '#c4cbe6']]);
  c.rg('tenu', [0.4, 0.3, 0.8], [[0, '#d9615a'], [1, '#a63934']]);
  c.rg('shadow', [0.5, 0.5, 0.5], [[0, '#3c3f6e', 0.45], [0.6, '#3c3f6e', 0.2], [1, '#3c3f6e', 0]]);
};
CH.shadow = function (c, x, y, rx, ry, op) {
  CH.grads(c);
  return K.E(x, y, rx, ry, c.u('shadow'), op != null ? ' opacity="' + op + '"' : '');
};
// アニメーション共通
CH.css = function (c) {
  if (c.made.chcss) return;
  c.made.chcss = 1;
  var p = c.p;
  c.add(c.sel('br') + '{transform-box:fill-box;transform-origin:50% 100%;animation:' + p + '-kbr 3.6s ease-in-out infinite}' +
    '@keyframes ' + p + '-kbr{0%,100%{transform:scale(1,1)}50%{transform:scale(1.012,1.022)}}' +
    c.sel('bl') + '{transform-box:fill-box;transform-origin:50% 50%;animation:' + p + '-kbl 5s infinite}' +
    '@keyframes ' + p + '-kbl{0%,93%,100%{transform:scaleY(1)}96%{transform:scaleY(0.12)}}');
};

/* ---------------------------------------------------------------- かお */
// kind: 'j'(じいさん) 'b'(ばあさん) 'z'(じぞう)
CH.face = function (c, hx, hy, r, ex, kind, R) {
  var C = CH.col, s = '', k = r / 70, e = 24 * k, ey = hy + 4 * k;
  var ink = C.ink;
  // ほお
  s += K.E(hx - 44 * k, hy + 26 * k, 20 * k, 13 * k, c.u('cheek')) + K.E(hx + 44 * k, hy + 26 * k, 20 * k, 13 * k, c.u('cheek'));
  // め
  var eyes = '';
  if (ex === 'joy' || ex === 'kind' || kind === 'z') {
    // とじた め（joy は ∩、kind / じぞうは ∪）
    var up = ex === 'joy';
    [-1, 1].forEach(function (sd) {
      var x = hx + sd * e;
      eyes += K.S(up ? 'M' + r1(x - 9 * k) + ' ' + r1(ey + 2 * k) + 'Q' + r1(x) + ' ' + r1(ey - 9 * k) + ' ' + r1(x + 9 * k) + ' ' + r1(ey + 2 * k)
        : 'M' + r1(x - 10 * k) + ' ' + r1(ey - 3 * k) + 'Q' + r1(x) + ' ' + r1(ey + 7 * k) + ' ' + r1(x + 10 * k) + ' ' + r1(ey - 3 * k), kind === 'z' ? '#5a5560' : ink, r1(4.2 * k), ' opacity="0.9"');
    });
    s += eyes;
  } else {
    var ry = ex === 'wow' ? 10 : 8.5, rx = ex === 'wow' ? 8 : 6.5, dy = ex === 'sad' ? 3 : 0;
    [-1, 1].forEach(function (sd) {
      var x = hx + sd * e;
      eyes += K.E(x, ey + dy * k, rx * k, ry * k, ink) + K.Cc(x + 2.2 * k, ey + (dy - 3) * k, 2.4 * k, '#fff', ' opacity="0.9"');
    });
    s += '<g class="' + c.cl('bl') + '">' + eyes + '</g>';
  }
  // まゆ
  var bc = kind === 'j' ? '#ffffff' : kind === 'b' ? '#d8d2cb' : '#8f8b92', bw = kind === 'j' ? 8 : 4.5, by = hy - 18 * k;
  [-1, 1].forEach(function (sd) {
    var x = hx + sd * e, tilt = ex === 'sad' ? 6 : ex === 'wow' ? -3 : 0;
    s += K.S('M' + r1(x - sd * 12 * k) + ' ' + r1(by + (sd > 0 ? -tilt : -tilt) * k * 0 + (ex === 'sad' ? -tilt * k * 0.5 : 0)) + 'Q' + r1(x) + ' ' + r1(by - 8 * k) + ' ' + r1(x + sd * 12 * k) + ' ' + r1(by + (ex === 'sad' ? tilt * k : 0)), bc, r1(bw * k), kind === 'z' ? ' opacity="0.5"' : '');
  });
  // はな
  s += K.E(hx + 1 * k, hy + 18 * k, 7 * k, 5.5 * k, kind === 'z' ? '#8e8c90' : '#e1a07f', ' opacity="0.8"');
  // ひげ（じいさん）
  if (kind === 'j') {
    s += K.P(K.blob(hx, hy + 58 * k, 22 * k, 13 * k, R, 0.12, 8), c.u('hair'));
    s += K.P('M' + r1(hx - 2 * k) + ' ' + r1(hy + 26 * k) + 'C' + r1(hx - 14 * k) + ' ' + r1(hy + 22 * k) + ' ' + r1(hx - 28 * k) + ' ' + r1(hy + 28 * k) + ' ' + r1(hx - 30 * k) + ' ' + r1(hy + 38 * k) +
      'C' + r1(hx - 18 * k) + ' ' + r1(hy + 34 * k) + ' ' + r1(hx - 8 * k) + ' ' + r1(hy + 34 * k) + ' ' + r1(hx) + ' ' + r1(hy + 30 * k) +
      'C' + r1(hx + 8 * k) + ' ' + r1(hy + 34 * k) + ' ' + r1(hx + 18 * k) + ' ' + r1(hy + 34 * k) + ' ' + r1(hx + 30 * k) + ' ' + r1(hy + 38 * k) +
      'C' + r1(hx + 28 * k) + ' ' + r1(hy + 28 * k) + ' ' + r1(hx + 14 * k) + ' ' + r1(hy + 22 * k) + ' ' + r1(hx + 2 * k) + ' ' + r1(hy + 26 * k) + 'Z', '#fbfaf6');
  }
  // くち
  var my = hy + (kind === 'j' ? 42 : 36) * k;
  if (ex === 'wow') s += K.E(hx, my, 7 * k, 8 * k, '#9c4a44');
  else if (ex === 'joy') s += K.P('M' + r1(hx - 11 * k) + ' ' + r1(my - 3 * k) + 'Q' + r1(hx) + ' ' + r1(my - 1 * k) + ' ' + r1(hx + 11 * k) + ' ' + r1(my - 3 * k) + 'Q' + r1(hx) + ' ' + r1(my + 14 * k) + ' ' + r1(hx - 11 * k) + ' ' + r1(my - 3 * k) + 'Z', '#b4544b');
  else if (ex === 'sad') s += K.S('M' + r1(hx - 7 * k) + ' ' + r1(my + 2 * k) + 'Q' + r1(hx) + ' ' + r1(my - 3 * k) + ' ' + r1(hx + 7 * k) + ' ' + r1(my + 2 * k), '#9c5a50', r1(3.4 * k));
  else s += K.S('M' + r1(hx - 10 * k) + ' ' + r1(my - 2 * k) + 'Q' + r1(hx) + ' ' + r1(my + 7 * k) + ' ' + r1(hx + 10 * k) + ' ' + r1(my - 2 * k), kind === 'z' ? '#7d6a6e' : '#a65249', r1(3.6 * k));
  return s;
};

/* ---------------------------------------------------------------- そで と て */
// S: かた, H: て。down: ふくろの むき
CH.arm = function (c, S, H, fill, w0, w1) {
  w0 = w0 || 30; w1 = w1 || 19;
  var dx = H[0] - S[0], dy = H[1] - S[1], L = Math.sqrt(dx * dx + dy * dy) || 1, ux = dx / L, uy = dy / L;
  var nx = -uy, ny = ux; if (ny > 0) { nx = -nx; ny = -ny; } // n = うえがわ
  function P(t, o) { return [S[0] + ux * L * t + nx * o, S[1] + uy * L * t + ny * o]; }
  var pts = [P(-0.05, w0), P(0.5, w0 * 0.82), P(0.98, w1), P(1.02, -w1 * 0.6), P(0.92, -w1 - 6), P(0.62, -w0 - 16), P(0.25, -w0 - 6), P(-0.08, -w0 * 0.7)];
  var hx = H[0] + ux * 6, hy = H[1] + uy * 6;
  var seam = K.S(K.smooth([P(0.08, w0 * 0.85), P(0.5, w0 * 0.7), P(0.96, w1 * 0.9)], false), '#ffffff', 5, ' opacity="0.13"') + K.S(K.smooth([P(0.2, -w0 - 4), P(0.62, -w0 - 14), P(0.92, -w1 - 4)], false), '#101830', 6, ' opacity="0.18"');
  return { sleeve: K.P(K.smooth(pts, true), fill) + K.P(K.smooth(pts, true), c.u('volB')) + seam, hand: K.E(hx, hy, 14, 15, c.u('hand')) + K.E(hx - 4, hy - 5, 6, 4, '#fff3e4', ' opacity="0.35"'), hx: hx, hy: hy };
};

/* ---------------------------------------------------------------- かさ */
// x,y = つばの まんなか。w = はば。o.snow: つもった ゆき
CH.kasa = function (c, x, y, w, rot, o) {
  o = o || {};
  CH.grads(c);
  var C = CH.col, R = K.rng(o.seed || 3), h = w * 0.36, s = '';
  var shape = 'M' + r1(-w / 2) + ' 0C' + r1(-w * 0.36) + ' ' + r1(-w * 0.07) + ' ' + r1(-w * 0.12) + ' ' + r1(-h * 0.82) + ' 0 ' + r1(-h) + 'C' + r1(w * 0.12) + ' ' + r1(-h * 0.82) + ' ' + r1(w * 0.36) + ' ' + r1(-w * 0.07) + ' ' + r1(w / 2) + ' 0' +
    'C' + r1(w * 0.36) + ' ' + r1(w * 0.14) + ' ' + r1(-w * 0.36) + ' ' + r1(w * 0.14) + ' ' + r1(-w / 2) + ' 0Z';
  s += K.P(shape, c.u('straw'));
  // わらの すじ（いろ・ふとさごとに まとめて ひとつの path に）
  var bk = ['', '', ''], nl = o.simple ? 12 : 30, sw = w / 170;
  for (var i = 0; i <= nl; i++) {
    var t = i / nl, a = Math.PI * (1 - t);
    var ex = Math.cos(a) * w / 2 * (0.97 + R() * 0.05), ey = Math.sin(a) * w * 0.105 + R() * 3;
    bk[R() < 0.5 ? 0 : 1] += 'M' + r1(ex * 0.04) + ' ' + r1(-h * 0.97) + 'Q' + r1(ex * 0.45) + ' ' + r1(-h * 0.45 + ey * 0.2) + ' ' + r1(ex) + ' ' + r1(ey);
  }
  for (i = 0; i < (o.simple ? 4 : 12); i++) {
    t = R(); a = Math.PI * (1 - t);
    ex = Math.cos(a) * w / 2; ey = Math.sin(a) * w * 0.1;
    bk[2] += 'M' + r1(ex * 0.1) + ' ' + r1(-h * 0.9) + 'Q' + r1(ex * 0.5) + ' ' + r1(-h * 0.4) + ' ' + r1(ex * 0.98) + ' ' + r1(ey);
  }
  var ln = K.S(bk[0], C.strawD, t1(1.6 * sw), ' opacity="0.55"') + K.S(bk[1], '#7d5826', t1(2.6 * sw), ' opacity="0.4"') + K.S(bk[2], C.strawL, t1(2.4 * sw), ' opacity="0.55"');
  // わの あみめ
  var rg = '';
  [0.35, 0.62, 0.86].forEach(function (q) {
    rg += 'M' + r1(-w / 2 * q) + ' ' + r1(-h * (1 - q) + w * 0.01) + 'Q0 ' + r1(-h * (1 - q) + w * 0.13 * q) + ' ' + r1(w / 2 * q) + ' ' + r1(-h * (1 - q) + w * 0.01);
  });
  ln += K.S(rg, '#83602e', t1(2 * sw), ' opacity="0.45"');
  s += '<g' + c.f('dry') + '>' + ln + '</g>';
  // つばの うら（こい かげ）
  s += K.P('M' + r1(-w / 2) + ' 0C' + r1(-w * 0.36) + ' ' + r1(w * 0.14) + ' ' + r1(w * 0.36) + ' ' + r1(w * 0.14) + ' ' + r1(w / 2) + ' 0C' + r1(w * 0.36) + ' ' + r1(w * 0.19) + ' ' + r1(-w * 0.36) + ' ' + r1(w * 0.19) + ' ' + r1(-w / 2) + ' 0Z', '#6e4c24', ' opacity="0.85"');
  s += K.P(shape, c.u('vol'));
  // てっぺん
  s += K.E(0, -h * 0.98, w * 0.045, w * 0.028, '#8a6430');
  if (o.snow) {
    s += K.P(K.smooth([[-w * 0.3, -h * 0.32], [-w * 0.14, -h * 0.78], [0, -h * 1.12], [w * 0.16, -h * 0.74], [w * 0.32, -h * 0.3], [w * 0.1, -h * 0.4], [-w * 0.12, -h * 0.36]], true), c.u('snowC'), ' opacity="' + o.snow + '"');
  }
  return '<g' + K.tr(x, y, 1, rot) + '>' + s + '</g>';
};

// まえ（うえ）から みた かさ（せなかに かさねて せおう とき）
CH.kasaFront = function (c, x, y, r, rot, n, seed) {
  CH.grads(c);
  var C = CH.col, R = K.rng(seed || 8), s = '', ry = r * 0.9;
  c.rg('strawF', [0.45, 0.4, 0.65], [[0, '#f2d899'], [0.5, C.straw], [1, '#a67a3c']]);
  for (var j = (n || 1) - 1; j > 0; j--) s += K.E(j * 7, j * 12, r, ry, j % 2 ? '#a0763a' : '#c39a56');
  s += K.E(0, 0, r, ry, c.u('strawF'));
  var d1 = '', d2 = '';
  for (var i = 0; i < 36; i++) {
    var a = i / 36 * 6.283 + R() * 0.08, q = 0.96 + R() * 0.04;
    var seg = 'M' + r1(Math.cos(a) * r * 0.1) + ' ' + r1(Math.sin(a) * ry * 0.1) + 'L' + r1(Math.cos(a) * r * q) + ' ' + r1(Math.sin(a) * ry * q);
    if (i % 3) d1 += seg; else d2 += seg;
  }
  var rg = '';
  [0.38, 0.68, 0.92].forEach(function (q) { rg += 'M' + r1(-r * q) + ' 0A' + r1(r * q) + ' ' + r1(ry * q) + ' 0 1 0 ' + r1(r * q) + ' 0A' + r1(r * q) + ' ' + r1(ry * q) + ' 0 1 0 ' + r1(-r * q) + ' 0'; });
  s += '<g' + c.f('dry') + '>' + K.S(d1, C.strawD, t1(r / 60), ' opacity="0.5"') + K.S(d2, '#f4dfa8', t1(r / 50), ' opacity="0.5"') + K.S(rg, '#86602c', t1(r / 45), ' opacity="0.45"') + '</g>';
  s += K.E(-r * 0.25, -ry * 0.3, r * 0.4, ry * 0.25, '#fff4d6', ' opacity="0.25"');
  s += K.Cc(0, 0, r * 0.1, '#8a6430');
  return '<g' + K.tr(x, y, 1, rot) + '>' + s + '</g>';
};

/* ---------------------------------------------------------------- てぬぐい（あたまに まく） */
// hx,hy: あたまの まんなか, r: はんけい, side: むすびめの むき
CH.tenugui = function (c, hx, hy, r, side, flutter) {
  CH.grads(c);
  var k = r / 70, s = '', y = hy - 30 * k;
  var band = 'M' + r1(hx - 70 * k) + ' ' + r1(y + 14 * k) + 'C' + r1(hx - 50 * k) + ' ' + r1(y - 24 * k) + ' ' + r1(hx + 50 * k) + ' ' + r1(y - 24 * k) + ' ' + r1(hx + 70 * k) + ' ' + r1(y + 14 * k) +
    'L' + r1(hx + 69 * k) + ' ' + r1(y + 36 * k) + 'C' + r1(hx + 48 * k) + ' ' + r1(y + 2 * k) + ' ' + r1(hx - 48 * k) + ' ' + r1(y + 2 * k) + ' ' + r1(hx - 69 * k) + ' ' + r1(y + 36 * k) + 'Z';
  s += K.P(band, c.u('tenu'));
  // しろい みずたま
  var R = K.rng(77), dots = '';
  for (var i = 0; i < 9; i++) {
    var t = (i + 0.5) / 9, xx = hx + (t * 2 - 1) * 62 * k, yy = y + 6 * k + Math.pow(t * 2 - 1, 2) * 22 * k + (i % 2) * 8 * k - 3 * k;
    dots += K.Cc(xx, yy, 3.6 * k, '#fbefe6', ' opacity="0.85"');
  }
  s += dots;
  // むすびめ と はし
  var kx = hx + side * 66 * k, ky = y + 22 * k, tails = '';
  tails += K.P('M' + r1(kx) + ' ' + r1(ky) + 'C' + r1(kx + side * 22 * k) + ' ' + r1(ky - 26 * k) + ' ' + r1(kx + side * 40 * k) + ' ' + r1(ky - 30 * k) + ' ' + r1(kx + side * 50 * k) + ' ' + r1(ky - 22 * k) +
    'C' + r1(kx + side * 38 * k) + ' ' + r1(ky - 12 * k) + ' ' + r1(kx + side * 22 * k) + ' ' + r1(ky - 4 * k) + ' ' + r1(kx) + ' ' + r1(ky + 6 * k) + 'Z', c.u('tenu'));
  tails += K.P('M' + r1(kx) + ' ' + r1(ky) + 'C' + r1(kx + side * 26 * k) + ' ' + r1(ky + 6 * k) + ' ' + r1(kx + side * 40 * k) + ' ' + r1(ky + 22 * k) + ' ' + r1(kx + side * 44 * k) + ' ' + r1(ky + 38 * k) +
    'C' + r1(kx + side * 30 * k) + ' ' + r1(ky + 30 * k) + ' ' + r1(kx + side * 16 * k) + ' ' + r1(ky + 18 * k) + ' ' + r1(kx) + ' ' + r1(ky + 8 * k) + 'Z', c.u('tenu'));
  if (flutter) {
    if (!c.made.flcss) { c.made.flcss = 1; c.add(c.sel('flt') + '{transform-box:fill-box;transform-origin:' + (side > 0 ? '0% 50%' : '100% 50%') + ';animation:' + c.id('kflt') + ' 1.8s ease-in-out infinite alternate}@keyframes ' + c.id('kflt') + '{from{transform:rotate(-6deg)}to{transform:rotate(8deg)}}'); }
    tails = '<g class="' + c.cl('flt') + '">' + tails + '</g>';
  }
  s += tails + K.E(kx, ky + 3 * k, 10 * k, 9 * k, '#a63934');
  return s;
};

CH.waveArm = function (c, arm, left) {
  if (!c.made.wvcss) { c.made.wvcss = 1; c.add(c.sel('wave') + '{transform-box:fill-box;transform-origin:15% 90%;animation:' + c.id('kwave') + ' 1.2s ease-in-out infinite alternate}' + c.sel('waveL') + '{transform-box:fill-box;transform-origin:85% 90%;animation:' + c.id('kwave') + ' 1.2s ease-in-out -0.6s infinite alternate}@keyframes ' + c.id('kwave') + '{from{transform:rotate(-8deg)}to{transform:rotate(10deg)}}'); }
  return '<g class="kzwave' + (left ? 'L' : '') + '">' + arm + '</g>';
};
/* ---------------------------------------------------------------- おじいさん */
// o: x,y,s,flip, pose:'stand'|'walk'|'sit', hl,hr:[x,y] て, face, tenugui:true, mino:true, carry:n, cls, light:'L'|'R', hold:'kasa'
CH.jiisan = function (c, o) {
  CH.grads(c); CH.css(c);
  var C = CH.col, R = K.rng(o.seed || 21), s = '', sit = o.pose === 'sit', fx = o.fx == null ? 8 : o.fx;
  var hy = sit ? -238 : -286, sy = sit ? -168 : -198, head = 70;
  var hl = o.hl || (sit ? [-46, -70] : [-74, -112]), hr = o.hr || (sit ? [46, -70] : [74, -112]);
  var vol = o.light === 'L' ? c.u('volL') : c.u('vol');
  var body = sit ? 'M-58 -178C-98 -150 -122 -70 -124 -14C-70 6 70 6 124 -14C122 -70 98 -150 58 -178C30 -192 -30 -192 -58 -178Z'
    : 'M-58 -208C-78 -186 -88 -120 -92 -22C-56 -6 56 -6 92 -22C88 -120 78 -186 58 -208C30 -222 -30 -222 -58 -208Z';
  var back = '';
  // せおった かさ
  if (o.carry) {
    back += K.S('M-40 -214L30 -120M40 -214L-30 -120', '#8a6a44', 6) + CH.kasaFront(c, -38, -250, 96, -14, o.carry, 44);
  }
  // みの（うしろ）
  if (o.mino) {
    var mb = K.smooth([[-66, -222], [-106, -170], [-122, -90], [-114, -44], [-60, -34], [0, -30], [60, -34], [114, -44], [122, -90], [106, -170], [66, -222], [0, -236]], true);
    back += K.P(mb, c.u('straw')) + K.P(mb, vol);
  }
  // あし
  var feet = sit ? '' : K.E(-30, -7, 26, 10, '#4a3326') + K.E(30, -7, 26, 10, '#4a3326') + K.E(-30, -14, 14, 7, '#e9d9c4') + K.E(30, -14, 14, 7, '#e9d9c4');
  if (o.pose === 'walk' && !sit) feet = K.E(-36, -6, 26, 10, '#4a3326') + K.E(34, -10, 25, 10, '#4a3326');
  // からだ
  var bd = K.P(body, c.u('ji'));
  // つぎはぎ
  bd += K.P(K.blob(-40, sit ? -110 : -146, 18, 15, R, 0.15, 7, -0.2), C.patch1, ' opacity="0.9"');
  bd += K.P(K.blob(44, sit ? -50 : -70, 20, 16, R, 0.15, 7, 0.1), C.patch2, ' opacity="0.85"');
  bd += K.S('M-56 ' + (sit ? -122 : -158) + 'l7 2m4 -8l6 3m-1 -12l6 2', '#d8e0ee', 2, ' opacity="0.6"');
  bd += K.strokes(c, body, [-120, sy - 20, 240, 220], [C.jiD, C.jiL, '#20304f'], 9, R, { w: [8, 18], op: [0.1, 0.22], ang: 1.5, len: 90 });
  // えり
  bd += K.P('M-34 ' + (sy - 12) + 'L4 ' + (sy + 52) + 'L36 ' + (sy - 12) + 'L22 ' + (sy - 16) + 'L4 ' + (sy + 26) + 'L-20 ' + (sy - 16) + 'Z', '#efe5d0', ' opacity="0.95"');
  bd += K.S('M-20 ' + (sy - 14) + 'L4 ' + (sy + 30) + 'L22 ' + (sy - 14), '#f7f0e0', 4, ' opacity="0.5"');
  // おび
  var oy = sit ? -104 : -118;
  bd += K.P('M' + (sit ? -88 : -74) + ' ' + (oy - 2) + 'C-30 ' + (oy + 10) + ' 30 ' + (oy + 10) + ' ' + (sit ? 88 : 75) + ' ' + (oy - 2) + 'L' + (sit ? 92 : 77) + ' ' + (oy + 20) + 'C30 ' + (oy + 32) + ' -30 ' + (oy + 32) + ' ' + (sit ? -92 : -77) + ' ' + (oy + 20) + 'Z', c.u('obiJ'));
  bd += K.P(body, vol);
  // みの（まえ・かた）
  var mf = '';
  if (o.mino) {
    var mp = K.smooth([[-62, -226], [-96, -186], [-104, -140], [-80, -132], [-48, -164], [-22, -200], [22, -200], [48, -164], [80, -132], [104, -140], [96, -186], [62, -226], [0, -238]], true);
    mf += K.P(mp, c.u('straw'));
    var st = '';
    for (i = 0; i < 40; i++) {
      var side = i % 2 ? 1 : -1, tt = R(), x0 = side * (24 + tt * 58), y0 = -226 + tt * 16;
      st += K.S('M' + r1(x0) + ' ' + r1(y0) + 'Q' + r1(x0 + side * (14 + R() * 10)) + ' ' + r1(y0 + 50) + ' ' + r1(x0 + side * (18 + tt * 22 + R() * 12)) + ' ' + r1(y0 + 74 + tt * 40 + R() * 20), R() < 0.6 ? C.strawD : C.strawL, r1(2 + R() * 2.5), ' opacity="' + r1(40 + R() * 40) / 100 + '"');
    }
    mf += '<g' + c.f('dry') + '>' + st + '</g>' + K.P(mp, vol);
  }
  // うで
  var aL = CH.arm(c, [-54, sy + 4], hl, c.u('ji')), aR = CH.arm(c, [54, sy + 4], hr, c.u('ji'));
  // あたま
  var hd = '', hx = 0;
  hd += K.P(K.blob(-62, hy + 6, 17, 24, R, 0.18, 8), c.u('hair')) + K.P(K.blob(62, hy + 6, 17, 24, R, 0.18, 8), c.u('hair'));
  hd += K.Cc(hx, hy, head, c.u('skin'));
  hd += K.E(-66 + fx * 0.3, hy + 8, 11, 16, '#e9b493') + K.E(66 + fx * 0.3, hy + 8, 11, 16, '#e9b493');
  hd += K.P(K.blob(-60, hy + 26, 11, 14, R, 0.2, 7), c.u('hair')) + K.P(K.blob(61, hy + 26, 11, 14, R, 0.2, 7), c.u('hair'));
  hd += K.E(-18, hy - 42, 26, 14, '#fff8ee', ' opacity="0.45"');
  hd += CH.face(c, fx, hy, head, o.face || 'smile', 'j', R);
  if (o.tenugui) hd += CH.tenugui(c, 0, hy, head, -1);
  var armR = aR.sleeve + aR.hand;
  if (o.hold === 'kasa') armR = aR.sleeve + CH.kasa(c, hr[0] + 6, hr[1] - 6, 130, -10, { seed: 9 }) + aR.hand;
  var armL = aL.sleeve + aL.hand;
  if (o.wave === 'L') armL = CH.waveArm(c, armL, 1); else if (o.wave) armR = CH.waveArm(c, armR);
  var inner = back + feet + bd + armL + (o.armFront ? '' : armR) + mf + hd + (o.armFront ? armR : '') + (o.extra || '');
  var g = '<g' + c.f(c.chf || 'ch') + '>' + inner + '</g>';
  if (o.breathe !== false) g = '<g class="' + c.cl('br') + '">' + g + '</g>';
  if (o.anim) g = '<g class="' + o.anim + '">' + g + '</g>';
  return '<g class="' + (o.cls || '') + '"><g' + K.tr(o.x, o.y, o.s || 1, o.rot, o.flip) + '>' + g + '</g></g>';
};

/* ---------------------------------------------------------------- おばあさん */
CH.baasan = function (c, o) {
  CH.grads(c); CH.css(c);
  var C = CH.col, R = K.rng(o.seed || 33), s = '', sit = o.pose === 'sit', fx = o.fx == null ? 8 : o.fx;
  var hy = sit ? -228 : -270, sy = sit ? -160 : -186, head = 66;
  var hl = o.hl || (sit ? [-42, -66] : [-66, -106]), hr = o.hr || (sit ? [42, -66] : [66, -106]);
  var vol = o.light === 'L' ? c.u('volL') : c.u('vol');
  var body = sit ? 'M-54 -170C-94 -144 -116 -70 -118 -14C-66 6 66 6 118 -14C116 -70 94 -144 54 -170C28 -184 -28 -184 -54 -170Z'
    : 'M-54 -196C-74 -176 -84 -114 -86 -20C-52 -5 52 -5 86 -20C84 -114 74 -176 54 -196C28 -210 -28 -210 -54 -196Z';
  var feet = sit ? '' : K.E(-28, -7, 24, 10, '#4a3326') + K.E(28, -7, 24, 10, '#4a3326') + K.E(-28, -14, 13, 7, '#efe2cf') + K.E(28, -14, 13, 7, '#efe2cf');
  var bd = K.P(body, c.u('ba'));
  bd += K.strokes(c, body, [-120, sy - 20, 240, 220], [C.baD, C.baL, '#6e2f24'], 9, R, { w: [8, 18], op: [0.1, 0.2], ang: 1.5, len: 90 });
  // まえかけ（うすい ちゃいろ）
  var ap = sit ? 'M-40 -96C-46 -60 -50 -30 -52 -8C-20 0 20 0 52 -8C50 -30 46 -60 40 -96Z' : 'M-38 -104C-44 -70 -48 -40 -50 -14C-20 -6 20 -6 50 -14C48 -40 44 -70 38 -104Z';
  bd += K.P(ap, '#c9b38f', ' opacity="0.92"') + K.P(ap, vol);
  bd += K.P('M-32 ' + (sy - 10) + 'L4 ' + (sy + 48) + 'L34 ' + (sy - 10) + 'L21 ' + (sy - 14) + 'L4 ' + (sy + 24) + 'L-19 ' + (sy - 14) + 'Z', '#f1e8d6');
  var oy = sit ? -110 : -124;
  bd += K.P('M' + (sit ? -84 : -70) + ' ' + (oy - 2) + 'C-30 ' + (oy + 9) + ' 30 ' + (oy + 9) + ' ' + (sit ? 84 : 70) + ' ' + (oy - 2) + 'L' + (sit ? 88 : 72) + ' ' + (oy + 18) + 'C30 ' + (oy + 29) + ' -30 ' + (oy + 29) + ' ' + (sit ? -88 : -72) + ' ' + (oy + 18) + 'Z', c.u('obiB'));
  bd += K.P(body, vol);
  var aL = CH.arm(c, [-50, sy + 4], hl, c.u('ba'), 28, 18), aR = CH.arm(c, [50, sy + 4], hr, c.u('ba'), 28, 18);
  var hd = '';
  // おだんご
  hd += K.P(K.blob(-8, hy - 72, 30, 24, R, 0.1, 8), c.u('hair')) + K.S('M-30 ' + (hy - 78) + 'L18 ' + (hy - 86), '#8a5a3a', 5);
  hd += K.P(K.blob(-58, hy + 6, 18, 26, R, 0.12, 7), c.u('hair')) + K.P(K.blob(58, hy + 6, 18, 26, R, 0.12, 7), c.u('hair'));
  hd += K.Cc(0, hy, head, c.u('skin'));
  hd += K.E(-62 + fx * 0.3, hy + 10, 10, 15, '#e9b493') + K.E(62 + fx * 0.3, hy + 10, 10, 15, '#e9b493');
  // かみ（まえがみ）
  hd += K.P('M' + (-head - 2) + ' ' + (hy + 6) + 'C' + (-head - 6) + ' ' + (hy - 60) + ' -30 ' + (hy - head - 8) + ' 2 ' + (hy - head - 6) + 'C36 ' + (hy - head - 8) + ' ' + (head + 6) + ' ' + (hy - 60) + ' ' + (head + 2) + ' ' + (hy + 6) +
    'C' + (head - 6) + ' ' + (hy - 20) + ' 40 ' + (hy - 40) + ' ' + (fx + 4) + ' ' + (hy - 40) + 'C-30 ' + (hy - 42) + ' ' + (-head + 6) + ' ' + (hy - 20) + ' ' + (-head - 2) + ' ' + (hy + 6) + 'Z', c.u('hair'));
  hd += K.S('M' + (fx + 2) + ' ' + (hy - 42) + 'C-10 ' + (hy - 50) + ' -30 ' + (hy - 58) + ' -44 ' + (hy - 50) + 'M' + (fx + 8) + ' ' + (hy - 42) + 'C24 ' + (hy - 50) + ' 40 ' + (hy - 58) + ' 52 ' + (hy - 46), '#cfc8c0', 2.5, ' opacity="0.8"');
  hd += CH.face(c, fx, hy + 4, head, o.face || 'smile', 'b', R);
  var armR = aR.sleeve + aR.hand;
  if (o.wave) armR = CH.waveArm(c, armR);
  var inner = feet + bd + aL.sleeve + aL.hand + armR + hd + (o.extra || '');
  var g = '<g' + c.f(c.chf || 'ch') + '>' + inner + '</g>';
  if (o.breathe !== false) g = '<g class="' + c.cl('br') + '" style="animation-delay:-1.3s">' + g + '</g>';
  if (o.anim) g = '<g class="' + o.anim + '">' + g + '</g>';
  return '<g class="' + (o.cls || '') + '"><g' + K.tr(o.x, o.y, o.s || 1, o.rot, o.flip) + '>' + g + '</g></g>';
};

/* ---------------------------------------------------------------- おじぞうさま */
// o: x,y,s, seed, base(だい), snow(0..1), hat:true, tenu:true, walk:true, tone(いしの いろ ずれ), hatAnim(class), cls, fx
CH.jizo = function (c, o) {
  CH.grads(c); CH.css(c);
  var C = CH.col, R = K.rng(o.seed || 51), s = '', fx = o.fx == null ? 4 : o.fx;
  var b0 = o.base ? -30 : 0, hy = b0 - 190, hr = 56;
  var body = 'M-50 ' + (b0 - 146) + 'C-68 ' + (b0 - 114) + ' -76 ' + (b0 - 56) + ' -74 ' + (b0 - 2) + 'C-40 ' + (b0 + 8) + ' 40 ' + (b0 + 8) + ' 74 ' + (b0 - 2) + 'C76 ' + (b0 - 56) + ' 68 ' + (b0 - 114) + ' 50 ' + (b0 - 146) + 'C28 ' + (b0 - 160) + ' -28 ' + (b0 - 160) + ' -50 ' + (b0 - 146) + 'Z';
  if (o.base) {
    s += K.P('M-86 -4C-88 -18 -84 -30 -70 -34C-30 -40 30 -40 70 -34C84 -30 88 -18 86 -4C40 6 -40 6 -86 -4Z', c.u('stoneB'));
    s += K.P('M-84 -24C-40 -34 40 -34 84 -24', 'none', ' stroke="#e2e0da" stroke-width="4" opacity="0.6"');
  }
  if (o.walk) s += K.E(-28, b0 - 2, 22, 11, '#7b797e') + K.E(30, b0 - 2, 22, 11, '#7b797e');
  s += K.P(body, c.u('stoneB'));
  // ころもの しわ
  s += K.S('M-30 ' + (b0 - 60) + 'C-34 ' + (b0 - 36) + ' -36 ' + (b0 - 18) + ' -40 ' + (b0 - 2) + 'M28 ' + (b0 - 64) + 'C32 ' + (b0 - 40) + ' 34 ' + (b0 - 20) + ' 38 ' + (b0 - 2) + 'M0 ' + (b0 - 50) + 'C2 ' + (b0 - 30) + ' 1 ' + (b0 - 14) + ' 2 ' + (b0 + 2), '#6d6b72', 4, ' opacity="0.35"');
  s += K.strokes(c, body, [-80, b0 - 160, 160, 165], ['#8f8d93', '#d4d2cb', '#6b6a72', '#9aa092'], 10, R, { w: [8, 16], op: [0.12, 0.25], ang: 1.5, len: 60 });
  // いしの しみ
  for (var i = 0; i < 9; i++) s += K.Cc(-50 + R() * 100, b0 - 140 + R() * 130, 2 + R() * 5, R() < 0.5 ? '#86858a' : '#a3a596', ' opacity="0.35"');
  // て（がっしょう）
  s += K.P('M-26 ' + (b0 - 70) + 'C-22 ' + (b0 - 96) + ' -8 ' + (b0 - 120) + ' 0 ' + (b0 - 124) + 'C8 ' + (b0 - 120) + ' 22 ' + (b0 - 96) + ' 26 ' + (b0 - 70) + 'C14 ' + (b0 - 62) + ' -14 ' + (b0 - 62) + ' -26 ' + (b0 - 70) + 'Z', c.u('stone'));
  s += K.S('M0 ' + (b0 - 122) + 'L0 ' + (b0 - 72), '#7d7b80', 2.5, ' opacity="0.6"');
  s += K.S('M-46 ' + (b0 - 110) + 'C-40 ' + (b0 - 86) + ' -32 ' + (b0 - 74) + ' -24 ' + (b0 - 70) + 'M46 ' + (b0 - 110) + 'C40 ' + (b0 - 86) + ' 32 ' + (b0 - 74) + ' 24 ' + (b0 - 70), '#6d6b72', 3.5, ' opacity="0.4"');
  // よだれかけ
  var bib = 'M-46 ' + (b0 - 150) + 'C-26 ' + (b0 - 136) + ' 26 ' + (b0 - 136) + ' 46 ' + (b0 - 150) + 'L42 ' + (b0 - 120) + 'C30 ' + (b0 - 100) + ' -30 ' + (b0 - 100) + ' -42 ' + (b0 - 120) + 'Z';
  s += K.P(bib, c.u('bib'));
  s += K.strokes(c, bib, [-50, b0 - 155, 100, 60], ['#e8715a', '#8e2a26'], 5, R, { w: [5, 10], op: [0.15, 0.3], ang: 0.2, len: 50 });
  s += K.S('M-44 ' + (b0 - 148) + 'C-24 ' + (b0 - 134) + ' 24 ' + (b0 - 134) + ' 44 ' + (b0 - 148), '#f08a72', 3, ' opacity="0.6"');
  s += K.P(body, c.u('vol'));
  // あたま
  var hd = K.E(-hr + 2, hy + 10, 11, 22, '#9b9a9a') + K.E(hr - 2, hy + 10, 11, 22, '#8d8c90');
  hd += K.Cc(0, hy, hr, c.u('stone'));
  hd += K.E(-16, hy - 30, 20, 12, '#f2f0ea', ' opacity="0.35"');
  for (i = 0; i < 4; i++) hd += K.Cc(-30 + R() * 60, hy - 30 + R() * 50, 2 + R() * 3, '#8a898d', ' opacity="0.3"');
  hd += K.Cc(fx * 0.7, hy - 22, 3, '#8d8b90', ' opacity="0.7"');
  hd += CH.face(c, fx, hy + 2, hr * 1.12, 'kind', 'z', R);
  // ゆき
  var sn = '';
  if (o.snow) {
    var a = o.snow;
    sn += K.P(K.smooth([[-hr * 0.97, hy - 12], [-hr * 0.78, hy - hr * 0.72 - 4 * a], [-hr * 0.3, hy - hr - 6 - 14 * a], [hr * 0.25, hy - hr - 4 - 16 * a], [hr * 0.8, hy - hr * 0.7 - 4 * a], [hr * 1.0, hy - 10], [hr * 0.84, hy - 18], [hr * 0.62, hy - hr * 0.42], [hr * 0.3, hy - hr * 0.5], [-hr * 0.1, hy - hr * 0.46], [-hr * 0.5, hy - hr * 0.5], [-hr * 0.8, hy - 22]], true), c.u('snowC'));
    sn += K.P(K.blob(-42, b0 - 150, 19, 7 + 3 * a, R, 0.15, 7), c.u('snowC')) + K.P(K.blob(43, b0 - 150, 19, 7 + 3 * a, R, 0.15, 7), c.u('snowC'));
    if (o.base) sn += K.P('M-88 -18C-80 -40 -40 -44 -10 -40C30 -46 80 -40 88 -18C70 -24 40 -20 0 -22C-40 -20 -70 -24 -88 -18Z', c.u('snowC'));
  }
  var hat = '';
  if (o.hat) hat = CH.kasa(c, 0, hy - 30, 176, o.hatRot || (R() * 8 - 4), { seed: o.seed + 3, snow: o.hatSnow });
  if (o.hatCls) hat = '<g class="' + o.hatCls + '">' + hat + '</g>';
  if (o.tenu) hd += o.tenuCls ? '<g class="' + o.tenuCls + '">' + CH.tenugui(c, 0, hy, hr, 1, true) + '</g>' : CH.tenugui(c, 0, hy, hr, 1, true);
  var inner = o.hatCls ? '<g' + c.f(c.chf || 'ch') + '>' + s + hd + sn + '</g>' + hat : '<g' + c.f(c.chf || 'ch') + '>' + s + hd + sn + hat + '</g>';
  inner += o.extra || '';
  if (o.bob) inner = '<g class="' + o.bob + '">' + inner + '</g>';
  return '<g class="' + (o.cls || '') + '"><g' + K.tr(o.x, o.y, o.s || 1, o.rot, o.flip) + '>' + inner + '</g></g>';
};

/* かさじぞう — けしき（そら・やま・ゆきの はら・すぎ・いえ・ひかり） */
var E = {};
// 紙の いろ（いちばん した）
E.base = function (c, col) { return '<rect x="-60" y="-60" width="1720" height="1320" fill="' + (col || '#f6f0e4') + '"/>'; };
// そら: st=グラデーション, washes=[[cx,cy,rx,ry,col,op],...]
E.sky = function (c, name, st, washes, seed) {
  var R = K.rng(seed || 9), s = '<rect x="-80" y="-80" width="1760" height="1360" fill="' + c.lg(name, [0, 0, 0, 1200], st, 1) + '"/>', w2 = '';
  (washes || []).forEach(function (w) { w2 += K.P(K.blob(w[0], w[1], w[2], w[3], R, 0.22, 11), w[4], ' opacity="' + w[5] + '"'); });
  return '<g' + c.f('wash') + '>' + s + '</g>' + (w2 ? '<g' + c.f('cloud') + '>' + w2 + '</g>' : '');
};
// うねった りょうせん（下は 1300 まで）
E.ridge = function (c, y, amp, seed, fill, o) {
  o = o || {};
  var R = K.rng(seed), pts = [[-120, 1320]], n = o.n || 12, x0 = o.x0 == null ? -120 : o.x0, x1 = o.x1 == null ? 1720 : o.x1;
  for (var i = 0; i <= n; i++) {
    var t = i / n, x = x0 + (x1 - x0) * t;
    var yy = y + (o.fn ? o.fn(t, x) : 0) + Math.sin(t * (o.freq || 6) + seed) * amp * 0.6 + (R() * 2 - 1) * amp * 0.5;
    pts.push([x, yy]);
  }
  pts.push([1720, 1320]);
  var d = 'M-120 1320' + K.smooth(pts.slice(1, -1), false).replace(/^M/, 'L') + 'L1720 1320Z';
  var br = '';
  if (o.brush !== false) {
    var top = Math.min.apply(null, pts.map(function (p) { return p[1]; }));
    br = K.strokes(c, d, [x0, top, x1 - x0, 260], o.brush || ['#ffffff', '#8f95c4', '#b9bde0'], o.nb || 14, R, { w: [10, 34], op: [0.1, 0.24], ang: 0.02, angJ: 0.12, len: 260 });
  }
  return { d: d, pts: pts.slice(1, -1), s: K.P(d, fill, o.extra || '') + br };
};
// とおい やま（ゆきの みね）
E.mountains = function (c, y, peaks, col, snowCol, seed, flt) {
  var R = K.rng(seed), s = '';
  peaks.forEach(function (p) { // [x, h, w]
    var x = p[0], h = p[1], w = p[2];
    var pts = [[x - w, y + 40], [x - w * 0.55, y - h * 0.45 + R() * 20], [x - w * 0.18, y - h * 0.9], [x, y - h], [x + w * 0.2, y - h * 0.86], [x + w * 0.5, y - h * 0.5 + R() * 20], [x + w, y + 40]];
    var d = K.smooth(pts, false) + 'Z';
    s += K.P(d, col);
    // ゆきの ずきん
    var sp = [[x - w * 0.34, y - h * 0.62], [x - w * 0.18, y - h * 0.9], [x, y - h], [x + w * 0.2, y - h * 0.86], [x + w * 0.36, y - h * 0.6], [x + w * 0.2, y - h * 0.66 + 14], [x + w * 0.08, y - h * 0.58], [x - w * 0.06, y - h * 0.7 + 10], [x - w * 0.2, y - h * 0.56]];
    s += K.P(K.smooth(sp, true), snowCol, ' opacity="0.9"');
  });
  return '<g' + c.f(flt || 'far') + '>' + s + '</g>';
};
// ゆきを かぶった すぎ
E.cedar = function (c, x, y, h, seed, o) {
  o = o || {};
  var R = K.rng(seed), s = '', w = h * 0.36, tiers = o.tiers || 6;
  var dk = o.dark || '#2d4a4a', md = o.mid || '#466a62', sn = o.snow || '#f4f6fb', snD = o.snowD || '#bcc6df';
  s += K.P('M' + r1(x - h * 0.03) + ' ' + y + 'L' + r1(x - h * 0.015) + ' ' + r1(y - h * 0.5) + 'L' + r1(x + h * 0.015) + ' ' + r1(y - h * 0.5) + 'L' + r1(x + h * 0.03) + ' ' + y + 'Z', o.trunk || '#5a4436');
  var P = ['', '', '', ''], x0 = x, lean = (R() - 0.5) * h * 0.06;
  for (var i = 0; i < tiers; i++) {
    var t = i / (tiers - 1), ty = y - h * 0.12 - t * h * 0.82 + (R() - 0.5) * h * 0.04, tw = w * (1 - t * 0.78) * (0.82 + R() * 0.34), th = h * (0.22 + R() * 0.08);
    x = x0 + (R() - 0.5) * tw * 0.16 + t * lean;
    var pts = [[x - tw, ty + 6 * R()], [x - tw * 0.6, ty - th * 0.35], [x - tw * 0.15 + R() * 6, ty - th], [x + tw * 0.12, ty - th * 0.95], [x + tw * 0.6, ty - th * 0.32], [x + tw, ty + 6 * R()], [x + tw * 0.4, ty + th * 0.12], [x - tw * 0.4, ty + th * 0.1]];
    P[i % 2] += K.smooth(pts, true);
    var spts = [[x - tw * 0.95, ty - 2], [x - tw * 0.55, ty - th * 0.38], [x - tw * 0.12, ty - th * 0.62], [x + tw * 0.25, ty - th * 0.52], [x + tw * 0.7, ty - th * 0.28], [x + tw * 0.92, ty - 4], [x + tw * 0.5, ty - th * 0.12], [x + tw * 0.1, ty - th * 0.22 + R() * 8], [x - tw * 0.4, ty - th * 0.1]];
    P[2] += K.smooth(spts, true);
    if (!o.simple) P[3] += K.smooth([[x + tw * 0.92, ty - 4], [x + tw * 0.5, ty - th * 0.12], [x + tw * 0.1, ty - th * 0.2], [x - tw * 0.3, ty - th * 0.1], [x + tw * 0.2, ty - th * 0.02], [x + tw * 0.6, ty + 2]], true);
  }
  x = x0;
  s += K.P(P[0], dk) + K.P(P[1], md) + K.P(P[2], sn) + (P[3] ? K.P(P[3], snD, ' opacity="0.7"') : '');
  return s;
};
// かやぶきの いえ。o: glow(まどの あかり 0..1), door(open), smoke, snow
E.hut = function (c, x, y, s, o) {
  o = o || {};
  var R = K.rng(o.seed || 61), g = '';
  c.lg('thatch', [0, 0, 0, 1], [[0, '#a8875a'], [0.5, '#80623d'], [1, '#5a4129']]);
  c.lg('wall', [0, 0, 1, 0], [[0, '#d9ccb2'], [1, '#a99a83']]);
  c.lg('wood', [0, 0, 0, 1], [[0, '#6e5040'], [1, '#4a3327']]);
  c.rg('win', [0.5, 0.5, 0.6], [[0, '#fff1c4'], [0.5, '#ffd27a'], [1, '#e89a45']]);
  c.lg('snowR', [0, 0, 0, 1], [[0, '#ffffff'], [0.6, '#eef1f8'], [1, '#b9c2de']]);
  // かべ
  g += K.P('M-250 -10L-250 -230L250 -230L250 -10Z', c.u('wall'));
  g += K.P('M-262 -6L-262 -236L-236 -236L-236 -6ZM236 -6L236 -236L262 -236L262 -6ZM-20 -6L-20 -236L4 -236L4 -6ZM-262 -236L262 -236L262 -210L-262 -210Z', c.u('wood'));
  g += K.P('M-262 -6L262 -6L262 10L-262 10Z', '#4a3327');
  // まど（こうし）
  var wx = 70, wy = -190, ww = 130, wh = 92;
  g += K.P('M' + wx + ' ' + wy + 'h' + ww + 'v' + wh + 'h-' + ww + 'Z', o.glow ? c.u('win') : '#3c2d2a');
  var lat = '';
  for (var i = 1; i < 5; i++) lat += 'M' + (wx + ww * i / 5) + ' ' + wy + 'v' + wh;
  lat += 'M' + wx + ' ' + (wy + wh / 2) + 'h' + ww;
  g += K.S(lat, '#4a3327', 6) + K.S('M' + wx + ' ' + wy + 'h' + ww + 'v' + wh + 'h-' + ww + 'Z', '#4a3327', 9);
  // とぐち
  var dx = -190, dw = 140, dh = 200;
  g += K.P('M' + dx + ' -8v-' + dh + 'h' + dw + 'v' + dh + 'Z', o.door ? c.u('win') : '#5b4536');
  if (!o.door) g += K.S('M' + (dx + dw / 2) + ' -8v-' + dh + 'M' + dx + ' -' + (dh * 0.5) + 'h' + dw, '#3e2c22', 5, ' opacity="0.6"');
  else g += K.P('M' + (dx + dw * 0.62) + ' -8v-' + dh + 'h' + (dw * 0.5) + 'v' + dh + 'Z', '#5b4536');
  g += K.S('M' + dx + ' -8v-' + dh + 'h' + dw + 'v' + dh, '#3e2c22', 8);
  // やね（かやぶき）
  var roof = K.smooth([[-330, -200], [-300, -260], [-210, -360], [-90, -440], [0, -462], [90, -440], [210, -360], [300, -260], [330, -200], [200, -214], [0, -220], [-200, -214]], true);
  g += K.P(roof, c.u('thatch'));
  var st = '';
  for (i = 0; i < 70; i++) {
    var t = R(), xx = -310 + t * 620, top = -200 - (1 - Math.pow(Math.abs(t * 2 - 1), 1.6)) * 250, len = 40 + R() * 70;
    st += K.S('M' + r1(xx) + ' ' + r1(top + R() * 40) + 'l' + r1((t - 0.5) * 30) + ' ' + r1(len), R() < 0.5 ? '#4f3a24' : '#c4a370', r1(2 + R() * 3), ' opacity="' + r1(30 + R() * 40) / 100 + '"');
  }
  g += '<g' + c.f('dry') + '>' + st + '</g>';
  g += K.P('M-330 -200C-200 -214 200 -214 330 -200C320 -186 200 -194 0 -196C-200 -194 -320 -186 -330 -200Z', '#3f2c1d', ' opacity="0.8"');
  // やねの ゆき
  if (o.snow !== false) {
    var sp = [[-306, -258], [-262, -300], [-200, -372], [-90, -452], [0, -478], [100, -450], [210, -372], [268, -300], [306, -258], [268, -266], [232, -296], [180, -288], [130, -318], [70, -302], [10, -326], [-50, -306], [-110, -326], [-170, -296], [-230, -302], [-272, -272]];
    g += K.P(K.smooth(sp, true), c.u('snowR'));
    // つらら
    var ic = '';
    for (i = 0; i < 7; i++) { var ix = -270 + i * 88 + R() * 30; ic += 'M' + r1(ix - 5) + ' -200L' + r1(ix) + ' ' + r1(-178 + R() * 14) + 'L' + r1(ix + 5) + ' -200Z'; }
    g += K.P(ic, '#e8eefa', ' opacity="0.85"');
  }
  var out = '<g' + K.tr(x, y, s) + '><g' + c.f('wc') + '>' + g + '</g>';
  // あかりの にじみ
  if (o.glow) out += K.soft(c, wx + ww / 2, wy + wh / 2, 160, 110, '#ffcf6e', o.glow, 'glowW');
  if (o.door) out += K.soft(c, dx + dw / 2, -100, 170, 170, '#ffcf6e', 0.7, 'glowW');
  out += '</g>';
  return out;
};
// けむり（ゆらゆら）
E.smoke = function (c, x, y, s) {
  if (!c.made.smcss) {
    c.made.smcss = 1;
    c.add(c.sel('sm') + '{transform-box:fill-box;transform-origin:50% 100%;animation:' + c.id('ksm') + ' 7s ease-in-out infinite alternate}@keyframes ' + c.id('ksm') + '{from{transform:translateX(-8px) scaleX(0.95);opacity:.7}to{transform:translateX(14px) scaleX(1.08);opacity:1}}');
  }
  var R = K.rng(4), d = '';
  for (var i = 0; i < 5; i++) d += K.E(x + i * 14 * s + (R() - 0.5) * 20, y - i * 60 * s, (26 + i * 10) * s, (22 + i * 6) * s, '#e9e6ef', ' opacity="' + r1((0.5 - i * 0.08) * 100) / 100 + '"');
  return '<g class="' + c.cl('sm') + '"><g' + c.f('b8') + '>' + d + '</g></g>';
};
// ゆきの はらの かげ・つや
E.snowShade = function (c, pts, col, op, w) {
  return K.S(K.smooth(pts, false), col, w || 14, ' opacity="' + op + '"');
};
// あしあと
E.prints = function (c, pts, col) {
  var s = '';
  pts.forEach(function (p, i) { s += K.E(p[0] + (i % 2 ? 8 : -8), p[1], p[2] || 12, (p[2] || 12) * 0.45, col || '#a9b3d6', ' opacity="0.55"'); });
  return s;
};
// きらきら（ゆっくり ひかる）
E.twinkles = function (c, n, R, box, col, size) {
  if (!c.made.twcss) {
    c.made.twcss = 1;
    c.add(c.sel('tw') + '{transform-box:fill-box;transform-origin:50% 50%;animation:' + c.id('ktw') + ' 2.6s ease-in-out infinite}@keyframes ' + c.id('ktw') + '{0%,100%{opacity:.15;transform:scale(.6)}50%{opacity:1;transform:scale(1)}}');
  }
  var s = '';
  for (var i = 0; i < n; i++) {
    var x = box[0] + R() * box[2], y = box[1] + R() * box[3], z = size * (0.6 + R() * 0.7);
    s += '<path class="' + c.cl('tw') + '" style="animation-delay:' + t1(-R() * 2.6) + 's;animation-duration:' + t1(2 + R() * 2) + 's" d="M' + r1(x) + ' ' + r1(y - z) + 'Q' + r1(x + z * 0.15) + ' ' + r1(y - z * 0.15) + ' ' + r1(x + z) + ' ' + r1(y) + 'Q' + r1(x + z * 0.15) + ' ' + r1(y + z * 0.15) + ' ' + r1(x) + ' ' + r1(y + z) + 'Q' + r1(x - z * 0.15) + ' ' + r1(y + z * 0.15) + ' ' + r1(x - z) + ' ' + r1(y) + 'Q' + r1(x - z * 0.15) + ' ' + r1(y - z * 0.15) + ' ' + r1(x) + ' ' + r1(y - z) + 'Z" fill="' + col + '"/>';
  }
  return '<g pointer-events="none">' + s + '</g>';
};
// いえの なか（いたの かべ・はしら・ゆか）。warm: ひの あかるさ
E.room = function (c, o) {
  o = o || {};
  var R = K.rng(o.seed || 31), g = '';
  g += '<rect x="-60" y="-60" width="1720" height="1320" fill="' + c.lg('rwall', [0, 0, 0, 1200], [[0, '#3a2a26'], [0.55, '#5e4334'], [0.75, '#6b4c38']], 1) + '"/>';
  // いたの め
  var pl = '';
  for (var i = 0; i < 16; i++) { var x = -40 + i * 110 + R() * 30; pl += 'M' + r1(x) + ' -40C' + r1(x + R() * 6 - 3) + ' 300 ' + r1(x + R() * 6 - 3) + ' 500 ' + r1(x) + ' 800'; }
  g += K.S(pl, '#2a1e1a', 4, ' opacity="0.3"');
  g += K.strokes(c, 'M-60 -60H1660V820H-60Z', [-60, -60, 1720, 880], ['#7a5a44', '#2e2220', '#8a6a4c'], 28, R, { w: [20, 50], op: [0.05, 0.12], ang: 1.57, angJ: 0.2, len: 300 });
  // はしら と はり
  g += K.P('M-60 90H1660V140H-60Z', '#2e211c') + K.P('M-60 140H1660V150H-60Z', '#5a4232', ' opacity="0.6"');
  (o.posts || [180, 1420]).forEach(function (x) { g += K.P('M' + (x - 30) + ' 140H' + (x + 30) + 'V820H' + (x - 30) + 'Z', '#33251f') + K.P('M' + (x - 30) + ' 140H' + (x - 18) + 'V820H' + (x - 30) + 'Z', '#6a4c3a', ' opacity="0.5"'); });
  // ゆか（いた）
  g += '<path d="M-60 800H1660V1260H-60Z" fill="' + c.lg('rfloor', [0, 800, 0, 1200], [[0, '#7a5638'], [1, '#4c3424']], 1) + '"/>';
  var fl = '';
  for (i = 0; i < 9; i++) { var yy = 820 + i * i * 6 + i * 12; fl += 'M-60 ' + yy + 'C400 ' + (yy + R() * 6) + ' 1200 ' + (yy - R() * 6) + ' 1660 ' + yy; }
  g += K.S(fl, '#3a281c', 4, ' opacity="0.5"');
  // むしろ（ござ）
  if (o.mat) g += K.P('M180 900L1420 900L1560 1180L40 1180Z', '#b89a62', ' opacity="0.9"') + K.S('M200 940H1400M160 1000H1440M120 1060H1490M80 1120H1520', '#8a6c3e', 4, ' opacity="0.5"');
  return '<g' + c.f('wc') + '>' + g + '</g>';
};
// まど（そとの ゆき・よる）
E.window = function (c, x, y, w, h, night) {
  var g = '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="' + c.lg('winSky' + (night ? 'n' : ''), [0, 0, 0, 1], night ? [[0, '#1e2a52'], [1, '#4a5a8a']] : [[0, '#9fb0d6'], [1, '#e2e6f2']]) + '"/>';
  g += K.P('M' + x + ' ' + (y + h * 0.7) + 'Q' + (x + w * 0.5) + ' ' + (y + h * 0.6) + ' ' + (x + w) + ' ' + (y + h * 0.72) + 'V' + (y + h) + 'H' + x + 'Z', night ? '#8b98c4' : '#f6f7fb');
  var R = K.rng(x | 0), fl = '';
  for (var i = 0; i < 14; i++) fl += K.Cc(x + R() * w, y + R() * h * 0.7, 2 + R() * 4, '#ffffff', ' opacity="0.8"');
  g += fl;
  var lat = '';
  for (i = 1; i < 4; i++) lat += 'M' + (x + w * i / 4) + ' ' + y + 'v' + h;
  for (i = 1; i < 3; i++) lat += 'M' + x + ' ' + (y + h * i / 3) + 'h' + w;
  g += K.S(lat, '#2e211c', 8) + K.S('M' + x + ' ' + y + 'h' + w + 'v' + h + 'h-' + w + 'Z', '#2e211c', 16);
  return '<g' + c.f('wc') + '>' + g + '</g>';
};
// はの ない き（えだを ランダムに のばす）
E.bareTree = function (c, x, y, h, seed, col, snow) {
  var R = K.rng(seed), d = [], sn = '';
  function br(x0, y0, ang, len, w, depth) {
    var x1 = x0 + Math.cos(ang) * len, y1 = y0 + Math.sin(ang) * len, bend = (R() - 0.5) * len * 0.3;
    var mx = (x0 + x1) / 2 + Math.cos(ang + 1.57) * bend, my = (y0 + y1) / 2 + Math.sin(ang + 1.57) * bend;
    d.push([w, 'M' + r1(x0) + ' ' + r1(y0) + 'Q' + r1(mx) + ' ' + r1(my) + ' ' + r1(x1) + ' ' + r1(y1)]);
    if (snow && w > 4 && Math.cos(ang) !== 0 && Math.abs(Math.sin(ang)) < 0.8) sn += 'M' + r1(x0) + ' ' + r1(y0 - w * 0.4) + 'Q' + r1(mx) + ' ' + r1(my - w * 0.6) + ' ' + r1(x1) + ' ' + r1(y1 - w * 0.3);
    if (depth <= 0) return;
    var n = depth > 2 ? 2 : 2 + (R() < 0.4 ? 1 : 0);
    for (var i = 0; i < n; i++) br(x1, y1, ang + (i - (n - 1) / 2) * (0.5 + R() * 0.4) + (R() - 0.5) * 0.3, len * (0.62 + R() * 0.2), w * 0.66, depth - 1);
  }
  br(x, y, -1.57 + (R() - 0.5) * 0.2, h * 0.36, h * 0.07, 4);
  var s = '', byW = {};
  d.forEach(function (q) { var k = Math.max(2, Math.round(q[0])); byW[k] = (byW[k] || '') + q[1]; });
  Object.keys(byW).forEach(function (k) { s += K.S(byW[k], col || '#4a3c44', k); });
  if (sn) s += K.S(sn, '#f4f6fb', 5, ' opacity="0.85"');
  return s;
};

/* かさじぞう — こもの（まちの ひと・たわら・おもち・さかな・やさい・たからばこ・そり・いろり） */
var PR = {};
// かさ（わがさ）を さした まちの ひと。かおは かさで かくれる
PR.walker = function (c, o) {
  var R = K.rng(o.seed || 1), s = '', col = o.col || '#6a7f5a', ucol = o.ucol || '#c45a4a';
  var id = 'wk' + col.slice(1);
  c.lg(id, [0.1, 0, 0.9, 1], [[0, K.mix(col, '#ffffff', 0.25)], [0.5, col], [1, K.mix(col, '#101020', 0.4)]]);
  c.rg('u' + ucol.slice(1), [0.4, 0.2, 0.9], [[0, K.mix(ucol, '#ffffff', 0.3)], [0.6, ucol], [1, K.mix(ucol, '#101020', 0.35)]]);
  s += K.E(-20, -6, 20, 8, '#3c2c24') + K.E(22, -6, 20, 8, '#3c2c24');
  var body = 'M-46 -190C-62 -170 -70 -110 -72 -16C-40 -4 40 -4 72 -16C70 -110 62 -170 46 -190C24 -200 -24 -200 -46 -190Z';
  s += K.P(body, c.u(id)) + K.P(body, c.u('vol'));
  s += K.P('M-62 -110C-30 -102 30 -102 64 -110L66 -94C30 -86 -30 -86 -64 -94Z', o.obi || '#3e3434', ' opacity="0.85"');
  if (o.bundle) s += K.P(K.blob(54, -120, 34, 30, R, 0.12, 8), o.bundle) + K.S('M40 -146Q54 -160 70 -146', K.mix(o.bundle, '#000000', 0.3), 4);
  s += K.Cc(0, -214, 38, c.u('skin')) + K.P('M-38 -218C-40 -250 -20 -256 0 -256C20 -256 40 -250 38 -218C30 -236 -30 -236 -38 -218Z', o.hair || '#3a2c28') + K.E(-12, -210, 4, 5, '#3b2a26') + K.E(12, -210, 4, 5, '#3b2a26') + K.E(-22, -198, 7, 4, c.u('cheek'));
  // わがさ
  var u = 'M-130 -236C-100 -300 -40 -330 0 -332C40 -330 100 -300 130 -236C90 -246 50 -250 0 -250C-50 -250 -90 -246 -130 -236Z';
  s += K.S('M0 -330L6 -120', '#5a4030', 5);
  s += K.P(u, c.u('u' + ucol.slice(1)));
  var ribs = '';
  for (var i = -3; i <= 3; i++) ribs += 'M0 -330Q' + (i * 14) + ' -300 ' + (i * 38) + ' -247';
  s += K.S(ribs, K.mix(ucol, '#000000', 0.35), 2.5, ' opacity="0.45"');
  if (o.snow) s += K.P('M-110 -262C-80 -306 -30 -326 0 -326C30 -326 80 -306 110 -262C70 -282 30 -296 0 -296C-30 -296 -70 -282 -110 -262Z', '#f4f6fb', ' opacity="0.9"');
  var g = '<g' + c.f(c.chf || 'ch') + '>' + s + '</g>';
  if (o.anim) g = '<g class="' + o.anim + '">' + g + '</g>';
  return '<g' + K.tr(o.x, o.y, o.s || 1, 0, o.flip) + '>' + g + '</g>';
};
// たわら（こめ）
PR.tawara = function (c, x, y, s, rot) {
  CH.grads(c);
  var R = K.rng(x | 0), g = '';
  var body = 'M-80 -60C-96 -60 -100 -30 -100 0C-100 30 -96 60 -80 60L80 60C96 60 100 30 100 0C100 -30 96 -60 80 -60Z';
  g += K.P(body, c.u('straw'));
  var st = '';
  for (var i = 0; i < 26; i++) { var yy = -54 + i * 4.3 + R() * 2; st += 'M-90 ' + r1(yy) + 'C-30 ' + r1(yy + 3 * R()) + ' 30 ' + r1(yy - 3 * R()) + ' 90 ' + r1(yy); }
  g += '<g' + c.f('dry') + '>' + K.S(st, CH.col.strawD, 2.2, ' opacity="0.5"') + '</g>';
  g += K.E(-88, 0, 18, 58, '#c59a52') + K.E(88, 0, 18, 58, '#b48a45');
  g += K.E(88, 0, 10, 40, '#9a7036', ' opacity="0.6"');
  [-45, 0, 45].forEach(function (xx) { g += K.P('M' + (xx - 7) + ' -62L' + (xx + 7) + ' -62L' + (xx + 7) + ' 62L' + (xx - 7) + ' 62Z', '#7a5a2e'); });
  g += K.P(body, c.u('vol'));
  return '<g' + K.tr(x, y, s, rot) + '>' + g + '</g>';
};
// かがみもち
PR.mochi = function (c, x, y, s) {
  c.rg('mochi', [0.4, 0.3, 0.75], [[0, '#ffffff'], [0.7, '#f6f1e6'], [1, '#d8d2c6']]);
  var g = '';
  g += K.P('M-80 0L-70 -40L70 -40L80 0Z', '#d9b56c') + K.P('M-90 -40L90 -40L84 -52L-84 -52Z', '#e9cd8c');
  g += K.P('M-80 -52C-80 -10 80 -10 80 -52', '#efe9dc') ;
  g += K.E(0, -84, 78, 38, c.u('mochi')) + K.E(0, -128, 58, 30, c.u('mochi'));
  g += K.P('M-40 -150C-30 -170 30 -170 40 -150C20 -160 -20 -160 -40 -150Z', '#f39a3a') + K.Cc(0, -164, 20, '#f4a03c') + K.Cc(-6, -170, 6, '#ffd08a', ' opacity="0.6"');
  g += K.P('M8 -180C16 -196 30 -198 38 -190C28 -188 18 -184 8 -180Z', '#4f7a3e');
  return '<g' + K.tr(x, y, s) + '>' + g + '</g>';
};
// たい
PR.tai = function (c, x, y, s, rot) {
  c.lg('tai', [0, 0, 0, 1], [[0, '#f2827a'], [0.6, '#d9524a'], [1, '#f7d2c0']]);
  var g = '';
  g += K.P('M-110 0C-80 -50 0 -64 60 -40C90 -28 110 -10 120 0C110 12 90 28 60 38C0 60 -80 46 -110 0Z', c.u('tai'));
  g += K.P('M-110 0L-160 -40C-150 -10 -150 10 -160 40Z', '#d9524a');
  g += K.P('M-40 -50C-20 -80 20 -80 40 -48Z', '#e06a5e');
  var sc = '';
  for (var i = 0; i < 4; i++) for (var j = 0; j < 3; j++) sc += 'M' + (-60 + i * 30) + ' ' + (-24 + j * 18) + 'q8 6 0 12';
  g += K.S(sc, '#b03a35', 2, ' opacity="0.5"');
  g += K.Cc(82, -8, 9, '#fff') + K.Cc(84, -8, 5, '#2a1e1e') + K.S('M104 10Q96 16 88 12', '#9a3430', 3);
  return '<g' + K.tr(x, y, s, rot) + '>' + g + '</g>';
};
// だいこん・にんじん
PR.daikon = function (c, x, y, s, rot) {
  c.lg('dk', [0, 0, 1, 0], [[0, '#ffffff'], [1, '#d9dbe0']]);
  var g = K.P('M-20 -90C-30 -40 -24 30 0 90C24 30 30 -40 20 -90Z', c.u('dk'));
  g += K.P('M-16 -88C-40 -130 -50 -150 -40 -170C-20 -150 -8 -120 -4 -92ZM-2 -92C-10 -140 0 -170 12 -180C18 -150 10 -120 6 -92ZM6 -90C20 -130 40 -150 54 -150C44 -126 26 -104 16 -88Z', '#5f8a45');
  return '<g' + K.tr(x, y, s, rot) + '>' + g + '</g>';
};
PR.ninjin = function (c, x, y, s, rot) {
  var g = K.P('M-14 -50C-16 -10 -6 30 0 60C6 30 16 -10 14 -50Z', '#ec8a3a') + K.S('M-10 -20h8M4 0h8M-6 22h6', '#c4682a', 2) + K.P('M-6 -50C-20 -80 -10 -90 -2 -78C0 -90 10 -92 8 -76C16 -86 24 -78 6 -50Z', '#5f8a45');
  return '<g' + K.tr(x, y, s, rot) + '>' + g + '</g>';
};
// たからばこ と こばん
PR.chest = function (c, x, y, s) {
  c.lg('chest', [0, 0, 0, 1], [[0, '#b5513d'], [1, '#7a2f26']]);
  c.rg('gold', [0.35, 0.3, 0.8], [[0, '#fff6c4'], [0.5, '#f4c84a'], [1, '#b98a1e']]);
  var g = '';
  g += K.P('M-110 0L-110 -90L110 -90L110 0Z', c.u('chest'));
  g += K.P('M-110 -90C-110 -150 110 -150 110 -90Z', '#a24434', ' transform="rotate(-18 -110 -90) translate(0 -6)"');
  // こばん
  var kb = '';
  [[-60, -96], [-20, -104], [24, -100], [64, -94], [-40, -116], [6, -122], [44, -114]].forEach(function (p, i) {
    kb += K.E(p[0], p[1], 22, 30, c.u('gold'), ' transform="rotate(' + ((i % 3) * 25 - 25) + ' ' + p[0] + ' ' + p[1] + ')"');
  });
  g += kb;
  g += K.P('M-110 -90L110 -90L110 -74L-110 -74Z', '#d4a43a') + K.P('M-14 -74h28v40h-28Z', '#e8bd4a') + K.Cc(0, -54, 6, '#7a4a20');
  g += K.P('M-110 0L-110 -90L-94 -90L-94 0ZM94 0L94 -90L110 -90L110 0Z', '#d4a43a', ' opacity="0.85"');
  return '<g' + K.tr(x, y, s) + '>' + g + '</g>';
};
// そり（にもつつき）
PR.sled = function (c, x, y, s, load) {
  c.lg('sledW', [0, 0, 0, 1], [[0, '#9a6e48'], [1, '#5e402b']]);
  var g = '';
  g += K.S('M-230 0L200 0C240 0 260 -20 262 -44', '#5e402b', 14);
  g += K.P('M-220 -20L210 -20L210 -48L-220 -48Z', c.u('sledW'));
  g += K.S('M-180 -20V-2M-60 -20V-2M60 -20V-2M180 -20V-2', '#5e402b', 10);
  g += load || '';
  return '<g' + K.tr(x, y, s) + '>' + g + '</g>';
};
// いろり（よこから すこし みおろす）と ひ
PR.irori = function (c, x, y, s, o) {
  o = o || {};
  c.lg('ash', [0, 0, 0, 1], [[0, '#8a7a6c'], [1, '#5a4c42']]);
  c.rg('fire', [0.5, 0.75, 0.6], [[0, '#fff4b8'], [0.35, '#ffc45a'], [0.75, '#f0702e'], [1, '#c8401e', 0]]);
  c.rg('fglow', [0.5, 0.5, 0.5], [[0, '#ffbe5c', 0.75], [0.4, '#ff9a40', 0.3], [1, '#ff8a30', 0]]);
  var g = '';
  g += K.P('M-250 0L-200 -90L200 -90L250 0Z', '#5a3c2a') + K.P('M-210 -12L-174 -76L174 -76L210 -12Z', c.u('ash'));
  g += K.P('M-250 0L250 0L250 18L-250 18Z', '#3e2a1e');
  // まき
  g += K.S('M-90 -40L40 -60M-40 -64L90 -38M-20 -30L10 -70', '#4a3020', 16) + K.S('M-86 -42L36 -60', '#7a5236', 5, ' opacity="0.6"');
  // つりさげた なべ
  if (o.pot !== false) {
    g += K.S('M0 -1200L0 -230', '#3a2a20', 8) + K.P('M-30 -260h60v-24h-60Z', '#4a3628');
    g += K.S('M-70 -200Q0 -280 70 -200', '#2a2220', 5);
    g += K.P('M-80 -200C-80 -140 -50 -120 0 -120C50 -120 80 -140 80 -200Z', '#2c2a2e') + K.E(0, -200, 80, 14, '#3e3a40') + K.E(-30, -170, 18, 28, '#5a5760', ' opacity="0.4"');
  }
  var fl = '<g class="kzfl1">' + K.P('M-50 -50C-60 -100 -20 -120 -10 -170C10 -130 40 -110 50 -60C40 -40 -30 -36 -50 -50Z', c.u('fire')) + '</g>' +
    '<g class="kzfl2">' + K.P('M-20 -54C-30 -90 0 -100 6 -140C20 -110 36 -90 30 -56C20 -46 -6 -44 -20 -54Z', '#fff2b0', ' opacity="0.9"') + '</g>';
  if (!c.made.ficss) {
    c.made.ficss = 1;
    c.add(c.sel('fl1') + '{transform-box:fill-box;transform-origin:50% 100%;animation:' + c.id('kfl') + ' 0.9s ease-in-out infinite alternate}' + c.sel('fl2') + '{transform-box:fill-box;transform-origin:50% 100%;animation:' + c.id('kfl') + ' 0.6s ease-in-out -0.3s infinite alternate}' +
      '@keyframes ' + c.id('kfl') + '{from{transform:scale(0.92,0.86) skewX(-4deg)}to{transform:scale(1.05,1.1) skewX(4deg)}}');
  }
  var out = '<g' + K.tr(x, y, s) + '><g' + c.f('wc') + '>' + g + '</g>' + fl + '</g>';
  return out;
};

/* p1 ひょうし — ゆきの ゆうぐれ、おじぞうさまに かさを かぶせる おじいさん（たて長に きりとっても まんなかが みえる） */
PG[0] = {
  text: 'かさじぞう',
  draw: function (pfx, cover) {
    var c = K.ctx(pfx, 1), R = K.rng(101), g = E.base(c);
    c.chf = 'chD';
    g += E.sky(c, 'sky', [[0, '#46548a'], [0.3, '#6e78ad'], [0.55, '#b4a8c8'], [0.68, '#e4c6c4']],
      [[400, 120, 560, 120, '#3c4a80', 0.35], [1200, 160, 560, 130, '#5a5c94', 0.3]]);
    g += K.soft(c, 760, 700, 620, 360, '#ffe0b0', 0.55, 'hz');
    g += E.mountains(c, 690, [[260, 180, 380], [760, 130, 320], [1300, 200, 400]], '#8d93bd', '#e1e1f0', 1);
    var far = '';
    for (var i = 0; i < 9; i++) far += E.cedar(c, -40 + i * 200 + R() * 60, 720 + R() * 20, 140 + R() * 80, 150 + i, { tiers: 4, simple: 1, dark: '#6a72a0', mid: '#7880aa', snow: '#e0e1f0', snowD: '#bfc1da', trunk: '#76748f' });
    g += '<g' + c.f('far') + ' opacity="0.85">' + far + '</g>';
    var s1 = E.ridge(c, 740, 12, 11, c.lg('sn1', [0, 700, 0, 1200], [[0, '#e6e2ef'], [1, '#bfc2de']], 1), { freq: 3 });
    var s2 = E.ridge(c, 860, 18, 12, c.lg('sn2', [0, 830, 0, 1200], [[0, '#f6f3f9'], [0.5, '#dcdcee'], [1, '#b3b8d8']], 1), { freq: 2 });
    g += '<g' + c.f('wash') + '>' + s1.s + s2.s + '</g>';
    g += '<g' + c.f('wc') + '>' + E.cedar(c, 220, 900, 380, 161, {}) + E.cedar(c, 1390, 890, 420, 162, {}) + '</g>';
    // ぬくもりの ひかり
    g += K.soft(c, 760, 820, 460, 380, '#ffe6b0', 0.5, 'warm');
    // おくの おじぞうさま（かさ）
    g += CH.shadow(c, 1160, 990, 200, 24, 0.6);
    g += CH.jizo(c, { x: 1100, y: 990, s: 1.05, seed: 61, base: true, hat: true, snow: 0.3, fx: -4, cls: 'tap' });
    g += CH.jizo(c, { x: 1230, y: 950, s: 0.9, seed: 62, base: true, hat: true, snow: 0.3, fx: -4, cls: 'tap' });
    // いま かぶせて もらう おじぞうさま
    c.add(c.sel('drop') + '{transform-box:fill-box;transform-origin:50% 100%;animation:' + c.id('kdrop') + ' 2.4s ease-out 0.3s both}@keyframes ' + c.id('kdrop') + '{0%{transform:translate(-30px,-70px) rotate(-6deg);opacity:0}30%{opacity:1}100%{transform:none;opacity:1}}');
    g += CH.shadow(c, 900, 1165, 170, 30);
    g += CH.jizo(c, { x: 900, y: 1165, s: 1.62, seed: 60, base: true, hat: true, hatCls: 'kzdrop', hatRot: 3, snow: 0.35, fx: -6, cls: 'tap' });
    // おじいさん
    g += CH.shadow(c, 590, 1185, 170, 30);
    g += CH.jiisan(c, { x: 590, y: 1185, s: 1.36, tenugui: true, carry: 1, face: 'kind', hl: [120, -286], hr: [170, -300], cls: 'tap' });
    var s3 = E.ridge(c, 1160, 12, 13, c.lg('sn3', [0, 1130, 0, 1250], [[0, '#f3f2f9'], [1, '#c9cce4']], 1), { freq: 2 });
    g += '<g' + c.f('wash') + '>' + s3.s + '</g>';
    g += E.twinkles(c, 8, R, [640, 520, 460, 240], '#fff4cc', 11);
    g += K.snow(c, { n: cover ? 30 : 50, seed: 11, rmin: 3, rmax: 11, dur: [9, 15] });
    return c.svg('かさじぞう', g);
  }
};

/* p2 ゆきぶかい やまの むらの ちいさな いえ（ふゆの ごご・あわい ひかり） */
PG[1] = {
  text: 'むかし むかし、ゆきぶかい やまの むらに、\nやさしい おじいさんと おばあさんが\nすんで いました。\nふたりは とても まずしい くらしでした。',
  draw: function (pfx) {
    var c = K.ctx(pfx, 2), R = K.rng(202), g = E.base(c);
    g += E.sky(c, 'sky', [[0, '#9eb0d2'], [0.35, '#c4cde3'], [0.55, '#efe2d6'], [0.65, '#f6e6d4']],
      [[300, 160, 480, 110, '#8597c2', 0.35], [1200, 220, 560, 120, '#a9b3d4', 0.3], [1300, 470, 360, 70, '#fbe1c4', 0.5]]);
    // やわらかい ひ
    g += K.soft(c, 1280, 430, 260, 200, '#fff0c8', 0.8);
    g += E.mountains(c, 620, [[150, 260, 400], [620, 330, 460], [1100, 220, 380], [1520, 290, 420]], '#a8b2d0', '#eef0f7', 2);
    var far = '';
    for (var i = 0; i < 11; i++) far += E.cedar(c, -60 + i * 160 + R() * 60, 660 + R() * 30, 150 + R() * 100, 300 + i, { tiers: 4, simple: 1, dark: '#7f89ad', mid: '#8f98b8', snow: '#eceef6', snowD: '#c9ccdf', trunk: '#8a879d' });
    g += '<g' + c.f('far') + ' opacity="0.8">' + far + '</g>';
    var s1 = E.ridge(c, 680, 16, 21, c.lg('sn1', [0, 650, 0, 1200], [[0, '#f1eff6'], [1, '#cfd2e6']], 1), { freq: 4 });
    var s2 = E.ridge(c, 820, 20, 22, c.lg('sn2', [0, 800, 0, 1200], [[0, '#fbfaff'], [0.6, '#e2e3f1'], [1, '#bfc5de']], 1), { freq: 3 });
    g += '<g' + c.f('wash') + '>' + s1.s + s2.s + '</g>';
    // かれた かきの き（のこった みが ふたつ）
    var tr = '';
    tr += K.P('M206 860C210 760 196 680 214 600C220 560 240 520 236 470L250 470C254 520 238 570 234 610C226 690 238 770 236 860Z', '#5a4638');
    tr += K.S('M226 620C180 570 150 540 110 520M230 560C270 520 300 500 340 490M236 500C210 450 190 420 170 380M240 520C280 470 296 440 300 400M120 524C100 500 90 480 84 456M320 494C350 470 370 450 380 430', '#5a4638', 9);
    tr += K.S('M110 520C90 520 70 510 56 496M300 400C310 380 330 370 346 366M170 380C160 360 150 350 136 344', '#5a4638', 5);
    tr += K.S('M110 518C140 528 170 548 200 572M236 498C228 470 214 450 196 430', '#f6f7fb', 6, ' opacity="0.9"');
    tr += K.Cc(338, 500, 14, '#e8782e') + K.Cc(150, 548, 13, '#e47a30') + K.Cc(334, 496, 5, '#ffc27a', ' opacity="0.6"');
    g += '<g' + c.f('wc') + '>' + tr + '</g>';
    // いえ
    g += CH.shadow(c, 960, 830, 420, 40, 0.6);
    g += E.smoke(c, 1080, 340, 1.1);
    g += E.hut(c, 960, 830, 1.0, { glow: 0.8, seed: 62 });
    // まわりの すぎ
    g += '<g' + c.f('wc') + '>' + E.cedar(c, 1400, 860, 420, 311, {}) + E.cedar(c, 1530, 900, 330, 312, {}) + E.cedar(c, 560, 820, 300, 313, {}) + '</g>';
    // かきね
    var fe = '';
    for (i = 0; i < 9; i++) fe += K.P('M' + (1240 + i * 40) + ' 900l6 -90l10 0l6 90Z', '#7a6250');
    fe += K.S('M1230 840H1600M1230 870H1600', '#6a5444', 6);
    g += '<g' + c.f('wc') + '>' + fe + K.P(K.blob(1420, 900, 220, 22, R, 0.2, 9), '#f6f7fb') + '</g>';
    // てまえの ゆき と ふたり
    var s3 = E.ridge(c, 1000, 18, 23, c.lg('sn3', [0, 960, 0, 1250], [[0, '#ffffff'], [1, '#d6d9ec']], 1), { freq: 2 });
    g += '<g' + c.f('wash') + '>' + s3.s + E.prints(c, [[760, 900, 9], [740, 940, 10], [720, 985, 11]], '#aab2d6') + '</g>';
    g += CH.shadow(c, 540, 1110, 150, 26) + CH.shadow(c, 800, 1116, 140, 24);
    g += CH.jiisan(c, { x: 540, y: 1110, s: 1.15, face: 'smile', cls: 'tap', hl: [-60, -116], hr: [66, -112] });
    g += CH.baasan(c, { x: 800, y: 1116, s: 1.12, face: 'smile', cls: 'tap', fx: -6 });
    g += K.snow(c, { n: 34, seed: 22, rmin: 2.5, rmax: 9, dur: [10, 18], op: 0.85 });
    return c.svg('ゆきの むらの ちいさな いえと おじいさん おばあさん', g);
  }
};

/* p3 いろりばたで かさを あむ ふたり（よる・ひの あかり） */
PG[2] = {
  text: 'もうすぐ おしょうがつ。でも おもちを\nかう おかねが ありません。\n「そうだ、かさを あんで まちで うろう」\nふたりは すげの かさを いつつ あみました。',
  draw: function (pfx) {
    var c = K.ctx(pfx, 3), R = K.rng(303), g = E.base(c, '#3a2a24');
    c.chf = 'chF';
    g += E.room(c, { posts: [120, 1480], mat: true });
    g += E.window(c, 1060, 200, 340, 260, true);
    // ひの ひかり（へや ぜんたい）
    g += K.soft(c, 800, 860, 1000, 620, '#ffb45a', 0.6, 'roomglow');
    // わらの たば
    var st = '';
    for (var i = 0; i < 40; i++) { var x = 40 + R() * 150; st += 'M' + r1(x) + ' 1100L' + r1(x + (R() - 0.5) * 120) + ' ' + r1(930 + R() * 40); }
    g += '<g' + c.f('dry') + '>' + K.S(st, '#d8b064', 5, ' opacity="0.8"') + K.S(st, '#9a7036', 2, ' opacity="0.6"') + '</g>';
    g += K.P('M60 1050h120v22h-120Z', '#8a6430');
    // できあがった かさ（みっつ かさねて）
    g += CH.shadow(c, 1470, 1090, 150, 22, 0.7);
    g += CH.kasa(c, 1470, 1080, 230, 0, { seed: 1, simple: 1 }) + CH.kasa(c, 1470, 1046, 226, 0, { seed: 2, simple: 1 }) + CH.kasa(c, 1470, 1012, 222, 0, { seed: 3 });
    // いろり
    g += PR.irori(c, 800, 1150, 1.3);
    // ふたり（ひの ほうが あかるい）
    g += CH.shadow(c, 420, 1120, 230, 34);
    g += CH.jiisan(c, { x: 420, y: 1120, s: 1.45, pose: 'sit', light: 'L', face: 'smile', cls: 'tap', hl: [-10, -86], hr: [70, -92],
      extra: CH.kasa(c, 40, -60, 150, 8, { seed: 5 }) });
    g += CH.shadow(c, 1180, 1120, 220, 34);
    g += CH.baasan(c, { x: 1180, y: 1120, s: 1.45, pose: 'sit', face: 'joy', fx: -10, cls: 'tap', hl: [-70, -88], hr: [10, -82],
      extra: CH.kasa(c, -36, -56, 146, -8, { seed: 6 }) });
    // ひの こ（きらきら）
    g += E.twinkles(c, 10, R, [680, 760, 240, 260], '#ffd27a', 9);
    g += K.soft(c, 800, 1060, 320, 200, '#ffd890', 0.5, 'fglow2');
    return c.svg('いろりばたで かさを あむ おじいさんと おばあさん', g);
  }
};

/* p4 あさやけの ゆきみちを まちへ（おばあさんが みおくる） */
PG[3] = {
  text: 'つぎの あさ、おじいさんは かさを せおって、\nゆきの みちを まちへ でかけました。\n「いって くるよ」「きを つけてね」',
  draw: function (pfx) {
    var c = K.ctx(pfx, 4), R = K.rng(404), g = E.base(c);
    g += E.sky(c, 'sky', [[0, '#8fa6d6'], [0.3, '#c7c3df'], [0.48, '#f6cdbf'], [0.6, '#ffe3b8']],
      [[400, 150, 520, 110, '#9fb2de', 0.35], [1000, 300, 520, 70, '#f7c6c0', 0.35], [1300, 480, 420, 70, '#ffe9b8', 0.5]]);
    // あさひ
    g += K.soft(c, 1330, 380, 420, 320, '#fff1c2', 0.9, 'sunG') + K.Cc(1330, 380, 58, '#fff6d8', ' opacity="0.95"');
    g += E.mountains(c, 640, [[200, 230, 420], [700, 180, 340], [1150, 150, 300], [1500, 230, 360]], '#b3aecb', '#fbeee8', 4);
    var far = '';
    for (var i = 0; i < 10; i++) far += E.cedar(c, 520 + i * 120 + R() * 50, 690 + R() * 20, 130 + R() * 70, 400 + i, { tiers: 4, simple: 1, dark: '#8c8aae', mid: '#9c98b8', snow: '#f7eef0', snowD: '#d6cfe0', trunk: '#8a8098' });
    g += '<g' + c.f('far') + ' opacity="0.8">' + far + '</g>';
    var s1 = E.ridge(c, 700, 14, 41, c.lg('sn1', [0, 660, 0, 1200], [[0, '#fbefe9'], [1, '#d9d4e8']], 1), { freq: 4 });
    var s2 = E.ridge(c, 820, 18, 42, c.lg('sn2', [0, 790, 0, 1200], [[0, '#fff8f2'], [0.6, '#ebe4ef'], [1, '#c9c6e0']], 1), { freq: 3 });
    g += '<g' + c.f('wash') + '>' + s1.s + s2.s +
      // あさひに のびる あおい かげの みち
      K.P('M330 900C600 880 900 860 1200 840C1400 830 1560 826 1700 826L1700 856C1500 860 1250 880 1000 910C700 950 520 980 380 1000Z', '#ffffff', ' opacity="0.7"') +
      E.prints(c, [[440, 965, 10], [540, 952, 10], [640, 940, 11], [740, 930, 11]], '#b7b2d6') + '</g>';
    // いえ と おばあさん
    g += CH.shadow(c, 260, 880, 300, 30, 0.6);
    g += E.hut(c, 240, 880, 0.82, { glow: 0.5, door: true, seed: 63 });
    g += CH.shadow(c, 380, 960, 90, 16);
    g += CH.baasan(c, { x: 380, y: 960, s: 0.72, face: 'smile', wave: true, hr: [96, -280], fx: 10, cls: 'tap' });
    // すぎ（みぎ）
    g += '<g' + c.f('wc') + '>' + E.cedar(c, 1480, 900, 400, 411, { snow: '#fff8f4', snowD: '#d9cfe4' }) + E.cedar(c, 1580, 920, 300, 412, {}) + '</g>';
    // おじいさん（あるく）
    if (!c.made.wk) { c.made.wk = 1; c.add(c.sel('bob') + '{animation:' + c.id('kbob') + ' 0.9s ease-in-out infinite alternate}@keyframes ' + c.id('kbob') + '{from{transform:translateY(0)}to{transform:translateY(-6px)}}'); }
    g += CH.shadow(c, 920, 1000, 130, 22);
    g += CH.jiisan(c, { x: 920, y: 1000, s: 1.0, pose: 'walk', tenugui: true, carry: 5, face: 'joy', anim: 'kzbob', cls: 'tap', hl: [-112, -286], hr: [70, -116], wave: 'L' });
    var s3 = E.ridge(c, 1130, 18, 43, c.lg('sn3', [0, 1090, 0, 1250], [[0, '#ffffff'], [1, '#e1dcec']], 1), { freq: 2 });
    g += '<g' + c.f('wash') + '>' + s3.s + '</g>';
    // ゆきの きらめき
    g += E.twinkles(c, 14, R, [80, 900, 1450, 260], '#ffffff', 10);
    return c.svg('あさ、かさを せおって まちへ いく おじいさんと みおくる おばあさん', g);
  }
};

/* p5 にぎやかな まち。かさを うるけれど だれも かわない */
PG[4] = {
  text: 'まちは おしょうがつの かいもので にぎやか。\n「かさは いらんかね、かさは いらんかね」\nけれども、だれも かって くれません。',
  draw: function (pfx) {
    var c = K.ctx(pfx, 5), R = K.rng(505), g = E.base(c);
    g += E.sky(c, 'sky', [[0, '#aab8d6'], [0.4, '#d6dbe9'], [0.6, '#eee9e4']], [[500, 180, 560, 120, '#9fb0d2', 0.3], [1200, 120, 500, 100, '#c0c8e0', 0.3]]);
    // まちなみ（みちの りょうがわ）
    function shop(x, y, w, h, s, wall, noren, seed) {
      var rr = K.rng(seed), q = '', L = x - w / 2, T = y - h;
      // かべ と こうし
      q += K.P('M' + L + ' ' + y + 'V' + T + 'H' + (L + w) + 'V' + y + 'Z', wall);
      q += K.P('M' + L + ' ' + (T + 30 * s) + 'H' + (L + w) + 'V' + (T + 44 * s) + 'H' + L + 'Z', '#3e2e26', ' opacity="0.8"');
      var lat = '';
      for (var i = 0; i < w / (16 * s); i++) lat += 'M' + r1(L + 8 * s + i * 16 * s) + ' ' + r1(T + 50 * s) + 'V' + y;
      q += K.P('M' + L + ' ' + y + 'V' + (T + 46 * s) + 'H' + (L + w * 0.3) + 'V' + y + 'Z', '#5a4030') + K.P('M' + (L + w * 0.7) + ' ' + y + 'V' + (T + 46 * s) + 'H' + (L + w) + 'V' + y + 'Z', '#5a4030');
      q += K.S(lat, '#2e221c', 4 * s, ' opacity="0.55"');
      // のれん
      var nx = L + w * 0.3, nw = w * 0.4, ny = T + 46 * s;
      q += K.P('M' + nx + ' ' + y + 'V' + ny + 'H' + (nx + nw) + 'V' + y + 'Z', '#2a1e1a');
      q += K.P('M' + nx + ' ' + ny + 'h' + nw + 'v' + (86 * s) + 'h' + (-nw) + 'Z', noren);
      q += K.S('M' + r1(nx + nw / 3) + ' ' + r1(ny + 30 * s) + 'v' + r1(56 * s) + 'M' + r1(nx + nw * 2 / 3) + ' ' + r1(ny + 30 * s) + 'v' + r1(56 * s), '#2a1e1a', 4 * s, ' opacity="0.7"');
      q += K.Cc(x, ny + 36 * s, 14 * s, '#f4ede0', ' opacity="0.85"');
      // かわらの やね と ゆき
      var rL = L - 40 * s, rR = L + w + 40 * s, rT = T - 80 * s;
      q += K.P('M' + rL + ' ' + (T + 6 * s) + 'L' + (L + 30 * s) + ' ' + rT + 'H' + (L + w - 30 * s) + 'L' + rR + ' ' + (T + 6 * s) + 'Z', '#4a4c5e');
      var tl = '';
      for (i = 1; i < 5; i++) { var yy = rT + (T + 6 * s - rT) * i / 5; tl += 'M' + r1(rL + (L + 30 * s - rL) * (1 - i / 5)) + ' ' + r1(yy) + 'H' + r1(rR - (rR - (L + w - 30 * s)) * (1 - i / 5)); }
      q += K.S(tl, '#2e3040', 3 * s, ' opacity="0.6"');
      q += K.P(K.smooth([[rL - 4 * s, T - 10 * s], [L + 26 * s, rT - 16 * s], [x, rT - 26 * s], [L + w - 26 * s, rT - 16 * s], [rR + 4 * s, T - 10 * s], [rR - 40 * s, T - 26 * s], [x + w * 0.2, T - 40 * s], [x - w * 0.2, T - 30 * s], [rL + 40 * s, T - 24 * s]], true), '#f3f4fa');
      // ちょうちん
      q += K.E(L + w * 0.16, T + 96 * s, 16 * s, 22 * s, '#e8d8b8') + K.P('M' + r1(L + w * 0.16 - 12 * s) + ' ' + r1(T + 90 * s) + 'h' + r1(24 * s) + 'v' + r1(10 * s) + 'h' + r1(-24 * s) + 'Z', '#c8483c', ' opacity="0.9"');
      // かどまつ
      [L + 18 * s, L + w - 18 * s].forEach(function (kx) {
        q += K.P('M' + (kx - 18 * s) + ' ' + y + 'L' + (kx - 16 * s) + ' ' + (y - 44 * s) + 'L' + (kx + 16 * s) + ' ' + (y - 44 * s) + 'L' + (kx + 18 * s) + ' ' + y + 'Z', '#c9a45e');
        q += K.P('M' + (kx - 12 * s) + ' ' + (y - 44 * s) + 'L' + (kx - 12 * s) + ' ' + (y - 120 * s) + 'L' + (kx - 3 * s) + ' ' + (y - 110 * s) + 'L' + (kx - 3 * s) + ' ' + (y - 44 * s) + 'ZM' + (kx + 3 * s) + ' ' + (y - 44 * s) + 'L' + (kx + 3 * s) + ' ' + (y - 140 * s) + 'L' + (kx + 12 * s) + ' ' + (y - 130 * s) + 'L' + (kx + 12 * s) + ' ' + (y - 44 * s) + 'Z', '#6f9a5a');
        q += K.P(K.blob(kx, y - 64 * s, 28 * s, 18 * s, rr, 0.3, 9), '#3f6a48', ' opacity="0.9"');
      });
      return q;
    }
    var far = '';
    [[120, 830, 430, 380, 1.3, '#d8cbb4', '#3f5a7a'], [540, 810, 400, 340, 1.18, '#cbbca4', '#a8443a'], [1080, 810, 400, 340, 1.18, '#d2c6b0', '#4a6a4a'], [1500, 830, 430, 380, 1.3, '#c8b9a2', '#5a4a7a']]
      .forEach(function (b, i) { far += shop(b[0], b[1], b[2], b[3], b[4], b[5], b[6], 500 + i); });
    g += '<g' + c.f('far') + ' opacity="0.85">' + E.mountains(c, 560, [[800, 200, 420]], '#b8bfd8', '#eef0f7', 5, 'b1') + '</g>';
    g += '<g' + c.f('wc') + '>' + far + '</g>';
    var road = E.ridge(c, 830, 6, 51, c.lg('road', [0, 760, 0, 1200], [[0, '#e6e6f0'], [1, '#c8cbe0']], 1), { freq: 2 });
    g += '<g' + c.f('wash') + '>' + road.s + K.S('M-60 900C400 880 1200 880 1660 900', '#b5b9d6', 20, ' opacity="0.35"') + '</g>';
    // いきかう ひと（かさを さして とおりすぎる）
    if (!c.made.wkcss) {
      c.made.wkcss = 1;
      c.add(c.sel('pass') + '{animation:' + c.id('kpass') + ' 16s linear infinite}@keyframes ' + c.id('kpass') + '{from{transform:translateX(-260px)}to{transform:translateX(2000px)}}' +
        c.sel('pass2') + '{animation:' + c.id('kpass2') + ' 21s linear -9s infinite}@keyframes ' + c.id('kpass2') + '{from{transform:translateX(260px)}to{transform:translateX(-2000px)}}');
    }
    g += PR.walker(c, { x: 1250, y: 860, s: 0.72, col: '#6d7f99', ucol: '#d0614e', seed: 2, snow: 1, bundle: '#e8d6a8', flip: true });
    g += '<g class="kzpass2">' + PR.walker(c, { x: 1500, y: 900, s: 0.8, col: '#8a5a6a', ucol: '#4d6a9a', seed: 3, snow: 1 }) + '</g>';
    g += '<g class="kzpass">' + PR.walker(c, { x: -100, y: 1080, s: 1.05, col: '#5e7a5e', ucol: '#e0a04a', seed: 4, snow: 1, bundle: '#c9506a' }) + '</g>';
    g += PR.walker(c, { x: 300, y: 940, s: 0.88, col: '#7a6a8a', ucol: '#c94a4a', seed: 5, snow: 1, bundle: '#6a9a7a' });
    // おじいさん（まんなか）
    g += CH.shadow(c, 820, 1040, 150, 24);
    g += CH.kasa(c, 650, 1040, 170, 0, { seed: 11, simple: 1 }) + CH.kasa(c, 650, 1012, 166, 0, { seed: 12, simple: 1 }) + CH.kasa(c, 650, 984, 162, 0, { seed: 13, simple: 1 }) + CH.kasa(c, 650, 956, 158, 0, { seed: 14 });
    g += CH.jiisan(c, { x: 830, y: 1040, s: 1.06, tenugui: true, face: 'sad', hold: 'kasa', hl: [-66, -116], hr: [96, -262], cls: 'tap' });
    g += K.snow(c, { n: 26, seed: 55, rmin: 2.5, rmax: 8, dur: [11, 18], op: 0.8 });
    return c.svg('にぎやかな まちで かさを うる おじいさん', g);
  }
};

/* p6 ゆうぐれ。ゆきの なかを とぼとぼ かえる おじいさん */
PG[5] = {
  text: 'ひが くれて、ゆきが こんこん ふって きました。\nかさは ひとつも うれないまま。\nおじいさんは とぼとぼ かえりみち。',
  draw: function (pfx) {
    var c = K.ctx(pfx, 6), R = K.rng(606), g = E.base(c);
    c.chf = 'chD';
    g += E.sky(c, 'sky', [[0, '#3f4a7e'], [0.28, '#6d6a9e'], [0.45, '#c08a9a'], [0.56, '#f0b08a'], [0.62, '#f8cf9a']],
      [[300, 140, 560, 130, '#36406e', 0.4], [1200, 220, 600, 120, '#585a92', 0.35], [520, 560, 520, 70, '#ffc890', 0.5]]);
    g += K.soft(c, 480, 640, 520, 200, '#ffd59a', 0.7, 'dusk');
    g += E.mountains(c, 690, [[220, 170, 360], [700, 240, 420], [1180, 200, 380], [1560, 150, 300]], '#7c7aa6', '#d9cfe0', 6);
    var far = '';
    for (var i = 0; i < 14; i++) far += E.cedar(c, -40 + i * 125 + R() * 50, 730 + R() * 20, 110 + R() * 70, 600 + i, { tiers: 4, simple: 1, dark: '#5a5c86', mid: '#676892', snow: '#cfcbe0', snowD: '#a9a8c8', trunk: '#5e5a78' });
    g += '<g' + c.f('far') + ' opacity="0.9">' + far + '</g>';
    // ゆきの はら と ながい みち
    var s1 = E.ridge(c, 740, 10, 61, c.lg('sn1', [0, 700, 0, 1200], [[0, '#d9cde0'], [1, '#a9aad0']], 1), { freq: 3 });
    var s2 = E.ridge(c, 860, 24, 62, c.lg('sn2', [0, 820, 0, 1200], [[0, '#e9dfe8'], [0.5, '#c7c3df'], [1, '#9296c4']], 1), { freq: 2, fn: function (t) { return t * 30; } });
    g += '<g' + c.f('wash') + '>' + s1.s + s2.s +
      K.P('M1700 1080C1400 1040 1150 990 960 930C800 870 640 800 480 772L520 762C680 784 840 840 1000 896C1200 960 1420 1000 1700 1020Z', '#ece4ee', ' opacity="0.8"') +
      E.prints(c, [[1560, 1046, 13], [1440, 1028, 13], [1320, 1010, 12], [1200, 990, 12]], '#8c8fc0') + '</g>';
    // とおくの むらの あかり
    g += K.soft(c, 470, 760, 40, 24, '#ffd27a', 0.9) + K.soft(c, 560, 752, 30, 18, '#ffd27a', 0.8);
    // かれ木
    g += '<g' + c.f('wc') + '>' + E.bareTree(c, 300, 1010, 520, 66, '#3e3448', true) + E.bareTree(c, 1460, 860, 300, 67, '#4a4258', true) + '</g>';
    // おじいさん（うつむいて とぼとぼ）
    if (!c.made.wk) { c.made.wk = 1; c.add(c.sel('bob') + '{animation:' + c.id('kbob') + ' 1.2s ease-in-out infinite alternate}@keyframes ' + c.id('kbob') + '{from{transform:translateY(0) rotate(0deg)}to{transform:translateY(-4px) rotate(-1deg)}}'); }
    g += CH.shadow(c, 1040, 990, 130, 22);
    g += CH.jiisan(c, { x: 1040, y: 990, s: 0.98, pose: 'walk', flip: true, tenugui: true, carry: 5, face: 'sad', anim: 'kzbob', cls: 'tap', hl: [-62, -112], hr: [66, -110], rot: 4 });
    var s3 = E.ridge(c, 1120, 22, 63, c.lg('sn3', [0, 1080, 0, 1250], [[0, '#efe8f0'], [1, '#b8b8d8']], 1), { freq: 2, x0: -120, x1: 900 });
    g += '<g' + c.f('wash') + '>' + s3.s + '</g>';
    g += K.snow(c, { n: 80, seed: 66, rmin: 3, rmax: 12, dur: [6, 12] });
    return c.svg('ゆうぐれの ゆきの なかを かえる おじいさん', g);
  }
};

/* p7 ゆきを かぶった むっつの おじぞうさま（ゆうぐれの あおい ゆき） */
PG[6] = {
  text: 'みちばたに、おじぞうさまが むっつ。\nあたまにも かたにも ゆきが つもって、\nとても さむそうです。',
  draw: function (pfx) {
    var c = K.ctx(pfx, 7), R = K.rng(707), g = E.base(c);
    c.chf = 'chD';
    g += E.sky(c, 'sky', [[0, '#4f5d92'], [0.3, '#7b82b4'], [0.52, '#b9a9c6'], [0.62, '#e2c3c0']],
      [[300, 180, 520, 130, '#3f4c80', 0.35], [1250, 140, 560, 150, '#5f5a92', 0.3], [400, 560, 420, 60, '#f1cdbd', 0.45]]);
    g += E.mountains(c, 650, [[160, 210, 360], [620, 150, 300], [1060, 250, 420], [1480, 180, 340]], '#949cc2', '#dfe1f0', 3);
    var far = '';
    for (var i = 0; i < 12; i++) far += E.cedar(c, -40 + i * 140 + R() * 60, 700 + R() * 20, 140 + R() * 90, 100 + i, { tiers: 4, simple: 1, dark: '#707aa2', mid: '#8189ae', snow: '#e5e6f2', snowD: '#c4c6dc', trunk: '#7d7c98' });
    g += '<g' + c.f('far') + ' opacity="0.8">' + far + '</g>';
    var s1 = E.ridge(c, 700, 12, 3, c.lg('sn1', [0, 650, 0, 1200], [[0, '#e6e3f0'], [1, '#c0c3df']], 1));
    var s2 = E.ridge(c, 770, 22, 8, c.lg('sn2', [0, 740, 0, 1200], [[0, '#f5f3fa'], [0.45, '#dadcef'], [1, '#aeb5d6']], 1), { freq: 3, fn: function (t) { return -t * 40; } });
    g += '<g' + c.f('wash') + '>' + s1.s + s2.s + '</g>';
    // おくの おおきな すぎ
    var mid = E.cedar(c, 400, 800, 360, 201, {}) + E.cedar(c, 250, 820, 260, 202, {}) + E.cedar(c, 1500, 790, 420, 203, {});
    g += '<g' + c.f('wc') + '>' + mid + '</g>';
    // みち（ひだり てまえ → みぎ おく）
    g += '<g' + c.f('wash') + '>' + K.P('M-80 1210C200 1110 420 1010 640 930C860 860 1100 830 1660 800L1660 850C1200 870 900 910 700 990C500 1070 330 1160 240 1260Z', '#cfd1e8', ' opacity="0.8"') +
      E.prints(c, [[150, 1180, 16], [250, 1130, 15], [350, 1085, 14], [440, 1045, 13]], '#9fa6cf') + '</g>';
    // おじぞうさま（おく→てまえに ならぶ）
    var pos = [[560, 860, 0.62], [700, 880, 0.7], [850, 905, 0.78], [1015, 935, 0.86], [1190, 970, 0.95], [1380, 1015, 1.04]];
    g += CH.shadow(c, 1000, 960, 520, 46, 0.7);
    pos.forEach(function (p, j) {
      g += CH.shadow(c, p[0] + 20, p[1] + 2, 90 * p[2], 14 * p[2], 0.8);
      g += CH.jizo(c, { x: p[0], y: p[1], s: p[2] * 1.1, seed: 60 + j, base: true, snow: 1, fx: -2, cls: 'tap' });
    });
    // おじいさん（ひだり てまえ）
    g += CH.shadow(c, 300, 1090, 130, 24);
    g += CH.jiisan(c, { x: 300, y: 1090, s: 1.0, tenugui: true, carry: 5, face: 'wow', hl: [-70, -118], hr: [78, -128], cls: 'tap' });
    // てまえの ゆき
    var s3 = E.ridge(c, 1150, 20, 12, c.lg('sn3', [0, 1100, 0, 1250], [[0, '#ffffff'], [1, '#d3d7ec']], 1), { freq: 3, x0: 700 });
    g += '<g' + c.f('wash') + '>' + s3.s + '</g>';
    g += K.snow(c, { n: 70, seed: 77, rmin: 3, rmax: 13, dur: [7, 14] });
    return c.svg('ゆきを かぶった むっつの おじぞうさま', g);
  }
};

/* p8 ゆきを はらって、かさを ひとつずつ かぶせる */
PG[7] = {
  text: '「おお、さむかろう、つめたかろう」\nおじいさんは あたまの ゆきを はらって、\nかさを ひとつずつ かぶせました。',
  draw: function (pfx) {
    var c = K.ctx(pfx, 8), R = K.rng(808), g = E.base(c);
    c.chf = 'chD';
    g += E.sky(c, 'sky', [[0, '#3c477a'], [0.35, '#626a9e'], [0.6, '#9c98bf'], [0.72, '#c4b4c8']],
      [[300, 150, 520, 120, '#323d6e', 0.4], [1250, 200, 560, 140, '#535a90', 0.35]]);
    g += E.mountains(c, 600, [[300, 150, 380], [900, 200, 440], [1450, 160, 360]], '#7f85b0', '#cfd0e6', 8);
    var far = '';
    for (var i = 0; i < 12; i++) far += E.cedar(c, -40 + i * 145 + R() * 60, 650 + R() * 20, 160 + R() * 90, 800 + i, { tiers: 4, simple: 1, dark: '#59618e', mid: '#666e98', snow: '#d5d6ea', snowD: '#aeb0cf', trunk: '#5e5c7c' });
    g += '<g' + c.f('far') + ' opacity="0.9">' + far + '</g>';
    var s1 = E.ridge(c, 680, 14, 81, c.lg('sn1', [0, 640, 0, 1200], [[0, '#d9d8ea'], [1, '#a7abd0']], 1), { freq: 3 });
    g += '<g' + c.f('wash') + '>' + s1.s + '</g>';
    // かさを かぶせる うごき（いちど だけ、うえから ふわっと）
    c.add(c.sel('drop') + '{transform-box:fill-box;transform-origin:50% 100%;animation:' + c.id('kdrop') + ' 2.2s ease-out 0.4s both}@keyframes ' + c.id('kdrop') + '{0%{transform:translate(40px,-90px) rotate(8deg);opacity:0.0}25%{opacity:1}100%{transform:none;opacity:1}}');
    // おじぞうさま（ひだり ふたつは かさ・まんなかに いま かぶせる・みぎは まだ ゆき）
    var pos = [[180, 1000, 1.0], [400, 1010, 1.02], [640, 1030, 1.06], [1110, 1000, 1.0], [1310, 990, 0.96], [1500, 980, 0.92]];
    g += CH.shadow(c, 800, 1010, 820, 50, 0.6);
    pos.forEach(function (p, j) {
      var o = { x: p[0], y: p[1], s: p[2] * 1.12, seed: 60 + j, base: true, fx: j < 3 ? 6 : -6, cls: 'tap' };
      if (j < 2) { o.hat = true; o.snow = 0.25; }
      else if (j === 2) { o.hat = true; o.hatCls = 'kzdrop'; o.snow = 0; o.hatRot = -3; }
      else o.snow = 1;
      g += CH.jizo(c, o);
    });
    // おじいさん（みぎから ひだりへ てを のばす）
    g += CH.shadow(c, 880, 1080, 140, 26);
    g += CH.jiisan(c, { x: 880, y: 1080, s: 1.1, flip: true, tenugui: true, carry: 2, face: 'kind', hl: [110, -300], hr: [158, -268], cls: 'tap' });
    // はらった ゆきの こな
    g += E.twinkles(c, 8, R, [560, 640, 200, 160], '#ffffff', 8);
    var s3 = E.ridge(c, 1130, 16, 83, c.lg('sn3', [0, 1100, 0, 1250], [[0, '#eef0f8'], [1, '#bfc3df']], 1), { freq: 3 });
    g += '<g' + c.f('wash') + '>' + s3.s + '</g>';
    g += K.snow(c, { n: 50, seed: 88, rmin: 3, rmax: 11, dur: [8, 14] });
    return c.svg('おじぞうさまに かさを かぶせる おじいさん', g);
  }
};

/* p9 かさが ひとつ たりない。じぶんの てぬぐいを むすぶ */
PG[8] = {
  text: 'ところが、かさは いつつ。\nおじぞうさまは むっつ。\n「そうだ、わしの てぬぐいを どうぞ」\nさいごの おじぞうさまに、きゅっと むすびました。',
  draw: function (pfx) {
    var c = K.ctx(pfx, 9), R = K.rng(909), g = E.base(c);
    c.chf = 'chD';
    g += E.sky(c, 'sky', [[0, '#2f3a6a'], [0.35, '#545d92'], [0.6, '#8e8db6'], [0.72, '#b9abc4']],
      [[400, 160, 560, 120, '#26305c', 0.4], [1200, 240, 560, 120, '#4c548a', 0.35]]);
    g += E.mountains(c, 620, [[200, 170, 380], [800, 140, 360], [1350, 200, 420]], '#737aa8', '#c9cae2', 9);
    var far = '';
    for (var i = 0; i < 12; i++) far += E.cedar(c, -40 + i * 145 + R() * 60, 670 + R() * 20, 150 + R() * 90, 900 + i, { tiers: 4, simple: 1, dark: '#525a88', mid: '#5f6792', snow: '#cfd0e6', snowD: '#a6a9ca', trunk: '#585676' });
    g += '<g' + c.f('far') + ' opacity="0.9">' + far + '</g>';
    var s1 = E.ridge(c, 700, 14, 91, c.lg('sn1', [0, 660, 0, 1200], [[0, '#d4d3e8'], [1, '#a0a5cc']], 1), { freq: 3 });
    g += '<g' + c.f('wash') + '>' + s1.s + '</g>';
    // やさしい ひかり（おもいやりの ぬくもり）
    g += K.soft(c, 1180, 760, 420, 340, '#ffe2a8', 0.45, 'warm');
    // かさを かぶった いつつ（おく→てまえ）
    var pos = [[170, 860, 0.7], [330, 880, 0.76], [500, 905, 0.82], [680, 935, 0.88], [870, 970, 0.95]];
    g += CH.shadow(c, 520, 920, 460, 40, 0.6);
    pos.forEach(function (p, j) {
      g += CH.jizo(c, { x: p[0], y: p[1], s: p[2] * 1.1, seed: 60 + j, base: true, hat: true, snow: 0.2, fx: 6, cls: 'tap' });
    });
    // むっつめ（てぬぐい）
    c.add(c.sel('tie') + '{transform-box:fill-box;transform-origin:50% 50%;animation:' + c.id('ktie') + ' 1.6s ease-out 0.4s both}@keyframes ' + c.id('ktie') + '{0%{transform:scale(0.6);opacity:0}60%{transform:scale(1.08);opacity:1}100%{transform:none;opacity:1}}');
    g += CH.shadow(c, 1180, 1050, 120, 20);
    g += CH.jizo(c, { x: 1180, y: 1050, s: 1.18, seed: 65, base: true, snow: 0.15, fx: -6, cls: 'tap', tenu: true, tenuCls: 'kztie' });
    // おじいさん（てぬぐいを はずした あたま）
    g += CH.shadow(c, 1420, 1110, 130, 24);
    g += CH.jiisan(c, { x: 1420, y: 1110, s: 1.05, flip: true, face: 'joy', hl: [120, -290], hr: [150, -250], cls: 'tap' });
    g += E.twinkles(c, 10, R, [1060, 640, 260, 180], '#fff2c8', 10);
    var s3 = E.ridge(c, 1140, 14, 93, c.lg('sn3', [0, 1110, 0, 1250], [[0, '#eceef8'], [1, '#bcc0de']], 1), { freq: 3 });
    g += '<g' + c.f('wash') + '>' + s3.s + '</g>';
    g += K.snow(c, { n: 44, seed: 99, rmin: 3, rmax: 10, dur: [9, 15] });
    return c.svg('さいごの おじぞうさまに てぬぐいを むすぶ おじいさん', g);
  }
};

/* p10 いえに かえって はなすと、おばあさんは にっこり */
PG[9] = {
  text: 'いえに かえって はなすと、\nおばあさんは にっこり わらいました。\n「それは よい ことを しましたね」',
  draw: function (pfx) {
    var c = K.ctx(pfx, 10), R = K.rng(1010), g = E.base(c, '#3a2a24');
    c.chf = 'chF';
    g += E.room(c, { posts: [90, 1510] });
    g += E.window(c, 140, 160, 300, 250, true);
    g += K.soft(c, 800, 880, 980, 600, '#ffb45a', 0.6, 'roomglow');
    // いろり（ちいさな ひ）
    g += PR.irori(c, 800, 1250, 1.3, { pot: false });
    // ふたり（ちかく、むかいあって）
    g += CH.shadow(c, 450, 1210, 300, 40);
    g += CH.jiisan(c, { x: 450, y: 1210, s: 2.0, pose: 'sit', light: 'L', face: 'smile', fx: 14, cls: 'tap', hl: [-20, -84], hr: [30, -84],
      extra: K.P(K.blob(-50, -170, 22, 8, R, 0.2, 7), '#f4f6fb', ' opacity="0.9"') + K.P(K.blob(54, -168, 20, 7, R, 0.2, 7), '#f4f6fb', ' opacity="0.9"') });
    g += CH.shadow(c, 1160, 1210, 300, 40);
    g += CH.baasan(c, { x: 1160, y: 1210, s: 2.0, pose: 'sit', face: 'joy', fx: -14, cls: 'tap', hl: [-14, -150], hr: [14, -150] });
    // あたたかい きもち（ふわふわ ひかる つぶ）
    g += E.twinkles(c, 12, R, [600, 300, 400, 400], '#ffe0a0', 11);
    g += K.soft(c, 800, 1170, 320, 200, '#ffd890', 0.55, 'fglow2');
    return c.svg('いえで はなしを きいて にっこり わらう おばあさん', g);
  }
};

/* p11 その よる。おじぞうさまたちが そりを ひいて やって くる（つきよ） */
PG[10] = {
  text: 'その よる。ゆきの なかから、\n「よいさ、よいさ」と こえが きこえます。\nおじぞうさまたちが、なにかを ひいて きます。',
  draw: function (pfx) {
    var c = K.ctx(pfx, 11), R = K.rng(1111), g = E.base(c, '#1c2446');
    c.chf = 'chN';
    g += E.sky(c, 'sky', [[0, '#141c3e'], [0.4, '#28356a'], [0.62, '#4a5a90']], [[1100, 200, 560, 160, '#1a2350', 0.4], [400, 380, 500, 120, '#3a4a84', 0.3]]);
    // つき
    g += K.soft(c, 1260, 220, 320, 320, '#dfe6ff', 0.5, 'moonG');
    g += '<g' + c.f('wc') + '>' + K.Cc(1260, 220, 78, c.rg('moon', [0.4, 0.35, 0.7], [[0, '#fffdf0'], [0.7, '#f4ecc8'], [1, '#d9cf9e']])) + K.Cc(1236, 200, 14, '#e6dcb0', ' opacity="0.6"') + K.Cc(1290, 244, 10, '#e6dcb0', ' opacity="0.5"') + '</g>';
    g += E.twinkles(c, 26, R, [40, 30, 1520, 380], '#f4f2ff', 7);
    g += E.mountains(c, 640, [[200, 200, 420], [760, 150, 360], [1300, 230, 440]], '#3e4a7e', '#a9b2d8', 11);
    var far = '';
    for (var i = 0; i < 12; i++) far += E.cedar(c, -40 + i * 145 + R() * 60, 690 + R() * 20, 150 + R() * 100, 1100 + i, { tiers: 4, simple: 1, dark: '#2a3460', mid: '#33406e', snow: '#8f9cc8', snowD: '#6c79a8', trunk: '#2a2e4a' });
    g += '<g' + c.f('far') + '>' + far + '</g>';
    var s1 = E.ridge(c, 720, 14, 111, c.lg('sn1', [0, 680, 0, 1200], [[0, '#8e9ac8'], [1, '#5a6698']], 1), { freq: 3 });
    var s2 = E.ridge(c, 860, 20, 112, c.lg('sn2', [0, 820, 0, 1200], [[0, '#b4bee0'], [0.6, '#8590c0'], [1, '#5f6a9c']], 1), { freq: 2 });
    g += '<g' + c.f('wash') + '>' + s1.s + s2.s +
      K.P('M-60 1010C300 980 600 940 900 900C1100 874 1300 860 1660 850L1660 890C1300 900 1100 920 920 950C640 996 320 1050 -60 1090Z', '#c6cde8', ' opacity="0.55"') + '</g>';
    // とおくに おじいさんの いえ（ひだり）
    g += E.hut(c, 170, 900, 0.5, { glow: 0.5, seed: 64 });
    // そりを ひく おじぞうさま（みぎ おくから ひだりへ）
    c.add(c.sel('w1') + '{transform-box:fill-box;transform-origin:50% 100%;animation:' + c.id('kw') + ' 0.8s ease-in-out infinite alternate}' + c.sel('w2') + '{transform-box:fill-box;transform-origin:50% 100%;animation:' + c.id('kw') + ' 0.8s ease-in-out -0.4s infinite alternate}' +
      '@keyframes ' + c.id('kw') + '{from{transform:translateY(0) rotate(-2deg)}to{transform:translateY(-10px) rotate(2deg)}}');
    var load = PR.tawara(c, -120, -110, 0.8) + PR.tawara(c, 40, -110, 0.8) + PR.tawara(c, -40, -200, 0.75) + PR.chest(c, 150, -48, 0.55) + PR.mochi(c, 110, -150, 0.55, 0);
    var sled = PR.sled(c, 1080, 1010, 0.82, load);
    var pos = [[560, 1040, 1.0], [700, 1010, 0.95], [840, 985, 0.9], [1300, 960, 0.8], [1420, 940, 0.76], [1530, 925, 0.72]];
    // つな
    g += K.S('M560 900C640 920 760 900 860 890C920 884 980 960 1000 960', '#8a6a44', 5);
    g += CH.shadow(c, 1080, 1010, 230, 24);
    g += sled;
    g += E.twinkles(c, 10, R, [880, 760, 300, 200], '#fff0b0', 9);
    pos.forEach(function (p, j) {
      g += CH.shadow(c, p[0], p[1], 80 * p[2], 12 * p[2], 0.8);
      g += CH.jizo(c, { x: p[0], y: p[1], s: p[2], seed: 60 + j, walk: true, hat: j !== 5, tenu: j === 5, fx: -10, bob: j % 2 ? 'kzw2' : 'kzw1', cls: 'tap' });
    });
    var s3 = E.ridge(c, 1140, 14, 113, c.lg('sn3', [0, 1110, 0, 1250], [[0, '#c4cbe6'], [1, '#7a84b4']], 1), { freq: 3 });
    g += '<g' + c.f('wash') + '>' + s3.s + '</g>';
    g += K.snow(c, { n: 24, seed: 111, rmin: 2, rmax: 7, dur: [12, 20], op: 0.7 });
    return c.svg('つきよに そりを ひいて くる おじぞうさまたち', g);
  }
};

/* p12 あさ、とぐちを あけると おくりものの やま */
PG[11] = {
  text: 'あさ、とぐちを あけると びっくり！\nおもちに おこめ、やさいに おさかな、\nきらきらの たからものまで。',
  draw: function (pfx) {
    var c = K.ctx(pfx, 12), R = K.rng(1212), g = E.base(c);
    g += E.sky(c, 'sky', [[0, '#8cc0ea'], [0.4, '#c3e0f4'], [0.6, '#fff1d6']], [[300, 160, 520, 110, '#a9d0f0', 0.4], [800, 260, 420, 70, '#ffffff', 0.5]]);
    g += K.soft(c, 1320, 330, 380, 300, '#fff4c8', 0.9, 'sunG') + K.Cc(1320, 330, 56, '#fffbe8');
    g += E.mountains(c, 640, [[1000, 160, 360], [1450, 200, 380]], '#a7bde0', '#f8fbff', 12);
    var s1 = E.ridge(c, 700, 12, 121, c.lg('sn1', [0, 660, 0, 1200], [[0, '#f6f4f2'], [1, '#d4dcef']], 1), { freq: 3 });
    g += '<g' + c.f('wash') + '>' + s1.s + K.P('M1660 760C1400 770 1200 790 1000 830L1000 850C1200 820 1400 800 1660 800Z', '#ffffff', ' opacity="0.7"') + '</g>';
    // とおくへ かえって いく おじぞうさま（ちいさく）
    for (var i = 0; i < 6; i++) g += CH.jizo(c, { x: 1150 + i * 70, y: 790 - i * 6, s: 0.22 - i * 0.008, seed: 60 + i, walk: true, hat: i !== 5, tenu: i === 5 });
    // いえ（とぐちが あいて いる）
    g += E.hut(c, 420, 960, 1.25, { door: true, glow: 0.3, seed: 65 });
    // とぐちの ふたり
    g += CH.shadow(c, 230, 1010, 110, 20) + CH.shadow(c, 400, 1025, 120, 22);
    g += CH.baasan(c, { x: 230, y: 1010, s: 0.92, face: 'wow', fx: 10, cls: 'tap', hl: [-50, -220], hr: [50, -220] });
    g += CH.jiisan(c, { x: 400, y: 1025, s: 0.98, face: 'wow', fx: 12, cls: 'tap', hl: [-110, -250], hr: [110, -250] });
    // おくりものの やま
    var gifts = '';
    gifts += CH.shadow(c, 900, 1060, 420, 50, 0.7);
    gifts += PR.tawara(c, 760, 1010, 1.0, -4) + PR.tawara(c, 980, 1020, 1.0, 3) + PR.tawara(c, 870, 900, 0.95, 1);
    gifts += PR.mochi(c, 1170, 1060, 0.95);
    gifts += PR.daikon(c, 640, 1060, 0.9, -60) + PR.daikon(c, 610, 1080, 0.85, -70) + PR.ninjin(c, 700, 1100, 1.0, -50) + PR.ninjin(c, 730, 1110, 0.9, -40);
    gifts += PR.tai(c, 1330, 1100, 0.85, -6);
    gifts += PR.chest(c, 1000, 1140, 0.85);
    g += '<g class="tap"><g' + c.f('ch') + '>' + gifts + '</g></g>';
    // こばんの きらきら
    c.add(c.sel('glint') + '{animation:' + c.id('kgl') + ' 2.4s ease-in-out infinite}@keyframes ' + c.id('kgl') + '{0%,100%{opacity:.3}50%{opacity:1}}');
    g += '<g class="kzglint">' + K.soft(c, 1000, 1040, 160, 90, '#fff0a0', 0.7, 'goldG') + '</g>';
    g += E.twinkles(c, 22, R, [580, 820, 840, 320], '#fff6c0', 13);
    return c.svg('とぐちの まえに おもちや おこめや たからものが いっぱい', g);
  }
};

/* p13 はつひので。ふたりは おじぞうさまに てを あわせる */
PG[12] = {
  text: '「おじぞうさま、ありがとう ございます」\nふたりは てを あわせて、\nあたたかい おしょうがつを むかえました。\nおしまい。',
  draw: function (pfx) {
    var c = K.ctx(pfx, 13), R = K.rng(1313), g = E.base(c);
    g += E.sky(c, 'sky', [[0, '#7fa8dc'], [0.3, '#b9c6e6'], [0.48, '#f8cfc4'], [0.6, '#ffd9a8']], [[300, 140, 520, 110, '#8eb2e0', 0.35], [1100, 300, 520, 90, '#ffd0c4', 0.4]]);
    // はつひので
    g += K.soft(c, 800, 600, 640, 420, '#fff0b8', 0.9, 'sunG');
    g += '<g class="kzsun">' + K.Cc(800, 600, 96, c.rg('sunD', [0.5, 0.5, 0.5], [[0, '#fff8e0'], [0.7, '#ffe28a'], [1, '#ffc766']])) + '</g>';
    c.add(c.sel('sun') + '{transform-box:fill-box;transform-origin:50% 50%;animation:' + c.id('ksun') + ' 5s ease-in-out infinite alternate}@keyframes ' + c.id('ksun') + '{from{transform:scale(1);opacity:.9}to{transform:scale(1.06);opacity:1}}');
    g += E.mountains(c, 660, [[220, 210, 420], [600, 130, 300], [1000, 150, 320], [1420, 230, 420]], '#a9a7cf', '#fff2ea', 13);
    var s1 = E.ridge(c, 710, 12, 131, c.lg('sn1', [0, 670, 0, 1200], [[0, '#fff3ea'], [1, '#e2dced']], 1), { freq: 3 });
    var s2 = E.ridge(c, 840, 18, 132, c.lg('sn2', [0, 810, 0, 1200], [[0, '#fffaf4'], [0.6, '#f0e8ef'], [1, '#d6d2e6']], 1), { freq: 2 });
    g += '<g' + c.f('wash') + '>' + s1.s + s2.s + '</g>';
    // うめの えだ（ひだり うえ）
    var br = K.S('M-40 140C80 160 160 200 240 260C300 300 340 330 380 330M120 176C140 130 170 110 210 100M240 260C250 220 270 200 300 190', '#5a3a34', 12) + K.S('M380 330C410 330 430 320 450 306M300 190C320 180 340 180 360 186', '#5a3a34', 6);
    var fl = '';
    [[210, 100], [300, 190], [360, 186], [450, 306], [380, 330], [160, 190], [260, 280], [90, 160], [330, 300], [240, 230]].forEach(function (p, i) {
      for (var k = 0; k < 5; k++) { var a = k / 5 * 6.283 + i; fl += K.Cc(p[0] + Math.cos(a) * 11, p[1] + Math.sin(a) * 11, 9, i % 3 ? '#f4a0b0' : '#e8768e'); }
      fl += K.Cc(p[0], p[1], 5, '#ffe08a');
    });
    g += '<g' + c.f('wc') + '>' + br + fl + '</g>';
    // かさと てぬぐいの おじぞうさま（みぎ）
    var pos = [[880, 900, 0.7], [1010, 915, 0.74], [1140, 935, 0.78], [1270, 960, 0.83], [1400, 985, 0.88], [1530, 1015, 0.93]];
    g += CH.shadow(c, 1200, 960, 420, 40, 0.5);
    pos.forEach(function (p, j) {
      g += CH.jizo(c, { x: p[0], y: p[1], s: p[2] * 1.1, seed: 60 + j, base: true, hat: j !== 5, tenu: j === 5, snow: 0.2, fx: -8, cls: 'tap' });
    });
    // おしょうがつの おそなえ（かがみもち）
    g += '<g' + c.f('ch') + '>' + PR.mochi(c, 1120, 1080, 0.6) + '</g>';
    // てを あわせる ふたり（ひだり）
    g += CH.shadow(c, 330, 1080, 120, 22) + CH.shadow(c, 560, 1090, 120, 22);
    g += CH.baasan(c, { x: 330, y: 1080, s: 1.0, face: 'kind', fx: 14, cls: 'tap', hl: [6, -168], hr: [20, -168] });
    g += CH.jiisan(c, { x: 560, y: 1090, s: 1.05, face: 'kind', fx: 14, cls: 'tap', hl: [6, -180], hr: [20, -180] });
    g += E.twinkles(c, 18, R, [80, 860, 1500, 300], '#ffffff', 11);
    g += E.twinkles(c, 6, R, [600, 380, 400, 300], '#fff2b0', 12);
    return c.svg('はつひのでの なか、おじぞうさまに てを あわせる おじいさんと おばあさん', g);
  }
};

window.PAGES=PG.map(function(p,i){return {text:p.text,svg:function(){return p.draw('kasajizo-p'+(i+1));}};});
})();
