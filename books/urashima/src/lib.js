// うらしまたろう — え を つくる ための どうぐ（node で つかう。ビルド時に SVG もじれつを つくる）
// すいさい・ガッシュ ふうに みせるため、
//   ・かたちは すこし ゆがんだ なめらかな ふちの「ぬり」を うすく かさねる（りんかくせん なし）
//   ・ふちの ゆらぎ／ふちの にじみ（ふちが こくなる）は フィルター（lite では はずす）
//   ・かみの ざらつき・ムラは いちばん うえの うわがけ（フィルター）
'use strict';

// ------------------------------------------------------------ らんすう（こてい シード）
let _s = 1;
function seed(n) { _s = (n * 2654435761) >>> 0 || 1; }
function rnd() {
  _s |= 0; _s = (_s + 0x6D2B79F5) | 0;
  let t = Math.imul(_s ^ (_s >>> 15), 1 | _s);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
}
const rr = (a, b) => a + (b - a) * rnd();
const ri = (a, b) => Math.floor(rr(a, b + 1));
const pick = a => a[Math.floor(rnd() * a.length)];
const f = n => { const v = Math.round(n * 10) / 10; return (Object.is(v, -0) ? 0 : v) + ''; };
const fi = n => Math.round(n) + '';
// パスの すうじ: せいすう（かるく する）
const q = n => { const v = Math.round(n); return (v === 0 ? 0 : v) + ''; };
// パスもじれつを みじかく: 'C1 2 3' の まえの くうはくは ふようなときに はぶく
const tight = d => d.replace(/ -/g, '-');

// ------------------------------------------------------------ いろ
function hex(c) { c = c.replace('#', ''); if (c.length === 3) c = c.replace(/./g, x => x + x); return [0, 2, 4].map(i => parseInt(c.substr(i, 2), 16)); }
function toHex(a) { return '#' + a.map(v => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, '0')).join(''); }
function mix(a, b, t) { const A = hex(a), B = hex(b); return toHex(A.map((v, i) => v + (B[i] - v) * t)); }
function shade(c, k) { return k < 0 ? mix(c, '#1a1020', -k) : mix(c, '#ffffff', k); }
function vary(c, k) { k = k == null ? 0.08 : k; return shade(c, rr(-k, k)); }

// ------------------------------------------------------------ パス
// pts: [[x,y],...]、 [x,y,1] は かど（とがらせる）
function closed(pts, tension) {
  const n = pts.length, k = (tension == null ? 1 : tension) / 6;
  let d = 'M' + q(pts[0][0]) + ' ' + q(pts[0][1]);
  for (let i = 0; i < n; i++) {
    const p0 = pts[(i - 1 + n) % n], p1 = pts[i], p2 = pts[(i + 1) % n], p3 = pts[(i + 2) % n];
    const c1 = p1[2] ? p1 : [p1[0] + (p2[0] - p0[0]) * k, p1[1] + (p2[1] - p0[1]) * k];
    const c2 = p2[2] ? p2 : [p2[0] - (p3[0] - p1[0]) * k, p2[1] - (p3[1] - p1[1]) * k];
    d += 'C' + q(c1[0]) + ' ' + q(c1[1]) + ' ' + q(c2[0]) + ' ' + q(c2[1]) + ' ' + q(p2[0]) + ' ' + q(p2[1]);
  }
  return d + 'Z';
}
function open(pts, tension) {
  const n = pts.length, k = (tension == null ? 1 : tension) / 6;
  let d = 'M' + q(pts[0][0]) + ' ' + q(pts[0][1]);
  for (let i = 0; i < n - 1; i++) {
    const p0 = pts[Math.max(0, i - 1)], p1 = pts[i], p2 = pts[i + 1], p3 = pts[Math.min(n - 1, i + 2)];
    const c1 = [p1[0] + (p2[0] - p0[0]) * k, p1[1] + (p2[1] - p0[1]) * k];
    const c2 = [p2[0] - (p3[0] - p1[0]) * k, p2[1] - (p3[1] - p1[1]) * k];
    d += 'C' + q(c1[0]) + ' ' + q(c1[1]) + ' ' + q(c2[0]) + ' ' + q(c2[1]) + ' ' + q(p2[0]) + ' ' + q(p2[1]);
  }
  return d;
}
// てんを すこし ゆらす
function jit(pts, a) { return pts.map(p => [p[0] + rr(-a, a), p[1] + rr(-a, a), p[2]]); }
// ゆがんだ まる
function blobPts(cx, cy, rx, ry, o) {
  o = o || {};
  const n = o.n || 12, j = o.j == null ? 0.1 : o.j, rot = (o.rot || 0) * Math.PI / 180;
  const ph = [rr(0, 6.3), rr(0, 6.3), rr(0, 6.3)], am = [rr(.4, 1) * j, rr(.2, .8) * j * .6, rr(.2, .6) * j * .35];
  const pts = [], st = rr(0, 6.3);
  for (let i = 0; i < n; i++) {
    const th = st + i / n * Math.PI * 2;
    const r = 1 + am[0] * Math.sin(2 * th + ph[0]) + am[1] * Math.sin(3 * th + ph[1]) + am[2] * Math.sin(5 * th + ph[2]) + rr(-.5, .5) * j * .35;
    const x = Math.cos(th) * rx * r, y = Math.sin(th) * ry * r;
    pts.push([cx + x * Math.cos(rot) - y * Math.sin(rot), cy + x * Math.sin(rot) + y * Math.cos(rot)]);
  }
  return pts;
}
const blob = (cx, cy, rx, ry, o) => closed(blobPts(cx, cy, rx, ry, o));

