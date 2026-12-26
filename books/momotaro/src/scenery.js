// ももたろう — はいけい（空・山・野原・川・海・家の中・おにがしま）
'use strict';
const K = require('./kit');
const { n, rng, mix, dark, light, smooth, ell, box, blob, taper, P, LN, op, bl, G, at, solid, clip, soft, lg, rg } = K;
const T = require('./things');

// ---------------------------------------------------------------- 空
const SKY = {
  day: [[0, '#5fa6d6'], [0.28, '#8cc4e2'], [0.5, '#bfe0e6'], [0.66, '#f0ecd4'], [1, '#f6e9c8']],
  morning: [[0, '#79b2d8'], [0.25, '#a9cfe2'], [0.45, '#f1e2cf'], [0.62, '#fbd9b2'], [1, '#fbe3bf']],
  eve: [[0, '#8a6f9e'], [0.18, '#c98a9c'], [0.36, '#f0a184'], [0.52, '#fcc585'], [0.68, '#ffe3a6'], [1, '#ffe9bb']],
};
function sky(kind = 'day', o = {}) {
  const R = rng(o.seed || 5); let s = P(box(0, 0, 1600, 1200), lg(SKY[kind]));
  // うすい すじぐも
  const c = kind === 'eve' ? ['#ffd0a0', '#f7a58c', '#b87f9c'] : ['#fffaf0', '#e9f3f3', '#d3e6ee'];
  for (let i = 0; i < 26; i++) { const x = R.in(-200, 1600), y = R.in(20, 560), w = R.in(180, 620), a = R.pm(14); s += soft(taper([[x, y], [x + w * 0.5, y + a - 12], [x + w, y + a]], R.in(8, 34), { a: 0.1, b: 0.05 }), R.pick(c), R.in(0.12, 0.4), R.pick([5, 8, 12])); }
  s += `<rect width="1600" height="640" fill="${c[0]}" filter="url(#n1)" opacity="${kind === 'eve' ? 0.3 : 0.42}"/>`;
  if (o.sun) { const [x, y, r] = o.sun, k = kind === 'eve' ? ['#fff1b8', '#ffd98a'] : ['#fff8d8', '#ffeeb0']; s += soft(ell(x, y, r * 6), k[1], 0.4, 60) + soft(ell(x, y, r * 3), k[1], 0.5, 34) + (o.disc === false ? '' : soft(ell(x, y, r * 1.35), k[0], 0.8, 12) + soft(ell(x, y, r), '#fffdf0', 1, 3)); }
  return s;
}
const birds = (l, c = '#6b7f92') => `<g class="x-bird">` + l.map(p => P(taper([[p[0] - 17 * p[2], p[1] - 3 * p[2]], [p[0] - 8 * p[2], p[1] - 9 * p[2]], [p[0], p[1]]], 4 * p[2]), c) + P(taper([[p[0], p[1]], [p[0] + 9 * p[2], p[1] - 10 * p[2]], [p[0] + 19 * p[2], p[1] - 4 * p[2]]], 4 * p[2]), c)).join('') + '</g>';

