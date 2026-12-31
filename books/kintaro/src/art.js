// きんたろうの 絵の部品（きんたろう・くま・しか・うさぎ・どひょう・まるた）
'use strict';
const B = require('../../../tools/paint/base'), L = require('../../../tools/paint/land'), F = require('../../../tools/paint/folk');
const { n, mix, dark, light, smooth, ell, box, taper, blob, P, LN, op, bl, at, solid, clip, soft, fold, ground, e, pv, rng, strands, S, T, fur, hand } = B;
const INK = F.INK, SK = '#f6c8a2';

// ---------------------------------------------------------------- きんたろう
const KP = { stand: [16, -16], cheer: [148, -148], wave: [16, -146], hips: [44, -44], push: [-66, -84], lift: [172, -172], open: [66, -66], run: [52, -120], reach: [30, -74], ride: [30, -144], hold: [-28, 28] };
function kintaro(x, y, s, o = {}) {
  const pose = o.pose || 'stand', A = o.arms || KP[pose], RED = '#d8443a', GD = '#eab93e', wide = ['push', 'run', 'open'].includes(pose) ? 1 : 0, sit = o.sit || pose === 'ride'; let g = o.shadow === false ? '' : ground(96 + wide * 30);
  // あし
  const leg = k => { const f = k * (30 + wide * 24); return pv(k < 0 ? 'p-legA' : 'p-legB', k * 28, -96, solid(`M${k * 6} -112C${k * 2} -76 ${f - k * 22} -50 ${f - k * 18} -14L${f + k * 22} -14C${f + k * 30} -50 ${k * 72} -76 ${k * 66} -112Z`, SK, { s: 14, in: soft(ell(f + k * 4, -46, 13, 10), '#e09a7c', 0.45, 4) }) + solid(ell(f + k * 5, -11, 31, 14), SK, { s: 7, in: [-14, -4, 6, 15].map(v => P(taper([[f + k * 5 + k * v, -8], [f + k * 5 + k * v, 1]], 2.6), '#c98366', op(0.55))).join('') })); };
  if (sit) g += [-1, 1].map(k => solid(`M${k * 10} -84C${k * 40} -100 ${k * 96} -84 ${k * 104} -44C${k * 104} -14 ${k * 96} 10 ${k * 88} 26L${k * 56} 24C${k * 62} -6 ${k * 52} -30 ${k * 10} -34Z`, SK, { s: 13 }) + solid(ell(k * 76, 28, 29, 14), SK, { s: 7 })).join('');
  else g += leg(-1) + leg(1);
  const arm = i => { const k = i ? 1 : -1, a = A[i], long = Math.abs(a) > 100, l = o.L || (long ? 96 : 84); return `<g transform="translate(${k * 58} -186) rotate(${a})"><g class="p-arm ${k < 0 ? 'p-armL' : 'p-armR'}">` + solid(`M-23 -6C-30 ${l * 0.4} -25 ${l * 0.7} -17 ${l}L17 ${l}C25 ${l * 0.7} 30 ${l * 0.4} 23 -6Q0 -24 -23 -6Z`, SK, { s: 12, in: P(taper([[-14, l - 10], [0, l - 5], [14, l - 10]], 4), '#d99a78', op(0.6)) }) + `<g transform="translate(0 ${l + 8})">${(i ? o.heldBack : '') || ''}${hand(20, SK, true)}${(i ? o.heldR : o.heldL) || ''}</g></g></g>`; };
  const front = o.front || ['push', 'hold'].includes(pose);
  if (!front) g += arm(0) + arm(1);
  // からだ・はらがけ
  g += solid('M-30 -206C-66 -202 -72 -176 -70 -150C-78 -120 -76 -92 -60 -80Q0 -58 60 -80C76 -92 78 -120 70 -150C72 -176 66 -202 30 -206Z', SK, { s: 20 });
  g += solid('M-34 -204Q0 -186 34 -204C44 -178 66 -158 68 -134C70 -104 40 -70 0 -56C-40 -70 -70 -104 -68 -134C-66 -158 -44 -178 -34 -204Z', RED, { s: 16, lo: '#8a1f2c', hi: '#ffa088', in: P(taper([[-36, -204], [-46, -170], [-68, -134]], 7, { a: 0.9, b: 0.9 }), GD) + P(taper([[36, -204], [46, -170], [68, -134]], 7, { a: 0.9, b: 0.9 }), GD) + P(taper([[-70, -130], [-44, -76], [0, -56], [44, -76], [70, -130]], 7, { a: 0.9, b: 0.9 }), GD) + fold([[-30, -170], [-36, -130], [-22, -90]], 7, '#8a1f2c') + fold([[34, -170], [38, -130], [24, -90]], 7, '#8a1f2c') });
  g += solid(ell(0, -130, 27), GD, { s: 9, hi: '#fff4b8', lo: '#a8702c', in: LN(ell(0, -130, 18), '#b9802f', 3, op(0.7)) + [0, 1, 2, 3].map(i => P(taper([[Math.cos(i * 1.571) * 4, -130 + Math.sin(i * 1.571) * 4], [Math.cos(i * 1.571) * 15, -130 + Math.sin(i * 1.571) * 15]], 7), '#b9802f', op(0.75))).join('') });
  g += P(taper([[-68, -140], [-76, -136], [-80, -130]], 7), RED) + P(taper([[68, -140], [76, -136], [80, -130]], 7), RED);
  if (front) g += arm(0) + arm(1);
  g += soft(ell(0, -200, 50, 12), '#a8604a', 0.4, 5) + `<g transform="translate(0 ${-276})${o.tilt ? ` rotate(${o.tilt})` : ''}">${pv('p-head', 0, 74, F.head({ hair: 'okappa', knot: '#d8443a', expr: o.expr || 'smile', look: o.look, skin: SK, cheek: '#ee6a58' }, 'child'))}</g>`;
  return e('kintaro c-live', x, y, s, o, g);
}
// まさかり（刃は まるく やわらかく）
const masakari = () => `<g transform="rotate(150)">` + solid('M-9 60L-9 -190L10 -190L10 60Z', '#8a5a3a', { s: 5 }) + [-150, -20, 20].map(v => P(taper([[-11, v], [0, v + 4], [12, v]], 8, { a: 1, b: 1 }), '#c9a05e')).join('') + solid('M-16 -198L20 -198L24 -140L-20 -140Z', '#5a5a66', { s: 7 }) + solid('M18 -196C60 -206 92 -226 112 -236C134 -196 134 -142 112 -102C92 -112 60 -132 20 -142Z', '#a8b0bc', { s: 14, lo: '#5f6a80', hi: '#ffffff', in: P(taper([[108, -232], [122, -170], [108, -106]], 11, { a: 0.7, b: 0.7 }), '#eef2f6', op(0.8)) }) + solid(ell(48, -170, 12), '#d8443a', { s: 5 }) + '</g>';

