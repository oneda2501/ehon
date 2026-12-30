// かさじぞうの 絵の部品（おじぞうさま・すげがさ・まち・そり・おくりもの）
'use strict';
const B = require('../../../tools/paint/base'), L = require('../../../tools/paint/land'), F = require('../../../tools/paint/folk');
const { n, mix, dark, light, smooth, ell, box, taper, blob, P, LN, op, bl, at, solid, clip, soft, fold, ground, e, pv, rng, strands, S, T } = B;

// ---------------------------------------------------------------- ひと
const TENUGUI = '#d8584c';
const patch = (x, y, c, r = 0) => `<g transform="translate(${x} ${y}) rotate(${r})">` + solid(box(-17, -15, 34, 30), c, { s: 5 }) + LN('M-21 -8h8M-21 6h8M13 -8h8M13 6h8M-8 -19v8M8 -19v8M-8 11v8M8 11v8', '#f0e6d0', 2, op(0.8)) + '</g>';
const jii = (x, y, s, o = {}) => F.person('jii', x, y, s, { robe: '#3f5f94', pat: 'kasuri', patc: '#b8c8de', gap: 48, obi: '#c08a4c', trim: '#e4dcc4', hair: 'tufts', beard: 'short', expr: 'gentle', torso: patch(54, -74, '#7a6a9c', 12) + patch(-60, -210, '#a8744c', -8), ...(o.bare ? {} : { headband: TENUGUI }), ...o });
const baa = (x, y, s, o = {}) => F.person('baa', x, y, s, { robe: '#b0584c', pat: 'leaf', patc: '#f0c8a8', gap: 52, obi: '#7f6a4c', apron: '#e9dcc0', trim: '#f0e0cc', hair: 'bun', pin: '#e0a040', expr: 'gentle', ...o });

// ---------------------------------------------------------------- すげがさ（中心は ふちの まんなか）
function kasa(x, y, s, o = {}) {
  const c = '#d9ad5c', R = rng(o.seed || 3), d = 'M-132 14C-96 -20 -46 -66 -8 -92Q0 -98 8 -92C46 -66 96 -20 132 14Q0 58 -132 14Z';
  const r = Array.from({ length: 44 }, (_, i) => { const u = (i + 0.5) / 44 * 2 - 1; return [[u * 6, -92], [u * 74, -34], [u * 130, 20 + (1 - u * u) * 20]]; });
  return at(x, y, s, solid(d, c, { s: 18, lo: '#8a5c30', hi: '#fff0bc', in: strands(r.filter((_, i) => i % 2), 4.4, '#a87a3a', 0.6) + strands(r.filter((_, i) => !(i % 2)), 3.4, '#f6dc98', 0.6) + [0.34, 0.62, 0.86].map(v => P(taper([[-132 * v, -92 + 106 * v], [0, -92 + 106 * v + 34 * v], [132 * v, -92 + 106 * v]], 4.4, { a: 0.8, b: 0.8 }), '#a87a3a', op(0.55))).join('') }) + P(taper([[-134, 14], [-70, 32], [0, 37], [70, 32], [134, 14]], 9, { a: 0.8, b: 0.8 }), '#b98a48') + (o.snow ? solid('M-74 -30C-50 -62 -20 -92 0 -100C20 -92 50 -62 74 -30Q40 -40 20 -28Q0 -40 -24 -26Q-46 -40 -74 -30Z', L.SNOWC[o.tone || 'day'][0], { s: 9, lo: L.SNOWC[o.tone || 'day'][2], e: 0.1 }) : ''));
}
const kasaPile = (k, x, y, s) => at(x, y, s, ground(130, 18) + Array.from({ length: k }, (_, i) => kasa(i % 2 * 5 - 2, -30 - i * 27, 0.96, { seed: i + 2 })).join(''));
const kasaBack = k => at(24, -196, 1, `<g transform="rotate(78)">${Array.from({ length: k }, (_, i) => kasa(0, 26 - i * 22, 0.98, { seed: i + 2 })).join('')}</g>`);

