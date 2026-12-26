// ももたろう — いぬ（しばいぬ）・さる・きじ
'use strict';
const K = require('./kit');
const { n, dark, light, mix, ell, taper, P, LN, op, bl, at, solid, clip, soft, fold, ground, e, pv, rng } = K;
const { face, dango, INK } = require('./people');

// 毛なみ：形の中に みじかい筆を ちらす
function fur(cx, cy, rx, ry, k, len, cols, seed, ang) {
  const R = rng(seed); let s = '';
  for (let i = 0; i < k; i++) {
    const a = R() * 6.28, q = Math.sqrt(R()), x = cx + Math.cos(a) * rx * q, y = cy + Math.sin(a) * ry * q;
    const t = ang === undefined ? Math.atan2(y - cy + ry * 0.6, (x - cx) * 0.8) + R.pm(0.35) : ang + R.pm(0.4), l = len * R.in(0.6, 1.2);
    s += P(taper([[x, y], [x + Math.cos(t) * l * 0.5 + R.pm(1.5), y + Math.sin(t) * l * 0.5], [x + Math.cos(t) * l, y + Math.sin(t) * l]], len * 0.2), R.pick(cols), op(R.in(0.25, 0.6)));
  }
  return s;
}
function scarf(c, w, dy = 0) {
  return solid(`M${-w} -11Q0 9 ${w} -11L${w - 2} 9Q0 30 ${-w + 2} 9Z`, c, { s: 7 }) + solid(`M-27 13Q0 23 27 13C20 30 10 44 1 ${54 + dy}C-10 44 -20 30 -27 13Z`, c, { s: 9, in: [[-10, 24], [8, 26], [0, 38]].map(p => P(ell(p[0], p[1], 3.4), '#fff3dc', op(0.9))).join('') });
}
const FUR = '#d9985a', CREAM = '#fbf0dc';
function inuHead(ex, look) {
  let h = '';
  for (const k of [-1, 1]) h += solid(`M${k * 22} -56C${k * 34} -84 ${k * 50} -104 ${k * 62} -106C${k * 78} -88 ${k * 82} -54 ${k * 74} -24Z`, FUR, { s: 10, in: soft(`M${k * 40} -56C${k * 48} -76 ${k * 54} -88 ${k * 61} -92C${k * 68} -78 ${k * 70} -58 ${k * 66} -38Z`, '#f0b7a2', 0.95, 2) + soft(`M${k * 40} -40L${k * 66} -30L${k * 60} -60Z`, CREAM, 0.6, 3) });
  const d = 'M0 -70C44 -72 72 -46 78 -8C92 6 88 30 70 40C54 62 26 68 0 68C-26 68 -54 62 -70 40C-88 30 -92 6 -78 -8C-72 -46 -44 -72 0 -70Z';
  const mask = 'M0 -10C16 -30 40 -26 52 -4C70 4 84 10 92 6L92 80L-92 80L-92 6C-84 10 -70 4 -52 -4C-40 -26 -16 -30 0 -10Z';
  h += solid(d, FUR, { s: 16, in: fur(0, -20, 78, 50, 90, 13, [light(FUR, 0.5), dark(FUR, 0.35)], 4) + soft(mask, CREAM, 1, 3) + fur(0, 34, 80, 30, 50, 11, ['#e2cba8', '#ffffff'], 6) });
  for (const k of [-1, 1]) h += soft(ell(k * 27, -34, 9, 6), CREAM, 0.95, 1);
  h += soft(ell(0, 26, 32, 24), '#fffaf0', 0.8, 3) + soft(ell(0, 52, 26, 8), '#c9a27a', 0.35, 3);
  h += face({ expr: ex, look, ex: 30, ey: -4, rx: 10, ry: 12, my: 34, mw: 12, cx: 56, cy: 22, cr: 17, noMouth: true, co: 0.5 });
  if (ex === 'happy' || ex === 'open') { const m = 'M-17 34Q0 42 17 34C16 60 -16 60 -17 34Z'; h += clip(m, P(m, '#8e3431') + soft(ell(0, 53, 10, 9), '#f0918a', 1, 1)); }
  if (ex === 'surprised') h += P(ell(0, 43, 7, 8), '#8e3431');
  h += P(taper([[-19, 32], [-9, 38], [0, 32]], 4, { a: 0.4, b: 0.5 }), '#6b3d2c') + P(taper([[0, 32], [9, 38], [19, 32]], 4, { a: 0.5, b: 0.4 }), '#6b3d2c') + P(taper([[0, 20], [0, 33]], 3.4, { a: 0.7, b: 0.7 }), '#6b3d2c');
  h += solid('M-14 10C-10 2 10 2 14 10C14 20 6 25 0 25C-6 25 -14 20 -14 10Z', '#3a2823', { s: 6, hi: '#a08478' });
  return h;
}
function inu(x, y, s, o = {}) {
  const pose = o.pose || 'sit', ex = o.expr || 'smile';
  let g = '';
  const tail = (tx, ty, r) => pv('p-tail', tx, ty, at(tx, ty, 1, solid('M-10 4C12 6 44 -10 46 -42C48 -74 16 -88 -4 -72C-20 -58 -12 -34 4 -36C-2 -46 4 -56 14 -52C26 -46 18 -26 -14 -20Z', FUR, { s: 11, in: soft('M4 -34C-4 -46 4 -58 14 -52C28 -46 20 -24 -14 -16L-10 -8C28 -14 36 -44 22 -60C6 -72 -12 -52 4 -34Z', CREAM, 0.95, 2) + fur(20, -40, 30, 34, 26, 12, [light(FUR, 0.5), dark(FUR, 0.4)], 9) }), r));
  if (pose === 'sit') {
    g += ground(90) + tail(52, -36, 10);
    for (const k of [-1, 1]) g += solid(`M${k * 28} -4C${k * 26} -60 ${k * 60} -70 ${k * 76} -44C${k * 90} -24 ${k * 84} -2 ${k * 62} 0Z`, FUR, { s: 12, in: fur(k * 58, -34, 28, 26, 18, 11, [light(FUR, 0.5), dark(FUR, 0.35)], 12) });
    g += solid('M-54 -10C-68 -70 -46 -130 0 -134C46 -130 68 -70 54 -10Q0 4 -54 -10Z', FUR, { s: 16, in: fur(0, -70, 56, 60, 50, 13, [light(FUR, 0.5), dark(FUR, 0.35)], 14, 1.57) + soft('M-32 -130C-42 -90 -34 -40 -22 0L22 0C34 -40 42 -90 32 -130Z', CREAM, 1, 5) + fur(0, -66, 26, 50, 24, 13, ['#e2cba8', '#fff'], 15, 1.57) });
    for (const k of [-1, 1]) g += solid(`M${k * 10} -84C${k * 8} -50 ${k * 10} -26 ${k * 8} -10C${k * 6} 4 ${k * 50} 4 ${k * 52} -8C${k * 52} -20 ${k * 46} -26 ${k * 44} -36C${k * 44} -54 ${k * 48} -68 ${k * 46} -84C${k * 44} -112 ${k * 14} -112 ${k * 10} -84Z`, light(FUR, 0.12), { s: 11, in: soft(ell(k * 29, -10, 26, 22), CREAM, 1, 4) + [20, 30, 40].map(v => P(taper([[k * v, -10], [k * v, -1]], 2.6), '#a8764a', op(0.7))).join('') });
    g += `<g transform="translate(0 -122)">${scarf('#cf4640', 48)}</g><g transform="translate(0 -172)">${pv('p-head', 0, 50, inuHead(ex, o.look || 0))}</g>`;
  } else {
    const walk = pose === 'walk';
    g += ground(120) + tail(-84, -108, -16);
    const leg = (lx, a, far) => `<g transform="translate(${lx} -78) rotate(${a})"><g class="p-leg ${lx === -50 || lx === 30 ? 'p-legA' : 'p-legB'}">` + solid('M-21 -16C-22 20 -15 40 -15 60C-18 80 24 80 26 70C27 60 15 58 15 50C15 30 24 10 22 -12C20 -44 -20 -44 -21 -16Z', far ? dark(FUR, 0.28) : FUR, { s: 10, in: soft(ell(4, 64, 26, 22), far ? '#d8c3a0' : CREAM, 1, 4) }) + '</g></g>';
    g += leg(-50, walk ? 14 : 0, true) + leg(50, walk ? -14 : 0, true);
    g += solid('M-98 -104C-100 -146 -50 -152 0 -148C46 -146 88 -152 92 -108C94 -66 50 -50 0 -50C-52 -48 -94 -58 -98 -104Z', FUR, { s: 18, in: fur(0, -116, 90, 32, 70, 14, [light(FUR, 0.5), dark(FUR, 0.35)], 21, 3.0) + soft(ell(10, -52, 90, 26), CREAM, 1, 7) });
    g += leg(-70, walk ? -14 : 0, false) + leg(30, walk ? 14 : 0, false);
    g += `<g transform="translate(66 -130) rotate(-16)">${scarf('#cf4640', 46)}</g><g transform="translate(86 -186) scale(0.92)">${pv('p-head', 0, 50, inuHead(ex, o.look === undefined ? 3 : o.look))}</g>`;
  }
  return e('inu', x, y, s, o, g);
}

