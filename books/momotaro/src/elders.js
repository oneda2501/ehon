// ももたろう — おじいさん・おばあさん・おに
'use strict';
const K = require('./kit');
const { n, dark, light, ell, box, taper, P, LN, op, bl, at, solid, clip, soft, fold, ground, e, pv, rng } = K;
const { face, nose, kArm, hand, SKIN, WHITE } = require('./people');
const OLD = '#f2c6a4', GRAY = '#ece6da';
const strands = (list, w, c, o) => list.map(p => P(taper(p, w), c, op(o))).join('');

// ---------------------------------------------------------------- おじいさん
const OJ = { stand: [10, -10], wave: [10, -150], open: [75, -75], hold: [-30, 30], cheer: [150, -150] };
function ojiisan(x, y, s, o = {}) {
  const A = OJ[o.pose || 'stand'], ex = o.expr || 'gentle', ROBE = '#6f8f79', VEST = '#94714c', front = o.pose === 'hold';
  let g = ground(108);
  if (o.firewood) {
    const R = rng(8); let w = '';
    [[-44, 8], [-22, -8], [-2, 4], [20, -10], [40, 6], [-32, 20], [8, 22], [30, 24]].forEach(b => {
      const c = R.pick(['#8a6240', '#9c7048', '#7a563a', '#a87c52']);
      w += solid(`M${b[0] - 11} ${-180 + b[1]}L${b[0] + 11} ${-184 + b[1]}L${b[0] + 9} 70L${b[0] - 9} 72Z`, c, { s: 8, in: strands([[[b[0] - 4, -170 + b[1]], [b[0] - 2, -60], [b[0] - 4, 60]], [[b[0] + 4, -150 + b[1]], [b[0] + 3, -40], [b[0] + 4, 40]]], 3, dark(c, 0.6), 0.6) }) + solid(ell(b[0], -182 + b[1], 11, 7), '#dcb785', { s: 5, in: LN(ell(b[0], -182 + b[1], 5, 3), '#a87c52', 1.6) });
    });
    for (const yy of [-112, 22]) w += solid(`M-60 ${yy}Q0 ${yy + 16} 58 ${yy - 4}L58 ${yy + 10}Q0 ${yy + 30} -60 ${yy + 14}Z`, '#cfae74', { s: 5 });
    g += at(66, -232, 1, w, 16);
  }
  for (const k of [-1, 1]) g += solid(`M${k * 20} -46L${k * 22} -10L${k * 50} -10L${k * 50} -46Z`, OLD, { s: 8 }) + solid(ell(k * 38, -11, 29, 12), OLD, { s: 7 }) + P(taper([[k * 38 - 32, -5], [k * 38, 0], [k * 38 + 32, -5]], 8, { a: 0.7, b: 0.7 }), '#c1924c') + P(taper([[k * 38 - 16, -20], [k * 38 + 2, -9], [k * 38 + 18, -20]], 4), '#6d4b34');
  const arms = kArm(-80, -238, A[0], 134, 34, ROBE, { cuff: '#d9cfb0', hr: 22, skin: OLD }) + kArm(80, -238, A[1], 134, 34, ROBE, { cuff: '#d9cfb0', hr: 22, skin: OLD });
  if (!front) g += arms;
  const body = 'M-34 -264C-72 -258 -90 -240 -92 -212C-94 -150 -96 -90 -102 -32Q0 -14 102 -32C96 -90 94 -150 92 -212C90 -240 72 -258 34 -264Z';
  const kasuri = []; const R = rng(5);
  for (let i = 0; i < 26; i++) { const px = R.pm(86), py = R.in(-150, -40); kasuri.push(P(box(px - 5, py - 1.5, 10, 3) + box(px - 1.5, py - 5, 3, 10), '#d3dcc4', op(0.55))); }
  g += solid(body, ROBE, { s: 20, in: kasuri.join('') + fold([[-52, -140], [-60, -90], [-54, -30]], 9, dark(ROBE, 0.7)) + fold([[56, -140], [66, -90], [60, -30]], 10, dark(ROBE, 0.7)) + fold([[4, -140], [16, -90], [30, -26]], 8, dark(ROBE, 0.7)) + fold([[-24, -138], [-30, -90], [-26, -34]], 7, light(ROBE, 0.4)) });
  g += solid('M-26 -266L0 -206L28 -266Z', '#efe3cb', { s: 8 }) + solid('M-40 -262L-20 -267L18 -190L2 -172Z', '#e3d6b4', { s: 7 }) + solid('M40 -262L20 -267L-22 -174L-2 -164Z', '#e3d6b4', { s: 7 });
  for (const k of [-1, 1]) g += solid(`M${k * 34} -266C${k * 66} -258 ${k * 90} -244 ${k * 93} -212L${k * 99} -116Q${k * 66} -102 ${k * 40} -106L${k * 28} -190Z`, VEST, { s: 16, in: P(taper([[k * 32, -268], [k * 28, -190], [k * 42, -100]], 9, { a: 0.9, b: 0.9 }), '#6d5036') + fold([[k * 74, -236], [k * 70, -180], [k * 78, -112]], 9, dark(VEST, 0.6)) + fold([[k * 52, -200], [k * 56, -160], [k * 52, -112]], 6, light(VEST, 0.4)) });
  g += solid('M-97 -166Q0 -148 97 -166L98 -138Q0 -120 -98 -138Z', '#5d4632', { s: 9, in: P(taper([[-98, -150], [0, -133], [98, -150]], 4), '#a98a62') });
  if (front) g += arms;
  g += soft(ell(0, -258, 56, 16), '#3f3a34', 0.4, 5);
  // あたま
  let h = '';
  for (const k of [-1, 1]) h += solid(ell(k * 80, 4, 16, 20), OLD, { s: 8, in: soft(ell(k * 81, 6, 8, 12), '#c98366', 0.6, 2) });
  h += solid('M-80 -6C-84 50 -48 82 0 82C48 82 84 50 80 -6C76 -98 -76 -98 -80 -6Z', OLD, { s: 19, in: soft(ell(-24, -58, 26, 12), '#fff3dc', 0.75, 5) + strands([[[-30, -44], [0, -49], [30, -44]], [[-24, -34], [0, -38], [24, -34]]], 3, '#c98f6e', 0.5) });
  for (const k of [-1, 1]) h += solid(`M${k * 66} -46C${k * 92} -50 ${k * 108} -26 ${k * 100} -4C${k * 108} 14 ${k * 96} 34 ${k * 78} 34C${k * 72} 14 ${k * 68} -8 ${k * 66} -46Z`, GRAY, { s: 10, in: strands([[[k * 72, -40], [k * 90, -20], [k * 84, 6]], [[k * 80, -10], [k * 96, 4], [k * 86, 26]]], 5, '#a9a3a0', 0.5) });
  h += '<g transform="translate(0 12)">' + solid('M-14 -84C-22 -104 -8 -118 10 -117C28 -119 34 -104 24 -96C16 -92 14 -88 14 -84Z', GRAY, { s: 8 }) + P(taper([[-16, -84], [0, -80], [16, -84]], 6, { a: 0.7, b: 0.7 }), '#6d5036') + '</g>';
  h += face({ expr: ex, look: o.look, ex: 32, ey: -4, rx: 10.5, ry: 13.5, my: 40, mw: 14, cx: 52, cy: 16, cr: 19, by: -30, bw: 18, bh: 12, bc: '#f4efe4', noMouth: true });
  for (const k of [-1, 1]) h += strands([[[k * 50, -12], [k * 58, -8], [k * 64, 0]], [[k * 50, -2], [k * 58, 0], [k * 62, 6]]], 2.6, '#c08565', 0.55);
  // ひげ
  h += solid('M-60 20C-72 58 -44 92 -10 104C-2 112 8 110 12 103C46 92 72 58 60 20C44 38 24 32 0 36C-24 32 -44 38 -60 20Z', '#f3eee3', { s: 14, lo: '#8f8c98', in: strands([[[-46, 40], [-40, 66], [-18, 92]], [[-24, 50], [-20, 76], [-6, 100]], [[2, 54], [4, 80], [2, 104]], [[26, 50], [22, 76], [10, 98]], [[48, 40], [40, 66], [22, 90]]], 6, '#b9b4b4', 0.55) });
  if (['happy', 'open', 'joytears', 'surprised'].includes(ex)) { const m = ell(0, 53, 14, ex === 'surprised' ? 14 : 10); h += clip(m, P(m, '#8e3431') + soft(ell(0, 61, 9, 6), '#ef8b80', 1, 1)); }
  for (const k of [-1, 1]) h += solid(`M${k * 2} 30C${k * 20} 22 ${k * 46} 28 ${k * 58} 44C${k * 38} 52 ${k * 16} 48 ${k * 2} 42Z`, '#fbf7ee', { s: 7, lo: '#8f8c98', in: strands([[[k * 8, 36], [k * 28, 36], [k * 48, 43]]], 4, '#bdb8b8', 0.6) });
  h += solid(ell(0, 18, 15, 13), '#eeae8c', { s: 9 }) + soft(ell(-4, 13, 5, 3.4), '#fff3dc', 0.8, 1);
  g += `<g transform="translate(0 -332)">${pv('p-head', 0, 76, h)}</g>`;
  return e('ojiisan', x, y, s, o, g);
}

