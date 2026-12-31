// いくつもの 本に 出てくる なかま と けしきの ひとそろい（たぬき・すずめ・おに・おぼうさん・むらびと・四季の 野山）
'use strict';
const B = require('./base'), L = require('./land'), F = require('./folk'), E = require('../../books/momotaro/src/elders');
const { n, mix, dark, light, smooth, ell, box, taper, blob, P, LN, op, bl, at, solid, clip, soft, fold, ground, lg, rg, e, pv, rng, strands, S, T, fur } = B;
const INK = F.INK;

// ---------------------------------------------------------------- けしき（空 → 山 → 木だち → とおくの野 → てまえの野）
Object.assign(T.LEAF, { fallfar: ['#8a5a44', '#a8704c', '#c48c58', '#dcab70', '#f0cf98'], fallred: ['#7a2c2c', '#a33c30', '#cc5a3a', '#e6804a', '#f7b46a'], ginkgo: ['#8f6a24', '#b98c2c', '#dcb03c', '#f0cc58', '#fbe694'], fresh: ['#4a7a34', '#6b9c40', '#93bd54', '#bcd874', '#e2efa4'] });
Object.assign(S.GRASS, { fresh: ['#5a8f42', '#7ab04e', '#a0cc64', '#cbe38c'], straw: ['#a8823c', '#c9a24c', '#e2c066', '#f3dc92'], paddy: ['#4f8a48', '#6fac50', '#98cc60', '#c8e688'] });
const TIME = {
  day: { sky: 'day', mt: '#8fa4c0', mist: '#f3ead2', woods: T.LEAF.far, wm: '#eef0d2', far: 'far', near: 'day' },
  spring: { sky: 'morning', mt: '#a4aacc', mist: '#fbe6dc', woods: T.LEAF.far, wm: '#f6ecdc', far: 'far', near: 'fresh' },
  morning: { sky: 'morning', mt: '#9aa4c8', mist: '#fbe2cc', woods: T.LEAF.far, wm: '#f8ecd2', far: 'far', near: 'day' },
  autumn: { sky: 'day', mt: '#9c94b8', mist: '#f8e4c8', woods: T.LEAF.fallfar, wm: '#f8e2c0', far: 'dry', near: 'autumn' },
  eve: { sky: 'eve', mt: '#a08ab0', mist: '#fbd9a8', woods: T.LEAF.eve, wm: '#fbe0ae', far: 'eve', near: 'eve' },
  dusk: { sky: 'dusk', mt: '#76709c', mist: '#dcaca8', woods: T.LEAF.duskfar, wm: '#c8a4ac', far: 'dusk', near: 'dusk' },
  night: { sky: 'night', mt: '#34457c', mist: '#7480b4', woods: T.LEAF.nightfar, wm: '#5f6ea4', far: 'night', near: 'night' },
};
const RIDGE = {
  soft: [[-60, 640], [160, 560], [380, 470], [600, 560], [860, 520], [1100, 440], [1340, 540], [1660, 610]],
  left: [[-60, 520], [120, 400], [300, 330], [470, 440], [640, 540], [900, 600], [1200, 570], [1420, 600], [1660, 560]],
  right: [[-60, 610], [220, 570], [480, 600], [760, 560], [980, 470], [1180, 340], [1330, 400], [1500, 500], [1660, 540]],
  low: [[-60, 640], [240, 600], [560, 632], [900, 596], [1240, 634], [1660, 600]],
  twin: [[-60, 600], [180, 480], [330, 400], [470, 500], [680, 590], [900, 590], [1090, 480], [1240, 410], [1390, 500], [1660, 610]],
};
const FAR = [[-60, 706], [300, 690], [700, 714], [1100, 692], [1660, 708]], NEAR = [[-60, 810], [400, 788], [900, 802], [1660, 790]];
/* o: ridge, sun [x,y,r], moon, stars, snow, far/near の ふち, k（草の こさ）, flowers（小花の 数）, mid（てまえの 野の まえに 入れる物） */
function land(time, seed, o = {}) {
  const q = { ...TIME[time], ...o }, night = time === 'night'; let r = S.range(RIDGE[o.ridge || 'soft'], 706, q.mt, { seed: seed + 1, mist: q.mist, snow: o.snow, haze: night ? 0.8 : undefined });
  if (night) r = r.split(light(q.mt, 0.4)).join('#4c5e98');
  let g = L.sky(q.sky, { sun: o.sun, seed, disc: o.disc, stars: o.stars || (night ? 110 : 0), moon: o.moon }) + (o.fuji ? S.range(S.FUJI(...o.fuji), 706, mix(q.mt, '#7f96c4', 0.4), { snow: true, seed: 3, mist: q.mist }) : '') + r + (o.back || '') + S.woods(694, { seed: seed + 4, pal: q.woods, mist: q.wm }) + S.meadow(o.farPts || FAR, { pal: q.far, k: 900, seed: seed + 2 });
  if (o.mid) g += o.mid;
  if (o.nearPts !== null) g += S.meadow(o.nearPts || NEAR, { seed: seed + 6, k: o.k || 3000, pal: q.near });
  if (o.flowers !== 0) g += S.specks(o.flowers || 80, 0, 1600, 860, 1190, seed + 8, o.fcols || (time === 'eve' ? ['#ffe3d0', '#f6b0a8', '#f7cf6e', '#e2a8c0'] : time === 'night' || time === 'dusk' ? ['#8f9ac8', '#a8a4d0', '#c4c0dc'] : time === 'autumn' ? ['#f0a04a', '#e8685c', '#f7d66e', '#fff3dc'] : undefined));
  return g;
}
const TINT = { morning: ['#fff6e6', '#f6dcd4', '#c8b0cc'], eve: ['#ffe3bd', '#f2b7a0', '#a9789a'], dusk: ['#e8b8bc', '#b892b4', '#7a6ca4'], night: ['#8f9cd0', '#6a7ab8', '#3f4f90'] };
TINT.spring = TINT.morning;
const clouds = (time, l) => l.map(q => T.cloud(q[0], q[1], q[2], { seed: q[3] || 2, ...(TINT[time] ? { tint: TINT[time] } : {}) })).join('');
const GP = { eve: ['#5a5a36', '#85803f', '#b39d4e', '#dcc06c'], night: ['#1a3040', '#26485a', '#386470', '#548484'], dusk: ['#3c3c50', '#565464', '#7a6e70', '#a08c78'], autumn: ['#7a6a30', '#a08a40', '#c8a854', '#e8cc80'], snow: ['#8f7a54', '#ac9464', '#c8b07c', '#e2cf9c'], spring: ['#4f8f42', '#6fb04e', '#98cc60', '#cbe38c'], bamboo: ['#2f5c3c', '#457a44', '#6a9c50', '#9cc068'] };
// 画面の てまえの すみで ゆれる 草花
const corners = (time, l = 60, r = 1550, o = {}) => T.grass(l, 1206, 1.4, { seed: 4, pal: GP[time] }) + T.grass(r, 1206, 1.4, { seed: 7, pal: GP[time] }) + (o.flower === false ? '' : T.flower(l + 84, 1204, 1.1, { color: o.c1 || '#f2a9b8' }) + T.flower(r - 84, 1205, 1.1, { color: o.c2 || '#c6b0de' }));
const tree = (x, y, s, seed, kind) => T.tree(x, y, s, { still: true, seed, kind });
const road = (l, r, o) => S.pathway(l, r, o);
// よこに のびる みち（y0 = おくの ふち、y1 = てまえの ふち）
function yokomichi(y0, y1, o = {}) {
  const R = rng(o.seed || 6), c = o.c || '#dcc294', pal = S.GRASS[o.pal || 'day'], ed = (y, a) => [-60, 200, 480, 760, 1040, 1320, 1660].map((x, i) => [x, y + ((i * 37) % 11 - 5) * a]), t = ed(y0, 1.6), b = ed(y1, 2.4), d = smooth(t) + smooth(b.slice().reverse()).replace(/^M/, 'L') + 'Z'; let s = '', g = '';
  for (let i = 0; i < 200; i++) { const v = R(), y = y0 + v * (y1 - y0), x = R.in(-60, 1600), w = 40 + v * 120; s += soft(taper([[x, y], [x + w / 2, y - 3], [x + w, y]], 4 + v * 9), R.pick([light(c, 0.4), dark(c, 0.2), light(c, 0.2), dark(c, 0.12)]), R.in(0.25, 0.55), 1); }
  for (let i = 0; i < 40; i++) { const v = R(), x = R() * 1600, y = y0 + 10 + v * (y1 - y0 - 20), q = 3 + v * 7; s += solid(ell(x, y, q * 1.4, q * 0.8), R.pick(['#b9a88c', '#a8a090', '#cdbb9a']), { s: q * 0.6, e: 0.2 }); }
  [[t, 13], [b, 26]].forEach(e2 => { for (let i = 0; i < 260; i++) { const x = R.in(-40, 1640), y = (e2[0] === t ? y0 : y1) + R.pm(7), h = e2[1] * R.in(0.6, 1.3); g += P(taper([[x, y + 4], [x + R.pm(4), y - h * 0.5], [x + R.pm(h * 0.6), y - h]], h * 0.22 + 2), R.pick(pal)); } });
  return soft(d, dark(pal[0], 0.2), 0.4, 8) + clip(d, P(d, c) + s + soft(box(-60, y0 - 10, 1720, 26), dark(c, 0.5), 0.3, 8)) + g;
}
// りょう手を いっしょに ふる
const both = (who, q) => [['wave', who, { ...q }], ['wave', who, { ...q, part: '.p-armL' }]];
// いくつかの 部品を ひとまとめに 動かす
const bundle = (name, x, y, inner, o = {}) => e(name, x, y, 1, o, `<g transform="translate(${-x} ${-y})">${inner}</g>`);
const butterfly = (x, y, c) => pv('x-fly', x, y, at(x, y, 1, [-1, 1].map(k => solid(`M0 0C${k * 8} -34 ${k * 44} -38 ${k * 40} -10C${k * 46} 14 ${k * 14} 24 0 4Z`, c, { s: 6 })).join('') + P(taper([[0, -14], [0, 2], [0, 18]], 6), '#5a4438')));
// 手に もつ 物。うでの かたむき a を うちけして まっすぐ 立てる（t = さらに かたむける 角度）
const held = (a, inner, t = 0, dx = 0, dy = 4) => `<g transform="translate(${dx} ${dy}) rotate(${n(-a + t)})">${inner}</g>`;
// びっくりの しるし・おんぷ
const pikkuri = (x, y, s = 1, c = '#fff6c8') => `<g class="x-glow" style="transform-origin:${x}px ${y}px">${[-0.6, 0, 0.6].map(a => P(taper([26, 46, 66].map(r => [x + Math.sin(a) * r * s, y - Math.cos(a) * r * s]), 11 * s), c, op(0.92))).join('')}</g>`;
const onpu = (x, y, s, c) => `<g transform="translate(${x} ${y}) scale(${s})"><g class="x-bub">` + LN('M22 0V-74', c, 8) + solid(ell(6, 2, 20, 15), c, { s: 6 }) + solid('M20 -78C40 -64 58 -56 54 -28C46 -46 34 -48 22 -48Z', c, { s: 4 }) + '</g></g>';
const leafFall = (seed, k, x, y, w, h, cols = ['#e0813c', '#cf5a34', '#eab04a']) => { const R = rng(seed); let s = ''; for (let i = 0; i < k; i++) { const px = Math.round(x + R() * w), py = Math.round(y + R() * h), v = i % 3; s += pv('pet', px, py, `<g transform="translate(${px} ${py}) rotate(${[24, -38, 70][v]})">` + solid('M0 24C-20 12 -20 -10 0 -26C20 -10 20 12 0 24Z', cols[v % cols.length], { s: 6, k: 0.4, in: LN('M0 22V-20', dark(cols[v % cols.length], 0.4), 2, op(0.6)) }) + '</g>'); } return s; };

