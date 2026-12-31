// 舌切りすずめの 絵の部品（たけやぶ・すずめの おやど・おばけ・のり）
'use strict';
const B = require('../../../tools/paint/base'), L = require('../../../tools/paint/land'), F = require('../../../tools/paint/folk'), C = require('../../../tools/paint/cast'), W = require('../../../tools/paint/town'), KG = require('../../kaguya/src/art'), OM = require('../../omusubi/src/art');
const { n, mix, dark, light, ell, box, taper, blob, P, LN, op, bl, at, solid, clip, soft, fold, ground, lg, e, pv, rng, strands, S, T } = B;

const jii = (x, y, s, o = {}) => F.person('jii', x, y, s, { robe: '#b8743c', pat: 'kasuri', patc: '#f6e0b8', gap: 48, vest: '#4f6a7c', obi: '#6a4a34', trim: '#f0e8d0', hair: 'tufts', beard: 'full', expr: 'gentle', ...o });
const baa = (x, y, s, o = {}) => F.person('baa', x, y, s, { robe: '#8a4f6c', pat: 'stripe', patc: '#c890a8', gap: 54, obi: '#5a6a5c', apron: '#e6dcc4', trim: '#e8d4d8', hair: 'bun', hairc: '#b8b0ac', pin: '#7a5a9c', browc: '#7d7470', expr: 'grumpy', ...o });
// たけやぶの なか。o.light = [x, y, r] こもれびの まんなか
const SKYC = { day: [['#7fae88', 0], ['#c4d89c', 0.45], ['#f0f0c0', 0.66], ['#b4cc80', 1]], eve: [['#4f7a64', 0], ['#a4b878', 0.4], ['#f0dc98', 0.62], ['#c4b468', 1]], night: [['#142238', 0], ['#22405a', 0.45], ['#38627a', 0.66], ['#26485a', 1]] };
function yabu(kind = 'day', o = {}) {
  const [lx, ly, lr] = o.light || [800, 540, 480], gc = kind === 'night' ? '#8fc4d8' : '#fff6b8';
  let g = P(box(0, 0, 1600, 1200), lg(SKYC[kind].map(q => [q[1], q[0]]))) + soft(ell(lx, ly, lr, lr * 0.82), gc, kind === 'night' ? 0.35 : 0.75, 60) + KG.grove(kind, { seed: o.seed || 5, y: o.y }) + (o.mid || '') + S.meadow([[-60, 790], [500, 770], [1000, 784], [1660, 776]], { pal: kind === 'night' ? 'night' : 'bamboo', seed: o.seed || 9, k: 3000 });
  if (o.path !== false) g += S.pathway(o.pl || [[720, 780], [660, 880], [540, 1030], [360, 1220]], o.pr || [[820, 780], [880, 880], [1020, 1030], [1220, 1220]], { pal: kind === 'night' ? 'night' : 'bamboo', c: kind === 'night' ? '#6a7484' : '#dcc896', seed: 5 });
  if (kind === 'night' && o.path !== false) g = g.replace(/#(c4a576|efdcb2|b8986c|f7e8c6|b9a88c|a8a090|cdbb9a)\b/g, m => ({ '#c4a576': '#5a6478', '#efdcb2': '#8a94a4', '#b8986c': '#4c586c', '#f7e8c6': '#98a4b4', '#b9a88c': '#7a8494', '#a8a090': '#6a7484', '#cdbb9a': '#8a94a4' })[m]);
  g += soft(ell(lx, 900, lr, 90), gc, kind === 'night' ? 0.2 : 0.5, 34);
  (o.big || [[70, 100], [1530, 104]]).forEach((q, i) => { g += KG.culm(q[0], -30, 1160, q[1], KG.BC[kind], 5 + i * 4, { ls: 1.4, lf: 0.8 }); });
  return g + S.vignette(kind === 'night' ? '#0c1424' : '#2a3a20', 0.42);
}
// すずめの おやど
const oyado = (x, y, s, lit) => at(x, y, s, T.houseArt({ evening: lit, seed: 9 }) + W.noren(-116, -236, 224, 66, '#c8503f') + [-330, 330].map(v => at(v, -40, 1, soft(ell(0, -100, 80), '#ffd98a', lit ? 0.6 : 0.2, 20))).join(''));
// おやどの なか（まどの そとは たけ）
function zashiki(seed, o = {}) {
  const out = P(box(0, 0, 1600, 1200), lg([[0, '#7fae88'], [0.5, '#e8eeb8'], [1, '#a4c070']])) + KG.grove('day', { seed: 7 }) + S.meadow([[-60, 800], [800, 780], [1660, 800]], { pal: 'bamboo', k: 1400 });
  return L.room({ wall: ['#a87c50', '#eccb8c', '#d8b070'], floor: ['#94904f', '#c4bc74', '#aaa258'], tatami: true, wood: '#7a4a38', seed, glow: [800, 700, 520], ...o }) + L.windowBox(270, 210, 330, 340, out, { wood: '#7a4a38', bars: 1 }) + L.windowBox(1000, 210, 330, 340, out, { wood: '#7a4a38', bars: 1 }) + W.byobu(660, 250, 280, 400, [[60, 120], [120, 70], [190, 130], [230, 90], [90, 220], [200, 240]].map((q, i) => T.flowerHead(q[0], q[1], 17, ['#e8788a', '#fbe6e2', '#d8506a'][i % 3])).join('') + solid(taper([[40, 390], [110, 240], [230, 60]], 17, { a: 1, b: 0.4 }), '#6a4a44', { s: 5 }), { k: 2 }) + L.gloom(800, 760, '#3a1c10', 0.4);
}
// のりの おわん（しろい のり）
const nori = (x, y, s) => e('nori', x, y, s, { tap: true }, ground(100, 14) + solid('M-92 -84C-90 -34 -56 -8 -36 0L36 0C56 -8 90 -34 92 -84Z', '#8a5f46', { s: 15, hi: '#e0b48c', in: P(taper([[-90, -58], [0, -40], [90, -58]], 7, { a: 1, b: 1 }), '#e6cfa4', op(0.8)) }) + solid(ell(0, -84, 92, 21), '#6a4634', { s: 6 }) + solid('M-80 -84C-60 -108 -20 -98 6 -106C40 -108 66 -98 80 -84Q0 -58 -80 -84Z', '#fdfaf2', { s: 8, lo: '#b8b4c4' }) + P(taper([[20, -92], [70, -130], [110, -176]], 11, { a: 0.8, b: 0.8 }), '#c89a62'));
// おばけ（こわくない）
const eye = (x, y, r) => P(ell(x, y, r), '#fffdf4') + P(ell(x + r * 0.08, y + r * 0.08, r * 0.58), INK) + P(ell(x - r * 0.18, y - r * 0.2, r * 0.22), '#fff');
const INK = F.INK;
const kuchi = (x, y, w, t = true) => { const d = `M${x - w} ${y}Q${x} ${y + w * 0.36} ${x + w} ${y}C${x + w * 0.8} ${y + w * 1.1} ${x - w * 0.8} ${y + w * 1.1} ${x - w} ${y}Z`; return clip(d, P(d, '#8e3431') + (t ? soft(ell(x, y + w * 0.96, w * 0.6, w * 0.4), '#ef8b80', 1, 1) : '')); };
function obake(x, y, s, o = {}) { const c = o.c || '#eef0fa'; return e('obake c-live', x, y, s, o, pv('p-tail', 0, -40, solid('M-40 -70C-30 -20 -60 10 -20 30C10 44 40 30 66 44C40 0 60 -30 44 -72Z', c, { s: 12, lo: '#a4a8cc' })) + [-1, 1].map(k => solid(taper([[k * 50, -110], [k * 92, -120], [k * 104, -86]], 34, { a: 0.8, b: 0.6 }), c, { s: 8, lo: '#a4a8cc' })).join('') + solid('M-66 -60C-84 -150 -60 -226 0 -226C60 -226 84 -150 66 -60Q0 -30 -66 -60Z', c, { s: 22, lo: '#a4a8cc', hi: '#ffffff' }) + pv('p-head', 0, -100, pv('p-eyes', 0, -156, eye(-26, -156, 16) + eye(26, -156, 16)) + [-1, 1].map(k => soft(ell(k * 44, -128, 13, 8), '#f0a0a4', 0.8, 3)).join('') + kuchi(0, -126, 15))); }
function karakasa(x, y, s, o = {}) { return e('karakasa c-live', x, y, s, o, ground(60) + solid('M-10 -90L-9 -14L9 -14L10 -90Z', '#f2c6a4', { s: 5 }) + solid('M-30 -14H32L36 0H-34Z', '#a8743f', { s: 4 }) + solid('M0 -330C-20 -250 -90 -130 -110 -86Q-82 -104 -56 -84Q-28 -104 0 -84Q28 -104 56 -84Q82 -104 110 -86C90 -130 20 -250 0 -330Z', '#c8584c', { s: 20, hi: '#ffb494', in: [-0.66, -0.33, 0, 0.33, 0.66].map(u => P(taper([[0, -326], [u * 60, -200], [u * 112, -84]], 6), '#8a2f2c', op(0.6))).join('') }) + pv('p-head', 0, -120, pv('p-eyes', 0, -190, eye(0, -190, 30)) + kuchi(0, -146, 24) + solid('M-13 -130C-16 -96 14 -96 13 -130Z', '#f08a88', { s: 4 }))); }
function bakechochin(x, y, s, o = {}) { return e('chochin c-live', x, y, s, o, soft(ell(0, -120, 190), '#ffc060', 0.55, 34) + solid(box(-44, -240, 88, 18), '#3d302c', { s: 5 }) + solid(box(-44, -26, 88, 16), '#3d302c', { s: 5 }) + solid('M-52 -224C-110 -180 -110 -70 -52 -26L52 -26C110 -70 110 -180 52 -224Z', '#f0b45c', { s: 24, hi: '#fff0b8', lo: '#c8683c', in: [-200, -172, -144, -116, -88, -60].map(v => P(taper([[-100, v], [0, v + 12], [100, v]], 5), '#b86a34', op(0.5))).join('') }) + pv('p-head', 0, -60, pv('p-eyes', 0, -150, eye(-34, -150, 20) + eye(34, -150, 20)) + kuchi(0, -112, 28) + solid('M-16 -92C-22 -44 20 -44 16 -92Z', '#f08a88', { s: 5 }))); }
module.exports = { jii, baa, yabu, oyado, zashiki, nori, obake, karakasa, bakechochin, tsuzura: OM.tsuzura, kobans: OM.kobans };