// ---------------------------------------------------------------- おばあさん
const OB = { stand: [10, -10], wave: [10, -150], open: [75, -75], hold: [-30, 30], kneel: [-14, 14], give: [10, -78], cheer: [150, -150] };
function obaasan(x, y, s, o = {}) {
  const pose = o.pose || 'stand', A = OB[pose], ex = o.expr || 'gentle', kneel = pose === 'kneel', dy = kneel ? 120 : 0;
  const ROBE = '#d98a94', TRIM = '#f3e4c6', AP = '#f4eee1', front = pose === 'hold' || kneel, R = rng(3);
  const plum = (px, py, r) => [0, 1, 2, 3, 4].map(i => P(ell(px + Math.cos(i * 1.257 - 1.57) * r, py + Math.sin(i * 1.257 - 1.57) * r, r * 0.72), '#fbeadb')).join('') + P(ell(px, py, r * 0.4), '#e3b04c');
  const deco = plum(-10, 38, 5) + plum(12, 84, 5) + plum(-16, 108, 4.4);
  let g = ground(kneel ? 150 : 102);
  const arms = kArm(-76, -228, A[0], 128, 34, ROBE, { cuff: TRIM, hr: 21, skin: OLD, deco }) + kArm(76, -228, A[1], 128, 34, ROBE, { cuff: TRIM, hr: 21, skin: OLD, deco });
  if (kneel) {
    g += solid('M-152 -4C-164 -46 -134 -80 -94 -90L94 -90C134 -80 164 -46 152 -4Q0 14 -152 -4Z', ROBE, { s: 20, in: [[-118, -34], [-92, -62], [102, -48], [126, -24], [-132, -16]].map(p => plum(p[0], p[1], 6)).join('') + fold([[-84, -80], [-104, -40], [-90, -4]], 9, dark(ROBE, 0.6)) + fold([[84, -80], [106, -40], [92, -4]], 9, dark(ROBE, 0.6)) });
    g += solid('M-62 -92L62 -92C78 -58 82 -32 78 -2Q0 10 -78 -2C-82 -32 -78 -58 -62 -92Z', AP, { s: 14, in: fold([[-30, -86], [-38, -46], [-34, -4]], 7, '#a59a9c', 0.45) + fold([[26, -86], [36, -46], [32, -4]], 7, '#a59a9c', 0.45) });
  } else for (const k of [-1, 1]) g += solid(ell(k * 34, -12, 28, 13), WHITE, { s: 7 }) + P(taper([[k * 34 - 31, -5], [k * 34, 0], [k * 34 + 31, -5]], 8, { a: 0.7, b: 0.7 }), '#c1924c') + P(taper([[k * 34 - 15, -20], [k * 34 + 2, -9], [k * 34 + 17, -20]], 4), '#c23f3d');
  let b = '';
  b += solid('M-32 -254C-70 -248 -86 -230 -88 -202C-88 -140 -92 -84 -98 -32Q0 -14 98 -32C92 -84 88 -140 88 -202C86 -230 70 -248 32 -254Z', ROBE, { s: 20, in: [[-66, -196], [-74, -130], [-66, -74], [66, -200], [76, -126], [70, -66], [-80, -46], [84, -44]].map(p => plum(p[0], p[1], 6)).join('') + fold([[-76, -160], [-82, -100], [-80, -30]], 8, dark(ROBE, 0.6)) + fold([[78, -160], [84, -100], [84, -30]], 8, dark(ROBE, 0.6)) });
  b += solid('M-26 -256L0 -200L26 -256Z', '#fff7e8', { s: 7 }) + solid('M-38 -252L-19 -257L17 -184L2 -166Z', TRIM, { s: 7 }) + solid('M38 -252L19 -257L-21 -168L-2 -160Z', TRIM, { s: 7 });
  b += solid('M-62 -172L62 -172C70 -120 72 -84 74 -46Q56 -36 38 -43Q18 -33 0 -41Q-18 -33 -38 -43Q-56 -36 -74 -46C-72 -84 -70 -120 -62 -172Z', AP, { s: 16, in: fold([[-34, -146], [-42, -96], [-38, -44]], 9, '#a59a9c', 0.45) + fold([[32, -146], [42, -96], [40, -44]], 9, '#a59a9c', 0.45) + fold([[-2, -146], [2, -96], [-2, -42]], 7, '#a59a9c', 0.35) });
  b += solid('M-90 -174Q0 -158 90 -174L91 -150Q0 -134 -91 -150Z', '#7f9a86', { s: 8, in: P(taper([[-92, -162], [0, -146], [92, -162]], 4), '#d8cf9e') });
  if (kneel) g += `<g transform="translate(0 ${dy})">${clip(box(-220, -420, 440, 300), b)}${arms}</g>`;
  else g += front ? b + arms : arms + b;
  g += soft(ell(0, -248 + dy, 54, 15), '#5c3a3c', 0.4, 5);
  let h = '';
  h += P(taper([[-10, -112], [30, -122], [60, -134]], 6, { a: 0.8, b: 0.6 }), '#a8763e') + solid(ell(60, -135, 10), '#c9403d', { s: 7 });
  h += solid('M-36 -92C-40 -120 -20 -130 2 -130C26 -130 40 -118 36 -92C30 -74 -30 -74 -36 -92Z', GRAY, { s: 12, lo: '#8f8a94', in: strands([[[-28, -100], [0, -116], [28, -100]], [[-28, -90], [0, -104], [28, -90]]], 5, '#aaa4a4', 0.6) });
  h += solid('M-84 8C-94 -58 -50 -90 0 -90C50 -90 94 -58 84 8C80 34 64 50 56 54L-56 54C-64 50 -80 34 -84 8Z', GRAY, { s: 12, lo: '#8f8a94' });
  for (const k of [-1, 1]) h += solid(ell(k * 75, 10, 14, 18), OLD, { s: 7 });
  h += solid('M-74 0C-78 48 -44 76 0 76C44 76 78 48 74 0C70 -72 -70 -72 -74 0Z', OLD, { s: 17, in: soft(ell(0, -44, 76, 20), '#b97a5e', 0.4, 8) });
  h += solid('M-82 10C-92 -58 -48 -88 0 -88C48 -88 92 -58 82 10C78 -16 66 -32 50 -39C32 -45 14 -48 0 -60C-14 -48 -32 -45 -50 -39C-66 -32 -78 -16 -82 10Z', GRAY, { s: 12, lo: '#8f8a94', in: [-1, 1].map(k => strands([[[k * 4, -80], [k * 40, -68], [k * 74, -24]], [[k * 4, -70], [k * 34, -58], [k * 66, -30]], [[k * 14, -84], [k * 56, -68], [k * 82, -14]]], 5, '#a8a2a4', 0.6)).join('') });
  h += face({ expr: ex, look: o.look, ex: 30, ey: 6, rx: 10, ry: 13, my: 37, mw: 14, cx: 51, cy: 31, cr: 18, by: -17, bw: 13, bh: 6, bc: '#a89a90' }) + nose(22, 6, '#cf8a6c');
  for (const k of [-1, 1]) h += strands([[[k * 46, 0], [k * 54, 3], [k * 60, 9]], [[k * 46, 9], [k * 53, 11], [k * 57, 16]]], 2.4, '#c08565', 0.5);
  g += `<g transform="translate(0 ${-320 + dy})">${pv('p-head', 0, 70, h)}</g>`;
  return e('obaasan', x, y, s, o, g);
}

