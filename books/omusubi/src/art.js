// おむすびころりんの 絵の部品（ねずみ・あな・ねずみの くに・つづら）
'use strict';
const B = require('../../../tools/paint/base'), L = require('../../../tools/paint/land'), F = require('../../../tools/paint/folk');
const { n, mix, dark, light, smooth, ell, box, taper, blob, P, LN, op, bl, at, solid, clip, soft, fold, ground, lg, rg, e, pv, rng, strands, S, T, fur } = B;
const INK = F.INK;

// ---------------------------------------------------------------- ひと
const jii = (x, y, s, o = {}) => F.person('jii', x, y, s, { robe: '#3f6c9e', pat: 'dots', patc: '#c4dcea', gap: 46, obi: '#d9a84c', trim: '#ece4d0', hair: 'fluffy', beard: 'full', expr: 'gentle', ...o });
const baa = (x, y, s, o = {}) => F.person('baa', x, y, s, { robe: '#b8566a', pat: 'plum', patc: '#fbe6e2', gap: 60, obi: '#d9a84c', apron: '#f3ead6', trim: '#f6e2d8', hair: 'bun', pin: '#4f8a7c', expr: 'gentle', ...o });
const yoku = (x, y, s, o = {}) => F.person('yoku', x, y, s, { robe: '#9a6a3c', pat: 'stripe', patc: '#c89a60', gap: 52, obi: '#4a6a5a', trim: '#d8bc8c', hair: 'chonmage', hairc: '#7d7672', beard: 'mustache', beardc: '#7d7672', browc: '#6a625e', expr: 'smile', ...o });
// ねこの まね：ひげと みみ
const neko = () => [-1, 1].map(k => solid(`M${k * 34} -70L${k * 66} -124L${k * 84} -56Z`, '#e8b878', { s: 8, in: soft(`M${k * 48} -72L${k * 64} -104L${k * 74} -64Z`, '#f3aab0', 0.95, 2) }) + [0, 1, 2].map(i => P(taper([[k * 44, 20 + i * 10], [k * 80, 14 + i * 14], [k * 112, 8 + i * 20]], 4.4, { a: 0.7, b: 0.1 }), '#4a3a34')).join('')).join('');

