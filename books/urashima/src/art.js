// うらしまたろうの 絵の部品（かめ・さかな・さんご・りゅうぐうじょう・はまべ・うみの なか）
'use strict';
const B = require('../../../tools/paint/base'), L = require('../../../tools/paint/land'), F = require('../../../tools/paint/folk');
const { n, mix, dark, light, smooth, ell, box, taper, blob, P, LN, op, bl, at, solid, clip, soft, fold, ground, lg, rg, e, pv, rng, spot, sway, strands, S, T } = B;

// ---------------------------------------------------------------- ひと
const TARO = { build: 'man', robe: '#3566a4', pat: 'wave', patc: '#cfe2ee', gap: 48, trim: '#e9eef0', obi: '#d98a3c', legs: 'short', hair: 'topknot', barefoot: true };
const taro = (x, y, s, o = {}) => F.person('taro', x, y, s, { ...TARO, ...o });
const crown = () => { let g = ''; for (const u of [-1, -0.5, 0, 0.5, 1]) { const x = u * 48, h = 40 - Math.abs(u) * 14; g += solid(`M${x - 13} -96L${x} ${-100 - h}L${x + 13} -96Z`, '#e8b948', { s: 6, hi: '#fff2b0' }) + solid(ell(x, -102 - h, 6.5), u ? '#e8788a' : '#5fb8b0', { s: 4, hi: '#fff' }); } g += solid('M-66 -84Q0 -108 66 -84L62 -102Q0 -124 -62 -102Z', '#e8b948', { s: 6, hi: '#fff2b0' }); for (const k of [-1, 1]) g += [0, 1, 2].map(i => solid(ell(k * (74 + i * 3), -66 + i * 17, 6), ['#e8b948', '#e8788a', '#e8b948'][i], { s: 4 })).join(''); return g; };
// はごろものような うすい ひれ
const veil = '';
const hime = (x, y, s, o = {}) => F.person('hime', x, y, s, { build: 'lady', robe: '#ea8fae', pat: 'sakura', patc: '#fdeaf0', gap: 66, trim: '#fff2ea', layers: ['#7fc4ae', '#f6dc9a', '#b9a0dc'], obi: '#e6b548', hair: 'hime', trail: true, wide: 1.4, cuff: '#a9dccb', crown: crown(), ...o });
const KIDS = [{ robe: '#e0a43c', pat: 'dots', patc: '#fff4d8', hair: 'okappa', knot: '#d9483c' }, { robe: '#cf5a50', pat: 'kasuri', patc: '#ffe4d8', hair: 'topknot' }, { robe: '#5f9f6c', pat: 'plum', patc: '#eaf6e0', hair: 'okappa', bow: '#e8788a' }];
const kid = (i, x, y, s, o = {}) => F.person('kid' + i, x, y, s, { build: 'child', legs: 'short', obi: '#8a5c3c', barefoot: true, ...KIDS[i - 1], ...o });
const rod = () => `<g transform="rotate(50)">${P(taper([[-6, 60], [0, -160], [26, -380]], 11, { a: 0.9, b: 0.2 }), '#a9743f')}${P(taper([[-3, 60], [2, -160], [26, -380]], 4), '#dcb878')}</g>` + `<g transform="rotate(50) translate(26 -380) rotate(-16)">${LN('M0 0C10 60 -4 130 4 200', '#f7f5ec', 2.4, op(0.95))}${solid(ell(4, 208, 8, 10), '#d9483c', { s: 4 })}</g>`;
const creel = () => at(0, 66, 0.9, LN('M-26 -60Q0 -96 26 -60', '#8a6238', 6) + solid('M-34 -62C-52 -30 -50 14 -28 22L28 22C50 14 52 -30 34 -62Z', '#c99b58', { s: 12, in: [-44, -26, -8, 10].map(v => P(taper([[-54, v], [0, v + 9], [54, v]], 5, { a: 1, b: 1 }), '#8f6832', op(0.6))).join('') + [-26, -9, 9, 26].map(v => P(taper([[v * 0.8, -62], [v * 1.3, -20], [v, 22]], 4), '#8f6832', op(0.5))).join('') }) + solid(ell(0, -62, 35, 9), '#8f6832', { s: 4 }));

