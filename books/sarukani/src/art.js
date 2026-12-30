// さるかにがっせんの 絵の部品（かに・かきのき・はち・くり・うす・うしのふん・いろりの いえ）
'use strict';
const B = require('../../../tools/paint/base'), L = require('../../../tools/paint/land'), F = require('../../../tools/paint/folk');
const { n, mix, dark, light, smooth, ell, box, taper, blob, P, LN, op, bl, at, solid, clip, soft, fold, ground, e, pv, rng, strands, S, T } = B;
const INK = F.INK;

// ---------------------------------------------------------------- かお（ちいさな なかまたち ようの まるい目）
function kao(ex, o = {}) { // ex: smile happy open sad cry grumpy surprised
  const x = o.x || 26, y = o.y || 0, r = o.r || 9, mw = o.mw || 13, my = o.my || 22; let s = '';
  s += [-1, 1].map(k => soft(ell(k * (x + r * 1.5), y + r * 1.7, r * 1.3, r * 0.9), o.cheek || '#f08a78', 0.65, 3)).join('');
  s += pv('p-eyes', 0, y, [-1, 1].map(k => ex === 'happy' ? P(taper([[k * x - r * 1.2, y + r * 0.5], [k * x, y - r * 0.8], [k * x + r * 1.2, y + r * 0.5]], r * 0.6, { a: 0.4, b: 0.4 }), INK) : ex === 'cry' || ex === 'calm' ? F.closed(k * x, y, r * 1.2, r * 0.6) : P(ell(k * x, y, r, r * 1.2), INK) + P(ell(k * x - r * 0.3, y - r * 0.4, r * 0.38), '#fff') + P(ell(k * x + r * 0.34, y + r * 0.4, r * 0.18), '#fff', op(0.8))).join(''));
  if (['sad', 'cry', 'grumpy'].includes(ex)) s += [-1, 1].map(k => P(taper(ex === 'grumpy' ? [[k * (x - r), y - r * 1.4], [k * (x + r * 1.2), y - r * 2.1]] : [[k * (x - r), y - r * 2.1], [k * (x + r * 1.2), y - r * 1.4]], r * 0.5), INK, op(0.85))).join('');
  if (ex === 'cry') s += [-1, 1].map(k => P(`M${k * x} ${y + r}C${k * x + r} ${y + r * 2.6} ${k * x + r * 0.7} ${y + r * 3.6} ${k * x} ${y + r * 3.6}C${k * x - r * 0.7} ${y + r * 3.6} ${k * x - r} ${y + r * 2.6} ${k * x} ${y + r}Z`, '#a8d8ef') + P(ell(k * x - 1, y + r * 2.9, r * 0.25), '#fff')).join('');
  if (ex === 'happy' || ex === 'open' || ex === 'surprised') { const d = ex === 'surprised' ? ell(0, my + 4, mw * 0.5, mw * 0.66) : `M${-mw} ${my - 2}Q0 ${my + mw * 0.3} ${mw} ${my - 2}C${mw * 0.8} ${my + mw * 1.1} ${-mw * 0.8} ${my + mw * 1.1} ${-mw} ${my - 2}Z`; s += clip(d, P(d, '#8e3431') + soft(ell(0, my + mw, mw * 0.6, mw * 0.4), '#ef8b80', 1, 1)); }
  else s += P(taper(['sad', 'cry', 'grumpy'].includes(ex) ? [[-mw * 0.7, my + 6], [0, my], [mw * 0.7, my + 6]] : [[-mw, my], [0, my + mw * 0.46], [mw, my]], mw * 0.28, { a: 0.3, b: 0.3 }), '#8a3430');
  return s;
}
// てあし（ほそい うで）
const teashi = (x0, y0, x1, y1, w, c) => solid(taper([[x0, y0], [(x0 + x1) / 2 + (x1 > x0 ? 5 : -5), (y0 + y1) / 2 + 6], [x1, y1]], w, { a: 0.9, b: 0.7 }), c, { s: w * 0.3 }) + solid(ell(x1, y1, w * 0.62), light(c, 0.12), { s: w * 0.28 });

