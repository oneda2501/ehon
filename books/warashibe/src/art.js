// わらしべ長者の 絵の部品（わら・あぶ・みかん・たんもの・うま・いねの たんぼ）
'use strict';
const B = require('../../../tools/paint/base'), L = require('../../../tools/paint/land'), F = require('../../../tools/paint/folk'), C = require('../../../tools/paint/cast'), W = require('../../../tools/paint/town');
const { n, mix, dark, light, smooth, ell, box, taper, blob, P, LN, op, bl, at, solid, clip, soft, fold, ground, lg, e, pv, rng, strands, S, T, fur } = B;
const INK = F.INK;

const tsugi = (x, y, c, r = 0) => `<g transform="translate(${x} ${y}) rotate(${r})">` + solid(box(-15, -13, 30, 26), c, { s: 5 }) + LN('M-19 -7h8M-19 5h8M11 -7h8M11 5h8M-7 -17v8M7 -17v8M-7 9v8M7 9v8', '#f6ecd6', 2, op(0.85)) + '</g>';
// わかもの（びんぼうな とき ／ ちょうじゃに なった とき）
const waka = (x, y, s, o = {}) => F.person('waka', x, y, s, { build: 'man', robe: '#6f8f5a', pat: 'none', obi: '#a8703c', trim: '#eadfc0', legs: 'short', hair: 'topknot', expr: 'smile', torso: tsugi(46, -120, '#c88a4c', 10) + tsugi(-48, -210, '#7a8ab0', -12), ...o });
const choja = (x, y, s, o = {}) => F.person('waka', x, y, s, { build: 'man', robe: '#c8583c', pat: 'plum', patc: '#fbe4c0', gap: 62, vest: '#4a5a8c', pants: '#e8dcc0', obi: '#e6b548', trim: '#fff4e0', hair: 'topknot', expr: 'happy', ...o });
const okaa = (x, y, s, o = {}) => F.person('okaa', x, y, s, { build: 'lady', robe: '#7a8cc4', pat: 'sakura', patc: '#eef0fc', gap: 68, obi: '#e0a45c', trim: '#f6eee0', hair: 'tied', expr: 'gentle', ...o });
const bou = (x, y, s, o = {}) => F.person('bou', x, y, s, { build: 'child', robe: '#e8a43c', pat: 'dots', patc: '#fff4d8', obi: '#5a7ab0', trim: '#fff4e4', hair: 'okappa', knot: '#d8504a', expr: 'happy', ...o });
const ojou = (x, y, s, o = {}) => F.person('ojou', x, y, s, { build: 'lady', robe: '#e08aa0', pat: 'plum', patc: '#fff2f0', gap: 64, obi: '#6a9a8c', trim: '#fff4ec', hair: 'tied', hairc: '#2f2630', crown: at(56, -56, 1, T.flowerHead(0, 0, 12, '#fff6f0')), expr: 'smile', ...o });
const samurai = (x, y, s, o = {}) => F.person('samurai', x, y, s, { build: 'man', robe: '#5a5f8c', pat: 'wave', patc: '#c4c8e4', gap: 56, vest: '#3f4468', pants: '#8a8fa8', obi: '#d9a84c', trim: '#f6f0e4', hair: 'chonmage', expr: 'sorry', ...o });
const danna = (x, y, s, o = {}) => F.person('danna', x, y, s, { robe: '#7a5a9a', pat: 'dots', patc: '#e4d8f0', gap: 50, vest: '#a8843c', obi: '#d9b04c', trim: '#f6eee0', hair: 'chonmage', hairc: '#8c8480', beard: 'mustache', beardc: '#8c8480', expr: 'happy', ...o });

