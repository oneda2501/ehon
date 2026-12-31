// むかしばなしの ひとびと。ひとつの骨組みに、体つき・きもの・かみ・しぐさを えらんで 着せかえる。
//   person('taro', x, y, 大きさ, { build:'man', robe:'#3f6aa0', hair:'topknot', pose:'wave', expr:'happy' })
// 基準点は足もとの中央。うで・あたまの回転の中心は anim.js と約束した位置にある。
'use strict';
const B = require('./base');
const { n, mix, dark, light, ell, box, taper, blob, P, LN, op, bl, G, at, solid, clip, soft, fold, ground, e, pv, rng, face, nose, kArm, hand, strands } = B;
const SKIN = '#f9d3b3', OLD = '#f2c6a4', INK = '#3a251c', GRAY = '#ece6da';

// ---------------------------------------------------------------- 体つき
const BUILD = {
  old: { sh: 238, sx: 80, sw: 92, ww: 94, hw: 102, hy: -332, L: 134, W: 34, hr: 22, hs: 1, foot: 38 },
  man: { sh: 262, sx: 72, sw: 83, ww: 78, hw: 90, hy: -356, L: 140, W: 32, hr: 21, hs: 0.98, foot: 36 },
  lady: { sh: 250, sx: 64, sw: 75, ww: 70, hw: 116, hy: -342, L: 128, W: 36, hr: 17, hs: 0.97, foot: 30 },
  child: { sh: 170, sx: 54, sw: 65, ww: 68, hw: 80, hy: -258, L: 84, W: 26, hr: 18, hs: 1, foot: 30 },
};
// [左うで, 右うで]。どちらも 0=真下。左は + で外へ、右は - で外へ ひらく
const POSE = {
  stand: [12, -12], wave: [12, -148], waveL: [148, -12], cheer: [146, -146], open: [74, -74], offer: [12, -80], offerL: [80, -12], both: [-58, 58], hold: [-30, 30], pray: [-44, 44],
  point: [14, -96], up: [160, -30], ride: [38, -38], reach: [12, -118], hips: [40, -40], cry: [-122, 122], walk: [28, -24], droop: [6, -6],
};

// ---------------------------------------------------------------- きものの がら
const PAT = {
  kasuri: c => (x, y) => P(box(x - 6, y - 1.7, 12, 3.4) + box(x - 1.7, y - 6, 3.4, 12), c, op(0.6)),
  plum: c => (x, y) => [0, 1, 2, 3, 4].map(i => P(ell(x + Math.cos(i * 1.257 - 1.57) * 6, y + Math.sin(i * 1.257 - 1.57) * 6, 4.4), c)).join('') + P(ell(x, y, 2.6), '#e3b04c'),
  sakura: c => (x, y) => [0, 1, 2, 3, 4].map(i => { const a = i * 1.257 - 1.57; return P(ell(x + Math.cos(a) * 9, y + Math.sin(a) * 9, 6.6, 6), c); }).join('') + P(ell(x, y, 3.4), '#e07a92'),
  dots: c => (x, y) => P(ell(x, y, 4), c, op(0.85)),
  leaf: c => (x, y) => P(taper([[x - 8, y + 5], [x, y - 2], [x + 9, y - 6]], 7), c, op(0.8)),
  wave: c => (x, y) => LN(`M${x - 11} ${y + 3}q5.5 -9 11 0q5.5 -9 11 0`, c, 2.6, op(0.7)),
  stripe: c => (x, y) => P(taper([[x, y - 26], [x + 1, y], [x, y + 26]], 4), c, op(0.6)),
  yuki: c => (x, y) => LN([0, 1, 2].map(i => { const a = i * 1.047 + 0.52, u = Math.cos(a), v = Math.sin(a); return `M${n(x - u * 10)} ${n(y - v * 10)}L${n(x + u * 10)} ${n(y + v * 10)}`; }).join(''), c, 2.6, op(0.9)) + P(ell(x, y, 3), c),
  none: () => () => '',
};
function pattern(kind, c, x0, x1, y0, y1, seed, gap = 42) {
  const f = PAT[kind || 'none'](c || '#fff'), R = rng(seed || 5); let s = '', row = 0;
  for (let y = y0; y < y1; y += gap * 0.8, row++) for (let x = x0 + (row % 2) * gap / 2; x < x1; x += gap) s += f(n(x + R.pm(5)), n(y + R.pm(5)));
  return s;
}

