// かぐやひめの 絵の部品（たけやぶ・つきの ひとたち・はごろも・おくりもの・えんがわ）
'use strict';
const B = require('../../../tools/paint/base'), L = require('../../../tools/paint/land'), F = require('../../../tools/paint/folk');
const { n, mix, dark, light, smooth, ell, box, taper, blob, P, LN, op, bl, at, solid, clip, soft, fold, ground, lg, rg, e, pv, rng, sway, strands, S, T } = B;

// ---------------------------------------------------------------- ひと
const crescent = (x, y, s) => at(x, y, s, solid('M0 -26A26 26 0 1 0 24 10A20 20 0 1 1 0 -26Z', '#f6d25a', { s: 6, hi: '#fffbd8' }));
const pin = () => crescent(-6, -84, 0.92) + [0, 1, 2].map(i => solid(ell(62 + i * 4, -74 + i * 15, 5.4), ['#f6d25a', '#e8788a', '#fff2c8'][i], { s: 3 })).join('');
const jii = (x, y, s, o = {}) => F.person('jii', x, y, s, { robe: '#4f78a6', pat: 'kasuri', patc: '#dfe8ee', gap: 46, obi: '#d9b04c', trim: '#e8e4d4', hair: 'tufts', beard: 'full', expr: 'gentle', ...o });
const baa = (x, y, s, o = {}) => F.person('baa', x, y, s, { robe: '#8a68a8', pat: 'plum', patc: '#f3e2f2', gap: 58, obi: '#d9b04c', trim: '#f1e4ec', hair: 'bun', expr: 'gentle', ...o });
const HIME = { build: 'lady', robe: '#ec94ae', pat: 'sakura', patc: '#fdedf0', gap: 72, trim: '#fff4ee', layers: ['#8cc8a8', '#f8e0a0', '#c0a8e4'], obi: '#b79ae0', obi2: '#f3dc8c', hair: 'hime', trail: true, wide: 1.4, cuff: '#c8b0ea' };
const hime = (x, y, s, o = {}) => F.person('hime', x, y, s, { ...HIME, crown: pin(), expr: 'smile', ...o });
const child = (x, y, s, o = {}) => F.person('hime', x, y, s, { build: 'child', robe: '#ec94ae', pat: 'sakura', patc: '#fdedf0', gap: 50, trim: '#fff4ee', obi: '#b79ae0', hair: 'okappa', hairc: '#2c2230', skin: '#fbdcc4', crown: at(0, 6, 0.8, crescent(0, -90, 0.9)), expr: 'happy', ...o });
// おくるみの あかちゃん
const okurumi = () => `<g transform="rotate(-24)">` + solid('M-96 -20C-104 -66 -60 -82 -20 -78C40 -74 104 -50 112 -14C108 26 40 38 -20 36C-66 34 -92 16 -96 -20Z', '#f3b4c4', { s: 14, in: [[20, -40], [60, -20], [10, 10], [70, 8], [36, -8]].map(p => [0, 1, 2, 3, 4].map(i => P(ell(p[0] + Math.cos(i * 1.257) * 6, p[1] + Math.sin(i * 1.257) * 6, 4.4), '#fff0ee')).join('')).join('') + fold([[0, -70], [20, -20], [-6, 30]], 8, '#b8607c') + fold([[50, -60], [60, -10], [40, 28]], 7, '#b8607c') }) + '</g>' +
  at(-66, -6, 0.5, F.head({ hair: 'okappa', hairc: '#2c2230', expr: 'calm', skin: '#fbdcc4', crown: at(0, 6, 0.8, crescent(0, -90, 0.9)) }, 'child'));
