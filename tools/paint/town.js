// まちなみ・おてら・おやしき・はし など、人の つくった 大きい物。基準点は 土台の中央
'use strict';
const B = require('./base'), L = require('./land');
const { n, mix, dark, light, smooth, ell, box, taper, blob, P, LN, op, bl, at, solid, clip, soft, fold, ground, lg, rg, e, pv, rng, strands, S, T } = B;
const WD = '#7a5640', KW = '#6f7a90', WALL = '#f0e4cc';

// 木目の ある 板・はしら
function wood(x, y, w, h, c = WD, seed = 3) { const R = rng(seed + Math.round(Math.abs(x + y))), v = h > w, k = Math.min(26, 5 + Math.round((w + h) / 26)); return solid(box(x, y, w, h), c, { s: Math.max(3, Math.min(9, Math.min(w, h) * 0.4)), in: strands(Array.from({ length: k }, () => { const a = x + R() * w, b = y + R() * h; return v ? [[a, b], [a + R.pm(2), b + h * 0.14], [a, b + h * 0.3]] : [[a, b], [a + w * 0.12, b + R.pm(2)], [a + w * 0.26, b]]; }), 3, R() < 0.5 ? dark(c, 0.55) : light(c, 0.35), 0.5) }); }
/* かわらやね。w = のきの 半はば、tw = むねの 半はば、y = のき、h = 高さ */
function kawara(w, y, h, o = {}) {
  const tw = o.tw || w * 0.7, c = o.c || KW, li = o.lift || 0, d = `M${-w} ${y - li}C${-w * 0.86} ${y - h * 0.24} ${-tw * 1.08} ${y - h * 0.6} ${-tw} ${y - h}L${tw} ${y - h}C${tw * 1.08} ${y - h * 0.6} ${w * 0.86} ${y - h * 0.24} ${w} ${y - li}Q${w * 0.6} ${y + li * 0.3} 0 ${y + li * 0.4}Q${-w * 0.6} ${y + li * 0.3} ${-w} ${y - li}Z`, k = Math.round(w / 11), R = rng(k); let q = '';
  for (let i = -k; i <= k; i++) { const u = i / k; q += P(taper([[u * tw, y - h], [u * (tw * 0.55 + w * 0.45), y - h * 0.42], [u * w, y + 4]], 5, { a: 0.9, b: 1 }), dark(c, 0.5), op(0.6)) + P(taper([[u * tw + 4, y - h], [u * (tw * 0.55 + w * 0.45) + 5, y - h * 0.42], [u * w + 6, y + 4]], 3), light(c, 0.45), op(0.5)); }
  const rows = Math.max(3, Math.round(h / 22)); for (let j = 1; j < rows; j++) { const v = j / rows, W = tw + (w - tw) * Math.pow(v, 1.4); q += P(taper([[-W, y - h * (1 - v) - li * v * 0.6], [0, y - h * (1 - v) + 3], [W, y - h * (1 - v) - li * v * 0.6]], 4, { a: 1, b: 1 }), dark(c, 0.45), op(0.42)); }
  for (let i = 0; i < k * 3; i++) { const u = R.pm(1), v = R(); q += P(blob(u * (tw + (w - tw) * v), y - h * (1 - v), 7, 5, R, 0.2, 6), R.pick([light(c, 0.3), dark(c, 0.3), '#8a9a8c']), op(0.35)); }
  let g = soft(`M${-(o.sw || tw * 0.96)} ${y}H${o.sw || tw * 0.96}V${y + 26}H${-(o.sw || tw * 0.96)}Z`, '#2f2430', 0.45, 5) + solid(d, c, { s: Math.max(9, h * 0.14), lo: dark(c, 0.55), hi: light(c, 0.45), in: q });
  for (let i = -k; i <= k; i++) { const u = i / k; g += P(ell(u * w * 0.985, y - li * u * u + li * 0.35 * (1 - u * u), 5.4), light(c, 0.12)) + P(ell(u * w * 0.985 - 1, y - li * u * u + li * 0.35 * (1 - u * u) - 1, 2.2), light(c, 0.5), op(0.7)); }
  return g + solid(`M${-tw - 12} ${y - h + 6}L${-tw - 8} ${y - h - 15}L${tw + 8} ${y - h - 15}L${tw + 12} ${y - h + 6}Z`, dark(c, 0.12), { s: 6, hi: light(c, 0.5) }) + [-1, 1].map(m => solid(ell(m * (tw + 9), y - h - 7, 12, 14), dark(c, 0.15), { s: 5 })).join('');
}
// しっくいの かべ
const plaster = (x, y, w, h, c = WALL, seed = 5) => { const R = rng(seed); return solid(box(x, y, w, h), c, { s: 10, k: 0.4, in: Array.from({ length: Math.round(w * h / 1500) }, () => { const a = x + R() * w, b = y + R() * h; return P(taper([[a, b], [a + 16, b + R.pm(4)], [a + 36, b + R.pm(5)]], 5), R.pick([dark(c, 0.18), light(c, 0.6), dark(c, 0.1)]), op(0.32)); }).join('') }); };
// こうし（ほそい たての さん）
const koshi = (x, y, w, h, lit, k = Math.round(w / 13)) => solid(box(x, y, w, h), lit ? '#ffd98a' : '#4a4038', { s: 8, lo: lit ? '#e0924a' : '#2a221e', in: lit ? soft(ell(x + w / 2, y + h * 0.55, w * 0.4, h * 0.4), '#fffbe8', 0.8, 12) : '' }) + Array.from({ length: k + 1 }, (_, i) => P(taper([[x + i * w / k, y], [x + i * w / k, y + h]], 5, { a: 1, b: 1 }), WD, op(0.95))).join('') + P(box(x, y + h * 0.3, w, 5), WD) + P(box(x, y + h * 0.72, w, 5), WD);
const shojiW = (x, y, w, h, lit, k = 3) => solid(box(x, y, w, h), lit ? '#ffd98a' : '#fbf3de', { s: 7, lo: lit ? '#e09a4a' : '#b8a88c', in: soft(ell(x + w / 2, y + h / 2, w * 0.4, h * 0.36), '#fffbe8', 0.8, 12) }) + LN(Array.from({ length: k - 1 }, (_, i) => `M${n(x + w * (i + 1) / k)} ${n(y)}v${n(h)}`).join('') + [0.25, 0.5, 0.75].map(v => `M${n(x)} ${n(y + h * v)}h${n(w)}`).join(''), '#9c7450', 3.6, op(0.85)) + LN(box(x, y, w, h), WD, 6);
// のれん
const noren = (x, y, w, h, c, k = 4) => { let g = P(box(x - 10, y - 7, w + 20, 7), WD); for (let i = 0; i < k; i++) { const a = x + i * w / k; g += solid(`M${a + 1} ${y}H${a + w / k - 1}L${a + w / k - 3} ${y + h}Q${a + w / k / 2} ${y + h + 6} ${a + 3} ${y + h}Z`, c, { s: 6, in: fold([[a + w / k * 0.3, y], [a + w / k * 0.26, y + h * 0.5], [a + w / k * 0.32, y + h]], 5, dark(c, 0.5), 0.5) }); } return g + P(ell(x + w / 2, y + h * 0.48, h * 0.24), '#fbf3e4', op(0.94)) + P(ell(x + w / 2, y + h * 0.48, h * 0.13), c); };