// ---------------------------------------------------------------- たぬき
const TB = '#94704e', TM = '#493529', TC = '#f3e2c0', tf = [light(TB, 0.45), dark(TB, 0.35)];
const konoha = (x, y, s, r = 0) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})">` + solid('M0 6C-44 -4 -52 -44 -4 -78C42 -46 40 -4 0 6Z', '#7fb04c', { s: 9, hi: '#e4f0a4', in: strands([[[0, 4], [-3, -34], [-4, -70]], [[-1, -14], [-14, -26], [-26, -32]], [[-2, -32], [12, -42], [22, -48]]], 3.4, '#4f7a34', 0.7) }) + P(taper([[0, 4], [3, 14], [10, 22]], 5), '#5f7a34') + '</g>';
function tanukiHead(ex, look = 0, o = {}) {
  let h = ''; for (const k of [-1, 1]) h += pv('p-ear', k * 56, -52, solid(ell(k * 60, -64, 26, 27), TB, { s: 9, in: soft(ell(k * 61, -60, 14, 15), TM, 0.9, 3) }));
  const d = 'M-82 0C-86 -56 -46 -82 0 -82C46 -82 86 -56 82 0C86 16 100 26 100 34C84 40 84 46 76 52C56 68 30 72 0 72C-30 72 -56 68 -76 52C-84 46 -84 40 -100 34C-100 26 -86 16 -82 0Z';
  const mask = k => `M${k * 12} -4C${k * 16} -28 ${k * 50} -34 ${k * 66} -12C${k * 80} 8 ${k * 84} 26 ${k * 78} 32C${k * 60} 34 ${k * 18} 26 ${k * 12} -4Z`;
  h += solid(d, TB, { s: 17, lo: '#5a4032', hi: '#e0bc90', in: fur(0, -16, 82, 60, 110, 13, tf, 4) + soft(ell(0, 40, 54, 30), TC, 1, 5) + soft(ell(-88, 32, 26, 14), TC, 0.8, 4) + soft(ell(88, 32, 26, 14), TC, 0.8, 4) + [-1, 1].map(k => soft(ell(k * 34, -38, 22, 10), TC, 0.85, 4) + soft(mask(k), TM, 0.94, 2)).join('') + soft('M-10 -78L10 -78L6 -8L-6 -8Z', TC, 0.4, 5) });
  h += [-1, 1].map(k => soft(ell(k * 62, 38, 16, 10), '#f08a78', 0.75, 4)).join('');
  h += pv('p-eyes', 0, 0, [-1, 1].map(k => { const x = k * 36; return ex === 'happy' || ex === 'gentle' ? P(taper([[x - 14, 7], [x, -8], [x + 14, 7]], 7, { a: 0.4, b: 0.4 }), '#fff3dc') : ex === 'cry' || ex === 'calm' || ex === 'sleep' ? P(taper([[x - 14, -3], [x, 9], [x + 14, -3]], 7, { a: 0.4, b: 0.4 }), '#fff3dc') : P(ell(x, 0, ex === 'surprised' ? 17 : 15, ex === 'surprised' ? 19 : 16), '#fffaf0') + P(ell(x + look, 1, ex === 'surprised' ? 8 : 10.5, ex === 'surprised' ? 10 : 12.5), '#241712') + P(ell(x - 3.4 + look, -4, 4.2), '#fff') + P(ell(x + 4 + look, 6, 2), '#fff', op(0.8)) + (ex === 'grumpy' || ex === 'sly' ? P(box(x - 20, -22, 40, ex === 'sly' ? 17 : 15), TM) : ''); }).join(''));
  if (['cry', 'sorry'].includes(ex)) h += [-1, 1].map(k => P(`M${k * 50} 12C${k * 50 + 10} 28 ${k * 50 + 7} 42 ${k * 50} 42C${k * 50 - 7} 42 ${k * 50 - 10} 28 ${k * 50} 12Z`, '#a8d8ef') + P(ell(k * 50 - 2, 33, 2.6), '#fff')).join('');
  h += solid('M-15 14C-11 5 11 5 15 14C15 24 6 29 0 29C-6 29 -15 24 -15 14Z', '#2f201b', { s: 6, hi: '#a08478' });
  if (['happy', 'open', 'surprised', 'cry'].includes(ex)) { const m = ex === 'surprised' ? ell(0, 48, 9, 11) : ex === 'cry' ? 'M-16 58C-14 36 14 36 16 58Q0 50 -16 58Z' : 'M-20 38Q0 46 20 38C18 66 -18 66 -20 38Z'; h += clip(m, P(m, '#8e3431') + soft(ell(0, ex === 'cry' ? 60 : 62, 11, 8), '#f0918a', 1, 1)); } else h += P(taper(['sorry', 'grumpy'].includes(ex) ? [[-15, 50], [0, 42], [15, 50]] : [[-19, 40], [0, 52], [19, 40]], 5, { a: 0.4, b: 0.4 }), '#4a2f26');
  h += P(taper([[0, 27], [0, 42]], 4), '#4a2f26') + [-1, 1].map(k => [0, 1].map(i => P(taper([[k * 50, 26 + i * 10], [k * 84, 20 + i * 14], [k * 112, 16 + i * 20]], 3, { a: 0.7, b: 0.1 }), '#6a5044', op(0.8))).join('')).join('');
  return h + (o.leaf ? konoha(0, -76, 0.86, 6) : '') + (o.crown || '');
}
const TPOSE = { stand: [24, -24], cheer: [142, -142], wave: [24, -138], hold: [-32, 32], pray: [-46, 46], open: [72, -72], offer: [20, -84], belly: [-24, 24], run: [96, -118], row: [34, -58], hips: [44, -44] };
const shippo = (x, y, r = 0, s = 1) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})">` + solid('M-8 6C26 18 74 4 92 -40C106 -78 92 -112 62 -116C34 -114 30 -84 22 -60C14 -38 -2 -26 -16 -22Z', TB, { s: 13, lo: '#5a4032', in: fur(50, -56, 50, 60, 60, 15, tf, 7, -0.9) + [[[8, 4], [30, -20], [40, -52]], [[44, 6], [66, -24], [62, -62]]].map(q => P(taper(q, 17, { a: 0.9, b: 0.8 }), TM, op(0.75) + bl(1))).join('') + soft(ell(70, -100, 30, 22), TM, 0.9, 4) }) + '</g>';
function tanuki(x, y, s, o = {}) {
  const ex = o.expr || 'smile', A = o.arms || TPOSE[o.pose || 'stand'], sit = o.sit; let g = o.shadow === false ? '' : ground(sit ? 118 : 96);
  if (o.behind) g += o.behind;
  if (o.tail !== false) g += pv('p-tail', 48, -40, shippo(52, -34, sit ? 14 : 0));
  if (sit) for (const k of [-1, 1]) g += solid(`M${k * 20} -56C${k * 60} -76 ${k * 112} -58 ${k * 116} -28C${k * 116} -6 ${k * 84} 2 ${k * 44} -2Z`, TB, { s: 12, lo: '#5a4032', in: fur(k * 70, -34, 44, 26, 28, 12, tf, 6) }) + solid(ell(k * 110, -30, 21, 28), TM, { s: 7, in: P(ell(k * 112, -24, 9, 11), '#c49a78', op(0.8)) });
  else for (const k of [-1, 1]) g += pv(k < 0 ? 'p-legA' : 'p-legB', k * 34, -70, solid(`M${k * 6} -84C${k * 4} -46 ${k * 14} -28 ${k * 14} -10L${k * 60} -10C${k * 70} -38 ${k * 72} -62 ${k * 66} -90Z`, TB, { s: 11, lo: '#5a4032', in: soft(box(k * 40 - 40, -44, 80, 50), TM, 0.8, 6) }) + solid(ell(k * 39, -10, 30, 14), TM, { s: 7, hi: '#a08070' }));
  const arm = i => { const k = i ? 1 : -1, a = A[i], l = Math.abs(a) > 100 ? 100 : 84; return `<g transform="translate(${k * 62} ${sit ? -166 : -178}) rotate(${a})"><g class="p-arm ${k < 0 ? 'p-armL' : 'p-armR'}">` + solid(`M-21 -6C-27 ${l * 0.5} -24 ${l * 0.8} -20 ${l}Q0 ${l + 26} 20 ${l}C24 ${l * 0.8} 27 ${l * 0.5} 21 -6Q0 -22 -21 -6Z`, TB, { s: 11, lo: '#5a4032', in: fur(0, l * 0.4, 20, l * 0.4, 24, 12, tf, 8, 1.57) + soft(box(-40, l * 0.62, 80, 80), TM, 0.9, 7) }) + ((i ? o.heldR : o.heldL) ? `<g transform="translate(0 ${l + 8})">${i ? o.heldR : o.heldL}</g>` : '') + '</g></g>'; };
  const front = o.front || ['hold', 'pray', 'belly', 'row'].includes(o.pose); if (!front) g += arm(0) + arm(1);
  const Y = sit ? 14 : 0; g += `<g transform="translate(0 ${Y})">` + solid('M-44 -204C-84 -184 -98 -128 -92 -88C-88 -52 -48 -38 0 -38C48 -38 88 -52 92 -88C98 -128 84 -184 44 -204Z', TB, { s: 20, lo: '#5a4032', hi: '#d8b488', in: fur(0, -120, 90, 80, 110, 14, tf, 9, 1.57) + soft(ell(0, -104, 60, 56), TC, 1, 8) + fur(0, -104, 54, 50, 34, 12, ['#fff8e6', '#d8bf98'], 5, 1.57) + P(taper([[-6, -92], [0, -86], [7, -92]], 5), '#a8805c', op(0.8)) }) + (o.torso || '') + '</g>';
  if (o.lap) g += o.lap; if (front) g += arm(0) + arm(1); if (o.frontProp) g += o.frontProp;
  g += soft(ell(0, -196 + Y, 58, 13), '#3a2820', 0.45, 5) + `<g transform="translate(0 ${-252 + Y})${o.tilt ? ` rotate(${o.tilt})` : ''}">${pv('p-head', 0, 56, tanukiHead(ex, o.look, o))}</g>`;
  return e((o.name || 'tanuki') + ' c-live', x, y, s, o, g);
}

