// ももたろう — お手本の絵を組み立てる道具（ビルド時に node で動く。アプリは読まない）
// ここで作る SVG は「下絵」。paint.js が筆あとで塗りなおすので、重さは気にしなくてよい。
'use strict';

// ---------------------------------------------------------------- 乱数・数
function rng(seed) {
  let a = seed >>> 0 || 1;
  const r = () => {
    a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  r.in = (p, q) => p + (q - p) * r();
  r.pm = s => (r() * 2 - 1) * s;
  r.pick = a2 => a2[Math.floor(r() * a2.length)];
  return r;
}
const n = v => { const x = Math.round(v * 10) / 10; return Object.is(x, -0) ? 0 : x; };

// ---------------------------------------------------------------- 色
const hex = c => [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16));
const toHex = a => '#' + a.map(v => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, '0')).join('');
const mix = (a, b, t) => { const p = hex(a), q = hex(b); return toHex(p.map((v, i) => v + (q[i] - v) * t)); };
// かげは 青むらさきへ、ひかりは クリームへ ずらす（黒や白をまぜるだけだと 絵の具に見えない）
const dark = (c, t = 0.35) => mix(mix(c, '#5a3f66', t * 0.55), '#3a2530', t * 0.5);
const light = (c, t = 0.4) => mix(c, '#fff3d8', t);

// ---------------------------------------------------------------- 線と形
function smooth(p, closed) {
  const m = p.length, P = i => closed ? p[(i + m) % m] : p[Math.max(0, Math.min(m - 1, i))];
  let d = 'M' + n(p[0][0]) + ' ' + n(p[0][1]);
  for (let i = 0; i < (closed ? m : m - 1); i++) {
    const a = P(i - 1), b = P(i), c = P(i + 1), e = P(i + 2);
    d += 'C' + n(b[0] + (c[0] - a[0]) / 6) + ' ' + n(b[1] + (c[1] - a[1]) / 6) + ' ' + n(c[0] - (e[0] - b[0]) / 6) + ' ' + n(c[1] - (e[1] - b[1]) / 6) + ' ' + n(c[0]) + ' ' + n(c[1]);
  }
  return d + (closed ? 'Z' : '');
}
const ell = (cx, cy, rx, ry = rx) => `M${n(cx - rx)} ${n(cy)}a${n(rx)} ${n(ry)} 0 1 1 ${n(rx * 2)} 0a${n(rx)} ${n(ry)} 0 1 1 ${n(-rx * 2)} 0Z`;
const box = (x, y, w, h) => `M${n(x)} ${n(y)}h${n(w)}v${n(h)}h${n(-w)}Z`;
// いびつな丸
function blob(cx, cy, rx, ry, R, jit = 0.12, k = 11) {
  const p = [], ph = R() * 6.28;
  for (let i = 0; i < k; i++) { const a = ph + i / k * 6.283, s = 1 + R.pm(jit); p.push([cx + Math.cos(a) * rx * s, cy + Math.sin(a) * ry * s]); }
  return smooth(p, true);
}
// 筆の はらい（まんなかが太く 先が細い）。p: 中心線の点
function taper(p, w, o = {}) {
  const a = o.a === undefined ? 0.1 : o.a, b = o.b === undefined ? 0.05 : o.b, L = [], R = [], k = 9;
  const at = t => { const u = t * (p.length - 1), i = Math.min(p.length - 2, Math.floor(u)), f = u - i, q = j => p[Math.max(0, Math.min(p.length - 1, j))], g = c => 0.5 * (2 * q(i)[c] + (q(i + 1)[c] - q(i - 1)[c]) * f + (2 * q(i - 1)[c] - 5 * q(i)[c] + 4 * q(i + 1)[c] - q(i + 2)[c]) * f * f + (3 * q(i)[c] - q(i - 1)[c] - 3 * q(i + 1)[c] + q(i + 2)[c]) * f * f * f); return [g(0), g(1)]; };
  for (let i = 0; i <= k; i++) {
    const t = i / k, c = at(t), c0 = at(Math.max(0, t - 0.04)), c1 = at(Math.min(1, t + 0.04));
    let dx = c1[0] - c0[0], dy = c1[1] - c0[1]; const l = Math.hypot(dx, dy) || 1; dx /= l; dy /= l;
    const pf = t < 0.5 ? a + (1 - a) * Math.sin(t * Math.PI) : b + (1 - b) * Math.sin(t * Math.PI), h = w / 2 * pf;
    L.push([c[0] - dy * h, c[1] + dx * h]); R.unshift([c[0] + dy * h, c[1] - dx * h]);
  }
  return smooth(L.concat(R), true);
}

// ---------------------------------------------------------------- 要素
let uid = 0;
const id = () => 'c' + (++uid);
const P = (d, fill, x = '') => `<path d="${d}" fill="${fill}"${x}/>`;
const LN = (d, c, w, x = '') => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${n(w)}" stroke-linecap="round" stroke-linejoin="round"${x}/>`;
const op = v => ` opacity="${n(v * 100) / 100}"`;
const bl = v => ` filter="url(#b${v})"`;
const G = (inner, x = '') => `<g${x}>${inner}</g>`;
const at = (x, y, s, inner, r) => `<g transform="translate(${n(x)} ${n(y)})${r ? ' rotate(' + n(r) + ')' : ''} scale(${s})">${inner}</g>`;