// ---------------------------------------------------------------- かに。pose: stand / cheer / hold / water / cry
const KA = { stand: [18, -18], cheer: [-14, 14], up: [18, 16], hold: [74, -74], cry: [40, -40], wave: [18, 24] };
function kani(x, y, s, o = {}) {
  const C = '#e2604a', LO = '#9a2c34', HI = '#ffc0a0', A = o.arms || KA[o.pose || 'stand'], R = rng(6); let g = ground(210, 26);
  const dots = (cx, cy, rx, ry, k) => Array.from({ length: k }, () => { const a = R() * 6.28, q = Math.sqrt(R()); return P(ell(cx + Math.cos(a) * rx * q, cy + Math.sin(a) * ry * q, R.in(2, 5), R.in(2, 4)), R.pick(['#ffd0b4', '#b83c3c', '#f48a6c']), op(R.in(0.3, 0.6))); }).join('');
  for (const k of [-1, 1]) for (let i = 0; i < 3; i++) { const y0 = -74 + i * 20, X = k * (168 + 34 - i * 24), kx = k * (156 + 12 - i * 14); g += `<g class="p-leg ${(i + (k < 0 ? 0 : 1)) % 2 ? 'p-legA' : 'p-legB'}" style="transform-origin:${k * 100}px ${y0}px">` + solid(taper([[k * 96, y0], [kx, y0 - 40 + i * 14], [X, -46 + i * 6]], 27, { a: 0.8, b: 0.7 }), C, { s: 8, lo: LO, hi: HI }) + solid(taper([[X, -52 + i * 6], [X + k * 8, -24], [X + k * (2 - i * 4), 4]], 19, { a: 0.9, b: 0.1 }), dark(C, 0.12), { s: 6, lo: LO, hi: HI }) + '</g>'; }
  // うしろの つけね → はさみ
  const claw = k => { const a = A[k < 0 ? 0 : 1], up = Math.abs(a) < 60; return `<g transform="translate(${k * 116} -120) rotate(${-a * (k < 0 ? 1 : 1)})"><g class="p-arm ${k < 0 ? 'p-armL' : 'p-armR'}">` + solid(taper([[0, 8], [k * 34, -22], [k * 34, -74]], 34, { a: 0.8, b: 0.8 }), C, { s: 9, lo: LO, hi: HI }) + `<g transform="translate(${k * 34} -84) scale(${k} 1)">` + solid('M-30 8C-56 -30 -48 -86 -8 -104C-18 -78 -10 -58 6 -46C12 -70 26 -92 46 -100C66 -66 58 -14 30 10Q0 22 -30 8Z', C, { s: 16, lo: LO, hi: HI, in: dots(0, -36, 40, 46, 12) }) + P(taper([[-8, -100], [-14, -76], [6, -46], [24, -70], [44, -98]], 5), LO, op(0.45)) + `</g>${k > 0 && o.held ? `<g transform="translate(40 -190)">${o.held}</g>` : ''}</g></g>`; };
  g += claw(-1) + claw(1);
  // め（くきの うえ）は あたま として うごく
  const ex = o.expr || 'smile', eye = k => { const X = k * 46; let q = solid(taper([[X * 0.9, -150], [X, -190], [X, -214]], 17, { a: 0.9, b: 0.8 }), C, { s: 6, lo: LO, hi: HI }) + solid(ell(X, -232, 28, 30), '#fffaf0', { s: 9, lo: '#b4a8b4' }); return q; };
  const pupil = k => { const X = k * 46; return ex === 'happy' ? P(taper([[X - 17, -226], [X, -242], [X + 17, -226]], 7, { a: 0.4, b: 0.4 }), INK) : ex === 'cry' || ex === 'calm' ? F.closed(X, -230, 17, 7) : P(ell(X + (o.look || 0), -230, ex === 'surprised' ? 11 : 13, ex === 'surprised' ? 13 : 16), INK) + P(ell(X - 4 + (o.look || 0), -237, 5), '#fff') + P(ell(X + 5 + (o.look || 0), -223, 2.4), '#fff'); };
  const d = 'M-150 -92C-158 -150 -84 -178 0 -178C84 -178 158 -150 150 -92C146 -44 82 -22 0 -22C-82 -22 -146 -44 -150 -92Z';
  g += pv('p-head', 0, -110, eye(-1) + eye(1) + pv('p-eyes', 0, -232, pupil(-1) + pupil(1)) + (ex === 'cry' ? [-1, 1].map(k => P(`M${k * 58} -212C${k * 58 + 12} -192 ${k * 58 + 8} -178 ${k * 58} -178C${k * 58 - 8} -178 ${k * 58 - 12} -192 ${k * 58} -212Z`, '#a8d8ef') + P(ell(k * 58 - 2, -188, 3), '#fff')).join('') : ''));
  const mw = 24, my = -82;
  g += solid(d, C, { s: 28, lo: LO, hi: HI, in: dots(0, -130, 130, 36, 34) + soft(ell(0, -40, 110, 26), '#ffdcc0', 0.75, 10) + [-1, 1].map(k => soft(ell(k * 84, -86, 26, 17), '#ff9a86', 0.9, 5)).join('') + soft(ell(-60, -156, 50, 12), '#ffe8d4', 0.65, 5) });
  g += ['happy', 'open', 'surprised'].includes(ex) ? (() => { const m = ex === 'surprised' ? ell(0, my + 8, 13, 16) : `M${-mw} ${my - 2}Q0 ${my + 9} ${mw} ${my - 2}C${mw * 0.8} ${my + 28} ${-mw * 0.8} ${my + 28} ${-mw} ${my - 2}Z`; return clip(m, P(m, '#8e3431') + soft(ell(0, my + 24, 15, 10), '#ef8b80', 1, 1)); })() : P(taper(ex === 'cry' || ex === 'sad' ? [[-17, my + 12], [0, my + 2], [17, my + 12]] : [[-22, my], [0, my + 11], [22, my]], 7, { a: 0.3, b: 0.3 }), '#7a2428');
  if (o.bandage) g += `<g transform="translate(66 -148) rotate(24)">${solid('M-36 -13L36 -13C44 -8 44 8 36 13L-36 13C-44 8 -44 -8 -36 -13Z', '#f6e2c4', { s: 5, in: P(box(-13, -14, 26, 28), '#fff8ea') + [-28, -20, 20, 28].map(v => P(ell(v, -4, 1.8), '#b89a78') + P(ell(v, 5, 1.8), '#b89a78')).join('') })}</g>`;
  if (o.front) g += o.front;
  return e('kani c-live', x, y, s, o, g);
}
// さる：ももたろうの さるに はっぴを きせる
const saru = (x, y, s, o = {}) => B.saru(x, y, s, o);