// ---------------------------------------------------------------- かお
// とじた目（いのる・ねむる・かなしい）と、やさしい目もと
function closed(x, y, r, w, lash) {
  return P(taper([[x - r, y - r * 0.18], [x - r * 0.4, y + r * 0.42], [x + r * 0.4, y + r * 0.42], [x + r, y - r * 0.18]], w, { a: 0.35, b: 0.35 }), INK) +
    (lash ? [-0.7, 0, 0.7].map(k => P(taper([[x + r * k, y + r * 0.34], [x + r * k * 1.25, y + r * 0.8]], w * 0.6), INK, op(0.8))).join('') : '');
}
function visage(o, f) {
  const ex = o.expr || 'smile';
  if (ex === 'calm' || ex === 'sad' || ex === 'weep') {
    let s = '';
    for (const k of [-1, 1]) s += soft(ell(k * f.cx, f.cy, f.cr, f.cr * 0.72), f.cheek || '#ee7f74', f.co || 0.55, 5);
    s += pv('p-eyes', 0, f.ey, [-1, 1].map(k => closed(k * f.ex, f.ey, f.rx * 1.2, f.rx * 0.6, f.lash)).join(''));
    if (f.by !== undefined) for (const k of [-1, 1]) s += P(taper(ex === 'calm' ? [[k * (f.ex - f.bw), f.by], [k * f.ex, f.by - 6], [k * (f.ex + f.bw), f.by + 1]] : [[k * (f.ex - f.bw), f.by - 9], [k * f.ex, f.by - 4], [k * (f.ex + f.bw), f.by + 6]], f.bh || 6, { a: 0.4, b: 0.15 }), f.bc || INK, op(0.92));
    if (!f.noMouth) s += ex === 'calm' ? P(taper([[-f.mw * 0.8, f.my], [0, f.my + f.mw * 0.36], [f.mw * 0.8, f.my]], f.mw * 0.3, { a: 0.3, b: 0.3 }), f.lip || '#a4443c') : P(taper([[-f.mw * 0.6, f.my + 6], [0, f.my], [f.mw * 0.6, f.my + 6]], f.mw * 0.28, { a: 0.35, b: 0.35 }), f.lip || '#a4443c');
    if (ex === 'weep') for (const k of [-1, 1]) { const x = k * (f.ex + 4), y = f.ey + 10; s += P(`M${x} ${y}C${x + 9} ${y + 14} ${x + 6} ${y + 24} ${x} ${y + 24}C${x - 6} ${y + 24} ${x - 9} ${y + 14} ${x} ${y}Z`, '#a8d8ef') + P(ell(x - 2, y + 17, 2.4), '#fff'); }
    return s;
  }
  let s = face({ ...f, expr: ex, look: o.look || 0 });
  if (f.lash && !['happy', 'gentle', 'joytears'].includes(ex)) for (const k of [-1, 1]) s += P(taper([[k * (f.ex + f.rx * 0.7), f.ey - f.ry * 0.8], [k * (f.ex + f.rx * 1.5), f.ey - f.ry * 1.0], [k * (f.ex + f.rx * 1.9), f.ey - f.ry * 1.35]], 4.4, { a: 0.8, b: 0 }), INK);
  return s;
}