// ---------------------------------------------------------------- すずめ。c: まえかけ・リボンの いろ
const SB = '#a2623c', SC = '#fbf3e4', SW = { stand: [20, -20], cheer: [140, -140], wave: [20, -132], hold: [-20, 20], open: [84, -84], offer: [14, -78] };
function suzumeHead(ex, look = 0) {
  let h = solid('M-56 2C-60 -40 -34 -60 0 -60C34 -60 60 -40 56 2C54 32 30 46 0 46C-30 46 -54 32 -56 2Z', SC, { s: 13, lo: '#b8a898', in: soft('M-70 -8C-60 -26 -30 -22 0 -8C30 -22 60 -26 70 -8L70 -80L-70 -80Z', SB, 1, 2) + fur(0, -36, 52, 24, 60, 11, [light(SB, 0.45), dark(SB, 0.35)], 5, 1.4) + [-1, 1].map(k => soft(ell(k * 40, 14, 10, 9), '#4a342c', 0.75, 3)).join('') });
  h += [-1, 1].map(k => soft(ell(k * 32, 24, 12, 7), '#f08a80', 0.7, 4)).join('');
  h += pv('p-eyes', 0, -4, [-1, 1].map(k => ex === 'happy' || ex === 'gentle' ? P(taper([[k * 23 - 9, 1], [k * 23, -10], [k * 23 + 9, 1]], 5, { a: 0.4, b: 0.4 }), INK) : ex === 'cry' || ex === 'calm' ? F.closed(k * 23, -3, 10, 5) : P(ell(k * 23 + look, -4, 8.4, ex === 'surprised' ? 11 : 10), INK) + P(ell(k * 23 - 2.6 + look, -8, 3.2), '#fff') + P(ell(k * 23 + 3 + look, 0, 1.5), '#fff')).join(''));
  if (ex === 'cry') h += [-1, 1].map(k => P(`M${k * 30} 6C${k * 30 + 8} 18 ${k * 30 + 6} 28 ${k * 30} 28C${k * 30 - 6} 28 ${k * 30 - 8} 18 ${k * 30} 6Z`, '#a8d8ef')).join('');
  const op2 = ['happy', 'open', 'surprised', 'cry'].includes(ex);
  if (op2) h += solid('M-10 16Q0 34 10 16Z', '#8e3431', { s: 3 }) ;
  return h + solid('M-14 12C-8 2 8 2 14 12Q0 ' + (op2 ? 18 : 26) + ' -14 12Z', '#6a4a3c', { s: 4, hi: '#d8b090' });
}
const tsubasa = (k, l = 66) => solid(`M-13 -8C-24 ${l * 0.3} -22 ${l * 0.7} -4 ${l + 8}C14 ${l * 0.8} 22 ${l * 0.3} 13 -8Q0 -20 -13 -8Z`, SB, { s: 8, lo: '#5f3424', in: strands([[[-8, 4], [-12, l * 0.5], [-4, l]], [[2, 4], [0, l * 0.5], [0, l * 0.9]], [[9, 6], [11, l * 0.4], [6, l * 0.8]]], 5, '#5f3424', 0.55) + P(taper([[-18, l * 0.36], [0, l * 0.44], [18, l * 0.32]], 6), SC, op(0.9)) });
function suzume(x, y, s, o = {}) {
  const c = o.c || '#e0605a', A = o.arms || SW[o.pose || 'stand'], ex = o.expr || 'smile'; let g = o.shadow === false ? '' : ground(56, 10);
  g += pv('p-tail', 26, -28, solid(taper([[18, -30], [58, -22], [92, -34]], 25, { a: 0.9, b: 0.6 }), dark(SB, 0.25), { s: 6 }));
  for (const k of [-1, 1]) g += P(taper([[k * 20, -18], [k * 20, -4]], 6, { a: 1, b: 1 }), '#d8905c') + [-1, 0, 1].map(v => P(taper([[k * 20, -5], [k * 20 + v * 13, 2]], 6, { a: 0.9, b: 0.6 }), '#d8905c')).join('');
  const arm = i => { const k = i ? 1 : -1; return `<g transform="translate(${k * 44} -82) rotate(${A[i]})"><g class="p-arm ${k < 0 ? 'p-armL' : 'p-armR'}">` + tsubasa(k) + ((i ? o.heldR : o.heldL) || '') + '</g></g>'; };
  const front = o.front || o.pose === 'hold'; if (!front) g += arm(0) + arm(1);
  g += solid('M-34 -104C-58 -86 -62 -40 -46 -20Q0 -2 46 -20C62 -40 58 -86 34 -104Z', SC, { s: 14, lo: '#b8a898', in: soft(ell(-60, -60, 24, 44), SB, 0.8, 7) + soft(ell(60, -60, 24, 44), SB, 0.8, 7) + fur(0, -56, 40, 40, 34, 10, ['#ffffff', '#dccbb4'], 6, 1.57) });
  if (o.apron !== false) g += solid('M-36 -92Q0 -78 36 -92L40 -34Q0 -18 -40 -34Z', c, { s: 8, in: [[-18, -66], [12, -74], [22, -48], [-8, -44]].map(q => P(ell(q[0], q[1], 4), '#fff6e4', op(0.9))).join('') + P(taper([[-42, -36], [0, -23], [42, -36]], 6, { a: 1, b: 1 }), '#fff6e4', op(0.85)) });
  if (front) g += arm(0) + arm(1); if (o.front2) g += o.front2;
  return e((o.name || 'suzume') + ' c-live', x, y, s, o, g + `<g transform="translate(0 -128)">${pv('p-head', 0, 36, suzumeHead(ex, o.look) + (o.bow ? [-1, 1].map(k => solid(`M0 -58C${k * 12} -80 ${k * 38} -80 ${k * 36} -62C${k * 34} -48 ${k * 12} -48 0 -58Z`, c, { s: 5 })).join('') + solid(ell(0, -58, 7), c, { s: 3 }) : '') + (o.crown || ''))}</g>`);
}
// とぶ すずめ（ひだり右は flip）
function suzumeFly(x, y, s, o = {}) {
  const w = (cls, far) => `<g transform="translate(${far ? 10 : -4} -14)">${pv('p-wing' + (far ? ' p-wingB' : ''), 0, 0, solid('M-18 0C-46 -30 -62 -76 -44 -112C-8 -96 26 -44 20 2Q0 14 -18 0Z', far ? dark(SB, 0.25) : SB, { s: 10, lo: '#5f3424', in: strands([[[-6, -4], [-28, -50], [-40, -100]], [[4, -4], [-8, -46], [-24, -88]], [[12, -4], [10, -34], [-4, -66]]], 6, '#5f3424', 0.5) + P(taper([[-46, -44], [-14, -34], [18, -22]], 6), SC, op(0.85)) }))}</g>`;
  const g = w('', true) + pv('p-tail', -56, 4, solid(taper([[-44, 4], [-84, 2], [-118, 14]], 25, { a: 0.9, b: 0.7 }), dark(SB, 0.25), { s: 6 })) + solid('M-60 2C-54 -30 -10 -40 30 -30C62 -20 60 20 30 34C-4 44 -50 30 -60 2Z', SC, { s: 13, lo: '#b8a898', in: soft('M-80 -4C-40 6 20 -6 70 -20L70 -70L-80 -70Z', SB, 0.95, 5) }) + (o.c ? solid('M22 -26C40 -14 44 14 32 30L20 30C28 10 24 -8 10 -24Z', o.c, { s: 4 }) : '') + `<g transform="translate(46 -26) scale(0.86)">${pv('p-head', 0, 30, suzumeHead(o.expr || 'smile', 3))}</g>` + w('', false);
  return e((o.name || 'tobisuzume') + ' c-fly', x, y, s, o, g);
}