const BLURS = [1, 2, 3, 5, 8, 12, 20, 34, 60];
const near = v => BLURS.reduce((a, b) => Math.abs(b - v) < Math.abs(a - v) ? b : a);
function defs() {
  return '<defs>' + BLURS.map(v => `<filter id="b${v}" x="-60%" y="-60%" width="220%" height="220%" color-interpolation-filters="sRGB"><feGaussianBlur stdDeviation="${v}"/></filter>`).join('') +
    // くも・もや・よごれ用の ノイズ
    [[1, 0.0035, 0.011], [2, 0.009, 0.02], [3, 0.03, 0.03], [4, 0.004, 0.05]].map(f => `<filter id="n${f[0]}" x="0" y="0" width="100%" height="100%" color-interpolation-filters="sRGB"><feTurbulence type="fractalNoise" baseFrequency="${f[1]} ${f[2]}" numOctaves="5" seed="${f[0] * 7}" result="t"/><feColorMatrix in="t" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 4.2 0 0 0 -1.9" result="a"/><feComposite in="SourceGraphic" in2="a" operator="in"/></filter>`).join('') + '</defs>';
}

/* 立体の塗り（輪郭線なし）: 地の色 + 左上の光 + 右下のかげ + ふちの にじみ
 *  o: s=かげの幅, lo/hi=色, k=かげの濃さ, h=光の濃さ, e=ふちの濃さ, in=内側に描きたす物 */
const BIG = 'M-2600-2600h5200v5200h-5200Z';
function solid(d, base, o = {}) {
  const c = id(), s = o.s || 14, lo = o.lo || dark(base, 0.42), hi = o.hi || light(base, 0.6), dx = o.dx === undefined ? 0.62 : o.dx, dy = o.dy === undefined ? 0.8 : o.dy;
  const b = near(s * 0.62);
  return `<clipPath id="${c}"><path d="${d}"/></clipPath><g clip-path="url(#${c})">` + P(d, base) +
    `<path d="${BIG}${d}" fill-rule="evenodd" fill="${hi}" transform="translate(${n(s * dx * 0.8)} ${n(s * dy * 0.8)})"${op(o.h === undefined ? 0.62 : o.h)}${bl(b)}/>` +
    `<path d="${BIG}${d}" fill-rule="evenodd" fill="${lo}" transform="translate(${n(-s * dx)} ${n(-s * dy)})"${op(o.k === undefined ? 0.72 : o.k)}${bl(b)}/>` +
    (o.in || '') +
    (o.e === 0 ? '' : LN(d, dark(base, 0.62), o.ew || 3.2, op(o.e === undefined ? 0.42 : o.e) + bl(1))) + '</g>';
}
// 形の中だけに描く
function clip(d, inner) { const c = id(); return `<clipPath id="${c}"><path d="${d}"/></clipPath><g clip-path="url(#${c})">${inner}</g>`; }
const soft = (d, c, o, b) => P(d, c, op(o) + bl(b));
// ぬのの しわ
const fold = (p, w, c, o = 0.5) => P(taper(p, w), c, op(o) + bl(1));
// 地面に おちる かげ
const ground = (rx, ry) => soft(ell(4, 0, rx, ry || rx * 0.17), '#35452f', 0.42, 8) + soft(ell(2, -1, rx * 0.66, (ry || rx * 0.17) * 0.6), '#2e3a2a', 0.4, 3);

let grads = '';
function lg(st, x1 = 0, y1 = 0, x2 = 0, y2 = 1) { const i = id(); grads += `<linearGradient id="${i}" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}">` + stops(st) + '</linearGradient>'; return `url(#${i})`; }
function rg(st, cx = 0.5, cy = 0.5, r = 0.5) { const i = id(); grads += `<radialGradient id="${i}" cx="${cx}" cy="${cy}" r="${r}">` + stops(st) + '</radialGradient>'; return `url(#${i})`; }
const stops = st => st.map(s => `<stop offset="${s[0]}" stop-color="${s[1]}"${s[2] === undefined ? '' : ` stop-opacity="${s[2]}"`}/>`).join('');

// ---------------------------------------------------------------- うごく部品（anim.js の めじるし）
function part(name, x, y, s, o, inner) {
  o = o || {};
  const t = `translate(${n(x)} ${n(y)}) scale(${o.flip ? -s : s} ${s})` + (o.rotate ? ` rotate(${o.rotate})` : '');
  return `<g class="${name}" transform="${t}"${o.paint ? ` data-paint="${o.paint}"` : ''}><g class="in">${o.tap ? '<g class="tap">' + inner + '</g>' : inner}</g></g>`;
}
const e = (name, x, y, s, o, inner) => part('e e-' + name, x, y, s, o, inner);
const pv = (cls, x, y, inner) => `<g class="${cls}" style="transform-origin:${n(x)}px ${n(y)}px">${inner}</g>`;

function begin() { uid = 0; grads = ''; }
function page(label, inner) {
  return `<svg viewBox="0 0 1600 1200" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${label}">${defs()}<defs>${grads}</defs>${inner}</svg>`;
}

module.exports = { rng, n, mix, dark, light, smooth, ell, box, blob, taper, P, LN, op, bl, G, at, solid, clip, soft, fold, ground, lg, rg, part, e, pv, begin, page };
