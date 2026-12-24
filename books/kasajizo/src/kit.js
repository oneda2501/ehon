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