// ---------------------------------------------------------------- おに（色ちがい）
const ONI = { red: '#db6250', blue: '#5f93c9', green: '#6fae6a', yellow: '#e6b250', pink: '#e08ca4', purple: '#9a80c4' };
const oni = (c, x, y, s, o = {}) => E.oni(x, y, s, { color: c, skin: ONI[c], name: 'oni', ...o });
const ONIC = c => ONI[c];

// ---------------------------------------------------------------- おぼうさん・むらびと・こども
// けさ（左の 肩から ななめに）
const kesa = (c, w = 80, h = 260) => solid(`M${-w * 0.94} ${-h + 16}C${-w * 0.6} ${-h - 24} ${-w * 0.4} ${-h - 24} ${-w * 0.3} ${-h - 26}L${w * 1.02} ${-h * 0.5}C${w * 1.1} ${-h * 0.34} ${w * 1.06} ${-h * 0.24} ${w * 1.04} ${-h * 0.2}Q${w * 0.2} ${-h * 0.2} ${-w * 0.5} ${-h * 0.34}C${-w * 0.9} ${-h * 0.5} ${-w} ${-h * 0.8} ${-w * 0.94} ${-h + 16}Z`, c, { s: 13, in: [0.2, 0.45, 0.7].map(u => P(taper([[-w * 1.1 + u * w * 1.6, -h - 20 + u * h * 0.5], [-w * 0.7 + u * w * 1.3, -h * 0.66 + u * h * 0.2], [-w * 0.8 + u * w * 1.5, -h * 0.2]], 5), dark(c, 0.45), op(0.6))).join('') + [0.35, 0.68].map(u => P(taper([[-w * 1.2, -h * (1.02 - u)], [0, -h * (0.9 - u * 0.86)], [w * 1.2, -h * (0.62 - u * 0.5)]], 5), dark(c, 0.4), op(0.5))).join('') });
const juzu = () => Array.from({ length: 13 }, (_, i) => { const a = 0.35 + i / 12 * 2.45; return solid(ell(Math.cos(a) * 44, -248 + Math.sin(a) * 62, 7.4), '#8a4a38', { s: 4, hi: '#f0b89a' }); }).join('');
const osho = (x, y, s, o = {}) => F.person('osho', x, y, s, { robe: '#5a5470', trim: '#f3ead6', obi: '#3f3a52', torso: kesa('#d99a3c', 86, 258), hair: 'bozu', beard: 'mustache', beardc: '#f0eae0', browc: '#f4efe4', expr: 'gentle', ...o });
const kozo = (x, y, s, o = {}) => F.person('kozo', x, y, s, { build: 'child', robe: '#5f7fae', trim: '#f3ead6', obi: '#3f4a6a', hair: 'bozu', expr: 'smile', ...o });
const MURA = [
  { build: 'man', robe: '#4f8a78', pat: 'stripe', patc: '#a4d0c0', hair: 'topknot', obi: '#c8743a' },
  { build: 'lady', robe: '#d8788a', pat: 'sakura', patc: '#fdeaf0', gap: 66, hair: 'tied', obi: '#7fae8a' },
  { build: 'man', robe: '#a8683c', pat: 'kasuri', patc: '#e8c8a0', hair: 'chonmage', obi: '#4a5a7a' },
  { build: 'lady', robe: '#7a86c8', pat: 'plum', patc: '#eef0fc', gap: 60, hair: 'tied', obi: '#e6b548', apron: '#f3ead6' },
  { build: 'old', robe: '#7a6a9c', pat: 'dots', patc: '#dcd0f0', hair: 'bun', obi: '#c99a4c', apron: '#f0e4cc' },
  { build: 'old', robe: '#6a7a4c', pat: 'leaf', patc: '#cfdca4', hair: 'tufts', beard: 'short', obi: '#8a5a3c' },
];
const mura = (i, x, y, s, o = {}) => F.person('mura', x, y, s, { trim: '#f3ead6', expr: 'happy', ...MURA[i % MURA.length], ...o });
const KO = [{ robe: '#e8a43c', pat: 'dots', patc: '#fff4d8', hair: 'okappa', knot: '#d9483c', obi: '#5a7ab0' }, { robe: '#d8606a', pat: 'sakura', patc: '#ffeef0', gap: 50, hair: 'okappa', bow: '#f6c848', obi: '#6fa878' }, { robe: '#5f9f7c', pat: 'kasuri', patc: '#dff0e0', hair: 'topknot', obi: '#c8743a' }, { robe: '#7a8cd0', pat: 'plum', patc: '#eef0ff', gap: 50, hair: 'okappa', bow: '#e8788a', obi: '#e0a84c' }];
const ko = (i, x, y, s, o = {}) => F.person('ko', x, y, s, { build: 'child', trim: '#fff4e4', expr: 'happy', ...KO[i % 4], ...o });