// ---------------------------------------------------------------- かき
function kakimi(x, y, r, o = {}) { const c = o.green ? '#8fae4c' : '#ec8436'; return `<g transform="translate(${n(x)} ${n(y)}) rotate(${o.a || 0})">` + solid(`M0 ${-r * 0.78}C${r * 0.7} ${-r} ${r * 1.12} ${-r * 0.4} ${r * 1.04} ${r * 0.1}C${r} ${r * 0.7} ${r * 0.5} ${r * 0.9} 0 ${r * 0.88}C${-r * 0.5} ${r * 0.9} ${-r} ${r * 0.7} ${-r * 1.04} ${r * 0.1}C${-r * 1.12} ${-r * 0.4} ${-r * 0.7} ${-r} 0 ${-r * 0.78}Z`, c, { s: r * 0.42, lo: o.green ? '#4f6a2c' : '#a8402c', hi: o.green ? '#e4eca8' : '#ffd890', in: soft(ell(-r * 0.4, -r * 0.3, r * 0.26, r * 0.18), '#fffbe8', 0.75, 2) }) + [-2.5, -0.9, 0.6, 2.2].map(a => P(taper([[0, -r * 0.7], [Math.cos(a) * r * 0.36, -r * 0.68 + Math.sin(a) * r * 0.16], [Math.cos(a) * r * 0.66, -r * 0.62 + Math.sin(a) * r * 0.26]], r * 0.34, { a: 0.6, b: 0.1 }), '#6f8a3c')).join('') + P(taper([[0, -r * 0.7], [r * 0.04, -r * 0.96]], r * 0.16, { a: 0.8, b: 0.8 }), '#7a5a3a') + '</g>'; }
// かきの き（大きい）。mi: 実の色 'red' | 'green' | 'mix'
const MI = [[-250, -470], [-170, -560], [-60, -610], [60, -590], [170, -550], [250, -460], [-210, -380], [-110, -470], [0, -510], [110, -460], [210, -370], [-60, -390], [60, -380], [-300, -400], [300, -390], [-130, -330], [140, -320]];
function kakinoki(x, y, s, o = {}) {
  const c = '#7a5a44', R = rng(o.seed || 5), pal = o.pal || T.LEAF.kaki; let g = soft(ell(8, 4, 180, 26), '#33452f', 0.5, 12);
  g += [[[-10, -230], [-110, -330], [-240, -390]], [[10, -240], [120, -330], [250, -370]], [[-4, -300], [-60, -420], [-100, -520]], [[8, -300], [70, -430], [120, -520]]].map(b => solid(taper(b, 56, { a: 0.95, b: 0.35 }), c, { s: 12 })).join('');
  g += solid('M-92 6C-56 -40 -46 -120 -46 -230C-46 -290 -40 -330 -24 -370L30 -370C44 -330 46 -290 48 -230C48 -120 60 -40 100 6Q0 30 -92 6Z', c, { s: 24, in: strands(Array.from({ length: 34 }, () => { const a = R.pm(50), b = -R() * 330, l = R.in(30, 80); return [[a, b], [a + R.pm(5), b + l / 2], [a * 1.1, b + l]]; }), 6, dark(c, 0.5), 0.5) + strands(Array.from({ length: 16 }, () => { const a = R.in(-46, 8), b = -R() * 330, l = R.in(30, 70); return [[a, b], [a + R.pm(5), b + l / 2], [a * 1.1, b + l]]; }), 5, light(c, 0.4), 0.4) });
  g += T.foliage([[-210, -420, 104], [-110, -530, 110], [20, -580, 112], [150, -530, 108], [230, -420, 104], [-90, -400, 96], [70, -420, 100], [-290, -390, 60], [300, -390, 60]], pal, o.seed || 5, { size: 14, den: 0.9 });
  if (o.branch) g += solid(taper([[30, -330], [170, -318], [330, -330]], 44, { a: 0.9, b: 0.45 }), c, { s: 11 });
  const skip = o.skip || []; MI.forEach((p, i) => { if (skip.includes(i)) return; const gr = o.mi === 'green' || (o.mi === 'mix' && i % 3 !== 0); g += kakimi(p[0], p[1], 27 + (i % 3) * 3, { green: gr, a: (i * 37) % 24 - 12 }); });
  return at(x, y, s, g);
}
const tane = (x, y, s) => at(x, y, s, solid('M0 -34C22 -26 30 6 14 28C4 38 -12 36 -20 26C-32 4 -20 -28 0 -34Z', '#7a4a30', { s: 9, hi: '#d8a474', in: P(taper([[0, -28], [-6, 0], [-2, 28]], 4), '#4a2c1e', op(0.6)) }));
function me(x, y, s) { return e('me', x, y, s, { tap: true }, solid(taper([[0, 4], [-5, -40], [0, -92]], 15, { a: 0.9, b: 0.7 }), '#6fa14e', { s: 5 }) + [-1, 1].map(k => solid(`M0 -84C${k * 24} -134 ${k * 86} -132 ${k * 112} -96C${k * 84} -66 ${k * 34} -66 0 -84Z`, k < 0 ? '#79b45c' : '#8cc068', { s: 11, hi: '#e4f4b0', in: LN(`M${k * 6} -88Q${k * 54} -104 ${k * 100} -96`, '#c4e09c', 4, op(0.8)) })).join('') + solid(ell(0, -94, 12, 15), '#a8d07a', { s: 5 })); }
const uneC = (x, y, s) => { const R = rng(5), c = '#8a6040'; return at(x, y, s, soft(ell(0, 8, 150, 22), '#33452f', 0.4, 8) + solid('M-140 8C-110 -30 -50 -44 0 -44C50 -44 110 -30 140 8Q0 34 -140 8Z', c, { s: 13, in: Array.from({ length: 34 }, () => P(ell(R.pm(120), R.in(-36, 12), R.in(4, 10), R.in(3, 7)), R.pick([dark(c, 0.3), light(c, 0.35)]), op(0.5))).join('') })); };
const hishaku = () => `<g transform="rotate(124)">` + solid('M-6 40L-6 -190L7 -190L7 40Z', '#c9a05e', { s: 4 }) + solid('M-38 -250L38 -250L32 -184L-32 -184Z', '#b98656', { s: 9, in: P(box(-40, -238, 80, 9), '#7a5438') }) + solid(ell(0, -250, 38, 10), '#7fb6cf', { s: 5 }) + '</g>';