// ---------------------------------------------------------------- くま（つきのわぐま）
const BR = '#6f4c3a', BM = '#c49a78', fc = [light(BR, 0.4), dark(BR, 0.35)];
function kumaHead(ex, look = 0) {
  let h = ''; for (const k of [-1, 1]) h += solid(ell(k * 66, -58, 28, 28), BR, { s: 10, in: soft(ell(k * 67, -54, 15, 15), '#b98a78', 0.95, 3) });
  h += solid('M-88 -4C-92 -64 -48 -86 0 -86C48 -86 92 -64 88 -4C86 44 48 70 0 70C-48 70 -86 44 -88 -4Z', BR, { s: 19, lo: '#352420', hi: '#c49878', in: fur(0, -10, 86, 70, 120, 14, fc, 5) });
  h += solid('M-44 24C-44 -2 -22 -10 0 -10C22 -10 44 -2 44 24C42 50 22 60 0 60C-22 60 -42 50 -44 24Z', BM, { s: 11, hi: '#f3dcc0' });
  h += [-1, 1].map(k => soft(ell(k * 60, 18, 17, 11), '#e8806c', 0.6, 5)).join('');
  h += pv('p-eyes', 0, -16, [-1, 1].map(k => ex === 'happy' ? P(taper([[k * 36 - 14, -10], [k * 36, -24], [k * 36 + 14, -10]], 7, { a: 0.4, b: 0.4 }), '#1f1412') : ex === 'effort' ? P(taper([[k * 48, -24], [k * 28, -14], [k * 48, -6]], 6), '#1f1412') : P(ell(k * 36 + look, -16, 11, 13), '#1f1412') + P(ell(k * 36 - 3 + look, -21, 4.2), '#fff') + P(ell(k * 36 + 4 + look, -10, 2), '#fff', op(0.8))).join(''));
  h += solid('M-16 2C-12 -8 12 -8 16 2C16 12 6 18 0 18C-6 18 -16 12 -16 2Z', '#2f1f1c', { s: 6, hi: '#a08478' });
  if (ex === 'happy' || ex === 'open') { const m = 'M-20 30Q0 38 20 30C18 56 -18 56 -20 30Z'; h += clip(m, P(m, '#8e3431') + soft(ell(0, 52, 12, 9), '#f0918a', 1, 1)); } else h += P(taper([[-20, 32], [-9, 39], [0, 31]], 4.4, { a: 0.4, b: 0.5 }), '#4a2f26') + P(taper([[0, 31], [9, 39], [20, 32]], 4.4, { a: 0.5, b: 0.4 }), '#4a2f26');
  return h + P(taper([[0, 16], [0, 32]], 4), '#4a2f26');
}
const KU = { stand: [22, -22], wave: [22, -140], cheer: [142, -142], push: [84, 66], sit: [40, -140] };
function kuma(x, y, s, o = {}) {
  const pose = o.pose || 'stand', ex = o.expr || 'smile', A = o.arms || KU[pose] || KU.stand; let g = '';
  const paw = (px, py) => solid(ell(px, py, 34, 18), BR, { s: 9, in: [-14, 0, 14].map(v => P(ell(px + v, py + 6, 5, 4), '#c49a78', op(0.8))).join('') });
  if (pose === 'four') { // よつんばい（右むき）。背中に のれる
    g += ground(230, 28);
    const lg = (lx, far) => `<g class="p-leg ${far ? 'p-legB' : 'p-legA'}" style="transform-origin:${lx}px -110px">` + solid(`M${lx - 40} -130C${lx - 46} -70 ${lx - 36} -40 ${lx - 38} -10Q${lx} 12 ${lx + 42} -8C${lx + 36} -44 ${lx + 46} -80 ${lx + 40} -130Z`, far ? dark(BR, 0.3) : BR, { s: 14, lo: '#352420', in: fur(lx, -60, 36, 60, 26, 14, fc, 4, 1.57) }) + '</g>';
    g += lg(-90, true) + lg(110, true) + solid(ell(-196, -196, 22, 20), BR, { s: 8 });
    g += solid('M-200 -150C-204 -236 -110 -258 -10 -252C90 -250 184 -240 186 -160C186 -96 90 -76 -10 -76C-110 -76 -196 -90 -200 -150Z', BR, { s: 28, lo: '#352420', hi: '#b48a6c', in: fur(-10, -170, 186, 84, 190, 18, fc, 7, 2.9) });
    g += lg(-140, false) + lg(66, false) + (o.rider || '') + `<g transform="translate(196 -216)">${pv('p-head', -30, 40, kumaHead(ex, o.look || 3))}</g>`;
    return e('kuma c-live', x, y, s, o, g);
  }
  const sit = pose === 'sit', wide = pose === 'push' ? 22 : 0; g += ground(sit ? 170 : 128);
  if (sit) for (const k of [-1, 1]) g += solid(`M${k * 30} -70C${k * 80} -92 ${k * 150} -70 ${k * 156} -34C${k * 156} -8 ${k * 110} 2 ${k * 60} -2Z`, BR, { s: 15, lo: '#352420', in: fur(k * 96, -40, 60, 34, 34, 14, fc, 6) }) + solid(ell(k * 146, -36, 27, 36), light(BR, 0.1), { s: 9, in: solid(ell(k * 148, -30, 13, 16), BM, { s: 4 }) + [-1, 0, 1].map(v => P(ell(k * 148 + v * 12, -56 + Math.abs(v) * 4, 5), BM)).join('') });
  else for (const k of [-1, 1]) g += pv(k < 0 ? 'p-legA' : 'p-legB', k * 48, -100, solid(`M${k * 8} -110C${k * 4} -60 ${k * (18 + wide)} -36 ${k * (18 + wide)} -12L${k * (82 + wide)} -12C${k * (94 + wide)} -50 ${k * 98} -80 ${k * 90} -120Z`, BR, { s: 15, lo: '#352420', in: fur(k * 52, -60, 40, 50, 30, 14, fc, 6, 1.57) }) + paw(k * (52 + wide), -12));
  const front = pose === 'push';
  const arm = i => { const k = i ? 1 : -1, a = A[i], l = 118; return `<g transform="translate(${k * 84} ${sit ? -208 : -236}) rotate(${a})"><g class="p-arm ${k < 0 ? 'p-armL' : 'p-armR'}">` + solid(`M-32 -8C-40 ${l * 0.5} -36 ${l * 0.8} -30 ${l}Q0 ${l + 34} 30 ${l}C36 ${l * 0.8} 40 ${l * 0.5} 32 -8Q0 -30 -32 -8Z`, BR, { s: 15, lo: '#352420', in: fur(0, l / 2, 32, l / 2, 34, 14, fc, 8, 1.57) + (Math.abs(a) > 100 ? solid(ell(0, l - 2, 14, 13), BM, { s: 4 }) + [-1, 0, 1].map(v => P(ell(v * 13, l + 14 - Math.abs(v) * 4, 5), BM)).join('') : '') }) + '</g></g>'; };
  if (!front) g += arm(0) + arm(1);
  const Y = sit ? 28 : 0; g += `<g transform="translate(0 ${Y})">` + solid('M-60 -272C-104 -250 -122 -180 -116 -120C-112 -74 -60 -56 0 -56C60 -56 112 -74 116 -120C122 -180 104 -250 60 -272Z', BR, { s: 26, lo: '#352420', hi: '#b48a6c', in: fur(0, -160, 112, 100, 150, 16, fc, 9, 1.57) + soft(ell(0, -130, 70, 62), light(BR, 0.28), 0.7, 10) + soft('M-74 -246C-60 -196 -20 -178 0 -178C20 -178 60 -196 74 -246C60 -222 20 -208 0 -208C-20 -208 -60 -222 -74 -246Z', '#fbf0d8', 1, 1) }) + '</g>';
  if (front) g += arm(0) + arm(1);
  g += soft(ell(0, -262 + Y, 76, 16), '#2a1c18', 0.4, 6) + `<g transform="translate(0 ${-322 + Y})">${pv('p-head', 0, 60, kumaHead(ex, o.look))}</g>`;
  return e('kuma c-live', x, y, s, o, g);
}
// ---------------------------------------------------------------- うさぎ
const US = { stand: [16, -16], cheer: [148, -148], wave: [16, -144], slip: [120, -100], fall: [150, -60] };
function usagi(x, y, s, o = {}) {
  const W = '#fbf7f2', LO = '#a8a4bc', A = o.arms || US[o.pose || 'stand'], ex = o.expr || 'smile', f2 = ['#ffffff', '#dcd6de']; let g = o.shadow === false ? '' : ground(66, 12);
  g += pv('p-tail', 44, -36, solid(ell(50, -34, 19, 18), W, { s: 7, lo: LO }));
  for (const k of [-1, 1]) g += solid(ell(k * 30, -12, 30, 15), W, { s: 8, lo: LO, in: [-10, 0, 10].map(v => P(taper([[k * 34 + v, -10], [k * 34 + v, 0]], 2.4), '#c8b4bc', op(0.8))).join('') });
  const arm = (k, a) => `<g transform="translate(${k * 36} -100) rotate(${a})"><g class="p-arm ${k < 0 ? 'p-armL' : 'p-armR'}">` + solid('M-13 -4C-17 24 -16 44 -13 58Q0 72 13 58C16 44 17 24 13 -4Q0 -16 -13 -4Z', W, { s: 7, lo: LO }) + (o[k > 0 ? 'heldR' : 'heldL'] ? `<g transform="translate(0 58)">${o[k > 0 ? 'heldR' : 'heldL']}</g>` : '') + '</g></g>';
  g += arm(-1, A[0]) + arm(1, A[1]) + solid('M-34 -122C-56 -100 -62 -50 -48 -20Q0 2 48 -20C62 -50 56 -100 34 -122Z', W, { s: 15, lo: LO, in: fur(0, -66, 48, 48, 50, 12, f2, 4, 1.57) + soft(ell(0, -58, 26, 32), '#fff', 0.9, 5) });
  let h = ''; for (const k of [-1, 1]) h += pv('p-ear', k * 26, -40, `<g transform="translate(${k * 26} -42) rotate(${k * (o.ear === undefined ? 9 : o.ear)})">` + solid('M-17 4C-26 -40 -22 -92 0 -112C22 -92 26 -40 17 4Z', W, { s: 8, lo: LO, in: soft('M-8 -4C-13 -40 -11 -76 0 -92C11 -76 13 -40 8 -4Z', '#f3aab0', 0.95, 2) }) + '</g>');
  h += solid('M-60 -2C-62 -42 -34 -58 0 -58C34 -58 62 -42 60 -2C58 32 32 46 0 46C-32 46 -58 32 -60 -2Z', W, { s: 14, lo: LO, in: fur(0, -6, 58, 48, 50, 11, f2, 6) });
  h += [-1, 1].map(k => soft(ell(k * 40, 14, 13, 9), '#f0908c', 0.7, 4)).join('');
  h += pv('p-eyes', 0, -4, [-1, 1].map(k => ex === 'happy' ? P(taper([[k * 24 - 10, 2], [k * 24, -9], [k * 24 + 10, 2]], 5.4, { a: 0.4, b: 0.4 }), INK) : P(ell(k * 24, -4, ex === 'surprised' ? 9.6 : 8.4, ex === 'surprised' ? 11.6 : 10.4), '#4a2a2c') + P(ell(k * 24 - 2.6, -8, 3.4), '#fff') + P(ell(k * 24 + 3, 0, 1.6), '#fff')).join(''));
  h += P('M-6 11Q0 7 6 11Q4 18 0 19Q-4 18 -6 11Z', '#e8788a') + (ex === 'smile' ? P(taper([[-10, 22], [-4, 27], [0, 21]], 3), '#a4605c') + P(taper([[0, 21], [4, 27], [10, 22]], 3), '#a4605c') : (() => { const m = ex === 'surprised' ? ell(0, 30, 6, 8) : 'M-9 22Q0 26 9 22C8 36 -8 36 -9 22Z'; return P(m, '#a4403c'); })());
  g += `<g transform="translate(0 -154)">${pv('p-head', 0, 36, h)}</g>`;
  return e('usagi c-live', x, y, s, o, g);
}
// ---------------------------------------------------------------- しか（右むき）
function shika(x, y, s, o = {}) {
  const C = '#c98a54', CR = '#fbeed8', ex = o.expr || 'smile', f2 = [light(C, 0.45), dark(C, 0.3)], R = rng(6); let g = ground(130, 18);
  const leg = (lx, far, a) => `<g class="p-leg ${a}" style="transform-origin:${lx}px -150px">` + solid(`M${lx - 22} -164C${lx - 20} -110 ${lx - 10} -90 ${lx - 10} -20L${lx + 11} -20C${lx + 11} -90 ${lx + 22} -110 ${lx + 24} -164Z`, far ? dark(C, 0.28) : C, { s: 8 }) + solid(`M${lx - 12} -22L${lx + 13} -22L${lx + 16} 2L${lx - 15} 2Z`, '#5a4034', { s: 4 }) + '</g>';
  g += leg(-60, true, 'p-legB') + leg(72, true, 'p-legA') + pv('p-tail', -112, -214, solid('M-104 -222C-132 -232 -142 -204 -132 -184C-116 -184 -106 -194 -102 -206Z', CR, { s: 6 }));
  g += solid('M-114 -190C-114 -240 -60 -246 0 -240C52 -240 100 -246 106 -196C106 -150 56 -138 0 -140C-58 -138 -112 -146 -114 -190Z', C, { s: 19, hi: '#f3c896', in: fur(0, -194, 104, 46, 100, 14, f2, 4, 3.0) + soft(ell(4, -144, 92, 18), CR, 0.95, 7) + Array.from({ length: 17 }, (_, i) => P(ell(-86 + (i % 9) * 20 + R.pm(4), -222 + Math.floor(i / 9) * 22 + R.pm(5), 6.4, 5.4), '#fff6e4', op(0.92))).join('') });
  g += leg(-84, false, 'p-legA') + leg(46, false, 'p-legB');
  g += solid('M54 -206C66 -260 78 -296 90 -318L142 -296C136 -256 122 -210 98 -178Z', C, { s: 13, hi: '#f3c896', in: fur(98, -250, 34, 60, 40, 13, f2, 7, 1.7) + soft(taper([[120, -290], [116, -240], [96, -190]], 26), CR, 0.9, 5) });
  let h = ''; for (const k of [-1, 1]) h += solid(taper([[k * 18, -38], [k * 34, -84], [k * 30, -132]], 13, { a: 0.9, b: 0.3 }), '#a87c54', { s: 4 }) + solid(taper([[k * 31, -74], [k * 52, -92], [k * 60, -118]], 10, { a: 0.8, b: 0.3 }), '#a87c54', { s: 3 });
  for (const k of [-1, 1]) h += solid(`M${k * 34} -24C${k * 58} -54 ${k * 92} -52 ${k * 98} -36C${k * 84} -10 ${k * 56} -4 ${k * 36} -6Z`, C, { s: 7, in: soft(ell(k * 68, -30, 20, 10), '#f3b8a4', 0.9, 3) });
  h += solid('M-48 -10C-50 -44 -26 -54 0 -54C26 -54 50 -44 48 -10C46 20 30 50 0 52C-30 50 -46 20 -48 -10Z', C, { s: 13, hi: '#f3c896', in: fur(0, -12, 46, 46, 50, 11, f2, 9) + soft(ell(0, 34, 26, 20), CR, 1, 4) });
  h += [-1, 1].map(k => soft(ell(k * 34, 12, 11, 8), '#ee8470', 0.65, 4)).join('') + pv('p-eyes', 0, -8, [-1, 1].map(k => ex === 'happy' ? P(taper([[k * 24 - 10, -3], [k * 24, -14], [k * 24 + 10, -3]], 5.4, { a: 0.4, b: 0.4 }), INK) : P(ell(k * 24, -8, 8, 10.4), INK) + P(ell(k * 24 - 2.4, -12, 3.2), '#fff') + P(ell(k * 24 + 3, -4, 1.5), '#fff')).join(''));
  h += solid('M-11 24C-8 18 8 18 11 24C10 31 4 34 0 34C-4 34 -10 31 -11 24Z', '#3a2823', { s: 4, hi: '#a08478' }) + P(taper([[-9, 41], [0, 45], [9, 41]], 3.4, { a: 0.4, b: 0.4 }), '#6b3d2c');
  return e('shika c-live', x, y, s, o, g + `<g transform="translate(118 -340)">${pv('p-head', 0, 40, h)}</g>`);
}
const saru = (x, y, s, o = {}) => B.saru(x, y, s, o);
// ---------------------------------------------------------------- ひと
const okaa = (x, y, s, o = {}) => F.person('okaa', x, y, s, { build: 'lady', robe: '#6a7cc0', pat: 'sakura', patc: '#dfe4fa', gap: 72, obi: '#e0a45c', trim: '#f3ece0', hair: 'tied', hairc: '#33262a', expr: 'gentle', ...o });
const samurai = (x, y, s, o = {}) => F.person('samurai', x, y, s, { build: 'man', robe: '#3f8a68', pat: 'wave', patc: '#a8d8b8', gap: 60, pants: '#ece2cc', obi: '#c8743a', trim: '#f3ead6', hair: 'topknot', crown: F.eboshi(), expr: 'smile', ...o });
// ---------------------------------------------------------------- どひょう・まるた
function dohyo(x, y, rx, ry) { const R = rng(4), d = ell(x, y, rx, ry); let r = ''; for (let i = 0; i < 40; i++) { const a = i / 40 * 6.283, a1 = (i + 0.86) / 40 * 6.283; r += solid(taper([[x + Math.cos(a) * rx, y + Math.sin(a) * ry], [x + Math.cos((a + a1) / 2) * rx * 1.004, y + Math.sin((a + a1) / 2) * ry * 1.004], [x + Math.cos(a1) * rx, y + Math.sin(a1) * ry]], 25, { a: 0.7, b: 0.7 }), '#d3b06a', { s: 7 }); } return soft(ell(x, y + 12, rx * 1.05, ry * 1.08), '#33452f', 0.4, 12) + solid(d, '#e2c48e', { s: 14, k: 0.35, in: Array.from({ length: 150 }, () => { const a = R() * 6.28, q = Math.sqrt(R()), X = x + Math.cos(a) * rx * q, Y = y + Math.sin(a) * ry * q; return soft(taper([[X - 40, Y], [X, Y - 3], [X + 40, Y]], R.in(3, 9)), R.pick(['#c9a870', '#f3deb0', '#d8ba84']), 0.4, 1); }).join('') + [-1, 1].map(k => P(box(x + k * 70 - 7, y - 26, 14, 52), '#fbf4e4', op(0.9))).join('') }) + r; }
function maruta(len, r, o = {}) { // 中心が (0,0)、よこに ねた まるた
  const c = '#a8764a', R = rng(5), h = len / 2; return solid(`M${-h} ${-r}L${h} ${-r}C${h + r * 0.4} ${-r * 0.5} ${h + r * 0.4} ${r * 0.5} ${h} ${r}L${-h} ${r}C${-h - r * 0.4} ${r * 0.5} ${-h - r * 0.4} ${-r * 0.5} ${-h} ${-r}Z`, c, { s: r * 0.6, dx: 0.1, dy: 0.95, in: strands(Array.from({ length: Math.round(len / 9) }, () => { const a = R.in(-h, h - 60), b = R.pm(r * 0.9); return [[a, b], [a + 40, b + R.pm(3)], [a + R.in(70, 150), b]]; }), 5, dark(c, 0.55), 0.5) + strands(Array.from({ length: Math.round(len / 18) }, () => { const a = R.in(-h, h - 60), b = R.in(-r * 0.9, 0); return [[a, b], [a + 40, b + R.pm(3)], [a + R.in(60, 120), b]]; }), 4, light(c, 0.5), 0.5) + [-0.3, 0.24].map(u => solid(ell(u * len, -r * 0.1, 15, 11), dark(c, 0.4), { s: 4, in: LN(ell(u * len, -r * 0.1, 7, 5), light(c, 0.3), 2.4) })).join('') }) + solid(ell(h, 0, r * 0.42, r), '#ecca98', { s: 6, in: [0.74, 0.5, 0.26].map(k => LN(ell(h, 0, r * 0.42 * k, r * k), '#b98656', 2.8)).join('') });
}
module.exports = { kintaro, masakari, kuma, usagi, shika, saru, okaa, samurai, dohyo, maruta };