// ---------------------------------------------------------------- かめ（右むき。基準=おなかの下の中央）
function kame(x, y, s, o = {}) {
  const SK = '#8fbf8a', SH = '#6f9a4a', ex = o.expr || 'smile', R = rng(6); let g = o.swim ? '' : o.sea ? '' : ground(190, 24);
  const skin = (d, q = {}) => solid(d, SK, { s: 12, lo: '#3f7a62', hi: '#dcf0c0', ...q });
  const spots = (cx, cy, rx, ry, k) => Array.from({ length: k }, () => { const a = R() * 6.28, r = Math.sqrt(R()); return P(blob(cx + Math.cos(a) * rx * r, cy + Math.sin(a) * ry * r, R.in(5, 10), R.in(4, 8), R, 0.3, 7), '#5f9a72', op(0.45)); }).join('');
  // うしろの ひれ・しっぽ
  g += pv('p-tail', -170, -44, skin('M-160 -58C-196 -56 -222 -40 -236 -22C-206 -20 -176 -24 -154 -34Z'));
  const back = o.swim ? 'M-120 -40C-160 -20 -206 18 -230 62C-190 70 -132 40 -92 -14Z' : 'M-140 -40C-168 -22 -176 -6 -168 4C-140 10 -104 4 -88 -14Z', frontF = o.swim ? 'M84 -44C62 6 14 74 -46 112C-14 132 70 98 126 26C142 0 140 -30 128 -48Z' : 'M88 -40C80 -20 84 -4 104 4C140 10 178 4 184 -8C168 -20 148 -34 136 -46Z';
  g += pv('p-fin p-finC', 100, -40, `<g transform="translate(46 -8)">${solid(o.swim ? frontF : frontF, dark(SK, 0.22), { s: 11, lo: '#2f6654' })}</g>`);
  g += pv('p-fin p-finB', -110, -34, skin(back, { in: spots(-160, 0, 60, 40, 9) }));
  // あたま
  let h = skin('M100 -70C140 -96 168 -116 178 -150L250 -120C236 -76 190 -36 118 -24Z', { in: spots(170, -78, 50, 40, 6) + soft('M110 -30C170 -40 220 -70 246 -116L256 -90C230 -40 170 -14 110 -10Z', '#f3f0c4', 0.6, 5) });
  h += skin('M170 -150C164 -206 210 -240 262 -236C318 -232 344 -196 338 -158C332 -122 290 -104 246 -106C204 -108 176 -124 170 -150Z', { s: 17, in: soft(ell(270, -122, 60, 22), '#f3f0c4', 0.7, 8) + spots(216, -206, 40, 22, 6) });
  h += soft(ell(262, -142, 17, 12), '#ee8f7c', 0.6, 5) + soft(ell(326, -146, 9, 8), '#ee8f7c', 0.4, 4);
  h += pv('p-eyes', 0, -178, ex === 'happy' ? [[250, -174, 17], [312, -176, 13]].map(q => P(taper([[q[0] - q[2], q[1] + 7], [q[0], q[1] - 9], [q[0] + q[2], q[1] + 7]], 7, { a: 0.4, b: 0.4 }), F.INK)).join('') : ex === 'sad' ? [[250, -174, 16], [312, -176, 12]].map(q => F.closed(q[0], q[1], q[2], 7)).join('') : [[250, -178, 15, 19], [312, -180, 11, 17]].map(q => P(ell(q[0], q[1], q[2], q[3]), F.INK) + soft(ell(q[0], q[1] + 8, q[2] * 0.6, 7), '#8a5a3c', 0.8, 1) + P(ell(q[0] - 3, q[1] - 7, q[2] * 0.38), '#fff') + P(ell(q[0] + 5, q[1] + 6, 2.4), '#fff')).join(''));
  if (ex === 'sad') h += P('M262 -160C272 -144 268 -134 260 -134C252 -134 250 -146 262 -160Z', '#bfe4f4');
  h += ex === 'open' || ex === 'happy' ? clip('M280 -142Q308 -134 330 -146C328 -118 290 -112 280 -142Z', P(box(270, -160, 80, 60), '#8e3431') + soft(ell(306, -118, 16, 10), '#ef8b80', 1, 1)) : P(taper(ex === 'sad' ? [[288, -128], [306, -134], [324, -130]] : [[284, -136], [306, -126], [328, -140]], 5, { a: 0.4, b: 0.4 }), '#7a4a3a');
  h += P(ell(334, -172, 2.6), '#4f7a5a') + P(ell(326, -175, 2.2), '#4f7a5a');
  g += pv('p-head', 130, -60, h);
  // こうら
  const d = 'M-186 -46C-186 -128 -110 -206 0 -208C104 -208 168 -138 168 -56C120 -28 -120 -22 -186 -46Z';
  const cells = [[0, -128, 58, 52], [-86, -120, 42, 46], [84, -118, 40, 44], [-46, -186, 46, 24], [44, -186, 44, 24], [-138, -78, 34, 34], [134, -76, 32, 34], [-52, -62, 46, 26], [46, -60, 46, 26]];
  let sc = ''; cells.forEach(c => { const p = []; for (let i = 0; i < 6; i++) { const a = i * 1.0472 + 0.52; p.push([c[0] + Math.cos(a) * c[2], c[1] + Math.sin(a) * c[3]]); } const q = 'M' + p.map(v => n(v[0]) + ' ' + n(v[1])).join('L') + 'Z'; sc += solid(q, '#8cb558', { s: 12, lo: '#4f7a34', hi: '#d6e88c', in: strands(Array.from({ length: 5 }, () => { const x = c[0] + R.pm(c[2] * 0.6), y = c[1] + R.pm(c[3] * 0.6); return [[x - 10, y + 3], [x, y - 3], [x + 12, y + 2]]; }), 4, '#5f8a3c', 0.5) }) + LN(q, '#456b30', 5, op(0.65) + bl(1)); });
  g += solid(d, SH, { s: 26, lo: '#33552c', hi: '#dbe894', in: sc + soft(ell(-40, -180, 70, 18), '#f6fac8', 0.5, 8) });
  g += solid('M-194 -52C-130 -24 110 -28 176 -62C186 -48 182 -34 168 -28C100 -4 -120 0 -186 -26C-198 -34 -200 -44 -194 -52Z', '#a9b85c', { s: 9, lo: '#5f7034', in: Array.from({ length: 11 }, (_, i) => P(taper([[-176 + i * 33, -56], [-172 + i * 33, -10]], 4), '#6f8038', op(0.6))).join('') });
  if (o.rider) g += o.rider;
  g += pv('p-fin p-finA', 110, -40, skin(frontF, { in: spots(60, 20, 70, 60, 12) }));
  return e('kame c-live', x, y, s, o, g);
}
// 水面から かおを だす：下を なみで かくす
const seaLine = (x, y, w, o = {}) => e('wake', x, y, 1, {}, P(taper([[-w, 6], [-w * 0.5, 22], [0, 26], [w * 0.5, 20], [w, 4]], Math.min(54, w * 0.16), { a: 0.2, b: 0.2 }), o.c || '#5fa9c6', op(0.96) + bl(2)) + P(taper([[-w, -4], [-w * 0.5, 2], [0, 8], [w * 0.5, 0], [w, -8]], Math.min(15, w * 0.05)), '#fdfef8', op(0.95)) + (w < 200 ? '' : P(taper([[-w * 0.7, 24], [-w * 0.1, 34], [w * 0.6, 22]], 9), '#fdfef8', op(0.7))));