const noble = (i, x, y, s, o = {}) => F.person('kizoku', x, y, s, { build: 'man', robe: ['#3f5fa8', '#3f8a5c', '#c8743a'][i], pants: ['#d8dcea', '#e6e0c8', '#f0dcc0'][i], obi: '#f0e4c8', trim: '#f6f0e4', hair: 'topknot', crown: F.eboshi(), pose: 'hold', ...o });
const gift = i => [ // まきもの・おりばこ・たま
  () => at(0, -104, 1, solid(box(-62, -17, 124, 34), '#f3e6c4', { s: 9 }) + [-1, 1].map(k => solid(box(k * 66 - 8, -22, 16, 44), '#b8703c', { s: 5 })).join('') + solid(box(-10, -18, 20, 36), '#c8483e', { s: 4 })),
  () => at(0, -110, 1, solid(box(-52, -36, 104, 72), '#cf4a42', { s: 10, in: P(box(-9, -40, 18, 80), '#f0c654') + P(box(-56, -9, 112, 18), '#f0c654') }) + [-1, 1].map(k => solid(`M0 -34C${k * 12} -60 ${k * 40} -62 ${k * 42} -46C${k * 40} -34 ${k * 16} -32 0 -34Z`, '#f0c654', { s: 5 })).join('')),
  () => at(0, -114, 1, soft(ell(0, 0, 70), '#dff6ff', 0.7, 12) + solid(ell(0, 0, 38), '#a8dcec', { s: 15, hi: '#ffffff', lo: '#5f8fc4' }) + P(ell(-13, -14, 9, 7), '#fff', op(0.9))),
][i]();
// つきの ひと（ふたつわの かみと はごろも）
const loops = () => [-1, 1].map(k => LN(`M${k * 16} -92C${k * 10} -140 ${k * 56} -150 ${k * 56} -118C${k * 54} -98 ${k * 34} -92 ${k * 20} -92`, '#2c2230', 17) + LN(`M${k * 18} -98C${k * 16} -136 ${k * 48} -142 ${k * 50} -118`, '#7a6888', 4, op(0.6))).join('') + solid(ell(0, -100, 12), '#f6d25a', { s: 5, hi: '#fffbd8' });
const robeOfWind = (c = '#fdf3d8', k = 1) => { let g = ''; for (const m of [-1, 1]) g += soft(taper([[m * 40, -250], [m * 170, -300], [m * 210, -170], [m * 150, -40], [m * 230, 40]], 40, { a: 0.5, b: 0.2 }), c, 0.5 * k, 2) + P(taper([[m * 40, -256], [m * 168, -308], [m * 212, -172], [m * 154, -44], [m * 236, 34]], 9), '#fffdf0', op(0.8 * k)) + P(taper([[m * 44, -240], [m * 156, -282], [m * 194, -168], [m * 136, -40], [m * 206, 50]], 6), '#c8b4ec', op(0.7 * k)); return g + soft('M-60 -262Q0 -390 60 -262Q0 -330 -60 -262Z', c, 0.6 * k, 2); };
const tennyo = (i, x, y, s, o = {}) => F.person('tennyo', x, y, s, { build: 'lady', robe: ['#e8e2f8', '#f8e6b4', '#dcf0ec'][i], trim: '#fff', layers: ['#c8b4ec', '#f6c8d4'], obi: ['#c0a4e4', '#e0a848', '#8cc4c0'][i], hair: 'tied', hairc: '#2c2230', crown: loops(), trail: true, wide: 1.3, cuff: '#fff6dc', behind: robeOfWind(), shadow: false, expr: 'gentle', pose: 'pray', ...o });