// ---------------------------------------------------------------- おに（こわくない。まるくて やさしい目）
const ON = { stand: [18, -18], bow: [-26, 26], wave: [18, -140], shake: [18, -78], peek: [18, -150], cheer: [140, -140], fists: [40, -40] };
function oni(x, y, s, o) {
  const blue = o.color === 'blue', C = o.skin || (blue ? '#5f93c9' : '#db6250'), D = dark(C, 0.45), pose = o.pose || 'stand', A = o.arms || ON[pose], ex = o.expr || 'smile', TG = o.pants || '#edb945', bow = pose === 'bow';
  let g = ground(122);
  for (const k of [-1, 1]) g += solid(`M${k * 14} -92L${k * 16} -14L${k * 66} -14L${k * 70} -92Z`, C, { s: 13 }) + solid(`M${k * 8} -2C${k * 6} -22 ${k * 26} -28 ${k * 46} -27C${k * 68} -26 ${k * 80} -14 ${k * 78} -2Q${k * 42} 5 ${k * 8} -2Z`, C, { s: 9, in: [22, 38, 54].map(v => P(ell(k * v, -4, 6, 5), '#f5e6c4', op(0.9))).join('') });
  g += solid('M-78 -222C-114 -190 -112 -110 -92 -76Q0 -52 92 -76C112 -110 114 -190 78 -222Q0 -246 -78 -222Z', C, { s: 24, in: soft(ell(-4, -146, 62, 56), light(C, 0.62), 0.6, 12) + P(taper([[-6, -140], [0, -133], [7, -140]], 5), D) });
  const pants = 'M-108 -126Q0 -98 108 -126L104 -74L82 -56L60 -73L36 -53L12 -70L-12 -53L-36 -70L-60 -53L-82 -72L-103 -58Z';
  g += solid(pants, TG, { s: 14, in: [[-86, -116, -78, -78], [-54, -108, -60, -72], [-20, -102, -14, -68], [16, -102, 10, -64], [50, -108, 56, -72], [84, -116, 78, -76]].map(q => P(taper([[q[0], q[1]], [(q[0] + q[2]) / 2 + 6, (q[1] + q[3]) / 2], [q[2], q[3]]], 13, { a: 0.7, b: 0.05 }), '#4b352a', op(0.9))).join('') });
  g += soft(ell(0, -118, 96, 8), '#5b3a28', 0.25, 3);
  const arm = (sx, a) => {
    const L = Math.abs(a) > 100 ? 142 : 96, hd = `<g transform="translate(0 ${L})">${hand(29, C, pose === 'fists' || Math.abs(a) > 100)}${(sx > 0 ? o.heldR : o.heldL) || ''}</g>`;
    return `<g transform="translate(${sx} ${-200 + (bow ? 10 : 0)}) rotate(${a})"><g class="p-arm ${sx < 0 ? 'p-armL' : 'p-armR'}">` + solid(`M-26 0C-32 ${L * 0.4} -27 ${L * 0.7} -22 ${L}L22 ${L}C27 ${L * 0.7} 32 ${L * 0.4} 26 0Q0 -22 -26 0Z`, C, { s: 13 }) + hd + '</g></g>';
  };
  g += arm(-90, A[0]) + arm(90, A[1]) + soft(ell(0, -196, 80, 20), D, 0.4, 8);
  let h = '';
  const curls = [[-92, -30, 26], [-78, -66, 32], [-44, -90, 34], [-4, -98, 36], [40, -90, 34], [76, -66, 32], [92, -30, 26], [-58, -56, 26], [-20, -66, 26], [20, -66, 26], [56, -56, 26]], HR = o.hairc || (blue ? '#5a4238' : '#543a2c');
  for (const c of curls.slice(0, 7)) h += solid(ell(c[0], c[1], c[2] * 1.05), HR, { s: 13 });
  for (const k of [-1, 1]) h += solid(`M${k * 26} -96C${k * 34} -126 ${k * 48} -146 ${k * 64} -158C${k * 74} -132 ${k * 76} -106 ${k * 68} -78Z`, '#f3e2b8', { s: 11, lo: '#a9804e', in: [-134, -118, -102].map(v => P(taper([[k * 28, v + 6], [k * 52, v + 12], [k * 80, v + 2]], 4), '#b9935a', op(0.6))).join('') });
  for (const k of [-1, 1]) h += solid(`M${k * 98} -14C${k * 128} -34 ${k * 140} -4 ${k * 124} 14C${k * 116} 26 ${k * 104} 24 ${k * 98} 18Z`, C, { s: 9, in: soft(ell(k * 116, 0, 9, 12), D, 0.6, 3) });
  h += solid('M-108 -4C-114 62 -66 100 0 100C66 100 114 62 108 -4C104 -106 -104 -106 -108 -4Z', C, { s: 25, in: soft(ell(0, -62, 100, 26), D, 0.5, 8) });
  for (const c of curls.slice(7)) h += solid(ell(c[0], c[1] - 6, c[2]), HR, { s: 12, in: P(taper([[c[0] - 12, c[1] - 4], [c[0], c[1] - 18], [c[0] + 12, c[1] - 6]], 5), light(HR, 0.35), op(0.7)) });
  for (const c of curls.slice(1, 6)) h += solid(ell(c[0] * 0.95, c[1] + 2, c[2] * 0.86), HR, { s: 12, in: P(taper([[c[0] - 14, c[1] + 2], [c[0] - 2, c[1] - 16], [c[0] + 12, c[1]]], 6), light(HR, 0.35), op(0.7)) });
  h += face({ expr: ex, look: o.look, ex: 42, ey: 8, rx: 16, ry: 20, my: 52, mw: 26, cx: 74, cy: 42, cr: 24, by: -25, bw: 20, bh: 13, bc: '#4a3226', cheek: blue ? '#e58aa0' : '#f7a08a', co: 0.6, lip: blue ? '#3b4a78' : '#8a3430' });
  h += solid(ell(0, 33, 19, 15), light(C, 0.18), { s: 11, lo: D }) + soft(ell(-6, 27, 6, 4), '#fff3dc', 0.75, 1);
  if (['smile', 'grumpy', 'sorry'].includes(ex)) h += P(`M-20 ${ex === 'smile' ? 64 : 58}l6 -15l7 14Z`, '#fdf6e2');
  g += `<g transform="translate(0 ${-262 + (bow ? 26 : 0)})${bow ? ' rotate(8)' : ''}">${pv('p-head', 0, 90, h)}</g>`;
  return e(o.name || (blue ? 'oniBlue' : 'oniRed'), x, y, s, o, g + (o.front || ''));
}
module.exports = { ojiisan, obaasan, oni, oniRed: (x, y, s, o) => oni(x, y, s, { ...o, color: 'red' }), oniBlue: (x, y, s, o) => oni(x, y, s, { ...o, color: 'blue' }) };