// ---------------------------------------------------------------- さかなたち（右むき）
function tai(x, y, s, o = {}) {
  const c = o.color || '#e8685c', R = rng(3); let g = pv('p-tail', -92, 0, solid('M-84 -8C-112 -40 -138 -62 -162 -66C-150 -40 -148 -10 -152 0C-150 16 -152 44 -166 64C-136 58 -110 34 -84 10Z', c, { s: 9, in: strands(Array.from({ length: 6 }, (_, i) => [[-90, 0], [-124, (i - 2.5) * 12], [-158, (i - 2.5) * 22]]), 4, '#a8343c', 0.5) }));
  g += solid('M-66 -40C-50 -84 10 -100 56 -74L64 -44Z', c, { s: 8, in: strands(Array.from({ length: 8 }, (_, i) => [[-56 + i * 16, -40], [-50 + i * 14, -66], [-44 + i * 13, -90]]), 4, '#a8343c', 0.55) }) + solid('M-30 48C-26 72 -8 86 10 84L22 50Z', c, { s: 7 });
  g += solid('M-94 0C-62 -56 0 -72 54 -56C96 -44 118 -16 122 2C112 30 76 54 30 58C-24 62 -70 40 -94 0Z', c, { s: 18, lo: '#a8343c', hi: '#ffd0b8', in: Array.from({ length: 34 }, (_, i) => { const u = -70 + (i % 9) * 15 + (Math.floor(i / 9) % 2) * 7, v = -36 + Math.floor(i / 9) * 21; return LN(`M${u} ${v}q9 9 0 18`, '#b83f44', 3, op(0.35)); }).join('') + soft(ell(10, 42, 80, 18), '#ffe6d2', 0.85, 8) + Array.from({ length: 12 }, () => P(ell(R.in(-60, 50), R.in(-46, -8), 3.2), '#8fd0e4', op(0.8))).join('') });
  g += P(taper([[58, -44], [44, 0], [60, 42]], 6), '#b83f44', op(0.6)) + pv('p-fin', 30, 8, solid('M34 2C8 0 -14 16 -20 36C6 40 30 28 40 14Z', light(c, 0.2), { s: 6 }));
  g += P(ell(84, -16, 13, 14), '#fff8ea') + P(ell(87, -15, 8.5, 10), F.INK) + P(ell(84, -19, 3.2), '#fff') + soft(ell(78, 10, 11, 7), '#f7a08a', 0.9, 3) + P(taper([[104, 12], [112, 16], [120, 8]], 5, { a: 0.4, b: 0.4 }), '#8a2f34');
  return e('tai c-fish', x, y, s, o, g);
}
function kozakana(x, y, s, c, o = {}) {
  return e('fish c-fish', x, y, s, o, pv('p-tail', -34, 0, solid('M-30 0C-46 -20 -58 -26 -66 -26C-60 -8 -60 8 -66 26C-56 26 -44 18 -30 0Z', c, { s: 5 })) + solid('M-12 -20C-4 -36 14 -36 24 -20Z', dark(c, 0.15), { s: 4 }) + solid('M-40 0C-22 -28 18 -32 46 -4Q48 0 46 4C18 30 -22 26 -40 0Z', c, { s: 10, in: [-16, 4].map(v => P(taper([[v, -26], [v - 6, 0], [v, 26]], 9, { a: 0.6, b: 0.6 }), light(c, 0.7), op(0.7))).join('') + soft(ell(4, 18, 30, 8), '#fffbe8', 0.7, 3) }) + P(ell(28, -5, 6.4, 7), '#fffdf4') + P(ell(29.5, -5, 4.2, 5), F.INK) + P(ell(28, -7, 1.6), '#fff'));
}
const hirame = (x, y, s, o = {}) => { const c = '#c49a6c', R = rng(9); return e('hirame c-fish', x, y, s, o, pv('p-tail', -100, 0, solid('M-92 0C-116 -26 -134 -34 -148 -34C-140 -12 -140 12 -148 34C-132 34 -114 24 -92 0Z', c, { s: 7 })) + solid('M-104 0C-70 -60 40 -72 104 -14Q116 0 104 14C40 72 -70 60 -104 0Z', light(c, 0.3), { s: 9, in: strands(Array.from({ length: 22 }, (_, i) => [[-90 + i * 9, -60], [-88 + i * 9, 0], [-90 + i * 9, 60]]), 3, '#8f6a44', 0.35) }) + solid('M-92 0C-62 -44 34 -52 96 -10Q104 0 96 10C34 52 -62 44 -92 0Z', c, { s: 13, in: Array.from({ length: 22 }, () => P(blob(R.in(-70, 60), R.pm(34), R.in(4, 11), R.in(3, 8), R, 0.3, 7), R.pick(['#8f6a44', '#e8cca0', '#7a5636']), op(0.6))).join('') }) + [[70, -16], [80, 2]].map(q => P(ell(q[0], q[1], 10), '#fff8ea') + P(ell(q[0] + 2, q[1], 6, 7), F.INK) + P(ell(q[0], q[1] - 3, 2.2), '#fff')).join('') + P(taper([[88, 14], [96, 18], [102, 10]], 4), '#7a3a30') + soft(ell(60, 12, 9, 6), '#f09a84', 0.8, 3)); };
const jelly = (x, y, s, c = '#e6b8dc') => `<g transform="translate(${x} ${y}) scale(${s})"><g class="x-float">` + Array.from({ length: 7 }, (_, i) => P(taper([[-36 + i * 12, 0], [-40 + i * 13 + (i % 2 ? 8 : -8), 40], [-34 + i * 11, 88 + (i % 3) * 14]], 6), light(c, 0.35), op(0.75))).join('') + solid('M-54 6C-60 -54 -28 -74 0 -74C28 -74 60 -54 54 6Q40 -6 27 6Q13 -6 0 6Q-13 -6 -27 6Q-40 -6 -54 6Z', c, { s: 12, hi: '#fffaf4', lo: '#9a7ab8', in: soft(ell(-14, -46, 18, 12), '#fff', 0.7, 3) }) + P(ell(-14, -18, 4, 5), F.INK) + P(ell(14, -18, 4, 5), F.INK) + P(taper([[-6, -8], [0, -4], [6, -8]], 3), '#a4443c') + '</g></g>';