// ---------------------------------------------------------------- 山
// 稜線を こまかく でこぼこさせる
function ridge(pts, R, amp, depth = 5) {
  for (let k = 0; k < depth; k++) { const q = [pts[0]]; for (let i = 1; i < pts.length; i++) { const a = pts[i - 1], b = pts[i]; q.push([(a[0] + b[0]) / 2, (a[1] + b[1]) / 2 + R.pm(amp)], b); } pts = q; amp *= 0.52; }
  return pts;
}
const poly = p => 'M' + p.map(q => n(q[0]) + ' ' + n(q[1])).join('L');
/* peaks: [[x,y]…] 稜線の めじるし。base: ふもと、c: 色、mist: ふもとの もやの色 */
function range(peaks, base, c, o = {}) {
  const R = rng(o.seed || 9), p = ridge(peaks, R, o.amp || 22), d = poly(p) + `L${peaks[peaks.length - 1][0]} ${base}L${peaks[0][0]} ${base}Z`; let s = '';
  const top = Math.min(...p.map(q => q[1]));
  // 尾根から ふもとへ：左は日なた、右は日かげ
  for (let i = 0; i < p.length - 1; i += 1) {
    const [x, y] = p[i], h = (base - y); if (h < 20) continue;
    const sl = p[i + 1][1] - y, lit = sl < 0;
    for (let k = 0; k < 2; k++) { const l = h * R.in(0.25, 0.8), dx = (lit ? -1 : 1) * l * R.in(0.2, 0.6), y0 = y + R() * h * 0.45; s += P(taper([[x, y0], [x + dx * 0.45 + R.pm(8), y0 + l * 0.5], [x + dx, y0 + l]], R.in(9, 26), { a: 0.2 }), lit ? light(c, 0.4) : dark(c, 0.34), op(R.in(0.16, 0.42)) + bl(2)); }
  }
  let sn = '';
  if (o.snow) { const y1 = top + (base - top) * 0.34, q = []; for (let x = peaks[0][0]; x <= peaks[peaks.length - 1][0]; x += 16) q.push([x, y1 + R.pm(26) + (Math.round(x / 16) % 2 ? 22 : -16)]); sn = P(poly(q) + `L${peaks[peaks.length - 1][0]} ${top - 60}L${peaks[0][0]} ${top - 60}Z`, '#fbf6ec', op(0.95) + bl(1)); let sh = ''; for (let i = 0; i < p.length - 1; i++) if (p[i + 1][1] > p[i][1] && p[i][1] < y1) sh += P(taper([[p[i][0], p[i][1]], [p[i][0] + 12, p[i][1] + 26], [p[i][0] + 30, p[i][1] + 60]], 15), '#a9b6d2', op(0.5) + bl(1)); sn += sh; }
  const m = o.mist || '#f3ead2';
  return clip(d, P(d, c) + s + sn + P(box(-200, top, 2000, base - top + 4), lg([[0, m, 0], [0.5, m, 0.12], [1, m, o.haze === undefined ? 0.85 : o.haze]])));
}
const FUJI = (x, y, w, h) => [[x - w, y], [x - w * 0.55, y - h * 0.34], [x - w * 0.24, y - h * 0.76], [x - w * 0.09, y - h], [x + w * 0.07, y - h * 0.985], [x + w * 0.25, y - h * 0.74], [x + w * 0.58, y - h * 0.33], [x + w, y]];
// とおくの 木だち
function woods(y, o = {}) {
  const R = rng(o.seed || 6), pal = o.pal || T.LEAF.far, cs = []; let s = '';
  for (let x = (o.x0 || -40); x < (o.x1 || 1640); x += R.in(20, 46) * (o.k || 1)) cs.push([x, y + R.pm(8) - 12 * (o.k || 1), R.in(20, 44) * (o.k || 1)]);
  s += T.foliage(cs, pal, o.seed || 6, { size: 6 * (o.k || 1), den: 0.7 });
  return s + soft(box(-60, y + 6, 1720, 26), o.mist || '#eef0d2', 0.5, 12);
}
// ---------------------------------------------------------------- 野原
const GRASS = { day: ['#4c7f40', '#68a04c', '#8dbd5c', '#b9d777'], far: ['#8fb87a', '#a5c886', '#bcd798', '#d3e4ae'], eve: ['#6b6b3e', '#8f8848', '#b9a456', '#e3c878'], forest: ['#3f6e42', '#588a48', '#79a652', '#a9c868'] };
/* pts: 地面の上のふち。てまえほど 草が 大きく 濃くなる */
function meadow(pts, o = {}) {
  const R = rng(o.seed || 7), pal = GRASS[o.pal || 'day'], top = Math.min(...pts.map(p => p[1])), bot = o.bot || 1210, d = smooth(pts) + `L${pts[pts.length - 1][0]} ${bot}L${pts[0][0]} ${bot}Z`; let s = '';
  const H = bot - top, yOf = x => { for (let i = 1; i < pts.length; i++) if (x <= pts[i][0]) { const a = pts[i - 1], b = pts[i]; return a[1] + (b[1] - a[1]) * (x - a[0]) / (b[0] - a[0]); } return pts[pts.length - 1][1]; };
  for (let i = 0; i < 60; i++) { const v = R(), x = R.in(-60, 1660), y = top + v * H; s += soft(ell(x, y, R.in(80, 260), R.in(8, 14 + v * 30)), pal[Math.floor(R() * 4)], R.in(0.2, 0.45), 12); }
  const k = o.k || 2600, Z = o.z || 1;
  const bl0 = [];
  for (let i = 0; i < k; i++) { const v = Math.pow(R(), 0.8); bl0.push([R.in(-30, 1630), v]); }
  bl0.sort((a, b) => a[1] - b[1]);
  bl0.forEach(q => { const y = yOf(q[0]) + 6 + q[1] * (bot - yOf(q[0])), h = (8 + q[1] * 34) * R.in(0.6, 1.2) * Z, l = R.pm(h * 0.5), t = R() * 0.8 + (1 - q[1]) * 0.25; s += `<path d="M${n(q[0])} ${n(y)}q${n(l * 0.2)} ${n(-h * 0.6)} ${n(l)} ${n(-h)}" stroke="${pal[Math.max(0, Math.min(3, Math.floor(t * 4)))]}" stroke-width="${n((1.6 + q[1] * 3.2) * Z)}" fill="none" stroke-linecap="round"${op(R.in(0.4, 0.85))}/>`; });
  return clip(d, P(d, lg([[0, pal[3]], [0.35, pal[2]], [1, pal[1]]])) + s + soft(d.replace(/Z$/, '') + 'Z', pal[0], 0, 5) + (o.shade === false ? '' : P(box(-60, top + H * 0.55, 1720, H * 0.46), lg([[0, pal[0], 0], [1, pal[0], 0.42]])))) + P(smooth(pts).replace(/^M/, 'M'), 'none');
}
// ちいさな花を ちらす（うごかない・とおくの花）
function specks(k, x0, x1, y0, y1, seed, cols = ['#fbe9ea', '#f4b2bd', '#f7d66e', '#ffffff', '#c9b3e0']) {
  const R = rng(seed), q = []; let s = '';
  for (let i = 0; i < k; i++) q.push([R.in(x0, x1), y0 + Math.pow(R(), 0.8) * (y1 - y0)]);
  q.sort((a, b) => a[1] - b[1]).forEach(p => { const r = 2.4 + (p[1] - 700) / 500 * 6, c = R.pick(cols); s += P(taper([[p[0], p[1] + r * 5], [p[0] + 1, p[1]]].concat([[p[0], p[1]]]), Math.max(1.6, r * 0.4)), '#4f8443'); for (let i = 0; i < 5; i++) { const a = i * 1.257; s += P(ell(p[0] + Math.cos(a) * r, p[1] + Math.sin(a) * r * 0.8, r * 0.75, r * 0.6), i > 1 ? c : dark(c, 0.14)); } s += P(ell(p[0], p[1], r * 0.45), '#eab53e'); });
  return s;
}
function pathway(l, r, o = {}) { // 左右のふち（点の列）
  const R = rng(o.seed || 3), c = o.c || '#dcc294', d = smooth(l) + smooth(r.slice().reverse()).replace(/^M/, 'L') + 'Z', ys = l.map(p => p[1]), y0 = Math.min(...ys), y1 = Math.max(...ys); let s = '';
  for (let i = 0; i < 220; i++) { const v = Math.pow(R(), 0.7), y = y0 + v * (y1 - y0), x = R.in(0, 1600), w = 14 + v * 70; s += soft(taper([[x, y], [x + w / 2, y - 2], [x + w, y]], 2 + v * 8), R.pick(['#c4a576', '#efdcb2', '#b8986c', '#f7e8c6']), R.in(0.3, 0.6), 1); }
  for (let i = 0; i < 36; i++) { const v = Math.pow(R(), 0.6), y = y0 + v * (y1 - y0), x = R.in(0, 1600), q = 2 + v * 8; s += solid(ell(x, y, q * 1.4, q * 0.8), R.pick(['#b9a88c', '#a8a090', '#cdbb9a']), { s: q * 0.6, e: 0.2 }); }
  let ed = ''; const pal = GRASS[o.pal || 'day'];
  [l, r].forEach(e => { for (let i = 0; i < 150; i++) { const u = Math.pow(R(), 0.7) * (e.length - 1), j = Math.min(e.length - 2, Math.floor(u)), f = u - j, x = e[j][0] + (e[j + 1][0] - e[j][0]) * f + R.pm(5), y = e[j][1] + (e[j + 1][1] - e[j][1]) * f, v = (y - y0) / (y1 - y0), h = 5 + v * 26; ed += P(taper([[x, y + 3], [x + R.pm(4), y - h * 0.5], [x + R.pm(h * 0.5), y - h]], 2 + v * 5), R.pick(pal)); } });
  return soft(d, '#6b7a40', 0.4, 5) + clip(d, P(d, c) + s + soft(ell(800, y1, 900, 60), '#a88658', 0.35, 20)) + ed;
}

