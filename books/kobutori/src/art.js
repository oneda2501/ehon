// こぶとりじいさんの 絵の部品（こぶ・きの うろ・おにの えんかい）
'use strict';
const B = require('../../../tools/paint/base'), L = require('../../../tools/paint/land'), F = require('../../../tools/paint/folk'), C = require('../../../tools/paint/cast');
const { n, mix, dark, light, ell, box, taper, blob, P, LN, op, bl, at, solid, clip, soft, fold, ground, lg, rg, e, pv, rng, strands, S, T } = B;

// こぶ。side: 1 = 画面の みぎ、-1 = ひだり
const kobu = (side = 1, c = F.OLD, r = 34) => solid(ell(side * 84, 42, r, r * 1.04), c, { s: 14, hi: '#fff0d8', lo: '#b87a5c', in: soft(ell(side * 84, 52, r * 0.7, r * 0.5), '#ee8a78', 0.5, 7) + soft(ell(side * 84 - r * 0.36, 42 - r * 0.42, r * 0.26, r * 0.18), '#fffaf0', 0.85, 2) });
const jii = (x, y, s, o = {}) => F.person('jii', x, y, s, { robe: '#c06a3c', pat: 'leaf', patc: '#f8dca8', gap: 52, vest: '#6f8a5c', obi: '#5a4030', trim: '#f3e6cc', hair: 'tufts', nub: true, beard: 'short', expr: 'happy', ...o, crown: (o.kobu === false ? '' : kobu(1)) + (o.crown || '') });
const baa = (x, y, s, o = {}) => F.person('baa', x, y, s, { robe: '#5f86a8', pat: 'plum', patc: '#eaf4fa', gap: 58, obi: '#d98a5c', apron: '#f6ecd8', trim: '#f0eee4', hair: 'bun', pin: '#d8504a', expr: 'happy', ...o });
const tonari = (x, y, s, o = {}) => F.person('tonari', x, y, s, { robe: '#6a5a94', pat: 'stripe', patc: '#a89acc', gap: 54, obi: '#4a3f38', trim: '#e0d8ec', hair: 'chonmage', hairc: '#7d7672', beard: 'mustache', beardc: '#7d7672', browc: '#6a625e', expr: 'grumpy', ...o, crown: (o.kobu === false ? '' : kobu(-1)) + (o.two ? kobu(1) : '') + (o.crown || '') });