// ---------------------------------------------------------------- うみの そこの くさ・さんご
function coral(x, y, s, c = '#ec7f72', seed = 4) {
  const R = rng(seed); let g = ''; const grow = (X, Y, a, l, w, d) => { const x1 = X + Math.cos(a) * l, y1 = Y + Math.sin(a) * l; g += solid(taper([[X, Y], [(X + x1) / 2 + R.pm(6), (Y + y1) / 2], [x1, y1]], w, { a: 1, b: 0.8 }), c, { s: w * 0.42, e: 0.2 }) + (d === 3 ? solid(ell(x1, y1, w * 0.5), light(c, 0.3), { s: 4, e: 0.1 }) : ''); if (d < 3) for (const k of [-1, 1]) grow(x1, y1, a + k * R.in(0.3, 0.6), l * R.in(0.68, 0.86), w * 0.74, d + 1); };
  grow(0, 6, -1.57, 62, 30, 0); grow(-12, 6, -2.1, 46, 22, 1); grow(12, 6, -1.05, 46, 22, 1);
  return at(x, y, s, soft(ell(0, 4, 60, 10), '#1c4a66', 0.4, 5) + g);
}
function weed(x, y, s, c = ['#2f7a5c', '#4f9f68', '#86c47c'], seed = 3) { const R = rng(seed); let g = ''; for (let i = 0; i < 7; i++) { const b = R.pm(34), h = R.in(150, 300), k = R.pm(34); g += solid(taper([[b, 6], [b + k, -h * 0.35], [b - k * 0.6, -h * 0.7], [b + k * 0.7, -h]], R.in(20, 30), { a: 0.5, b: 0.05 }), c[i % 3], { s: 8, in: LN(`M${n(b)} 0Q${n(b + k)} ${n(-h * 0.4)} ${n(b)} ${n(-h * 0.8)}`, light(c[i % 3], 0.4), 2.4, op(0.6)), e: 0.2 }); } return sway(x, y, s, g); }
const bub = (() => { const one = (x, y, r) => P(ell(x, y, r), '#d8f4f4', op(0.35)) + LN(ell(x, y, r), '#f6ffff', Math.max(1.6, r * 0.14), op(0.85)) + P(ell(x - r * 0.35, y - r * 0.38, r * 0.24), '#fff'); return [one(0, 0, 13) + one(26, 34, 7) + one(-16, 48, 5), one(0, 0, 9) + one(-18, 26, 14) + one(12, 60, 6), one(0, 0, 6) + one(14, -28, 10)]; })();
const bubbles = l => l.map((p, i) => spot('x-bub', p[0], p[1], bub[i % 3], p[2] || 1, 'raw')).join('');

