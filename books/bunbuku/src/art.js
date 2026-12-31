// ぶんぶく茶釜の 絵の部品（ちゃがま・ちゃがまの たぬき・つなわたりの ぶたい）
'use strict';
const B = require('../../../tools/paint/base'), L = require('../../../tools/paint/land'), F = require('../../../tools/paint/folk'), C = require('../../../tools/paint/cast'), HN = require('../../hanasaka/src/art');
const { n, mix, dark, light, ell, box, taper, blob, P, LN, op, bl, at, solid, clip, soft, fold, ground, lg, rg, e, pv, rng, strands, S, T, fur } = B;
const { TB, TM, TC, tf } = C;

const ani = (x, y, s, o = {}) => F.person('ani', x, y, s, { build: 'man', robe: '#4f8f8a', pat: 'stripe', patc: '#a8d8d0', gap: 50, obi: '#d9843c', trim: '#f0ead6', legs: 'short', hair: 'topknot', headband: '#fbf3e0', expr: 'smile', ...o });
// ---------------------------------------------------------------- ちゃがま。基準 = そこの 中央、たかさ 230
const IR = '#6a6266';
function kama(o = {}) {
  const R = rng(7); let g = '';
  g += [-1, 1].map(k => LN(ell(k * 118, -142, 17, 21), '#4a4448', 10) + LN(ell(k * 117, -144, 17, 21), '#a8a0a4', 3, op(0.7))).join('');
  g += solid('M-58 -204C-112 -194 -138 -150 -134 -104C-130 -48 -84 -4 -40 0L40 0C84 -4 130 -48 134 -104C138 -150 112 -194 58 -204Z', IR, { s: 30, lo: '#332c34', hi: '#d8ccc8', in: Array.from({ length: 90 }, () => { const a = R.pm(130), b = R.in(-196, -8); return P(ell(a, b, R.in(2, 6), R.in(2, 4)), R.pick(['#8a8084', '#4a4248', '#b0563c', '#9a9094']), op(R.in(0.2, 0.45))); }).join('') + P(taper([[-140, -118], [0, -96], [140, -118]], 9, { a: 1, b: 1 }), '#4a4248', op(0.8)) + P(taper([[-140, -126], [0, -104], [140, -126]], 4, { a: 1, b: 1 }), '#c8bcb8', op(0.6)) + [-80, -28, 28, 80].map(v => [0, 1, 2, 3, 4].map(i => { const a = i * 1.257 - 1.57; return P(ell(v + Math.cos(a) * 9, -62 + Math.abs(v) * -0.1 + Math.sin(a) * 9, 6.4), '#a89c98', op(0.6)); }).join('')).join('') + soft(ell(-74, -140, 24, 40), '#fff6ea', 0.5, 12) });
  g += solid(ell(0, -204, 62, 15), '#4a4248', { s: 5, hi: '#a89ca0' });
  if (o.lid !== false) g += futa(0, -206);
  return g;
}
const futa = (x, y, r = 0) => `<g transform="translate(${x} ${y}) rotate(${r})">` + solid('M-60 2C-52 -22 52 -22 60 2Q0 16 -60 2Z', '#7a7074', { s: 8, hi: '#e4dad6', lo: '#3a3238' }) + solid(ell(0, -24, 13, 12), '#c08a4c', { s: 5, hi: '#ffe0a0' }) + '</g>';
const chagama = (x, y, s, o = {}) => e('chagama', x, y, s, o, (o.shadow === false ? '' : ground(120, 17)) + (o.shippo ? pv('p-tail', 96, -40, C.shippo(100, -30, 0, 1)) : '') + kama());
// ちゃがまの たぬき：かまから あたま・てあし・しっぽ
const CP = { stand: [40, -40], cheer: [138, -138], tsuna: [104, -104], run: [110, -76], wave: [40, -138], sad: [20, -20], hold: [-20, 20] };
function gamadanu(x, y, s, o = {}) {
  const A = o.arms || CP[o.pose || 'stand'], ex = o.expr || 'smile', Y = -58, sit = o.sit; let g = o.shadow === false ? '' : ground(sit ? 150 : 110, 17);
  g += pv('p-tail', 90, Y - 40, C.shippo(98, Y - 34, sit ? 20 : 0, 1.05));
  if (!sit) for (const k of [-1, 1]) g +=
    pv(k < 0 ? 'p-legA' : 'p-legB', k * 44, Y - 10, solid(`M${k * 16} ${Y - 26}C${k * 16} -40 ${k * 20} -26 ${k * 20} -12L${k * 72} -12C${k * 78} -34 ${k * 80} -50 ${k * 76} ${Y - 26}Z`, TB, { s: 11, lo: '#5a4032', in: soft(box(k * 46 - 44, -44, 88, 44), TM, 0.8, 6) }) + solid(ell(k * 48, -11, 32, 15), TM, { s: 7, hi: '#a08070' }));
  const arm = i => { const k = i ? 1 : -1, l = 88; return `<g transform="translate(${k * 112} ${Y - 118}) rotate(${A[i]})"><g class="p-arm ${k < 0 ? 'p-armL' : 'p-armR'}">` + solid(`M-20 -8C-26 ${l * 0.5} -23 ${l * 0.8} -19 ${l}Q0 ${l + 25} 19 ${l}C23 ${l * 0.8} 26 ${l * 0.5} 20 -8Q0 -22 -20 -8Z`, TB, { s: 11, lo: '#5a4032', in: fur(0, l * 0.4, 20, l * 0.4, 24, 12, tf, 8, 1.57) + soft(box(-40, l * 0.62, 80, 80), TM, 0.9, 7) }) + ((i ? o.heldR : o.heldL) ? `<g transform="translate(0 ${l + 8})">${i ? o.heldR : o.heldL}</g>` : '') + '</g></g>'; };
  if (!o.front) g += arm(0) + arm(1);
  g += `<g transform="translate(0 ${Y})">${kama({ lid: false })}</g>`; if (o.front) g += arm(0) + arm(1);
  if (sit) for (const k of [-1, 1]) g += solid(`M${k * 40} -70C${k * 90} -84 ${k * 124} -60 ${k * 120} -26C${k * 100} -2 ${k * 60} 0 ${k * 44} -8Z`, TB, { s: 11, lo: '#5a4032', in: fur(k * 84, -40, 36, 30, 24, 12, tf, 6) }) + solid(ell(k * 90, -28, 32, 36), TM, { s: 9, hi: '#a08070', in: solid(ell(k * 91, -18, 14, 13), '#c49a78', { s: 4 }) + [-1, 0, 1].map(v => P(ell(k * 91 + v * 13, -46 + Math.abs(v) * 5, 5.4), '#c49a78')).join('') });
  return e('gama c-live', x, y, s, o, g + `<g transform="translate(0 ${Y - 256})${o.tilt ? ` rotate(${o.tilt})` : ''}">${pv('p-head', 0, 56, C.tanukiHead(ex, o.look) + (o.hat === false ? '' : futa(4, -76, 6)) + (o.crown || ''))}</g>`);
}
// けむり（どろん）
const doron = (x, y, s, name = 'doron') => { const R = rng(5); return e(name, x, y, s, { paint: 'wash' }, Array.from({ length: 20 }, (_, i) => { const a = i / 20 * 6.28, r = R.in(110, 170); return soft(ell(Math.cos(a) * r, Math.sin(a) * r * 0.8, R.in(50, 84), R.in(44, 70)), i % 3 ? '#fbf4e6' : '#e6dcdc', 0.92, 6); }).join('') + soft(ell(0, 0, 130, 100), '#fffaf0', 0.8, 20)); };
// ---------------------------------------------------------------- つなわたり
// かさ（手に もつ。つけねが (0,0)）・せんす
const higasa = (c = '#d8504a') => P(taper([[0, 40], [0, -60], [0, -170]], 8, { a: 1, b: 1 }), '#8a5a3c') + solid('M-120 -150C-100 -200 -44 -226 0 -228C44 -226 100 -200 120 -150Q90 -164 60 -148Q30 -162 0 -146Q-30 -162 -60 -148Q-90 -164 -120 -150Z', c, { s: 13, hi: '#ffb49a', in: [-0.66, -0.33, 0, 0.33, 0.66].map(u => P(taper([[0, -226], [u * 70, -200], [u * 122, -146]], 5), '#fbe6c0', op(0.75))).join('') + P(taper([[-116, -168], [0, -186], [116, -168]], 9, { a: 1, b: 1 }), '#fbe6c0', op(0.85)) }) + solid(ell(0, -230, 7, 9), '#e6b548', { s: 3 });
const sensu = (k = 0.62) => `<g transform="scale(${k})">${HN.sensu()}</g>`;
const tsuna = (x0, x1, y, sag = 26) => solid(taper([[x0, y], [(x0 + x1) / 2, y + sag], [x1, y]], 15, { a: 1, b: 1 }), '#d8b870', { s: 4, in: Array.from({ length: Math.round((x1 - x0) / 16) }, (_, i) => P(taper([[x0 + i * 16, y - 10], [x0 + 8 + i * 16, y + 8], [x0 + 14 + i * 16, y + 40]], 4), '#8f6c3c', op(0.6))).join('') });
// まく（こうはく）
const kohaku = (y, h, w = 1600) => { let g = ''; const k = 16; for (let i = 0; i < k; i++) { const a = i * w / k, W = w / k; g += solid(`M${a} ${y}H${a + W}L${a + W} ${y + h}Q${a + W / 2} ${y + h + 16} ${a} ${y + h}Z`, i % 2 ? '#fbf3e6' : '#d8504a', { s: 12, k: 0.5, in: fold([[a + W * 0.3, y], [a + W * 0.26, y + h * 0.5], [a + W * 0.32, y + h]], 11, i % 2 ? '#b8a8a8' : '#8a2830', 0.5) + fold([[a + W * 0.72, y], [a + W * 0.76, y + h * 0.5], [a + W * 0.7, y + h]], 9, i % 2 ? '#ffffff' : '#ff9a84', 0.4) }); } return g + soft(box(0, y, w, 26), '#4a2024', 0.4, 8); };
const donchou = (h = 190) => { let g = ''; for (let i = 0; i < 5; i++) { const a = i * 320; g += solid(`M${a} -20H${a + 320}V${h * 0.5}Q${a + 160} ${h * 1.5} ${a} ${h * 0.5}Z`, '#6a4a94', { s: 22, hi: '#b8a0e0', in: [0.2, 0.4, 0.6, 0.8].map(u => fold([[a + 320 * u, -20], [a + 160 + 320 * (u - 0.5) * 0.7, h * 0.5], [a + 160 + 320 * (u - 0.5) * 0.4, h]], 12, '#43306a', 0.5)).join('') }) + P(taper([[a, h * 0.5], [a + 160, h], [a + 320, h * 0.5]], 12, { a: 1, b: 1 }), '#e6b548'); } return soft(box(0, 0, 1600, h * 1.1), '#1c1030', 0.3, 20) + g; };
const hashira = (x, y0, y1) => L.beam(x - 24, y0, 48, y1 - y0, '#a8743f', 4) + [0.1, 0.5, 0.9].map(v => P(box(x - 27, y0 + (y1 - y0) * v, 54, 15), '#d8504a')).join('');
// おきゃくさんの うしろすがた（てまえに ならぶ あたま）
const okyaku = l => l.map((q, i) => e('kyaku', q[0], q[1], q[2] || 1, {}, (() => { const k = i % 4, c = ['#33241f', '#8c8480', '#33241f', '#2f2630'][k], r = ['#4f6fa8', '#8a6a9c', '#c8683c', '#d8788a'][k]; return solid('M-120 130C-116 40 -70 6 0 4C70 6 116 40 120 130Z', r, { s: 17, in: F.pattern(['stripe', 'dots', 'kasuri', 'sakura'][k], '#fff4e4', -110, 120, 40, 130, 4, 44) }) + solid(ell(0, -56, 78, 78), k === 1 ? F.OLD : c, { s: 17, in: k === 1 ? soft('M-90 -40Q0 10 90 -40V60H-90Z', '#a8a29c', 1, 4) : strands(Array.from({ length: 11 }, (_, j) => { const u = j / 10 * 2 - 1; return [[u * 20, -130], [u * 72, -60], [u * 50, 14]]; }), 5, '#8a6857', 0.5) }) + (k === 0 ? solid('M-14 -128C-26 -150 -16 -166 0 -168C16 -166 26 -150 14 -128Z', c, { s: 7 }) : k === 3 ? solid('M-30 -122C-36 -154 36 -154 30 -122Z', c, { s: 8 }) + solid(ell(26, -140, 9), '#e8685c', { s: 4 }) : k === 2 ? P(taper([[-60, -110], [0, -134], [60, -110]], 13, { a: 0.8, b: 0.8 }), '#e6b548') : ''); })())).join('');
// ちゃの どうぐ
const furo = (x, y, s) => at(x, y, s, ground(150, 20) + solid('M-120 -96C-134 -60 -120 -20 -96 0L96 0C120 -20 134 -60 120 -96Z', '#a8583c', { s: 20, in: solid('M-50 -76C-54 -40 -30 -24 0 -24C30 -24 54 -40 50 -76Z', '#3a1c18', { s: 9, in: soft(ell(0, -36, 34, 20), '#ff9a40', 0.9, 8) }) }) + solid(ell(0, -96, 121, 20), '#8a4430', { s: 6 }));
const zeni = (x, y, a = 0) => `<g transform="translate(${n(x)} ${n(y)}) rotate(${a})">` + solid(ell(0, 0, 21, 21), '#d8a848', { s: 7, hi: '#fff2b8', lo: '#8f6428' }) + P(box(-6, -6, 12, 12), '#6a4a24') + '</g>';
const zaruZeni = (x, y, s) => at(x, y, s, ground(110, 14) + solid('M-104 -58C-94 -16 -60 0 0 0C60 0 94 -16 104 -58Z', '#c9a05e', { s: 12, in: [-46, -30, -14].map(v => P(taper([[-106, v], [0, v + 14], [106, v]], 5, { a: 1, b: 1 }), '#8f6832', op(0.6))).join('') }) + solid(ell(0, -58, 105, 20), '#a67c40', { s: 5 }) + Array.from({ length: 26 }, (_, i) => { const R = rng(i + 5), u = R.pm(1); return [u * 82, -60 - R() * (1 - u * u) * 56, R.pm(40)]; }).sort((a, b) => a[1] - b[1]).map(q => zeni(q[0], q[1], q[2])).join(''));
module.exports = { ani, kama, futa, chagama, gamadanu, doron, higasa, sensu, tsuna, kohaku, donchou, hashira, okyaku, furo, zeni, zaruZeni };