// ---------------------------------------------------------------- たけ
const BC = { day: ['#3f7a4c', '#6aa65c', '#b0d484'], eve: ['#2f5f4a', '#4f8a5a', '#98bc78'], night: ['#1f4552', '#33686a', '#6fa090'], far: ['#7fae88', '#98c098', '#c4dcb0'] };
function leaves(x, y, s, seed, c, flip) { const R = rng(seed); let g = ''; for (let i = 0; i < 9; i++) { const a = -0.5 + i * 0.2 + R.pm(0.16), l = R.in(66, 118), x0 = i * 10; g += solid(taper([[x0, i * 3], [x0 + Math.cos(a) * l * 0.5, i * 3 + Math.sin(a) * l * 0.5 + 4], [x0 + Math.cos(a) * l, i * 3 + Math.sin(a) * l + 12]], 17, { a: 0.4, b: 0 }), R.pick([c[0], c[1], c[1], mix(c[1], c[2], 0.5)]), { s: 5, e: 0.2 }); } return at(x, y, 1, `<g transform="scale(${flip ? -s : s} ${s})">${P(taper([[-8, -4], [46, 10], [96, 32]], 5), c[0])}${g}</g>`); }
function culm(x, y0, y1, w, c, seed, o = {}) { // y0=上 y1=下
  const R = rng(seed), k = Math.max(2, Math.round((y1 - y0) / (w * 3.4))), H = (y1 - y0) / k, tilt = o.tilt || 0; let s = '';
  for (let i = 0; i < k; i++) { const a = y0 + i * H, b = a + H, X = x + tilt * (1 - i / k); const d = `M${n(X - w / 2)} ${n(a + 4)}Q${n(X - w * 0.44)} ${n((a + b) / 2)} ${n(X - w / 2)} ${n(b - 3)}Q${n(X)} ${n(b + w * 0.12)} ${n(X + w / 2)} ${n(b - 3)}Q${n(X + w * 0.44)} ${n((a + b) / 2)} ${n(X + w / 2)} ${n(a + 4)}Q${n(X)} ${n(a + w * 0.16)} ${n(X - w / 2)} ${n(a + 4)}Z`;
    s += solid(d, c[1], { s: w * 0.34, dy: 0.1, dx: 0.9, hi: c[2], lo: c[0], in: strands(Array.from({ length: Math.round(w / 6) }, () => { const u = R.pm(w * 0.4); return [[X + u, a + 10], [X + u + R.pm(2), (a + b) / 2], [X + u, b - 10]]; }), Math.max(1.6, w * 0.05), R.pick([c[0], c[2]]), 0.35) }) + P(taper([[X - w * 0.56, b - 1], [X, b + w * 0.12], [X + w * 0.56, b - 1]], Math.max(3, w * 0.13), { a: 0.8, b: 0.8 }), c[2]) + P(taper([[X - w * 0.5, b + w * 0.07], [X, b + w * 0.2], [X + w * 0.5, b + w * 0.07]], Math.max(2, w * 0.08), { a: 0.6, b: 0.6 }), c[0]); }
  if (o.leaf !== false) for (let i = 1; i < k; i++) if (R() < (o.lf || 0.5)) s += leaves(x + tilt * (1 - i / k) + (i % 2 ? w * 0.4 : -w * 0.4), y0 + i * H, (o.ls || 0.8) * R.in(0.8, 1.2), seed * 7 + i, c, i % 2 === 0);
  return s;
}
// たけやぶの おく：とおいほど うすい
function grove(kind = 'day', o = {}) {
  const R = rng(o.seed || 3), mist = { day: '#e6f0cc', eve: '#f0dca0', night: '#33506c' }[kind], C = BC[kind], y = o.y || 780; let s = '';
  [[26, 13, 0.62], [17, 20, 0.36], [10, 32, 0.12]].forEach((q, j) => { const c = C.map(v => mix(v, mist, q[2])); for (let i = 0; i < q[0]; i++) s += culm(-30 + (i + R.in(0.2, 0.8)) * 1660 / q[0], -30, y - 20 + j * 24 + R.pm(12), q[1] * R.in(0.8, 1.2), c, i * 13 + j * 100 + 1, { ls: 0.4 + j * 0.2, lf: 0.35, tilt: R.pm(26) }); s += soft(box(0, y - 300 + j * 40, 1600, 330), mist, 0.3 - j * 0.07, 34); });
  // 上の しげり
  const cs = []; for (let i = 0; i < 18; i++) cs.push([R() * 1600, R.in(-50, 90), R.in(60, 120)]); return s + T.foliage(cs, [C[0], mix(C[0], C[1], 0.5), C[1], mix(C[1], C[2], 0.5), C[2]], 5, { size: 12, den: 0.5 });
}
// ひかる たけ（きりくちに おんなのこ）
function hikaru(x, y0, y1, w) { return soft(box(x - w * 0.8, y0, w * 1.6, y1 - y0), '#fff3a8', 0.6, 34) + culm(x, y0, y1, w, ['#b0b04a', '#e6e084', '#fffbd0'], 4, { leaf: false }); }

