// ねずみの嫁入りの 絵の部品（きものの ねずみ・おひさま・くもさん・かぜさん・かべさん）
'use strict';
const B = require('../../../tools/paint/base'), L = require('../../../tools/paint/land'), F = require('../../../tools/paint/folk'), C = require('../../../tools/paint/cast'), W = require('../../../tools/paint/town');
const { n, mix, dark, light, smooth, ell, box, taper, blob, P, LN, op, bl, at, solid, clip, soft, fold, ground, lg, rg, e, pv, rng, strands, S, T, fur, face } = B;
const INK = F.INK;

// ---------------------------------------------------------------- きものの ねずみ（たかさ 250）
const NP = { stand: [20, -20], cheer: [142, -142], wave: [20, -138], waveL: [138, -20], hold: [-34, 34], offer: [18, -82], offerL: [82, -18], both: [72, -72], point: [18, -112], pray: [-46, 46] };
function nez(name, x, y, s, o = {}) {
  const G = o.fur || '#bcb4b6', BLY = '#f8f2ec', PK = '#f2acac', robe = o.robe || '#d8605a', trim = o.trim || '#fbf3e4', obi = o.obi || '#e6b548', A = o.arms || NP[o.pose || 'stand'], ex = o.expr || 'smile', f2 = [light(G, 0.5), dark(G, 0.25)], long = o.long; let g = o.shadow === false ? '' : ground(long ? 104 : 74, 13);
  g += pv('p-tail', 44, -24, P(taper([[36, -22], [96, -10], [128, -48], [114, -92], [138, -122]], 12, { a: 0.9, b: 0.2 }), '#e09a98') + P(taper([[38, -25], [94, -14], [124, -50]], 4), '#fbd0c8', op(0.7)));
  for (const k of [-1, 1]) g += solid(ell(k * 24, -8, 25, 12), PK, { s: 6, in: [-9, 0, 9].map(v => P(taper([[k * 28 + v, -7], [k * 28 + v, 1]], 2.2), '#c87878', op(0.7))).join('') });
  const deco = F.pattern(o.pat, o.patc, -22, 26, 8, 54, 7, 26).replace(/^/, '');
  const wl = o.furi ? 40 : 0, arm = i => { const k = i ? 1 : -1; return `<g transform="translate(${k * 38} -112) rotate(${A[i]})"><g class="p-arm ${k < 0 ? 'p-armL' : 'p-armR'}">` + solid('M-9 46C-11 60 -10 74 0 76C10 74 11 60 9 46Z', G, { s: 4 }) + solid(ell(0, 77, 12, 11), PK, { s: 4 }) + solid(o.furi ? `M-15 -4C-22 20 -26 40 -25 54L${k * 4 - 2} 58L${-k * 2} ${54 + wl}Q${-k * 20} ${60 + wl} ${-k * 30} ${48 + wl}L${-k * 25} 40C${-k * 22} 20 20 16 15 -4Q0 -15 -15 -4Z` : 'M-15 -4C-21 20 -24 38 -23 52Q0 62 23 52C24 38 21 20 15 -4Q0 -15 -15 -4Z', robe, { s: 8, in: deco + P(taper([[-26, 49], [0, 57], [26, 49]], 8, { a: 1, b: 1 }), trim) + fold([[4, 10], [8, 30], [4, 50]], 4, dark(robe, 0.55)) }) + ((i ? o.heldR : o.heldL) ? `<g transform="translate(0 80)">${i ? o.heldR : o.heldL}</g>` : '') + '</g></g>'; };
  const front = o.front || ['hold', 'pray'].includes(o.pose); if (!front) g += arm(0) + arm(1);
  const hem = long ? -2 : -14, hw = long ? 88 : 60, body = `M-30 -138C-48 -126 -50 -110 -47 -86C-50 -54 -${hw - 8} -34 -${hw} ${hem}Q0 ${hem + 12} ${hw} ${hem}C${hw - 8} -34 50 -54 47 -86C50 -110 48 -126 30 -138Z`;
  g += solid(body, robe, { s: 14, in: F.pattern(o.pat, o.patc, -hw, hw, -128, hem, 5, o.gap || 40) + (o.hemc ? P(`M${-hw - 10} ${hem - 20}Q0 ${hem - 6} ${hw + 10} ${hem - 20}V${hem + 20}H${-hw - 10}Z`, o.hemc) : '') + fold([[-28, -70], [-38, -40], [-34, hem]], 6, dark(robe, 0.6)) + fold([[28, -70], [40, -40], [38, hem]], 6, dark(robe, 0.6)) + fold([[2, -66], [8, -36], [16, hem]], 5, dark(robe, 0.6)) });
  if (o.pants) g += solid(`M-50 -84H50L${hw + 4} -10Q${hw * 0.5} -2 4 -8L0 -34L-4 -8Q${-hw * 0.5} -2 ${-hw - 4} -10Z`, o.pants, { s: 11, in: [-0.7, -0.35, 0.3, 0.68].map(u => fold([[u * 44, -80], [u * 52, -46], [u * hw, -10]], 5, dark(o.pants, 0.6))).join('') });
  g += solid('M-16 -140L0 -104L17 -140Z', '#fbf3e4', { s: 4 }) + solid('M-26 -138L-13 -141L13 -92L3 -80Z', trim, { s: 4 }) + solid('M26 -138L13 -141L-16 -82L-3 -76Z', trim, { s: 4 });
  if (o.vest) for (const k of [-1, 1]) g += solid(`M${k * 24} -140C${k * 46} -130 ${k * 54} -96 ${k * 54} -48Q${k * 40} -40 ${k * 24} -42L${k * 17} -96Z`, o.vest, { s: 9, in: P(taper([[k * 23, -142], [k * 16, -96], [k * 24, -38]], 7, { a: 0.9, b: 0.9 }), dark(o.vest, 0.35)) });
  if (o.mon) g += [-1, 1].map(k => P(ell(k * 34, -112, 6.4), '#fbf6ec')).join('');
  if (o.apron) g += solid('M-36 -78L36 -78L42 -20Q0 -8 -42 -20Z', o.apron, { s: 8, in: fold([[-14, -70], [-18, -40], [-16, -18]], 5, '#a59a9c', 0.4) + fold([[16, -70], [20, -40], [18, -18]], 5, '#a59a9c', 0.4) });
  const oh = o.wideobi ? 27 : 17; g += solid(`M-50 -88Q0 -78 50 -88L51 ${-88 + oh}Q0 ${-78 + oh} -51 ${-88 + oh}Z`, obi, { s: 5, in: P(taper([[-50, -88 + oh * 0.5], [0, -78 + oh * 0.5], [50, -88 + oh * 0.5]], 3.4), o.obi2 || light(obi, 0.55)) });
  if (front) g += arm(0) + arm(1); if (o.front2) g += o.front2;
  let h = ''; for (const k of [-1, 1]) h += pv('p-ear', k * 34, -34, solid(ell(k * 52, -50, 35, 36), G, { s: 9, in: soft(ell(k * 52, -46, 22, 23), PK, 1, 3) }));
  h += solid('M-58 -2C-60 -43 -35 -60 0 -60C35 -60 60 -43 58 -2C54 27 27 46 0 48C-27 46 -54 27 -58 -2Z', G, { s: 14, hi: '#f3eee8', in: fur(0, -16, 56, 46, 50, 11, f2, 6) + soft(ell(0, 27, 36, 25), BLY, 1, 4) });
  h += [-1, 1].map(k => soft(ell(k * 39, 15, 13, 8.5), '#f08a80', 0.72, 4)).join('');
  h += pv('p-eyes', 0, -8, [-1, 1].map(k => { const X = k * 23 + (o.look || 0); return ex === 'happy' || ex === 'gentle' ? P(taper([[k * 23 - 10, -2], [k * 23, -13], [k * 23 + 10, -2]], 5.4, { a: 0.4, b: 0.4 }), INK) : ex === 'calm' || ex === 'shy' ? F.closed(k * 23, -8, 10, 5, o.lash) : P(ell(X, -8, ex === 'surprised' ? 9.6 : 8.4, ex === 'surprised' ? 11.8 : 10.4), INK) + P(ell(X - 2.6, -12, 3.4), '#fff') + P(ell(X + 3, -4, 1.6), '#fff') + (o.lash ? P(taper([[X + k * 7, -13], [X + k * 12, -16], [X + k * 16, -20]], 3, { a: 0.8, b: 0 }), INK) : ''); }).join(''));
  if (o.brow) h += [-1, 1].map(k => P(taper([[k * 13, -26], [k * 24, -30], [k * 35, -25]], 7, { a: 0.5, b: 0.2 }), o.brow)).join('');
  if (ex === 'sorry') h += [-1, 1].map(k => P(taper([[k * 13, -28], [k * 24, -26], [k * 34, -20]], 4), INK, op(0.8))).join('');
  h += [-1, 1].map(k => [0, 1].map(i => P(taper([[k * 25, 19 + i * 8], [k * 52, 15 + i * 12], [k * 75, 11 + i * 17]], 2.8, { a: 0.7, b: 0.1 }), '#8a7c7c')).join('')).join('') + solid(ell(0, 12, 8.4, 6.8), '#e8707c', { s: 3, hi: '#fff' });
  if (ex === 'happy' || ex === 'open') { const m = 'M-12 23Q0 28 12 23C11 40 -11 40 -12 23Z'; h += clip(m, P(m, '#8e3431') + soft(ell(0, 38, 7, 5), '#ef8b80', 1, 1)); } else if (ex === 'surprised') h += P(ell(0, 32, 6.4, 8.4), '#8e3431'); else if (ex === 'sorry') h += P(taper([[-8, 31], [0, 26], [8, 31]], 3.4), '#8a4a44'); else h += P(taper([[-11, 23], [-5, 28], [0, 22]], 3), '#8a4a44') + P(taper([[0, 22], [5, 28], [11, 23]], 3), '#8a4a44');
  if (o.hige) h += [-1, 1].map(k => solid(taper([[k * 3, 21], [k * 18, 22], [k * 34, 32]], 9, { a: 0.8, b: 0.1 }), '#f6f0e8', { s: 3 })).join('');
  g += `<g transform="translate(0 -170)${o.tilt ? ` rotate(${o.tilt})` : ''}">${pv('p-head', 0, 38, h + (o.crown || ''))}</g>`;
  return e(name + ' c-live', x, y, s, o, g);
}
const hana = (c = '#f6a8bc', x = 40, y = -58) => at(x, y, 1, T.flowerHead(0, 0, 10, c)) ;
const ribbon = c => [-1, 1].map(k => solid(`M0 -58C${k * 12} -84 ${k * 42} -84 ${k * 38} -62C${k * 34} -48 ${k * 12} -48 0 -58Z`, c, { s: 5 })).join('') + solid(ell(0, -58, 8), c, { s: 3 });
const tou = (x, y, s, o = {}) => nez('tou', x, y, s, { robe: '#5a7a9c', pat: 'stripe', patc: '#a4bcd4', gap: 34, vest: '#a8743c', obi: '#4a3a34', hige: true, brow: '#f3ece4', fur: '#a8a0a4', ...o });
const kaa = (x, y, s, o = {}) => nez('kaa', x, y, s, { robe: '#a86a9c', pat: 'dots', patc: '#f3dcf0', gap: 32, obi: '#e0b04c', apron: '#f6eedc', crown: hana('#fbe6a0', 38, -56), fur: '#c4bab8', ...o });
const chuko = (x, y, s, o = {}) => nez('chuko', x, y, s, { robe: '#ee8ca4', pat: 'sakura', patc: '#fff0f2', gap: 46, obi: '#7fb89a', wideobi: true, lash: true, crown: ribbon('#e0506a'), fur: '#d8ccc8', ...o });
const chusuke = (x, y, s, o = {}) => nez('chusuke', x, y, s, { robe: '#4f8f7c', pat: 'kasuri', patc: '#cfeadd', gap: 32, obi: '#d9843c', fur: '#b0a8ac', ...o });
// はなよめ（わたぼうし）・はなむこ（もんつき）
const wata = () => solid('M-78 6C-96 -60 -62 -112 0 -114C62 -112 96 -60 78 6C70 -8 66 -20 58 -30C40 -56 -40 -56 -58 -30C-66 -20 -70 -8 -78 6Z', '#fffdf8', { s: 17, lo: '#b8b0cc', hi: '#ffffff', in: fold([[-60, -60], [-20, -86], [30, -90]], 7, '#c4bcd8', 0.6) + fold([[-70, -30], [-50, -54], [-20, -66]], 6, '#c4bcd8', 0.5) }) + P(taper([[-60, -26], [-34, -50], [0, -54], [34, -50], [60, -26]], 5), '#f0a8b8', op(0.7));
const yome = (x, y, s, o = {}) => nez('yome', x, y, s, { robe: '#fdfaf6', pat: 'sakura', patc: '#f8dce4', gap: 46, trim: '#e8727e', obi: '#e8c460', wideobi: true, long: true, furi: true, hemc: '#e8727e', lash: true, crown: wata(), expr: 'shy', fur: '#d8ccc8', ...o });
const muko = (x, y, s, o = {}) => nez('muko', x, y, s, { robe: '#3f3c50', trim: '#fbf6ec', pants: '#8f8ca0', obi: '#fbf6ec', mon: true, expr: 'happy', fur: '#b0a8ac', ...o });
const aka = (i, x, y, s, o = {}) => nez('aka', x, y, s, { robe: ['#f0a84c', '#6fb0c8', '#e8788a', '#8cb860', '#a88cd0'][i % 5], pat: 'dots', patc: '#fff6e4', gap: 30, obi: '#fbf3e4', expr: 'happy', crown: i % 2 ? '' : ribbon(['#e0506a', '#5a8ac8', '#e6b040'][i % 3]), ...o });
const mura = (i, x, y, s, o = {}) => nez('mura', x, y, s, { robe: ['#c86a4c', '#5f7fb0', '#7a9a58', '#9a70b0', '#d09a3c', '#4f9a94'][i % 6], pat: ['stripe', 'dots', 'kasuri', 'plum'][i % 4], patc: '#fbf0dc', gap: 34, obi: '#fbf3e4', expr: 'happy', ...o });
// ---------------------------------------------------------------- おひさま・くも・かぜ・かべ
const kaoB = (ex, k = 1, o = {}) => `<g transform="scale(${k})">` + face({ expr: ex, ex: 46, ey: 0, rx: 15, ry: 20, my: 40, mw: 26, cx: 78, cy: 34, cr: 24, by: -36, bw: 18, bh: 9, bc: o.bc || '#a8642c', cheek: o.cheek || '#f0785c', co: 0.7, look: o.look }) + '</g>';
function ohi(x, y, s, o = {}) {
  const ray = Array.from({ length: 16 }, (_, i) => { const a = i * 0.3927, r = i % 2 ? 236 : 270; return solid(`M${n(Math.cos(a - 0.12) * 168)} ${n(Math.sin(a - 0.12) * 168)}Q${n(Math.cos(a) * 200)} ${n(Math.sin(a) * 200)} ${n(Math.cos(a) * r)} ${n(Math.sin(a) * r)}Q${n(Math.cos(a + 0.04) * 200)} ${n(Math.sin(a + 0.04) * 200)} ${n(Math.cos(a + 0.12) * 168)} ${n(Math.sin(a + 0.12) * 168)}Z`, i % 2 ? '#fbc850' : '#f8a83c', { s: 9, hi: '#fff4b8', e: 0.15 }); }).join('');
  return e('ohi', x, y, s, o, pv('p-glow', 0, 0, `<g data-paint="raw">${P(ell(0, 0, 460), rg([[0, '#fff3b0', 0.95], [0.45, '#ffe48a', 0.5], [1, '#ffd870', 0]]))}</g>`) + pv('p-rays', 0, 0, ray) + solid(ell(0, 0, 160), '#fdc84c', { s: 40, hi: '#fffbd0', lo: '#ee8c34', e: 0.15, in: soft(ell(-50, -60, 60, 46), '#fffbe0', 0.7, 20) }) + pv('p-head', 0, 0, `<g transform="translate(0 6)">${kaoB(o.expr || 'happy', 1.06)}</g>`));
}
function kumo(x, y, s, o = {}) {
  const T3 = o.tint || ['#ffffff', '#e4ebf4', '#a8b8d4'], R = rng(4), c = []; for (let i = 0; i < 17; i++) { const t = i / 16 * 2 - 1, u = Math.pow(1 - t * t, 0.55), r = 40 + u * 66 * R.in(0.8, 1.1); c.push([t * 250, 74 - r * 0.7 - u * R() * 70, r]); } for (let i = 0; i < 9; i++) c.push([R.pm(150), -60 - R() * 50, R.in(56, 84)]); c.push([0, 0, 120], [-120, 20, 84], [120, 20, 84]);
  const lay = (dx, dy, k, col, o2, b) => c.map(q => soft(ell(q[0] + dx * q[2], q[1] + dy * q[2], q[2] * k, q[2] * k * 0.9), col, o2, b)).join('');
  return e('kumosan', x, y, s, o, lay(0, 0.14, 1.04, T3[2], 1, 3) + lay(0, 0, 0.96, T3[1], 0.95, 5) + lay(-0.14, -0.22, 0.74, T3[0], 0.95, 8) + pv('p-head', 0, 0, `<g transform="translate(0 -4)">${kaoB(o.expr || 'smile', 1.14, { bc: '#6a7494', cheek: '#f0a0a8' })}</g>`));
}
// かぜさん：ふくろを しょって、ふうっと ふく（ひだりむきに ふく）
function kaze(x, y, s, o = {}) {
  const c = '#a4d8d4'; let g = [[-40, 120, 120, 50], [150, 60, 90, 60], [100, -120, 90, 50], [-120, -90, 70, 50]].map(q => soft(ell(q[0], q[1], q[2], q[3]), '#eafcfa', 0.75, 12)).join('');
  g += solid(taper([[60, 90], [200, 150], [330, 110], [390, 10], [330, -40], [280, 10]], 90, { a: 0.9, b: 0.2 }), c, { s: 17, hi: '#eafff8', lo: '#3f8f94', in: strands([[[80, 100], [210, 150], [330, 100]], [[100, 80], [210, 124], [310, 84]]], 8, '#d8fff4', 0.6) });
  g += solid('M-150 -10C-160 -110 -80 -160 10 -156C100 -152 160 -90 152 6C144 100 70 146 -10 140C-90 136 -144 80 -150 -10Z', c, { s: 36, hi: '#eafff8', lo: '#3f8f94', e: 0.15, in: strands([[[-60, 130], [40, 140], [140, 70]], [[-100, -110], [-10, -150], [90, -120]], [[-140, 60], [-60, 118], [60, 122]], [[40, -130], [120, -80], [146, 10]], [[60, 116], [126, 70], [140, -20]], [[-40, -118], [30, -132], [96, -96]]], 12, '#f0fffa', 0.55) + `<g transform="translate(34 -42) scale(0.7)">${LN('M40 -70C74 -92 112 -62 98 -30C86 -6 54 -16 60 -40C64 -54 80 -52 82 -42', '#f0fffa', 9, op(0.7))}</g>` + soft(ell(-60, -90, 70, 34), '#ffffff', 0.45, 12) + soft(ell(60, 110, 90, 30), '#5fa8b0', 0.3, 12) });
  g += [[-70, -140, -110, -190, -60, -230], [0, -150, -10, -220, 50, -250], [66, -136, 90, -196, 150, -206]].map(q => solid(taper([[q[0], q[1]], [q[2], q[3]], [q[4], q[5]]], 48, { a: 0.8, b: 0.1 }), c, { s: 11, hi: '#eafff8', lo: '#3f8f94' })).join('');
  let h = [-1, 1].map(k => soft(ell(k * 84 - 24, 36, 34, 28), '#f09a90', 0.75, 7)).join('') + pv('p-eyes', -24, -24, [-1, 1].map(k => o.blow === false ? P(ell(k * 48 - 24, -24, 14, 18), INK) + P(ell(k * 48 - 29, -32, 5.4), '#fff') + P(ell(k * 48 - 18, -16, 2.4), '#fff') : P(taper([[k * 48 - 42, -18], [k * 48 - 24, -36], [k * 48 - 6, -18]], 9, { a: 0.4, b: 0.4 }), INK)).join('')) + [-1, 1].map(k => P(taper([[k * 34 - 24, -66], [k * 50 - 24, -74], [k * 68 - 24, -64]], 10), '#3f7a7c')).join('');
  h += o.blow === false ? P(taper([[-52, 44], [-24, 62], [4, 44]], 9, { a: 0.4, b: 0.4 }), '#2f6a6c') : solid(ell(-34, 52, 21, 23), '#5fa8a4', { s: 6 }) + P(ell(-36, 53, 12, 14), '#7a2f34');
  return e('kaze', x, y, s, o, g + pv('p-head', 0, 0, h));
}
const fuku = (x, y, s) => e('fuku', x, y, s, {}, [[0, -40, 260, 0], [-30, 20, 320, 1], [10, 80, 240, 0], [-120, -80, 180, 1]].map(q => P(taper([[q[0], q[1]], [q[0] - q[2] * 0.4, q[1] + (q[3] ? 16 : -16)], [q[0] - q[2] * 0.8, q[1]], [q[0] - q[2], q[1] + (q[3] ? -24 : 24)]], 13), '#f4fffa', op(0.85))).join(''));
// かべさん：くらの しろい かべ。ana = 左下の あな
function kabe(x, y, s, o = {}) {
  const w = 330, R = rng(6); let g = soft(ell(10, 10, 420, 34), '#33402c', 0.45, 12) + solid(box(-w - 14, -70, w * 2 + 28, 76), '#8f8a90', { s: 13, in: Array.from({ length: 26 }, (_, i) => solid(blob(-w + (i % 13) * 54, -50 + Math.floor(i / 13) * 34, 28, 17, R, 0.14, 8), R.pick(['#a8a2a6', '#7f7a82', '#bcb6b8']), { s: 6 })).join('') });
  g += W.plaster(-w, -560, w * 2, 496, '#fbf6ea', 7) + soft(box(-w, -560, w * 2, 60), '#6a5a68', 0.4, 12);
  // なまこかべ
  g += clip(box(-w, -170, w * 2, 104), P(box(-w, -170, w * 2, 104), '#5f6474') + Array.from({ length: 30 }, (_, i) => LN(`M${-w - 100 + i * 50} -170l104 104M${-w - 100 + i * 50} -66l104 -104`, '#f3eee2', 9)).join(''));
  if (o.ana) g += [[-190, -120, 46]].map(q => solid(blob(q[0], q[1], q[2] * 1.1, q[2], R, 0.16, 11), '#3a2c2c', { s: 12, lo: '#140c0c', hi: '#7a6a64' }) + P(blob(q[0], q[1] + 52, 40, 10, R, 0.3, 9), '#e8e0d0')).join('');
  return e('kabesan', x, y, s, o, g + pv('p-head', 0, -340, `<g transform="translate(0 -350)">${kaoB(o.expr || 'smile', 1.5, { bc: '#6a5a54', cheek: '#f0a094', look: o.look })}</g>`) + `<g>${W.kawara(w + 60, -548, 150, { tw: w - 30, lift: 14 })}</g>`);
}
// ---------------------------------------------------------------- ちいさな せかいの 草花
const bigflower = (x, y, s, c, o = {}) => T.flower(x, y, s, { color: c, ...o });
const kinoko = (x, y, s, c = '#e0584c') => at(x, y, s, ground(50, 9) + solid('M-20 0C-14 -40 -16 -60 -14 -84H14C16 -60 14 -40 20 0Z', '#f6ead6', { s: 8 }) + solid('M-76 -76C-74 -130 -36 -160 0 -160C36 -160 74 -130 76 -76Q0 -54 -76 -76Z', c, { s: 15, hi: '#ffb8a0', in: [[-34, -104, 12], [6, -130, 14], [40, -100, 11], [0, -88, 9]].map(q => P(ell(q[0], q[1], q[2], q[2] * 0.8), '#fff6e8', op(0.95))).join('') }));
const clover = (x, y, s) => B.sway(x, y, s, P(taper([[0, 0], [-6, -60], [0, -120]], 9, { a: 0.9, b: 0.8 }), '#5a9148') + [-1, 0, 1].map(k => `<g transform="translate(0 -122) rotate(${k * 88})">${solid('M0 0C-34 -14 -46 -54 -20 -68C-8 -74 0 -64 0 -58C0 -64 8 -74 20 -68C46 -54 34 -14 0 0Z', '#7ab85a', { s: 9, hi: '#dcf4a8', in: P(taper([[-20, -38], [0, -48], [20, -38]], 7), '#d4eeb0', op(0.8)) })}</g>`).join(''));
// よめいり行列の ちょうちん（さおつき）
const sao = () => P(taper([[0, 46], [0, -60], [6, -150]], 8, { a: 1, b: 0.8 }), '#7a5438') + LN('M6 -150Q30 -160 34 -140', '#7a5438', 5) + `<g transform="translate(34 -106) scale(0.86)">` + soft(ell(0, 14, 90), '#ffd98a', 0.45, 20) + solid('M-23 -18C-42 4 -42 30 -23 48L23 48C42 30 42 4 23 -18Z', '#f6dca0', { s: 11, hi: '#fffbe0', lo: '#e89a4c', in: P(ell(0, 15, 10), '#d8504a') + [-6, 6, 26, 38].map(v => P(taper([[-40, v], [0, v + 5], [40, v]], 3), '#c8884c', op(0.6))).join('') }) + P(box(-20, -24, 40, 8), '#3d302c') + P(box(-20, 46, 40, 8), '#3d302c') + '</g>';
module.exports = { nez, tou, kaa, chuko, chusuke, yome, muko, aka, mura, ohi, kumo, kaze, fuku, kabe, bigflower, kinoko, clover, sao, wata };