// ---------------------------------------------------------------- こもの
// ござ（c = 地の 色）
function goza(x, y, w, h, c = '#d3c088', edge = '#5f7a4c') { const R = rng(4), d = `M${x} ${y}L${x + w} ${y}L${x + w + 80} ${y + h}L${x - 80} ${y + h}Z`; return soft(`M${x - 6} ${y + 8}L${x + w + 6} ${y + 8}L${x + w + 88} ${y + h + 12}L${x - 88} ${y + h + 12}Z`, '#2f2a24', 0.4, 8) + solid(d, c, { s: 9, in: Array.from({ length: 170 }, () => { const a = R.in(x - 80, x + w), b = R.in(y, y + h); return P(taper([[a, b], [a + 46, b + 1], [a + 96, b]], 4), R.pick([dark(c, 0.25), light(c, 0.5), dark(c, 0.14)]), op(0.5)); }).join('') + P(`M${x - 4} ${y}H${x + w + 4}V${y + 11}H${x - 8}Z`, edge) + P(`M${x - 80} ${y + h - 16}H${x + w + 80}V${y + h}H${x - 84}Z`, edge) }); }
// おぜん（inn = のせる 物）
const ozen = (x, y, s, inn = '') => at(x, y, s, ground(120, 15) + [-1, 1].map(k => solid(`M${k * 92} -44L${k * 70} -44L${k * 76} 0L${k * 92} 0Z`, '#8a2f2c', { s: 5 })).join('') + solid('M-112 -64L112 -64L106 -36L-106 -36Z', '#b83c36', { s: 8, in: P(box(-120, -50, 240, 5), '#e6b548', op(0.8)) }) + solid(ell(0, -64, 112, 17), '#c84a40', { s: 6 }) + inn);
const owan = (x, y, s, c = '#b8403a', inn = '#fbf7ec') => at(x, y, s, solid('M-40 -34C-38 -4 -20 6 -14 8L14 8C20 6 38 -4 40 -34Z', c, { s: 9 }) + solid(ell(0, -34, 40, 9), dark(c, 0.3), { s: 4 }) + solid('M-34 -36C-26 -58 26 -58 34 -36Q0 -26 -34 -36Z', inn, { s: 7, lo: '#b4b0b8' }));
const ochawan = (x, y, s, c = '#7a9a86') => at(x, y, s, solid('M-24 -36C-24 -8 -16 2 -8 3L8 3C16 2 24 -8 24 -36Z', c, { s: 7 }) + solid(ell(0, -36, 24, 6), '#a8c070', { s: 3 }));
// おさかな（たい）は かさじぞうの 物を つかう
const tai = require('../../books/kasajizo/src/art').tai;

module.exports = { INK, TIME, RIDGE, NEAR, FAR, TINT, GP, land, clouds, corners, tree, road, yokomichi, both, bundle, held, butterfly, pikkuri, onpu, leafFall, tanuki, tanukiHead, konoha, shippo, TB, TM, TC, tf, suzume, suzumeFly, oni, ONIC, osho, kozo, kesa, juzu, mura, ko, goza, ozen, owan, ochawan, tai };
