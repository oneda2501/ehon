// つるのおんがえしの 絵の部品（つる・はたおり・わな・ゆきの けしき）
'use strict';
const B = require('../../../tools/paint/base'), L = require('../../../tools/paint/land'), F = require('../../../tools/paint/folk');
const { n, mix, dark, light, smooth, ell, box, taper, blob, P, LN, op, bl, at, solid, clip, soft, fold, ground, e, pv, rng, strands, S, T } = B;

// ---------------------------------------------------------------- ひと
const jii = (x, y, s, o = {}) => F.person('jii', x, y, s, { robe: '#4a6a96', pat: 'stripe', patc: '#8fa8c8', gap: 54, vest: '#a07448', obi: '#5d4632', trim: '#e6dcc0', hair: 'tufts', nub: true, beard: 'full', expr: 'gentle', ...o });
const baa = (x, y, s, o = {}) => F.person('baa', x, y, s, { robe: '#a8607c', pat: 'dots', patc: '#f3d6de', gap: 46, obi: '#c99a4c', apron: '#f0e4cc', trim: '#f0dcd4', hair: 'bun', pin: '#4f8a7c', expr: 'gentle', ...o });
const ribbon = () => solid('M58 26C84 6 112 10 108 28C106 42 84 44 62 36Z', '#d0423c', { s: 6 }) + solid('M60 34C72 52 74 72 66 88C54 76 50 56 52 38Z', '#d0423c', { s: 5 });
const musume = (x, y, s, o = {}) => F.person('musume', x, y, s, { build: 'lady', robe: '#f3f0ee', pat: 'sakura', patc: '#f6dce2', gap: 80, obi: '#cf4640', trim: '#f0b8bc', layers: ['#d8606a'], hair: 'tied', hairc: '#2f2630', cuff: '#e8a4aa', crown: ribbon(), expr: 'smile', ...o });