// ---------------------------------------------------------------- 水
function water(d, y0, y1, o = {}) {
  const R = rng(o.seed || 5), C = o.c || ['#2f7ba6', '#4a9cc0', '#7bbdd2', '#b5dde2', '#f3fbf6'], far = o.far || '#bfe0e2'; let s = '';
  for (let i = 0; i < (o.k || 900); i++) { const v = Math.pow(R(), 0.75), y = y0 + v * (y1 - y0), x = R.in(-80, 1600), w = 24 + v * 190 * R.in(0.4, 1), t = R(); s += P(taper([[x, y], [x + w * 0.3, y - 2 - v * 5], [x + w * 0.7, y + 1 + v * 4], [x + w, y]], 1.6 + v * 11), C[t < 0.28 ? 0 : t < 0.55 ? 1 : t < 0.8 ? 2 : t < 0.95 ? 3 : 4], op(R.in(0.25, 0.65))); }
  return clip(d, P(d, lg([[0, far], [0.25, C[2]], [1, C[0]]])) + s);
}
// 光る みずの すじ（ゆれる）
function glints(k, x0, x1, y0, y1, seed) { const R = rng(seed); let s = ''; for (let i = 0; i < k; i++) { const v = R(), y = Math.round(y0 + v * (y1 - y0)), x = Math.round(R.in(x0, x1)), w = 26 + v * 40; s += `<g class="wv"><g transform="translate(${x} ${y})">${P(taper([[-w, 0], [-w * 0.4, -5], [w * 0.2, 1], [w, -2]], 5 + v * 3), '#fdfdf4', op(0.85))}</g></g>`; } return s; }
function rock(x, y, w, h, seed, c = '#94908c') {
  const R = rng(seed), p = []; for (let i = 0; i <= 9; i++) { const a = Math.PI * (1 + i / 9); p.push([x + Math.cos(a) * w * R.in(0.88, 1.1), y + Math.sin(a) * h * R.in(0.8, 1.12)]); }
  const d = smooth(p) + `Q${x} ${y + h * 0.16} ${n(p[0][0])} ${n(p[0][1])}Z`; let s = '';
  for (let i = 0; i < 14; i++) { const X = x + R.pm(w), Y = y - R() * h; s += P(blob(X, Y, w * R.in(0.12, 0.34), h * R.in(0.08, 0.22), R, 0.3, 7), R.pick([dark(c, 0.35), light(c, 0.35), '#8d9a76']), op(0.4) + bl(2)); }
  return soft(ell(x + 6, y + 2, w * 1.1, h * 0.16), '#2f3d38', 0.4, 5) + solid(d, c, { s: Math.min(w, h) * 0.3, in: s });
}