// ---------------------------------------------------------------- よるの けしき・えんがわ
function nightland(o = {}) {
  let g = L.sky('night', { seed: o.seed || 3, stars: o.stars || 120, moon: o.moon });
  g += S.range([[-60, 660], [140, 560], [330, 500], [520, 590], [760, 540], [980, 610], [1220, 520], [1430, 580], [1660, 640]], 740, '#34457c', { seed: o.seed || 5, mist: '#7480b4', haze: 0.8 }).split(light('#34457c', 0.4)).join('#4c5e98') + S.woods(736, { pal: T.LEAF.nightfar, mist: '#5f6ea4', seed: 4 });
  return g + S.meadow([[-60, 748], [400, 736], [900, 752], [1660, 738]], { pal: 'night', seed: o.seed || 6, k: 2600 });
}
function engawa(y, c = '#6f4c3c') { let s = L.beam(-20, y, 1640, 34, light(c, 0.1), 5); const H = 1210 - y - 34; for (let i = 0; i < 5; i++) { const a = y + 34 + H * Math.pow(i / 5, 1.3), b = y + 34 + H * Math.pow((i + 1) / 5, 1.3); s += L.beam(-20, a, 1640, b - a + 2, mix(c, '#3a2838', (i % 2) * 0.12), i + 9); } return s; }
const susukiN = (x, y, s, seed) => L.susuki(x, y, s, { seed, pal: ['#3f5a6c', '#5a7480', '#7f9498'], ear: ['#dfe2ee', '#b8c0dc', '#f6f4f0'] });
const dango = (x, y, s) => at(x, y, s, ground(130, 18) + solid('M-60 -76L-44 0L44 0L60 -76Z', '#c99b68', { s: 9 }) + solid(ell(0, -84, 116, 18), '#dcb27c', { s: 7 }) + [[-54, -110], [0, -106], [54, -110], [-28, -148], [28, -148], [0, -186]].map(p => solid(ell(p[0], p[1], 29), '#fbf6ea', { s: 12, lo: '#a8a4b8' })).join(''));
const kago = (x, y, s) => { const c = '#c9a05e'; let w = ''; for (let i = 0; i < 6; i++) w += P(taper([[-80, -78 + i * 14], [0, -66 + i * 14], [80, -78 + i * 14]], 5, { a: 1, b: 1 }), '#8f6832', op(0.6)); for (let i = -5; i <= 5; i++) w += P(taper([[i * 14, -84], [i * 13, -40], [i * 11, 6]], 5, { a: 1, b: 1 }), i % 2 ? '#8f6832' : '#ecd292', op(0.55)); return at(x, y, s, ground(84, 14) + LN('M-60 -78C-50 -168 50 -168 60 -78', '#a67c40', 9) + solid('M-76 -80L-56 0Q0 12 56 0L76 -80Z', c, { s: 13, in: w }) + solid(ell(0, -80, 77, 14), '#8f6832', { s: 5 }) + LN(ell(0, -80, 77, 14), '#e6cb8c', 6)); };
function ajisai(x, y, s, seed) { const R = rng(seed); let g = T.foliage([[-60, -40, 50], [50, -46, 54], [0, -20, 56]], T.LEAF.bush, seed, { size: 13 }); [[-46, -76, 50, '#8fa4e4'], [44, -84, 54, '#b79ae0'], [0, -36, 46, '#a8b8f0']].forEach(q => { g += soft(ell(q[0], q[1], q[2], q[2] * 0.8), dark(q[3], 0.4), 0.9, 3); for (let i = 0; i < 40; i++) { const a = R() * 6.28, r = Math.sqrt(R()); const X = q[0] + Math.cos(a) * q[2] * r, Y = q[1] + Math.sin(a) * q[2] * 0.78 * r, c = light(q[3], R() * 0.6 - (Y - q[1]) / 140); g += [0, 1, 2, 3].map(j => P(ell(X + Math.cos(j * 1.57 + 0.6) * 5, Y + Math.sin(j * 1.57 + 0.6) * 5, 5), c)).join('') + P(ell(X, Y, 1.8), '#fff8d8'); } }); return at(x, y, s, g); }
const dim = (s, k = 0.3) => L.tone(s, '#98a4e0', k, [...L.LAMP, '#f6d25a', '#fffbd8']);
module.exports = { jii, baa, hime, child, okurumi, noble, gift, tennyo, robeOfWind, culm, leaves, BC, grove, hikaru, nightland, engawa, susukiN, dango, kago, ajisai, dim, pin };
