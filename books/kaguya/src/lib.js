'use strict';
// かぐやひめ えほん — 共通ヘルパー（ビルド時に node で実行する）
// マーカー: §F:id§ → 実行時に filter="url(#id)"（EHON_LITE では消える）
//           §X§ ... §/X§ → フルのときだけ残る（フィルター定義・紙の質感）
//           §L§ ... §/L§ → EHON_LITE のときだけ残る（軽い代わりの描画）

function rng(seed) {
  let a = seed >>> 0;
  return function () {
    a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const n1 = v => { const r = Math.round(v * 10) / 10; return (Object.is(r, -0) ? 0 : r).toString(); };
const n0 = v => Math.round(v).toString();

// Catmull-Rom → cubic Bezier（なめらかな閉じた形）
function closed(pts, t = 1) {
  const n = pts.length; let d = 'M' + n0(pts[0][0]) + ' ' + n0(pts[0][1]);
  for (let i = 0; i < n; i++) {
    const p0 = pts[(i - 1 + n) % n], p1 = pts[i], p2 = pts[(i + 1) % n], p3 = pts[(i + 2) % n];
    const k = t / 6;
    d += 'C' + n0(p1[0] + (p2[0] - p0[0]) * k) + ' ' + n0(p1[1] + (p2[1] - p0[1]) * k) + ' ' +
      n0(p2[0] - (p3[0] - p1[0]) * k) + ' ' + n0(p2[1] - (p3[1] - p1[1]) * k) + ' ' + n0(p2[0]) + ' ' + n0(p2[1]);
  }
  return d + 'Z';
}
function open(pts, t = 1) {
  const n = pts.length; let d = 'M' + n0(pts[0][0]) + ' ' + n0(pts[0][1]);
  for (let i = 0; i < n - 1; i++) {
    const p0 = pts[Math.max(0, i - 1)], p1 = pts[i], p2 = pts[i + 1], p3 = pts[Math.min(n - 1, i + 2)];
    const k = t / 6;
    d += 'C' + n0(p1[0] + (p2[0] - p0[0]) * k) + ' ' + n0(p1[1] + (p2[1] - p0[1]) * k) + ' ' +
      n0(p2[0] - (p3[0] - p1[0]) * k) + ' ' + n0(p2[1] - (p3[1] - p1[1]) * k) + ' ' + n0(p2[0]) + ' ' + n0(p2[1]);
  }
  return d;
}
// ゆらいだ だ円
function blobPts(cx, cy, rx, ry, R, jit = 0.1, n = 9, rot = 0) {
  const pts = [], o = R() * 6.283;
  for (let i = 0; i < n; i++) {
    const a = o + i / n * 6.283, k = 1 + (R() - 0.5) * 2 * jit;
    const x = Math.cos(a) * rx * k, y = Math.sin(a) * ry * k;
    pts.push([cx + x * Math.cos(rot) - y * Math.sin(rot), cy + x * Math.sin(rot) + y * Math.cos(rot)]);
  }
  return pts;
}
const blob = (cx, cy, rx, ry, R, jit, n, rot) => closed(blobPts(cx, cy, rx, ry, R, jit, n, rot));
// 点列をすこしゆらす
const wob = (pts, R, a = 3) => pts.map(p => [p[0] + (R() - 0.5) * 2 * a, p[1] + (R() - 0.5) * 2 * a]);

function attrs(o) {
  let s = '';
  for (const k in o) if (o[k] !== undefined && o[k] !== null && o[k] !== false) s += ' ' + k + '="' + o[k] + '"';
  return s;
}
const path = (d, fill, o = {}) => '<path d="' + d + '"' + attrs(Object.assign({ fill }, o)) + '/>';
const circ = (cx, cy, r, fill, o = {}) => '<circle cx="' + n1(cx) + '" cy="' + n1(cy) + '" r="' + n1(r) + '"' + attrs(Object.assign({ fill }, o)) + '/>';
const ell = (cx, cy, rx, ry, fill, o = {}) => '<ellipse cx="' + n1(cx) + '" cy="' + n1(cy) + '" rx="' + n1(rx) + '" ry="' + n1(ry) + '"' + attrs(Object.assign({ fill }, o)) + '/>';
const g = (inner, o = {}) => '<g' + attrs(o) + '>' + inner + '</g>';
const tr = (x, y, s = 1, r = 0) => 'translate(' + n1(x) + ' ' + n1(y) + ')' + (r ? ' rotate(' + n1(r) + ')' : '') + (s !== 1 ? ' scale(' + (Math.round(s * 1000) / 1000) + ')' : '');
const stroke = (d, color, w, o = {}) => '<path d="' + d + '"' + attrs(Object.assign({ fill: 'none', stroke: color, 'stroke-width': w, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, o)) + '/>';

// 色
function hex(c) { c = c.replace('#', ''); if (c.length === 3) c = c.split('').map(x => x + x).join(''); return [0, 2, 4].map(i => parseInt(c.substr(i, 2), 16)); }
function toHex(a) { return '#' + a.map(v => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, '0')).join(''); }
const mix = (a, b, t) => { const A = hex(a), B = hex(b); return toHex(A.map((v, i) => v + (B[i] - v) * t)); };
const jitter = (c, R, amt = 12) => toHex(hex(c).map(v => v + (R() - 0.5) * 2 * amt));

class Page {
  constructor(key, label) {
    this.k = 'kaguya-' + key + '-';
    this.label = label;
    this.defs = []; this.fdefs = []; this.css = []; this.uid = 0;
    this.filters = {};
  }
  id(n) { return this.k + n; }
  nid(n = 'i') { return this.k + n + (this.uid++).toString(36); }
  url(n) { return 'url(#' + this.k + n + ')'; }
  F(name) { this.useFilter(name); return '§F:' + this.k + name + '§'; }
  // グラデーション
  lg(name, x1, y1, x2, y2, stops, user) {
    const id = this.k + name;
    this._ids = this._ids || new Set();
    if (this._ids.has(id)) return 'url(#' + id + ')'; this._ids.add(id);
    this.defs.push('<linearGradient id="' + id + '" x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '"' + (user ? ' gradientUnits="userSpaceOnUse"' : '') + '>' + stopStr(stops) + '</linearGradient>');
    return 'url(#' + id + ')';
  }
  rg(name, cx, cy, r, stops, o = {}) {
    const id = this.k + name;
    this._ids = this._ids || new Set();
    if (this._ids.has(id)) return 'url(#' + id + ')'; this._ids.add(id);
    this.defs.push('<radialGradient id="' + id + '" cx="' + cx + '" cy="' + cy + '" r="' + r + '"' + (o.fx !== undefined ? ' fx="' + o.fx + '" fy="' + o.fy + '"' : '') + (o.user ? ' gradientUnits="userSpaceOnUse"' : '') + (o.tf ? ' gradientTransform="' + o.tf + '"' : '') + '>' + stopStr(stops) + '</radialGradient>');
    return 'url(#' + id + ')';
  }
  // 自由な defs
  def(s) { this.defs.push(s); }
  style(s) { s = s.replace(/\$(?=[a-zA-Z])/g, this.k); if (!this.css.includes(s)) this.css.push(s); }
  cls(n) { return this.k + n; }
  useFilter(name) {
    if (this.filters[name]) return;
    const fn = FILTERS[name.replace(/\d+$/, '')];
    if (!fn) throw new Error('no filter ' + name);
    this.filters[name] = true;
    this.fdefs.push(fn(this.k + name, name));
  }
  out(body, o = {}) {
    const anim = this.css.length ? '<style>' + this.css.join('') +
      '@media (prefers-reduced-motion: reduce){[class^="' + this.k + '"],[class*=" ' + this.k + '"]{animation:none!important}}</style>' : '';
    const paper = o.paper === false ? '' : '§X§<rect width="1600" height="1200" fill="#fff" filter="url(#' + this.k + 'paper)" pointer-events="none"/>§/X§';
    if (o.paper !== false) this.useFilter('paper');
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 1200" role="img" aria-label="' + this.label + '">' +
      '<defs>' + this.defs.join('') + '§X§' + this.fdefs.join('') + '§/X§</defs>' + anim + body + paper + '</svg>';
  }
}
function stopStr(stops) {
  return stops.map(s => '<stop offset="' + s[0] + '" stop-color="' + s[1] + '"' + (s[2] !== undefined && s[2] !== 1 ? ' stop-opacity="' + s[2] + '"' : '') + '/>').join('');
}

// ───── フィルター（水彩・ガッシュ） ─────
const FILTERS = {
  // 人物・もの: 縁のゆらぎ + 顔料のむら + 縁にたまる色（にじみの縁）
  wc: (id, name) => {
    const s = (name.length * 7 + (parseInt(name.slice(2)) || 0) * 13) % 97 + 1;
    return '<filter id="' + id + '" x="-4%" y="-4%" width="108%" height="108%" color-interpolation-filters="sRGB">' +
      '<feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="' + s + '" result="t"/>' +
      '<feDisplacementMap in="SourceGraphic" in2="t" scale="7" xChannelSelector="R" yChannelSelector="G" result="d"/>' +
      '<feTurbulence type="fractalNoise" baseFrequency="0.03" numOctaves="4" seed="' + (s + 5) + '" result="n"/>' +
      '<feColorMatrix in="n" type="matrix" values="1 0 0 0 0 1 0 0 0 0 1 0 0 0 0 0 0 0 0 1" result="ng"/>' +
      '<feComposite in="d" in2="ng" operator="arithmetic" k1="0.5" k2="0.78" k3="0" k4="0" result="m"/>' +
      '<feGaussianBlur in="d" stdDeviation="2.5" result="b"/>' +
      '<feComposite in="d" in2="b" operator="out" result="r"/>' +
      '<feColorMatrix in="r" type="matrix" values="0.55 0 0 0 0 0 0.52 0 0 0 0 0 0.6 0 0 0 0 0 0.9 0" result="rd"/>' +
      '<feMerge><feMergeNode in="m"/><feMergeNode in="rd"/></feMerge></filter>';
  },
  // 人物用（やわらかめ）
  wcs: (id, name) => {
    const s = (parseInt(name.slice(3)) || 0) * 19 + 2;
    return '<filter id="' + id + '" x="-4%" y="-4%" width="108%" height="108%" color-interpolation-filters="sRGB">' +
      '<feTurbulence type="fractalNoise" baseFrequency="0.04" numOctaves="2" seed="' + s + '" result="t"/>' +
      '<feDisplacementMap in="SourceGraphic" in2="t" scale="5" xChannelSelector="R" yChannelSelector="G" result="d"/>' +
      '<feTurbulence type="fractalNoise" baseFrequency="0.022" numOctaves="3" seed="' + (s + 5) + '" result="n"/>' +
      '<feColorMatrix in="n" type="matrix" values="1 0 0 0 0 1 0 0 0 0 1 0 0 0 0 0 0 0 0 1" result="ng"/>' +
      '<feComposite in="d" in2="ng" operator="arithmetic" k1="0.42" k2="0.8" k3="0" k4="0" result="m"/>' +
      '<feGaussianBlur in="d" stdDeviation="2" result="b"/>' +
      '<feComposite in="d" in2="b" operator="out" result="r"/>' +
      '<feColorMatrix in="r" type="matrix" values="0.5 0 0 0 0 0 0.45 0 0 0 0 0 0.55 0 0 0 0 0 0.9 0" result="rd"/>' +
      '<feMerge><feMergeNode in="m"/><feMergeNode in="rd"/></feMerge></filter>';
  },
  // ふちだけ ゆらす（月など）
  edge: (id, name) => '<filter id="' + id + '" x="-3%" y="-3%" width="106%" height="106%"><feTurbulence type="fractalNoise" baseFrequency="0.03" numOctaves="2" seed="' + ((parseInt(name.slice(4)) || 1) * 7) + '" result="t"/><feDisplacementMap in="SourceGraphic" in2="t" scale="7" xChannelSelector="R" yChannelSelector="G"/></filter>',
  // 背景の大きな にじみ（空・山・霧）
  wash: (id, name) => {
    const s = (parseInt(name.slice(4)) || 0) * 17 + 3;
    return '<filter id="' + id + '" x="-2%" y="-2%" width="104%" height="104%" color-interpolation-filters="sRGB">' +
      '<feTurbulence type="fractalNoise" baseFrequency="0.009 0.014" numOctaves="3" seed="' + s + '" result="t"/>' +
      '<feDisplacementMap in="SourceGraphic" in2="t" scale="60" xChannelSelector="R" yChannelSelector="G" result="d"/>' +
      '<feGaussianBlur in="d" stdDeviation="3" result="b"/>' +
      '<feTurbulence type="fractalNoise" baseFrequency="0.02" numOctaves="3" seed="' + (s + 9) + '" result="n"/>' +
      '<feColorMatrix in="n" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 -1.1 0 0 0 1.45" result="na"/>' +
      '<feComposite in="b" in2="na" operator="in"/></filter>';
  },
  // ぼかし（遠景・霧・光）
  soft: (id, name) => {
    const v = parseInt(name.slice(4)) || 6;
    return '<filter id="' + id + '" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="' + v + '"/></filter>';
  },
  // かすれ（ドライブラシ）: 草・竹の葉・すすき
  dry: (id, name) => {
    const s = (parseInt(name.slice(3)) || 0) * 11 + 4;
    return '<filter id="' + id + '" x="-5%" y="-5%" width="110%" height="110%" color-interpolation-filters="sRGB">' +
      '<feTurbulence type="fractalNoise" baseFrequency="0.03" numOctaves="2" seed="' + s + '" result="t"/>' +
      '<feDisplacementMap in="SourceGraphic" in2="t" scale="5" xChannelSelector="R" yChannelSelector="G" result="d"/>' +
      '<feTurbulence type="fractalNoise" baseFrequency="0.09 0.5" numOctaves="2" seed="' + (s + 2) + '" result="n"/>' +
      '<feColorMatrix in="n" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 -3 0 0 0 2.35" result="na"/>' +
      '<feComposite in="d" in2="na" operator="in"/></filter>';
  },
  // 紙のざらつき + 大きなしみ（最前面・動かないレイヤー）
  paper: (id) => '<filter id="' + id + '" x="0" y="0" width="1600" height="1200" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">' +
    '<feTurbulence type="fractalNoise" baseFrequency="0.22" numOctaves="3" seed="7" result="f"/>' +
    '<feColorMatrix in="f" type="matrix" values="0 0 0 0 0.42 0 0 0 0 0.36 0 0 0 0 0.3 -1.3 0 0 0 0.78" result="fa"/>' +
    '<feTurbulence type="fractalNoise" baseFrequency="0.006" numOctaves="3" seed="21" result="c"/>' +
    '<feColorMatrix in="c" type="matrix" values="0 0 0 0 0.62 0 0 0 0 0.5 0 0 0 0 0.36 -0.9 0 0 0 0.58" result="ca"/>' +
    '<feMerge><feMergeNode in="ca"/><feMergeNode in="fa"/></feMerge>' +
    '<feComponentTransfer><feFuncA type="linear" slope="0.42"/></feComponentTransfer></filter>',
};

// 同じ形を すこしずつ ずらして うすく かさねる（重ね塗り）
function glaze(d, color, op, n, R, spread = 4, extra = {}) {
  let s = '';
  for (let i = 0; i < n; i++) {
    const dx = (R() - 0.5) * 2 * spread, dy = (R() - 0.5) * 2 * spread;
    s += '<path d="' + d + '" fill="' + color + '" opacity="' + op + '"' + (i ? ' transform="translate(' + n1(dx) + ' ' + n1(dy) + ')"' : '') + attrs(extra) + '/>';
  }
  return s;
}

module.exports = { rng, n1, n0, closed, open, blobPts, blob, wob, attrs, path, circ, ell, g, tr, stroke, mix, jitter, hex, toHex, Page, glaze, FILTERS };