// ---------------------------------------------------------------- おじぞうさま
/* hat: 'snow'(ゆき) / 'kasa' / 'tenugui' / なし */
function jizo(x, y, s, o = {}) {
  const ST = o.c || '#a3a6ac', LO = '#5f6480', HI = '#eef0ee', R = rng(o.seed || 7), sn = L.SNOWC[o.tone || 'day'];
  const spk = (x0, y0, w, h, k) => Array.from({ length: k }, () => { const a = x0 + R.pm(w), b = y0 + R.pm(h); return P(blob(a, b, R.in(2, 8), R.in(2, 6), R, 0.3, 6), R.pick(['#7f838f', '#c8cbcc', '#8a9484', '#b8bab8']), op(R.in(0.25, 0.55))); }).join('');
  let g = ground(116, 20) + solid('M-116 -30Q0 -46 116 -30L124 2Q0 20 -124 2Z', dark(ST, 0.12), { s: 12, lo: LO, in: spk(0, -14, 110, 16, 30) });
  g += solid('M-52 -226C-92 -214 -98 -150 -100 -96C-102 -64 -106 -40 -104 -26Q0 -6 104 -26C106 -40 102 -64 100 -96C98 -150 92 -214 52 -226Z', ST, { s: 26, lo: LO, hi: HI, in: spk(0, -120, 96, 96, 90) + [[-60, -10], [-26, -4], [26, -4], [62, -10]].map((q, i) => fold([[q[0] * 0.7, -120], [q[0] * 1.05, -70], [q[0], q[1] - 20]], 9, LO, 0.45)).join('') + fold([[-84, -170], [-62, -120], [-20, -104]], 10, LO, 0.5) + fold([[84, -170], [62, -120], [20, -104]], 10, LO, 0.5) });
  // あわせた て
  g += solid('M-20 -92C-24 -122 -8 -150 0 -158C8 -150 24 -122 20 -92Q0 -80 -20 -92Z', light(ST, 0.12), { s: 9, lo: LO, hi: HI, in: P(taper([[0, -156], [0, -120], [0, -88]], 3), LO, op(0.6)) });
  let h = solid(ell(-78, 6, 13, 22), ST, { s: 7, lo: LO }) + solid(ell(78, 6, 13, 22), ST, { s: 7, lo: LO });
  h += solid('M-76 -4C-80 46 -46 74 0 74C46 74 80 46 76 -4C74 -92 -74 -92 -76 -4Z', light(ST, 0.06), { s: 22, lo: LO, hi: HI, in: spk(0, -10, 74, 70, 40) });
  h += [-1, 1].map(k => soft(ell(k * 48, 28, 17, 11), '#e08a7c', 0.42, 5)).join('');
  const smile = o.expr === 'happy';
  h += pv('p-eyes', 0, 4, [-1, 1].map(k => smile ? P(taper([[k * 28 - 15, 10], [k * 28, -3], [k * 28 + 15, 10]], 6, { a: 0.4, b: 0.4 }), '#4a4a58') : F.closed(k * 28, 4, 15, 6)).join(''));
  h += [-1, 1].map(k => P(taper([[k * 14, -18], [k * 30, -24], [k * 44, -16]], 5, { a: 0.4, b: 0.2 }), '#6a6e80', op(0.8))).join('') + soft(ell(0, 18, 7, 5), LO, 0.5, 2) + P(taper([[-12, 36], [0, 42], [12, 36]], 4.6, { a: 0.3, b: 0.3 }), '#6a5058') + P(ell(0, -30, 4.4), '#8a8e9c');
  if (o.hat === 'snow') h += solid('M-80 -22C-92 -70 -50 -112 0 -114C50 -112 92 -70 80 -22C66 -38 52 -30 40 -40C22 -50 8 -38 -8 -44C-26 -50 -36 -34 -50 -38C-62 -40 -70 -32 -80 -22Z', sn[0], { s: 16, lo: sn[2], hi: sn[3], e: 0.12 });
  // あかい よだれかけ
  g += solid('M-54 -206Q0 -178 54 -206C66 -170 52 -136 0 -128C-52 -136 -66 -170 -54 -206Z', '#cf4a40', { s: 11, in: P(taper([[-60, -168], [0, -134], [60, -168]], 5), '#f3d6b8', op(0.85)) + fold([[-20, -190], [-24, -164], [-16, -136]], 6, '#8a2a2c') + fold([[22, -190], [26, -164], [16, -136]], 6, '#8a2a2c') });
  if (o.hat === 'snow') g += [-1, 1].map(k => solid(`M${k * 46} -224C${k * 82} -222 ${k * 104} -196 ${k * 100} -172C${k * 88} -188 ${k * 74} -182 ${k * 62} -194C${k * 54} -200 ${k * 48} -208 ${k * 46} -224Z`, sn[0], { s: 8, lo: sn[2], hi: sn[3], e: 0.12 })).join('');
  if (o.hat === 'kasa') h += LN('M-62 -20C-66 30 -40 76 -6 86M62 -20C66 30 40 76 6 86', '#c8503f', 5) + kasa(0, -52, 1.08, { snow: o.kasaSnow, tone: o.tone });
  if (o.hat === 'tenugui') h += solid('M-82 -8C-92 -80 -44 -106 0 -106C44 -106 92 -80 82 -8C72 -28 40 -42 0 -42C-40 -42 -72 -28 -82 -8Z', TENUGUI, { s: 13, lo: '#8a2a34', hi: '#ffc0a8', in: [[-50, -70], [-20, -84], [16, -80], [48, -66], [-64, -38], [0, -60], [62, -36], [-32, -54], [34, -52]].map(q => P(ell(q[0], q[1], 5.6), '#fff0e0', op(0.9))).join('') }) + solid('M70 -20C92 -34 108 -26 104 -12C98 -2 84 -2 74 -8Z', TENUGUI, { s: 5 }) + solid('M72 -12C94 -8 104 8 104 24C88 18 76 8 68 -4Z', TENUGUI, { s: 5 });
  g += soft(ell(0, -214, 48, 12), LO, 0.4, 5) + `<g transform="translate(0 -280)">${pv('p-head', 0, 70, h)}</g>`;
  return e('jizo', x, y, s, o, g);
}
// ---------------------------------------------------------------- まち
function mise(x, y, s, o = {}) {
  const W = '#6f4e3c', R = rng(o.seed || 3), sn = L.SNOWC.day; let g = soft(ell(0, 6, 300, 26), '#5a6480', 0.45, 12);
  g += solid(box(-260, -330, 520, 330), '#a07858', { s: 12, k: 0.5, in: Array.from({ length: 14 }, (_, i) => P(taper([[-250 + i * 38, -330], [-249 + i * 38, -160], [-250 + i * 38, 0]], 5, { a: 1, b: 1 }), dark('#a07858', 0.6), op(0.6))).join('') }) + solid(box(-190, -236, 380, 236), '#3f2e2a', { s: 16, in: soft(ell(0, -100, 130, 90), '#f0b060', 0.75, 34) });
  for (const xx of [-262, -200, 184, 246]) g += L.beam(xx, -330, 18, 330, W, 5);
  // しなもの
  g += L.beam(-180, -78, 360, 16, '#a87c52') + Array.from({ length: 9 }, (_, i) => solid(ell(-150 + i * 37, -92, 17, 15), o.goods || R.pick(['#e8823c', '#f3e8d4', '#cf5a4a', '#86a854']), { s: 7 })).join('');
  // のれん
  const c = o.color || '#3f6aa0'; for (let i = 0; i < 4; i++) { const a = -188 + i * 95; g += solid(`M${a} -262H${a + 91}L${a + 93} -166Q${a + 46} -156 ${a - 2} -166Z`, c, { s: 9, in: fold([[a + 24, -258], [a + 20, -210], [a + 26, -164]], 7, dark(c, 0.6)) + fold([[a + 66, -258], [a + 70, -210], [a + 64, -164]], 7, dark(c, 0.6)) }); } g += solid(ell(2, -212, 28), '#f7f0e2', { s: 5 }) + (o.mark === 'tai' ? solid('M-16 -212C-8 -222 8 -222 14 -214L22 -220V-204L14 -210C8 -202 -8 -202 -16 -212Z', c, { s: 2, e: 0 }) : o.mark === 'mochi' ? solid(ell(2, -206, 16, 9), c, { s: 2, e: 0 }) + solid(ell(2, -219, 11, 7), c, { s: 2, e: 0 }) : P('M2 -230L10 -214H-6ZM-10 -210H14V-198H-10Z', c)) + L.beam(-200, -270, 400, 12, W);
  // やね と ゆき
  g += solid('M-320 -318L320 -318L270 -428L-270 -428Z', '#5f6474', { s: 14, in: Array.from({ length: 26 }, (_, i) => { const u = i / 25 * 2 - 1; return P(taper([[u * 270, -428], [u * 322, -318]], 6, { a: 1, b: 1 }), '#3f4456', op(0.5)); }).join('') });
  const q = []; for (let i = 0; i <= 14; i++) { const u = i / 14 * 2 - 1; q.push([u * 318, -334 + (i % 2 ? 14 : -8) + R.pm(5)]); }
  g += solid(`M-318 -340C-300 -400 -286 -440 -262 -462Q0 -486 262 -462C286 -440 300 -400 318 -340` + smooth(q.reverse()).replace(/^M/, 'L') + 'Z', sn[0], { s: 24, lo: sn[2], hi: sn[3], e: 0.1 });
  return at(x, y, s, g);
}
const lampion = (x, y, s) => L.chochin(x, y, s);
const kadomatsu = (x, y, s) => at(x, y, s, ground(60) + [[-16, -150, 0], [16, -190, 1], [2, -130, 2]].map(q => solid(`M${q[0] - 14} ${q[1] + 20}L${q[0] + 14} ${q[1] - 14}L${q[0] + 14} -30H${q[0] - 14}Z`, '#6aa65c', { s: 7, hi: '#c8e09c' })).join('') + T.foliage([[-34, -66, 30], [34, -66, 30], [0, -56, 30]], T.LEAF.pine, 4, { size: 6 }) + solid('M-40 -60L40 -60L34 0L-34 0Z', '#c9a05e', { s: 9, in: LN('M-40 -40H40M-38 -20H38', '#8f6832', 4) }) + [[-14, -70], [18, -66]].map(q => solid(ell(q[0], q[1], 7), '#d8443c', { s: 3 })).join(''));
// ---------------------------------------------------------------- おくりもの
const daikon = (x, y, s) => at(x, y, s, `<g transform="rotate(-64)">` + [-26, -10, 8, 24].map((k, i) => P(taper([[0, -70], [k * 0.8, -120], [k * 2, -160 + Math.abs(k)]], 20, { a: 0.4, b: 0.3 }), ['#5a9148', '#79b45c', '#4f8443', '#6fa14e'][i])).join('') + solid('M-26 -74Q0 -86 26 -74C32 -20 16 40 2 78C-14 40 -32 -20 -26 -74Z', '#fbf8ee', { s: 13, lo: '#b4b8c4' }) + '</g>');
const ninjin = (x, y, s) => at(x, y, s, `<g transform="rotate(58)">` + [-14, 0, 14].map(k => P(taper([[0, -50], [k, -80], [k * 2, -106]], 12, { a: 0.4, b: 0.3 }), '#5a9148')).join('') + solid('M-20 -52Q0 -60 20 -52C22 -10 10 30 0 56C-10 30 -22 -10 -20 -52Z', '#e8823c', { s: 9 }) + '</g>');
const tai = (x, y, s) => at(x, y, s, solid('M-84 -8C-112 -40 -138 -62 -162 -66C-150 -40 -148 -10 -152 0C-150 16 -152 44 -166 64C-136 58 -110 34 -84 10Z', '#e8685c', { s: 9 }) + solid('M-66 -40C-50 -84 10 -100 56 -74L64 -44Z', '#e8685c', { s: 8 }) + solid('M-94 0C-62 -56 0 -72 54 -56C96 -44 118 -16 122 2C112 30 76 54 30 58C-24 62 -70 40 -94 0Z', '#e8685c', { s: 18, lo: '#a8343c', hi: '#ffd0b8', in: Array.from({ length: 27 }, (_, i) => LN(`M${-70 + (i % 9) * 15} ${-34 + Math.floor(i / 9) * 22}q9 9 0 18`, '#b83f44', 3, op(0.35))).join('') + soft(ell(10, 42, 80, 18), '#ffe6d2', 0.85, 8) }) + P(ell(84, -16, 13, 14), '#fff8ea') + P(ell(87, -15, 8.5, 10), F.INK) + P(ell(84, -19, 3.2), '#fff'));
const hakoT = (x, y, s) => at(x, y, s, ground(120, 16) + T.treasure());
function sori(x, y, s) { // そり（右むき）に おくりものを つむ
  const w = '#9c6e46'; let g = ground(310, 26) + solid('M-270 -14L250 -14C290 -16 304 -46 292 -66L312 -72C334 -34 304 8 250 8L-270 8Z', w, { s: 7 }) + [-190, 0, 180].map(k => solid(box(k, -54, 18, 44), dark(w, 0.2), { s: 5 })).join('') + solid('M-262 -74L252 -74L252 -50L-262 -50Z', w, { s: 8, in: T.planks(w, -70, -48, 2, 260, rng(3)) });
  g += L.tawara(-160, -74, 0.98).replace(ground(110, 16), '') + L.tawara(40, -74, 0.98).replace(ground(110, 16), '') + L.tawara(-62, -160, 0.98).replace(ground(110, 16), '') + at(170, -74, 0.72, T.treasure()) + L.mochi(-170, -158, 0.66).replace(ground(90, 14), '');
  return e('sori', x, y, s, {}, g);
}
// ---------------------------------------------------------------- けしき
const RIDGE = [[-60, 640], [120, 560], [260, 480], [420, 570], [600, 520], [760, 600], [960, 500], [1140, 590], [1300, 470], [1460, 560], [1660, 610]];
const mts = (seed, c, mist) => S.range(RIDGE, 720, c || '#8a9cc0', { snow: true, seed, amp: 16, mist: mist || '#e8e4ea' });
const mtsNight = seed => mts(seed, '#48588f', '#8794c8').split('#fbf6ec').join('#a9b8de').split(light('#48588f', 0.4)).join('#6072a8');
const FIELD = [[-60, 740], [400, 714], [900, 738], [1300, 718], [1660, 736]];
const pines = (l, o) => l.map(q => at(q[0], q[1], q[2], L.snowpine(q[3] || 3, o))).join('');
const NP = { snow: 'night', c: ['#16323e', '#22494e', '#35645e'] }, DP = { snow: 'dusk', c: ['#253e54', '#345a68', '#527c80'] };
const fence = (x, y, s, k = 6) => at(x, y, s, L.beam(-10, -84, k * 62 - 30, 14, '#7a5a44') + L.beam(-10, -46, k * 62 - 30, 14, '#7a5a44') + Array.from({ length: k }, (_, i) => solid(box(i * 60, -110, 16, 114), '#8a6850', { s: 6 }) + solid(ell(i * 60 + 8, -112, 14, 8), '#fbfaf8', { s: 4, lo: '#b4c2da' })).join(''));
const umeEda = (x, y, s) => { const R = rng(5), c = '#6a4a44'; let g = solid(taper([[-60, -60], [120, 10], [270, 30], [430, 110]], 26, { a: 1, b: 0.3 }), c, { s: 8 }) + solid(taper([[110, 8], [180, -60], [260, -84]], 15, { a: 0.9, b: 0.3 }), c, { s: 5 }) + solid(taper([[230, 26], [270, 100], [250, 170]], 14, { a: 0.9, b: 0.3 }), c, { s: 5 }); [[60, -20], [130, 26], [180, -58], [230, -90], [262, -70], [300, 30], [350, 74], [420, 104], [266, 96], [250, 166], [390, 60], [200, 44], [40, 14]].forEach((q, i) => { g += i % 4 === 3 ? solid(ell(q[0], q[1], 11), '#d8607c', { s: 5 }) : T.flowerHead(q[0], q[1], 11 + R() * 4, ['#ee8fa4', '#f6b8c4', '#e8788e'][i % 3]); }); return at(x, y, s, g); };
module.exports = { jii, baa, kasa, kasaPile, kasaBack, jizo, mise, lampion, kadomatsu, daikon, ninjin, tai, hakoT, sori, mts, mtsNight, FIELD, pines, NP, DP, fence, umeEda };