// スプラインに そって てんを とる
function sample(pts, per) {
  per = per || 6; const out = [], n = pts.length;
  for (let i = 0; i < n - 1; i++) {
    const p0 = pts[Math.max(0, i - 1)], p1 = pts[i], p2 = pts[i + 1], p3 = pts[Math.min(n - 1, i + 2)];
    for (let s = 0; s < per; s++) {
      const t = s / per, t2 = t * t, t3 = t2 * t;
      const q = k => 0.5 * ((2 * p1[k]) + (-p0[k] + p2[k]) * t + (2 * p0[k] - 5 * p1[k] + 4 * p2[k] - p3[k]) * t2 + (-p0[k] + 3 * p1[k] - 3 * p2[k] + p3[k]) * t3);
      out.push([q(0), q(1)]);
    }
  }
  out.push(pts[n - 1].slice(0, 2));
  return out;
}
// ふでの ひと はけ（はばが かわる・りょうはしが ほそい・ふちが ゆれる）
function brush(pts, w, o) {
  o = o || {};
  const S = sample(pts, o.per || 5), n = S.length;
  const t0 = o.t0 == null ? 0.25 : o.t0, t1 = o.t1 == null ? 0.25 : o.t1, wob = o.wob == null ? 0.18 : o.wob;
  const L = [], Rt = [];
  for (let i = 0; i < n; i++) {
    const t = i / (n - 1);
    const a = S[Math.max(0, i - 1)], b = S[Math.min(n - 1, i + 1)];
    let dx = b[0] - a[0], dy = b[1] - a[1]; const len = Math.hypot(dx, dy) || 1; dx /= len; dy /= len;
    let tw = 1;
    if (t < t0) tw = Math.pow(Math.sin(t / t0 * Math.PI / 2), .8);
    if (t > 1 - t1) tw = Math.min(tw, Math.pow(Math.sin((1 - t) / t1 * Math.PI / 2), .8));
    tw = Math.max(o.min == null ? 0.08 : o.min, tw);
    const hw = w / 2 * tw * (1 + rr(-wob, wob));
    L.push([S[i][0] - dy * hw, S[i][1] + dx * hw]);
    Rt.push([S[i][0] + dy * hw * (o.asym || 1), S[i][1] - dx * hw * (o.asym || 1)]);
  }
  // てんを まびく
  const step = o.step || 2, pick2 = arr => arr.filter((p, i) => i % step === 0 || i === arr.length - 1);
  return closed(pick2(L).concat(pick2(Rt).reverse()), 0.9);
}