// ---------------------------------------------------------------- かみ。座標は あたまの中心が (0,0)、あごが (0,80)
const FACE = 'M-80 -6C-84 50 -48 80 0 80C48 80 84 50 80 -6C76 -98 -76 -98 -80 -6Z';
const ears = (c, y = 4) => [-1, 1].map(k => solid(ell(k * 80, y, 15, 18), c, { s: 7, in: soft(ell(k * 81, y + 2, 7, 10), '#c98366', 0.6, 2) })).join('');
const skull = (c, brow) => solid(FACE, c, { s: 18, in: brow === false ? soft(ell(-24, -58, 26, 12), '#fff3dc', 0.75, 5) : soft(ell(0, -54, 88, 26), '#b97a5e', 0.42, 8) });
const HB = '#33241f', HL = '#8a6857';
const HAIR = {
  // まげの わかもの
  topknot: { back: () => solid('M-14 -88C-38 -112 -36 -140 -16 -146C-6 -158 10 -157 15 -147C38 -141 38 -112 14 -88Z', HB, { s: 11, hi: '#7d5c4c', in: strands([[[-9, -92], [-20, -118], [-12, -142]], [[1, -92], [-2, -122], [2, -150]], [[9, -92], [19, -118], [14, -140]]], 4, HL, 0.6) }) + solid('M-22 -96Q0 -84 22 -96L20 -84Q0 -72 -20 -84Z', '#f3ead8', { s: 4 }) + solid('M-90 -12C-98 -88 -48 -102 0 -102C48 -102 98 -88 90 -12C86 24 70 44 58 50L-58 50C-70 44 -86 24 -90 -12Z', HB, { s: 12 }),
    front: () => { const f = 'M-91 2C-102 -80 -52 -103 0 -103C52 -103 102 -80 91 2C86 -14 80 -26 70 -34C70 -24 62 -12 50 -6C52 -20 47 -32 38 -38C35 -24 26 -16 14 -14C16 -26 10 -36 1 -42C-3 -28 -12 -18 -25 -16C-23 -28 -28 -36 -37 -40C-40 -26 -50 -16 -62 -12C-62 -22 -66 -30 -72 -34C-80 -26 -87 -14 -91 2Z'; return soft(f, '#7c4a38', 0.35, 3) + solid(f, HB, { s: 13, hi: '#8a6654', in: strands([[[-60, -94], [-78, -60], [-84, -12]], [[-30, -100], [-50, -66], [-58, -20]], [[-8, -100], [-20, -68], [-26, -22]], [[14, -100], [16, -64], [14, -20]], [[36, -96], [46, -64], [48, -12]], [[62, -88], [78, -56], [84, -10]]], 6, HL, 0.5) + soft(ell(-34, -82, 30, 8), '#b18f7c', 0.5, 5) }); } },
  // おじいさん：よこの しらが
  tufts: { front: o => { const c = o.hairc || GRAY; let h = ''; for (const k of [-1, 1]) h += solid(`M${k * 66} -46C${k * 92} -50 ${k * 108} -26 ${k * 100} -4C${k * 108} 14 ${k * 96} 34 ${k * 78} 34C${k * 72} 14 ${k * 68} -8 ${k * 66} -46Z`, c, { s: 10, in: strands([[[k * 72, -40], [k * 90, -20], [k * 84, 6]], [[k * 80, -10], [k * 96, 4], [k * 86, 26]]], 5, dark(c, 0.35), 0.5) }); return h + strands([[[-30, -44], [0, -49], [30, -44]], [[-24, -34], [0, -38], [24, -34]]], 3, '#c98f6e', 0.5) + (o.nub ? solid('M-14 -76C-22 -98 -8 -112 10 -111C28 -113 34 -98 24 -90C16 -86 14 -82 14 -76Z', c, { s: 8 }) : ''); } },
  // ふわふわの しらが
  fluffy: { back: o => { const c = o.hairc || '#f1ece2'; return [[-82, -34, 30], [-92, 4, 26], [-80, 32, 20], [82, -34, 30], [92, 4, 26], [80, 32, 20], [-60, -66, 28], [60, -66, 28]].map(q => solid(ell(q[0], q[1], q[2]), c, { s: 11, lo: '#9a94a0' })).join(''); },
    front: o => { const c = o.hairc || '#f1ece2'; return [[-84, -20, 20], [-88, 10, 17], [84, -20, 20], [88, 10, 17], [-16, -86, 15], [8, -92, 16], [28, -84, 12]].map(q => solid(ell(q[0], q[1], q[2]), c, { s: 8, lo: '#9a94a0', in: P(taper([[q[0] - q[2] * 0.6, q[1]], [q[0], q[1] - q[2] * 0.6], [q[0] + q[2] * 0.6, q[1]]], 4), '#b9b4b4', op(0.5)) })).join('') + strands([[[-30, -44], [0, -49], [30, -44]], [[-24, -34], [0, -38], [24, -34]]], 3, '#c98f6e', 0.5); } },
  // ちょんまげ（むらびと・いじわるじいさん・さむらい）
  chonmage: { back: o => { const c = o.hairc || HB; return solid('M-88 8C-98 -60 -60 -84 -44 -84L44 -84C60 -84 98 -60 88 8C84 30 74 44 62 48L-62 48C-74 44 -84 30 -88 8Z', c, { s: 11 }); },
    front: o => { const c = o.hairc || HB; let h = ''; for (const k of [-1, 1]) h += solid(`M${k * 34} -84C${k * 74} -80 ${k * 100} -46 ${k * 90} 10C${k * 86} -2 ${k * 82} -10 ${k * 76} -14C${k * 72} -40 ${k * 58} -58 ${k * 34} -84Z`, c, { s: 9, in: strands([[[k * 44, -80], [k * 76, -56], [k * 84, -14]], [[k * 52, -78], [k * 84, -46], [k * 88, -6]]], 4, light(c, 0.35), 0.6) }); return h + soft(ell(-14, -66, 24, 9), '#fff3dc', 0.7, 5) + solid('M-13 -80C-16 -104 -12 -120 -4 -128C10 -134 30 -126 34 -114C30 -106 16 -108 12 -100C10 -94 12 -86 13 -80Z', c, { s: 7, in: strands([[[-4, -84], [-6, -108], [6, -124]], [[4, -84], [2, -108], [20, -118]]], 3, light(c, 0.4), 0.6) }) + P(taper([[-14, -92], [0, -88], [14, -92]], 6, { a: 0.7, b: 0.7 }), '#c9b48a'); } },
  // おばあさん：まるい おだんご
  bun: { back: o => { const c = o.hairc || GRAY; return P(taper([[-10, -112], [30, -122], [62, -134]], 6, { a: 0.8, b: 0.6 }), '#a8763e') + solid(ell(62, -135, 10), o.pin || '#c9403d', { s: 7 }) + solid('M-36 -92C-40 -120 -20 -130 2 -130C26 -130 40 -118 36 -92C30 -74 -30 -74 -36 -92Z', c, { s: 12, lo: dark(c, 0.45), in: strands([[[-28, -100], [0, -116], [28, -100]], [[-28, -90], [0, -104], [28, -90]]], 5, dark(c, 0.35), 0.6) }) + solid('M-84 8C-94 -58 -50 -90 0 -90C50 -90 94 -58 84 8C80 34 64 50 56 54L-56 54C-64 50 -80 34 -84 8Z', c, { s: 12, lo: dark(c, 0.45) }); },
    front: o => { const c = o.hairc || GRAY; return solid('M-84 12C-94 -58 -48 -92 0 -92C48 -92 94 -58 84 12C80 -14 68 -30 52 -37C34 -43 14 -46 0 -58C-14 -46 -34 -43 -52 -37C-68 -30 -80 -14 -84 12Z', c, { s: 12, lo: dark(c, 0.45), in: [-1, 1].map(k => strands([[[k * 4, -82], [k * 40, -70], [k * 76, -24]], [[k * 4, -72], [k * 34, -60], [k * 68, -30]], [[k * 14, -86], [k * 56, -70], [k * 84, -14]]], 5, dark(c, 0.38), 0.6)).join('') }); } },
  // ながい くろかみ（おひめさま）
  hime: { far: (o, H) => { const c = o.hairc || '#2c2230', w = 92; return solid(`M${-w} ${-H - 60}C${-w - 16} ${-H * 0.6} ${-w - 22} ${-H * 0.3} ${-w - 10} -34Q0 -12 ${w + 10} -34C${w + 22} ${-H * 0.3} ${w + 16} ${-H * 0.6} ${w} ${-H - 60}Z`, c, { s: 14, hi: '#6f5f7c', in: strands(Array.from({ length: 12 }, (_, i) => { const u = i / 11 * 2 - 1; return [[u * w * 0.9, -H - 40], [u * (w + 12), -H * 0.5], [u * (w + 2), -40]]; }), 6, '#6c5b78', 0.5) }); },
    back: o => solid('M-94 40C-108 -50 -66 -106 0 -106C66 -106 108 -50 94 40C92 62 84 78 62 86Q0 96 -62 86C-84 78 -92 62 -94 40Z', o.hairc || '#2c2230', { s: 14, hi: '#6f5f7c' }),
    front: o => { const c = o.hairc || '#2c2230'; let h = solid('M-88 -10C-94 -78 -50 -106 0 -106C50 -106 94 -78 88 -10C84 -22 78 -30 72 -34Q0 -26 -72 -34C-78 -30 -84 -22 -88 -10Z', c, { s: 13, hi: '#7a6888', in: strands(Array.from({ length: 13 }, (_, i) => { const u = i / 12 * 2 - 1; return [[u * 40, -102], [u * 74, -74], [u * 80, -30]]; }), 5, '#6c5b78', 0.5) + soft('M-70 -74Q0 -96 70 -74L72 -64Q0 -86 -72 -64Z', '#b8a4c4', 0.55, 4) }); for (const k of [-1, 1]) h += solid(`M${k * 66} -44C${k * 98} -40 ${k * 104} 24 ${k * 97} 84C${k * 95} 112 ${k * 86} 136 ${k * 74} 152C${k * 72} 124 ${k * 68} 104 ${k * 69} 80C${k * 74} 44 ${k * 74} 0 ${k * 66} -44Z`, c, { s: 9, hi: '#7a6888', in: strands([[[k * 76, -34], [k * 86, 30], [k * 78, 138]], [[k * 84, -20], [k * 94, 40], [k * 84, 124]]], 4, '#6c5b78', 0.55) }); return h; } },
  // おぼうさん（そった あたま）
  bozu: { front: () => clip('M-80 -6C-84 50 -48 80 0 80C48 80 84 50 80 -6C76 -98 -76 -98 -80 -6Z', soft('M-96 -10C-90 -110 90 -110 96 -10C76 -44 44 -58 0 -58C-44 -58 -76 -44 -96 -10Z', '#8fa6b8', 0.42, 8) + soft(ell(-26, -58, 24, 9), '#fffaf0', 0.7, 5)) },
  // うしろで ひとつに むすぶ（おかあさん・むすめ）
  tied: { far: (o, H) => { const c = o.hairc || HB; return solid(`M-54 ${-H - 60}C-70 ${-H * 0.7} -62 ${-H * 0.5} -44 ${-H * 0.34}Q0 ${-H * 0.22} 44 ${-H * 0.34}C62 ${-H * 0.5} 70 ${-H * 0.7} 54 ${-H - 60}Z`, c, { s: 12 }); },
    back: o => solid('M-90 14C-102 -60 -58 -100 0 -100C58 -100 102 -60 90 14C86 44 72 62 60 68L-60 68C-72 62 -86 44 -90 14Z', o.hairc || HB, { s: 13, hi: '#7d6058' }),
    front: o => { const c = o.hairc || HB; return solid('M-90 22C-102 -62 -54 -101 0 -101C54 -101 102 -62 90 22C88 34 80 42 74 44C76 12 70 -20 44 -40C26 -50 8 -58 0 -68C-8 -58 -26 -50 -44 -40C-70 -20 -76 12 -74 44C-80 42 -88 34 -90 22Z', c, { s: 13, hi: '#8a6c60', in: [-1, 1].map(k => strands([[[k * 3, -92], [k * 44, -72], [k * 80, 10]], [[k * 3, -82], [k * 38, -62], [k * 74, -6]], [[k * 10, -97], [k * 62, -76], [k * 87, 20]]], 5, light(c, 0.3), 0.5)).join('') + soft(ell(-34, -80, 26, 8), '#b89a8a', 0.5, 5) }); } },
  // おかっぱ（こども）
  okappa: { back: o => solid('M-92 24C-104 -56 -58 -102 0 -102C58 -102 104 -56 92 24C92 44 88 54 82 58L-82 58C-88 54 -92 44 -92 24Z', o.hairc || HB, { s: 13, hi: '#7d5c4c' }) + (o.bow ? solid('M-4 -104C-34 -132 -50 -122 -46 -104C-44 -90 -24 -92 -4 -100C16 -92 36 -90 38 -104C42 -122 26 -132 -4 -104Z', o.bow, { s: 8 }) + solid(ell(-4, -104, 9), o.bow, { s: 5 }) : '') + (o.knot ? solid('M-15 -92C-26 -116 -16 -130 0 -132C16 -130 26 -116 15 -92Z', o.hairc || HB, { s: 8 }) + P(taper([[-16, -96], [0, -92], [16, -96]], 8, { a: 0.7, b: 0.7 }), o.knot) : ''),
    front: o => { const c = o.hairc || HB; let h = solid('M-90 -8C-98 -78 -52 -102 0 -102C52 -102 98 -78 90 -8C86 -20 80 -26 74 -30Q58 -24 40 -30Q20 -23 0 -30Q-20 -23 -40 -30Q-58 -24 -74 -30C-80 -26 -86 -20 -90 -8Z', c, { s: 12, hi: '#8a6654', in: strands(Array.from({ length: 11 }, (_, i) => { const u = i / 10 * 2 - 1; return [[u * 34, -98], [u * 72, -72], [u * 80, -26]]; }), 5, HL, 0.5) + soft(ell(-30, -80, 30, 8), '#b18f7c', 0.5, 5) }); for (const k of [-1, 1]) h += solid(`M${k * 70} -40C${k * 98} -34 ${k * 98} 20 ${k * 90} 52Q${k * 80} 60 ${k * 72} 52C${k * 76} 24 ${k * 76} -10 ${k * 70} -40Z`, c, { s: 8, hi: '#8a6654' }); return h; } },
};
const WHO = { old: OLD, man: SKIN, lady: '#fbdcc4', child: SKIN };
function head(o, bd) {
  const c = o.skin || WHO[bd], H = HAIR[o.hair || (bd === 'old' ? 'tufts' : 'topknot')], old = bd === 'old', bald = /tufts|fluffy|chonmage|bozu/.test(o.hair || (old ? 'tufts' : '')), man = bd === 'man';
  let h = (H.back ? H.back(o) : '');
  if (o.view === 'back') { // うしろすがた
    if (bald) return ears(c) + solid(FACE, c, { s: 18, in: soft(ell(-20, -50, 34, 18), '#fff3dc', 0.6, 8) }) + solid('M-92 -20C-90 40 -50 76 0 76C50 76 90 40 92 -20C70 14 40 26 0 26C-40 26 -70 14 -92 -20Z', o.hairc || GRAY, { s: 12, lo: '#8f8a94', in: strands(Array.from({ length: 9 }, (_, i) => { const u = i / 8 * 2 - 1; return [[u * 78, 16 + (1 - Math.abs(u)) * 12], [u * 70, 40], [u * 50, 66]]; }), 5, '#a8a2a4', 0.6) });
    return h + solid('M-86 0C-92 50 -52 80 0 80C52 80 92 50 86 0C90 -60 50 -94 0 -94C-50 -94 -90 -60 -86 0Z', o.hairc || GRAY, { s: 16, lo: '#8f8a94', in: strands(Array.from({ length: 11 }, (_, i) => { const u = i / 10 * 2 - 1; return [[u * 60, 70], [u * 84, 0], [u * 24, -84]]; }), 5, '#a8a2a4', 0.6) });
  }
  h += ears(c) + skull(c, !bald);
  const lady = bd === 'lady', by = old ? (o.hair === 'bun' ? -19 : -29) : -24;
  const f = { ex: old ? 31 : 33, ey: o.beard ? -4 : 5, rx: lady ? 10.5 : old ? 10.5 : 11.5, ry: lady ? 14.5 : old ? 13.5 : 15, my: o.beard ? 40 : 38, mw: lady ? 11 : 15, cx: 53, cy: o.beard ? 18 : 31, cr: 18, by, bw: old ? 15 : 14, bh: old ? 8 : lady ? 5 : 7,
    bc: o.browc || (old ? (o.hair === 'chonmage' ? '#8c8480' : o.hair === 'bun' ? '#a89a90' : '#f4efe4') : '#4a342c'), lip: lady ? '#c8443f' : undefined, lash: lady, noMouth: !!o.beard, cheek: o.cheek };
  h += visage(o, f);
  if (old) for (const k of [-1, 1]) h += strands([[[k * 48, f.ey - 8], [k * 56, f.ey - 4], [k * 62, f.ey + 4]], [[k * 48, f.ey + 2], [k * 55, f.ey + 4], [k * 60, f.ey + 10]]], 2.5, '#c08565', 0.5);
  if (o.beard) {
    const w = o.beardc || '#f3eee3', sh = dark(w, 0.45), q = o.beard === 'short' ? 0.72 : 1;
    if (o.beard === 'mustache') h += '';
    else h += solid(`M-60 20C-72 ${58 * q} -44 ${92 * q} -10 ${104 * q}C-2 ${112 * q} 8 ${110 * q} 12 ${103 * q}C46 ${92 * q} 72 ${58 * q} 60 20C44 38 24 32 0 36C-24 32 -44 38 -60 20Z`, w, { s: 14, lo: '#8f8c98', in: strands([[[-46, 40], [-40, 66 * q], [-18, 92 * q]], [[-24, 50], [-20, 76 * q], [-6, 100 * q]], [[2, 54], [4, 80 * q], [2, 104 * q]], [[26, 50], [22, 76 * q], [10, 98 * q]], [[48, 40], [40, 66 * q], [22, 90 * q]]], 6, sh, 0.5) });
    const ex = o.expr;
    if (['happy', 'open', 'joytears', 'surprised'].includes(ex)) { const m = ell(0, 53, 14, ex === 'surprised' ? 14 : 10); h += clip(m, P(m, '#8e3431') + soft(ell(0, 61, 9, 6), '#ef8b80', 1, 1)); }
    else if (o.beard === 'mustache') h += P(taper(ex === 'grumpy' ? [[-14, 60], [0, 53], [14, 60]] : [[-12, 54], [0, 60], [12, 54]], 4.6, { a: 0.35, b: 0.35 }), '#a4443c');
    for (const k of [-1, 1]) h += solid(`M${k * 2} 30C${k * 20} 22 ${k * 46} 28 ${k * 58} 44C${k * 38} 52 ${k * 16} 48 ${k * 2} 42Z`, light(w, 0.3), { s: 7, lo: '#8f8c98', in: strands([[[k * 8, 36], [k * 28, 36], [k * 48, 43]]], 4, sh, 0.6) });
  }
  if (old && o.hair !== 'bun') h += solid(ell(0, 18, 15, 13), mix(c, '#e8956e', 0.3), { s: 9 }) + soft(ell(-4, 13, 5, 3.4), '#fff3dc', 0.8, 1); else h += nose(lady ? 23 : 22, lady ? 4.4 : 6);
  h += (H.front ? H.front(o) : '');
  if (o.headband) h += solid('M-90 -50C-50 -80 50 -80 90 -50L90 -28C50 -58 -50 -58 -90 -28Z', o.headband, { s: 8, in: fold([[-80, -48], [-40, -64], [0, -68]], 3, dark(o.headband, 0.5), 0.5) + fold([[84, -44], [50, -60], [22, -64]], 3, dark(o.headband, 0.5), 0.5) }) + solid('M82 -46C104 -66 122 -58 116 -44C108 -34 94 -34 84 -38Z', o.headband, { s: 6 }) + solid('M84 -40C108 -36 120 -22 122 -6C104 -10 92 -20 82 -32Z', o.headband, { s: 6 });
  return h + (o.crown || '');
}