// ---------------------------------------------------------------- まちや（みせ）。s=1 で はば 420・高さ 430
function machiya(x, y, s, o = {}) {
  const c = o.c || '#4a6aa0', lit = o.lit; let g = soft(ell(8, 4, 250, 20), '#33302c', 0.45, 10) + plaster(-200, -350, 400, 120, o.wall) + koshi(-150, -322, 130, 60, lit, 9) + koshi(20, -322, 130, 60, lit, 9) + [-200, -7, 186].map(v => wood(v, -350, 14, 122)).join('') + kawara(248, -340, 96, { tw: 196, c: o.roof, lift: 8 });
  g += plaster(-200, -186, 400, 186, o.wall) + koshi(-186, -146, 150, 118, lit, 11) + solid(box(-12, -160, 196, 160), lit ? '#e8a85c' : '#5a4436', { s: 14, lo: lit ? '#a85c34' : '#2a1e18', in: soft(ell(86, -60, 70, 60), lit ? '#ffe2a0' : '#a07a58', 0.8, 20) + (o.inn || '') }) + [-200, -30, 184].map(v => wood(v, -200, 16, 200)).join('') + wood(-204, -30, 176, 30, dark(WD, 0.1)) + noren(-6, -160, 184, 62, c) + kawara(236, -186, 52, { tw: 214, c: o.roof, lift: 6 });
  return at(x, y, s, g);
}
// ---------------------------------------------------------------- ごじゅうのとう
function pagoda(x, y, s, o = {}) {
  let g = soft(ell(6, 6, 170, 20), '#33302c', 0.4, 10) + solid(box(-130, -26, 260, 28), '#a8a298', { s: 9 }), yy = -26;
  for (let i = 0; i < 5; i++) { const w = 96 - i * 11, h = 56 - i * 3; g += plaster(-w, yy - h, w * 2, h, '#f3e4cc') + [-1, -0.36, 0.36, 1].map(u => solid(box(u * w - 6, yy - h, 12, h), o.red || '#b84a3a', { s: 4 })).join('') + solid(box(-w * 0.3, yy - h * 0.8, w * 0.6, h * 0.8), '#6a4434', { s: 5 }) + solid(box(-w - 4, yy - 12, w * 2 + 8, 8), o.red || '#b84a3a', { s: 3 }) + kawara(w * 1.62, yy - h, 38, { tw: w * 0.86, lift: 11, c: o.roof }); yy -= h + 40; }
  return at(x, y, s, g + solid(taper([[0, yy + 6], [0, yy - 46], [0, yy - 110]], 13, { a: 1, b: 0.3 }), '#c99a45', { s: 4 }) + [0, 1, 2, 3, 4].map(i => solid(ell(0, yy - 22 - i * 15, 15 - i * 2, 5), '#dcae4e', { s: 3 })).join(''));
}
// ---------------------------------------------------------------- おてらの ほんどう
function tera(x, y, s, o = {}) {
  const lit = o.lit, R = rng(4); let g = soft(ell(10, 10, 480, 34), '#33302c', 0.5, 12) + solid('M-420 -66L420 -66L440 6L-440 6Z', '#b0a99c', { s: 16, in: Array.from({ length: 60 }, () => { const a = R.pm(420), b = -R() * 60; return P(blob(a, b, R.in(12, 34), R.in(7, 14), R, 0.2, 7), R.pick(['#c8c2b4', '#948c80', '#bcb4a6']), op(0.55)); }).join('') });
  g += plaster(-350, -300, 700, 236, '#f3e8d0') + solid(box(-104, -270, 208, 206), lit ? '#ffcf78' : '#4a3830', { s: 18, lo: lit ? '#d8803c' : '#241814', in: soft(ell(0, -120, 80, 70), lit ? '#fff6d0' : '#b08a50', 0.8, 20) + (o.inn || '') }) + shojiW(-318, -256, 180, 176, lit, 4) + shojiW(138, -256, 180, 176, lit, 4);
  g += [-350, -128, 104, 326].map(v => wood(v, -304, 26, 240, o.pillar || '#8a5c44')).join('') + wood(-360, -304, 720, 22, o.pillar || '#8a5c44') + wood(-392, -84, 784, 20, '#a87c58') + [-380, -250, 236, 366].map(v => wood(v, -132, 12, 52, '#8a5c44')).join('') + [[-386, 142], [230, 156]].map(q => wood(q[0], -134, q[1], 9, '#a87c58')).join('');
  for (let i = 0; i < 4; i++) g += solid(box(-120 - i * 14, -66 + i * 18, 240 + i * 28, 19), '#c4bcae', { s: 5 });
  g += LN('M0 -276V-190', '#e8dcc0', 7) + solid(ell(0, -262, 20, 17), '#dcae4e', { s: 7, hi: '#fff2b0' });
  g += kawara(500, -300, 210, { tw: 268, sw: 340, lift: 30, c: o.roof }) + solid(`M-90 -412L0 -474L90 -412Z`, '#f3e8d0', { s: 8 }) + solid(`M-128 -398L0 -492L128 -398L106 -398L0 -468L-106 -398Z`, dark(o.roof || KW, 0.1), { s: 8, hi: light(o.roof || KW, 0.4) }) + P(ell(0, -432, 10), '#dcae4e');
  return at(x, y, s, g);
}
// ---------------------------------------------------------------- へいと もん（おやしき）。w = へいの 半はば
function yashiki(x, y, s, o = {}) {
  const w = o.w || 900; let g = o.back || '';
  for (const k of [-1, 1]) { const x0 = k < 0 ? -w : 150, W = w - 150; g += solid(box(x0, -30, W, 32), '#a8a298', { s: 8, in: Array.from({ length: Math.round(W / 34) }, (_, i) => P(blob(x0 + i * 34 + 16, -14, 16, 11, rng(i + 3), 0.16, 7), i % 2 ? '#948c80' : '#c0b8ac', op(0.7))).join('') }) + plaster(x0, -190, W, 162, '#f3ead6') + P(box(x0, -84, W, 7), '#c8b898', op(0.7)) + P(box(x0, -58, W, 5), '#c8b898', op(0.7)) + `<g transform="translate(${x0 + W / 2} 0)">${kawara(W / 2 + 12, -182, 34, { tw: W / 2 })}</g>`; }
  g += soft(ell(0, 6, 220, 18), '#33302c', 0.45, 8) + solid(box(-118, -236, 236, 236), o.open ? '#8a9c70' : '#7a5640', { s: 14, in: o.open ? (o.inn || soft(ell(0, -60, 110, 90), '#dcd8a8', 0.9, 12)) : [-59, 59].map(v => wood(v - 58, -236, 116, 236, '#8a6248', v)).join('') + P(box(-3, -236, 6, 236), '#3a2820') + [[-90, -200], [-30, -200], [30, -200], [90, -200], [-90, -60], [-30, -60], [30, -60], [90, -60]].map(q => solid(ell(q[0], q[1], 9), '#c9a45a', { s: 4 })).join('') + [-22, 22].map(v => LN(ell(v, -116, 11), '#c9a45a', 5)).join('') });
  if (o.open) g += [-1, 1].map(k => solid(`M${k * 118} -236L${k * 168} -226L${k * 168} 12L${k * 118} 0Z`, '#8a6248', { s: 9 })).join('');
  g += [-148, 116].map(v => wood(v, -262, 34, 264, '#6a4a38')).join('') + wood(-178, -262, 356, 28, '#6a4a38') + kawara(226, -262, 82, { tw: 158, lift: 18 });
  return at(x, y, s, g);
}
// ---------------------------------------------------------------- とりい・ほこら
const torii = (x, y, s, c = '#d0503c') => at(x, y, s, soft(ell(0, 4, 190, 16), '#33402c', 0.4, 8) + [-1, 1].map(k => solid(`M${k * 132 - 15} -300L${k * 146 - 17} 0H${k * 146 + 17}L${k * 132 + 15} -300Z`, c, { s: 10 }) + solid(`M${k * 146 - 23} -26H${k * 146 + 23}V4H${k * 146 - 23}Z`, '#4a4048', { s: 6 })).join('') + solid(box(-170, -252, 340, 22), c, { s: 7 }) + solid(box(-15, -300, 30, 52), c, { s: 6 }) + solid('M-216 -330Q0 -306 216 -330L208 -300Q0 -280 -208 -300Z', c, { s: 8 }) + solid('M-228 -350Q0 -322 228 -350L218 -326Q0 -302 -218 -326Z', '#4a4048', { s: 6 }));
function yashiro(x, y, s, o = {}) { // ちいさな おやしろ
  return at(x, y, s, soft(ell(6, 6, 220, 22), '#33402c', 0.45, 10) + solid('M-170 -40L170 -40L186 4L-186 4Z', '#a8a298', { s: 12 }) + plaster(-126, -216, 252, 178, '#e8d4b0') + solid(box(-54, -190, 108, 152), '#5a4034', { s: 11, in: soft(ell(0, -90, 40, 44), '#e6b860', 0.8, 12) }) + [-1, 1].map(k => koshi(k * 88 - 28, -186, 56, 96, false, 5)).join('') + [-130, -66, 52, 116].map(v => wood(v, -220, 15, 184, '#a8573f')).join('') + wood(-160, -58, 320, 18, '#b98656') + [0, 1, 2].map(i => solid(box(-70 - i * 12, -40 + i * 15, 140 + i * 24, 16), '#c4bcae', { s: 5 })).join('') + kawara(222, -216, 118, { tw: 108, sw: 124, lift: 20, c: o.roof || '#8a6a50' }) + solid(taper([[-84, -196], [0, -178], [84, -196]], 17, { a: 0.7, b: 0.7 }), '#dcc48a', { s: 5 }) + [-46, 0, 46].map(v => P(`M${v - 6} -184l12 0l-4 14l8 0l-6 16l-10 0l4 -14l-8 0Z`, '#fffdf4')).join('') + P(box(-3, -206, 6, 96), '#d8504a') + solid(ell(0, -200, 13, 12), '#dcae4e', { s: 5, hi: '#fff2b0' }));
}
// ---------------------------------------------------------------- はし（まんなかが 高い 木の はし）。w = 半はば、d = ゆかの 奥行き
function hashi(x, y, s, o = {}) {
  const w = o.w || 520, h = o.h || 90, c = o.c || '#b98656', d = o.d || 150, R = rng(5), Y = u => -h * (1 - u * u); let g = '';
  const rail = (dy, c2) => { let r = ''; for (let i = 0; i <= 8; i++) { const u = i / 4 - 1; r += wood(u * w - 9, Y(u) + dy - 96, 18, 104, c2, i) + solid(ell(u * w, Y(u) + dy - 102, 13, 12), '#4a4a56', { s: 5, hi: '#c0c4d0' }); } const arc = (o2, th) => solid(taper([-1, -0.5, 0, 0.5, 1].map(u => [u * (w + 20), Y(u) + dy + o2]), th, { a: 1, b: 1 }), c2, { s: 5 }); return r + arc(-82, 16) + arc(-46, 12); };
  g += rail(-d, dark(o.rail || c, 0.12));
  const deck = 'M' + Array.from({ length: 13 }, (_, i) => { const u = i / 6 - 1; return n(u * (w + 10)) + ' ' + n(Y(u) - d); }).join('L') + 'L' + Array.from({ length: 13 }, (_, i) => { const u = 1 - i / 6; return n(u * (w + 40)) + ' ' + n(Y(u)); }).join('L') + 'Z';
  g += solid(deck, c, { s: 12, in: Array.from({ length: 37 }, (_, i) => { const u = i / 18 - 1; return P(taper([[u * (w + 10), Y(u) - d], [u * (w + 25), Y(u) - d / 2], [u * (w + 40), Y(u)]], 4, { a: 1, b: 1 }), dark(c, 0.6), op(0.6)); }).join('') + Array.from({ length: 70 }, () => { const u = R.pm(1), v = R(); return P(taper([[u * w, Y(u) - d * v], [u * w + 3, Y(u) - d * v + 12], [u * w + 6, Y(u) - d * v + 26]], 5), R.pick([light(c, 0.4), dark(c, 0.3)]), op(0.4)); }).join('') });
  g += solid('M' + Array.from({ length: 13 }, (_, i) => { const u = i / 6 - 1; return n(u * (w + 40)) + ' ' + n(Y(u)); }).join('L') + 'L' + Array.from({ length: 13 }, (_, i) => { const u = 1 - i / 6; return n(u * (w + 40)) + ' ' + n(Y(u) + 26); }).join('L') + 'Z', dark(c, 0.3), { s: 7 }) + [-0.55, 0, 0.55].map(u => wood(u * w - 15, Y(u) + 20, 30, 150, dark(c, 0.35), 4)).join('');
  return { back: at(x, y, s, g), front: at(x, y, s, rail(6, o.rail || c)) };
}
// いしだん
const ishidan = (x, y, w, k, h = 34) => { let g = ''; for (let i = k - 1; i >= 0; i--) { const W = w + (k - 1 - i) * 22, yy = y - i * h; g += solid(box(x - W / 2, yy - h, W, h * 0.55), '#cfc8ba', { s: 5 }) + solid(box(x - W / 2, yy - h * 0.46, W, h * 0.5), '#a39b8e', { s: 5 }); } return g; };
// いしどうろう
const doro = (x, y, s, lit) => at(x, y, s, ground(60) + solid('M-46 0L-34 -26H34L46 0Z', '#a09a94', { s: 7 }) + solid('M-15 -26L-12 -130H12L15 -26Z', '#a8a29c', { s: 7 }) + solid('M-40 -146L-28 -128H28L40 -146Z', '#a09a94', { s: 6 }) + solid(box(-26, -190, 52, 46), '#a8a29c', { s: 6 }) + solid(box(-14, -182, 28, 30), lit ? '#ffd98a' : '#4a4644', { s: 5 }) + (lit ? soft(ell(0, -167, 80), '#ffcf78', 0.5, 20) : '') + solid('M-56 -186C-30 -198 -20 -214 0 -222C20 -214 30 -198 56 -186Q0 -176 -56 -186Z', '#98928c', { s: 8 }) + solid(ell(0, -228, 9, 11), '#a8a29c', { s: 4 }));
// びょうぶ（inn = 絵。0..w × 0..h）
function byobu(x, y, w, h, inn, o = {}) { const k = o.k || 4; let g = soft(box(x - 6, y + h - 8, w + 20, 26), '#2b1a12', 0.5, 10) + clip(box(x, y, w, h), solid(box(x, y, w, h), o.c || '#ecd08a', { s: 16, lo: '#a87c3c', hi: '#fff6d0', in: Array.from({ length: 60 }, (_, i) => { const R = rng(i + 2); return P(box(x + R() * w, y + R() * h, R.in(16, 60), R.in(16, 60)), R.pick(['#f6e0a4', '#dcb868', '#e8c878']), op(0.3)); }).join('') }) + `<g transform="translate(${x} ${y})">${inn}</g>` + Array.from({ length: k }, (_, i) => P(box(x + i * w / k, y, w / k, h), lg([[0, '#4a2c18', i % 2 ? 0.26 : 0], [1, '#4a2c18', i % 2 ? 0 : 0.22]], 0, 0, 1, 0))).join('')); for (let i = 0; i <= k; i++) g += P(box(x + i * w / k - 4, y, 8, h), i % k ? '#8a3a34' : '#5a2a28'); return g + solid(box(x - 8, y - 10, w + 16, 16), '#7a2f2c', { s: 5 }) + solid(box(x - 8, y + h - 8, w + 16, 16), '#7a2f2c', { s: 5 }); }
module.exports = { wood, kawara, plaster, koshi, shojiW, noren, machiya, pagoda, tera, yashiki, torii, yashiro, hashi, ishidan, doro, byobu };