// みじかい ひとはけ（レンズがた・かるい）
function lens(x, y, len, th, bend) {
  const b = bend == null ? -th * .4 : bend, a = rr(.35, .65);
  return 'M' + q(x) + ' ' + q(y) + 'Q' + q(x + len * a) + ' ' + q(y + b - th) + ' ' + q(x + len) + ' ' + q(y + rr(-1, 1) * th * .3) + 'Q' + q(x + len * (1 - a)) + ' ' + q(y + b + th * .6) + ' ' + q(x) + ' ' + q(y) + 'Z';
}
// ------------------------------------------------------------ SVG ようそ
function attrs(o) {
  let s = '';
  for (const k in o) if (o[k] != null && o[k] !== false) s += ' ' + k + '="' + o[k] + '"';
  return s;
}
const P = (d, fill, o) => '<path d="' + tight(d) + '"' + attrs(Object.assign({ fill: fill }, o || {})) + '/>';
const E = (cx, cy, rx, ry, fill, o) => '<ellipse' + attrs(Object.assign({ cx: f(cx), cy: f(cy), rx: f(rx), ry: f(ry), fill: fill }, o || {})) + '/>';
const C = (cx, cy, r, fill, o) => '<circle' + attrs(Object.assign({ cx: f(cx), cy: f(cy), r: f(r), fill: fill }, o || {})) + '/>';
const G = (inner, o) => '<g' + attrs(o || {}) + '>' + inner + '</g>';
const T = (x, y, s, r) => 'translate(' + f(x) + ' ' + f(y) + ')' + (s != null && s !== 1 ? ' scale(' + (typeof s === 'number' ? f(s * 100) / 100 + '' : s) + ')' : '') + (r ? ' rotate(' + f(r) + ')' : '');

// すいさいの かさねぬり: おなじ かたちを すこし ずらして うすく かさねる
function wash(fn, fill, o) {
  o = o || {};
  const n = o.layers || 3; let s = '';
  for (let i = 0; i < n; i++) {
    const c = typeof fill === 'function' ? fill(i) : (o.vary ? vary(fill, o.vary) : fill);
    s += P(fn(i), c, { opacity: i === 0 ? (o.op0 == null ? 1 : o.op0) : (o.op || 0.35) });
  }
  return s;
}
// まるい ぬり を かさねる（にじんだ まる）
function washBlob(cx, cy, rx, ry, fill, o) {
  o = o || {};
  return wash(i => blob(cx + rr(-1, 1) * (o.dx || rx * .04), cy + rr(-1, 1) * (o.dy || ry * .04), rx * (i ? rr(.9, 1.05) : 1), ry * (i ? rr(.9, 1.05) : 1), { j: o.j == null ? .08 : o.j, n: o.n, rot: o.rot }), fill, o);
}

