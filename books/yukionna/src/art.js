// 雪女の 絵の部品（ゆきおんな・おゆき・みのきち・ゆきげしき・ゆきの けっしょう）
'use strict';
const B = require('../../../tools/paint/base'), L = require('../../../tools/paint/land'), F = require('../../../tools/paint/folk'), C = require('../../../tools/paint/cast'), KJ = require('../../kasajizo/src/art');
const { n, mix, dark, light, ell, box, taper, blob, P, LN, op, bl, at, solid, clip, soft, fold, ground, lg, rg, e, pv, rng, strands, S, T } = B;

// ゆきの けっしょう
const kessho = (x, y, r, c = '#ffffff', a = 0) => `<g transform="translate(${n(x)} ${n(y)}) rotate(${a})">` + LN(Array.from({ length: 6 }, (_, i) => { const t = i * 1.047, u = Math.cos(t), v = Math.sin(t), q = (d, k, s) => { const bx = u * r * d, by = v * r * d, b = t + s * 0.9; return `M${n(bx)} ${n(by)}l${n(Math.cos(b) * r * k)} ${n(Math.sin(b) * r * k)}`; }; return `M0 0L${n(u * r)} ${n(v * r)}` + q(0.55, 0.3, 1) + q(0.55, 0.3, -1) + q(0.8, 0.2, 1) + q(0.8, 0.2, -1); }).join(''), c, Math.max(2, r * 0.09)) + P(ell(0, 0, r * 0.16), c) + '</g>';
const kesshoF = (x, y, r, a) => pv('spk', x, y, `<g data-paint="raw">${soft(ell(x, y, r * 1.1), '#d8ecff', 0.45, 8)}${kessho(x, y, r, '#ffffff', a)}</g>`);
const kazari = () => `<g transform="translate(-58 -66)">${soft(ell(0, 0, 26), '#ffffff', 0.6, 5)}${kessho(0, 0, 25, '#a8d0f4', 10)}${kessho(0, 0, 22, '#f4fbff', 10)}</g>` + [0, 1, 2].map(i => solid(ell(-72 - i * 3, -44 + i * 15, 5), '#d4ecff', { s: 3, hi: '#ffffff' })).join('');
const yuki = (x, y, s, o = {}) => F.person('yuki', x, y, s, { build: 'lady', robe: '#eef3fc', pat: 'yuki', patc: '#b4cdee', gap: 76, trim: '#ffffff', layers: ['#c4d8f4', '#dfe4f8', '#b8c4ec'], obi: '#a4bce6', obi2: '#ffffff', hair: 'hime', hairc: '#34406a', trail: true, wide: 1.5, cuff: '#cfdff6', hemc: '#d4e2f8', skin: '#f8eef0', cheek: '#f0a4b8', crown: kazari(), expr: 'gentle', ...o });
const oyuki = (x, y, s, o = {}) => F.person('oyuki', x, y, s, { build: 'lady', robe: '#8fa8dc', pat: 'yuki', patc: '#f4f8ff', gap: 66, trim: '#fdf6f0', layers: ['#f0c4cc'], obi: '#e08a7c', obi2: '#fff0dc', hair: 'tied', hairc: '#34344c', skin: '#fbe8e2', crown: at(58, -54, 1, kessho(0, 0, 17, '#f4fbff')), expr: 'gentle', ...o });
const mino = (x, y, s, o = {}) => F.person('mino', x, y, s, { build: 'man', robe: '#4a6a8c', pat: 'kasuri', patc: '#c0d4e4', gap: 48, obi: '#b8743c', trim: '#eee4cc', hair: 'topknot', expr: 'smile', ...o });
const mosaku = (x, y, s, o = {}) => F.person('mosaku', x, y, s, { robe: '#7a6a54', pat: 'stripe', patc: '#a89878', gap: 54, vest: '#a8583c', obi: '#4a3f38', trim: '#e8dcc0', hair: 'tufts', beard: 'full', expr: 'gentle', ...o });
const KID = [{ robe: '#e0685c', pat: 'dots', patc: '#ffeadc', hair: 'okappa', bow: '#fbf0e0', obi: '#6a86b8' }, { robe: '#5f9a84', pat: 'kasuri', patc: '#dcf0e4', hair: 'topknot', obi: '#d9843c' }, { robe: '#e8b04c', pat: 'yuki', patc: '#fffbe8', gap: 46, hair: 'okappa', knot: '#d8504a', obi: '#6a7ab0' }];
const kid = (i, x, y, s, o = {}) => F.person('kid' + i, x, y, s, { build: 'child', trim: '#fff6e8', expr: 'happy', hairc: '#34303c', ...KID[i], ...o });
// みの（わらの かっぱ）と かさ
function minogasa(k = 1) { const R = rng(6); return Array.from({ length: 230 }, () => { const v = R(), u = R.pm(1), x = u * (56 + v * 62), y = -276 + v * 190, l = R.in(34, 74); return P(taper([[x, y], [x + u * 9, y + l * 0.5], [x + u * 15, y + l]], R.in(6, 11), { a: 0.7, b: 0.2 }), R.pick(['#a8854a', '#c8a45c', '#8f6c3c', '#e0c480', '#b8904e'])); }).join('') + P(taper([[-54, -268], [0, -250], [54, -268]], 13, { a: 0.8, b: 0.8 }), '#8f6c3c'); }
const kasaB = () => at(0, -66, 0.92, KJ.kasa(0, 0, 1, { seed: 4 }));