// ---------------------------------------------------------------- ねずみ。c: はっぴの いろ
const NZ = { stand: [22, -22], cheer: [146, -146], wave: [22, -142], hold: [-34, 34], offer: [18, -84], both: [70, -70], hammer: [20, -124] };
const NC = { red: '#d8504a', blue: '#4f86c0', green: '#6fa858', yellow: '#e0a83c', purple: '#8a5a94', teal: '#3f9a94' };
function nezumi(x, y, s, o = {}) {
  const G = '#b8b0b0', BL = '#f6efe8', PK = '#f0a8a8', c = NC[o.c || 'red'], A = o.arms || NZ[o.pose || 'stand'], ex = o.expr || 'smile', f2 = [light(G, 0.5), dark(G, 0.25)]; let g = o.shadow === false ? '' : ground(66, 12);
  g += pv('p-tail', 34, -22, P(taper([[28, -20], [86, -8], [118, -44], [104, -88], [126, -116]], 11, { a: 0.9, b: 0.2 }), '#e09a98') + P(taper([[30, -23], [84, -12], [114, -46]], 4), '#fbd0c8', op(0.7)));
  for (const k of [-1, 1]) g += solid(ell(k * 24, -8, 25, 12), PK, { s: 6, in: [-9, 0, 9].map(v => P(taper([[k * 28 + v, -7], [k * 28 + v, 1]], 2.2), '#c87878', op(0.7))).join('') });
  const arm = (k, a) => `<g transform="translate(${k * 34} -98) rotate(${a})"><g class="p-arm ${k < 0 ? 'p-armL' : 'p-armR'}">` + solid('M-13 -4C-19 20 -20 36 -19 48Q0 58 19 48C20 36 19 20 13 -4Q0 -14 -13 -4Z', c, { s: 7, in: P(taper([[-22, 46], [0, 53], [22, 46]], 7, { a: 1, b: 1 }), '#fbf3e0') }) + solid('M-9 46C-11 58 -10 68 0 70C10 68 11 58 9 46Z', G, { s: 4 }) + solid(ell(0, 72, 11, 10), PK, { s: 4 }) + ((k > 0 ? o.heldR : o.heldL) || '') + '</g></g>';
  const front = o.front || o.pose === 'hold' || o.pose === 'hammer'; if (!front) g += arm(-1, A[0]) + arm(1, A[1]);
  g += solid('M-32 -120C-52 -96 -58 -46 -46 -16Q0 4 46 -16C58 -46 52 -96 32 -120Z', G, { s: 13, in: soft(ell(0, -56, 28, 40), BL, 1, 4) });
  for (const k of [-1, 1]) g += solid(`M${k * 26} -122C${k * 48} -108 ${k * 58} -66 ${k * 56} -34Q${k * 38} -24 ${k * 20} -26L${k * 14} -88Z`, c, { s: 9, in: P(taper([[k * 24, -124], [k * 12, -86], [k * 20, -22]], 9, { a: 0.9, b: 0.9 }), '#fbf3e0') + P(taper([[k * 60, -38], [k * 40, -28], [k * 18, -30]], 6, { a: 0.9, b: 0.9 }), '#fbf3e0', op(0.9)) });
  g += solid('M-54 -58Q0 -46 54 -58L54 -44Q0 -32 -54 -44Z', '#fbf3e0', { s: 4, lo: '#a89a9c' });
  if (front) g += arm(-1, A[0]) + arm(1, A[1]); if (o.front2) g += o.front2;
  let h = ''; for (const k of [-1, 1]) h += pv('p-ear', k * 34, -34, solid(ell(k * 50, -50, 34, 35), G, { s: 9, in: soft(ell(k * 50, -46, 21, 22), PK, 1, 3) }));
  h += solid('M-56 -2C-58 -42 -34 -58 0 -58C34 -58 58 -42 56 -2C52 26 26 44 0 46C-26 44 -52 26 -56 -2Z', G, { s: 14, hi: '#f3eee8', in: fur(0, -16, 54, 44, 50, 11, f2, 6) + soft(ell(0, 26, 34, 24), BL, 1, 4) });
  h += [-1, 1].map(k => soft(ell(k * 38, 14, 12, 8), '#f08a80', 0.7, 4)).join('');
  h += pv('p-eyes', 0, -8, [-1, 1].map(k => ex === 'happy' ? P(taper([[k * 22 - 10, -2], [k * 22, -13], [k * 22 + 10, -2]], 5.4, { a: 0.4, b: 0.4 }), INK) : P(ell(k * 22, -8, ex === 'surprised' ? 9.4 : 8, ex === 'surprised' ? 11.4 : 9.8), INK) + P(ell(k * 22 - 2.4, -12, 3.2), '#fff') + P(ell(k * 22 + 3, -4, 1.5), '#fff')).join(''));
  h += [-1, 1].map(k => [0, 1].map(i => P(taper([[k * 24, 18 + i * 8], [k * 50, 14 + i * 12], [k * 72, 10 + i * 17]], 2.8, { a: 0.7, b: 0.1 }), '#8a7c7c')).join('')).join('') + solid(ell(0, 12, 8, 6.4), '#e8707c', { s: 3, hi: '#fff' });
  if (ex === 'happy' || ex === 'open') { const m = 'M-11 22Q0 27 11 22C10 38 -10 38 -11 22Z'; h += clip(m, P(m, '#8e3431') + soft(ell(0, 36, 7, 5), '#ef8b80', 1, 1)); } else if (ex === 'surprised') h += P(ell(0, 30, 6, 8), '#8e3431'); else h += P(taper([[-11, 22], [-5, 27], [0, 21]], 3), '#8a4a44') + P(taper([[0, 21], [5, 27], [11, 22]], 3), '#8a4a44');
  if (o.band !== false) h += solid('M-52 -26C-30 -48 30 -48 52 -26L52 -12C30 -34 -30 -34 -52 -12Z', o.bandc || '#fbf3e0', { s: 4, lo: '#a89a9c', in: P(ell(0, -36, 5), c) }) + solid('M46 -22C60 -36 72 -30 68 -20C62 -14 54 -14 48 -18Z', o.bandc || '#fbf3e0', { s: 3 });
  g += `<g transform="translate(0 -150)">${pv('p-head', 0, 36, h)}</g>`;
  return e('nezumi c-live', x, y, s, o, g);
}
// ---------------------------------------------------------------- あな・つち
// きの ねもとの あな
function ana(x, y, s, o = {}) { const R = rng(5), c = '#8a6444'; return at(x, y, s, soft(ell(0, 8, 190, 34), '#33452f', 0.45, 8) + solid(ell(0, 0, 168, 44), c, { s: 13, in: Array.from({ length: 44 }, () => { const a = R() * 6.28; return P(ell(Math.cos(a) * 148, Math.sin(a) * 36, R.in(5, 14), R.in(4, 8)), R.pick([dark(c, 0.3), light(c, 0.3)]), op(0.6)); }).join('') }) + solid(ell(0, 2, 126, 30), '#2f2018', { s: 13, lo: '#140c08', hi: '#6a4a34', in: o.lit ? soft(ell(0, 16, 90, 18), '#ffc868', 0.85, 8) : '' })) + T.grass(x - 150 * s, y + 26 * s, 0.5 * s, { seed: 4 }).replace('class="e e-grass"', '') + T.grass(x + 150 * s, y + 28 * s, 0.5 * s, { seed: 8 }).replace('class="e e-grass"', ''); }
// あなの てまえの ふち（中の 物を かくす）
const anaFront = (x, y, s) => { const R = rng(7), c = '#8a6444', d = 'M-168 0C-160 34 -90 48 0 48C90 48 160 34 168 0C140 10 126 6 126 2C120 22 60 32 0 32C-60 32 -120 22 -126 2C-126 6 -140 10 -168 0Z'; return at(x, y, s, solid(d, c, { s: 9, in: Array.from({ length: 26 }, () => { const a = R() * 3.14; return P(ell(Math.cos(a) * 146, Math.sin(a) * 38, R.in(5, 14), R.in(4, 7)), R.pick([dark(c, 0.3), light(c, 0.3)]), op(0.6)); }).join('') })); };
// つちの かべ
function tsuchi(o = {}) {
  const R = rng(o.seed || 6), c = o.c || ['#4a3224', '#7a5436', '#9a6c44'], fy = o.fy || 760; let s = P(box(0, 0, 1600, 1200), lg([[0, c[0]], [0.45, c[1]], [1, c[2]]]));
  for (let i = 0; i < 230; i++) { const x = R.in(-60, 1600), y = R.in(0, fy), w = R.in(50, 220); s += soft(taper([[x, y], [x + w * 0.5, y + R.pm(14)], [x + w, y + R.pm(12)]], R.in(8, 34), { a: 0.2, b: 0.2 }), R.pick([light(c[1], 0.25), dark(c[1], 0.35), c[2], c[0]]), R.in(0.2, 0.45), 3); }
  for (let i = 0; i < 80; i++) { const x = R() * 1600, y = R() * fy, r = R.in(5, 20); s += solid(blob(x, y, r * 1.3, r, R, 0.2, 7), R.pick(['#a89480', '#8a7464', '#bca890', '#6f5848']), { s: r * 0.4, e: 0.2 }); }
  // てんじょうの ねっこ
  if (o.roots !== false) for (let i = 0; i < 26; i++) { const x = R() * 1600, l = R.in(50, 190); s += P(taper([[x, -10], [x + R.pm(26), l * 0.5], [x + R.pm(44), l]], R.in(7, 17), { a: 1, b: 0 }), R.pick(['#8a6a4c', '#6f5038', '#a8866a']), op(0.9)); }
  if (o.floor !== false) { s += P(`M-20 ${fy + 12}C300 ${fy - 14} 700 ${fy + 18} 1000 ${fy}C1300 ${fy - 14} 1500 ${fy + 12} 1640 ${fy}V1220H-20Z`, lg([[0, light(c[2], 0.12)], [1, dark(c[2], 0.12)]])) + soft(`M-20 ${fy + 12}C300 ${fy - 14} 700 ${fy + 18} 1000 ${fy}C1300 ${fy - 14} 1500 ${fy + 12} 1640 ${fy}V${fy + 30}H-20Z`, '#2f1c14', 0.4, 12); for (let i = 0; i < 150; i++) { const v = R(), y = fy + 14 + v * (1190 - fy), x = R.in(-60, 1600), w = 40 + v * 180; s += soft(taper([[x, y], [x + w / 2, y - 4], [x + w, y]], 3 + v * 12), R.pick([light(c[2], 0.4), dark(c[2], 0.25), light(c[2], 0.2)]), R.in(0.25, 0.5), 2); } }
  return s;
}
// ねずみの いえの まるまど・とぐち
const mado = (x, y, r, lit = true) => at(x, y, r / 60, soft(ell(0, 0, 130), '#ffc868', lit ? 0.4 : 0, 34) + solid('M-68 46V-6C-68 -48 -36 -72 0 -72C36 -72 68 -48 68 -6V46Z', '#6a4a34', { s: 8 }) + solid('M-52 40V-4C-52 -38 -28 -56 0 -56C28 -56 52 -38 52 -4V40Z', lit ? '#ffd98a' : '#4a4468', { s: 9, lo: lit ? '#e8944a' : '#2a2444', in: lit ? soft(ell(0, 4, 26, 30), '#fffbe0', 0.9, 8) : '' }) + LN('M0 -56V40M-52 -2H52', '#6a4a34', 6) + solid(box(-78, 40, 156, 14), '#8a6444', { s: 4 }));
const door = (x, y, s, lit = true) => at(x, y, s, soft(ell(0, -70, 170), '#ffc868', lit ? 0.36 : 0, 34) + solid('M-84 0V-90C-84 -146 -44 -170 0 -170C44 -170 84 -146 84 -90V0Z', '#6a4a34', { s: 11 }) + solid('M-64 0V-86C-64 -130 -34 -148 0 -148C34 -148 64 -130 64 -86V0Z', lit ? '#ffd98a' : '#3a3454', { s: 12, lo: lit ? '#e8944a' : '#221c3c', in: lit ? soft(ell(0, -60, 34, 54), '#fffbe0', 0.9, 12) : '' }));
const goza = (x, y, w, h) => { const R = rng(4), d = `M${x} ${y}L${x + w} ${y}L${x + w + 80} ${y + h}L${x - 80} ${y + h}Z`; return soft(d, '#2f1c14', 0.4, 12) + solid(d, '#d3c088', { s: 9, in: Array.from({ length: 170 }, () => { const a = R.in(x - 80, x + w), b = R.in(y, y + h); return P(taper([[a, b], [a + 46, b + 1], [a + 96, b]], 4), R.pick(['#a8985c', '#ece0ac', '#bca86c']), op(0.5)); }).join('') + P(`M${x - 4} ${y}H${x + w + 4}V${y + 11}H${x - 8}Z`, '#5f7a4c') + P(`M${x - 80} ${y + h - 16}H${x + w + 80}V${y + h}H${x - 84}Z`, '#5f7a4c') }); };
// ---------------------------------------------------------------- こもの
function usu(x, y, s, inn = '') { const w = '#c08c58', R = rng(4); return at(x, y, s, ground(110, 16) + solid('M-98 -130C-94 -84 -70 -74 -72 -54C-74 -34 -92 -18 -92 0Q0 18 92 0C92 -18 74 -34 72 -54C70 -74 94 -84 98 -130Z', w, { s: 20, in: strands(Array.from({ length: 30 }, () => { const a = R.pm(84), b = R.in(-120, -8); return [[a, b], [a * 0.94, b + 20], [a, b + 40]]; }), 4, dark(w, 0.4), 0.45) }) + solid(ell(0, -130, 99, 25), '#e0b880', { s: 8 }) + solid(ell(0, -128, 68, 16), '#6f4a30', { s: 7 }) + solid('M-60 -130C-48 -156 -16 -150 0 -158C22 -162 50 -150 60 -130Q0 -110 -60 -130Z', '#fdfaf0', { s: 8, lo: '#b4b0c4' }) + inn); }
const kine = () => `<g transform="rotate(168)">` + solid('M-5 60L-5 -92L6 -92L6 60Z', '#b98656', { s: 3 }) + solid('M-22 -148L22 -148L19 -78L-19 -78Z', '#d3a26c', { s: 8 }) + '</g>';
// つづら
function tsuzura(x, y, s, o = {}) {
  const c = '#c08a4c', R = rng(6), W = 140; const ami = (y0, y1) => { let q = ''; for (let i = -9; i <= 9; i++) for (let j = 0; j * 15 + y0 < y1; j++) q += P(box(i * 16 - 7, y0 + j * 15, 14, 7), (i + j) % 2 ? '#a06c34' : '#e0b478', op(0.55)); return q; };
  let g = o.shadow === false ? '' : ground(W + 14, 20);
  if (o.open) g += (o.behind || '') + solid(`M${-W} -112L${W} -112L${W - 12} -84L${-W + 12} -84Z`, '#5f3c24', { s: 8 }) + (o.inn || '');
  g += solid(`M${-W} -108L${W} -108L${W - 6} 0L${-W + 6} 0Z`, c, { s: 15, in: ami(-104, 0) + P(box(-W - 4, -110, W * 2 + 8, 11), '#7a4a28') + P(box(-W - 4, -12, W * 2 + 8, 13), '#7a4a28') + [-1, 1].map(k => P(box(k * (W - 12) - 9, -112, 18, 116), '#7a4a28')).join('') });
  if (!o.open) g += solid(`M${-W - 9} -108L${W + 9} -108L${W + 4} -160L${-W - 4} -160Z`, light(c, 0.1), { s: 12, in: ami(-156, -108) + P(box(-W - 12, -118, W * 2 + 24, 11), '#7a4a28') + P(box(-W - 12, -162, W * 2 + 24, 10), '#7a4a28') }) + solid('M-13 -164L13 -164L14 2L-14 2Z', '#cf4a42', { s: 6 }) + [-1, 1].map(k => solid(`M0 -162C${k * 20} -204 ${k * 66} -206 ${k * 70} -178C${k * 66} -158 ${k * 28} -156 0 -162Z`, '#cf4a42', { s: 9 })).join('') + solid(ell(0, -164, 14, 12), '#cf4a42', { s: 6 });
  return e(o.name || 'tsuzura', x, y, s, o, g);
}
const kobans = (k, w, seed = 3) => { const R = rng(seed), l = Array.from({ length: k }, () => { const u = R.pm(1); return [u * w, -110 - R() * (1 - u * u) * 62]; }).sort((a, b) => a[1] - b[1]); return l.map(q => L.koban(q[0], q[1], 29, R.pm(40))).join(''); };
const shiba = (x, y, s) => { const R = rng(6); let g = ground(150, 18); for (let i = 0; i < 24; i++) { const y0 = -8 - R() * 74, x0 = -150 + R.pm(16), c = R.pick(['#8a6240', '#a87c52', '#7a563a', '#9c7048']); g += solid(taper([[x0, y0], [0, y0 + R.pm(8)], [x0 + 300 + R.pm(24), y0 + R.pm(8)]], R.in(11, 19), { a: 0.8, b: 0.5 }), c, { s: 4 }); } return at(x, y, s, g + [-70, 70].map(k => P(taper([[k, -88], [k + 7, -40], [k, 6]], 13, { a: 1, b: 1 }), '#d3b06a')).join('')); };
const bento = (x, y, s) => at(x, y, s, solid('M-110 -4C-70 -30 70 -30 110 -4L84 22C40 30 -40 30 -84 22Z', '#7fa05c', { s: 9, in: strands([[[-100, -2], [0, 10], [100, -2]], [[-80, 12], [0, 20], [80, 12]]], 4, '#4f7040', 0.6) }));
module.exports = { jii, baa, yoku, neko, nezumi, ana, anaFront, tsuchi, mado, door, goza, usu, kine, tsuzura, kobans, shiba, bento };