// ---------------------------------------------------------------- さる（にほんざる）
const SA = { stand: [22, -22], wave: [22, -138], reach: [-62, -96], offer: [22, -86], cheer: [150, -150], hang: [170, -22] };
const MF = '#a9794f', MSK = '#efb09a';
function saru(x, y, s, o = {}) {
  const A = SA[o.pose || 'stand'], ex = o.expr || 'smile', fc = [light(MF, 0.5), dark(MF, 0.4)];
  let g = ground(78);
  g += pv('p-tail', 36, -44, P(taper([[30, -40], [82, -34], [122, -66], [124, -112], [98, -132], [80, -112], [96, -100]], 22, { a: 0.9, b: 0.5 }), dark(MF, 0.15)) + P(taper([[34, -44], [82, -40], [116, -68], [118, -110], [98, -126]], 8), light(MF, 0.4), op(0.7) + bl(2)));
  for (const k of [-1, 1]) g += solid(`M${k * 10} -56C${k * 6} -30 ${k * 14} -16 ${k * 16} -8L${k * 44} -8C${k * 58} -28 ${k * 54} -52 ${k * 40} -62Z`, MF, { s: 10, in: fur(k * 32, -34, 24, 26, 12, 10, fc, 5) }) + solid(ell(k * 35, -8, 26, 11), MSK, { s: 7, in: [22, 32, 42].map(v => P(taper([[k * v, -10], [k * v, 0]], 2.4), '#b06a55', op(0.6))).join('') });
  g += solid('M-50 -38C-62 -96 -42 -134 0 -136C42 -134 62 -96 50 -38Q0 -20 -50 -38Z', MF, { s: 15, in: fur(0, -80, 52, 52, 50, 12, fc, 7, 1.57) + soft(ell(0, -74, 29, 38), '#f0dcbc', 1, 5) + fur(0, -72, 24, 32, 18, 11, ['#fff6e2', '#d3b78e'], 8, 1.57) });
  const arm = (sx, a, hold) => {
    const L = Math.abs(a) > 100 ? 100 : 80;
    return `<g transform="translate(${sx} -114) rotate(${a})"><g class="p-arm ${sx < 0 ? 'p-armL' : 'p-armR'}">` + solid(`M-14 0C-17 ${L * 0.5} -13 ${L * 0.8} -11 ${L}L11 ${L}C13 ${L * 0.8} 17 ${L * 0.5} 14 0Q0 -14 -14 0Z`, MF, { s: 9, in: fur(0, L / 2, 12, L / 2, 16, 10, fc, 9, 1.57) }) + solid(ell(0, L + 9, 15, 15), MSK, { s: 7, in: [-6, 0, 6].map(v => P(taper([[v, L + 12], [v, L + 22]], 2.2), '#b06a55', op(0.6))).join('') }) + (hold ? dango(12, L + 14, 16) : '') + '</g></g>';
  };
  g += arm(-38, A[0]) + arm(38, A[1], o.hold === 'dango') + `<g transform="translate(0 -126)">${scarf('#e6b03f', 40, -6)}</g>`;
  let h = '';
  for (const k of [-1, 1]) h += solid(ell(k * 62, 6, 19, 20), MF, { s: 8 }) + soft(ell(k * 62, 7, 10, 11), MSK, 1, 2);
  h += solid('M0 -64C36 -72 66 -44 67 -4C80 14 66 40 46 44C28 58 -28 58 -46 44C-66 40 -80 14 -67 -4C-66 -44 -36 -72 0 -64Z', MF, { s: 14, in: fur(0, -10, 68, 54, 110, 13, fc, 11) });
  h += P(taper([[-8, -58], [-12, -74], [-2, -84]], 11), MF) + P(taper([[2, -58], [2, -78], [12, -86]], 12), light(MF, 0.15)) + P(taper([[8, -56], [16, -70], [26, -74]], 9), MF);
  const fd = 'M0 -20C-14 -40 -50 -36 -51 -5C-51 24 -32 46 0 49C32 46 51 24 51 -5C50 -36 14 -40 0 -20Z';
  h += solid(fd, MSK, { s: 11, hi: '#ffe0cf', in: soft(ell(0, 28, 32, 18), '#f8cdb8', 0.8, 5) });
  h += face({ expr: ex, look: o.look, ex: 22, ey: -2, rx: 9, ry: 11.5, my: 27, mw: 15, cx: 37, cy: 18, cr: 14, by: -20, bw: 9, bh: 4.4, bc: '#8a5c3c', cheek: '#e0584e' });
  h += P(ell(-4, 13, 2.6, 3), '#8c4a3a') + P(ell(4, 13, 2.6, 3), '#8c4a3a') + soft(ell(0, 9, 8, 3), '#fff0e2', 0.6, 1);
  g += `<g transform="translate(0 -178)">${pv('p-head', 0, 50, h)}</g>`;
  return e('saru', x, y, s, o, g);
}