// ---------------------------------------------------------------- つる（右むき。基準=足もと、とぶ時は おなか）
const W = '#fbf8f2', BK = '#3a3440', LG = '#5a5058', SH = '#9aa4c4';
const feather = (p, w, c, q = {}) => solid(taper(p, w, { a: 0.55, b: 0.35 }), c, { s: w * 0.28, lo: c === W ? SH : '#1c1824', hi: c === W ? '#ffffff' : '#8a8498', e: 0.25, in: LN('M' + p.map(v => n(v[0]) + ' ' + n(v[1])).join('L'), c === W ? '#c4c8d8' : '#6a6478', 2, op(0.7)), ...q });
function wing() { // つけねは (0,0)。うしろ上へ ひろがる
  let g = '';
  for (let i = 0; i < 9; i++) { const a = -2.86 + i * 0.1, l = 158 + i * 7, x0 = -34 + i * 5, y0 = -4 - i * 7; g += feather([[x0, y0], [x0 + Math.cos(a) * l * 0.5, y0 - 10 + Math.sin(a) * l * 0.5], [x0 + Math.cos(a) * l, y0 + Math.sin(a) * l + 12]], 34, BK); }
  for (let i = 0; i < 10; i++) { const a = -2.12 + i * 0.062, l = 236 + i * 13, x0 = -30 + i * 6, y0 = -60 - i * 3; g += feather([[x0, y0], [x0 + Math.cos(a) * l * 0.5 + 10, y0 + Math.sin(a) * l * 0.5], [x0 + Math.cos(a) * l, y0 + Math.sin(a) * l + 8]], 33, W); }
  for (let i = 0; i < 10; i++) { const a = -2.62 + i * 0.11, l = 112 + i * 6, x0 = -34 + i * 6, y0 = -14 - i * 6; g += feather([[x0, y0], [x0 + Math.cos(a) * l * 0.5, y0 + Math.sin(a) * l * 0.5], [x0 + Math.cos(a) * l, y0 + Math.sin(a) * l + 6]], 34, W); }
  return g + solid('M-64 10C-76 -44 -58 -108 -20 -146C-6 -164 16 -168 22 -150C40 -104 62 -50 52 -6C30 26 -36 34 -64 10Z', W, { s: 12, lo: SH, hi: '#fff', k: 0.4, e: 0, in: B.fur(-8, -60, 50, 86, 90, 24, ['#cfd4e4', '#ffffff', '#e4e6f0'], 5, -2.1) });
}
function kubi(pts, hx, hy, ang, ex, look = 1) { // くび + あたま
  let g = solid(taper(pts, 46, { a: 1, b: 0.66 }), W, { s: 11, lo: SH }) + solid(taper(pts.slice(1), 33, { a: 0.3, b: 0.9 }), BK, { s: 9, hi: '#8a8498', lo: '#1c1824' });
  let h = solid('M-32 4C-34 -22 -14 -36 8 -34C30 -32 40 -18 40 -4C38 16 18 26 -4 24C-20 22 -30 16 -32 4Z', W, { s: 9, lo: SH }) + solid('M-30 10C-20 2 -4 6 6 14C16 20 26 18 34 12C26 28 6 32 -8 30C-22 28 -30 20 -30 10Z', BK, { s: 5, hi: '#8a8498' });
  h += solid('M-16 -30C-8 -42 14 -42 24 -29C16 -21 -6 -21 -16 -30Z', '#d8433b', { s: 6, hi: '#f8a08a' });
  h += solid('M34 -12C62 -12 92 -4 112 4C92 8 60 10 34 6Z', '#a8a078', { s: 6, lo: '#5f5a44', hi: '#e8e2b8', in: LN('M36 0Q70 0 108 4', '#6a6448', 2) });
  h += soft(ell(12, 8, 10, 6), '#f0a090', 0.6, 3);
  h += pv('p-eyes', 0, -8, ex === 'calm' ? F.closed(17, -8, 9, 5) : ex === 'happy' ? P(taper([[7, -4], [17, -13], [27, -4]], 5, { a: 0.4, b: 0.4 }), F.INK) : P(ell(17, -8, 7, 8.4), F.INK) + P(ell(15, -11, 2.7), '#fff') + P(ell(20, -5, 1.3), '#fff'));
  if (ex === 'sad') h += P(taper([[4, -18], [15, -22], [26, -24]], 4), '#6a6070') + P('M18 4C24 14 22 21 17 21C12 21 11 13 18 4Z', '#a8d8ef');
  return g + `<g transform="translate(${hx} ${hy}) rotate(${ang})">${h}</g>`;
}
function tsuru(x, y, s, o = {}) {
  const pose = o.pose || 'stand', ex = o.expr || 'smile'; let g = '';
  if (pose === 'fly') {
    g += pv('p-legs', -110, 10, [[0, 0], [10, 14]].map(q => P(taper([[-90, 10 + q[1]], [-190, 34 + q[1]], [-318, 62 + q[1]]], 11, { a: 0.9, b: 0.6 }), q[0] ? LG : dark(LG, 0.3)) + P(taper([[-306, 58 + q[1]], [-340, 62 + q[1]], [-364, 76 + q[1]]], 8), LG)).join(''));
    g += `<g transform="translate(46 -30) scale(0.86) rotate(16)">${pv('p-wing p-wingB', 0, 0, wing())}</g>`;
    for (let i = 0; i < 5; i++) g += feather([[-90, -8 + i * 8], [-150, 0 + i * 10], [-196, 2 + i * 17]], 26, W);
    g += solid('M-134 6C-120 -36 -50 -58 20 -52C80 -48 124 -32 140 -14C130 22 70 50 4 52C-60 52 -116 38 -134 6Z', W, { s: 18, lo: SH, hi: '#fff', in: B.fur(0, 0, 120, 44, 70, 20, ['#d4d8e6', '#ffffff', '#e6e8f0'], 8, 3.0) });
    g += pv('p-head', 116, -18, kubi([[104, -12], [170, -30], [236, -44], [292, -54]], 312, -58, -4, ex));
    g += pv('p-wing p-wingF', -4, -30, `<g transform="translate(-4 -30)">${wing()}</g>`);
    return e('tsuru c-fly', x, y, s, o, g);
  }
  const Y = -250; g += ground(110, 18);
  const leg = (a, q, c) => P(taper([[a, Y + 60], [a + q, -110], [a + q * 0.4, -6]], 13, { a: 0.95, b: 0.7 }), c) + solid(ell(a + q, -112, 9, 10), c, { s: 3 }) + [-26, 2, 30].map(v => P(taper([[a + q * 0.4, -8], [a + q * 0.4 + v * 0.6, -4], [a + q * 0.4 + v, 2]], 7), c)).join('');
  g += leg(-26, -4, dark(LG, 0.3)) + leg(16, 5, LG);
  if (pose === 'spread') g += `<g transform="translate(30 ${Y - 46}) scale(-0.86 0.86) rotate(-6)">${pv('p-wing p-wingC', 0, 0, wing())}</g>`;
  for (let i = 0; i < 7; i++) g += feather([[-70, Y - 26 + i * 7], [-134, Y + 4 + i * 9], [-186 + i * 4, Y + 46 + i * 11]], 32, BK);
  g += solid(`M-116 ${Y - 4}C-104 ${Y - 58} -40 ${Y - 78} 24 ${Y - 74}C78 ${Y - 70} 112 ${Y - 38} 108 ${Y - 2}C98 ${Y + 44} 46 ${Y + 74} -8 ${Y + 70}C-66 ${Y + 66} -108 ${Y + 36} -116 ${Y - 4}Z`, W, { s: 19, lo: SH, hi: '#fff', in: B.fur(-8, Y, 104, 64, 90, 20, ['#d4d8e6', '#ffffff', '#e6e8f0'], 8, 2.7) });
  if (pose !== 'spread') g += solid(`M-126 ${Y + 10}C-90 ${Y - 60} -10 ${Y - 68} 50 ${Y - 44}C56 ${Y - 2} 10 ${Y + 40} -50 ${Y + 38}C-84 ${Y + 36} -112 ${Y + 26} -126 ${Y + 10}Z`, W, { s: 14, lo: SH, hi: '#fff', in: [0, 1, 2, 3].map(i => LN(`M${40 - i * 12} ${Y - 40 + i * 14}Q${-40 - i * 6} ${Y - 26 + i * 16} ${-112 + i * 10} ${Y + 10 + i * 8}`, '#b8c0d6', 3.4, op(0.7))).join('') });
  if (o.bend) g += pv('p-head', 86, Y - 30, kubi([[74, Y - 26], [140, Y - 66], [186, Y - 30], [214, Y + 16]], 226, Y + 38, 44, ex));
  else g += pv('p-head', 86, Y - 30, kubi([[78, Y - 20], [132, Y - 60], [118, Y - 140], [130, Y - 214]], 140, Y - 236, o.up ? -14 : 4, ex));
  if (pose === 'spread') g += pv('p-wing p-wingF', -20, Y - 40, `<g transform="translate(-20 ${Y - 40}) rotate(-10)">${wing()}</g>`);
  return e('tsuru', x, y, s, o, g);
}
const plume = (x, y, a, s = 1) => pv('pet', x, y, `<g transform="translate(${x} ${y}) rotate(${a}) scale(${s})">${solid('M-34 6C-22 -14 14 -18 38 -6C24 10 -10 16 -34 6Z', '#fffdf8', { s: 6, lo: SH, e: 0.3, in: LN('M-40 8Q0 -2 34 -6', '#b8c0d6', 2) })}</g>`);

