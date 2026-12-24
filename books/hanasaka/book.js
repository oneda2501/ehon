// はなさかじいさん（自動生成: src/build.js。編集は src/ で）
(function(){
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

// 登場人物（全ページで同じ見た目）
// 基準点 = 足もと中央。scale 1 で人は高さ約 420、いぬ（たち）は約 250。
//  やさしい おじいさん(oji): はげ頭＋白い横がみ、白いまゆ・みじかいあごひげ、あい色のきもの、こげ茶のおび、にっこり目
//  おばあさん(oba): 白いかみのおだんご、ばら色のきもの、クリームのまえかけ、みどりのおび
//  いじわる じいさん(iji): やせて せが高い、はい色のかみ＋ちょんまげ、こい まゆ、からし色のきもの（つぎはぎ）、はい茶のおび
//  とのさま(tono): くろいちょんまげ、むらさきの かみしも（かたが はった）、金のせんす
//  けらい(kerai): あおみどりのきもの、あかい かさ
//  しろ(inu): まっしろな いぬ、ぴんと立った耳（中はももいろ）、くるんとしっぽ、あかい くびわ＋金のすず
var C = (function () {
  'use strict';
  var INK = '#3a2a2c', SKIN = '#f6cfae', SKIN_D = '#e0a888', CHEEK = '#f59a9a';
  var TYPES = {
    oji: { kim: '#4f6f9e', kimL: '#7d9ccb', obi: '#7a4e34', col: '#eef1f4', hr: 62, sy: -250, bw: 70, skin: SKIN },
    oba: { kim: '#c7768d', kimL: '#e7a6b6', obi: '#5c9a7c', col: '#fbf3e6', hr: 60, sy: -238, bw: 66, skin: '#f7d3b4', apron: '#f6ecd6' },
    iji: { kim: '#b99a4c', kimL: '#dcc17a', obi: '#5d5450', col: '#efe7d6', hr: 56, sy: -272, bw: 56, skin: '#efc6a2' },
    tono: { kim: '#6a4a92', kimL: '#9a7cc2', obi: '#d9a84a', col: '#fbf8f2', hr: 58, sy: -258, bw: 66, skin: '#f8d7b8' },
    kerai: { kim: '#3f8a86', kimL: '#78b8b0', obi: '#a8553f', col: '#f4efe4', hr: 54, sy: -236, bw: 58, skin: '#f3cba8' }
  };

  // 腕: 角度は「まっすぐ下」が 0、外へ開くほど +。side: 1=画面の右側、-1=左側
  function armPts(side, sh, a1, a2, L1, L2) {
    var r1 = a1 * Math.PI / 180, r2 = a2 * Math.PI / 180;
    var el = [sh[0] + Math.sin(r1) * L1 * side, sh[1] + Math.cos(r1) * L1];
    var hd = [el[0] + Math.sin(r2) * L2 * side, el[1] + Math.cos(r2) * L2];
    return [sh, el, hd];
  }
  function arm(t, side, sy, a, s) {
    var sh = [side * (t.bw * 0.78), sy + 18];
    var p = armPts(side, sh, a[0], a[1], 64, 56);
    var o = '';
    // 袖（たもと）: 上腕から下にたれる
    var mid = [(p[0][0] + p[1][0]) / 2, (p[0][1] + p[1][1]) / 2];
    var hang = Math.max(0, Math.cos(a[0] * Math.PI / 180)) * 0.5 + 0.5;
    o += K.paint(K.cr([p[0], [mid[0] + side * 14, mid[1] + 6], [p[1][0] + side * 6, p[1][1] + 30 * hang], [mid[0] - side * 4, mid[1] + 40 * hang], [p[0][0] - side * 10, p[0][1] + 18]], true), K.dk(t.kim, 0.12), { op: 0.95 });
    o += K.line(p, K.dk(t.kim, 0.3), 34, 0.55);
    o += K.line(p, t.kim, 29);
    o += K.line([[p[0][0] - 4, p[0][1] - 6], [p[1][0] - 5, p[1][1] - 6]], t.kimL, 9, 0.45);
    o += K.el(p[2][0] - (p[2][0] - p[1][0]) * 0.18, p[2][1] - (p[2][1] - p[1][1]) * 0.18, 15, 15, t.col, 0.95);
    o += K.el(p[2][0], p[2][1], 14, 13, K.ball(t.skin));
    return { svg: o, hand: p[2] };
  }

  function face(t, kind, cx, cy, r, expr, look) {
    var o = '', lx = (look || 0), ex = r * 0.38, ey = cy + r * 0.05;
    // ほお
    o += K.el(cx - r * 0.55 + lx * 0.5, cy + r * 0.32, r * 0.22, r * 0.15, K.soft(CHEEK, 0.75));
    o += K.el(cx + r * 0.55 + lx * 0.5, cy + r * 0.32, r * 0.22, r * 0.15, K.soft(CHEEK, 0.75));
    // 目
    var eyes = '';
    if (expr === 'happy' || expr === 'joy') {
      [-1, 1].forEach(function (sd) {
        eyes += K.line([[cx + sd * ex + lx - r * 0.13, ey + r * 0.02], [cx + sd * ex + lx, ey - r * 0.1], [cx + sd * ex + lx + r * 0.13, ey + r * 0.02]], INK, r * 0.07);
      });
      o += eyes;
    } else if (expr === 'sorry') {
      [-1, 1].forEach(function (sd) {
        eyes += K.line([[cx + sd * ex + lx - r * 0.12, ey - r * 0.02], [cx + sd * ex + lx, ey + r * 0.07], [cx + sd * ex + lx + r * 0.12, ey - r * 0.02]], INK, r * 0.065);
      });
      o += eyes;
    } else {
      var big = expr === 'surprised' ? 1.25 : 1;
      [-1, 1].forEach(function (sd) {
        var x = cx + sd * ex + lx;
        eyes += K.el(x, ey, r * 0.085 * big, r * 0.11 * big, INK);
        eyes += K.el(x - r * 0.03, ey - r * 0.045, r * 0.035, r * 0.04, '#fff', 0.95);
      });
      o += '<g class="hs-blink">' + eyes + '</g>';
    }
    // まゆ
    var bc = kind === 'oji' || kind === 'oba' ? '#f5f3ee' : kind === 'iji' ? '#4a3f3f' : '#3c302e';
    [-1, 1].forEach(function (sd) {
      var x = cx + sd * ex + lx, y = ey - r * 0.3;
      var tilt = kind === 'iji' && (expr === 'grumpy' || expr == null) ? -0.14 : expr === 'sorry' || expr === 'surprised' ? 0.12 : 0.06;
      var w = kind === 'oji' ? r * 0.18 : r * 0.14;
      o += K.stroke([[x - sd * w, y + tilt * r * 0.5 * -1 + (kind === 'oji' ? r * 0.02 : 0)], [x, y - r * 0.04], [x + sd * w, y + tilt * r * 0.5 + (kind === 'oji' ? r * 0.08 : 0)]], kind === 'oji' ? r * 0.12 : r * 0.08, r * 0.04, bc, kind === 'oji' || kind === 'oba' ? 0.95 : 0.85);
    });
    // はな
    if (kind === 'iji') o += K.paint(K.cr([[cx + lx - r * 0.06, cy + r * 0.05], [cx + lx + r * 0.05, cy + r * 0.28], [cx + lx - r * 0.1, cy + r * 0.32]], true), K.dk(t.skin, 0.12), { op: 0.8 });
    else o += K.el(cx + lx, cy + r * 0.24, r * 0.1, r * 0.08, K.ball(K.dk(t.skin, 0.08)), 0.9);
    // くち
    var my = cy + r * 0.48, mx = cx + lx;
    if (expr === 'open' || expr === 'surprised' || expr === 'joy') {
      o += K.paint(K.blob(mx, my + r * 0.04, r * (expr === 'surprised' ? 0.09 : 0.13), r * (expr === 'surprised' ? 0.11 : 0.09), 0.1, 6), '#b4545c');
      o += K.el(mx, my + r * 0.09, r * 0.06, r * 0.03, '#f08a8a', 0.8);
    } else if (expr === 'grumpy' || (kind === 'iji' && expr == null)) {
      o += K.line([[mx - r * 0.12, my + r * 0.06], [mx, my - r * 0.01], [mx + r * 0.12, my + r * 0.06]], '#8a4a44', r * 0.05);
    } else if (expr === 'sorry') {
      o += K.line([[mx - r * 0.08, my + r * 0.03], [mx + r * 0.08, my + r * 0.03]], '#8a4a44', r * 0.045);
    } else {
      o += K.line([[mx - r * 0.13, my - r * 0.02], [mx, my + r * 0.07], [mx + r * 0.13, my - r * 0.02]], '#9a4a4c', r * 0.05);
    }
    return o;
  }

  // 人物
  // o: {type, s, arms:{l:[a1,a2], r:[a1,a2]}, expr, look, kneel, flip, hold:{r:'...', l:'...'}, tap, cls}
  function person(x, y, s, o) {
    o = o || {};
    var t = TYPES[o.type || 'oji'], kind = o.type || 'oji';
    var sy = t.sy, bw = t.bw, hr = t.hr, kneel = !!o.kneel;
    if (kneel) sy = sy + 92;
    var hy = sy - hr * 1.02, out = '', back = '', front = '';
    var A = o.arms || {};
    var al = A.l || [16, 8], ar = A.r || [16, 8];
    // 影
    out += K.shadow(0, 2, kneel ? 150 : 120, 22, 0.32);
    // 体（きもの）
    var body;
    if (kneel) body = K.mirror([[0, sy - 8], [bw * 0.55, sy - 2], [bw * 0.92, sy + 22], [bw * 1.05, sy + 80], [bw * 1.45, -40], [bw * 1.6, -10], [bw * 1.2, 2], [0, 4]]);
    else body = K.mirror([[0, sy - 8], [bw * 0.55, sy - 2], [bw * 0.9, sy + 20], [bw * 1.02, sy + 90], [bw * 1.06, sy + 170], [bw * 1.14, -26], [bw * 1.1, -6], [bw * 0.6, 0], [0, 2]]);
    var kimG = K.lg([[0, t.kimL], [0.35, t.kim], [1, K.dk(t.kim, 0.18)]], 0, 0, 0.35, 1);
    var bodyD = K.cr(body, true);
    // かみしも（とのさま）
    if (kind === 'tono') {
      back += K.paint(K.cr([[-bw * 0.4, sy + 2], [-bw * 1.75, sy - 6], [-bw * 1.55, sy + 30], [-bw * 0.7, sy + 70]], true), K.lg([[0, '#8a6ab4'], [1, '#5a3c82']]), { rim: '#3e2a5a', rw: 3, ro: 0.3 });
      back += K.paint(K.cr([[bw * 0.4, sy + 2], [bw * 1.75, sy - 6], [bw * 1.55, sy + 30], [bw * 0.7, sy + 70]], true), K.lg([[0, '#8a6ab4'], [1, '#5a3c82']]), { rim: '#3e2a5a', rw: 3, ro: 0.3 });
    }
    // 足（たび＋ぞうり）
    if (!kneel) {
      [-1, 1].forEach(function (sd) {
        out += K.el(sd * bw * 0.42, -4, bw * 0.34, 9, '#8a6448', 0.9);
        out += K.el(sd * bw * 0.4, -12, bw * 0.26, 12, K.ball('#f8f6f0'));
      });
    }
    // 後ろの腕
    var la = arm(t, -1, sy, al, s), ra = arm(t, 1, sy, ar, s);
    var lBack = al[0] < 25 && al[1] < -40, rBack = ar[0] < 25 && ar[1] < -40; // 体の前を通る腕は手前に
    out += back;
    out += K.paint(bodyD, kimG, { rim: K.dk(t.kim, 0.3), rw: 3.5, ro: 0.45, dbl: [6, 4, K.dk(t.kim, 0.15), 0.4] });
    // 光と陰のにじみ
    out += K.el(-bw * 0.4, sy + 70, bw * 0.45, bw * 1.1, K.soft(t.kimL, 0.45));
    out += K.el(bw * 0.6, (sy - 20) / 2, bw * 0.5, -sy * 0.45, K.soft(K.dk(t.kim, 0.35), 0.35));
    // もよう（すそのぼかし・つぎはぎ）
    if (kind === 'iji') {
      out += K.paint(K.blob(bw * 0.45, sy + 210, 16, 14, 0.15, 5, 8), '#8f7c4e', { rim: '#6e5a3a', rw: 2, ro: 0.5 });
      out += K.paint(K.blob(-bw * 0.6, sy + 140, 13, 12, 0.15, 5, -10), '#9e8a5c', { rim: '#6e5a3a', rw: 2, ro: 0.5 });
    } else if (kind === 'oji') {
      for (var i = 0; i < 7; i++) out += K.el(K.rnd(-bw, bw) * 0.9, K.rnd(sy + 130, -30), 4, 4, '#dde6f4', 0.55);
    } else if (kind === 'oba') {
      for (var j = 0; j < 9; j++) out += K.el(K.rnd(-bw, bw) * (kneel ? 1.2 : 0.9), K.rnd(sy + 30, -30), 4.5, 4.5, '#fbe3ea', 0.7);
    } else if (kind === 'tono') {
      out += K.paint(K.cr([[-bw * 0.95, sy + 120], [bw * 0.95, sy + 120], [bw * 1.12, -20], [-bw * 1.12, -20]], true), K.lg([[0, '#7b5aa6'], [1, '#4e3474']]), { op: 0.9 });
      for (var q = 0; q < 6; q++) out += K.el(K.rnd(-bw, bw) * 0.8, K.rnd(sy + 140, -40), 5, 5, '#e8c46a', 0.75);
      out += K.line([[0, sy + 125], [0, -10]], '#3e2a5a', 3, 0.4);
    }
    // まえかけ（おばあさん）
    if (t.apron) {
      var ap = kneel ? K.cr([[-bw * 0.8, sy + 90], [bw * 0.8, sy + 90], [bw * 1.25, -20], [-bw * 1.25, -20]], true) : K.cr([[-bw * 0.75, sy + 100], [bw * 0.75, sy + 100], [bw * 0.9, -40], [-bw * 0.9, -40]], true);
      out += K.paint(ap, K.lg([[0, '#fffaf0'], [1, '#eadcc0']]), { rim: '#c9b58f', rw: 2.5, ro: 0.4 });
    }
    // えり（V字）
    out += K.paint(K.cr([[-bw * 0.42, sy - 6], [bw * 0.42, sy - 6], [0, sy + 70]], true, 0.4), t.col, { op: 0.95 });
    out += K.stroke([[-bw * 0.4, sy - 4], [-bw * 0.1, sy + 40], [bw * 0.22, sy + 80]], 14, 12, K.dk(t.col, 0.12), 0.9);
    out += K.stroke([[bw * 0.4, sy - 4], [bw * 0.18, sy + 30], [-bw * 0.02, sy + 64]], 12, 10, K.dk(t.col, 0.06), 0.8);
    // おび
    var oy = sy + 82;
    out += K.paint(K.cr([[-bw * 1.0, oy], [0, oy + 6], [bw * 1.0, oy], [bw * 1.03, oy + 28], [0, oy + 34], [-bw * 1.03, oy + 28]], true), K.lg([[0, K.lt(t.obi, 0.2)], [1, K.dk(t.obi, 0.15)]]), { rim: K.dk(t.obi, 0.3), rw: 2.5, ro: 0.4 });
    if (lBack) front += la.svg; else out += la.svg;
    if (rBack) front += ra.svg; else out += ra.svg;
    // 首
    out += K.el(0, sy - 8, hr * 0.32, hr * 0.25, K.dk(t.skin, 0.1));
    // 頭
    var head = '';
    if (kind === 'oba') head += K.el(0, hy - hr * 0.95, hr * 0.42, hr * 0.34, K.ball('#f3f1ec', '#ffffff', '#c9cdd6'));
    if (kind === 'iji' || kind === 'tono' || kind === 'kerai') {
      // ちょんまげ
      head += K.paint(K.cr([[-hr * 0.1, hy - hr * 0.86], [hr * 0.04, hy - hr * 1.3], [hr * 0.2, hy - hr * 1.28], [hr * 0.14, hy - hr * 0.9]], true), kind === 'iji' ? '#5a5250' : '#2e2628', { op: 0.95 });
    }
    // 耳
    head += K.el(-hr * 0.98, hy + hr * 0.1, hr * 0.18, hr * 0.24, K.ball(t.skin));
    head += K.el(hr * 0.98, hy + hr * 0.1, hr * 0.18, hr * 0.24, K.ball(t.skin));
    var hshape = kind === 'iji' ? K.blob(0, hy, hr * 0.92, hr * 1.04, 0.03, 10) : K.blob(0, hy, hr, hr * 0.96, 0.03, 10);
    head += K.paint(hshape, K.ball(t.skin, K.lt(t.skin, 0.5), K.dk(t.skin, 0.12)), { rim: K.dk(t.skin, 0.3), rw: 2.5, ro: 0.45 });
    // 髪
    if (kind === 'oji') {
      [-1, 1].forEach(function (sd) {
        head += K.paint(K.blob(sd * hr * 0.86, hy - hr * 0.12, hr * 0.26, hr * 0.36, 0.2, 8), K.ball('#f4f4f2', '#ffffff', '#c8ced8'));
        head += K.paint(K.blob(sd * hr * 0.72, hy - hr * 0.42, hr * 0.18, hr * 0.16, 0.2, 7), '#f2f2f0', { op: 0.9 });
      });
      head += K.el(-hr * 0.3, hy - hr * 0.55, hr * 0.32, hr * 0.18, K.soft('#fffaf2', 0.8));
    } else if (kind === 'oba') {
      head += K.paint(K.cr([[-hr * 1.02, hy + hr * 0.1], [-hr * 0.9, hy - hr * 0.6], [-hr * 0.3, hy - hr * 1.0], [hr * 0.3, hy - hr * 1.0], [hr * 0.9, hy - hr * 0.6], [hr * 1.02, hy + hr * 0.1], [hr * 0.75, hy - hr * 0.35], [hr * 0.1, hy - hr * 0.6], [0, hy - hr * 0.5], [-hr * 0.1, hy - hr * 0.6], [-hr * 0.75, hy - hr * 0.35]], true), K.lg([[0, '#ffffff'], [1, '#d8dce4']]), { rim: '#b8bcc8', rw: 2, ro: 0.35 });
      head += K.el(hr * 0.42, hy - hr * 1.12, hr * 0.06, hr * 0.06, '#d9536a');
      head += K.line([[hr * 0.1, hy - hr * 1.0], [hr * 0.45, hy - hr * 1.14]], '#b77a4a', 4);
    } else if (kind === 'iji') {
      head += K.paint(K.cr([[-hr * 0.95, hy + hr * 0.25], [-hr * 0.98, hy - hr * 0.35], [-hr * 0.55, hy - hr * 0.8], [-hr * 0.4, hy - hr * 0.55], [-hr * 0.78, hy - hr * 0.1], [-hr * 0.82, hy + hr * 0.3]], true), '#6a6160');
      head += K.paint(K.cr([[hr * 0.95, hy + hr * 0.25], [hr * 0.98, hy - hr * 0.35], [hr * 0.55, hy - hr * 0.8], [hr * 0.4, hy - hr * 0.55], [hr * 0.78, hy - hr * 0.1], [hr * 0.82, hy + hr * 0.3]], true), '#6a6160');
      head += K.paint(K.cr([[-hr * 0.55, hy - hr * 0.82], [0, hy - hr * 1.02], [hr * 0.55, hy - hr * 0.82], [0, hy - hr * 0.88]], true), '#6a6160', { op: 0.5 });
    } else {
      head += K.paint(K.cr([[-hr * 1.0, hy + hr * 0.2], [-hr * 0.95, hy - hr * 0.5], [-hr * 0.45, hy - hr * 0.92], [hr * 0.45, hy - hr * 0.92], [hr * 0.95, hy - hr * 0.5], [hr * 1.0, hy + hr * 0.2], [hr * 0.78, hy - hr * 0.2], [hr * 0.5, hy - hr * 0.55], [-hr * 0.5, hy - hr * 0.55], [-hr * 0.78, hy - hr * 0.2]], true), K.lg([[0, '#4a3e40'], [1, '#2a2224']]), { op: 0.95 });
      head += K.el(0, hy - hr * 0.72, hr * 0.42, hr * 0.15, '#f0d6c0', 0.55); // そりあげ
    }
    head += face(t, kind, 0, hy, hr, o.expr, o.look);
    // ひげ
    if (kind === 'oji') {
      head += K.paint(K.cr([[-hr * 0.38, hy + hr * 0.58], [0, hy + hr * 0.66], [hr * 0.38, hy + hr * 0.58], [hr * 0.2, hy + hr * 0.98], [0, hy + hr * 1.16], [-hr * 0.2, hy + hr * 0.98]], true), K.lg([[0, '#ffffff'], [1, '#d5dae4']]), { rim: '#aeb4c2', rw: 2, ro: 0.4 });
      head += K.stroke([[-hr * 0.3, hy + hr * 0.42], [-hr * 0.08, hy + hr * 0.36], [0, hy + hr * 0.4]], 3, 10, '#f6f6f4', 0.95);
      head += K.stroke([[hr * 0.3, hy + hr * 0.42], [hr * 0.08, hy + hr * 0.36], [0, hy + hr * 0.4]], 3, 10, '#f6f6f4', 0.95);
    } else if (kind === 'iji') {
      head += K.stroke([[-hr * 0.32, hy + hr * 0.5], [-hr * 0.12, hy + hr * 0.36], [0, hy + hr * 0.38]], 2, 7, '#5a5250', 0.9);
      head += K.stroke([[hr * 0.32, hy + hr * 0.5], [hr * 0.12, hy + hr * 0.36], [0, hy + hr * 0.38]], 2, 7, '#5a5250', 0.9);
    }
    // 頭のあかるいところ
    head += K.el(-hr * 0.35, hy - hr * 0.4, hr * 0.25, hr * 0.16, K.soft('#fff8ee', 0.6));
    out += '<g' + (o.headTilt ? ' transform="rotate(' + o.headTilt + ' 0 ' + K.f(hy + hr) + ')"' : '') + '>' + head + '</g>';
    out += front;
    // 持ち物
    var hands = { l: la.hand, r: ra.hand };
    if (o.hold) out += o.hold(hands, s) || '';
    var inner = '<g class="hs-br">' + out + '</g>';
    var g = '<g' + K.F('wcc') + '>' + inner + '</g>';
    if (o.tap) g = '<g class="tap">' + g + '</g>';
    var tr = 'translate(' + K.f(x) + ' ' + K.f(y) + ') scale(' + (o.flip ? -s : s) + ' ' + s + ')';
    return { svg: '<g transform="' + tr + '">' + g + '</g>', hands: hands, map: function (p) { return [x + p[0] * (o.flip ? -s : s), y + p[1] * s]; } };
  }

  // ---------- いぬ（しろ） ----------
  var DOG = { c: '#fbfaf6', sh: '#cfd5e2', warm: '#fff3df', ear: '#f3b8b8' };
  function dog(x, y, s, o) {
    o = o || {};
    var pose = o.pose || 'stand', out = '', legs = [], farLegs = [];
    var head = [88, -170], body = { cx: -5, cy: -110, rx: 92, ry: 52, rot: 0 }, tail = [-88, -132];
    var legW = 26;
    if (pose === 'stand' || pose === 'bark') {
      farLegs = [[[-46, -95], [-44, -50], [-42, -10]], [[70, -95], [72, -50], [74, -10]]];
      legs = [[[-66, -95], [-70, -50], [-68, -10]], [[48, -95], [50, -50], [50, -10]]];
      if (pose === 'bark') { head = [94, -188]; legs[1] = [[48, -95], [72, -66], [96, -58]]; }
    } else if (pose === 'dig') {
      head = [104, -132]; body = { cx: -10, cy: -122, rx: 90, ry: 50, rot: 12 };
      tail = [-88, -160];
      farLegs = [[[-50, -110], [-52, -60], [-50, -10]], [[74, -96], [96, -60], [112, -20]]];
      legs = [[[-70, -110], [-74, -60], [-72, -10]], [[52, -96], [64, -50], [86, -18]]];
    } else if (pose === 'run') {
      head = [96, -182]; body = { cx: -5, cy: -122, rx: 96, ry: 48, rot: -4 };
      farLegs = [[[-50, -105], [-90, -70], [-118, -46]], [[66, -108], [104, -84], [130, -70]]];
      legs = [[[-66, -100], [-84, -54], [-108, -26]], [[48, -104], [86, -62], [112, -40]]];
    } else if (pose === 'sit') {
      head = [52, -210]; body = { cx: -8, cy: -100, rx: 66, ry: 78, rot: 22 };
      tail = [-74, -40];
      farLegs = [[[44, -110], [52, -60], [54, -10]]];
      legs = [[[24, -110], [28, -60], [30, -10]]];
    } else if (pose === 'jump') {
      head = [96, -230]; body = { cx: -5, cy: -160, rx: 92, ry: 50, rot: -16 };
      tail = [-90, -150];
      farLegs = [[[-46, -140], [-80, -100], [-100, -80]], [[70, -160], [100, -140], [118, -150]]];
      legs = [[[-66, -140], [-90, -96], [-112, -74]], [[48, -160], [80, -126], [104, -128]]];
    }
    var fur = K.ball(DOG.c, '#ffffff', DOG.sh);
    out += K.shadow(10, 2, 120, 18, 0.3);
    // 遠い脚
    farLegs.forEach(function (L) { out += K.line(L, '#dfe3ea', legW); out += K.el(L[2][0] + 6, L[2][1] + 2, 17, 10, '#e2e5ec'); });
    // しっぽ（くるん）
    var tx = tail[0], ty = tail[1];
    var tailS = K.line([[tx + 20, ty + 10], [tx - 16, ty - 22], [tx - 12, ty - 62], [tx + 18, ty - 70], [tx + 26, ty - 46], [tx + 8, ty - 36]], DOG.c, 24) +
      K.line([[tx - 12, ty - 30], [tx - 6, ty - 58], [tx + 14, ty - 62]], DOG.warm, 8, 0.7);
    if (pose === 'sit') tailS = K.line([[tx + 20, ty], [tx - 30, ty + 10], [tx - 50, ty - 10], [tx - 40, ty - 32]], DOG.c, 24);
    out += '<g class="' + (o.wag === false ? '' : 'hs-wag') + '">' + tailS + '</g>';
    // 体
    out += K.paint(K.blob(body.cx, body.cy, body.rx, body.ry, 0.04, 10, body.rot), fur, { rim: '#9fa8ba', rw: 3, ro: 0.45, dbl: [4, 6, '#dfe4ee', 0.5] });
    out += K.el(body.cx - 10, body.cy + body.ry * 0.5, body.rx * 0.7, body.ry * 0.35, K.soft('#c4cbdc', 0.45));
    out += K.el(body.cx - 20, body.cy - body.ry * 0.45, body.rx * 0.6, body.ry * 0.3, K.soft('#fff6e6', 0.9));
    if (pose === 'sit') out += K.paint(K.blob(-18, -46, 58, 44, 0.06, 9), fur, { rim: '#a7afc0', rw: 3, ro: 0.4 }) + K.el(-6, -6, 30, 11, '#eef0f4');
    // 近い脚
    legs.forEach(function (L) {
      out += K.line(L, DOG.c, legW);
      out += K.line([[L[0][0] - 6, L[0][1]], [L[1][0] - 7, L[1][1]]], '#ffffff', 7, 0.8);
      out += K.paint(K.blob(L[2][0] + 6, L[2][1] + 2, 18, 11, 0.06, 7), K.ball(DOG.c, '#fff', '#d6dbe6'), { rim: '#a5adbd', rw: 2, ro: 0.4 });
    });
    // むね
    out += K.paint(K.blob(head[0] - 34, head[1] + 62, 40, 46, 0.08, 8), K.ball('#ffffff', '#ffffff', '#dfe3ec'));
    // くびわ＋すず
    out += K.line([[head[0] - 52, head[1] + 28], [head[0] - 30, head[1] + 48], [head[0] + 4, head[1] + 50]], '#d94b4b', 13);
    out += K.line([[head[0] - 50, head[1] + 25], [head[0] - 30, head[1] + 44], [head[0] + 2, head[1] + 46]], '#f08080', 4, 0.6);
    out += K.el(head[0] - 22, head[1] + 62, 10, 10, K.ball('#f2c14e', '#fff3b0', '#b88a2a'));
    // 頭
    var hx = head[0], hy = head[1], h = '';
    var earFar = K.cr([[hx - 36, hy - 24], [hx - 34, hy - 70], [hx - 4, hy - 38]], true, 0.5);
    var earNear = K.cr([[hx - 8, hy - 36], [hx + 14, hy - 78], [hx + 32, hy - 32]], true, 0.5);
    h += K.paint(earFar, '#eceff4', { rim: '#a5adbd', rw: 2.5, ro: 0.4 });
    h += K.paint(K.cr([[hx - 30, hy - 32], [hx - 30, hy - 58], [hx - 12, hy - 38]], true, 0.5), DOG.ear, { op: 0.8 });
    h += K.paint(K.blob(hx, hy, 54, 48, 0.03, 10), fur, { rim: '#9fa8ba', rw: 3, ro: 0.45 });
    h += K.paint(earNear, fur, { rim: '#a5adbd', rw: 2.5, ro: 0.45 });
    h += K.paint(K.cr([[hx - 1, hy - 40], [hx + 13, hy - 66], [hx + 24, hy - 38]], true, 0.5), DOG.ear, { op: 0.85 });
    // マズル
    h += K.paint(K.blob(hx + 40, hy + 16, 32, 23, 0.05, 8), K.ball('#ffffff', '#ffffff', '#e2e5ee'), { rim: '#b5bccb', rw: 2, ro: 0.35 });
    h += K.el(hx + 66, hy + 6, 10, 8, K.ball('#3a3236', '#6a5e62', '#1e181a'));
    h += K.el(hx + 63, hy + 3, 3, 2, '#fff', 0.8);
    // くち
    if (pose === 'bark' || o.open) {
      h += K.paint(K.cr([[hx + 36, hy + 26], [hx + 62, hy + 24], [hx + 58, hy + 44], [hx + 42, hy + 46]], true), '#c2585e');
      h += K.el(hx + 50, hy + 40, 9, 5, '#f39a9a');
    } else {
      h += K.line([[hx + 40, hy + 30], [hx + 50, hy + 34], [hx + 60, hy + 26]], '#8a5a5a', 3);
    }
    // 目
    if (o.expr === 'happy') h += K.line([[hx + 6, hy - 4], [hx + 15, hy - 13], [hx + 24, hy - 4]], INK, 4.5);
    else if (o.expr === 'sad') h += K.line([[hx + 6, hy - 10], [hx + 15, hy - 4], [hx + 24, hy - 9]], INK, 4) + K.el(hx + 22, hy + 4, 3, 5, '#bfe2f8', 0.9);
    else h += '<g class="hs-blink">' + K.el(hx + 15, hy - 6, 7, 9, INK) + K.el(hx + 12, hy - 10, 3, 3.4, '#fff') + '</g>';
    h += K.el(hx + 16, hy + 20, 13, 8, K.soft(CHEEK, 0.75));
    h += K.el(hx - 18, hy - 22, 20, 12, K.soft('#fff8ec', 0.9));
    out += '<g' + (o.headTilt ? ' transform="rotate(' + o.headTilt + ' ' + hx + ' ' + (hy + 40) + ')"' : '') + '>' + h + '</g>';
    var inner = '<g class="hs-br">' + out + '</g>';
    var g = '<g' + K.F('wcc') + '>' + inner + '</g>';
    if (o.tap) g = '<g class="tap">' + g + '</g>';
    return '<g transform="translate(' + K.f(x) + ' ' + K.f(y) + ') scale(' + (o.flip ? -s : s) + ' ' + s + ')">' + g + '</g>';
  }

  // ---------- 小物 ----------
  function hoe(x0, y0, x1, y1) { // 柄の両端。x1,y1 側に刃
    var dx = x1 - x0, dy = y1 - y0, l = Math.sqrt(dx * dx + dy * dy), ux = dx / l, uy = dy / l;
    var o = K.line([[x0, y0], [x1, y1]], '#a87a4e', 11) + K.line([[x0 - uy * 2, y0 + ux * 2], [x1 - uy * 2, y1 + ux * 2]], '#d8ae7e', 3, 0.6);
    var bx = x1 + ux * 4, by = y1 + uy * 4, nx = -uy, ny = ux; // 刃は柄に直角
    o += K.paint(K.cr([[bx, by], [bx + nx * 46 + ux * 8, by + ny * 46 + uy * 8], [bx + nx * 52 - ux * 14, by + ny * 52 - uy * 14], [bx - ux * 18, by - uy * 18]], true, 0.5), K.lg([[0, '#9aa2ac'], [1, '#5f6670']]), { rim: '#4a5058', rw: 2, ro: 0.5 });
    return o;
  }
  function koban(x, y, r, rot) {
    return '<g transform="rotate(' + K.f(rot || 0) + ' ' + K.f(x) + ' ' + K.f(y) + ')">' + K.el(x, y, r * 0.62, r, K.ball('#f2c04a', '#fff2a8', '#b6862a')) +
      K.el(x, y, r * 0.42, r * 0.78, 'none', 1, ' stroke="#c99a36" stroke-width="' + K.f1(r * 0.08) + '" stroke-opacity="0.7"') +
      K.line([[x - r * 0.25, y - r * 0.3], [x + r * 0.25, y - r * 0.3]], '#c48f30', r * 0.07, 0.7) + K.line([[x - r * 0.25, y + r * 0.3], [x + r * 0.25, y + r * 0.3]], '#c48f30', r * 0.07, 0.7) +
      K.el(x - r * 0.2, y - r * 0.45, r * 0.12, r * 0.25, '#fffbe0', 0.85) + '</g>';
  }
  function usu(x, y, s, o) { // 木のうす
    o = o || {};
    var g = '';
    g += K.shadow(0, 4, 110, 18, 0.35);
    g += K.paint(K.cr([[-80, -150], [80, -150], [70, -90], [86, -6], [-86, -6], [-70, -90]], true, 0.8), K.lg([[0, '#c48a56'], [0.5, '#a56b3c'], [1, '#7c4e2c']], 0, 0, 1, 0), { rim: '#5c3820', rw: 3, ro: 0.45 });
    g += '<g' + K.F('dryv') + ' opacity="0.55">' + K.paint(K.cr([[-78, -148], [78, -148], [68, -90], [84, -8], [-84, -8], [-68, -90]], true, 0.8), '#6a4226') + '</g>';
    g += K.el(0, -150, 80, 22, K.lg([[0, '#e0b07e'], [1, '#b47a48']]));
    g += K.el(0, -148, 58, 14, o.inside || '#f8f4ec');
    if (!o.inside) g += K.el(-10, -152, 30, 6, '#ffffff', 0.8);
    return '<g transform="translate(' + K.f(x) + ' ' + K.f(y) + ') scale(' + s + ')"><g' + K.F('wcc') + '>' + g + '</g></g>';
  }
  function kine(x0, y0, x1, y1) { // きね（柄の端→頭）
    var o = K.line([[x0, y0], [x1, y1]], '#b78654', 12);
    var dx = x1 - x0, dy = y1 - y0, l = Math.sqrt(dx * dx + dy * dy), nx = -dy / l, ny = dx / l;
    o += K.line([[x1 - nx * 42, y1 - ny * 42], [x1 + nx * 42, y1 + ny * 42]], '#a06d3e', 40);
    o += K.line([[x1 - nx * 40 - dx / l * 8, y1 - ny * 40 - dy / l * 8], [x1 + nx * 40 - dx / l * 8, y1 + ny * 40 - dy / l * 8]], '#d0a070', 8, 0.6);
    return o;
  }
  function zaru(x, y, r, ash) { // かご（はいいり）
    var g = K.paint(K.cr([[x - r, y - r * 0.3], [x + r, y - r * 0.3], [x + r * 0.7, y + r * 0.35], [x - r * 0.7, y + r * 0.35]], true), K.lg([[0, '#e0c088'], [1, '#a88450']]), { rim: '#7a5a34', rw: 2.5, ro: 0.5 });
    for (var i = -3; i <= 3; i++) g += K.line([[x + i * r * 0.26, y - r * 0.26], [x + i * r * 0.19, y + r * 0.3]], '#8e6a3c', 2, 0.45);
    if (ash) g += K.el(x, y - r * 0.32, r * 0.9, r * 0.22, K.ball('#cfcac6', '#f0eeec', '#8e8884'));
    g += K.el(x, y - r * 0.3, r, r * 0.16, 'none', 1, ' stroke="#c49a5e" stroke-width="5"');
    return g;
  }
  function frog(x, y, s) {
    var g = K.el(0, -24, 34, 24, K.ball('#7cc06a', '#b8e8a0', '#4c8a46'));
    g += K.el(-16, -46, 12, 12, K.ball('#86c874', '#c8f0b0', '#4c8a46')) + K.el(16, -46, 12, 12, K.ball('#86c874', '#c8f0b0', '#4c8a46'));
    g += K.el(-16, -47, 6, 7, INK) + K.el(16, -47, 6, 7, INK) + K.el(-18, -50, 2.4, 2.4, '#fff') + K.el(14, -50, 2.4, 2.4, '#fff');
    g += K.line([[-12, -24], [0, -18], [12, -24]], '#3e6a3a', 3);
    g += K.el(-24, -22, 7, 4, K.soft(CHEEK, 0.7)) + K.el(24, -22, 7, 4, K.soft(CHEEK, 0.7));
    g += K.el(0, -12, 22, 9, '#e8f4c8', 0.7);
    g += K.line([[-28, -8], [-44, 0]], '#6aae5a', 10) + K.line([[28, -8], [44, 0]], '#6aae5a', 10);
    return '<g transform="translate(' + K.f(x) + ' ' + K.f(y) + ') scale(' + s + ')"><g' + K.F('wcc') + '>' + g + '</g></g>';
  }
  function house(x, y, s, o) { // わらぶきの家（基準: 地面の中央）
    o = o || {};
    var g = '', roof = o.roof || '#c9a568', wall = o.wall || '#efe2c6';
    g += K.shadow(0, 6, 330, 30, 0.3);
    // かべ
    g += K.paint('M-250 -190 L250 -190 L250 0 L-250 0Z', K.lg([[0, wall], [1, K.dk(wall, 0.12)]]), { rim: K.dk(wall, 0.3), rw: 3, ro: 0.35 });
    // 柱
    [-250, -90, 90, 250].forEach(function (px) { g += K.stroke([[px, -195], [px, -100], [px, 0]], 18, 18, '#7a5236', 0.9); });
    g += K.stroke([[-255, -120], [0, -122], [255, -120]], 12, 12, '#7a5236', 0.85);
    // しょうじ（あかり）
    var win = o.night ? '#ffd98a' : '#fbf3dc';
    g += K.paint('M-80 -112 L80 -112 L80 -8 L-80 -8Z', K.lg([[0, win], [1, K.dk(win, 0.1)]]));
    for (var i = -1; i <= 1; i++) g += K.line([[i * 40, -112], [i * 40, -8]], '#a07a52', 3, 0.7);
    g += K.line([[-80, -60], [80, -60]], '#a07a52', 3, 0.7);
    if (o.night) g += K.el(0, -60, 160, 90, K.soft('#ffcf6a', 0.6));
    // 入り口
    g += K.paint('M-230 -110 L-110 -110 L-110 -4 L-230 -4Z', '#5a4030', { op: 0.85 });
    g += K.paint('M110 -110 L230 -110 L230 -4 L110 -4Z', K.lg([[0, '#d7c4a0'], [1, '#bba57e']]));
    // えんがわ
    g += K.paint('M-270 -10 L270 -10 L262 14 L-262 14Z', '#8e6444');
    // やね（わらぶき）
    var roofD = K.cr([[-330, -170], [-220, -330], [-110, -420], [110, -420], [220, -330], [330, -170], [0, -158]], true, 0.35);
    g += K.paint(roofD, K.lg([[0, K.lt(roof, 0.15)], [0.7, roof], [1, K.dk(roof, 0.25)]]), { rim: K.dk(roof, 0.35), rw: 4, ro: 0.45, dbl: [0, 8, K.dk(roof, 0.3), 0.5] });
    g += '<g' + K.F('dryv') + ' opacity="0.7">' + K.paint(roofD, K.dk(roof, 0.35)) + '</g>';
    g += '<g' + K.F('dry') + ' opacity="0.45">' + K.paint(roofD, K.lt(roof, 0.4)) + '</g>';
    // 屋根の棟
    g += K.paint('M-120 -440 L120 -440 L114 -410 L-114 -410Z', K.dk(roof, 0.35));
    if (o.patch) { g += K.paint(K.blob(140, -280, 40, 30, 0.2, 6), '#9a8a6a', { rim: '#6a5a40', rw: 2, ro: 0.5 }); g += K.paint(K.blob(-170, -230, 30, 22, 0.2, 6), '#8e7e5a', { op: 0.9 }); }
    if (o.snow) g += K.paint(K.cr([[-320, -178], [-220, -334], [-110, -424], [110, -424], [220, -334], [320, -178], [250, -200], [100, -380], [-100, -380], [-250, -200]], true, 0.4), '#f7f9fd', { op: 0.92, rim: '#c4cfe0', rw: 3, ro: 0.4 });
    return '<g transform="translate(' + K.f(x) + ' ' + K.f(y) + ') scale(' + s + ')">' + g + '</g>';
  }
  function fence(x0, x1, y, h) { // たけがき
    var g = '';
    for (var x = x0; x < x1; x += K.rnd(20, 26)) g += K.stroke([[x, y], [x + K.rnd(-2, 2), y - h * 0.5], [x + K.rnd(-3, 3), y - h * K.rnd(0.92, 1.05)]], 14, 12, K.jit('#b9a46a', 10), 0.95);
    g += K.stroke([[x0 - 10, y - h * 0.3], [(x0 + x1) / 2, y - h * 0.32], [x1 + 10, y - h * 0.3]], 9, 9, '#8a7444');
    g += K.stroke([[x0 - 10, y - h * 0.75], [(x0 + x1) / 2, y - h * 0.77], [x1 + 10, y - h * 0.75]], 9, 9, '#8a7444');
    return g;
  }
  function fire(x, y, s) { // たきび（ゆらぐ ほのおを 何枚も かさねる）
    var g = K.glow(0, -80, 260, '#ffb04a', 0.55);
    g += K.line([[-80, -8], [70, -34]], '#7a4a2c', 22) + K.line([[80, -6], [-60, -36]], '#6a3e24', 22) + K.line([[-30, -4], [40, -40]], '#5e3620', 18);
    var fl = '';
    [[-38, 120, 0.7, '#e8683a'], [30, 140, 0.75, '#ef7a3a'], [0, 200, 0.85, '#ff9a40'], [-14, 150, 0.9, '#ffc455'], [10, 110, 0.95, '#ffe07a'], [0, 70, 1, '#fff4c0']].forEach(function (q, i) {
      var cx = q[0], h = q[1], w = h * 0.42, tp = K.rnd(-14, 14);
      fl += '<g class="hs-flick" style="animation-delay:' + (-i * 0.23).toFixed(2) + 's;animation-duration:' + (0.7 + i * 0.09).toFixed(2) + 's">' +
        K.paint(K.cr([[cx, -6], [cx - w * 0.95, -30], [cx - w * 1.05, -h * 0.28], [cx - w * 0.55, -h * 0.56], [cx - w * 0.05 + tp * 0.5, -h * 0.8], [cx + tp, -h], [cx + w * 0.35, -h * 0.66], [cx + w * 0.85, -h * 0.42], [cx + w * 1.0, -h * 0.18], [cx + w * 0.8, -26]], true), q[3], { op: q[2] }) + '</g>';
    });
    g += '<g' + K.F('wcc') + '>' + fl + '</g>';
    for (var i = 0; i < 6; i++) g += '<g class="hs-smoke" style="animation-delay:' + (-i * 0.7).toFixed(1) + 's;animation-duration:3s">' + K.el(K.rnd(-40, 40), -120 - K.rnd(0, 60), 4, 4, '#ffd27a') + '</g>';
    return '<g transform="translate(' + K.f(x) + ' ' + K.f(y) + ') scale(' + s + ')">' + g + '</g>';
  }
  function lantern(x, y, s) { // ちょうちん
    var g = K.line([[0, -70], [0, -40]], '#5a4030', 3);
    g += K.glow(0, 0, 110, '#ffcf70', 0.6);
    g += K.el(0, 0, 34, 42, K.ball('#ffd27a', '#fff4c0', '#e2843e'));
    for (var i = -2; i <= 2; i++) g += K.el(0, i * 14, 34 - Math.abs(i) * 4, 2, '#c86a30', 0.35);
    g += K.paint('M-18 -44 L18 -44 L16 -36 L-16 -36Z', '#3a2a22') + K.paint('M-18 44 L18 44 L16 36 L-16 36Z', '#3a2a22');
    return '<g transform="translate(' + K.f(x) + ' ' + K.f(y) + ') scale(' + s + ')"><g class="hs-sway">' + g + '</g></g>';
  }
  return { person: person, dog: dog, hoe: hoe, koban: koban, usu: usu, kine: kine, zaru: zaru, frog: frog, house: house, fence: fence, fire: fire, lantern: lantern, INK: INK };
})();

// 場面で使う小物・効果（ページ共通）
var S = (function () {
  'use strict';
  var f = K.f, f1 = K.f1;
  function sun(x, y, r, c, glowC) {
    return K.glow(x, y, r * 5, glowC || '#fff0c0', 0.55) + K.glow(x, y, r * 2.2, glowC || '#fff6d8', 0.8) +
      K.el(x, y, r, r, K.rg([[0, '#fffdf2'], [0.7, c || '#ffe8a8'], [1, c || '#ffe8a8', 0.6]]));
  }
  function moon(x, y, r) {
    return K.glow(x, y, r * 5, '#cfd8ff', 0.4) + K.glow(x, y, r * 2, '#eef0ff', 0.6) +
      '<g class="hs-pulse">' + K.el(x, y, r, r, K.ball('#fff8dc', '#ffffff', '#e8d9a8')) + '</g>' +
      K.el(x - r * 0.3, y + r * 0.2, r * 0.18, r * 0.14, '#e6d6a6', 0.5) + K.el(x + r * 0.25, y - r * 0.3, r * 0.12, r * 0.1, '#e6d6a6', 0.45);
  }
  function stars(n, y1) {
    var s = '';
    for (var i = 0; i < n; i++) {
      var x = K.rnd(0, 1600), y = K.rnd(20, y1), r = K.rnd(2, 5);
      s += '<g class="hs-twk" style="animation-delay:' + f1(K.rnd(0, 3)) + 's;animation-duration:' + f1(K.rnd(2, 4)) + 's">' + K.glow(x, y, r * 4, '#fff8e0', 0.7) + K.el(x, y, r * 0.6, r * 0.6, '#fffdf2') + '</g>';
    }
    return s;
  }
  // かすみの帯
  function mist(y, h, c, a) {
    return '<rect x="-20" y="' + f(y - h / 2) + '" width="1640" height="' + f(h) + '" fill="' + K.lg([[0, c, 0], [0.5, c, a], [1, c, 0]]) + '"/>';
  }
  // はたけの うね（奥へ消えていく）
  function field(y0, y1, c1, c2, n, vx) {
    var s = '<path d="M-20 ' + f(y0) + 'L1620 ' + f(y0) + 'L1620 ' + f(y1) + 'L-20 ' + f(y1) + 'Z" fill="' + K.lg([[0, K.lt(c1, 0.15)], [1, c1]]) + '"/>';
    for (var i = 0; i < n; i++) {
      var t = (i + 0.5) / n, y = y0 + (y1 - y0) * t * t, w = 6 + t * 26;
      s += K.stroke([[-20, y + K.rnd(-3, 3)], [500, y + K.rnd(-6, 6) - t * 10], [1100, y + K.rnd(-6, 6) - t * 6], [1620, y + K.rnd(-3, 3)]], w, w * 0.8, K.jit(c2, 8), f1(0.35 + t * 0.4));
      s += K.stroke([[-20, y - w * 0.6], [800, y - w * 0.7 - t * 8], [1620, y - w * 0.6]], w * 0.35, w * 0.3, K.lt(c1, 0.3), 0.35);
      // 芽
      for (var j = 0; j < 6 + t * 10; j++) {
        var x = K.rnd(0, 1600), hh = 6 + t * 20;
        s += K.stroke([[x, y - w * 0.3], [x + K.rnd(-4, 4), y - w * 0.3 - hh]], 2 + t * 4, 1, K.jit('#7fb05e', 12), 0.8);
      }
    }
    return s;
  }
  function hole(x, y, w, glow) {
    var s = K.paint(K.blob(x, y + 6, w * 1.25, w * 0.4, 0.15, 9), '#9a7450', { op: 0.9 }); // 土の山の影
    s += K.paint(K.blob(x, y, w, w * 0.3, 0.08, 9), K.rg([[0, glow ? '#ffd770' : '#3a2618'], [0.6, glow ? '#c98a3a' : '#4e3422'], [1, '#6e4a2e']], 0.5, 0.4, 0.6));
    s += K.paint(K.cr([[x - w * 1.0, y - w * 0.05], [x - w * 0.5, y + w * 0.28], [x + w * 0.5, y + w * 0.3], [x + w * 1.0, y - w * 0.02], [x + w * 1.1, y + w * 0.28], [x, y + w * 0.5], [x - w * 1.1, y + w * 0.3]], true), '#8a6240', { rim: '#5a3e26', rw: 2, ro: 0.4 });
    for (var i = 0; i < 9; i++) s += K.el(x + K.rnd(-w * 1.4, w * 1.4), y + K.rnd(w * 0.2, w * 0.6), K.rnd(5, 12), K.rnd(4, 8), K.jit('#7a5434', 10), 0.85);
    return s;
  }
  function dirtPile(x, y, w) {
    return K.paint(K.cr([[x - w, y], [x - w * 0.5, y - w * 0.45], [x, y - w * 0.6], [x + w * 0.5, y - w * 0.4], [x + w, y]], true), K.lg([[0, '#b08a60'], [1, '#7e5a3a']]), { rim: '#5a3e26', rw: 2, ro: 0.35 }) +
      K.el(x - w * 0.2, y - w * 0.4, w * 0.3, w * 0.1, '#c8a47a', 0.6);
  }
  function stone(x, y, r, c) {
    c = c || '#9a958e';
    return K.paint(K.blob(x, y - r * 0.5, r, r * 0.65, 0.18, 7), K.ball(c), { rim: K.dk(c, 0.3), rw: 2, ro: 0.4 });
  }
  function pot(x, y, s) { // ふるい なべ（へこみ・ひび）
    var g = K.paint(K.cr([[-60, -50], [60, -50], [52, 0], [30, 18], [-30, 18], [-52, 0]], true, 0.8), K.lg([[0, '#6e6a66'], [1, '#3e3a38']], 0, 0, 1, 0), { rim: '#2a2624', rw: 2.5, ro: 0.5 });
    g += K.el(0, -50, 60, 12, '#2e2a28') + K.el(0, -51, 64, 12, 'none', 1, ' stroke="#8a8480" stroke-width="5"');
    g += K.line([[-70, -44], [-82, -40]], '#4a4542', 10) + K.line([[70, -44], [82, -40]], '#4a4542', 10);
    g += K.line([[20, -40], [26, -20], [18, -6]], '#2a2624', 2.5, 0.7) + K.el(-24, -22, 12, 7, '#8f6a4a', 0.6) + K.el(10, -10, 8, 5, '#9a6e4a', 0.5);
    return '<g transform="translate(' + f(x) + ' ' + f(y) + ') scale(' + s + ') rotate(-14)"><g' + K.F('wcc') + '>' + g + '</g></g>';
  }
  function smoke(x, y, n, c, scale) {
    var s = '';
    scale = scale || 1;
    for (var i = 0; i < n; i++) {
      s += '<g class="hs-smoke" style="animation-delay:' + f1(-i * 4 / n) + 's">' + K.el(x + K.rnd(-10, 10) * scale, y, K.rnd(24, 34) * scale, K.rnd(18, 26) * scale, K.soft(c || '#eceae8', 0.6)) + '</g>';
    }
    return s;
  }
  // 手から ふりまく はい（キラキラ）: 最終位置に置いて、手もとから飛ばす
  function ash(hx, hy, pts, o) {
    o = o || {};
    var s = '';
    pts.forEach(function (p, i) {
      var c = K.pick(o.cols || ['#fff6d8', '#f4f0ff', '#ffe6ee', '#e8e4e0']);
      s += '<g class="hs-ash" style="--dx:' + f(hx - p[0]) + 'px;--dy:' + f(hy - p[1]) + 'px;animation-delay:' + f1(-K.rnd(0, 3)) + 's;animation-duration:' + f1(K.rnd(2.6, 3.6)) + 's">' +
        K.glow(p[0], p[1], p[2] * 3, c, 0.6) + K.el(p[0], p[1], p[2], p[2], c) + '</g>';
    });
    return s;
  }
  function arcPts(x0, y0, x1, y1, lift, n, spread) {
    var pts = [];
    for (var i = 0; i < n; i++) {
      var t = K.rnd(0.1, 1), x = x0 + (x1 - x0) * t, y = y0 + (y1 - y0) * t - Math.sin(t * Math.PI) * lift;
      pts.push([x + K.rnd(-spread, spread), y + K.rnd(-spread, spread) * 0.7, K.rnd(2.5, 6)]);
    }
    return pts;
  }
  function butterfly(x, y, s, c) {
    c = c || '#ffe07a';
    var w = K.el(-14, -6, 16, 12, K.ball(c), 0.95) + K.el(-11, 9, 10, 8, K.ball(K.dk(c, 0.05)), 0.9);
    return '<g transform="translate(' + f(x) + ' ' + f(y) + ') scale(' + s + ')"><g class="hs-fly"><g class="hs-flap">' + w + '<g transform="scale(-1 1)">' + w + '</g></g>' +
      K.el(0, 0, 3, 12, '#5a4a3a') + '</g></g>';
  }
  function birds(x, y, n, c) {
    var s = '';
    for (var i = 0; i < n; i++) {
      var bx = x + K.rnd(-80, 80), by = y + K.rnd(-40, 40), r = K.rnd(10, 16);
      s += '<g class="hs-flap2" style="animation-delay:' + f1(K.rnd(0, 1)) + 's">' + K.stroke([[bx - r, by - r * 0.3], [bx - r * 0.45, by - r * 0.45], [bx, by]], 2, 4, c || '#6a6a7a', 0.7) + K.stroke([[bx, by], [bx + r * 0.45, by - r * 0.45], [bx + r, by - r * 0.3]], 4, 2, c || '#6a6a7a', 0.7) + '</g>';
    }
    return '<g class="hs-drift">' + s + '</g>';
  }
  function mat(x, y, w, h) { // おはなみの あかい もうせん
    var d = K.cr([[x - w / 2, y - h / 2], [x + w / 2 - 20, y - h / 2 - 6], [x + w / 2 + 30, y + h / 2], [x - w / 2 - 30, y + h / 2 + 4]], true, 0.2);
    return K.paint(d, K.lg([[0, '#e86a5e'], [1, '#c2443e']]), { rim: '#8e2e2a', rw: 3, ro: 0.4 }) + '<g' + K.F('dry') + ' opacity="0.35">' + K.paint(d, '#ffb0a0') + '</g>';
  }
  function dango(x, y, s) {
    var g = K.line([[-40, 22], [40, -22]], '#c8a070', 4);
    [['#f7a6b8', -24, 13], ['#fdfaf0', 0, 0], ['#9ccf86', 24, -13]].forEach(function (d) { g += K.el(d[1], d[2], 15, 15, K.ball(d[0])); });
    return '<g transform="translate(' + f(x) + ' ' + f(y) + ') scale(' + s + ')">' + g + '</g>';
  }
  function plate(x, y, s) {
    var g = K.el(0, 0, 80, 22, K.lg([[0, '#fbfaf4'], [1, '#d8d6cc']]), 1, ' stroke="#8a9ab8" stroke-width="3" stroke-opacity="0.5"');
    g += dango(-10, -18, 0.8) + dango(16, -8, 0.8);
    return '<g transform="translate(' + f(x) + ' ' + f(y) + ') scale(' + s + ')">' + g + '</g>';
  }
  function cup(x, y, s) {
    var g = K.paint('M-16 -26 L16 -26 L12 0 L-12 0Z', K.lg([[0, '#9fc0a8'], [1, '#5e8a70']]), { rim: '#3e5a48', rw: 2, ro: 0.4 }) + K.el(0, -26, 16, 5, '#c8b070');
    return '<g transform="translate(' + f(x) + ' ' + f(y) + ') scale(' + s + ')">' + g + '</g>';
  }
  function giftBox(x, y, s) {
    var g = K.paint('M-50 -70 L50 -70 L50 0 L-50 0Z', K.lg([[0, '#8a5ab0'], [1, '#5a3a80']]), { rim: '#3a2456', rw: 3, ro: 0.4 });
    g += K.stroke([[0, -70], [0, 0]], 14, 14, '#e8b84a') + K.stroke([[-50, -36], [50, -36]], 12, 12, '#e8b84a');
    g += K.paint(K.cr([[0, -72], [-34, -100], [-30, -74]], true), '#f0c860') + K.paint(K.cr([[0, -72], [34, -100], [30, -74]], true), '#f0c860');
    g += K.el(-22, -56, 14, 6, '#c0a0e0', 0.5);
    return '<g transform="translate(' + f(x) + ' ' + f(y) + ') scale(' + s + ')">' + g + '</g>';
  }
  function parasol(x, y, s) { // あかい かさ（中心＝かさの先）
    var g = K.paint(K.cr([[-150, 70], [-100, 20], [0, -10], [100, 20], [150, 70], [0, 56]], true, 0.6), K.lg([[0, '#f06a5a'], [1, '#b83a36']]), { rim: '#7e2424', rw: 3, ro: 0.4 });
    for (var i = -2; i <= 2; i++) g += K.line([[0, -6], [i * 64, 66 - Math.abs(i) * 4]], '#8e2e2a', 2.5, 0.45);
    g += K.el(-50, 20, 60, 16, '#ffb4a4', 0.35) + K.el(0, -12, 8, 8, '#e8b84a');
    return '<g transform="translate(' + f(x) + ' ' + f(y) + ') scale(' + s + ')">' + g + '</g>';
  }
  function castle(x, y, s) { // 遠くの おしろ
    var g = K.paint('M-130 0 L130 0 L110 -60 L-110 -60Z', '#a8a49e');
    g += K.paint('M-90 -60 L90 -60 L90 -120 L-90 -120Z', '#f4f2ec');
    g += K.paint('M-130 -112 L130 -112 L96 -150 L-96 -150Z', '#6f7f96');
    g += K.paint('M-60 -150 L60 -150 L60 -195 L-60 -195Z', '#f4f2ec');
    g += K.paint('M-90 -188 L90 -188 L54 -230 L-54 -230Z', '#6f7f96');
    g += K.paint('M-30 -228 L30 -228 L30 -258 L-30 -258Z', '#f4f2ec');
    g += K.paint('M-52 -252 L52 -252 L0 -290Z', '#6f7f96');
    for (var i = -2; i <= 2; i++) g += K.el(i * 30, -92, 7, 9, '#5a6070', 0.6);
    return '<g transform="translate(' + f(x) + ' ' + f(y) + ') scale(' + s + ')" opacity="0.75">' + g + '</g>';
  }
  function treasure(x, y, s) { // あふれる おたから
    var g = '';
    g += C.koban(-30, -10, 22, -20) + C.koban(18, -20, 20, 15) + C.koban(-4, -44, 18, 5);
    g += K.el(40, -4, 14, 12, K.ball('#7ec8f0', '#e0f6ff', '#3a86c0')) + K.el(-52, -32, 12, 10, K.ball('#f08aa0', '#ffe0e8', '#c0405a'));
    return '<g transform="translate(' + f(x) + ' ' + f(y) + ') scale(' + s + ')">' + g + '</g>';
  }
  function mud(x, y, r) {
    var s = K.paint(K.blob(x, y, r, r * 0.55, 0.35, 9), K.ball('#7a5a3e', '#9a7a5a', '#5a3e28'), { op: 0.92 });
    for (var i = 0; i < 4; i++) s += K.el(x + K.rnd(-r * 1.6, r * 1.6), y + K.rnd(-r * 0.6, r * 0.3), K.rnd(4, 9), K.rnd(3, 7), '#6a4a30', 0.85);
    return s;
  }
  function wind(x, y, w, c) {
    return '<g class="hs-wind">' + K.stroke([[x, y], [x + w * 0.3, y - 18], [x + w * 0.65, y - 6], [x + w * 0.85, y - 30], [x + w * 0.75, y - 46]], 3, 9, c || '#ffffff', 0.55) + '</g>';
  }
  var CSS = '.hs-smoke{animation:hs-smoke 4s ease-out infinite;transform-box:fill-box;transform-origin:50% 50%}' +
    '@keyframes hs-smoke{0%{transform:translate(0,0) scale(.6);opacity:0}20%{opacity:.8}100%{transform:translate(40px,-220px) scale(2);opacity:0}}' +
    '.hs-ash{animation:hs-ash 3s ease-out infinite}' +
    '@keyframes hs-ash{0%{transform:translate(var(--dx),var(--dy));opacity:0}15%{opacity:1}80%{opacity:.9}100%{transform:translate(0,0);opacity:0}}' +
    '.hs-fly{animation:hs-fly 7s ease-in-out infinite alternate}' +
    '@keyframes hs-fly{0%{transform:translate(0,0)}33%{transform:translate(60px,-40px)}66%{transform:translate(120px,10px)}100%{transform:translate(170px,-30px)}}' +
    '.hs-flap{animation:hs-flap .35s ease-in-out infinite alternate;transform-box:fill-box;transform-origin:50% 50%}' +
    '@keyframes hs-flap{to{transform:scaleX(.35)}}' +
    '.hs-flap2{animation:hs-flap2 .8s ease-in-out infinite alternate;transform-box:fill-box;transform-origin:50% 80%}' +
    '@keyframes hs-flap2{to{transform:scaleY(.4)}}' +
    '.hs-wind{animation:hs-wind 3.5s ease-in-out infinite}' +
    '@keyframes hs-wind{0%{transform:translateX(-80px);opacity:0}40%{opacity:1}100%{transform:translateX(160px);opacity:0}}' +
    '.hs-bloom{animation:hs-bloom 1.4s cubic-bezier(.3,1.6,.5,1) both;transform-box:fill-box;transform-origin:50% 50%}' +
    '@keyframes hs-bloom{from{transform:scale(0);opacity:0}to{transform:scale(1);opacity:1}}' +
    '.hs-pop{animation:hs-pop 1.6s cubic-bezier(.2,.9,.3,1) both}' +
    '@keyframes hs-pop{from{transform:translate(var(--dx),var(--dy)) scale(.3);opacity:0}25%{opacity:1}to{transform:none;opacity:1}}' +
    '.hs-hop{animation:hs-hop 2.2s ease-in-out infinite;transform-box:fill-box;transform-origin:50% 100%}' +
    '@keyframes hs-hop{0%,55%,100%{transform:translate(0,0) scale(1,1)}62%{transform:translate(0,4px) scale(1.1,.88)}75%{transform:translate(30px,-90px) scale(.95,1.08)}88%{transform:translate(0,0) scale(1.08,.92)}}' +
    '.hs-snow{animation:hs-snow 9s linear infinite}' +
    '@keyframes hs-snow{0%{transform:translate(0,-60px);opacity:0}10%{opacity:1}100%{transform:translate(70px,640px);opacity:0}}' +
    '.hs-jump{animation:hs-jump 1.3s ease-in-out infinite;transform-box:fill-box;transform-origin:50% 100%}' +
    '@keyframes hs-jump{0%,100%{transform:translateY(0)}45%{transform:translateY(-26px)}}' +
    '.hs-shake{animation:hs-shake .9s ease-in-out infinite alternate;transform-box:fill-box;transform-origin:50% 100%}' +
    '@keyframes hs-shake{from{transform:rotate(-2deg)}to{transform:rotate(2deg)}}' +
    '.hs-in{animation:hs-in 1.6s ease-out both}' +
    '@keyframes hs-in{from{opacity:0}to{opacity:1}}';
  return { sun: sun, moon: moon, stars: stars, mist: mist, field: field, hole: hole, dirtPile: dirtPile, stone: stone, pot: pot, smoke: smoke, ash: ash, arcPts: arcPts, butterfly: butterfly, birds: birds, mat: mat, dango: dango, plate: plate, cup: cup, giftBox: giftBox, parasol: parasol, castle: castle, treasure: treasure, mud: mud, wind: wind, CSS: CSS };
})();

// 各ページの絵（13ページ）。CSS = K の共通 CSS + S.CSS
var CSS_ALL = S.CSS;
var G = ['#6aa85a', '#8cc46e', '#4e8a4a', '#a6d080', '#5d9a56'];
var FL = ['#fff4c8', '#ffd24d', '#f7b6c8', '#c8b4f0', '#ffffff'];

function grassFront(y, h, cols, extra) {
  return K.layer('wc', K.grass(-20, 1620, y, h, cols || G, 120) + (extra || ''));
}

// ---------- p1 / 表紙 ----------
function coverScene(prefix, label, cv) {
  K.begin(prefix); K.seed(101);
  var g = '';
  g += K.sky([[0, '#a9cbe8'], [0.45, '#d9e6ef'], [0.62, '#f8e4dc'], [1, '#fbe8d2']], [[1250, 180, 420, 200, '#fff3dc', 0.6], [300, 300, 400, 160, '#e9f0fa', 0.5]]);
  g += K.glow(1250, 260, 520, '#fff1d0', 0.55);
  g += K.cloud(1180, 330, 240, { op: 0.75, bot: '#e8d0d8' }) + K.cloud(380, 380, 200, { op: 0.6, bot: '#d8dcec' });
  // 遠景
  var far = K.mountain(420, 700, 760, 230, '#aab6d6') + K.mountain(1220, 700, 900, 180, '#b9c1dc');
  far += K.hill(700, 22, '#bcd2bc', { strokes: 3 });
  far += K.farTrees(60, 1540, 712, '#e8b6c6', 20, 32);
  g += K.layer('wc', far);
  g += S.mist(690, 90, '#fbeef0', 0.42);
  // 中景
  var mid = K.hill(790, 30, '#a8cd8a', { strokes: 8 }) + K.hill(900, 26, '#8fc070', { strokes: 8, tilt: -20 });
  mid += K.flowers(80, 1520, 850, 1000, FL, 28, 7);
  g += K.layer('wc', mid);
  // 主役の木（左の大きな桜）と右の小さな桜
  g += '<g' + K.F('wcc') + '>' + K.blossomTree(1260, 900, 420, { lean: -6, k: cv ? 0 : 1 }) + '</g>';
  g += '<g' + K.F('wcc') + '>' + K.blossomTree(540, 960, 570, { lean: 6, cw: 0.17, k: 2 }) + '</g>';
  // おじいさん（はいを まく）としろ
  var oji = C.person(780, 1060, 1.12, {
    type: 'oji', expr: 'happy', tap: true, arms: { r: [150, 175], l: [30, -50] },
    hold: function (h) { return C.zaru(h.l[0] + 4, h.l[1] + 6, 46, true); }
  });
  g += oji.svg;
  var hp = oji.map(oji.hands.r);
  g += S.ash(hp[0], hp[1], S.arcPts(hp[0], hp[1], 500, 520, 200, 24, 60));
  g += K.sparkles(cv ? 5 : 9, 400, 820, 380, 640, 16);
  g += C.dog(1010, 1090, 0.92, { pose: 'bark', flip: true, tap: true });
  // 前景
  g += grassFront(1200, 70, G, K.flowers(0, 1600, 1120, 1190, FL, 22, 10));
  g += K.petals(cv ? 12 : 18, 100, 1600, 120, 900);
  return K.svg(g, label, CSS_ALL);
}

var PAGES_DEF = [
  // 1 表紙
  { text: 'はなさかじいさん', svg: function () { return coverScene('hs-p1-', 'はなさかじいさん'); } },

  // 2 むかし むかし（あさ）
  {
    text: 'むかし むかし、あるところに\nやさしい おじいさんと おばあさんが\nしろい いぬの しろと くらしていました。',
    svg: function () {
      K.begin('hs-p2-'); K.seed(202);
      var g = K.sky([[0, '#b8c4e6'], [0.35, '#e6d6e4'], [0.55, '#fcdcc4'], [1, '#fff0d6']], [[300, 520, 500, 220, '#fff0c8', 0.8]]);
      g += S.sun(300, 560, 52, '#ffe6a0');
      g += '<g opacity="0.6">' + K.rays(300, 560, 1100, 40, 130, 7, '#fff3cf', 0.5) + '</g>';
      g += '<g class="hs-drift">' + K.cloud(1050, 260, 300, { bot: '#f0c8c8', op: 0.8 }) + '</g>' + K.cloud(560, 200, 200, { bot: '#e8c8d8', op: 0.6 });
      g += K.layer('wc', K.mountain(1150, 640, 900, 240, '#b4acd0') + K.mountain(300, 650, 600, 150, '#c4b8d4') + K.hill(650, 18, '#c6c8c0', { strokes: 2 }) + K.farTrees(700, 1560, 660, '#a8b0a8', 18, 22));
      g += S.mist(640, 110, '#fff4ea', 0.48);
      g += K.layer('wc', K.hill(730, 26, '#b4cc90', { strokes: 6 }) + K.hill(820, 16, '#9cc47a', { strokes: 8 }) +
        '<path d="M760 1210 C700 1050 560 960 470 880 L560 880 C680 960 900 1060 1000 1210Z" fill="#e8d4a8" opacity="0.85"/>');
      g += C.house(430, 880, 0.82);
      g += S.smoke(480, 520, 5, '#f4efec', 0.9);
      g += '<g' + K.F('wcc') + '>' + K.greenTree(1480, 900, 560, '#7aa860') + '</g>';
      g += C.person(860, 1050, 1.0, { type: 'oji', expr: 'smile', look: 4, tap: true, arms: { r: [120, 160] } }).svg;
      g += C.person(1080, 1060, 0.96, { type: 'oba', expr: 'happy', arms: { l: [10, -60], r: [10, -60] } }).svg;
      g += C.dog(1290, 1090, 0.88, { pose: 'sit', expr: 'happy', flip: true, tap: true });
      g += S.birds(900, 330, 3);
      g += grassFront(1205, 60, G, K.flowers(0, 1600, 1130, 1190, FL, 26, 9));
      g += '<g opacity="0.5">' + K.sparkles(6, 100, 700, 400, 800, 10, '#fff4d0') + '</g>';
      return K.svg(g, 'あさの いえの まえの おじいさん おばあさん しろ', CSS_ALL);
    }
  },

  // 3 ここほれ わんわん（ひる）
  {
    text: 'ある ひ、はたけで しろが なきました。\n「ここほれ わんわん、\nここほれ わんわん！」',
    svg: function () {
      K.begin('hs-p3-'); K.seed(303);
      var g = K.sky([[0, '#7fb6e6'], [0.5, '#c4e0f2'], [1, '#eef6f2']], [[1300, 200, 300, 160, '#ffffff', 0.5]]);
      g += K.glow(1380, 140, 300, '#fffbe6', 0.7);
      g += '<g class="hs-drift">' + K.cloud(420, 250, 340, {}) + '</g>' + K.cloud(1120, 330, 240, { op: 0.8 });
      g += K.layer('wc', K.mountain(500, 640, 800, 220, '#9eb6d2') + K.mountain(1300, 650, 700, 170, '#aec0d8') + K.hill(650, 16, '#a8c6a8', { strokes: 3 }) + K.farTrees(0, 1600, 660, '#88ac88', 24, 22));
      g += S.mist(650, 60, '#f4f8f4', 0.36);
      g += K.layer('wc', K.hill(700, 14, '#a6cc84', { strokes: 4 }) + S.field(720, 1220, '#c9a678', '#9c7650', 9));
      g += '<g' + K.F('wcc') + '>' + K.greenTree(1360, 880, 640, '#6a9e50') + '</g>';
      // しろが ほるところ
      g += K.glow(1060, 1040, 120, '#fff4b0', 0.55);
      g += '<g class="hs-twk">' + K.sparkle(1080, 1030, 18, '#fff6c0', 0) + '</g>';
      g += C.dog(980, 1060, 0.95, { pose: 'bark', tap: true });
      for (var i = 0; i < 6; i++) g += '<g class="hs-ash" style="--dx:' + K.f(-K.rnd(30, 80)) + 'px;--dy:' + K.f(K.rnd(40, 80)) + 'px;animation-delay:' + K.f1(-K.rnd(0, 2)) + 's;animation-duration:1.4s">' + K.el(1140 + K.rnd(0, 60), 980 - K.rnd(0, 60), K.rnd(5, 9), K.rnd(4, 7), '#8a6240', 0.9) + '</g>';
      var oji = C.person(470, 1080, 1.05, {
        type: 'oji', expr: 'surprised', look: 6, arms: { r: [40, -10], l: [40, -30] },
        hold: function (h) { return C.hoe(h.l[0] - 40, h.l[1] + 70, h.r[0] + 70, h.r[1] - 150); }
      });
      g += oji.svg;
      g += S.butterfly(700, 640, 1.1, '#ffe27a') + S.butterfly(1200, 560, 0.8, '#ffffff');
      g += grassFront(1210, 55, G, K.flowers(0, 1600, 1140, 1195, FL, 22, 9));
      return K.svg(g, 'はたけで なく しろと おじいさん', CSS_ALL);
    }
  },

  // 4 おおばん こばん
  {
    text: 'おじいさんが ほってみると…\nざっくざっく！\nおおばん こばんが でてきました。',
    svg: function () {
      K.begin('hs-p4-'); K.seed(404);
      var g = K.sky([[0, '#8ec0e6'], [0.5, '#e8e8d8'], [1, '#fbefc8']], [[820, 700, 600, 300, '#fff0b0', 0.7]]);
      g += '<g class="hs-drift">' + K.cloud(320, 230, 280, { bot: '#e8dcc4' }) + '</g>' + K.cloud(1300, 200, 220, { op: 0.8, bot: '#e8dcc4' });
      g += K.layer('wc', K.mountain(1200, 650, 900, 200, '#a8b6cc') + K.hill(660, 16, '#b8c8a0', { strokes: 3 }) + K.farTrees(0, 1600, 670, '#94b088', 22, 22));
      g += K.layer('wc', K.hill(720, 14, '#b2cc84', { strokes: 4 }) + S.field(730, 1220, '#cfae80', '#a07a52', 9));
      g += '<g' + K.F('wcc') + '>' + K.greenTree(1480, 860, 600, '#6a9e50') + '</g>';
      // 光の柱
      g += K.glow(820, 960, 420, '#ffe590', 0.75);
      g += '<g style="mix-blend-mode:screen">' + K.rays(820, 1000, 900, -40, 40, 9, '#fff2b0', 0.75) + '</g>';
      g += '<g' + K.F('wcc') + '>' + S.dirtPile(1010, 1060, 90) + S.hole(820, 1020, 130, true) + '</g>';
      // こばんが とびだす
      var coins = '';
      for (var i = 0; i < 16; i++) {
        var a = K.rnd(-1.2, 1.2), d = K.rnd(120, 420), x = 820 + Math.sin(a) * d, y = 990 - Math.cos(a) * d * 0.9;
        coins += '<g class="hs-pop" style="--dx:' + K.f(820 - x) + 'px;--dy:' + K.f(1000 - y) + 'px;animation-delay:' + K.f1(0.2 + i * 0.08) + 's"><g class="hs-bob" style="animation-delay:' + K.f1(K.rnd(0, 2)) + 's">' + C.koban(x, y, K.rnd(20, 30), K.rnd(-40, 40)) + '</g></g>';
      }
      // 地面の こばんの山
      var pile = '';
      for (var j = 0; j < 12; j++) pile += C.koban(820 + K.rnd(-120, 120), 1040 + K.rnd(-10, 30), 22, 70 + K.rnd(-15, 15));
      g += '<g' + K.F('wcc') + '>' + pile + '</g>';
      g += '<g class="tap"><g' + K.F('wcc') + '>' + coins + '</g></g>';
      g += K.sparkles(14, 560, 1080, 560, 980, 18);
      g += C.person(470, 1080, 1.05, {
        type: 'oji', expr: 'joy', look: 6, tap: true, arms: { r: [140, 160], l: [140, 160] }
      }).svg;
      g += '<g' + K.F('wcc') + '>' + C.hoe(600, 1150, 300, 1120) + '</g>';
      g += '<g class="hs-jump">' + C.dog(1220, 1090, 0.9, { pose: 'jump', flip: true, open: true, tap: true }) + '</g>';
      g += grassFront(1212, 50, G, K.flowers(0, 1600, 1150, 1195, FL, 16, 9));
      return K.svg(g, 'あなから おおばん こばんが でてくる', CSS_ALL);
    }
  },

  // 5 となりの いじわるじいさん
  {
    text: 'それを みていた となりの いじわるじいさん。\n「わしにも しろを かしておくれ」\nむりやり しろを つれていきました。',
    svg: function () {
      K.begin('hs-p5-'); K.seed(505);
      var g = K.sky([[0, '#a8b8cc'], [0.5, '#dcdcd4'], [1, '#efe6d4']], [[400, 300, 500, 200, '#f6f0e4', 0.6]]);
      g += '<g class="hs-drift">' + K.cloud(1000, 220, 420, { bot: '#b8bccc' }) + '</g>' + K.cloud(300, 300, 260, { bot: '#c0c4d0', op: 0.8 });
      g += K.layer('wc', K.mountain(600, 640, 1000, 190, '#a8acc0') + K.hill(650, 14, '#b4bca4', { strokes: 2 }) + K.farTrees(0, 1600, 660, '#8e9c88', 22, 22));
      g += K.layer('wc', K.hill(720, 12, '#b0c08a', { strokes: 6 }) + '<path d="M-20 860 C400 840 900 900 1620 880 L1620 1220 L-20 1220Z" fill="' + K.lg([[0, '#c4c090'], [1, '#a8a874']]) + '"/>');
      g += C.house(1230, 860, 0.75, { patch: true, roof: '#b49a64', wall: '#e2d6bc' });
      g += '<g' + K.F('wcc') + '>' + C.fence(-20, 560, 900, 150) + '</g>';
      g += C.person(300, 905, 0.72, { type: 'oji', expr: 'sorry', look: 8, arms: { r: [40, -20], l: [40, -20] } }).svg;
      // なわ
      var iji = C.person(960, 1080, 1.05, { type: 'iji', expr: 'grumpy', look: -6, arms: { l: [70, 80], r: [16, 8] } });
      var hd = iji.map(iji.hands.l);
      g += C.dog(560, 1100, 0.85, { pose: 'sit', expr: 'sad', wag: false, tap: true, headTilt: -10 });
      g += K.line([[642, 960], [740, 1000], [hd[0], hd[1]]], '#a88a5a', 5);
      g += '<g class="tap">' + iji.svg + '</g>';
      g += grassFront(1210, 55, ['#7a9a5a', '#94b070', '#60804a']);
      return K.svg(g, 'いじわるじいさんが しろを つれていく', CSS_ALL);
    }
  },

  // 6 なにも でない
  {
    text: '「さあ ほれ！」 ほっても ほっても\nでてくるのは いしころと ふるい なべ。\nかえるが ぴょんと とびだしました。',
    svg: function () {
      K.begin('hs-p6-'); K.seed(606);
      var g = K.sky([[0, '#9fb0c4'], [0.55, '#d8d8d0'], [1, '#e8e2cc']]);
      g += K.cloud(500, 230, 460, { bot: '#a8aec0' }) + '<g class="hs-drift">' + K.cloud(1250, 300, 300, { bot: '#b0b4c4' }) + '</g>';
      g += K.layer('wc', K.mountain(1100, 650, 1000, 200, '#a4a8bc') + K.hill(660, 14, '#b0b8a0', { strokes: 2 }) + K.farTrees(0, 1600, 670, '#8a9886', 20, 22));
      g += K.layer('wc', K.hill(720, 12, '#aebc88', { strokes: 4 }) + S.field(730, 1220, '#bc9e74', '#8e7050', 9));
      g += C.house(1460, 740, 0.32);
      g += '<g' + K.F('wcc') + '>' + S.dirtPile(560, 1080, 110) + S.hole(800, 1040, 120, false) + S.stone(640, 1110, 26) + S.stone(950, 1120, 20, '#a8a29a') + S.stone(700, 1140, 16) + S.stone(1000, 1080, 14) + '</g>';
      g += S.pot(900, 1080, 0.9);
      g += '<g class="tap"><g class="hs-hop">' + C.frog(790, 1010, 1.0) + '</g></g>';
      g += C.person(420, 1080, 1.05, {
        type: 'iji', expr: 'surprised', kneel: true, arms: { r: [120, 150], l: [120, 150] }
      }).svg;
      g += '<g' + K.F('wcc') + '>' + C.hoe(250, 1140, 520, 1150) + '</g>';
      g += '<g class="hs-bob">' + C.dog(1230, 1080, 0.82, { pose: 'run', tap: true }) + '</g>';
      g += grassFront(1212, 50, ['#7a9a5a', '#94b070', '#60804a']);
      return K.svg(g, 'いしころと なべと かえる', CSS_ALL);
    }
  },

  // 7 ゆうやけ だきしめる
  {
    text: 'しろは いちもくさんに かえってきました。\nおじいさんは「よしよし、こわかったね」と\nしろを ぎゅっと だきしめました。',
    svg: function () {
      K.begin('hs-p7-'); K.seed(707);
      var g = K.sky([[0, '#8a86b8'], [0.35, '#e8a0a0'], [0.6, '#fbc28a'], [1, '#ffe2a8']], [[1200, 560, 500, 250, '#ffd890', 0.8]]);
      g += S.sun(1220, 620, 80, '#ffcf70', '#ffd59a');
      g += K.cloud(400, 230, 380, { top: '#f8c8b8', bot: '#a88aa8', op: 0.85 }) + '<g class="hs-drift">' + K.cloud(1000, 330, 260, { top: '#ffd8b8', bot: '#c89aa8', op: 0.8 }) + '</g>';
      g += K.layer('wc', K.mountain(1250, 680, 900, 190, '#a684a8') + K.mountain(400, 690, 700, 140, '#b890a8') + K.hill(690, 14, '#b89880', { strokes: 2 }));
      g += S.mist(690, 80, '#ffd8b0', 0.36);
      g += K.layer('wc', '<path d="M-20 780 C400 760 900 800 1620 770 L1620 1220 L-20 1220Z" fill="' + K.lg([[0, '#c8a070'], [0.4, '#a88a5a'], [1, '#7c6a4a']]) + '"/>' + K.hill(800, 10, '#b09868', { strokes: 8 }));
      g += C.house(250, 830, 0.7, { night: true, roof: '#b08858', wall: '#e0c8a8' });
      // ながい かげ と あたたかい光
      g += K.glow(820, 960, 380, '#ffd88a', 0.5);
      g += '<path d="M700 1080 L200 1160 L240 1200 L760 1110Z" fill="#5a3a4a" opacity="0.18"/>';
      g += C.person(1080, 1050, 0.95, { type: 'oba', expr: 'happy', look: -6, arms: { l: [10, -60], r: [10, -60] } }).svg;
      g += C.person(780, 1090, 1.08, { type: 'oji', kneel: true, expr: 'happy', headTilt: 8, arms: { r: [60, 30], l: [20, -50] } }).svg;
      g += C.dog(860, 1110, 0.9, { pose: 'sit', expr: 'happy', flip: true, tap: true, headTilt: 6 });
      g += '<g class="hs-pulse">' + K.glow(830, 890, 60, '#ffe0e8', 0.7) + '</g>';
      g += K.sparkles(8, 600, 1100, 760, 960, 12, '#fff0d0');
      g += grassFront(1210, 55, ['#9a8a50', '#b8a060', '#7a7040']);
      return K.svg(g, 'ゆうやけの なか しろを だきしめる おじいさん', CSS_ALL);
    }
  },

  // 8 よる もちつき → おたから
  {
    text: 'にわの おおきな きで うすを つくり\nぺったん ぺったん おもちを つくと…\nうすから おたからが あふれだしました！',
    svg: function () {
      K.begin('hs-p8-'); K.seed(808);
      var g = K.sky([[0, '#1e2650'], [0.5, '#3a4478'], [1, '#6a6a90']]);
      g += S.stars(40, 560) + S.moon(1280, 220, 70);
      g += K.layer('wc', K.mountain(500, 700, 1000, 200, '#3e4670') + K.hill(720, 18, '#3e5058', { strokes: 2 }) + K.farTrees(0, 1600, 730, '#34444a', 20, 24));
      g += K.layer('wc', '<path d="M-20 820 L1620 800 L1620 1220 L-20 1220Z" fill="' + K.lg([[0, '#4a5a5a'], [1, '#30383c']]) + '"/>' + K.hill(840, 8, '#46585a', { strokes: 6 }));
      g += C.house(260, 860, 0.8, { night: true, roof: '#6e6050', wall: '#8a8070' });
      // 切りかぶ
      g += '<g' + K.F('wcc') + '>' + K.paint('M1380 1000 L1520 1000 L1530 900 L1370 900Z', K.lg([[0, '#8a6a4a'], [1, '#4e3a2a']], 0, 0, 1, 0)) + K.el(1450, 900, 80, 20, K.rg([[0, '#e8c898'], [0.5, '#c09a6a'], [1, '#8a6a4a']])) + '</g>';
      g += C.lantern(560, 600, 1.1) + C.lantern(1100, 590, 0.9);
      // あたたかい光
      g += K.glow(800, 900, 520, '#ffcf70', 0.45);
      g += C.usu(800, 1080, 1.0, { inside: '#fbf4e4' });
      g += K.glow(800, 900, 220, '#fff0a0', 0.7, 'hs-pulse');
      g += '<g style="mix-blend-mode:screen">' + K.rays(800, 930, 600, -35, 35, 7, '#fff2b0', 0.6) + '</g>';
      var tr = '';
      for (var i = 0; i < 12; i++) {
        var x = 800 + K.rnd(-200, 200), y = 900 - K.rnd(40, 300);
        tr += '<g class="hs-pop" style="--dx:' + K.f(800 - x) + 'px;--dy:' + K.f(930 - y) + 'px;animation-delay:' + K.f1(0.3 + i * 0.1) + 's"><g class="hs-bob" style="animation-delay:' + K.f1(K.rnd(0, 2)) + 's">' +
          (i % 3 === 0 ? S.treasure(x, y, 0.7) : C.koban(x, y, K.rnd(18, 26), K.rnd(-40, 40))) + '</g></g>';
      }
      g += '<g class="tap"><g' + K.F('wcc') + '>' + tr + S.treasure(800, 935, 1) + '</g></g>';
      g += K.sparkles(16, 560, 1060, 560, 960, 16);
      var oji = C.person(560, 1080, 1.0, {
        type: 'oji', expr: 'joy', look: 6, arms: { r: [150, 120], l: [160, 100] },
        hold: function (h) { return C.kine(h.l[0], h.l[1] + 40, h.r[0] + 70, h.r[1] - 60); }
      });
      g += oji.svg;
      g += C.person(1060, 1080, 0.95, { type: 'oba', kneel: true, expr: 'joy', look: -6, arms: { r: [120, 150], l: [120, 150] } }).svg;
      g += C.dog(1300, 1110, 0.82, { pose: 'sit', expr: 'happy', flip: true, tap: true });
      g += '<rect width="1600" height="1200" fill="' + K.rg([[0.4, '#1a1e40', 0], [1, '#1a1e40', 0.35]], 0.5, 0.75, 0.75) + '"/>';
      g += grassFront(1212, 45, ['#3e5a4a', '#4e6a50', '#304a3e']);
      return K.svg(g, 'よるの もちつき うすから おたから', CSS_ALL);
    }
  },

  // 9 いじわるじいさんが うすを もやす
  {
    text: 'いじわるじいさんが うすを かりて ついても\nでてくるのは どろんこ ばかり。\nおこって うすを もやして しまいました。',
    svg: function () {
      K.begin('hs-p9-'); K.seed(909);
      var g = K.sky([[0, '#3e4a7a'], [0.45, '#8a88b0'], [0.75, '#d8b0b0'], [1, '#f0c8a8']]);
      g += S.stars(14, 300);
      g += K.cloud(1200, 260, 380, { top: '#c8b8d0', bot: '#6a6a90', op: 0.8 });
      g += K.layer('wc', K.mountain(400, 680, 900, 190, '#6e6a94') + K.hill(700, 16, '#7a7890', { strokes: 2 }) + K.farTrees(500, 1600, 710, '#5e6480', 16, 22));
      g += K.layer('wc', '<path d="M-20 800 C500 780 1000 820 1620 790 L1620 1220 L-20 1220Z" fill="' + K.lg([[0, '#8a7e78'], [1, '#5a5058']]) + '"/>' + K.hill(820, 8, '#827a70', { strokes: 6 }));
      g += C.house(1340, 830, 0.7, { patch: true, roof: '#8a7860', wall: '#b8a898', night: true });
      // どろんこ
      g += '<g' + K.F('wcc') + '>' + S.mud(250, 1110, 50) + S.mud(380, 1160, 34) + S.mud(170, 1170, 26) + '</g>';
      // たきび と うす
      g += K.glow(820, 1000, 420, '#ffa84a', 0.45);
      g += S.smoke(820, 820, 6, '#c8c4cc', 1.2);
      var tilted = C.usu(860, 1075, 0.95, { inside: '#5a4030' }).replace('scale(0.95)', 'scale(0.95) rotate(-16)');
      g += tilted;
      g += C.fire(800, 1105, 1.05);
      // かがやく はい（つぎの ページの まほうの けはい）
      g += S.ash(820, 900, S.arcPts(820, 900, 760, 420, 40, 16, 120), { cols: ['#f4eef8', '#fff4d8', '#e8e4f0'] });
      g += C.person(480, 1080, 1.0, { type: 'iji', expr: 'grumpy', look: 6, arms: { l: [30, -70], r: [30, -70] } }).svg;
      g += '<g' + K.F('wcc') + '>' + S.mud(520, 960, 10) + S.mud(440, 1000, 8) + '</g>';
      g += C.person(1160, 1070, 0.82, { type: 'oji', expr: 'sorry', look: -6, tap: true, arms: { l: [30, -60], r: [30, -60] }, hold: function (h) { return C.zaru((h.l[0] + h.r[0]) / 2, h.l[1] + 4, 52, false); } }).svg;
      g += '<rect width="1600" height="1200" fill="' + K.rg([[0.4, '#2a2440', 0], [1, '#2a2440', 0.3]], 0.5, 0.75, 0.75) + '"/>';
      g += grassFront(1212, 45, ['#5a5a4a', '#6a6a50', '#4a4a3e']);
      return K.svg(g, 'たきびで もえる うす', CSS_ALL);
    }
  },

  // 10 ふゆ はいが かれきに
  {
    text: 'おじいさんは のこった はいを\nざるに いれて もちかえりました。\nかぜで はいが かれきに かかると…\nぽっ！ さくらの はなが ひらきました。',
    svg: function () {
      K.begin('hs-p10-'); K.seed(1010);
      var g = K.sky([[0, '#a8b8d4'], [0.5, '#d8e0ea'], [1, '#f2f0ee']], [[1100, 300, 500, 250, '#fff6ee', 0.6]]);
      g += K.glow(1100, 280, 400, '#fff4ea', 0.5);
      g += K.layer('wc', K.mountain(400, 680, 900, 240, '#b4bcd4', { snow: true }) + K.mountain(1300, 690, 700, 180, '#c0c6da', { snow: true }) + K.hill(690, 14, '#dfe4ee', { strokes: 2, rim: '#a8b4c8' }) + K.farTrees(0, 1600, 700, '#a4aab8', 20, 20));
      g += S.mist(700, 80, '#ffffff', 0.42);
      g += K.layer('wc', K.hill(800, 16, '#eef2f8', { rim: '#a6b4ca', strokes: 0 }) + K.hill(930, 12, '#f6f8fc', { rim: '#b0bcd0', strokes: 0 }) + K.wash(800, 1050, 600, 120, '#c8d4e8', 0.5));
      g += C.house(220, 860, 0.62, { snow: true });
      // かれき
      var bt = K.bareTree(1110, 960, 720, { snow: true, lean: -4 });
      g += '<g' + K.F('wcc') + '>' + bt.svg + '</g>';
      g += '<g' + K.F('wcc') + '>' + K.bareTree(1500, 900, 420, { snow: true }).svg + '</g>';
      // はなが ひらく（枝先から順に）
      var bl = '';
      bt.tips.forEach(function (p, i) {
        if (i % 2) return;
        bl += '<g class="hs-bloom" style="animation-delay:' + K.f1(0.8 + i * 0.12) + 's">' + K.cluster(p[0], p[1], 34, 26, { k: 3 }) + '</g>';
      });
      g += '<g class="tap"><g' + K.F('wcc') + '>' + bl + '</g></g>';
      var oji = C.person(500, 1080, 1.05, {
        type: 'oji', expr: 'surprised', look: 8, arms: { l: [40, -30], r: [70, 40] },
        hold: function (h) { return C.zaru(h.l[0] + 40, h.l[1] - 2, 56, true); }
      });
      g += oji.svg;
      var hp = oji.map(oji.hands.r);
      g += S.ash(hp[0] + 20, hp[1] - 30, S.arcPts(hp[0], hp[1] - 20, 1100, 420, 120, 30, 80), { cols: ['#e8e4e0', '#f4f0ec', '#ffe8ee', '#d8d4d0'] });
      g += S.wind(560, 760, 300) + '<g style="animation-delay:-1.6s" class="hs-wind">' + K.stroke([[700, 620], [800, 590], [880, 610], [960, 570]], 3, 7, '#ffffff', 0.5) + '</g>';
      g += C.dog(800, 1100, 0.82, { pose: 'stand', headTilt: -14, tap: true });
      // ゆき
      var sn = '';
      for (var i = 0; i < 40; i++) sn += '<g class="hs-snow" style="animation-delay:' + K.f1(-K.rnd(0, 9)) + 's;animation-duration:' + K.f1(K.rnd(7, 12)) + 's">' + K.el(K.rnd(0, 1600), K.rnd(-40, 700), K.rnd(3, 7), K.rnd(3, 7), '#ffffff', 0.85) + '</g>';
      g += sn;
      g += K.layer('wc', K.grass(-20, 1620, 1205, 40, ['#8a9a80', '#a0ae94', '#6e7e68'], 90) + K.wash(800, 1180, 900, 50, '#ffffff', 0.8));
      return K.svg(g, 'ふゆの かれきに はなが ひらく', CSS_ALL);
    }
  },

  // 11 かれきに はなを さかせましょう
  {
    text: 'おじいさんは きに のぼって いいました。\n「かれきに はなを さかせましょう！」\nぱあっ！ いちめん まんかいの さくら。',
    svg: function () {
      K.begin('hs-p11-'); K.seed(1111);
      var g = K.sky([[0, '#86bce8'], [0.5, '#d4e6f4'], [1, '#fbeef0']], [[300, 150, 400, 200, '#fffbe8', 0.7]]);
      g += K.glow(250, 120, 520, '#fff8dc', 0.7);
      g += '<g style="mix-blend-mode:screen;opacity:.7">' + K.rays(150, 0, 1500, 100, 160, 7, '#fffbe6', 0.6) + '</g>';
      g += K.layer('wc', K.mountain(1250, 680, 900, 220, '#aab8d8') + K.hill(690, 14, '#c0d4bc', { strokes: 2 }) + K.farTrees(0, 1600, 700, '#f0b8c8', 34, 26));
      g += S.mist(690, 80, '#fff2f4', 0.42);
      g += K.layer('wc', K.hill(800, 18, '#acd28c', { strokes: 6 }) + K.hill(930, 12, '#98c47a', { strokes: 8 }) + K.flowers(0, 1600, 880, 1100, FL, 26, 8));
      g += '<g' + K.F('wcc') + '>' + K.blossomTree(170, 900, 580, { lean: 6, k: 1 }) + K.blossomTree(1470, 880, 540, { lean: -6, k: 1 }) + '</g>';
      // 大きな木と おじいさん
      var big = K.trunk(820, 1000, 900, 80, '#6e5450', { depth: 3, lean: 2 });
      var cl = '', tips = big.tips;
      g += '<g' + K.F('wcc') + '>' + big.svg + '</g>';
      tips.forEach(function (p, i) { cl += '<g class="hs-bloom" style="animation-delay:' + K.f1(0.2 + (i % 9) * 0.12) + 's">' + K.cluster(p[0], p[1], K.rnd(80, 110), K.rnd(60, 80), { k: 2 }) + '</g>'; });
      for (var j = 0; j < 4; j++) { var x = 820 + K.rnd(-420, 420), y = 420 + K.rnd(-60, 120); cl = '<g class="hs-bloom" style="animation-delay:' + K.f1(0.1 + j * 0.1) + 's">' + K.cluster(x, y, K.rnd(90, 120), K.rnd(60, 80), { k: 3, lit: -0.2 }) + '</g>' + cl; }
      g += '<g' + K.F('wcc') + '>' + cl + '</g>';
      // えだ と すわる おじいさん
      g += '<g' + K.F('wcc') + '>' + K.stroke([[840, 720], [740, 676], [620, 668], [520, 640]], 40, 12, '#6a5048') + K.stroke([[840, 714], [740, 670], [620, 662]], 8, 3, '#a08070', 0.5) + '</g>';
      var oji = C.person(690, 672, 0.82, {
        type: 'oji', kneel: true, expr: 'joy', tap: true, arms: { r: [150, 175], l: [30, -50] },
        hold: function (h) { return C.zaru(h.l[0] + 4, h.l[1] + 6, 46, true); }
      });
      g += oji.svg;
      var hp = oji.map(oji.hands.r);
      g += S.ash(hp[0], hp[1], S.arcPts(hp[0], hp[1], 1300, 380, 160, 16, 90)) + S.ash(hp[0], hp[1], S.arcPts(hp[0], hp[1], 300, 400, 140, 12, 90));
      g += K.sparkles(10, 300, 1300, 200, 700, 18);
      g += '<g class="hs-jump">' + C.dog(1120, 1110, 0.85, { pose: 'jump', flip: true, open: true }) + '</g>';
      g += grassFront(1208, 60, G, K.flowers(0, 1600, 1130, 1195, FL, 26, 9));
      g += K.petals(22, 0, 1600, 0, 1000);
      return K.svg(g, 'きの うえで はいを まく おじいさんと まんかいの さくら', CSS_ALL);
    }
  },

  // 12 とのさま
  {
    text: 'そこへ とのさまが とおりかかりました。\n「なんと みごとな さくらじゃ！」\nおじいさんは ごほうびを もらいました。',
    svg: function () {
      K.begin('hs-p12-'); K.seed(1212);
      var g = K.sky([[0, '#7cb4e4'], [0.55, '#cfe4f2'], [1, '#f8eee8']], [[800, 200, 500, 200, '#ffffff', 0.5]]);
      g += '<g class="hs-drift">' + K.cloud(500, 200, 300, {}) + '</g>';
      g += K.layer('wc', K.mountain(300, 660, 800, 200, '#a8b8d8') + K.hill(670, 14, '#bcd0b8', { strokes: 2 }) + K.farTrees(0, 1600, 690, '#f2bccb', 30, 24));
      g += S.castle(1250, 660, 0.9);
      g += S.mist(680, 70, '#fff4f4', 0.42);
      g += K.layer('wc', K.hill(780, 14, '#b2d290', { strokes: 6 }) + '<path d="M600 1220 C700 1000 760 880 790 780 L850 780 C900 880 1100 1000 1300 1220Z" fill="#ecdcb4" opacity="0.8"/>');
      g += '<g' + K.F('wcc') + '>' + K.blossomTree(150, 920, 680, { lean: 8, k: 1 }) + K.blossomTree(1480, 900, 640, { lean: -8, k: 1 }) + K.blossomTree(820, 760, 300, { k: 1 }) + '</g>';
      // けらい と とのさま
      g += C.person(1240, 1060, 0.95, { type: 'kerai', expr: 'smile', look: -4, arms: { l: [50, 150], r: [16, 8] } }).svg;
      g += '<g' + K.F('wcc') + '>' + K.line([[1170, 860], [1060, 560]], '#6a4a30', 7) + S.parasol(1050, 540, 1.1) + '</g>';
      g += C.person(1000, 1070, 1.05, {
        type: 'tono', expr: 'open', look: -6, tap: true, arms: { r: [130, 150], l: [30, -40] },
        hold: function (h) { return '<g transform="translate(' + K.f(h.r[0]) + ' ' + K.f(h.r[1]) + ') rotate(-20)">' + K.paint('M0 0 L-50 -70 Q0 -90 50 -70Z', K.lg([[0, '#f8dc80'], [1, '#d8a840']]), { rim: '#a07a2a', rw: 2, ro: 0.5 }) + K.line([[0, 0], [-30, -70]], '#c09030', 2, 0.6) + K.line([[0, 0], [30, -70]], '#c09030', 2, 0.6) + '</g>'; }
      }).svg;
      g += C.person(540, 1080, 1.0, {
        type: 'oji', expr: 'happy', look: 6, arms: { l: [40, -40], r: [40, -40] },
        hold: function (h) { return S.giftBox((h.l[0] + h.r[0]) / 2, h.l[1] + 20, 0.9); }
      }).svg;
      g += C.dog(310, 1110, 0.8, { pose: 'sit', expr: 'happy', tap: true });
      g += K.sparkles(6, 420, 700, 820, 980, 12);
      g += grassFront(1208, 55, G, K.flowers(0, 1600, 1140, 1195, FL, 20, 9));
      g += K.petals(30, 0, 1600, 0, 900);
      return K.svg(g, 'とのさまが さくらを ほめる', CSS_ALL);
    }
  },

  // 13 なかなおり おはなみ
  {
    text: 'いじわるじいさんも「ごめんなさい」。\nみんなで なかよく おはなみを しました。\nめでたし、めでたし。おしまい。',
    svg: function () {
      K.begin('hs-p13-'); K.seed(1313);
      var g = K.sky([[0, '#a49ccc'], [0.35, '#f0b8b8'], [0.62, '#fcd6a8'], [1, '#fff0cc']], [[1300, 560, 500, 260, '#ffe4b0', 0.8]]);
      g += S.sun(1330, 600, 60, '#ffe0a0', '#ffe0b0');
      g += K.cloud(1100, 300, 300, { top: '#ffe0d0', bot: '#c8a0b8', op: 0.75 }) + '<g class="hs-drift">' + K.cloud(420, 200, 240, { top: '#ffe0d8', bot: '#c0a0c0', op: 0.6 }) + '</g>';
      g += K.layer('wc', K.mountain(1250, 680, 800, 180, '#b8a0c0') + K.hill(690, 14, '#d0b8b0', { strokes: 2 }) + K.farTrees(0, 1600, 700, '#f0b0c0', 30, 24));
      g += S.mist(690, 80, '#ffe8d8', 0.42);
      g += K.layer('wc', K.hill(790, 14, '#b8c888', { strokes: 6 }) + K.hill(900, 10, '#a8bc78', { strokes: 6 }));
      g += '<g' + K.F('wcc') + '>' + K.blossomTree(1460, 900, 560, { lean: -6, k: 2 }) + K.blossomTree(420, 930, 820, { lean: 10, cw: 0.17, k: 3 }) + '</g>';
      g += C.lantern(300, 520, 0.8) + C.lantern(640, 470, 0.75);
      g += K.glow(800, 1000, 500, '#ffd8a0', 0.45);
      g += '<g' + K.F('wcc') + '>' + S.mat(820, 1100, 1060, 170) + '</g>';
      g += C.person(470, 1090, 1.0, { type: 'oji', kneel: true, expr: 'happy', look: 6, arms: { r: [60, 40], l: [20, -40] }, hold: function (h) { return S.cup(h.r[0] + 6, h.r[1] + 10, 1); } }).svg;
      g += C.person(700, 1100, 0.96, { type: 'oba', kneel: true, expr: 'happy', look: 6, arms: { l: [20, -50], r: [20, -50] } }).svg;
      g += C.person(1080, 1100, 1.0, { type: 'iji', kneel: true, expr: 'sorry', look: -6, headTilt: -10, tap: true, arms: { r: [160, 210], l: [20, -50] } }).svg;
      g += '<g' + K.F('wcc') + '>' + S.plate(880, 1120, 1.1) + S.cup(990, 1150, 1) + S.cup(800, 1160, 1) + '</g>';
      g += C.dog(1300, 1140, 0.82, { pose: 'sit', expr: 'happy', flip: true, tap: true });
      g += K.sparkles(6, 300, 1300, 600, 900, 10, '#fff0d0');
      g += grassFront(1210, 45, ['#8aa058', '#a8b870', '#6e8a4a']);
      g += K.petals(36, 0, 1600, 0, 1000);
      return K.svg(g, 'みんなで なかよく おはなみ', CSS_ALL);
    }
  }
];

window.PAGES=PAGES_DEF;
})();