// ---------------------------------------------------------------- きじ
function wingUp() {
  const cols = ['#7b5836', '#93693e', '#ab7f48', '#c29a58', '#7f9a86'], R = rng(4); let g = '';
  // かざきり羽
  for (let i = 0; i < 9; i++) { const t = i / 8, a = -2.45 + t * 0.95, l = 188 - t * 52, x0 = -42 + t * 22, y0 = -112 + t * 6, ex = x0 + Math.cos(a) * l, ey = y0 + Math.sin(a) * l; g += solid(taper([[x0, y0], [(x0 + ex) / 2 - 6, (y0 + ey) / 2 - 8], [ex, ey]], 27, { a: 0.5, b: 0.45 }), cols[i % 3], { s: 6, in: LN(`M${n(x0)} ${n(y0)}Q${n((x0 + ex) / 2 - 6)} ${n((y0 + ey) / 2 - 8)} ${n(ex)} ${n(ey)}`, '#e8d2a2', 2.4, op(0.7)) }); }
  for (let i = 0; i < 7; i++) { const t = i / 6, a = -2.35 + t * 0.95, l = 106 - t * 20, x0 = -44 + t * 26, y0 = -106 + t * 4; g += solid(taper([[x0, y0], [x0 + Math.cos(a) * l * 0.5, y0 + Math.sin(a) * l * 0.5 - 4], [x0 + Math.cos(a) * l, y0 + Math.sin(a) * l]], 28, { a: 0.6, b: 0.45 }), i % 2 ? '#8fae9a' : '#6f9683', { s: 6 }); }
  return g + solid('M-62 -98C-66 -128 -36 -146 -10 -132C8 -120 4 -96 -14 -88C-34 -82 -56 -84 -62 -98Z', '#5f8f7a', { s: 10, in: fur(-30, -112, 30, 22, 24, 12, ['#a8cdb4', '#3d6a58'], 5, -2.4) });
}
function kiji(x, y, s, o = {}) {
  const fly = o.pose === 'fly', ex = o.expr || 'smile', B = '#2f7a5c';
  let g = fly ? '' : ground(80), t = '';
  [[-212, -196, '#b98f56'], [-226, -158, '#c9a262'], [-206, -118, '#a77e4a'], [-176, -90, '#93693e']].forEach((q, i) => {
    t += solid(taper([[-44, -92], [(-44 + q[0]) / 2, (-92 + q[1]) / 2 + 12], [q[0], q[1]]], 26, { a: 0.8, b: 0.15 }), q[2], { s: 6, in: [0.3, 0.42, 0.54, 0.66, 0.78, 0.9].map(u => { const X = -44 + (q[0] + 44) * u, Y = -92 + (q[1] + 92) * u + 24 * u * (1 - u); return P(taper([[X + 4, Y - 13], [X - 3, Y], [X + 4, Y + 13]], 5), '#4b3527', op(0.75)); }).join('') });
  });
  g += pv('p-tail', -50, -90, t);
  if (fly) g += `<g transform="translate(28 6) scale(0.82)">${pv('p-wing p-wingB', -20, -100, wingUp())}</g>`;
  else for (const k of [-10, 18]) g += P(taper([[k, -44], [k - 2, -22], [k - 4, -2]], 8, { a: 0.8, b: 0.6 }), '#b98a52') + P(taper([[k - 18, -2], [k - 2, -5], [k + 14, 0]], 6), '#b98a52');
  if (fly) for (const k of [-8, 14]) g += P(taper([[k, -42], [k - 12, -30], [k - 26, -28]], 7), '#b98a52');
  g += solid('M-76 -92C-70 -128 -24 -142 18 -136C50 -146 76 -116 72 -84C68 -48 30 -32 -4 -34C-44 -36 -74 -58 -76 -92Z', B, { s: 16, hi: '#8fd0a0', in: fur(0, -86, 72, 48, 80, 15, ['#7fc79a', '#1d5446', '#4f9fae', '#3f8f66'], 6, 2.7) + soft(ell(32, -66, 34, 22), '#6fbf8f', 0.5, 7) });
  let h = solid('M22 -112C18 -150 24 -184 54 -186C86 -186 96 -156 88 -130C82 -108 70 -100 62 -94Z', '#2b4f86', { s: 12, hi: '#7f9fd6', in: soft(ell(48, -108, 40, 18), '#2f7a5c', 0.9, 6) + fur(52, -140, 34, 40, 30, 11, ['#6f8fd0', '#1f3560', '#5a4f9a'], 8, 2.2) });
  h += P(taper([[38, -178], [22, -192], [12, -206]], 10), '#2b4f86') + P(taper([[42, -180], [32, -196], [26, -210]], 8), '#3f66a4');
  h += solid('M48 -150C46 -170 64 -176 78 -168C90 -158 88 -138 76 -130C62 -124 50 -134 48 -150Z', '#d8433b', { s: 8, in: fur(68, -150, 18, 18, 14, 6, ['#f08a78', '#a32a2a'], 3) });
  h += solid('M86 -156C102 -154 114 -144 116 -134C104 -132 92 -132 84 -136Z', '#e9cf98', { s: 6, lo: '#a8783e' });
  if (ex !== 'smile') h += solid('M84 -137C94 -134 102 -130 106 -124C96 -122 86 -126 82 -131Z', '#d8b878', { s: 4 });
  h += P(ell(67, -150, 9.5, 10.5), '#fff6e4') + pv('p-eyes', 0, -150, ex === 'happy' ? P(ell(67, -150, 10, 11), '#e8584c') + P(taper([[58, -146], [67, -155], [77, -146]], 5, { a: 0.4, b: 0.4 }), INK) : P(ell(68, -150, 6.4, 7.6), INK) + P(ell(66, -153, 2.4), '#fff'));
  g += h + solid('M20 -118Q48 -96 86 -112L82 -96Q48 -80 18 -100Z', '#f3e8d2', { s: 6 });
  g += pv('p-wing p-wingF', fly ? -20 : -10, fly ? -100 : -80, fly ? wingUp() : solid('M-66 -98C-30 -128 30 -120 40 -88C30 -56 -30 -40 -88 -54C-80 -68 -78 -84 -66 -98Z', '#6f9683', { s: 11, in: [-80, -66, -54].map((v, i) => P(taper([[34 - i * 8, v - 14], [-20, v + 2], [-84, v + 4 + i * 4]], 13), ['#8fae9a', '#ab7f48', '#7b5836'][i], op(0.8))).join('') + fur(-10, -84, 44, 28, 26, 12, ['#a8cdb4', '#3d6a58'], 5, 2.9) }));
  return e('kiji', x, y, s, o, g);
}
module.exports = { inu, saru, kiji, fur };