// ---------------------------------------------------------------- わら。手に もつ：つけねが (0,0)、上へ のびる
const wara = (l = 200) => solid(taper([[0, 40], [2, -l * 0.4], [10, -l]], 11, { a: 0.9, b: 0.4 }), '#e6c464', { s: 3, hi: '#fff4bc', lo: '#a8803c' }) + solid(taper([[4, -l * 0.3], [34, -l * 0.52], [52, -l * 0.5]], 7, { a: 0.8, b: 0.1 }), '#d3ae54', { s: 2 }) + [-20, l * 0.44].map(v => P(taper([[-5, -v], [2, -v + 1], [9, -v]], 4), '#a8803c', op(0.8))).join('');
// あぶ：よこから。ひもの さきで とぶ
const abu = (s = 1) => `<g transform="scale(${s})">` + pv('p-wing', 0, -12, solid(taper([[0, -10], [-10, -44], [-34, -70]], 34, { a: 0.4, b: 0.7 }), '#e8f2f8', { s: 6, lo: '#9ab4cc' })) + pv('p-wing p-wingB', 0, -12, solid(taper([[8, -10], [16, -46], [36, -72]], 34, { a: 0.4, b: 0.7 }), '#dcecf6', { s: 6, lo: '#9ab4cc' })) + solid(ell(-16, 4, 36, 25), '#e8b83c', { s: 11, hi: '#fff4b0', lo: '#8f5a24', in: [-36, -18, 0].map(v => P(taper([[v, -24], [v - 5, 4], [v, 32]], 10, { a: 1, b: 1 }), '#4a3630', op(0.9))).join('') }) + solid(ell(26, -2, 22, 21), '#5a4438', { s: 8, hi: '#c8a890' }) + P(ell(30, -6, 9), '#fffdf4') + P(ell(32, -6, 5.4), INK) + P(taper([[24, 8], [31, 12], [38, 7]], 3), '#fbe0c0') + [-22, -4, 12].map(v => P(taper([[v, 24], [v + 4, 36], [v - 2, 46]], 4), '#4a3630')).join('') + '</g>';
// わらに つないだ あぶ（手に もつ）
const waraAbu = (l = 200) => wara(l) + P(taper([[10, -l], [34, -l - 26], [70, -l - 30]], 3.4, { a: 0.9, b: 0.9 }), '#fbf6e8') + `<g transform="translate(96 ${-l - 30})"><g class="x-fly">${abu(1)}</g></g>`;
// ---------------------------------------------------------------- みかん
const mikan = (x, y, r = 34, leaf = true) => solid(ell(x, y, r, r * 0.88), '#f2932c', { s: r * 0.42, hi: '#ffe0a0', lo: '#b8541c', in: Array.from({ length: 22 }, (_, i) => { const R = rng(i + Math.round(Math.abs(x)) + 3); return P(ell(x + R.pm(r * 0.8), y + R.pm(r * 0.7), 1.8), R.pick(['#ffd08a', '#c8641c']), op(0.55)); }).join('') + soft(ell(x - r * 0.34, y - r * 0.36, r * 0.24, r * 0.17), '#fffbe8', 0.8, 2) }) + (leaf ? solid(taper([[x, y - r * 0.8], [x + r * 0.5, y - r * 1.24], [x + r * 1.1, y - r * 1.16]], r * 0.5, { a: 0.5, b: 0.1 }), '#5a9a4c', { s: 4 }) : '') + P(ell(x, y - r * 0.8, 4), '#5f7a34');
const mikan3 = (x, y, s) => at(x, y, s, mikan(-34, 0) + mikan(34, 2, 34, false) + mikan(0, -44, 34));
// ---------------------------------------------------------------- たんもの（まいた 布）
const TANC = ['#d8506a', '#5a8ac0', '#e6b040'];
const tan1 = (x, y, c, a = 0) => `<g transform="translate(${x} ${y}) rotate(${a})">` + solid('M-86 -24L86 -24C96 -14 96 14 86 24L-86 24C-96 14 -96 -14 -86 -24Z', c, { s: 11, in: [-56, -14, 28, 66].map(v => [0, 1, 2, 3, 4].map(i => P(ell(v + Math.cos(i * 1.257) * 7, Math.sin(i * 1.257) * 7, 5.4), '#fff4ec', op(0.9))).join('')).join('') }) + solid(ell(-88, 0, 10, 24), light(c, 0.35), { s: 5, in: [16, 9].map(r => LN(ell(-88, 0, r * 0.4, r), dark(c, 0.3), 2)).join('') }) + '</g>';
const tanmono = (x, y, s) => at(x, y, s, tan1(0, -2, TANC[1]) + tan1(4, -48, TANC[0], -2) + tan1(-2, -92, TANC[2], 3));
// ---------------------------------------------------------------- うま（右むき）。pose: stand / lie（たおれている）
const UC = '#a8683c', UM = '#4a3028', uf = [light(UC, 0.4), dark(UC, 0.35)];
function umaHead(ex) {
  let h = solid('M-60 40C-66 -20 -40 -74 6 -84C40 -86 60 -60 74 -24C92 6 124 26 126 52C126 78 98 88 74 78C44 66 20 58 -4 66C-30 74 -56 66 -60 40Z', UC, { s: 18, hi: '#eab88a', lo: '#5a3222', in: fur(0, -10, 80, 70, 80, 13, uf, 5, 0.8) + soft('M36 -70C56 -40 78 0 108 26L88 40C60 14 34 -24 22 -66Z', '#fbf0dc', 0.95, 3) + soft(ell(108, 62, 34, 30), '#e8c8a8', 0.9, 7) });
  h += solid('M-16 -76C-24 -108 -16 -128 -2 -138C12 -122 16 -100 12 -78Z', UC, { s: 7, in: soft('M-8 -82C-12 -104 -8 -118 -2 -124C6 -112 8 -98 4 -82Z', '#e8a890', 0.9, 2) });
  h += solid('M-44 10C-76 -30 -72 -90 -28 -112C-10 -122 16 -116 34 -94C38 -76 28 -62 14 -66C-6 -70 -20 -54 -24 -34C-30 -12 -34 4 -44 10Z', UM, { s: 10, hi: '#9a7464', in: strands([[[-50, -20], [-52, -60], [-26, -98]], [[-38, -10], [-40, -54], [-12, -92]], [[0, -100], [16, -92], [26, -78]]], 5, '#8a6454', 0.6) });
  h += pv('p-eyes', 42, -16, ex === 'happy' ? P(taper([[26, -10], [42, -26], [58, -10]], 7, { a: 0.4, b: 0.4 }), INK) : ex === 'sleep' ? P(taper([[26, -20], [42, -6], [58, -20]], 7, { a: 0.4, b: 0.4 }), INK) : P(ell(42, -16, 11.5, 15), INK) + P(ell(38, -22, 4.4), '#fff') + P(ell(46, -9, 2.2), '#fff'));
  h += soft(ell(34, 24, 17, 11), '#f08a72', 0.6, 5) + P(ell(112, 46, 5, 7), '#5a3222') + (ex === 'happy' ? clip('M70 62Q92 74 116 68C112 88 80 90 70 62Z', P(box(60, 50, 70, 50), '#8e3431') + soft(ell(94, 84, 14, 8), '#ef8b80', 1, 1)) : P(taper([[72, 62], [92, 72], [114, 66]], 5, { a: 0.4, b: 0.4 }), '#5a3222'));
  return h + LN('M-20 60C-8 20 30 14 70 52M4 -76C24 -40 50 0 70 52', '#c84a40', 7, op(0.95)) + solid(ell(70, 52, 9), '#e6b548', { s: 4 });
}
function uma(x, y, s, o = {}) {
  const lie = o.pose === 'lie', ex = o.expr || 'smile'; let g = '';
  const legU = (lx, far, a) => `<g class="p-leg ${a}" style="transform-origin:${lx}px -190px">` + solid(`M${lx - 34} -200C${lx - 32} -130 ${lx - 18} -110 ${lx - 17} -26L${lx + 19} -26C${lx + 18} -110 ${lx + 34} -130 ${lx + 36} -200Z`, far ? dark(UC, 0.3) : UC, { s: 11, in: soft(box(lx - 40, -70, 80, 50), '#fbf0dc', far ? 0.4 : 0.8, 8) }) + solid(`M${lx - 20} -30L${lx + 22} -30L${lx + 28} 2L${lx - 26} 2Z`, '#4a3630', { s: 5 }) + '</g>';
  const hd = (hx, hy, r) => `<g transform="translate(${hx} ${hy})${r ? ` rotate(${r})` : ''}">${pv('p-head', -40, 40, umaHead(ex))}</g>`;
  const tail = (tx, ty, r) => pv('p-tail', tx, ty, `<g transform="translate(${tx} ${ty}) rotate(${r})">` + solid(taper([[0, -6], [-52, 20], [-70, 90], [-54, 168]], 50, { a: 0.5, b: 0.1 }), UM, { s: 11, hi: '#9a7464', in: strands([[[-6, 0], [-44, 30], [-58, 130]], [[-12, 10], [-58, 40], [-66, 120]]], 5, '#8a6454', 0.6) }) + '</g>');
  if (lie) {
    g += ground(270, 26) + tail(-204, -96, 40) + solid('M-216 -60C-224 -150 -140 -186 -20 -180C90 -180 176 -160 178 -84C176 -14 90 -4 -20 -4C-130 -4 -206 -10 -216 -60Z', UC, { s: 26, hi: '#eab88a', lo: '#5a3222', in: fur(-20, -100, 190, 76, 150, 16, uf, 7, 2.9) });
    g += [[-120, -20, -210, 6], [90, -20, 190, 4]].map(q => solid(taper([[q[0], q[1] - 20], [(q[0] + q[2]) / 2, -6], [q[2], q[3] - 14]], 46, { a: 0.9, b: 0.6 }), UC, { s: 11 }) + solid(ell(q[2], q[3] - 14, 22, 15), '#4a3630', { s: 5 })).join('');
    g += solid('M96 -150C130 -180 190 -170 216 -120L196 -40C150 -30 110 -60 96 -150Z', UC, { s: 16, hi: '#eab88a' }) + hd(236, -86, 14);
  } else {
    g += ground(230, 26) + tail(-196, -300, 0) + legU(-110, true, 'p-legB') + legU(112, true, 'p-legA');
    g += solid('M-206 -250C-210 -336 -120 -346 -10 -326C80 -320 170 -350 182 -256C184 -186 110 -160 -10 -146C-120 -152 -200 -176 -206 -250Z', UC, { s: 28, hi: '#eab88a', lo: '#5a3222', in: fur(-10, -250, 190, 80, 170, 16, uf, 7, 2.9) + soft(ell(-10, -150, 130, 20), '#dca878', 0.6, 12) });
    g += legU(-146, false, 'p-legA') + legU(76, false, 'p-legB');
    g += (o.saddle === false ? '' : solid('M-86 -342C-40 -324 20 -322 60 -334L72 -248Q-10 -224 -92 -252Z', '#c84a40', { s: 12, in: [-60, -20, 20, 54].map(v => P(ell(v, -284, 7), '#f6d890', op(0.9))).join('') + P(taper([[-94, -258], [-10, -232], [74, -254]], 9, { a: 1, b: 1 }), '#e6b548') }) + solid('M-54 -346C-48 -376 -26 -366 -10 -354C10 -366 34 -372 38 -340Q-8 -318 -54 -346Z', '#7a4a34', { s: 9 }));
    g += (o.rider || '') + solid('M84 -310C110 -370 140 -420 176 -450L262 -410C246 -350 220 -270 176 -218C140 -200 96 -240 84 -310Z', UC, { s: 20, hi: '#eab88a', lo: '#5a3222', in: fur(170, -320, 60, 90, 70, 15, uf, 9, 2) });
    g += solid('M150 -470C110 -440 80 -380 74 -318C92 -312 110 -326 116 -344C122 -386 146 -420 178 -446Z', UM, { s: 11, hi: '#9a7464', in: strands([[[150, -458], [110, -410], [90, -330]], [[164, -452], [124, -404], [104, -334]]], 6, '#8a6454', 0.6) }) + hd(226, -462, 0);
  }
  return e('uma c-live', x, y, s, o, g);
}
// ---------------------------------------------------------------- いねの みのった たんぼ
function tanbo(y0, o = {}) {
  const R = rng(o.seed || 5), D = 1210 - y0; let s = P(box(0, y0, 1600, D), lg([[0, '#e8c868'], [0.5, '#d8ac48'], [1, '#b8862f']]));
  const l = Array.from({ length: o.k || 1500 }, () => [R.in(-20, 1620), Math.pow(R(), 0.85)]).sort((a, b) => a[1] - b[1]);
  l.forEach(q => { const y = y0 + 8 + q[1] * (D - 6), h = 22 + q[1] * 96, b = R.pm(h * 0.3), w = 2 + q[1] * 5; s += LN(`M${n(q[0])} ${n(y)}q${n(b * 0.2)} ${n(-h * 0.7)} ${n(b)} ${n(-h)}`, R.pick(['#a88a34', '#c8a43c', '#8f8a3c', '#dcbc54']), w * 0.7, op(0.85)); if (R() < 0.6) { const dx = Math.sign(b || 1); for (let i = 0; i < 4; i++) { const px = q[0] + b + dx * i * w * 1.6, py = y - h + i * i * w * 0.42; s += P(ell(px, py, w * 1.05, w * 0.72), R.pick(['#f6dc84', '#e8b840', '#fff0b0'])); } } });
  return s + soft(box(-20, y0 - 8, 1640, 22), '#fff0b8', 0.5, 8);
}
const inaba = (x, y, s) => at(x, y, s, ground(80, 12) + Array.from({ length: 26 }, (_, i) => { const R = rng(i + 4), u = i / 25 * 2 - 1; return P(taper([[u * 46, 0], [u * 12, -80], [u * 60, -170]], 9, { a: 0.8, b: 0.4 }), R.pick(['#d8b050', '#f0d078', '#b8903c'])) + [0, 1, 2, 3].map(j => P(ell(u * 60 + u * j * 7, -168 + j * 9, 5.4, 4), R.pick(['#f6dc84', '#fff0b0', '#e0ac38']))).join(''); }).join('') + P(taper([[-26, -84], [0, -76], [26, -84]], 15, { a: 1, b: 1 }), '#a87c3c'));
// ぎっしゃ・かんのんさま
const kannon = (x, y, s) => at(x, y, s, soft(ell(0, -210, 260, 280), '#ffe08a', 0.55, 60) + solid('M-130 0C-140 -30 -90 -46 0 -46C90 -46 140 -30 130 0Q0 20 -130 0Z', '#e6b548', { s: 11, hi: '#fff4b8', in: [-90, -45, 0, 45, 90].map(v => P(taper([[v, 8], [v, -20], [v * 0.9, -46]], 30, { a: 0.4, b: 0.1 }), '#f6d070', op(0.8))).join('') }) + LN(ell(0, -350, 86), '#f6d070', 9, op(0.85)) + solid('M-112 -44C-104 -90 -70 -96 -64 -140C-84 -220 -60 -270 0 -274C60 -270 84 -220 64 -140C70 -96 104 -90 112 -44Q0 -20 -112 -44Z', '#dcaa40', { s: 22, hi: '#fff4b8', lo: '#8f6a24', in: [[[-50, -230], [-30, -150], [-60, -60]], [[50, -230], [30, -150], [60, -60]], [[0, -200], [4, -130], [0, -50]]].map(q => fold(q, 10, '#8f6a24')).join('') }) + solid('M-26 -190C-14 -206 14 -206 26 -190L12 -150H-12Z', '#e8bc58', { s: 6 }) + solid(ell(0, -330, 48, 54), '#e8bc58', { s: 15, hi: '#fff4b8', lo: '#a87c2c' }) + solid('M-46 -350C-44 -396 -24 -404 -18 -424H18C24 -404 44 -396 46 -350C24 -370 -24 -370 -46 -350Z', '#c8983a', { s: 9 }) + [-1, 1].map(k => P(taper([[k * 28 - 11, -330], [k * 20, -323], [k * 12 - 1, -329]], 3.6), '#6a4a1c')).join('') + P(taper([[-9, -304], [0, -299], [9, -304]], 3.6), '#8f4a2c') + P(ell(0, -350, 4), '#fff4c8'));
module.exports = { waka, choja, okaa, bou, ojou, samurai, danna, wara, abu, waraAbu, mikan, mikan3, tan1, tanmono, uma, tanbo, inaba, kannon };
