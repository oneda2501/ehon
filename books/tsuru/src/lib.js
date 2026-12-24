// つるの おんがえし — 描画ヘルパー（ビルド時に node で実行。生成物は静的な SVG 文字列）
'use strict';

// ---------- 乱数（固定シード） ----------
function rng(seed) {
  let a = seed >>> 0;
  const r = function () {
    a = (a + 0x6D2B79F5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  r.range = (a0, b0) => a0 + (b0 - a0) * r();
  r.pm = (s) => (r() * 2 - 1) * s;
  r.pick = (arr) => arr[Math.floor(r() * arr.length)];
  return r;
}

const n1 = (v) => {
  const x = Math.abs(v) >= 20 ? Math.round(v) : Math.round(v * 10) / 10;
  return (Object.is(x, -0) ? 0 : x).toString();
};
const n0 = (v) => Math.round(v).toString();

// ---------- パス ----------
// Catmull-Rom → 3次ベジエ
function smooth(pts, closed, k) {
  k = k == null ? 1 / 6 : k;
  const n = pts.length;
  if (n < 2) return '';
  const P = (i) => closed ? pts[(i + n) % n] : pts[Math.max(0, Math.min(n - 1, i))];
  const R = Math.round;
  let cx = R(pts[0][0]), cy = R(pts[0][1]);
  const d = 'M' + cx + ' ' + cy + 'c';
  const segs = closed ? n : n - 1;
  const parts = [];
  for (let i = 0; i < segs; i++) {
    const p0 = P(i - 1), p1 = P(i), p2 = P(i + 1), p3 = P(i + 2);
    const c1x = R(p1[0] + (p2[0] - p0[0]) * k), c1y = R(p1[1] + (p2[1] - p0[1]) * k);
    const c2x = R(p2[0] - (p3[0] - p1[0]) * k), c2y = R(p2[1] - (p3[1] - p1[1]) * k);
    const ex = R(p2[0]), ey = R(p2[1]);
    parts.push([c1x - cx, c1y - cy, c2x - cx, c2y - cy, ex - cx, ey - cy].join(' '));
    cx = ex; cy = ey;
  }
  return d + parts.join(' ').replace(/ -/g, '-') + (closed ? 'z' : '');
}

// いびつな だ円（にじんだ塗りの形）
function blob(cx, cy, rx, ry, r, o) {
  o = o || {};
  const n = o.n || 11, jit = o.jit == null ? 0.12 : o.jit, rot = o.rot || 0;
  const pts = [];
  const ph = r() * Math.PI * 2;
  for (let i = 0; i < n; i++) {
    const a = ph + (i / n) * Math.PI * 2;
    const s = 1 + r.pm(jit);
    let x = Math.cos(a) * rx * s, y = Math.sin(a) * ry * s;
    if (o.flat && y > 0) y *= o.flat; // 下を平らに
    const c = Math.cos(rot), si = Math.sin(rot);
    pts.push([cx + x * c - y * si, cy + x * si + y * c]);
  }
  return smooth(pts, true);
}

// 点列を少しゆらす
function wobble(pts, r, s) {
  return pts.map((p) => [p[0] + r.pm(s), p[1] + r.pm(s)]);
}

// 筆のストローク（太さが変わる閉じた形）。pts: 中心線、w: 最大の太さ
function brush(pts, w, r, o) {
  o = o || {};
  const t0 = o.start == null ? 0.15 : o.start, t1 = o.end == null ? 0.1 : o.end;
  // 中心線をなめらかに再サンプル
  const C = resample(pts, o.steps || Math.max(6, pts.length * 2 + 1));
  const L = [], Rr = [];
  const n = C.length;
  for (let i = 0; i < n; i++) {
    const t = i / (n - 1);
    const a = C[Math.max(0, i - 1)], b = C[Math.min(n - 1, i + 1)];
    let dx = b[0] - a[0], dy = b[1] - a[1];
    const len = Math.hypot(dx, dy) || 1;
    dx /= len; dy /= len;
    let prof = 1;
    if (t < 0.5) prof = t0 + (1 - t0) * Math.sin(Math.min(1, t / 0.5) * Math.PI / 2);
    else prof = t1 + (1 - t1) * Math.sin(Math.min(1, (1 - t) / 0.5) * Math.PI / 2);
    const ww = (w / 2) * prof * (1 + (r ? r.pm(o.jit == null ? 0.12 : o.jit) : 0));
    L.push([C[i][0] - dy * ww, C[i][1] + dx * ww]);
    Rr.push([C[i][0] + dy * ww, C[i][1] - dx * ww]);
  }
  return smooth(L.concat(Rr.reverse()), true, 0.12);
}

function resample(pts, n) {
  // Catmull-Rom 補間で n 点に
  const out = [];
  const m = pts.length;
  if (m === 2) {
    for (let i = 0; i < n; i++) {
      const t = i / (n - 1);
      out.push([pts[0][0] + (pts[1][0] - pts[0][0]) * t, pts[0][1] + (pts[1][1] - pts[0][1]) * t]);
    }
    return out;
  }
  for (let i = 0; i < n; i++) {
    const u = (i / (n - 1)) * (m - 1);
    const k = Math.min(m - 2, Math.floor(u));
    const t = u - k;
    const p0 = pts[Math.max(0, k - 1)], p1 = pts[k], p2 = pts[k + 1], p3 = pts[Math.min(m - 1, k + 2)];
    const t2 = t * t, t3 = t2 * t;
    const f = (a, b, c, d) => 0.5 * ((2 * b) + (-a + c) * t + (2 * a - 5 * b + 4 * c - d) * t2 + (-a + 3 * b - 3 * c + d) * t3);
    out.push([f(p0[0], p1[0], p2[0], p3[0]), f(p0[1], p1[1], p2[1], p3[1])]);
  }
  return out;
}

// ---------- 要素 ----------
function attrs(o) {
  let s = '';
  for (const k in o) if (o[k] != null && o[k] !== false) s += ' ' + k + '="' + o[k] + '"';
  return s;
}
const path = (d, fill, o) => '<path d="' + d + '"' + attrs(Object.assign({ fill: fill }, o || {})) + '/>';
const ell = (cx, cy, rx, ry, fill, o) => '<ellipse cx="' + n1(cx) + '" cy="' + n1(cy) + '" rx="' + n1(rx) + '" ry="' + n1(ry) + '"' + attrs(Object.assign({ fill: fill }, o || {})) + '/>';
const circ = (cx, cy, rr, fill, o) => '<circle cx="' + n1(cx) + '" cy="' + n1(cy) + '" r="' + n1(rr) + '"' + attrs(Object.assign({ fill: fill }, o || {})) + '/>';
const rect = (x, y, w, h, fill, o) => '<rect x="' + n1(x) + '" y="' + n1(y) + '" width="' + n1(w) + '" height="' + n1(h) + '"' + attrs(Object.assign({ fill: fill }, o || {})) + '/>';
const g = (inner, o) => '<g' + attrs(o || {}) + '>' + inner + '</g>';

// 同じ形を少しずつずらして薄く重ねる（グレーズ）
function glaze(d, fill, r, o) {
  o = o || {};
  const n = o.n || 3, s = o.s == null ? 5 : o.s, op = o.op == null ? 0.35 : o.op;
  let out = '';
  for (let i = 0; i < n; i++) {
    out += '<path d="' + d + '" fill="' + fill + '" opacity="' + n1(op * (0.7 + r() * 0.6) * 100 / 100) + '"' + (i ? ' transform="translate(' + n1(r.pm(s)) + ' ' + n1(r.pm(s)) + ')"' : '') + '/>';
  }
  return out;
}

// ---------- グラデーション ----------
function stops(st) {
  return st.map((s) => '<stop offset="' + s[0] + '" stop-color="' + s[1] + '"' + (s[2] != null ? ' stop-opacity="' + s[2] + '"' : '') + '/>').join('');
}
const lg = (id, x1, y1, x2, y2, st, o) => '<linearGradient id="' + id + '" x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '"' + attrs(o || {}) + '>' + stops(st) + '</linearGradient>';
const rg = (id, cx, cy, rr, st, o) => '<radialGradient id="' + id + '" cx="' + cx + '" cy="' + cy + '" r="' + rr + '"' + attrs(o || {}) + '>' + stops(st) + '</radialGradient>';

// ---------- フィルター ----------
// wc  : 水彩（縁のゆらぎ + 縁のたまり + うすいムラで透ける） 背景・大きな面
// wco : 水彩・不透明（縁のゆらぎ + 縁のたまり + 濃淡のムラ） 人物・物
// dry : かすれ（筆のはけ目）
// edge: 縁のゆらぎだけ（小さい物・軽い）
// paper: 紙のざらつき（全面1回）
// bN  : ぼかし
function filters(P, seed) {
  seed = seed || 1;
  const cif = ' color-interpolation-filters="sRGB"';
  return [
    '<filter id="' + P + 'wc" x="-6%" y="-6%" width="112%" height="112%"' + cif + '>' +
      '<feTurbulence type="fractalNoise" baseFrequency="0.022" numOctaves="2" seed="' + seed + '" result="t"/>' +
      '<feDisplacementMap in="SourceGraphic" in2="t" scale="16" xChannelSelector="R" yChannelSelector="G" result="d"/>' +
      '<feGaussianBlur in="d" stdDeviation="5" result="b"/>' +
      '<feComposite in="d" in2="b" operator="out" result="ring"/>' +
      '<feColorMatrix in="ring" type="matrix" values="0.62 0 0 0 0  0 0.6 0 0 0  0 0 0.66 0 0  0 0 0 0.55 0" result="dk"/>' +
      '<feTurbulence type="fractalNoise" baseFrequency="0.011" numOctaves="3" seed="' + (seed + 7) + '" result="m"/>' +
      '<feColorMatrix in="m" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  -1.0 0 0 0 1.38" result="ma"/>' +
      '<feComposite in="d" in2="ma" operator="in" result="mo"/>' +
      '<feTurbulence type="fractalNoise" baseFrequency="0.5" numOctaves="1" seed="' + (seed + 23) + '" result="gr"/>' +
      '<feColorMatrix in="gr" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  3 0 0 0 -1.55" result="gra"/>' +
      '<feComposite in="dk" in2="gra" operator="arithmetic" k1="0" k2="0" k3="0" k4="0" result="z"/>' +
      '<feComposite in="d" in2="gra" operator="in" result="gd"/>' +
      '<feColorMatrix in="gd" type="matrix" values="0.7 0 0 0 0  0 0.68 0 0 0  0 0 0.74 0 0  0 0 0 0.35 0" result="gdd"/>' +
      '<feMerge><feMergeNode in="mo"/><feMergeNode in="gdd"/><feMergeNode in="dk"/></feMerge>' +
    '</filter>',
    '<filter id="' + P + 'wco" x="-6%" y="-6%" width="112%" height="112%"' + cif + '>' +
      '<feTurbulence type="fractalNoise" baseFrequency="0.04" numOctaves="2" seed="' + (seed + 3) + '" result="t"/>' +
      '<feDisplacementMap in="SourceGraphic" in2="t" scale="6" xChannelSelector="R" yChannelSelector="G" result="d"/>' +
      '<feGaussianBlur in="d" stdDeviation="2.5" result="b"/>' +
      '<feComposite in="d" in2="b" operator="out" result="ring"/>' +
      '<feColorMatrix in="ring" type="matrix" values="0.6 0 0 0 0  0 0.55 0 0 0  0 0 0.62 0 0  0 0 0 0.6 0" result="dk"/>' +
      '<feTurbulence type="fractalNoise" baseFrequency="0.018" numOctaves="3" seed="' + (seed + 11) + '" result="m"/>' +
      '<feColorMatrix in="m" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  1.4 0 0 0 -0.64" result="ma"/>' +
      '<feColorMatrix in="m" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  -1.4 0 0 0 0.6" result="la"/>' +
      '<feColorMatrix in="d" type="matrix" values="0.76 0 0 0 0  0 0.74 0 0 0  0 0 0.82 0 0  0 0 0 1 0" result="d2"/>' +
      '<feColorMatrix in="d" type="matrix" values="0.85 0 0 0 0.17  0 0.85 0 0 0.15  0 0 0.85 0 0.12  0 0 0 1 0" result="d3"/>' +
      '<feComposite in="d2" in2="ma" operator="in" result="mo"/>' +
      '<feComposite in="d3" in2="la" operator="in" result="lo"/>' +
      '<feMerge><feMergeNode in="d"/><feMergeNode in="mo"/><feMergeNode in="lo"/><feMergeNode in="dk"/></feMerge>' +
    '</filter>',
    
'<filter id="' + P + 'dry" x="-4%" y="-4%" width="108%" height="108%"' + cif + '>' +
      '<feTurbulence type="fractalNoise" baseFrequency="0.9 0.04" numOctaves="2" seed="' + (seed + 5) + '" result="t"/>' +
      '<feColorMatrix in="t" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  2.6 0 0 0 -0.9" result="a"/>' +
      '<feTurbulence type="fractalNoise" baseFrequency="0.05" numOctaves="1" seed="' + (seed + 9) + '" result="t2"/>' +
      '<feDisplacementMap in="SourceGraphic" in2="t2" scale="5" xChannelSelector="R" yChannelSelector="G" result="d"/>' +
      '<feComposite in="d" in2="a" operator="in"/>' +
    '</filter>',
    '<filter id="' + P + 'edge" x="-8%" y="-8%" width="116%" height="116%"' + cif + '>' +
      '<feTurbulence type="fractalNoise" baseFrequency="0.016" numOctaves="2" seed="' + (seed + 13) + '" result="t"/>' +
      '<feDisplacementMap in="SourceGraphic" in2="t" scale="8" xChannelSelector="R" yChannelSelector="G"/>' +
    '</filter>',
    '<filter id="' + P + 'paper" x="0" y="0" width="1600" height="1200" filterUnits="userSpaceOnUse"' + cif + '>' +
      '<feTurbulence type="fractalNoise" baseFrequency="0.55" numOctaves="3" seed="' + (seed + 17) + '" result="g"/>' +
      '<feDiffuseLighting in="g" surfaceScale="2.2" diffuseConstant="1" lighting-color="#fff" result="l"><feDistantLight azimuth="235" elevation="50"/></feDiffuseLighting>' +
      '<feColorMatrix in="l" type="matrix" values="0 0 0 0 0.36  0 0 0 0 0.3  0 0 0 0 0.26  -1.7 0 0 0 1.12" result="ga"/>' +
      '<feColorMatrix in="l" type="matrix" values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  1.6 0 0 0 -1.25" result="gh"/>' +
      '<feTurbulence type="fractalNoise" baseFrequency="0.0045" numOctaves="3" seed="' + (seed + 19) + '" result="w"/>' +
      '<feColorMatrix in="w" type="matrix" values="0 0 0 0 0.55  0 0 0 0 0.45  0 0 0 0 0.35  0.9 0 0 0 -0.38" result="wa"/>' +
      '<feMerge><feMergeNode in="wa"/><feMergeNode in="ga"/><feMergeNode in="gh"/></feMerge>' +
    '</filter>',
    '<filter id="' + P + 'soft" x="-5%" y="-5%" width="110%" height="110%"' + cif + '>' +
      '<feGaussianBlur in="SourceGraphic" stdDeviation="0.7" result="d"/>' +
      '<feGaussianBlur in="SourceAlpha" stdDeviation="3" result="b"/>' +
      '<feComposite in="d" in2="b" operator="out" result="ring"/>' +
      '<feColorMatrix in="ring" type="matrix" values="0.75 0 0 0 0  0 0.62 0 0 0  0 0 0.6 0 0  0 0 0 0.45 0" result="dk"/>' +
      '<feMerge><feMergeNode in="d"/><feMergeNode in="dk"/></feMerge>' +
    '</filter>',
    '<filter id="' + P + 'b2" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="2"/></filter>',
    '<filter id="' + P + 'b6" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="6"/></filter>',
    '<filter id="' + P + 'b14" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="14"/></filter>',
  ].join('');
}

// ページの SVG を組み立てる
function page(P, label, defs, body, css) {
  return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 1200" role="img" aria-label="' + label + '">' +
    '<defs>' + filters(P, label.length * 7 + 3) + defs + '</defs>' +
    (css ? '<style>' + css + reduced(P) + '</style>' : '') +
    body +
    '<rect x="0" y="0" width="1600" height="1200" fill="#fff" filter="url(#' + P + 'paper)" pointer-events="none" opacity="0.5"/>' +
    '</svg>';
}
function reduced(P) {
  return '@media (prefers-reduced-motion: reduce){svg *{animation:none!important}}';
}

// 降る雪（1つずつ 別に うごかす＝再描画の範囲を小さく）。返り値: {svg, css, defs}
function snowfall(P, r, o) {
  o = o || {};
  const n = o.n || 40, x0 = o.x0 || 0, x1 = o.x1 || 1600, H = o.h || 1300;
  const size = o.size || [3, 12];
  let svg = '';
  const durs = [14, 18, 23];
  for (let i = 0; i < n; i++) {
    const k = i % 3;
    const s = r.range(size[0], size[1]) * (k === 0 ? 1.25 : k === 1 ? 1 : 0.7);
    const x = r.range(x0, x1);
    svg += '<circle class="' + P + 'f' + k + '" cx="' + Math.round(x) + '" cy="-30" r="' + n1(s) + '" fill="url(#' + P + 'flake)" style="animation-delay:-' + n1(r() * durs[k]) + 's"/>';
  }
  let css = '';
  for (let k = 0; k < 3; k++) {
    const sw = 20 + k * 10;
    css += '.' + P + 'f' + k + '{animation:' + P + 'fall' + k + ' ' + durs[k] + 's linear infinite}' +
      '@keyframes ' + P + 'fall' + k + '{0%{transform:translate(0,0)}25%{transform:translate(' + sw + 'px,' + H * 0.25 + 'px)}50%{transform:translate(0,' + H * 0.5 + 'px)}75%{transform:translate(-' + sw + 'px,' + H * 0.75 + 'px)}100%{transform:translate(0,' + H + 'px)}}';
  }
  const defs = rg(P + 'flake', 0.5, 0.5, 0.5, [[0, '#ffffff', 1], [0.5, '#ffffff', 0.8], [1, '#ffffff', 0]]);
  return { svg: '<g opacity="' + (o.op || 0.85) + '">' + svg + '</g>', css, defs };
}

module.exports = { rng, n1, n0, smooth, blob, wobble, brush, resample, path, ell, circ, rect, g, glaze, lg, rg, filters, page, snowfall, attrs };