// ---------------------------------------------------------------- いえの なか
function interior(o = {}) {
  const R = rng(12), W = '#5f4130'; let s = P(box(0, 0, 1600, 1200), lg([[0, '#b98f5e'], [0.5, '#e0bd88'], [1, '#d3aa74']]));
  for (let i = 0; i < 340; i++) { const x = R.in(-40, 1600), y = R.in(0, 780); s += soft(taper([[x, y], [x + 40, y + R.pm(12)], [x + R.in(60, 150), y + R.pm(14)]], R.in(4, 16)), R.pick(['#c49a66', '#f0d3a2', '#a98052', '#e8c794']), R.in(0.18, 0.42), 2); }
  s += soft(ell(1190, 380, 480, 380), '#fff0bf', 0.65, 60);
  // まど：そとの けしき
  const wx = 1010, wy = 190, ww = 380, wh = 330;
  s += clip(box(wx, wy, ww, wh), `<g transform="translate(${wx} ${wy}) scale(0.32)">` + P(box(0, 0, 1200, 1100), lg(SKY.day)) + range(FUJI(520, 700, 520, 330), 760, '#8ba3c0', { snow: true, seed: 3 }) + woods(740, { x1: 1260, k: 2, seed: 3 }) + P(box(0, 740, 1260, 400), '#a5c878') + at(880, 900, 1.25, T.treeArt('sakura', 5)) + '</g>' + soft(box(wx, wy, ww, wh), '#fff4cc', 0.28, 1));
  const beam = (x, y, w, h, c = W) => { let q = ''; for (let i = 0; i < 26; i++) { const v = w > h; const a = R(), b = R(); q += v ? P(taper([[x + a * w, y + b * h], [x + a * w + 70, y + b * h + R.pm(2)], [x + a * w + 150, y + b * h]], 3), R.pick([dark(c, 0.5), light(c, 0.3)]), op(0.5)) : P(taper([[x + b * w, y + a * h], [x + b * w + R.pm(2), y + a * h + 60], [x + b * w, y + a * h + 130]], 3), R.pick([dark(c, 0.5), light(c, 0.3)]), op(0.5)); } return soft(box(x + 5, y + 8, w, h), '#4b3020', 0.4, 8) + solid(box(x, y, w, h), c, { s: 8, in: q }); };
  s += beam(wx - 16, wy - 16, ww + 32, 18) + beam(wx - 16, wy + wh, ww + 32, 20) + beam(wx - 16, wy - 10, 17, wh + 24) + beam(wx + ww, wy - 10, 17, wh + 24) + beam(wx + ww / 2 - 6, wy, 12, wh) + beam(wx, wy + wh * 0.46, ww, 11);
  s += beam(-20, 92, 1640, 44) + beam(176, -20, 50, 800) + beam(1440, -20, 50, 800) + beam(-20, -26, 1640, 50, '#4b3326');
  // たな と どうぐ
  s += beam(290, 372, 440, 20, '#7d583c');
  s += solid('M322 372C306 346 308 304 330 288L400 288C422 304 424 346 408 372Z', '#a8764a', { s: 16, in: P(box(300, 296, 130, 10), '#cfae74') + P(box(300, 352, 130, 9), '#cfae74') });
  s += solid('M456 334C458 362 474 372 492 372C510 372 526 362 528 334Z', '#e9e3d4', { s: 8, in: LN('M458 348Q492 358 526 348', '#5f86a8', 5) }) + solid(ell(492, 334, 36, 7), '#cfc6b4', { s: 4 });
  s += solid('M576 372C552 352 556 312 586 304L650 304C680 312 684 352 660 372Z', '#5b5654', { s: 15, hi: '#a9a4a0', in: '' }) + LN('M582 308Q618 240 654 308', '#4b4644', 9) + solid('M668 336L712 310L716 320L672 354Z', '#5b5654', { s: 5 }) + solid(ell(618, 300, 14, 9), '#4b4644', { s: 4 });
  // ほしがき・みの・かさ
  s += LN('M822 136C824 220 820 320 822 420', '#a98a5c', 4); for (let i = 0; i < 6; i++) s += solid(ell(822 + (i % 2 ? 5 : -5), 186 + i * 44, 20, 21), '#d9763a', { s: 10, hi: '#ffd09a' }) + P(taper([[808, 170 + i * 44], [822, 166 + i * 44], [836, 171 + i * 44]], 7), '#6f7a42');
  s += solid('M18 268Q88 156 158 268Q88 292 18 268Z', '#c9a05e', { s: 12, in: Array.from({ length: 26 }, (_, i) => LN(`M88 180L${16 + i * 5.8} 284`, R.pick(['#8f6c3c', '#ecd292']), 2.4, op(0.6))).join('') });
  let mino = ''; for (let i = 0; i < 260; i++) { const v = R(), x = 88 + R.pm(38 + v * 26), y = 300 + v * 230; mino += LN(`M${n(x)} ${n(y)}l${n((x - 88) * 0.14)} ${n(R.in(30, 70))}`, R.pick(['#8f6c3c', '#b8904e', '#e0c07c', '#a37e46']), R.in(2, 5), op(0.8)); } s += soft(box(40, 310, 110, 260), '#4b3020', 0.35, 12) + mino;
  // たたみ
  s += P(box(0, 772, 1600, 440), lg([[0, '#a89c5e'], [0.3, '#c6ba76'], [1, '#b0a25c']]));
  for (let i = 0; i < 1500; i++) { const v = R(), y = 776 + v * 430, x = R.in(-60, 1600), l = R.in(30, 60 + v * 130); s += LN(`M${n(x)} ${n(y)}h${n(l)}`, R.pick(['#e3d89a', '#9a8f50', '#cfc37e', '#b3a764']), 1 + v * 2.6, op(R.in(0.2, 0.5))); }
  for (const d of ['M0 968H1600', 'M560 772L430 1200', 'M1040 772L1170 1200']) s += LN(d, '#4d6243', 17, op(0.85)) + LN(d, '#8a9a5e', 4, op(0.5) + ' stroke-dasharray="6 14"');
  s += soft('M1010 540L1390 540L1330 1200L560 1200Z', '#fff4c4', 0.34, 20) + soft(box(0, 760, 1600, 26), '#5a4030', 0.55, 8);
  s += P(box(0, 0, 1600, 1200), rg([[0, '#3a2418', 0], [0.62, '#3a2418', 0], [1, '#3a2418', 0.5]], 0.55, 0.52, 0.78));
  return s;
}