// ---------------------------------------------------------------- からだ
function person(name, x, y, s, o = {}) {
  const bd = o.build || 'old', b = BUILD[bd], skin = o.skin || WHO[bd], robe = o.robe || '#5f7f9a', trim = o.trim || light(robe, 0.7), obi = o.obi || '#8a6a44', sit = !!o.sit, back = o.view === 'back';
  const A = o.arms || POSE[o.pose || (sit ? 'hold' : 'stand')], dy = sit ? b.sh - 148 : 0, front = o.front === undefined ? ['hold', 'pray', 'cry', 'both'].includes(o.pose || (sit ? 'hold' : '')) : o.front, short = o.legs === 'short', top = b.sh + 26, D7 = dark(robe, 0.65);
  let g = o.shadow === false ? '' : ground(sit ? b.hw + 58 : b.hw + 8);
  const H = HAIR[o.hair || (bd === 'old' ? 'tufts' : 'topknot')];
  if (H.far && !back) g += `<g transform="translate(0 ${dy})">${sit ? clip(box(-300, -900, 600, 892 - dy), H.far(o, b.sh)) : H.far(o, b.sh)}</g>`;
  if (o.behind) g += `<g transform="translate(0 ${dy})">${o.behind}</g>`;
  // あし
  if (sit) {
    const w = b.hw + 50, lap = `M${-w} -4C${-w - 12} -46 ${-w + 18} -82 ${-w + 58} -92L${w - 58} -92C${w - 18} -82 ${w + 12} -46 ${w} -4Q0 14 ${-w} -4Z`;
    g += solid(lap, o.pants || robe, { s: 20, in: (o.pants ? '' : pattern(o.pat, o.patc, -w + 14, w, -74, -6, 3, o.gap)) + fold([[-w + 66, -80], [-w + 46, -40], [-w + 60, -4]], 9, dark(o.pants || robe, 0.6)) + fold([[w - 66, -80], [w - 46, -40], [w - 60, -4]], 9, dark(o.pants || robe, 0.6)) + fold([[-w + 26, -50], [0, -22], [w - 26, -48]], 9, light(o.pants || robe, 0.4), 0.35) });
  } else if (!o.noFeet) {
    const f = b.foot;
    for (const k of [-1, 1]) {
      if (short) g += solid(`M${k * (f - 19)} -100L${k * (f - 14)} -12L${k * (f + 14)} -12L${k * (f + 21)} -100Z`, skin, { s: 9, in: soft(ell(k * (f + 4), -58, 9, 12), '#d99a78', 0.35, 4) });
      g += solid(ell(k * f, -11, 27, 12), o.tabi || (short || bd === 'old' ? skin : '#f7f0e2'), { s: 7 }) + (o.barefoot ? '' : P(taper([[k * f - 30, -5], [k * f, 0], [k * f + 30, -5]], 8, { a: 0.7, b: 0.7 }), '#c1924c') + P(taper([[k * f - 15, -20], [k * f + 2, -9], [k * f + 17, -20]], 4), o.thong || '#7a4a34'));
    }
  }
  const deco = pattern(o.pat, o.patc, -b.W + 8, b.W, 26, b.L - 18, 7, o.gap ? o.gap * 0.85 : 34);
  const aL = i => sit && Math.abs(A[i]) < 70 ? b.L * 0.8 : b.L;
  const ar = i => `<g transform="translate(0 ${dy})">${kArm(i ? b.sx : -b.sx, -b.sh, A[i], aL(i), b.W * (o.wide || 1), o.sleeve || robe, { cuff: o.cuff || trim, hr: b.hr, skin, deco: o.sleeve ? '' : deco, fist: o.fist, held: i ? o.heldR : o.heldL })}</g>`;
  const arms = ar(0) + ar(1);
  if (!front) g += arms;
  // きもの
  const hem = short ? -78 : o.trail ? -2 : -30, hw = o.trail ? b.hw + 46 : short ? b.hw * 0.94 : b.hw;
  const body = `M-34 ${-top}C-${b.sw - 20} ${-top + 6} -${b.sw - 2} ${-top + 24} -${b.sw} ${-top + 52}C-${b.ww} ${-b.sh * 0.62} -${b.ww} ${-b.sh * 0.5} -${b.ww + 2} ${-b.sh * 0.44}C-${b.ww + 6} ${-b.sh * 0.3} -${hw - 6} ${hem - 40} -${hw} ${hem}Q0 ${hem + 18} ${hw} ${hem}C${hw - 6} ${hem - 40} ${b.ww + 6} ${-b.sh * 0.3} ${b.ww + 2} ${-b.sh * 0.44}C${b.ww} ${-b.sh * 0.5} ${b.ww} ${-b.sh * 0.62} ${b.sw} ${-top + 52}C${b.sw - 2} ${-top + 24} ${b.sw - 20} ${-top + 6} 34 ${-top}Z`;
  const wy = -b.sh * 0.6, folds = fold([[-b.ww * 0.55, wy + 16], [-b.ww * 0.72, wy * 0.5], [-b.ww * 0.6, hem]], 9, D7) + fold([[b.ww * 0.55, wy + 16], [b.ww * 0.76, wy * 0.5], [b.ww * 0.7, hem]], 10, D7) + fold([[4, wy + 16], [16, wy * 0.5], [30, hem]], 8, D7) + fold([[-24, wy + 16], [-34, wy * 0.5], [-28, hem]], 7, light(robe, 0.4));
  let t = solid(body, robe, { s: 20, in: pattern(o.pat, o.patc, -hw, hw, -b.sh + 10, hem, o.seed || 5, o.gap) + (o.hemc ? P(`M${-hw - 20} ${hem - 26}Q0 ${hem - 8} ${hw + 20} ${hem - 26}V${hem + 30}H${-hw - 20}Z`, o.hemc) : '') + folds });
  if (o.pants && !sit) t += solid(`M-${b.ww + 4} ${wy + 6}L${b.ww + 4} ${wy + 6}L${hw + 12} -22Q${hw * 0.5} -10 6 -20L0 -60L-6 -20Q${-hw * 0.5} -10 -${hw + 12} -22Z`, o.pants, { s: 18, in: [-0.7, -0.4, -0.14, 0.18, 0.46, 0.74].map(u => fold([[u * b.ww, wy + 10], [u * hw * 0.95, wy * 0.5], [u * (hw + 8), -24]], 7, dark(o.pants, 0.6), 0.55)).join('') });
  if (!back) {
    t += solid(`M-25 ${-top - 1}L0 ${-top + 58}L26 ${-top - 1}Z`, o.inner || '#fbf2e2', { s: 7 }) + (o.layers || []).map((c, i) => solid(`M${-50 + i * 7} ${-top + 5}L${-32 + i * 6} ${-top - 1}L${14 - i * 2} ${-top + 76 - i * 8}L2 ${-top + 98 - i * 9}Z`, c, { s: 5 }) + solid(`M${50 - i * 7} ${-top + 5}L${32 - i * 6} ${-top - 1}L${-18 + i * 3} ${-top + 92 - i * 8}L-2 ${-top + 104 - i * 9}Z`, c, { s: 5 })).join('') +
      solid(`M-38 ${-top + 3}L-20 ${-top - 2}L17 ${-top + 74}L2 ${-top + 92}Z`, trim, { s: 7 }) + solid(`M38 ${-top + 3}L20 ${-top - 2}L-22 ${-top + 90}L-2 ${-top + 100}Z`, trim, { s: 7 });
  }
  if (o.vest) for (const k of [-1, 1]) t += solid(`M${k * 34} ${-top - 2}C${k * 62} ${-top + 6} ${k * b.sw} ${-top + 20} ${k * (b.sw + 1)} ${-top + 52}L${k * (b.ww + 5)} ${-b.sh * 0.47}Q${k * 66} ${-b.sh * 0.41} ${k * 40} ${-b.sh * 0.43}L${k * 28} ${-top + 76}Z`, o.vest, { s: 16, in: P(taper([[k * 32, -top - 4], [k * 28, -top + 76], [k * 42, -b.sh * 0.4]], 9, { a: 0.9, b: 0.9 }), dark(o.vest, 0.4)) + fold([[k * 72, -top + 30], [k * 68, -top + 86], [k * 76, -b.sh * 0.46]], 9, dark(o.vest, 0.6)) + fold([[k * 52, -top + 66], [k * 56, -top + 106], [k * 52, -b.sh * 0.46]], 6, light(o.vest, 0.4)) });
  if (o.apron) t += solid(`M-58 ${wy + 4}L58 ${wy + 4}C68 ${wy * 0.6} 70 ${hem - 40} 72 ${hem - 14}Q54 ${hem - 4} 36 ${hem - 11}Q18 ${hem - 1} 0 ${hem - 9}Q-18 ${hem - 1} -36 ${hem - 11}Q-54 ${hem - 4} -72 ${hem - 14}C-70 ${hem - 40} -68 ${wy * 0.6} -58 ${wy + 4}Z`, o.apron, { s: 16, in: [-34, 32, -2].map(u => fold([[u * 0.9, wy + 20], [u * 1.24, wy * 0.5], [u * 1.1, hem - 14]], 8, '#a59a9c', 0.42)).join('') });
  const ob = b.ww + 4, oh = bd === 'lady' ? 40 : 27;
  t += solid(`M${-ob} ${wy - 14}Q0 ${wy + 3} ${ob} ${wy - 14}L${ob + 1} ${wy - 14 + oh}Q0 ${wy + 3 + oh} ${-ob - 1} ${wy - 14 + oh}Z`, obi, { s: 8, in: P(taper([[-ob, wy - 14 + oh * 0.5], [0, wy + 3 + oh * 0.5], [ob, wy - 14 + oh * 0.5]], 4.5), o.obi2 || light(obi, 0.5)) });
  if (back && o.bow) t += solid(`M-46 ${wy - 40}Q0 ${wy - 52} 46 ${wy - 40}L50 ${wy + 34}Q0 ${wy + 46} -50 ${wy + 34}Z`, o.bow, { s: 12, in: P(taper([[-50, wy - 4], [0, wy + 4], [50, wy - 4]], 12, { a: 0.9, b: 0.9 }), dark(o.bow, 0.4)) });
  if (o.torso) t += o.torso;
  g += sit ? `<g transform="translate(0 ${dy})">${clip(box(-260, -560, 520, 560 - dy), t)}</g>` : t;
  if (o.lap) g += o.lap;
  if (front && o.frontProp && o.propUnder) g += `<g transform="translate(0 ${dy})">${o.frontProp}</g>`;
  if (front) g += arms;
  if (o.frontProp && !o.propUnder) g += `<g transform="translate(0 ${dy})">${o.frontProp}</g>`;
  g += soft(ell(0, -top + 6 + dy, 52, 14), dark(robe, 0.8), 0.4, 5);
  if (o.shoulders) g += `<g transform="translate(0 ${dy})">${o.shoulders}</g>`;
  g += `<g transform="translate(0 ${b.hy + dy + (o.headDy || 0)})${o.tilt ? ` rotate(${o.tilt})` : ''} scale(${b.hs * (o.hs || 1)})">${pv('p-head', 0, 74, head(o, bd))}</g>`;
  return e(name + ' c-live', x, y, s, o, g);
}
// えぼし（crown に わたす）
const eboshi = (c = '#2f2a36') => solid('M-58 -66C-62 -122 -52 -186 -26 -212C-6 -230 28 -222 40 -198C54 -164 58 -112 58 -66Q0 -92 -58 -66Z', c, { s: 15, hi: '#8a8298', in: strands([[[-40, -80], [-40, -140], [-14, -208]], [[-10, -88], [-8, -150], [10, -212]], [[24, -86], [28, -140], [28, -204]]], 5, '#6a6478', 0.5) + soft('M-30 -196C-10 -176 20 -176 42 -190L44 -182C22 -164 -12 -166 -34 -186Z', '#15101c', 0.6, 2) }) + solid('M-64 -58Q0 -88 64 -58L62 -74Q0 -104 -62 -74Z', c, { s: 5 }) + LN('M-70 -50C-72 10 -50 60 -14 84M70 -50C72 10 50 60 14 84', '#8a4a50', 3.4, op(0.7));
module.exports = { person, eboshi, head, pattern, visage, closed, FACE, BUILD, SKIN, OLD, INK, GRAY, HB };