// ---------------------------------------------------------------- もの
function wana(x, y, s) { return at(x, y, s, ground(60) + solid('M-14 4L-12 -92L12 -96L16 4Z', '#7a563a', { s: 8 }) + P(taper([[0, -40], [90, 6], [190, -10], [290, 2]], 11, { a: 0.9, b: 0.9 }), '#b08a54') + strands(Array.from({ length: 18 }, (_, i) => [[20 + i * 14, -28 + (i < 6 ? i * 4 : 18)], [30 + i * 14, -12 + (i < 6 ? i * 4 : 12)]]), 4, '#e0c48c', 0.7) + LN('M-18 -48Q0 -40 18 -50M-18 -36Q0 -28 18 -38', '#c9a26a', 7)); }
const rope = (x, y, s) => at(x, y, s, P(taper([[-150, 0], [-90, -14], [-20, 8], [60, -8], [140, 4]], 11, { a: 0.9, b: 0.7 }), '#b08a54') + LN(ell(-160, 2, 26, 10), '#b08a54', 9) + strands(Array.from({ length: 16 }, (_, i) => [[-140 + i * 17, -6], [-132 + i * 17, 6]]), 4, '#e0c48c', 0.7));
const takigi = () => { const R = rng(8); let w = ''; [[-44, 8], [-22, -8], [-2, 4], [20, -10], [40, 6], [-32, 20], [8, 22], [30, 24]].forEach(b => { const c = R.pick(['#8a6240', '#9c7048', '#7a563a', '#a87c52']); w += solid(`M${b[0] - 11} ${-180 + b[1]}L${b[0] + 11} ${-184 + b[1]}L${b[0] + 9} 70L${b[0] - 9} 72Z`, c, { s: 8 }) + solid(ell(b[0], -182 + b[1], 11, 7), '#dcb785', { s: 5 }); }); for (const yy of [-112, 22]) w += solid(`M-60 ${yy}Q0 ${yy + 16} 58 ${yy - 4}L58 ${yy + 10}Q0 ${yy + 30} -60 ${yy + 14}Z`, '#cfae74', { s: 5 }); return at(66, -232, 1, w, 16); };
function hata(x, y, s, o = {}) { // はたおりき
  const c = '#8a5f3c', b = (X, Y, w, h) => L.beam(X, Y, w, h, c, 3); let g = ground(230, 26);
  g += b(-206, -430, 30, 430) + b(176, -430, 30, 430) + b(-226, -440, 452, 28) + b(-206, -300, 412, 20);
  for (let i = 0; i < 34; i++) g += LN(`M${-160 + i * 9.7} -412L${-150 + i * 9.1} -170`, i % 2 ? '#fffdf4' : '#d8d4dc', 2.6, op(0.9));
  g += b(-176, -330, 352, 16) + b(-176, -262, 352, 16) + b(-240, -186, 480, 30);
  g += solid('M-152 -170L152 -170L146 -44Q0 -30 -146 -44Z', '#fdfaf2', { s: 14, lo: '#a8b0cc', hi: '#fff', in: [[-90, -120], [-20, -90], [60, -128], [100, -76], [-110, -66], [20, -134]].map(p => [0, 1, 2, 3, 4].map(i => P(ell(p[0] + Math.cos(i * 1.257) * 8, p[1] + Math.sin(i * 1.257) * 8, 5.6), i % 2 ? '#f6ccd4' : '#e4d8f2')).join('')).join('') + fold([[-60, -166], [-64, -100], [-58, -44]], 8, '#b8bcd4', 0.6) + fold([[70, -166], [74, -100], [66, -44]], 8, '#b8bcd4', 0.6) });
  return at(x, y, s, g + b(-196, -48, 392, 24) + b(-250, -30, 500, 30));
}
// ひかる ぬの
const nuno = () => at(0, 0, 1, solid('M-112 -44L104 -52L120 -8L-104 6Z', '#fdfaf4', { s: 11, lo: '#b4a8d8', hi: '#fff', in: [[-70, -22], [-20, -30], [34, -22], [82, -30]].map((p, j) => [0, 1, 2, 3, 4].map(i => P(ell(p[0] + Math.cos(i * 1.257) * 8, p[1] + Math.sin(i * 1.257) * 7, 5.4), ['#f6b8c8', '#c8b4ec', '#a8dcd0', '#f8dc9a'][j])).join('')).join('') }) + solid('M-104 6L120 -8L122 8L-102 22Z', '#e8dcf4', { s: 5 }) + solid('M-102 20L122 6L120 22L-100 36Z', '#fdf6e4', { s: 5 }));
// ゆきの けしき
const RIDGE = [[-60, 640], [160, 520], [330, 430], [520, 560], [760, 610], [980, 560], [1180, 440], [1340, 520], [1660, 640]];
const snowmt = (seed, c = '#8a9cc0', mist = '#e8e4ea', pts = RIDGE) => S.range(pts, 720, c, { snow: true, seed, amp: 16, mist });
const FIELD = [[-60, 740], [400, 712], [900, 738], [1300, 716], [1660, 736]];
const pineRow = (l, o) => l.map(q => at(q[0], q[1], q[2], L.snowpine(q[3] || 3, o))).join('');
// ゆきの したから のぞく かれくさ
const karekusa = (x, y, s, seed) => T.grass(x, y, s, { seed, pal: ['#8f7a54', '#ac9464', '#c8b07c', '#e2cf9c'] });
module.exports = { jii, baa, musume, tsuru, plume, wana, rope, takigi, hata, nuno, snowmt, FIELD, pineRow, karekusa };