// ---------------------------------------------------------------- おにがしま
function crag(pts, c, seed) { // きりたった岩
  const R = rng(seed), p = ridge(pts, R, 16, 4), d = poly(p) + 'Z'; let s = '';
  const xs = pts.map(q => q[0]), ys = pts.map(q => q[1]), x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys);
  for (let i = 0; i < (x1 - x0) / 3; i++) { const x = R.in(x0, x1), y = R.in(y0, y1), l = R.in(30, 120), w = R.in(8, 26), lt = R() < 0.45; s += P(taper([[x, y], [x + (lt ? -7 : 7), y + l * 0.5], [x + (lt ? -4 : 14), y + l]], w, { a: 0.3, b: 0.3 }), lt ? light(c, 0.34) : dark(c, 0.42), op(R.in(0.25, 0.55)) + bl(1)); }
  return solid(d, c, { s: 26, in: s });
}
function gate(x, y, s, open) { // もん（とらがらの ぬの と つの かざり）
  const W = '#7b5038', R = rng(7), pl = (X, Y, w, h) => solid(box(X, Y, w, h), W, { s: 11, in: Array.from({ length: 30 }, () => { const a = X + R() * w, b = Y + R() * h; return P(taper([[a, b], [a + R.pm(3), b + 40], [a, b + 90]], 4), R.pick([dark(W, 0.5), light(W, 0.35)]), op(0.5)); }).join('') });
  let g = soft(ell(0, 4, 330, 26), '#2f2a34', 0.5, 12);
  g += pl(-222, -400, 222, 400) + pl(0, -400, 222, 400) + P(taper([[0, -400], [1, -200], [0, 0]], 8, { a: 1, b: 1 }), '#3d2820');
  for (const yy of [-330, -70]) g += solid(box(-222, yy, 444, 26), '#4c4648', { s: 6, in: Array.from({ length: 9 }, (_, i) => solid(ell(-200 + i * 50, yy + 13, 8), '#c9a45a', { s: 4 })).join('') });
  for (const k of [-1, 1]) g += LN(ell(k * 34, -196, 20), '#c9a45a', 7) + pl(k < 0 ? -270 : 218, -430, 52, 434);
  g += solid('M-352 -432C-250 -444 250 -444 352 -432L300 -520C200 -540 -200 -540 -300 -520Z', '#a34a45', { s: 20, in: Array.from({ length: 24 }, (_, i) => { const u = i / 23 * 2 - 1; return P(taper([[u * 280, -540], [u * 312, -480], [u * 350, -428]], 7), i % 2 ? '#7c3438' : '#cf7262', op(0.6)); }).join('') }) + solid('M-308 -512Q0 -540 308 -512L300 -540Q0 -566 -300 -540Z', '#6f3036', { s: 7 });
  for (const k of [-1, 1]) g += solid(`M${k * 286} -530C${k * 330} -550 ${k * 350} -590 ${k * 340} -632C${k * 306} -614 ${k * 268} -582 ${k * 254} -536Z`, '#f3e2b8', { s: 12, lo: '#a9804e' });
  return at(x, y, s, g);
}
function lantern(x, y, s) { return at(x, y, s, soft(ell(0, 14, 90), '#ffd98a', 0.4, 20) + LN('M0 -44V-20', '#4b3a34', 4) + solid('M-23 -18C-42 4 -42 30 -23 48L23 48C42 30 42 4 23 -18Z', '#e8744f', { s: 11, hi: '#ffe0a0', in: soft(ell(-2, 16, 20, 26), '#ffdf94', 0.8, 5) + [-6, 6, 18, 30].map(v => P(taper([[-40, v], [0, v + 5], [40, v]], 3), '#a8442f', op(0.6))).join('') }) + P(box(-20, -24, 40, 8), '#3d302c') + P(box(-20, 46, 40, 8), '#3d302c')); }
function island(x, y, s, o = {}) {
  const c = o.c || '#7d6f8c'; let g = '';
  g += crag([[-430, 20], [-400, -90], [-330, -150], [-300, -260], [-236, -330], [-190, -470], [-150, -520], [-112, -450], [-60, -380], [30, -340], [120, -380], [166, -460], [206, -530], [250, -470], [292, -330], [350, -250], [380, -130], [440, -70], [470, 20]], c, 5);
  g += crag([[-470, 24], [-430, -50], [-360, -100], [-280, -120], [-220, -90], [-170, -20], [-160, 24]], light(c, 0.12), 8) + crag([[170, 24], [190, -40], [260, -110], [340, -130], [420, -80], [500, -40], [530, 24]], light(c, 0.08), 9);
  g += solid('M-200 26C-190 -34 -90 -56 10 -56C110 -56 190 -34 210 26Z', '#a9966f', { s: 14 });
  if (!o.tiny) { g += gate(4, -42, 0.56) + lantern(-214, -290, 0.72) + lantern(224, -290, 0.72); [[-330, -128, 0.42, 5], [388, -118, 0.4, 8]].forEach(q => { g += at(q[0], q[1], q[2], T.treeArt('pine', q[3])); }); }
  else g += gate(4, -42, 0.56);
  const R = rng(3); for (let i = 0; i < 90; i++) { const u = R.pm(1), X = u * 480, Y = 14 + R.pm(12); g += P(blob(X, Y, R.in(8, 26), R.in(4, 9), R, 0.3, 7), '#fbfdf8', op(R.in(0.4, 0.9)) + bl(1)); }
  return at(x, y, s, soft(ell(20, 40, 540, 40), '#2b5a78', 0.45, 12) + g);
}
function rainbow(cx, cy, r) { const C = ['#ee9a94', '#f4c08a', '#f7e59a', '#b9dba0', '#9fcbe0', '#b9a9d9']; return `<g class="e e-rainbow" opacity="0.8" data-paint="wash">` + C.map((c, i) => `<path d="M${cx - r + i * 25} ${cy}A${r - i * 25} ${r - i * 25} 0 0 1 ${cx + r - i * 25} ${cy}" fill="none" stroke="${c}" stroke-width="30"${op(0.8)}${bl(5)}/>`).join('') + '</g>'; }
const beams = l => l.map(b => `<g class="x-beam" data-paint="raw">${soft(`M${b[0]} -40L${b[0] + b[2]} -40L${b[1] + b[3]} ${b[4]}L${b[1]} ${b[4]}Z`, '#fff6c8', 0.42, 12)}</g>`).join('');
// 画面のふちを ほんのり暗く
const vignette = (c = '#4a3a2a', o = 0.3) => P(box(0, 0, 1600, 1200), rg([[0, c, 0], [0.68, c, 0], [1, c, o]], 0.5, 0.48, 0.76));

module.exports = { sky, birds, range, FUJI, woods, meadow, specks, pathway, water, glints, rock, interior, gate, lantern, island, crag, rainbow, beams, vignette, GRASS };