// ------------------------------------------------------------ ページ（id の せってい・defs）
let ctx = null;
function begin(prefix, sd) {
  seed(sd || 1);
  ctx = { p: prefix, defs: [], n: 0, css: '' };
}
const id = name => ctx.p + name;
const url = name => 'url(#' + ctx.p + name + ')';
const uid = base => base + (++ctx.n);
function def(s) { ctx.defs.push(s); }
function stops(st) { return st.map(s => '<stop offset="' + s[0] + '" stop-color="' + s[1] + '"' + (s[2] != null && s[2] !== 1 ? ' stop-opacity="' + s[2] + '"' : '') + '/>').join(''); }
// せんけい グラデーション（name がなければ じどうで つける）。url をかえす
function lg(name, x1, y1, x2, y2, st, user) {
  name = name || uid('l');
  def('<linearGradient id="' + id(name) + '" x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '"' + (user ? ' gradientUnits="userSpaceOnUse"' : '') + '>' + stops(st) + '</linearGradient>');
  return url(name);
}
function rg(name, cx, cy, r, st, fx, fy, user) {
  name = name || uid('r');
  def('<radialGradient id="' + id(name) + '" cx="' + cx + '" cy="' + cy + '" r="' + r + '"' + (fx != null ? ' fx="' + fx + '" fy="' + fy + '"' : '') + (user ? ' gradientUnits="userSpaceOnUse"' : '') + '>' + stops(st) + '</radialGradient>');
  return url(name);
}
// よく つかう ぼかし まる（ひかり・かげ・ほお）: いろ c の radial
const _soft = {};
function soft(c, a) {
  const key = c + (a == null ? 1 : a);
  if (!_soft[ctx.p + key]) _soft[ctx.p + key] = rg(null, .5, .5, .5, [[0, c, a == null ? 1 : a], [.55, c, (a == null ? 1 : a) * .45], [1, c, 0]]);
  return _soft[ctx.p + key];
}
function clip(inner) { const n = uid('c'); def('<clipPath id="' + id(n) + '">' + inner + '</clipPath>'); return url(n); }
function css(s) { ctx.css += s; }

// フィルター。lite では wc / wcs / dry / pp を つかう ところを はずす（book.js の じっこうじ）
function filters() {
  const p = ctx.p;
  return (
    // はいけい・おおきな かたち: ふちの ゆらぎ ＋ ふちが こくなる にじみ
    '<filter id="' + p + 'wc" x="-3%" y="-3%" width="106%" height="106%" color-interpolation-filters="sRGB">' +
    '<feTurbulence type="fractalNoise" baseFrequency="0.018" numOctaves="2" seed="4" result="n"/>' +
    '<feDisplacementMap in="SourceGraphic" in2="n" scale="16" xChannelSelector="R" yChannelSelector="G" result="d"/>' +
    '<feGaussianBlur in="d" stdDeviation="3" result="b"/>' +
    '<feComposite in="d" in2="b" operator="arithmetic" k2="1" k3="-1" result="e"/>' +
    '<feColorMatrix in="d" type="matrix" values=".72 0 0 0 0 0 .7 0 0 0 0 0 .76 0 0 0 0 0 1 0" result="k"/>' +
    '<feComposite in="k" in2="e" operator="in" result="ed"/>' +
    '<feColorMatrix in="n" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 1.1 0 -.5" result="nm"/>' +
    '<feComposite in="k" in2="nm" operator="in" result="mt"/><feComposite in="mt" in2="d" operator="in" result="mt2"/>' +
    '<feMerge><feMergeNode in="d"/><feMergeNode in="mt2"/><feMergeNode in="ed"/><feMergeNode in="ed"/></feMerge></filter>' +
    // キャラクター: ゆらぎ ちいさめ
    '<filter id="' + p + 'wcs" x="-6%" y="-6%" width="112%" height="112%" color-interpolation-filters="sRGB">' +
    '<feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="9" result="n"/>' +
    '<feDisplacementMap in="SourceGraphic" in2="n" scale="5" xChannelSelector="R" yChannelSelector="G" result="d"/>' +
    '<feGaussianBlur in="d" stdDeviation="1.6" result="b"/>' +
    '<feComposite in="d" in2="b" operator="arithmetic" k2="1" k3="-1" result="e"/>' +
    '<feColorMatrix in="d" type="matrix" values=".7 0 0 0 0 0 .66 0 0 0 0 0 .72 0 0 0 0 0 1 0" result="k"/>' +
    '<feComposite in="k" in2="e" operator="in" result="ed"/>' +
    '<feColorMatrix in="n" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 1 0 -.46" result="nm"/>' +
    '<feComposite in="k" in2="nm" operator="in" result="mt"/><feComposite in="mt" in2="d" operator="in" result="mt2"/>' +
    '<feMerge><feMergeNode in="d"/><feMergeNode in="mt2"/><feMergeNode in="ed"/></feMerge></filter>' +
    // ゆらぎ＋ふちだけ（くも・ひかり など しろい もの）
    '<filter id="' + p + 'wo" x="-4%" y="-4%" width="108%" height="108%" color-interpolation-filters="sRGB">' +
    '<feTurbulence type="fractalNoise" baseFrequency="0.022" numOctaves="2" seed="5" result="n"/>' +
    '<feDisplacementMap in="SourceGraphic" in2="n" scale="14" xChannelSelector="R" yChannelSelector="G" result="d"/>' +
    '<feGaussianBlur in="d" stdDeviation="2.5" result="b"/>' +
    '<feComposite in="d" in2="b" operator="arithmetic" k2="1" k3="-1" result="e"/>' +
    '<feColorMatrix in="d" type="matrix" values=".86 0 0 0 0 0 .86 0 0 0 0 0 .92 0 0 0 0 0 1 0" result="k"/>' +
    '<feComposite in="k" in2="e" operator="in" result="ed"/>' +
    '<feMerge><feMergeNode in="d"/><feMergeNode in="ed"/></feMerge></filter>' +
    // かすれ（ドライブラシ）: よこに ながい ノイズで ぬきとる
    '<filter id="' + p + 'dry" x="-2%" y="-10%" width="104%" height="120%" color-interpolation-filters="sRGB">' +
    '<feTurbulence type="fractalNoise" baseFrequency="0.012 0.22" numOctaves="2" seed="2" result="n"/>' +
    '<feColorMatrix in="n" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 3.2 0 0 0 -1.15" result="m"/>' +
    '<feDisplacementMap in="SourceGraphic" in2="n" scale="9" xChannelSelector="R" yChannelSelector="G" result="d"/>' +
    '<feComposite in="d" in2="m" operator="in"/></filter>' +
    // ぼかし（ひかり・かげ）。lite でも のこす（かるい）
    '<filter id="' + p + 'bl" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="8"/></filter>' +
    '<filter id="' + p + 'bl2" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="3"/></filter>' +
    // かみ: でこぼこ（ひかりを あてた ノイズ）＋ ごく うすい ムラ
    '<filter id="' + p + 'pp" x="0" y="0" width="1" height="1" color-interpolation-filters="sRGB">' +
    '<feTurbulence type="fractalNoise" baseFrequency="0.05" numOctaves="3" seed="7" result="t"/>' +
    '<feDiffuseLighting in="t" surfaceScale="2" diffuseConstant="1" lighting-color="#fff" result="l"><feDistantLight azimuth="235" elevation="55"/></feDiffuseLighting>' +
    '<feColorMatrix in="l" type="matrix" values="0 0 0 0 .3 0 0 0 0 .26 0 0 0 0 .24 -2.2 0 0 0 1.8" result="dk"/>' +
    '<feColorMatrix in="l" type="matrix" values="0 0 0 0 1 0 0 0 0 1 0 0 0 0 .98 2.4 0 0 0 -1.96" result="lt"/>' +
    '<feTurbulence type="fractalNoise" baseFrequency="0.004 0.007" numOctaves="2" seed="13" result="m"/>' +
    '<feColorMatrix in="m" type="matrix" values="0 0 0 0 1 0 0 0 0 1 0 0 0 0 .96 0 1.2 0 0 -.62" result="ml"/>' +
    '<feMerge><feMergeNode in="ml"/><feMergeNode in="dk"/><feMergeNode in="lt"/></feMerge></filter>'
  );
}

// しあげ: <svg> に まとめる
function end(inner, label, o) {
  o = o || {};
  const p = ctx.p;
  const vg = rg('vg', .5, .48, .72, [[0, '#fff8ec', 0], [.72, '#f3e2c4', 0], [1, o.vig || '#7a5a3a', o.vigA == null ? .28 : o.vigA]]);
  let style = ctx.css;
  const out = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 1200" role="img" aria-label="' + label + '">' +
    '<defs>' + filters() + ctx.defs.join('') + '</defs>' +
    (style ? '<style>' + style + '@media (prefers-reduced-motion: reduce){.' + p + 'a,.' + p + 'a *{animation:none!important}}</style>' : '') +
    '<g class="' + p + 'a">' + inner + '</g>' +
    '<rect width="1600" height="1200" fill="' + vg + '" pointer-events="none"/>' +
    '<rect width="1600" height="1200" filter="url(#' + p + 'pp)" opacity="' + (o.paper == null ? .3 : o.paper) + '" pointer-events="none"/>' +
    '</svg>';
  ctx = null;
  return out;
}

module.exports = {
  seed, rnd, rr, ri, pick, f, fi, hex, mix, shade, vary,
  closed, open, lens, jit, blobPts, blob, sample, brush,
  attrs, P, E, C, G, T, wash, washBlob,
  begin, end, id, url, uid, def, lg, rg, soft, clip, css, stops,
  get ctx() { return ctx; },
};