// ---------------------------------------------------------------- ゆきげしき
const YT = {
  day: { sky: 'snow', mts: s => KJ.mts(s), snow: 'day', woods: T.LEAF.snowfar, wm: '#e8e8ee' },
  dawn: { sky: 'snowdawn', mts: s => KJ.mts(s, '#9a9cc8', '#f4d8d0'), snow: 'dawn', woods: T.LEAF.snowfar, wm: '#f4dcd8' },
  dusk: { sky: 'dusk', mts: s => KJ.mts(s, '#6f6c9c', '#c8a4b4'), snow: 'dusk', woods: T.LEAF.duskfar, wm: '#b8a0b8' },
  night: { sky: 'night', mts: s => KJ.mtsNight(s), snow: 'night', woods: T.LEAF.nightfar, wm: '#6a7ab0' },
};
function yukino(time, seed, o = {}) {
  const q = YT[time]; let g = L.sky(q.sky, { seed, sun: o.sun, disc: o.disc, moon: o.moon, stars: o.stars === undefined ? (time === 'night' ? 110 : 0) : o.stars }) + q.mts(seed + 1) + S.woods(712, { seed: seed + 3, pal: q.woods, mist: q.wm }) + L.snowfield(KJ.FIELD, { pal: q.snow, seed: seed + 2 });
  return g + (o.mid || '') + L.snowfield(o.near || [[-60, 850], [340, 826], [800, 852], [1240, 830], [1660, 846]], { pal: q.snow, seed: seed + 5 });
}
const PINE = { day: {}, dawn: { snow: 'dawn' }, night: KJ.NP, dusk: KJ.DP };
const pines = (l, time = 'day') => KJ.pines(l, PINE[time]);
const ashiato = l => l.map(q => soft(ell(q[0], q[1], q[2] || 15, (q[2] || 15) * 0.44), '#7f8fc0', 0.55, 3)).join('');
// ふぶき（よこなぐりの 雪。ながれる）
const fubuki = (k, seed) => { const R = rng(seed); return Array.from({ length: k }, () => { const x = Math.round(R.in(-60, 1640)), y = Math.round(R() * 1100), l = R.pick([90, 140, 190]), v = R.pick([0, 1, 2]); return `<g class="wv"><g transform="translate(${x} ${y})" data-paint="raw">${soft(taper([[l, -18], [l * 0.4, 0], [-l * 0.5, 26]], [7, 11, 16][v]), '#ffffff', [0.85, 0.6, 0.5][v], [1, 2, 5][v])}</g></g>`; }).join(''); };
// ひかる ゆきけむり・といき
const toiki = (x, y, s, r = 0) => e('toiki', x, y, s, { paint: 'raw' }, `<g transform="rotate(${r})">` + [[0, 0, 26], [50, 8, 38], [112, 14, 52], [186, 18, 66], [270, 20, 76]].map(q => soft(ell(q[0], q[1], q[2], q[2] * 0.7), '#eaf4ff', 0.6, 8)).join('') + [[30, -10, 9], [90, 30, 12], [140, -14, 14], [200, 40, 12], [250, -10, 16], [300, 30, 12]].map((q, i) => kessho(q[0], q[1], q[2], '#ffffff', i * 13)).join('') + '</g>');
const uzu = (x, y, s) => e('uzu', x, y, s, { paint: 'raw' }, [0, 1, 2, 3].map(i => { const k = i * 1.571, p = [0, 1, 2, 3, 4].map(j => { const a = k + j * 0.62, r = 150 + j * 74; return [Math.cos(a) * r, Math.sin(a) * r * 0.86]; }); return soft(taper(p, 34, { a: 0.1, b: 0.1 }), '#ffffff', 0.62, 5) + P(taper(p, 7, { a: 0.1, b: 0.1 }), '#ffffff', op(0.85)); }).join('') + Array.from({ length: 22 }, (_, i) => { const R = rng(i + 3), a = R() * 6.28, r = R.in(120, 450); return i % 3 ? P(ell(Math.cos(a) * r, Math.sin(a) * r * 0.86, R.in(4, 9)), '#ffffff', op(0.92)) : kessho(Math.cos(a) * r, Math.sin(a) * r * 0.86, R.in(16, 26), '#ffffff', i * 17); }).join(''));
// ゆきだるま・かまくら
const daruma = (x, y, s) => e('daruma', x, y, s, { tap: true }, soft(ell(4, 0, 110, 18), '#6a7cb4', 0.45, 8) + solid(ell(0, -76, 98, 84), '#fbfaf8', { s: 26, lo: '#a4b4d8' }) + solid(ell(0, -196, 68, 64), '#fdfcfa', { s: 20, lo: '#a4b4d8' }) + solid('M-60 -238C-54 -276 54 -276 60 -238Q0 -220 -60 -238Z', '#d8584c', { s: 8 }) + solid(ell(0, -268, 15, 13), '#fbf0e0', { s: 4 }) + [-1, 1].map(k => P(ell(k * 24, -204, 7.4, 9), F.INK) + P(ell(k * 24 - 2, -208, 2.6), '#fff') + soft(ell(k * 40, -182, 12, 8), '#f0a0a0', 0.8, 3)).join('') + solid(taper([[0, -192], [12, -186], [30, -184]], 15, { a: 0.9, b: 0.1 }), '#ec8436', { s: 4 }) + P(taper([[-18, -170], [0, -160], [18, -170]], 5, { a: 0.4, b: 0.4 }), '#6a4a44') + [-1, 1].map(k => P(taper([[k * 84, -110], [k * 128, -146], [k * 160, -150]], 9, { a: 0.9, b: 0.4 }), '#7a5a44') + P(taper([[k * 132, -148], [k * 142, -172]], 6), '#7a5a44')).join('') + [-96, -66].map(v => P(ell(0, v, 7), '#5a6a9c')).join(''));
const kamakura = (x, y, s, lit = true) => at(x, y, s, soft(ell(6, 8, 300, 34), '#6a7cb4', 0.45, 12) + solid('M-280 10C-290 -180 -170 -300 0 -300C170 -300 290 -180 280 10Q0 40 -280 10Z', '#f8f8fa', { s: 46, lo: '#a4b4d8', hi: '#ffffff' }) + solid('M-104 8C-112 -110 -66 -164 0 -164C66 -164 112 -110 104 8Q0 24 -104 8Z', lit ? '#ffd890' : '#8a9ac8', { s: 24, lo: lit ? '#e8984c' : '#5a6aa0', in: lit ? soft(ell(0, -50, 60, 60), '#fffbe0', 0.9, 20) : '' }));
// こおり・つらら
const tsurara = (x, y, w, k = 9) => Array.from({ length: k }, (_, i) => { const R = rng(i + 4), a = x + (i + 0.5) * w / k, h = R.in(26, 76); return solid(`M${n(a - 11)} ${y}L${n(a + 11)} ${y}L${n(a + 1)} ${n(y + h)}Z`, '#d8ecfa', { s: 5, lo: '#8fb4dc', hi: '#ffffff' }); }).join('');
// ゆきを かぶった うめ
const ume = KJ.umeEda;
module.exports = { kessho, kesshoF, yuki, oyuki, mino, mosaku, kid, minogasa, kasaB, yukino, pines, ashiato, fubuki, toiki, uzu, daruma, kamakura, tsurara, ume };
