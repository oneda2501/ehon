// けしきの 道具（夜・雪・家の中・火・あかり など）。昼の野山は books/momotaro/src/scenery.js の物を そのまま使う
'use strict';
const B = require('./base');
const { n, mix, dark, light, smooth, ell, box, taper, blob, P, LN, op, bl, G, at, solid, clip, soft, fold, ground, lg, rg, e, pv, rng, part, spot, sway, strands, T, S } = B;

// ---------------------------------------------------------------- 色あい
/* えがいた物ぜんぶの色を 夜や夕やけの光に そめる。keep の色（あかり など）は そのまま */
function tone(str, c, k = 0.6, keep = []) {
  const m = [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16) / 255), K = keep.map(v => v.toLowerCase());
  return str.replace(/(?<!url\()#([0-9a-f]{6})\b/gi, (a, h) => K.includes(a.toLowerCase()) ? a : '#' + [0, 2, 4].map((i, j) => { const v = parseInt(h.slice(i, i + 2), 16); return Math.max(0, Math.min(255, Math.round(v * (1 - k) + v * m[j] * k))).toString(16).padStart(2, '0'); }).join(''));
}
const LAMP = ['#ffd98a', '#ffcf78', '#fffbe8', '#e09a4a', '#e0924a', '#fff3b8', '#ffe9a0'];
const night = (s, k = 0.72) => tone(s, '#5a6cb4', k, LAMP);
const dusk = (s, k = 0.5) => tone(s, '#c08cb0', k, LAMP);

// ---------------------------------------------------------------- 空
const SKY = {
  day: { g: [[0, '#5fa6d6'], [0.28, '#8cc4e2'], [0.5, '#bfe0e6'], [0.66, '#f0ecd4'], [1, '#f6e9c8']], c: ['#fffaf0', '#e9f3f3', '#d3e6ee'], n: 0.42 },
  morning: { g: [[0, '#79b2d8'], [0.25, '#a9cfe2'], [0.45, '#f1e2cf'], [0.62, '#fbd9b2'], [1, '#fbe3bf']], c: ['#fffaf0', '#fbe9da', '#d3e6ee'], n: 0.42 },
  eve: { g: [[0, '#8a6f9e'], [0.18, '#c98a9c'], [0.36, '#f0a184'], [0.52, '#fcc585'], [0.68, '#ffe3a6'], [1, '#ffe9bb']], c: ['#ffd0a0', '#f7a58c', '#b87f9c'], n: 0.3 },
  dusk: { g: [[0, '#3f4478'], [0.2, '#6a5c94'], [0.38, '#a97a9e'], [0.52, '#e39a94'], [0.64, '#f6c49a'], [1, '#f3d3b0']], c: ['#f0b0a4', '#b98aae', '#7f74a8'], n: 0.24 },
  night: { g: [[0, '#141c42'], [0.3, '#22306a'], [0.52, '#3c4f8c'], [0.66, '#6474a8'], [1, '#7f8ab4']], c: ['#6f7cb4', '#4c5c98', '#8a90c0'], n: 0.16 },
  gray: { g: [[0, '#8492a4'], [0.3, '#a8b2bc'], [0.55, '#cfd2cc'], [1, '#e0dac8']], c: ['#e4e4de', '#b4bcc4', '#98a4b0'], n: 0.4 },
  snow: { g: [[0, '#8fa6c4'], [0.3, '#b3c4d8'], [0.52, '#d8dfe8'], [0.66, '#f0e8e4'], [1, '#f4ece4']], c: ['#f8f6f4', '#d3dde8', '#a9b8ce'], n: 0.42 },
  snowdawn: { g: [[0, '#6c86ba'], [0.24, '#a4aed0'], [0.42, '#e6c0c4'], [0.56, '#fbd8b4'], [1, '#fdeac8']], c: ['#ffe9d2', '#f3c4bc', '#b4b4d4'], n: 0.3 },
};
function sky(kind = 'day', o = {}) {
  const R = rng(o.seed || 5), q = SKY[kind]; let s = P(box(0, 0, 1600, 1200), lg(q.g));
  for (let i = 0; i < 26; i++) { const x = R.in(-200, 1600), y = R.in(20, 560), w = R.in(180, 620), a = R.pm(14); s += soft(taper([[x, y], [x + w * 0.5, y + a - 12], [x + w, y + a]], R.in(8, 34), { a: 0.1, b: 0.05 }), R.pick(q.c), R.in(0.12, 0.4), R.pick([5, 8, 12])); }
  s += `<rect width="1600" height="640" fill="${q.c[0]}" filter="url(#n1)" opacity="${q.n}"/>`;
  if (o.sun) { const [x, y, r] = o.sun, k = /eve|dusk|dawn/.test(kind) ? ['#fff1b8', '#ffd98a'] : ['#fff8d8', '#ffeeb0']; s += soft(ell(x, y, r * 6), k[1], 0.4, 60) + soft(ell(x, y, r * 3), k[1], 0.5, 34) + (o.disc === false ? '' : soft(ell(x, y, r * 1.35), k[0], 0.8, 12) + soft(ell(x, y, r), '#fffdf0', 1, 3)); }
  if (o.stars) for (let i = 0; i < o.stars; i++) { const x = R() * 1600, y = Math.pow(R(), 1.3) * 620, r = R.in(1.4, 3.8); s += soft(ell(x, y, r * 2.6), '#cfdcff', 0.35, 2) + P(ell(x, y, r), R.pick(['#fffdf0', '#fff0c8', '#dfe8ff']), op(R.in(0.6, 1))); }
  if (o.moon) s += moon(...o.moon);
  return s;
}
// まんげつ（うっすら もよう）
function moon(x, y, r, o = {}) {
  const R = rng(o.seed || 3), d = ell(x, y, r); let m = '';
  [[-0.3, -0.24, 0.32, 0.24], [0.16, -0.36, 0.24, 0.17], [0.34, 0.06, 0.24, 0.3], [-0.1, 0.26, 0.36, 0.21], [-0.48, 0.16, 0.16, 0.2]].forEach(q => { m += soft(blob(x + q[0] * r, y + q[1] * r, q[2] * r, q[3] * r, R, 0.2), '#dcb964', 0.3, Math.max(3, r * 0.2)); });
  return P(ell(x, y, r * 1.6 + 260), rg([[0, '#fff0c0', 0.85], [r / (r * 1.6 + 260), '#fff0c0', 0.62], [0.72, '#ffe9b0', 0.14], [1, '#ffe9b0', 0]])) + solid(d, '#fdeeb8', { s: r * 0.26, hi: '#fffdf0', lo: '#e0b866', k: 0.45, e: 0.1, in: m + soft(ell(x - r * 0.25, y - r * 0.3, r * 0.5), '#fffdf0', 0.5, 20) });
}
const twinkles = l => l.map(p => T.sparkle(p[0], p[1], p[2] || 13)).join('');

// ---------------------------------------------------------------- 雪
const SNOWC = { day: ['#fbfaf8', '#dfe6f0', '#b4c2da', '#ffffff'], dawn: ['#fdf0e6', '#ecd8dc', '#b8b4d4', '#fffaf0'], dusk: ['#dcd4e4', '#b4acd0', '#7f7cb0', '#f6e4e0'], night: ['#a9b8de', '#8496c8', '#5a6ca8', '#cfdaf2'] };
function snowfield(pts, o = {}) {
  const R = rng(o.seed || 7), C = SNOWC[o.pal || 'day'], top = Math.min(...pts.map(p => p[1])), bot = o.bot || 1210, H = bot - top, d = smooth(pts) + `L${pts[pts.length - 1][0]} ${bot}L${pts[0][0]} ${bot}Z`; let s = '';
  for (let i = 0; i < 46; i++) { const v = Math.pow(R(), 0.8), x = R.in(-200, 1500), y = top + 14 + v * H, w = 160 + v * 520; s += soft(taper([[x, y], [x + w * 0.4, y - 10 - v * 16], [x + w, y + 4]], 10 + v * 46, { a: 0.1, b: 0.1 }), C[R() < 0.5 ? 1 : 2], R.in(0.18, 0.42), 8) + soft(taper([[x, y - 8 - v * 14], [x + w * 0.4, y - 22 - v * 26], [x + w, y - 8]], 6 + v * 16, { a: 0.1, b: 0.1 }), C[3], R.in(0.4, 0.8), 5); }
  for (let i = 0; i < 420; i++) { const v = Math.pow(R(), 0.8), x = R() * 1600, y = top + v * H, w = 10 + v * 60; s += P(taper([[x, y], [x + w / 2, y - 2 - v * 3], [x + w, y]], 1.6 + v * 6), C[Math.floor(R() * 4)], op(R.in(0.2, 0.5))); }
  return clip(d, P(d, lg([[0, C[0]], [0.4, C[1]], [1, C[1]]])) + s + soft(box(-60, bot - H * 0.3, 1720, H * 0.34), C[2], 0.35, 34)) + LN(smooth(pts), C[3], 5, op(0.7) + bl(2));
}
// ふる雪（いくつかずつ まとめて ゆっくり落ちる）
const FLAKES = [3, 8, 21].map((sd, j) => { const R = rng(sd); let s = ''; for (let i = 0; i < 6; i++) { const x = R.pm(170), y = R.pm(150), r = [4.4, 6.4, 9][j] * R.in(0.7, 1.2); s += soft(ell(x, y, r * 1.3), '#ffffff', 0.4, 2) + P(ell(x, y, r, r * 0.94), '#fffefa', op(0.94)); } return s; });
function snowfall(k = 14, seed = 5) { const R = rng(seed); let s = ''; for (let i = 0; i < k; i++) s += spot('x-snow', 80 + (i % 5) * 360 + R.pm(80), 60 + Math.floor(i / 5) * 330 + R.pm(90), FLAKES[i % 3], 1, 'raw'); return s; }
// 雪を かぶった もみの木
function snowpine(seed = 3, o = {}) {
  const R = rng(seed), C = o.c || ['#1f4a44', '#2f6654', '#4b8468'], sn = SNOWC[o.snow || 'day']; let s = ground(76) + solid(box(-15, -66, 30, 70), '#6b4a3a', { s: 7 });
  for (let i = 0; i < 6; i++) {
    const y = -50 - i * 62, w = 132 - i * 20, h = 104 - i * 5, p = [[0, y - h]]; const m = 7;
    for (let j = 0; j <= m; j++) p.push([-w + j / m * w * 2, y + (j % 2 ? -14 : 4) + R.pm(5) + Math.abs(j / m - 0.5) * -14]);
    const d = 'M' + p.map(q => n(q[0]) + ' ' + n(q[1])).join('L') + 'Z';
    s += solid(d, C[1], { s: 13, lo: C[0], hi: C[2], in: Array.from({ length: 26 }, () => { const a = R.pm(1), v = R(); return P(taper([[a * w * v * 0.6, y - h + v * h * 0.6], [a * w * v * 0.86, y - h + v * h * 0.86], [a * w * v, y - h + v * h * 1.1]], 7), R.pick(C), op(0.7)); }).join('') });
    const q = []; for (let j = 0; j <= 8; j++) { const u = j / 8 * 2 - 1; q.push([u * w * 0.84, y - 16 - (1 - Math.abs(u)) * h * 0.24 + R.pm(7)]); }
    s += solid(`M0 ${n(y - h - 4)}L${n(w * 0.84)} ${n(y - 22)}` + smooth(q.reverse()).replace(/^M/, 'L') + 'Z', sn[0], { s: 9, lo: sn[2], hi: sn[3], e: 0.12 });
  }
  return s;
}
// はの おちた木（ゆきの日・ふゆ）
function baretree(seed = 5, o = {}) {
  const R = rng(seed), c = o.c || '#6a4c46'; let s = ground(80), tw = '', sn = ''; const tips = [];
  const grow = (x, y, a, l, w, d) => {
    const x1 = x + Math.cos(a) * l, y1 = y + Math.sin(a) * l, mx = (x + x1) / 2 + R.pm(l * 0.12), my = (y + y1) / 2 + R.pm(l * 0.1);
    tw += solid(taper([[x, y], [mx, my], [x1, y1]], w, { a: 1, b: 0.62 }), c, { s: Math.max(3, w * 0.4), e: d > 2 ? 0 : 0.3 });
    if (o.snow && Math.abs(Math.cos(a)) > 0.45 && d > 0) sn += P(taper([[x, y - w * 0.32], [mx, my - w * 0.42], [x1, y1 - w * 0.2]], w * 0.55, { a: 0.4, b: 0.2 }), '#f8f6f4', op(0.95));
    if (d >= 4) { tips.push([x1, y1]); return; }
    const k = d < 1 ? 3 : 2; for (let i = 0; i < k; i++) grow(x1, y1, a + (i - (k - 1) / 2) * R.in(0.6, 0.86) + R.pm(0.14), l * R.in(0.62, 0.8), w * 0.6, d + 1); if (d > 1) tips.push([x1, y1]);
  };
  grow(0, 0, -1.57 + R.pm(0.08), 150, 44, 0);
  s += solid('M-46 6C-26 -20 -22 -60 -20 -120L20 -120C22 -60 26 -20 48 6Q0 16 -46 6Z', c, { s: 12, in: strands(Array.from({ length: 9 }, () => { const x = R.pm(18), y = -R() * 90; return [[x, y], [x + R.pm(4), y + 22], [x * 1.2, y + 44]]; }), 4, dark(c, 0.5), 0.5) });
  return { svg: s + tw + sn, tips };
}
// わらぶきの家に 雪を のせる。基準は S/T.houseArt と おなじ
function snowhouse(o = {}) {
  const sn = SNOWC[o.snow || 'day'], R = rng(o.seed || 4); let g = T.houseArt(o);
  const e0 = []; for (let i = 0; i <= 16; i++) { const u = i / 16 * 2 - 1; e0.push([u * 344, -226 + (1 - u * u) * 14 + (i % 2 ? 13 : -9) + R.pm(6)]); }
  g += soft('M-340 -214Q0 -176 340 -214L330 -190Q0 -160 -330 -190Z', '#4b3a4a', 0.35, 5);
  g += solid(`M-344 -226C-300 -296 -250 -376 -206 -462C-150 -520 150 -520 206 -462C250 -376 300 -296 344 -226` + smooth(e0.reverse()).replace(/^M/, 'L') + 'Z', sn[0], { s: 34, lo: sn[2], hi: sn[3], k: 0.75, e: 0.1, in: Array.from({ length: 22 }, () => { const x = R.pm(240), y = R.in(-460, -250), w = R.in(50, 150); return soft(taper([[x, y], [x + w / 2, y - 8], [x + w, y + 4]], R.in(8, 20)), R.pick([sn[1], sn[2], sn[3]]), 0.5, 5); }).join('') });
  g += solid('M-330 -4C-280 -26 -220 -20 -150 -10Q0 -2 150 -12C220 -22 290 -26 334 -2Q0 22 -330 -4Z', sn[0], { s: 9, lo: sn[2], e: 0 });
  return g;
}

// ---------------------------------------------------------------- 家の中
// 木目の はしら・いた
function beam(x, y, w, h, c = '#5f4130', seed = 3) {
  const R = rng(seed + Math.round(x + y)); let q = '';
  for (let i = 0; i < 26; i++) { const a = R(), b = R(); q += w > h ? P(taper([[x + a * w, y + b * h], [x + a * w + 70, y + b * h + R.pm(2)], [x + a * w + 150, y + b * h]], 3), R.pick([dark(c, 0.5), light(c, 0.3)]), op(0.5)) : P(taper([[x + b * w, y + a * h], [x + b * w + R.pm(2), y + a * h + 60], [x + b * w, y + a * h + 130]], 3), R.pick([dark(c, 0.5), light(c, 0.3)]), op(0.5)); }
  return soft(box(x + 5, y + 8, w, h), '#2b1a12', 0.4, 8) + solid(box(x, y, w, h), c, { s: 8, in: q });
}
/* 部屋。o: wall/floor の色, planks=板の間, glow=[x,y,r] あかりの中心, dim=暗さ */
function room(o = {}) {
  const R = rng(o.seed || 12), w = o.wall || ['#8a6444', '#b98a5c', '#a87a50'], f = o.floor || ['#5e3f2a', '#8a6040', '#6f4a30'], fy = o.fy || 780;
  let s = P(box(0, 0, 1600, 1200), lg([[0, w[0]], [0.5, w[1]], [1, w[2]]]));
  for (let i = 0; i < 300; i++) { const x = R.in(-40, 1600), y = R.in(0, fy); s += soft(taper([[x, y], [x + 40, y + R.pm(12)], [x + R.in(60, 150), y + R.pm(14)]], R.in(4, 16)), R.pick([light(w[1], 0.25), dark(w[1], 0.25), w[0], light(w[1], 0.12)]), R.in(0.14, 0.36), 2); }
  if (o.behind) s += o.behind;
  s += beam(-20, 92, 1640, 44, o.wood) + (o.posts || [150, 1404]).map(x => beam(x, -20, 50, fy + 20, o.wood)).join('') + beam(-20, -26, 1640, 50, dark(o.wood || '#5f4130', 0.25));
  s += P(box(0, fy - 8, 1600, 440), lg([[0, f[0]], [0.35, f[1]], [1, f[2]]]));
  if (o.tatami) { for (let i = 0; i < 1300; i++) { const v = R(), y = fy - 4 + v * 430, x = R.in(-60, 1600), l = R.in(30, 60 + v * 130); s += LN(`M${n(x)} ${n(y)}h${n(l)}`, R.pick([light(f[1], 0.35), dark(f[1], 0.25), light(f[1], 0.15)]), 1 + v * 2.6, op(R.in(0.2, 0.5))); } for (const d of ['M0 968H1600', `M560 ${fy}L430 1200`, `M1040 ${fy}L1170 1200`]) s += LN(d, '#4d5a43', 17, op(0.85)); } else {
    for (let i = 0; i <= 8; i++) { const v = Math.pow(i / 8, 1.5), y = fy + v * 420; s += P(taper([[-20, y], [800, y + 3], [1620, y]], 3 + v * 6, { a: 1, b: 1 }), dark(f[1], 0.75), op(0.75)); if (i < 8) for (let j = 0; j < 4; j++) { const x = R() * 1600, y2 = fy + Math.pow((i + 1) / 8, 1.5) * 420; s += LN(`M${n(x)} ${n(y)}L${n(x)} ${n(y2)}`, dark(f[1], 0.7), 3 + v * 3, op(0.6)); } }
    for (let i = 0; i < 500; i++) { const v = R(), y = fy + v * 420, x = R.in(-60, 1600), l = R.in(40, 80 + v * 170); s += P(taper([[x, y], [x + l / 2, y + R.pm(3)], [x + l, y]], 1.6 + v * 4), R.pick([light(f[1], 0.3), dark(f[1], 0.35), light(f[1], 0.12)]), op(R.in(0.2, 0.5))); }
  }
  s += beam(-20, fy - 22, 1640, 20, o.wood);
  if (o.glow) s += soft(ell(o.glow[0], o.glow[1], o.glow[2] * 1.5), '#ffb860', 0.3, 60) + soft(ell(o.glow[0], o.glow[1], o.glow[2]), '#ffd88a', 0.45, 60) + soft(ell(o.glow[0], o.glow[1] + 40, o.glow[2] * 0.6, o.glow[2] * 0.3), '#fff0b8', 0.5, 34);
  return s;
}
// 部屋の すみを くらく
const gloom = (x = 800, y = 700, c = '#1c1020', o = 0.62) => P(box(0, 0, 1600, 1200), rg([[0, c, 0], [0.45, c, 0.04], [1, c, o]], x / 1600, y / 1200, 0.72));
// しょうじ
function shoji(x, y, w, h, o = {}) {
  const nx = o.nx || 4, ny = o.ny || 5, c = o.c || '#f6e8c8', W = o.wood || '#6b4a34'; let s = solid(box(x, y, w, h), c, { s: 12, lo: o.lo || '#b89c70', k: 0.4, in: (o.lit ? soft(ell(x + w * (o.lx || 0.5), y + h * 0.5, w * 0.46, h * 0.5), '#fff4c4', 0.85, 34) : soft(ell(x + w / 2, y + h / 2, w * 0.4, h * 0.4), '#fffdf0', 0.5, 34)) + (o.in || '') });
  for (let i = 1; i < nx; i++) s += P(taper([[x + w * i / nx, y], [x + w * i / nx, y + h]], 7, { a: 1, b: 1 }), W, op(0.9)); for (let i = 1; i < ny; i++) s += P(taper([[x, y + h * i / ny], [x + w, y + h * i / ny]], 7, { a: 1, b: 1 }), W, op(0.9));
  return soft(box(x + 4, y + 8, w, h), '#2b1a12', 0.3, 8) + s + beam(x - 10, y - 10, w + 20, 16, W) + beam(x - 10, y + h - 6, w + 20, 18, W) + beam(x - 10, y - 10, 16, h + 20, W) + beam(x + w - 6, y - 10, 16, h + 20, W) + (o.mid === false ? '' : beam(x + w / 2 - 8, y - 6, 16, h + 12, W));
}
// まるまど・しかくい まど（inner は 0..1600x1200 の けしきを ちぢめて入れる）
function windowBox(x, y, w, h, inner, o = {}) {
  const W = o.wood || '#5f4130', k = Math.max(w / 1600, h / 1200);
  let s = clip(box(x, y, w, h), `<g transform="translate(${x + w / 2} ${y + h / 2}) scale(${n(k * 100) / 100 + 0.01}) translate(${-(o.cx || 800)} ${-(o.cy || 600)})">${inner}</g>`);
  return s + beam(x - 16, y - 16, w + 32, 18, W) + beam(x - 16, y + h, w + 32, 20, W) + beam(x - 16, y - 10, 17, h + 24, W) + beam(x + w, y - 10, 17, h + 24, W) + (o.bars === false ? '' : Array.from({ length: o.bars || 1 }, (_, i) => beam(x + w * (i + 1) / ((o.bars || 1) + 1) - 6, y, 12, h, W)).join('') + beam(x, y + h * 0.46, w, 11, W));
}
function roundWindow(cx, cy, r, inner, o = {}) {
  const W = o.wood || '#5f4130', k = r * 2 / 1200;
  return soft(ell(cx + 4, cy + 8, r + 16), '#2b1a12', 0.4, 8) + clip(ell(cx, cy, r), `<g transform="translate(${cx} ${cy}) scale(${n(k * 1000) / 1000 + 0.01}) translate(${-(o.cx || 800)} ${-(o.cy || 600)})">${inner}</g>`) + `<path d="${ell(cx, cy, r + 16)}${ell(cx, cy, r - 3)}" fill-rule="evenodd" fill="${W}"/>` + LN(ell(cx, cy, r + 9), light(W, 0.4), 5, op(0.6) + bl(1)) + LN(ell(cx, cy, r - 1), dark(W, 0.7), 4, op(0.7) + bl(1));
}
// ---------------------------------------------------------------- 火・あかり
const flameShape = (w, h) => `M0 0C${-w} ${-h * 0.06} ${-w * 1.05} ${-h * 0.4} ${-w * 0.5} ${-h * 0.62}C${-w * 0.5} ${-h * 0.46} ${-w * 0.3} ${-h * 0.42} ${-w * 0.22} ${-h * 0.4}C${-w * 0.34} ${-h * 0.72} ${w * 0.02} ${-h * 0.84} ${w * 0.04} ${-h}C${w * 0.3} ${-h * 0.8} ${w * 0.32} ${-h * 0.6} ${w * 0.34} ${-h * 0.46}C${w * 0.46} ${-h * 0.5} ${w * 0.52} ${-h * 0.58} ${w * 0.54} ${-h * 0.66}C${w * 1.0} ${-h * 0.4} ${w * 1.0} ${-h * 0.06} 0 0Z`;
function fire(x, y, s, o = {}) {
  const logs = [-28, -10, 12, 30].map((k, i) => solid(`M${k * 2.3 - 26} ${6 + i % 2 * 5}L${-k * 1.2 - 8} ${-22 + i * 3}L${-k * 1.2 + 6} ${-14 + i * 3}L${k * 2.3 - 10} 16Z`, '#6b4630', { s: 6 })).join('');
  return `<g transform="translate(${x} ${y}) scale(${s})">` + pv('p-glow', 0, -50, `<g data-paint="raw">${P(ell(0, -50, 230, 190), rg([[0, '#ffd070', 0.62], [0.5, '#ff9c40', 0.22], [1, '#ff9c40', 0]]))}</g>`) + `<g>${logs}</g>` + pv('x-flame', 0, 0, solid(flameShape(56, 150), '#f0803a', { s: 14, lo: '#c8442c', hi: '#ffb860', e: 0.1, k: 0.5 })) + pv('x-flame', 0, 0, solid(flameShape(36, 98), '#fcc04c', { s: 9, lo: '#f0903a', hi: '#ffeaa0', e: 0 })) + pv('x-flame', 0, 0, P(flameShape(18, 54), '#fff6c8', bl(1))) + '</g>';
}
// いろり
function irori(x, y, s, o = {}) {
  const w = '#7d583c'; return at(x, y, s, soft(ell(0, 10, 330, 50), '#2b1a12', 0.4, 12) + solid('M-250 -46L250 -46L310 40L-310 40Z', w, { s: 10, in: strands(Array.from({ length: 14 }, (_, i) => [[-280 + i * 40, 20], [-250 + i * 38, 26], [-220 + i * 40, 22]]), 3, dark(w, 0.6), 0.5) }) + solid('M-212 -34L212 -34L252 22L-252 22Z', '#b4aca0', { s: 14, lo: '#5f5a58', in: Array.from({ length: 40 }, (_, i) => { const R = rng(i + 3); return P(ell(R.pm(200), R.in(-28, 16), R.in(5, 18), R.in(2, 6)), R.pick(['#cfc8bc', '#8f8880', '#dcd6cc']), op(0.6)); }).join('') }));
}
// じざいかぎと なべ
function pot(x, y, s, o = {}) {
  return at(x, y, s, (o.hook === false ? '' : P(taper([[0, -1150], [1, -600], [0, -196]], 9, { a: 1, b: 1 }), '#4b3a30') + solid('M-34 -262C-10 -286 20 -280 40 -258C20 -252 0 -244 -34 -262Z', '#8a5c3c', { s: 6 })) + LN('M-78 -96Q0 -270 78 -96', '#3d3836', 7) + solid('M-92 -104C-112 -50 -82 2 -30 6L30 6C82 2 112 -50 92 -104Z', '#524c4c', { s: 17, hi: '#a8a4a4' }) + solid(ell(0, -104, 94, 17), '#3d3836', { s: 6 }) + solid(ell(0, -104, 80, 12), '#e8dcc0', { s: 5 }));
}
function andon(x, y, s, o = {}) {
  const W = '#5a3e2e'; return at(x, y, s, soft(ell(0, -120, 230, 220), '#ffd070', 0.38, 34) + ground(60) + solid('M-52 -214L52 -214L52 -56L-52 -56Z', '#ffe9a0', { s: 12, lo: '#e8a858', in: soft(ell(0, -120, 34, 54), '#fffdf0', 0.95, 12) }) + LN('M0 -214V-56M-52 -160H52M-52 -108H52', W, 4, op(0.7)) + [[-58, -228, 11, 230], [47, -228, 11, 230]].map(q => solid(box(...q), W, { s: 4 })).join('') + solid(box(-62, -222, 124, 11), W, { s: 4 }) + solid(box(-62, -58, 124, 11), W, { s: 4 }));
}
// ちょうちん（ゆれる）
const chochin = (x, y, s, o = {}) => sway(x, y, s, S.lantern(0, 44, 1));

// ---------------------------------------------------------------- 野の物
// すすき
function susuki(x, y, s, o = {}) {
  const R = rng(o.seed || 4), c = o.pal || ['#7a7048', '#a09058', '#c8b478']; let g = '';
  for (let i = 0; i < 13; i++) { const a = R.pm(1), h = R.in(150, 300), tx = a * h * 0.4, ty = -h; g += P(taper([[a * 10, 0], [tx * 0.4, ty * 0.55], [tx, ty]], 5, { a: 0.9, b: 0.4 }), R.pick(c)); if (i % 2 === 0) for (let j = 0; j < 16; j++) { const v = j / 15, px = tx - Math.sign(a || 1) * 2 + a * v * 34, py = ty - 46 + v * 62; g += P(taper([[px - a * 14, py - 8], [px + R.in(6, 14) * Math.sign(a || 1), py + 4], [px + R.in(16, 30) * Math.sign(a || 1), py + 18]], 4), R.pick(o.ear || ['#f3ead2', '#e0d0a8', '#fffaf0']), op(0.9)); } }
  for (let i = 0; i < 16; i++) { const a = R.pm(1), h = R.in(70, 170); g += P(taper([[a * 14, 2], [a * h * 0.3, -h * 0.7], [a * h * 0.9, -h * 0.72]], 6, { a: 0.8, b: 0 }), R.pick(c)); }
  return sway(x, y, s, g);
}
const pets = (seed, k, x, y, w, h) => T.petals(seed, k, x, y, w, h);
// 木のとびら・かべに落ちる光など
const rays = (cx, cy, r, k = 14, c = '#fff3bf', w = 60) => pv('x-rays', cx, cy, `<g data-paint="raw"${bl(8)}>${Array.from({ length: k }, (_, i) => `<path transform="rotate(${n(i * 360 / k)} ${cx} ${cy})" d="M${cx - 8} ${cy}L${cx - w} ${cy - r}L${cx + w} ${cy - r}L${cx + 8} ${cy}Z" fill="${lg([[0, c, 0], [1, c, 0.4]])}"/>`).join('')}</g>`);
const glow = (cx, cy, r, c = ['#fffbe0', '#ffefac', '#ffe48a'], cls = 'x-glow') => pv(cls, cx, cy, `<g data-paint="raw">${P(ell(cx, cy, r), rg([[0, c[0], 0.95], [0.35, c[1], 0.6], [1, c[2], 0]]))}</g>`);

// ---------------------------------------------------------------- よく出る こもの
const koban = (x, y, r = 24, a = 0) => `<g transform="translate(${n(x)} ${n(y)}) rotate(${a})">` + solid(ell(0, 0, r, r * 0.66), '#edb942', { s: r * 0.32, hi: '#fff3b8', lo: '#a8702c', in: [-0.4, 0, 0.4].map(k => LN(`M${n(r * k)} ${n(-r * 0.5)}v${n(r)}`, '#b9802f', 1.8, op(0.6))).join('') + LN(ell(0, 0, r * 0.3, r * 0.2), '#b9802f', 1.8) }) + '</g>';
function onigiri(x, y, s, o = {}) {
  const R = rng(4), d = 'M0 -148C28 -148 44 -118 62 -84L98 -26C110 2 92 12 66 12L-66 12C-92 12 -110 2 -98 -26L-62 -84C-44 -118 -28 -148 0 -148Z';
  return at(x, y, s, (o.shadow === false ? '' : ground(104, 16)) + solid(d, '#fbf7ec', { s: 20, lo: '#b4b0b8', hi: '#ffffff', in: Array.from({ length: 130 }, () => { const a = R.pm(100), b = R.in(-140, 8); return P(ell(a, b, R.in(5, 8), R.in(3, 5)), R.pick(['#ffffff', '#e6e2dc', '#f3eee2']), op(0.6) + ` transform="rotate(${Math.round(R.pm(60))} ${n(a)} ${n(b)})"`); }).join('') + soft(box(-50, -52, 100, 80), '#8f8c98', 0.3, 5) }) + solid('M-44 -56Q0 -48 44 -56L46 14L-46 14Z', '#2f3a34', { s: 10, hi: '#6f8070', in: strands(Array.from({ length: 12 }, () => { const a = R.pm(40), b = R.in(-50, 6); return [[a, b], [a + 8, b + 2], [a + 18, b]]; }), 3, '#566456', 0.6) }));
}
// たわら・かがみもち・たい
function tawara(x, y, s) { const c = '#d3b06a', R = rng(8); return at(x, y, s, ground(110, 16) + solid('M-92 -84L92 -84C108 -60 108 -20 92 2L-92 2C-108 -20 -108 -60 -92 -84Z', c, { s: 18, in: strands(Array.from({ length: 50 }, () => { const a = R.in(-100, 60), b = R.in(-82, 0); return [[a, b], [a + 24, b + R.pm(2)], [a + 48, b]]; }), 3.4, '#a9834a', 0.55) + strands(Array.from({ length: 30 }, () => { const a = R.in(-100, 60), b = R.in(-82, -20); return [[a, b], [a + 20, b], [a + 40, b]]; }), 3, '#f6e0a8', 0.55) }) + [-58, -8, 42].map(k => solid(`M${k} -87Q${k + 10} -40 ${k} 4L${k + 14} 4Q${k + 24} -40 ${k + 14} -87Z`, '#8f6c3c', { s: 4 })).join('') + solid(ell(-92, -41, 15, 42), '#e6cb8c', { s: 8, in: [30, 18].map(r => LN(ell(-92, -41, r * 0.34, r), '#a9834a', 2.4)).join('') })); }
const mochi = (x, y, s) => at(x, y, s, ground(90, 14) + solid('M-86 -40L86 -40L70 0L-70 0Z', '#c99b68', { s: 9 }) + solid(box(-92, -52, 184, 14), '#e0b880', { s: 5 }) + solid('M-74 -54C-86 -88 -40 -102 0 -102C40 -102 86 -88 74 -54Q0 -46 -74 -54Z', '#fbf7ec', { s: 13, lo: '#b4b0b8' }) + solid('M-52 -96C-60 -122 -28 -134 0 -134C28 -134 60 -122 52 -96Q0 -88 -52 -96Z', '#fbf7ec', { s: 11, lo: '#b4b0b8' }) + solid(ell(0, -150, 24, 21), '#f0953a', { s: 10, hi: '#ffd08a' }) + P(taper([[0, -168], [14, -182], [32, -180]], 11), '#5a9148'));

module.exports = { tone, night, dusk, LAMP, sky, moon, twinkles, snowfield, snowfall, snowpine, baretree, snowhouse, SNOWC, beam, room, gloom, shoji, windowBox, roundWindow, flameShape, fire, irori, pot, andon, chochin, susuki, rays, glow, koban, onigiri, tawara, mochi };