// うみの なか
function deep(o = {}) {
  const R = rng(o.seed || 5), g = o.g || [[0, '#c4efe2'], [0.12, '#7fd0d4'], [0.42, '#3f9fc0'], [0.75, '#2a74a4'], [1, '#245c8c']]; let s = P(box(0, 0, 1600, 1200), lg(g));
  for (let i = 0; i < 90; i++) { const v = R(), x = R.in(-200, 1600), y = v * 1100, w = R.in(160, 520); s += soft(taper([[x, y], [x + w * 0.4, y - 14], [x + w, y + R.pm(20)]], R.in(10, 40), { a: 0.1, b: 0.1 }), R.pick(o.c || ['#a6e4e0', '#5fb8cc', '#2f7ba6', '#1f5a8a']), R.in(0.1, 0.28), 12); }
  // 水面の ひかり
  if (o.top !== false) for (let i = 0; i < 60; i++) { const x = R.in(-60, 1600), y = R.in(-6, 90), w = R.in(50, 190); s += P(taper([[x, y], [x + w * 0.4, y - 8], [x + w, y + 3]], R.in(3, 13)), '#f6fff6', op(R.in(0.3, 0.8)) + bl(2)); }
  for (const b of [[380, 120, 90, 230], [640, 520, 60, 160], [860, 900, 120, 280], [1180, 1330, 80, 220]]) s += soft(`M${b[0]} -40L${b[0] + b[2]} -40L${b[1] + b[3]} 1150L${b[1]} 1150Z`, '#e6fbea', 0.2, 20);
  return s;
}
function seabed(y, o = {}) { // すなと 岩の うみの そこ
  const R = rng(o.seed || 8), c = o.c || '#a9c4b4', pts = [[-60, y + 20], [300, y - 16], [760, y + 26], [1200, y - 8], [1660, y + 18]], d = smooth(pts) + 'L1660 1220L-60 1220Z'; let s = '';
  for (let i = 0; i < 170; i++) { const v = R(), yy = y + v * (1200 - y), x = R.in(-60, 1600), w = 40 + v * 170; s += soft(taper([[x, yy], [x + w / 2, yy - 4], [x + w, yy]], 3 + v * 12), R.pick([light(c, 0.45), dark(c, 0.3), light(c, 0.2), '#7fa8b0']), R.in(0.25, 0.55), 2); }
  for (let i = 0; i < 26; i++) { const v = R(), x = R() * 1600, yy = y + 26 + v * (1160 - y); s += solid(ell(x, yy, 5 + v * 9, 4 + v * 6), R.pick(['#f3e0d0', '#e8b8a8', '#cfd8c8', '#d8c8e0']), { s: 4 }); }
  return clip(d, P(d, lg([[0, light(c, 0.3)], [1, dark(c, 0.3)]])) + s) + LN(smooth(pts), '#e8f6e6', 5, op(0.4) + bl(3));
}
// ---------------------------------------------------------------- りゅうぐうじょう（基準=石段の下の中央）
function palace(o = {}) {
  const RF = '#3f9f8c', W = '#fbf0dc', RD = '#c8483e', GD = '#e6b548', R = rng(5); let g = '';
  const roof = (y, w, h, lift) => { const d = `M${-w} ${y}C${-w * 0.7} ${y - h * 0.16} ${-w * 0.5} ${y - h * 0.6} ${-w * 0.36} ${y - h}L${w * 0.36} ${y - h}C${w * 0.5} ${y - h * 0.6} ${w * 0.7} ${y - h * 0.16} ${w} ${y}L${w + 26} ${y - lift}Q${w * 0.8} ${y + 22} 0 ${y + 24}Q${-w * 0.8} ${y + 22} ${-w - 26} ${y - lift}Z`; const k = Math.round(w / 11); return soft(`M${-w} ${y + 8}Q0 ${y + 46} ${w} ${y + 8}L${w} ${y + 24}Q0 ${y + 60} ${-w} ${y + 24}Z`, '#5a3040', 0.4, 5) + solid(d, RF, { s: 15, lo: '#1f5a5c', hi: '#c4f0cc', in: Array.from({ length: k * 2 + 1 }, (_, i) => { const u = (i - k) / k; return P(taper([[u * w * 0.34, y - h], [u * w * 0.52, y - h * 0.45], [u * w * 1.02, y + 22]], 5), i % 2 ? '#1f6a66' : '#7fd0b4', op(0.6)); }).join('') }) + P(taper([[-w - 28, y - lift - 2], [-w * 0.6, y + 17], [0, y + 24], [w * 0.6, y + 17], [w + 28, y - lift - 2]], 11, { a: 0.6, b: 0.6 }), GD) + solid(`M${-w * 0.4} ${y - h - 10}L${w * 0.4} ${y - h - 10}L${w * 0.36} ${y - h + 7}L${-w * 0.36} ${y - h + 7}Z`, GD, { s: 5, hi: '#fff2b0' }) + [-1, 1].map(m => solid(ell(m * (w + 28), y - lift - 6, 9), GD, { s: 5, hi: '#fff2b0' })).join(''); };
  const wall = (y, w, h, k) => { let s = solid(box(-w, y - h, w * 2, h), W, { s: 11, in: soft(box(-w, y - h, w * 2, 22), '#6a4050', 0.45, 5) }); for (let i = 0; i < k; i++) { const c = w * 2 / k, x = -w + i * c; s += solid(box(x + c * 0.24, y - h * 0.78, c * 0.52, h * 0.62), '#ffdf94', { s: 6, lo: '#e08a4a', hi: '#fffbe0', in: LN(`M${n(x + c * 0.5)} ${n(y - h)}V${y}M${n(x)} ${n(y - h * 0.48)}h${n(c)}`, '#b8683c', 3.4, op(0.7)) }); } for (let i = 0; i <= k; i++) s += solid(box(-w + i * w * 2 / k - 6, y - h, 12, h), RD, { s: 5 }); return s + solid(box(-w - 6, y - 12, w * 2 + 12, 12), RD, { s: 4 }); };
  g += solid('M-400 0L-360 -110L360 -110L400 0Z', '#e6dcc8', { s: 16, lo: '#8f8aa0', in: Array.from({ length: 60 }, () => { const x = R.pm(390), y = -R() * 110; return P(blob(x, y, R.in(14, 34), R.in(8, 14), R, 0.2, 7), R.pick(['#f6efe0', '#c4bcb4', '#d8ccb8']), op(0.6)); }).join('') });
  for (const m of [-1, 1]) g += `<g transform="translate(${m * 262} 0) scale(0.62)">` + solid(box(-126, -240, 252, 240), '#efe4d0', { s: 14, lo: '#9a90a4' }) + wall(-240, 104, 84, 4) + roof(-316, 158, 76, 22) + wall(-386, 74, 66, 3) + roof(-446, 116, 78, 20) + solid(ell(0, -540, 13, 18), GD, { s: 6, hi: '#fff2b0' }) + '</g>';
  g += solid(box(-176, -270, 352, 270), '#f3e8d4', { s: 17, lo: '#9a90a4' }) + wall(-268, 158, 96, 5) + roof(-356, 226, 92, 28) + wall(-440, 112, 88, 4) + roof(-520, 168, 86, 25) + wall(-598, 74, 72, 3) + roof(-664, 122, 92, 22) + solid('M-6 -756L0 -812L6 -756Z', GD, { s: 4 }) + solid(ell(0, -772, 15, 17), GD, { s: 7, hi: '#fff2b0' });
  // もん
  const gd = 'M-62 0V-124C-62 -170 -30 -188 0 -188C30 -188 62 -170 62 -124V0Z';
  g += solid('M-80 0V-126C-80 -186 -40 -208 0 -208C40 -208 80 -186 80 -126V0Z', RD, { s: 9 }) + LN('M-71 0V-126C-71 -178 -36 -198 0 -198C36 -198 71 -178 71 -126V0', GD, 5) + solid(gd, '#ffe0a0', { s: 12, lo: '#e8a050', in: soft(ell(0, -80, 40, 70), '#fffbe4', 0.95, 12) });
  for (let i = 0; i < 4; i++) g += solid(`M${-84 - i * 18} ${-24 + i * 9}H${84 + i * 18}L${92 + i * 18} ${-12 + i * 9}H${-92 - i * 18}Z`, '#f3ead8', { s: 4, lo: '#a89cac' });
  return g;
}
// ---------------------------------------------------------------- はまべ
const SEA = { day: { far: '#a9d6de' }, dusk: { c: ['#5a4f8c', '#7f6fa8', '#b490b4', '#f0b8a8', '#fff0d0'], far: '#eab4a8' }, warm: { c: ['#3f7a9c', '#5f9fb4', '#a4c4bc', '#f0dcb0', '#fffbe8'], far: '#f0dcb4' }, night: { c: ['#26386e', '#38508c', '#5a72ac', '#94a4cc', '#f6ecc4'], far: '#7f8cbc' } };
const sea = (y0, y1, kind = 'day', seed = 6) => S.water(`M0 ${y0}H1600V${y1}H0Z`, y0, y1, { seed, k: 1000, ...SEA[kind] }) + soft(box(0, y0 - 12, 1600, 22), '#fdf6e4', kind === 'night' ? 0.2 : 0.5, 8);
function sand(pts, o = {}) {
  const R = rng(o.seed || 4), c = o.c || '#e6cd9c', top = Math.min(...pts.map(p => p[1])), d = smooth(pts) + 'L1660 1220L-60 1220Z'; let s = '';
  for (let i = 0; i < 260; i++) { const v = Math.pow(R(), 0.8), y = top + v * (1210 - top), x = R.in(-100, 1600), w = 40 + v * 200; s += soft(taper([[x, y], [x + w / 2, y - 3 - v * 5], [x + w, y]], 2 + v * 12), R.pick([light(c, 0.5), dark(c, 0.2), light(c, 0.25), dark(c, 0.12)]), R.in(0.25, 0.55), 2); }
  for (let i = 0; i < 500; i++) { const v = R(), y = top + v * (1210 - top); s += P(ell(R() * 1600, y, 1 + v * 2.4, 1 + v * 1.6), R.pick([dark(c, 0.4), light(c, 0.7), dark(c, 0.25)]), op(0.5)); }
  for (let i = 0; i < 16; i++) { const v = Math.pow(R(), 0.7), x = R() * 1600, y = top + 70 + v * (1080 - top), r = 7 + v * 9; s += soft(ell(x + 3, y + 3, r, r * 0.6), dark(c, 0.6), 0.4, 2) + solid(ell(x, y, r, r * 0.7), R.pick(['#fbeee4', '#f0b8ac', '#d8d4e4', '#f6dca8']), { s: 4, in: strands([-1, 0, 1].map(k => [[x, y + r * 0.7], [x + k * r * 0.4, y], [x + k * r * 0.8, y - r * 0.6]]), 2, '#b88a7c', 0.6) }); }
  const foam = q => LN(smooth(pts.map(p => [p[0], p[1] + q])), '#fdfef8', 15, op(0.95) + bl(1));
  return soft(smooth(pts) + 'L1660 1220L-60 1220Z', dark(c, 0.3), 0.3, 12) + clip(d, P(d, lg([[0, dark(c, 0.16)], [0.12, c], [1, dark(c, 0.1)]])) + s) + foam(-6) + LN(smooth(pts.map(p => [p[0], p[1] - 34])), '#fdfef8', 7, op(0.6) + bl(2)) + (o.wave === false ? '' : '');
}
const pine = (x, y, s, seed, f) => at(x, y, s, f ? f(T.treeArt('pine', seed)) : T.treeArt('pine', seed));
const isle = (pts, base, c, o) => S.range(pts, base, c || '#8fa8bc', { seed: 3, ...o });
// たまてばこ
function hako(x, y, s, o = {}) {
  const c = '#b8342f', gd = '#e6b548'; let g = o.shadow === false ? '' : ground(86, 14);
  const deco = LN('M-60 -30q15 -26 30 0q15 -26 30 0q15 -26 30 0q15 -26 30 0', gd, 4, op(0.85));
  if (o.open) g += solid('M-72 -74L72 -74L62 -52L-62 -52Z', '#5a1f24', { s: 7 });
  g += solid('M-72 -74L72 -74L66 0L-66 0Z', c, { s: 13, hi: '#f0907c', in: deco + P(box(-80, -10, 160, 12), gd) });
  if (o.open) g += pv('x-lid', -72, -78, solid('M-80 -84L-52 -198L-36 -196L-60 -80Z', c, { s: 7, hi: '#f0907c', in: P('M-84 -84L-56 -198L-50 -198L-76 -82Z', gd) }));
  else g += solid('M-80 -72L80 -72L74 -106L-74 -106Z', c, { s: 11, hi: '#f0907c', in: P(box(-90, -82, 180, 10), gd) }) + solid('M-9 -106L9 -106L10 0L-10 0Z', '#7f5fb4', { s: 5 }) + [-1, 1].map(k => solid(`M0 -106C${k * 14} -138 ${k * 46} -140 ${k * 48} -120C${k * 46} -106 ${k * 20} -104 0 -106Z`, '#8f6fc4', { s: 6 })).join('') + solid(ell(0, -108, 9), '#7f5fb4', { s: 5 });
  return e('hako', x, y, s, o, g);
}
// もくもくの けむり
function puff(seed, w, h, tint = ['#fffdf8', '#efeaf4', '#c4bcdc']) { const R = rng(seed), c = []; for (let i = 0; i < 26; i++) { const a = R() * 6.28, q = Math.sqrt(R()); c.push([Math.cos(a) * w * q, Math.sin(a) * h * q, R.in(0.24, 0.4) * Math.min(w, h)]); } let g = ''; [[tint[2], 1.12, 0.6, 8], [tint[1], 1, 0.75, 5], [tint[0], 0.74, 0.85, 5]].forEach((q, j) => c.forEach(p => { g += soft(ell(p[0] - j * p[2] * 0.12, p[1] - j * p[2] * 0.16, p[2] * q[1]), q[0], q[2], q[3]); })); return g; }
module.exports = { taro, hime, kid, rod, creel, kame, seaLine, tai, kozakana, hirame, jelly, coral, weed, bubbles, deep, seabed, palace, sea, sand, pine, isle, hako, puff };
