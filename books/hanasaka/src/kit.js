// はなさかじいさん — 水彩・ガッシュ調の描画キット（book.js / cover.js に結合される）
// すべて IIFE の中に入るので、ここで定義した名前はグローバルにならない。
var K = (function () {
  'use strict';
  // ---------- 乱数（固定シード） ----------
  function mulberry(a) {
    return function () {
      a |= 0; a = a + 0x6D2B79F5 | 0;
      var t = Math.imul(a ^ a >>> 15, 1 | a);
      t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
      return ((t ^ t >>> 14) >>> 0) / 4294967296;
    };
  }
  var R = mulberry(1);
  function seed(s) { R = mulberry(s * 9973 + 17); }
  function rnd(a, b) { return a + (b - a) * R(); }
  function pick(arr) { return arr[Math.floor(R() * arr.length)]; }
  function f(n) { return Math.round(n); }
  function f1(n) { return Math.round(n * 10) / 10; }

  // ---------- 色 ----------
  function hex(c) { c = c.replace('#', ''); return [parseInt(c.substr(0, 2), 16), parseInt(c.substr(2, 2), 16), parseInt(c.substr(4, 2), 16)]; }
  function toHex(a) { return '#' + a.map(function (v) { v = Math.max(0, Math.min(255, Math.round(v))); return (v < 16 ? '0' : '') + v.toString(16); }).join(''); }
  function mix(a, b, t) { var x = hex(a), y = hex(b); return toHex([x[0] + (y[0] - x[0]) * t, x[1] + (y[1] - x[1]) * t, x[2] + (y[2] - x[2]) * t]); }
  function dk(c, t) { return mix(c, '#2a1a20', t == null ? 0.3 : t); }
  function lt(c, t) { return mix(c, '#fffdf6', t == null ? 0.35 : t); }
  function jit(c, t) { // 色を少しだけゆらす
    var x = hex(c); t = t == null ? 10 : t;
    return toHex([x[0] + rnd(-t, t), x[1] + rnd(-t, t), x[2] + rnd(-t, t)]);
  }

  // ---------- パス ----------
  function J(a) { // 数をつめて並べる（マイナスの前は空白なし）
    var o = '';
    for (var i = 0; i < a.length; i++) { var v = String(a[i]); o += (i && v.charAt(0) !== '-' ? ' ' : '') + v; }
    return o;
  }
  function cr(pts, closed, ten) { // Catmull-Rom → 相対 cubic
    ten = ten == null ? 1 : ten;
    var n = pts.length, R0 = Math.round;
    var cx = R0(pts[0][0]), cy = R0(pts[0][1]), d = 'M' + J([cx, cy]) + 'c';
    var last = closed ? n : n - 1, nums = [];
    for (var i = 0; i < last; i++) {
      var p0 = pts[(i - 1 + n) % n], p1 = pts[i], p2 = pts[(i + 1) % n], p3 = pts[(i + 2) % n];
      if (!closed) { if (i === 0) p0 = p1; if (i + 2 >= n) p3 = p2; }
      var x1 = R0(p1[0] + (p2[0] - p0[0]) / 6 * ten), y1 = R0(p1[1] + (p2[1] - p0[1]) / 6 * ten);
      var x2 = R0(p2[0] - (p3[0] - p1[0]) / 6 * ten), y2 = R0(p2[1] - (p3[1] - p1[1]) / 6 * ten);
      var ex = R0(p2[0]), ey = R0(p2[1]);
      nums.push(x1 - cx, y1 - cy, x2 - cx, y2 - cy, ex - cx, ey - cy);
      cx = ex; cy = ey;
    }
    return d + J(nums) + (closed ? 'Z' : '');
  }
  function mirror(half) { // 右半分の点 [x,y]（上→下）から左右対称の閉じた点列
    var out = half.slice();
    for (var i = half.length - 1; i >= 0; i--) if (half[i][0] !== 0) out.push([-half[i][0], half[i][1]]);
    return out;
  }
  function wob(pts, j) { return pts.map(function (p) { return [p[0] + rnd(-j, j), p[1] + rnd(-j, j)]; }); }
  function blobPts(cx, cy, rx, ry, j, n, rot) {
    n = n || 9; j = j == null ? 0.12 : j; rot = (rot || 0) * Math.PI / 180;
    var pts = [], o = rnd(0, 6.28);
    for (var i = 0; i < n; i++) {
      var a = o + i / n * Math.PI * 2, k = 1 + rnd(-j, j);
      var x = Math.cos(a) * rx * k, y = Math.sin(a) * ry * k;
      pts.push([cx + x * Math.cos(rot) - y * Math.sin(rot), cy + x * Math.sin(rot) + y * Math.cos(rot)]);
    }
    return pts;
  }
  function blob(cx, cy, rx, ry, j, n, rot) { return cr(blobPts(cx, cy, rx, ry, j, n, rot), true); }

  // ---------- defs（ページごとの接頭辞） ----------
  var P = 'hs-', DEFS = [], CACHE = {}, N = 0, LITE = false;
  function begin(prefix) {
    P = prefix; DEFS = []; CACHE = {}; N = 0;
    LITE = (typeof window !== 'undefined') && (window.EHON_LITE === true || !!(window.SVGKit && window.SVGKit.lite === true));
    filters();
  }
  function stops(s) {
    return s.map(function (x) { return '<stop offset="' + x[0] + '" stop-color="' + x[1] + '"' + (x[2] != null && x[2] !== 1 ? ' stop-opacity="' + x[2] + '"' : '') + '/>'; }).join('');
  }
  function lg(s, x1, y1, x2, y2, user) {
    var a = 'x1="' + (x1 == null ? 0 : x1) + '" y1="' + (y1 == null ? 0 : y1) + '" x2="' + (x2 == null ? 0 : x2) + '" y2="' + (y2 == null ? 1 : y2) + '"' + (user ? ' gradientUnits="userSpaceOnUse"' : '');
    var key = 'l' + a + JSON.stringify(s);
    if (CACHE[key]) return CACHE[key];
    var id = P + 'g' + (N++);
    DEFS.push('<linearGradient id="' + id + '" ' + a + '>' + stops(s) + '</linearGradient>');
    return (CACHE[key] = 'url(#' + id + ')');
  }
  function rg(s, cx, cy, r, fx, fy) {
    var a = 'cx="' + (cx == null ? 0.5 : cx) + '" cy="' + (cy == null ? 0.5 : cy) + '" r="' + (r == null ? 0.5 : r) + '"' + (fx != null ? ' fx="' + fx + '" fy="' + fy + '"' : '');
    var key = 'r' + a + JSON.stringify(s);
    if (CACHE[key]) return CACHE[key];
    var id = P + 'g' + (N++);
    DEFS.push('<radialGradient id="' + id + '" ' + a + '>' + stops(s) + '</radialGradient>');
    return (CACHE[key] = 'url(#' + id + ')');
  }
  // 透明へ消える丸いにじみ
  function soft(c, a) { a = a == null ? 1 : a; return rg([[0, c, a], [0.55, c, a * 0.55], [1, c, 0]]); }
  // 光が左上から当たる「玉」のグラデーション
  function ball(c, hi, lo) { return rg([[0, hi || lt(c, 0.45)], [0.55, c], [1, lo || dk(c, 0.22)]], 0.42, 0.38, 0.7, 0.34, 0.28); }
  function vg(top, bot, mid) { return mid ? lg([[0, top], [0.5, mid], [1, bot]]) : lg([[0, top], [1, bot]]); }

  // ---------- フィルター ----------
  function filters() {
    var d = '';
    // 景色用: 縁のゆらぎ＋顔料のムラ
    d += '<filter id="' + P + 'wc" filterUnits="userSpaceOnUse" x="0" y="0" width="1600" height="1200" color-interpolation-filters="sRGB">' +
      '<feTurbulence type="fractalNoise" baseFrequency="0.011" numOctaves="3" seed="4" result="t"/>' +
      '<feDisplacementMap in="SourceGraphic" in2="t" scale="16" xChannelSelector="R" yChannelSelector="G" result="d"/>' +
      '<feColorMatrix in="t" type="matrix" values="0 0 0 0 0.25  0 0 0 0 0.18  0 0 0 0 0.22  0 0 0.45 0 -0.2" result="m"/>' +
      '<feTurbulence type="fractalNoise" baseFrequency="0.45" numOctaves="2" seed="8" result="g"/>' +
      '<feColorMatrix in="g" type="matrix" values="0 0 0 0 0.2  0 0 0 0 0.14  0 0 0 0 0.16  1.1 0 0 0 -0.52" result="gm"/>' +
      '<feMerge result="mm"><feMergeNode in="m"/><feMergeNode in="gm"/></feMerge>' +
      '<feComposite in="mm" in2="d" operator="in" result="mi"/>' +
      '<feMerge><feMergeNode in="d"/><feMergeNode in="mi"/></feMerge></filter>';
    // 人物・物用: こまかいゆらぎ＋縁に顔料がたまる＋ムラ
    d += '<filter id="' + P + 'wcc" x="-8%" y="-8%" width="116%" height="116%" color-interpolation-filters="sRGB">' +
      '<feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="9" result="t"/>' +
      '<feDisplacementMap in="SourceGraphic" in2="t" scale="7" xChannelSelector="R" yChannelSelector="G" result="d"/>' +
      '<feGaussianBlur in="d" stdDeviation="2.2" result="b"/>' +
      '<feComposite in="d" in2="b" operator="out" result="e"/>' +
      '<feColorMatrix in="e" type="matrix" values="0.5 0 0 0 0  0 0.42 0 0 0  0 0 0.45 0 0  0 0 0 0.75 0" result="ed"/>' +
      '<feColorMatrix in="t" type="matrix" values="0 0 0 0 0.35  0 0 0 0 0.22  0 0 0 0 0.26  0 0 0.35 0 -0.16" result="m"/>' +
      '<feComposite in="m" in2="d" operator="in" result="mi"/>' +
      '<feMerge><feMergeNode in="d"/><feMergeNode in="mi"/><feMergeNode in="ed"/></feMerge></filter>';
    // 雲・かすみ: 大きくゆらいでふんわり
    d += '<filter id="' + P + 'cl" x="-15%" y="-25%" width="130%" height="150%" color-interpolation-filters="sRGB">' +
      '<feTurbulence type="fractalNoise" baseFrequency="0.02" numOctaves="2" seed="2" result="t"/>' +
      '<feDisplacementMap in="SourceGraphic" in2="t" scale="34" xChannelSelector="R" yChannelSelector="G" result="d"/>' +
      '<feGaussianBlur in="d" stdDeviation="3"/></filter>';
    // かすれ（ドライブラシ）: 横に流れる筋で抜く
    d += '<filter id="' + P + 'dry" x="-5%" y="-5%" width="110%" height="110%" color-interpolation-filters="sRGB">' +
      '<feTurbulence type="fractalNoise" baseFrequency="0.006 0.12" numOctaves="2" seed="3" result="t"/>' +
      '<feColorMatrix in="t" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  3.2 0 0 0 -1.25" result="m"/>' +
      '<feComposite in="SourceGraphic" in2="m" operator="in"/></filter>';
    d += '<filter id="' + P + 'dryv" x="-5%" y="-5%" width="110%" height="110%" color-interpolation-filters="sRGB">' +
      '<feTurbulence type="fractalNoise" baseFrequency="0.14 0.008" numOctaves="2" seed="5" result="t"/>' +
      '<feColorMatrix in="t" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  3.2 0 0 0 -1.25" result="m"/>' +
      '<feComposite in="SourceGraphic" in2="m" operator="in"/></filter>';
    // 紙のざらつき（いちばん上に1回だけ。アプリが動かない別レイヤーに移す）
    d += '<filter id="' + P + 'paper" filterUnits="userSpaceOnUse" x="0" y="0" width="1600" height="1200" color-interpolation-filters="sRGB">' +
      '<feTurbulence type="fractalNoise" baseFrequency="0.5" numOctaves="2" seed="11" result="t"/>' +
      '<feColorMatrix in="t" type="matrix" values="0 0 0 0 0.42  0 0 0 0 0.34  0 0 0 0 0.3  0 0 -0.8 0 0.42" result="a"/>' +
      '<feTurbulence type="fractalNoise" baseFrequency="0.06" numOctaves="2" seed="12" result="t2"/>' +
      '<feColorMatrix in="t2" type="matrix" values="0 0 0 0 0.55  0 0 0 0 0.45  0 0 0 0 0.38  0 0.22 0 0 -0.09" result="b"/>' +
      '<feMerge><feMergeNode in="b"/><feMergeNode in="a"/></feMerge></filter>';
    // さくらの花の模様（小さな花びらの点）
    var save = R; R = mulberry(777);
    var pt = '<pattern id="' + P + 'flw" width="150" height="130" patternUnits="userSpaceOnUse" patternTransform="rotate(23)">';
    for (var i = 0; i < 34; i++) {
      var x = rnd(0, 150), y = rnd(0, 130), r = rnd(2.5, 8), c = pick(['#fff8f9', '#ffeef2', '#fde2e8', '#ffffff', '#f4b4c4', '#fbd6de']);
      pt += '<ellipse cx="' + f(x) + '" cy="' + f(y) + '" rx="' + f1(r) + '" ry="' + f1(r * rnd(0.6, 0.9)) + '" fill="' + c + '" opacity="' + f1(rnd(0.45, 0.85)) + '"/>';
      if (i % 4 === 0) pt += '<circle cx="' + f(x + rnd(-2, 2)) + '" cy="' + f(y + rnd(-2, 2)) + '" r="1.2" fill="#d8708e" opacity="0.7"/>';
    }
    pt += '</pattern>';
    R = save;
    d += pt;
    DEFS.push(d);
  }
  function F(name) { return LITE ? '' : ' filter="url(#' + P + name + ')"'; }
  function layer(name, inner, extra) { return '<g' + F(name) + (extra || '') + '>' + inner + '</g>'; }

  // ---------- 塗り ----------
  // d: パス, fill: 塗り, o: {op, rim(縁の色), rw(縁の太さ), ro(縁の濃さ), dbl:[dx,dy,color,op]}
  function paint(d, fill, o) {
    o = o || {};
    var s = '';
    if (o.dbl) s += '<path d="' + d + '" fill="' + (o.dbl[2] || fill) + '" opacity="' + (o.dbl[3] || 0.35) + '" transform="translate(' + o.dbl[0] + ' ' + o.dbl[1] + ')"/>';
    s += '<path d="' + d + '" fill="' + fill + '"' + (o.op != null && o.op !== 1 ? ' opacity="' + o.op + '"' : '') +
      (o.rim ? ' stroke="' + o.rim + '" stroke-width="' + (o.rw || 3) + '" stroke-opacity="' + (o.ro || 0.4) + '" stroke-linejoin="round"' : '') + (o.cls ? ' class="' + o.cls + '"' : '') + '/>';
    return s;
  }
  function el(cx, cy, rx, ry, fill, op, extra) {
    return '<ellipse cx="' + f(cx) + '" cy="' + f(cy) + '" rx="' + (rx >= 6 ? f(rx) : f1(rx)) + '" ry="' + (ry >= 6 ? f(ry) : f1(ry)) + '" fill="' + fill + '"' + (op != null && op !== 1 ? ' opacity="' + op + '"' : '') + (extra || '') + '/>';
  }
  function line(pts, c, w, op, extra) {
    return '<path d="' + cr(pts, false) + '" fill="none" stroke="' + c + '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round"' + (op != null && op !== 1 ? ' opacity="' + op + '"' : '') + (extra || '') + '/>';
  }
  // 先がほそくなる筆の線（塗りの形）
  function stroke(pts, w0, w1, c, op) {
    var L = [], Rr = [], n = pts.length;
    for (var i = 0; i < n; i++) {
      var a = pts[Math.max(0, i - 1)], b = pts[Math.min(n - 1, i + 1)];
      var dx = b[0] - a[0], dy = b[1] - a[1], l = Math.sqrt(dx * dx + dy * dy) || 1;
      var w = (w0 + (w1 - w0) * i / (n - 1)) / 2;
      L.push([pts[i][0] - dy / l * w, pts[i][1] + dx / l * w]);
      Rr.push([pts[i][0] + dy / l * w, pts[i][1] - dx / l * w]);
    }
    var d = cr(L, false).replace(/^M/, 'M') + 'L' + cr(Rr.reverse(), false).slice(1) + 'Z';
    return '<path d="' + d + '" fill="' + c + '"' + (op != null && op !== 1 ? ' opacity="' + op + '"' : '') + '/>';
  }
  // 水彩のにじみ（ぼかし円をいくつか重ねる）
  function wash(cx, cy, rx, ry, c, a, n) {
    var s = '';
    n = n || 3;
    for (var i = 0; i < n; i++) s += el(cx + rnd(-rx, rx) * 0.4, cy + rnd(-ry, ry) * 0.4, rx * rnd(0.6, 1.1), ry * rnd(0.6, 1.1), soft(c, 1), f1(a * rnd(0.6, 1)));
    return s;
  }
  function glow(cx, cy, r, c, a, cls) { return '<circle cx="' + f(cx) + '" cy="' + f(cy) + '" r="' + f(r) + '" fill="' + soft(c, a == null ? 0.8 : a) + '"' + (cls ? ' class="' + cls + '"' : '') + '/>'; }

  // ---------- 空 ----------
  function sky(stopsArr, washes) {
    var s = '<rect width="1600" height="1200" fill="' + lg(stopsArr) + '"/>';
    (washes || []).forEach(function (w) { s += wash(w[0], w[1], w[2], w[3], w[4], w[5], 3); });
    return s;
  }
  function cloud(cx, cy, w, o) {
    o = o || {};
    var top = o.top || '#ffffff', bot = o.bot || '#c9d6ea', s = '', n = Math.max(5, Math.round(w / 45));
    var puff = lg([[0, top], [0.55, mix(top, bot, 0.25)], [1, bot]]);
    s += el(cx, cy + w * 0.03, w * 0.56, w * 0.1, soft(bot, 0.8));
    for (var i = 0; i < n; i++) {
      var t = i / (n - 1), x = cx - w * 0.48 + t * w * 0.96, bump = Math.sin(t * Math.PI);
      var r = w * (0.08 + bump * rnd(0.1, 0.16));
      s += el(x, cy - r * 0.55 + rnd(-4, 4), r * rnd(1.0, 1.25), r, puff, f1(rnd(0.82, 0.95)));
    }
    for (var j = 0; j < 3; j++) s += el(cx + rnd(-0.25, 0.25) * w, cy - w * rnd(0.12, 0.2), w * rnd(0.1, 0.16), w * rnd(0.06, 0.1), top, 0.7);
    return '<g' + F('cl') + (o.op ? ' opacity="' + o.op + '"' : '') + '>' + s + '</g>';
  }

  // ---------- 地形 ----------
  // y0 を基準に、横いっぱいの丘の帯
  function hill(y0, amp, c, o) {
    o = o || {};
    var pts = [], n = o.n || 7, ph = rnd(0, 6.28);
    for (var i = 0; i <= n; i++) {
      var x = -60 + i * (1720 / n);
      pts.push([x, y0 - Math.sin(i * 1.3 + ph) * amp - rnd(-amp, amp) * 0.35 + (o.tilt || 0) * (x - 800) / 800]);
    }
    var top = cr(pts, false);
    var d = top + 'L1660 ' + (o.bottom || 1260) + 'L-60 ' + (o.bottom || 1260) + 'Z';
    var s = paint(d, o.fill || c, { rim: o.rim || dk(c, 0.18), rw: o.rw || 5, ro: o.ro || 0.35, dbl: [rnd(-8, 8), rnd(4, 10), lt(c, 0.25), 0.5] });
    // 面の中の筆跡
    var k = o.strokes == null ? 6 : o.strokes;
    for (var j = 0; j < k; j++) {
      var x0 = rnd(-50, 1500), yy = y0 + rnd(30, 160), ln = rnd(160, 420);
      s += stroke([[x0, yy], [x0 + ln * 0.5, yy + rnd(-12, 12)], [x0 + ln, yy + rnd(-10, 10)]], rnd(10, 26), 2, jit(j % 2 ? dk(c, 0.12) : lt(c, 0.2), 8), f1(rnd(0.18, 0.35)));
    }
    return s;
  }
  function mountain(cx, by, w, h, c, o) {
    o = o || {};
    var pk = rnd(-0.12, 0.12), n = 9, pts = [], top = null;
    for (var i = 0; i <= n; i++) {
      var t = i / n, u = (t - 0.5 - pk) / 0.5, hh = Math.max(0, 1 - Math.pow(Math.abs(u), 1.3)) * h;
      if (i > 0 && i < n) hh *= rnd(0.88, 1.05);
      var p = [cx - w / 2 + t * w, by - hh];
      pts.push(p);
      if (!top || p[1] < top[1]) top = p;
    }
    var d = cr(pts, false) + 'Z';
    var s = paint(d, lg([[0, lt(c, 0.22)], [1, c]]), { rim: dk(c, 0.15), rw: 4, ro: 0.3 });
    s += paint(d, lg([[0, c, 0], [(top[0] - cx + w / 2) / w, c, 0], [Math.min(1, (top[0] - cx + w / 2) / w + 0.08), dk(c, 0.2), 0.45], [1, dk(c, 0.2), 0.3]], 0, 0, 1, 0));
    for (var k = 0; k < 3; k++) { var yy = by - h * rnd(0.2, 0.6); s += stroke([[top[0] - w * rnd(0.05, 0.25), yy], [top[0] + w * rnd(0.0, 0.1), yy + h * 0.08]], rnd(8, 16), 2, lt(c, 0.3), 0.3); }
    if (o.snow) s += '<path d="' + cr([[top[0] - w * 0.13, top[1] + h * 0.24], [top[0] - w * 0.06, top[1] + h * 0.05], top, [top[0] + w * 0.08, top[1] + h * 0.08], [top[0] + w * 0.14, top[1] + h * 0.26], [top[0] + w * 0.04, top[1] + h * 0.2], [top[0] - w * 0.04, top[1] + h * 0.28]], true) + '" fill="#f6f8fc" opacity="0.85"/>';
    return s;
  }
  // 遠くの木々（小さなにじみのかたまり）
  function farTrees(x0, x1, y, c, n, size) {
    var s = '', xs = [];
    n = Math.max(n, Math.round((x1 - x0) / (size * 1.1)));
    for (var i = 0; i < n; i++) xs.push(x0 + (i + rnd(-0.4, 0.4)) * (x1 - x0) / n);
    xs.sort(function (p, q) { return p - q; });
    xs.forEach(function (x) {
      var r = rnd(0.6, 1.25) * size, cc = jit(c, 9);
      s += el(x, y - r * 0.55, r * rnd(0.9, 1.3), r * 0.9, cc, f1(rnd(0.7, 0.9)));
      if (R() < 0.35) s += el(x - r * 0.25, y - r * 0.95, r * 0.5, r * 0.4, soft(lt(cc, 0.35), 0.7));
    });
    return s;
  }
  // 草むら（乱数で大きさ・向き・色を変える）
  function grass(x0, x1, y, h, cols, n) {
    var s = '', R0 = Math.round;
    n = n || Math.round((x1 - x0) / 12);
    for (var i = 0; i < n; i++) {
      var x = R0(rnd(x0, x1)), hh = h * rnd(0.45, 1.15), lean = rnd(-0.45, 0.45) * hh, yy = R0(y + rnd(-h * 0.1, h * 0.25)), w = rnd(3, 6);
      var tx = R0(lean), ty = R0(-hh);
      // 根もと左 → 先 → 根もと右（相対の2次曲線）
      s += '<path d="M' + J([x - R0(w), yy]) + 'q' + J([R0(w + lean * 0.3), R0(-hh * 0.55), R0(w) + tx, ty]) + 'q' + J([R0(-lean * 0.55 + w * 0.6), R0(hh * 0.5), R0(w), -ty]) + 'z" fill="' + jit(pick(cols), 12) + '" opacity="' + f1(rnd(0.55, 0.95)) + '"/>';
    }
    return s;
  }
  // 野の花（にじんだ点）
  function flowers(x0, x1, y0, y1, cols, n, r) {
    var s = '';
    r = r || 9;
    for (var i = 0; i < n; i++) {
      var x = rnd(x0, x1), y = rnd(y0, y1), rr = r * rnd(0.6, 1.3) * (0.6 + 0.6 * (y - y0) / Math.max(1, y1 - y0)), c = pick(cols);
      s += el(x, y, rr * 1.3, rr, jit(c, 10), f1(rnd(0.7, 0.95)));
      s += el(x - rr * 0.2, y - rr * 0.25, rr * 0.5, rr * 0.4, '#fffbe8', 0.7);
    }
    return s;
  }

  // ---------- 木 ----------
  function branchSet(x, y, len, ang, w, depth, out, maxd) {
    var a = ang * Math.PI / 180, ex = x + Math.sin(a) * len, ey = y - Math.cos(a) * len;
    var mx = (x + ex) / 2 + rnd(-len, len) * 0.12, my = (y + ey) / 2 + rnd(-len, len) * 0.08;
    out.push({ pts: [[x, y], [mx, my], [ex, ey]], w0: w, w1: w * 0.62, d: depth });
    if (depth >= maxd) return;
    var k = depth < 1 ? 3 : 2;
    for (var i = 0; i < k; i++) {
      var na = ang + (i - (k - 1) / 2) * rnd(28, 44) + rnd(-10, 10);
      branchSet(ex, ey, len * rnd(0.62, 0.78), na, w * 0.62, depth + 1, out, maxd);
    }
  }
  function trunk(x, y, h, w, c, o) {
    o = o || {};
    var out = [];
    branchSet(x, y, h * 0.42, o.lean || rnd(-6, 6), w, 0, out, o.depth == null ? 3 : o.depth);
    var s = '', tips = [], tipD = [];
    out.forEach(function (b) {
      s += stroke(b.pts, b.w0, b.w1, b.d === 0 ? lg([[0, lt(c, 0.12)], [0.5, c], [1, dk(c, 0.25)]], 0, 0, 1, 0) : jit(c, 6));
      if (b.d >= 2) { tips.push(b.pts[2]); tipD.push(b.d); }
    });
    // 根もと
    s += paint(blob(x, y - 4, w * 1.0, w * 0.22, 0.2, 7), dk(c, 0.2), { op: 0.6 });
    // 幹のかすれ
    if (!o.noBark) s += '<g' + F('dryv') + ' opacity="0.55">' + stroke(out[0].pts, out[0].w0 * 0.9, out[0].w1 * 0.8, dk(c, 0.35)) + '</g>';
    // 光のふち
    s += stroke(out[0].pts.map(function (p) { return [p[0] - out[0].w0 * 0.22, p[1]]; }), out[0].w0 * 0.18, out[0].w1 * 0.1, lt(c, 0.4), 0.5);
    return { svg: s, tips: tips, tipD: tipD, top: out[0].pts[2] };
  }
  // さくらの花の房
  var SAK = ['#f5c3cf', '#e49ab2', '#fbdde4', '#f8ccd6', '#fff1f4'];
  function cluster(x, y, w, h, o) {
    o = o || {};
    var cols = o.cols || SAK, s = '', lit = o.lit || 0;
    var dark = lit < -0.1;
    s += paint(blob(x + w * 0.06, y + h * 0.14, w, h, 0.14, 10), jit(dark ? '#c98aa8' : cols[1], 8), { op: 0.8 });
    var mid = blob(x - w * 0.08, y - h * 0.1, w * 0.8, h * 0.74, 0.16, 8);
    s += paint(mid, jit(dark ? cols[0] : cols[3], 6), { op: 0.75 });
    s += '<path d="' + mid + '" fill="url(#' + P + 'flw)" opacity="' + (dark ? 0.35 : 0.7) + '"/>';
    if (!dark) s += el(x - w * 0.25, y - h * 0.3, w * 0.45, h * 0.32, soft('#fff4f6', 0.65));
    var k = o.k == null ? 4 : o.k;
    for (var i = 0; i < Math.max(3, k + 1); i++) { // ふちに花のふさ → ふちが ふんわり波うつ
      var aa = rnd(3.4, 6.1), rr = rnd(0.75, 1.0), px = x + Math.cos(aa) * w * rr, py = y + Math.sin(aa) * h * rr, r = rnd(0.12, 0.2) * Math.min(w, h) * 1.6;
      s += el(px, py, r, r * 0.8, jit(i % 3 ? cols[3] : cols[4], 6), f1(rnd(0.6, 0.85)));
    }
    for (var j = 0; j < k; j++) {
      var qx = x + rnd(-0.7, 0.7) * w, qy = y + rnd(-0.6, 0.7) * h, q = rnd(0.08, 0.13) * (w + h);
      s += el(qx, qy, q, q * 0.8, jit(pick(qy < y ? [cols[2], cols[4]] : [cols[1], cols[0]]), 6), f1(rnd(0.45, 0.75)));
    }
    return s;
  }
  function blossom(cx, cy, rx, ry, o) {
    o = o || {};
    var cl = [], n = o.n || 9;
    for (var i = 0; i < n; i++) {
      var a = i / n * 6.28 + rnd(-0.3, 0.3), rr = i === 0 ? 0 : rnd(0.45, 0.9);
      cl.push([cx + Math.cos(a) * rx * rr * 0.8, cy + Math.sin(a) * ry * rr * 0.75, rnd(0.3, 0.42) * rx, rnd(0.34, 0.46) * ry]);
    }
    cl.sort(function (p, q) { return p[1] - q[1]; });
    var s = '';
    cl.forEach(function (c) { s += cluster(c[0], c[1], c[2], c[3], o); });
    return s;
  }
  function blossomTree(x, y, h, o) {
    o = o || {};
    var t = trunk(x, y, h, o.w || h * 0.085, o.bark || '#6e5450', { depth: 3, lean: o.lean });
    var s = t.svg, cl = [], cw = h * (o.cw || 0.17);
    var cx = 0, cyy = 0;
    t.tips.forEach(function (p) { cx += p[0]; cyy += p[1]; });
    cx /= t.tips.length; cyy /= t.tips.length;
    // 奥の房（暗め）→ 枝先の房 → 手前の房（明るめ）
    for (var i = 0; i < 4; i++) cl.push([cx + rnd(-1, 1) * h * 0.32, cyy + rnd(-0.2, 0.5) * h * 0.2, cw * rnd(0.9, 1.25), cw * rnd(0.7, 0.9), -0.2]);
    t.tips.forEach(function (p, i) { if (t.tipD[i] === 3) cl.push([p[0] + rnd(-8, 8), p[1] + rnd(-8, 8), cw * rnd(0.75, 1.05), cw * rnd(0.6, 0.8), 0]); });
    for (var j = 0; j < 3; j++) cl.push([cx + rnd(-1, 1) * h * 0.25, cyy + h * rnd(0.06, 0.16), cw * rnd(0.8, 1), cw * rnd(0.55, 0.7), 0.1]);
    cl.sort(function (p, q) { return p[1] - q[1]; });
    cl.forEach(function (c) { s += cluster(c[0], c[1], c[2], c[3], { lit: c[4], k: o.k == null ? 4 : o.k }); });
    return s;
  }
  function bareTree(x, y, h, o) {
    o = o || {};
    var t = trunk(x, y, h, o.w || h * 0.075, o.bark || '#6b5650', { depth: 4, lean: o.lean });
    var s = t.svg;
    if (o.snow) t.tips.forEach(function (p) { s += el(p[0], p[1] + 2, rnd(6, 12), rnd(3, 5), '#f8fbff', 0.85); });
    return { svg: s, tips: t.tips };
  }
  // 緑の木
  function greenTree(x, y, h, c, o) {
    o = o || {};
    var t = trunk(x, y, h, h * 0.07, o.bark || '#6e5440', { depth: 2, noBark: true });
    var s = t.svg;
    c = c || '#6fa65a';
    var cy = y - h * 0.68;
    s += paint(blob(x + 10, cy + 20, h * 0.42, h * 0.3, 0.15, 10), dk(c, 0.25), { op: 0.8 });
    for (var i = 0; i < 22; i++) {
      var a = rnd(0, 6.28), rr = Math.sqrt(R()), px = x + Math.cos(a) * h * 0.38 * rr, py = cy + Math.sin(a) * h * 0.26 * rr;
      var light = (x - px) / h + (cy - py) / h;
      s += paint(blob(px, py, h * rnd(0.08, 0.14), h * rnd(0.07, 0.11), 0.2, 7), jit(light > 0.05 ? lt(c, 0.25) : light < -0.08 ? dk(c, 0.15) : c, 8), { op: f1(rnd(0.65, 0.9)) });
    }
    return s;
  }

  // ---------- 粒子・効果 ----------
  function petal(x, y, r, c) {
    var d = 'M' + f(x) + ' ' + f(y - r) + 'C' + f(x + r * 1.1) + ' ' + f(y - r * 0.6) + ' ' + f(x + r * 0.7) + ' ' + f(y + r) + ' ' + f(x) + ' ' + f(y + r * 0.8) + 'C' + f(x - r * 0.7) + ' ' + f(y + r) + ' ' + f(x - r * 1.1) + ' ' + f(y - r * 0.6) + ' ' + f(x) + ' ' + f(y - r) + 'Z';
    return '<path d="' + d + '" fill="' + c + '"/>';
  }
  // ひらひら落ちる花びら（固定しない乱数で場所と速さを変える）
  function petals(n, x0, x1, y0, y1, o) {
    o = o || {};
    var s = '', cols = o.cols || ['#f7b3c4', '#fbd0da', '#f39ab2', '#fff0f3'];
    for (var i = 0; i < n; i++) {
      var x = rnd(x0, x1), y = rnd(y0, y1), r = rnd(6, 12) * (o.k || 1);
      var dur = f1(rnd(7, 13)), del = f1(-rnd(0, 13));
      s += '<g class="hs-fall" style="animation-duration:' + dur + 's;animation-delay:' + del + 's"><g class="hs-spin" style="animation-duration:' + f1(rnd(2, 4)) + 's">' +
        petal(x, y, r, jit(pick(cols), 8)) + '</g></g>';
    }
    return '<g opacity="' + (o.op || 0.9) + '">' + s + '</g>';
  }
  function sparkle(x, y, r, c, delay) {
    var d = 'M' + f(x) + ' ' + f(y - r) + 'Q' + f(x + r * 0.15) + ' ' + f(y - r * 0.15) + ' ' + f(x + r) + ' ' + f(y) + 'Q' + f(x + r * 0.15) + ' ' + f(y + r * 0.15) + ' ' + f(x) + ' ' + f(y + r) + 'Q' + f(x - r * 0.15) + ' ' + f(y + r * 0.15) + ' ' + f(x - r) + ' ' + f(y) + 'Q' + f(x - r * 0.15) + ' ' + f(y - r * 0.15) + ' ' + f(x) + ' ' + f(y - r) + 'Z';
    return '<g class="hs-twk" style="animation-delay:' + f1(delay || 0) + 's">' + glow(x, y, r * 1.6, c || '#fff6c8', 0.7) + '<path d="' + d + '" fill="' + (c || '#fff8d8') + '"/></g>';
  }
  function sparkles(n, x0, x1, y0, y1, r, c) {
    var s = '';
    for (var i = 0; i < n; i++) s += sparkle(rnd(x0, x1), rnd(y0, y1), r * rnd(0.6, 1.2), c, rnd(0, 3));
    return s;
  }
  function rays(x, y, len, a0, a1, n, c, op) {
    var s = '';
    for (var i = 0; i < n; i++) {
      var a = (a0 + (a1 - a0) * (i + rnd(-0.3, 0.3)) / Math.max(1, n - 1)) * Math.PI / 180, w = rnd(0.02, 0.05);
      var l = len * rnd(0.7, 1.1);
      var p1 = [x + Math.sin(a - w) * l, y - Math.cos(a - w) * l], p2 = [x + Math.sin(a + w) * l, y - Math.cos(a + w) * l];
      s += '<path class="hs-ray" style="animation-delay:' + f1(-rnd(0, 4)) + 's" d="M' + f(x) + ' ' + f(y) + 'L' + f(p1[0]) + ' ' + f(p1[1]) + 'L' + f(p2[0]) + ' ' + f(p2[1]) + 'Z" fill="' + lg([[0, c, op], [1, c, 0]], x, y, (p1[0] + p2[0]) / 2, (p1[1] + p2[1]) / 2, true) + '"/>';
    }
    return s;
  }
  function shadow(x, y, rx, ry, a, c) { return el(x, y, rx, ry, soft(c || '#3c2a3a', a == null ? 0.35 : a)); }

  // ---------- 全体の包み ----------
  var CSS = '.hs-br{animation:hs-br 3.6s ease-in-out infinite;transform-box:fill-box;transform-origin:50% 100%}' +
    '@keyframes hs-br{50%{transform:scale(1.012,1.022)}}' +
    '.hs-blink{animation:hs-blink 4.6s infinite;transform-box:fill-box;transform-origin:50% 50%}' +
    '@keyframes hs-blink{0%,92%,100%{transform:scaleY(1)}95%{transform:scaleY(0.12)}}' +
    '.hs-wag{animation:hs-wag .5s ease-in-out infinite alternate;transform-box:fill-box;transform-origin:85% 95%}' +
    '@keyframes hs-wag{from{transform:rotate(-9deg)}to{transform:rotate(11deg)}}' +
    '.hs-fall{animation:hs-fall 10s linear infinite}' +
    '@keyframes hs-fall{0%{transform:translate(0,-80px);opacity:0}10%{opacity:1}85%{opacity:1}100%{transform:translate(-140px,620px);opacity:0}}' +
    '.hs-spin{animation:hs-spin 3s ease-in-out infinite alternate;transform-box:fill-box;transform-origin:50% 50%}' +
    '@keyframes hs-spin{from{transform:rotate(-40deg) scaleX(1)}to{transform:rotate(60deg) scaleX(.55)}}' +
    '.hs-twk{animation:hs-twk 2.4s ease-in-out infinite;transform-box:fill-box;transform-origin:50% 50%}' +
    '@keyframes hs-twk{0%,100%{opacity:.25;transform:scale(.6)}50%{opacity:1;transform:scale(1.1)}}' +
    '.hs-ray{animation:hs-ray 6s ease-in-out infinite}' +
    '@keyframes hs-ray{0%,100%{opacity:.45}50%{opacity:1}}' +
    '.hs-drift{animation:hs-drift 40s ease-in-out infinite alternate}' +
    '@keyframes hs-drift{to{transform:translateX(90px)}}' +
    '.hs-bob{animation:hs-bob 2.6s ease-in-out infinite;transform-box:fill-box;transform-origin:50% 100%}' +
    '@keyframes hs-bob{50%{transform:translateY(-8px)}}' +
    '.hs-flick{animation:hs-flick .9s ease-in-out infinite alternate;transform-box:fill-box;transform-origin:50% 100%}' +
    '@keyframes hs-flick{from{transform:scale(1,1) skewX(-3deg)}to{transform:scale(.92,1.08) skewX(4deg)}}' +
    '.hs-pulse{animation:hs-pulse 3s ease-in-out infinite;transform-box:fill-box;transform-origin:50% 50%}' +
    '@keyframes hs-pulse{50%{opacity:.6;transform:scale(1.06)}}' +
    '.hs-sway{animation:hs-sway 5s ease-in-out infinite alternate;transform-box:fill-box;transform-origin:50% 100%}' +
    '@keyframes hs-sway{from{transform:rotate(-1.2deg)}to{transform:rotate(1.2deg)}}' +
    '.hs-wave{animation:hs-wave 1.1s ease-in-out infinite alternate;transform-box:fill-box;transform-origin:20% 90%}' +
    '@keyframes hs-wave{from{transform:rotate(-12deg)}to{transform:rotate(14deg)}}' +
    '@media (prefers-reduced-motion:reduce){[class^="hs-"],[class*=" hs-"]{animation:none!important}}';

  function svg(body, label, extraCss) {
    var paper = LITE ? '' : '<rect width="1600" height="1200" fill="#fff" filter="url(#' + P + 'paper)" pointer-events="none" opacity="0.9"/>';
    var vign = '<rect width="1600" height="1200" fill="' + rg([[0.55, '#5a3a3a', 0], [1, '#5a3a3a', 0.22]], 0.5, 0.5, 0.75) + '" pointer-events="none"/>';
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 1200" role="img" aria-label="' + label + '">' +
      '<style>' + CSS + (extraCss || '') + '</style><defs>' + DEFS.join('') + '</defs>' + body + vign + paper + '</svg>';
  }

  return {
    seed: seed, rnd: rnd, pick: pick, f: f, f1: f1, mix: mix, dk: dk, lt: lt, jit: jit,
    cr: cr, mirror: mirror, wob: wob, blob: blob, blobPts: blobPts,
    begin: begin, lg: lg, rg: rg, soft: soft, ball: ball, vg: vg, F: F, layer: layer,
    paint: paint, el: el, line: line, stroke: stroke, wash: wash, glow: glow,
    sky: sky, cloud: cloud, hill: hill, mountain: mountain, farTrees: farTrees, grass: grass, flowers: flowers,
    trunk: trunk, cluster: cluster, blossom: blossom, blossomTree: blossomTree, bareTree: bareTree, greenTree: greenTree,
    petal: petal, petals: petals, sparkle: sparkle, sparkles: sparkles, rays: rays, shadow: shadow,
    svg: svg, lite: function () { return LITE; }, pre: function () { return P; }
  };
})();