// ---------------------------------------------------------------- もり（よる）。まんなかに ひろば
function mori(kind, seed, o = {}) {
  const night = kind === 'night', time = kind; let g = C.land(time, seed, { ridge: o.ridge || 'soft', moon: o.moon, sun: o.sun, k: 3000, flowers: o.flowers === undefined ? 40 : o.flowers, mid: o.mid });
  const kd = night ? 'night' : o.leaf || 'round', tr = (x, y, s, sd) => { const t = C.tree(x, y, s, sd, kd); return night ? t.replace(/#7d5a3e/g, '#3f3a4c') : t; };
  g += [[420, 790, 0.9, 5], [1200, 790, 0.95, 7], [700, 770, 0.7, 9], [960, 776, 0.72, 6]].filter((_, i) => !(o.skip || []).includes(i)).map(q => tr(...q)).join('');
  return g + (o.near === false ? '' : tr(70, 960, 2.3, 11) + tr(1540, 960, 2.4, 6));
}
// おおきな きの うろ（なかに 入れる）。基準 = ねもとの 中央
function uro(x, y, s, o = {}) {
  const c = o.c || '#7a5a48', R = rng(4), k = o.night;
  const d = 'M-330 20C-250 -40 -240 -200 -236 -400C-234 -640 -250 -800 -300 -960L330 -960C270 -800 250 -640 250 -400C252 -200 262 -40 350 20Q0 60 -330 20Z', h = 'M-150 4C-176 -140 -150 -400 -6 -420C146 -404 176 -140 152 4Q0 26 -150 4Z';
  return { back: at(x, y, s, soft(ell(8, 14, 400, 40), '#1c2430', 0.5, 14) + solid(d, c, { s: 44, in: strands(Array.from({ length: 90 }, () => { const a = R.pm(280), b = -R() * 940, l = R.in(60, 170); return [[a, b], [a + R.pm(9), b + l / 2], [a * 1.05, b + l]]; }), 12, dark(c, 0.55), 0.5) + strands(Array.from({ length: 50 }, () => { const a = R.in(-240, 60), b = -R() * 940, l = R.in(50, 130); return [[a, b], [a + R.pm(9), b + l / 2], [a * 1.05, b + l]]; }), 9, light(c, 0.35), 0.4) + [[-190, -560], [210, -620], [180, -240]].map(q => solid(ell(q[0], q[1], 34, 26), dark(c, 0.3), { s: 8, in: LN(ell(q[0], q[1], 17, 12), light(c, 0.2), 4) })).join('') }) + solid(h, '#2c1e1a', { s: 34, lo: '#120a0a', hi: '#6a4a38', in: o.lit ? soft(ell(0, -60, 120, 120), '#c88a4c', 0.5, 34) : '' }) + LN(h.replace(/Q0 26 -150 4Z/, ''), light(c, 0.15), 15, op(0.8) + bl(2))),
    front: at(x, y, s, T.foliage([[-300, 6, 60], [-210, 20, 44], [310, 6, 62], [220, 20, 44]], k ? T.LEAF.night : T.LEAF.bush, 6, { size: 13 })) };
}
// たきび（えんかいの まんなか）
const takibi = (x, y, s) => L.fire(x, y, s) + at(x, y, s, [[-96, 16, 24], [-54, 30, 28], [0, 34, 26], [54, 30, 28], [96, 16, 24]].map((q, i) => S.rock(q[0], q[1] + 8, q[2], q[2] * 0.8, i + 3, '#7a7480')).join('')).replace(/^<g/, '<g');
// さけの たる・ごちそう
const taru = (x, y, s) => at(x, y, s, ground(110, 16) + solid('M-84 -170C-104 -110 -104 -60 -84 0L84 0C104 -60 104 -110 84 -170Z', '#d8b078', { s: 18, in: [-54, -18, 18, 54].map(v => P(taper([[v, -168], [v * 1.16, -86], [v, 0]], 4, { a: 1, b: 1 }), '#8f6838', op(0.7))).join('') + [-140, -36].map(v => P(taper([[-100, v], [0, v + 11], [100, v]], 11, { a: 1, b: 1 }), '#8a9a4c')).join('') + solid(ell(0, -84, 38), '#d8504a', { s: 6 }) + P(ell(0, -84, 17), '#fbf3e4') }) + solid(ell(0, -170, 84, 18), '#ecd0a0', { s: 6 }));
const ofuda = (x, y, s) => at(x, y, s, solid(ell(0, 0, 120, 26), '#7aa05c', { s: 8 }) + [[-58, -16], [0, -26], [56, -14], [-26, -4], [28, -2]].map((q, i) => solid(ell(q[0], q[1], 27, 22), ['#e8685c', '#f2b848', '#f6f0e4', '#e89a5c', '#b8d070'][i], { s: 9 })).join(''));
const kanabo = () => solid('M-11 60L-24 -190Q0 -214 24 -190L11 60Z', '#5f6070', { s: 9, hi: '#c0c4d4', in: [[-10, -170], [10, -150], [-8, -122], [9, -98], [-6, -70]].map(q => solid(ell(q[0], q[1], 6.4), '#8a8c9c', { s: 3 })).join('') });
const sakazuki = () => solid('M-34 -10C-26 10 26 10 34 -10Z', '#c83c36', { s: 6 }) + solid(ell(0, -10, 34, 8), '#e86a58', { s: 4 }) + P(ell(0, -10, 26, 5), '#fbeec8', op(0.9));
const taiko = (x, y, s) => e('taiko', x, y, s, { tap: true }, ground(100, 14) + solid(ell(0, -88, 92, 92), '#b8483c', { s: 20 }) + [...Array(16)].map((_, i) => solid(ell(Math.cos(i * 0.393) * 80, -88 + Math.sin(i * 0.393) * 80, 6), '#e6b548', { s: 3 })).join('') + solid(ell(0, -88, 68, 68), '#fbf0d8', { s: 13, lo: '#c8a878', in: [0, 1, 2].map(i => { const a = i * 2.094; return P(ell(Math.cos(a) * 20, -88 + Math.sin(a) * 20, 14), '#3a3440', op(0.9)); }).join('') }));
// しば（せおう）
const seoi = () => { const R = rng(8); let w = ''; for (let i = 0; i < 22; i++) { const y = -330 + (i % 8) * 20 + R.pm(4), c = R.pick(['#8a6240', '#a87c52', '#7a563a', '#9c7048']); w += solid(taper([[-140 + R.pm(12), y], [0, y + R.pm(6)], [140 + R.pm(12), y + R.pm(5)]], R.in(16, 24), { a: 0.85, b: 0.7 }), c, { s: 5 }); } return w + [-80, 80].map(k => P(taper([[k, -340], [k + 6, -250], [k, -170]], 12, { a: 1, b: 1 }), '#d3b06a')).join(''); };
const ono = () => solid('M-6 60L-5 -150L6 -150L7 60Z', '#a87848', { s: 4 }) + solid('M4 -160C36 -170 60 -158 70 -140L66 -108C44 -100 26 -104 4 -116Z', '#9aa2ae', { s: 7, hi: '#f4f6f8' });
const ame = (k, seed) => { const R = rng(seed); return Array.from({ length: k }, () => { const x = Math.round(R() * 1600), y = Math.round(R() * 1100), l = R.pick([60, 80]); return `<g class="pet" style="transform-origin:${x}px ${y}px"><g transform="translate(${x} ${y})" data-paint="raw">${P(taper([[0, 0], [-l * 0.12, l * 0.5], [-l * 0.24, l]], 5), '#d8e8f4', op(0.75))}</g></g>`; }).join(''); };
const kobuBall = (x, y, s) => e('kobu', x, y, s, { tap: true }, `<g transform="translate(-84 -42)">${kobu(1)}</g>`);
module.exports = { kobu, jii, baa, tonari, mori, uro, takibi, taru, ofuda, kanabo, sakazuki, taiko, seoi, ono, ame, kobuBall };