// ---------------------------------------------------------------- なかまたち
function hachi(x, y, s, o = {}) {
  const Y = '#f2c440'; let g = `<g transform="translate(-14 -34) rotate(-24)">${pv('p-wing p-wingB', 0, 0, solid('M0 0C-44 -20 -66 -76 -34 -96C-2 -100 16 -44 0 0Z', '#eef4fa', { s: 9, lo: '#a8b8d8', in: strands([[[0, 0], [-20, -44], [-34, -84]], [[0, 0], [-6, -40], [-12, -80]]], 3, '#b4c0d8', 0.8) }))}</g>` + `<g transform="translate(14 -34) rotate(24)">${pv('p-wing', 0, 0, solid('M0 0C44 -20 66 -76 34 -96C2 -100 -16 -44 0 0Z', '#eef4fa', { s: 9, lo: '#a8b8d8', in: strands([[[0, 0], [20, -44], [34, -84]], [[0, 0], [6, -40], [12, -80]]], 3, '#b4c0d8', 0.8) }))}</g>`;
  g += solid('M-8 74L0 104L8 74Z', '#4a3a34', { s: 3 }) + solid('M-44 14C-48 60 -22 84 0 84C22 84 48 60 44 14C40 -14 -40 -14 -44 14Z', Y, { s: 14, lo: '#a8702c', hi: '#fff4b0', in: [18, 44, 68].map(v => P(taper([[-50, v - 4], [0, v + 8], [50, v - 4]], 15, { a: 1, b: 1 }), '#4a3630', op(0.92))).join('') });
  for (const k of [-1, 1]) g += teashi(k * 34, 14, k * 56, 32, 11, '#4a3a34') + P(taper([[k * 16, -72], [k * 24, -98], [k * 38, -110]], 6), '#4a3a34') + solid(ell(k * 39, -112, 7), '#4a3a34', { s: 3 });
  g += pv('p-head', 0, 0, solid(ell(0, -36, 50, 46), Y, { s: 14, lo: '#a8702c', hi: '#fff4b0' }) + `<g transform="translate(0 -36)">${kao(o.expr || 'smile', { x: 19, r: 7.5, my: 16, mw: 11 })}</g>`);
  return e('hachi c-fly', x, y, s, o, g);
}
function kuri(x, y, s, o = {}) {
  const c = '#8f5030'; let g = ground(66, 12); for (const k of [-1, 1]) g += solid(ell(k * 24, -8, 17, 9), '#d8a878', { s: 5 }) + teashi(k * 56, -52, k * 84, o.up ? -92 : -36, 13, '#a8643c');
  g += solid('M0 -148C12 -122 34 -112 56 -92C78 -66 74 -22 44 -10Q0 4 -44 -10C-74 -22 -78 -66 -56 -92C-34 -112 -12 -122 0 -148Z', c, { s: 18, lo: '#4a2420', hi: '#f0b080', in: strands(Array.from({ length: 13 }, (_, i) => { const u = i / 12 * 2 - 1; return [[u * 8, -134], [u * 56, -80], [u * 48, -16]]; }), 4, '#5f2c20', 0.4) + solid('M-80 -34Q0 -10 80 -34L70 6L-70 6Z', '#dcb488', { s: 8, e: 0.2 }) + soft(ell(-26, -96, 14, 22), '#ffe4c4', 0.6, 5) });
  return e('kuri c-live', x, y, s, o, g + pv('p-head', 0, -20, `<g transform="translate(0 -66)">${kao(o.expr || 'smile', { x: 23, r: 8, my: 15, mw: 11 })}</g>`));
}
function usuC(x, y, s, o = {}) {
  const w = '#c08c58', R = rng(4), A = o.arms === 'up' ? -230 : -96; let g = ground(140, 20);
  for (const k of [-1, 1]) g += solid(ell(k * 46, -8, 30, 14), '#a8743f', { s: 7 });
  for (const k of [-1, 1]) g += pv('p-arm ' + (k < 0 ? 'p-armL' : 'p-armR'), k * 104, -140, teashi(k * 104, -140, k * 158, A, 24, '#a8743f'));
  g += solid('M-126 -230C-122 -170 -98 -150 -100 -120C-102 -84 -116 -50 -112 -14Q0 10 112 -14C116 -50 102 -84 100 -120C98 -150 122 -170 126 -230Z', w, { s: 26, lo: '#6a4430', hi: '#fbdcA8'.toLowerCase(), in: strands(Array.from({ length: 40 }, () => { const a = R.pm(104), b = R.in(-220, -30); return [[a, b], [a * 0.95, b + 26], [a, b + 52]]; }), 4, dark(w, 0.4), 0.4) + strands(Array.from({ length: 20 }, () => { const a = R.pm(96), b = R.in(-220, -40); return [[a, b], [a * 0.95, b + 20], [a, b + 40]]; }), 3, light(w, 0.5), 0.5) });
  g += solid(ell(0, -230, 127, 31), '#e0b880', { s: 9, in: LN(ell(0, -230, 104, 24), '#b88c58', 3, op(0.6)) }) + solid(ell(0, -228, 82, 18), '#6f4a30', { s: 9 });
  return e('usu c-live', x, y, s, o, g + pv('p-head', 0, -60, `<g transform="translate(0 -124)">${kao(o.expr || 'smile', { x: 36, r: 11.5, my: 24, mw: 17 })}</g>`));
}
function fun(x, y, s, o = {}) {
  const c = '#8f6a48'; let g = ground(84, 13);
  g += [[0, -16, 78, 24], [2, -46, 60, 24], [-2, -74, 42, 21]].map(q => solid(`M${q[0] - q[2]} ${q[1]}C${q[0] - q[2] * 1.06} ${q[1] - q[3] * 1.3} ${q[0] + q[2] * 1.06} ${q[1] - q[3] * 1.3} ${q[0] + q[2]} ${q[1]}C${q[0] + q[2]} ${q[1] + q[3]} ${q[0] - q[2]} ${q[1] + q[3]} ${q[0] - q[2]} ${q[1]}Z`, c, { s: 14, lo: '#4f3628', hi: '#e8c49a' })).join('') + solid('M-26 -88C-22 -108 -2 -112 4 -128C20 -122 30 -102 20 -88Q-2 -76 -26 -88Z', c, { s: 9, lo: '#4f3628', hi: '#e8c49a' });
  for (const k of [-1, 1]) g += teashi(k * 62, -40, k * 92, o.up ? -76 : -24, 12, '#a07850');
  return e('fun c-live', x, y, s, o, g + pv('p-head', 0, -10, `<g transform="translate(0 -46)">${kao(o.expr || 'smile', { x: 24, r: 8, my: 15, mw: 12 })}</g>`));
}
// ---------------------------------------------------------------- かわ・いえ
const kawa = (seed, kind) => { const bank = 'M1700 820C1500 836 1380 880 1290 940C1180 1020 1120 1110 1080 1220L1700 1220Z', C = kind === 'eve' ? { c: ['#6a6a9c', '#9088b0', '#c4a4b8', '#f3c8b0', '#fff0d4'], far: '#f0c4ac' } : {}; let g = soft(bank, '#2f4a3c', 0.5, 12) + S.water(bank, 810, 1220, { seed, k: 700, ...C }); [[1400, 878, 34, 24, 2], [1330, 922, 44, 32, 3], [1256, 974, 54, 40, 4], [1190, 1044, 62, 46, 5], [1130, 1130, 74, 56, 6], [1290, 950, 24, 18, 7], [1480, 850, 30, 20, 8]].forEach(q => { g += S.rock(...q); }); return g; };
const hoshi = (x, y, r, a = 0) => { const p = []; for (let i = 0; i < 10; i++) { const k = i % 2 ? 0.46 : 1, t = i * 0.628 - 1.571 + a; p.push([x + Math.cos(t) * r * k, y + Math.sin(t) * r * k]); } return solid('M' + p.map(q => n(q[0]) + ' ' + n(q[1])).join('L') + 'Z', '#f6d048', { s: r * 0.3, hi: '#fffbd0' }); };
module.exports = { kani, saru, kakimi, kakinoki, tane, me, uneC, hishaku, hachi, kuri, usuC, fun, kawa, hoshi, kao };
