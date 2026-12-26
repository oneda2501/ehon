// ももたろう — もも・いえ・き・ふね・にぐるま などの もの
'use strict';
const K = require('./kit');
const { n, rng, mix, dark, light, smooth, ell, box, blob, taper, P, LN, op, bl, G, at, solid, clip, soft, fold, ground, lg, rg, e, part, pv } = K;
const { pouch, dango, momoMark } = require('./people');

// ---------------------------------------------------------------- もも
const PD = 'M26 -352C60 -318 174 -280 170 -158C166 -54 96 0 0 0C-96 0 -166 -54 -170 -158C-174 -264 -92 -308 -38 -304C-8 -304 12 -322 26 -352Z';
const HALF = 'M26 -352C12 -322 -8 -304 -38 -304C-92 -308 -174 -264 -170 -158C-166 -54 -96 0 -8 -3C-30 -160 -8 -290 26 -352Z';
function skinOf(seed, half) {
  const R = rng(seed); let s = '';
  // 赤みは 日のあたった がわから ほんのり。うぶ毛の点々
  s += soft(ell(66, -238, 116, 96), '#e2546c', 0.62, 34) + soft(ell(120, -150, 60, 110), '#e8697c', 0.45, 34) + soft(ell(-110, -230, 66, 66), '#ea7f86', 0.4, 34);
  s += soft(ell(-30, -40, 120, 52), '#ffe3a8', 0.75, 34) + soft(ell(-84, -150, 46, 80), '#fff0d2', 0.55, 20);
  for (let i = 0; i < 150; i++) { const x = R.pm(165), y = R.in(-330, -4); s += P(ell(x, y, R.in(1.2, 3), R.in(1, 2.2)), R.pick(['#fff2dc', '#c9405a', '#ffd9b8']), op(R.in(0.15, 0.4))); }
  for (let i = 0; i < 40; i++) { const x = R.in(-20, 150), y = R.in(-320, -140), l = R.in(20, 50); s += P(taper([[x, y], [x + 6 + (x - 20) * 0.06, y + l / 2], [x + (x - 20) * 0.14, y + l]], 5), '#cf3f5b', op(0.08)); }
  return s;
}
function leaves() {
  const lf = (d, c, m) => solid(d, c, { s: 12, in: LN(m, light(c, 0.55), 4, op(0.75)) + bl0(m, c) });
  const bl0 = () => '';
  return P(taper([[-4, -306], [-12, -326], [-26, -344]], 14, { a: 0.9, b: 0.7 }), '#6d4b30') + P(taper([[-3, -310], [-10, -326], [-22, -342]], 4), '#a87c52') +
    lf('M-20 -332C-42 -378 -110 -396 -152 -360C-120 -318 -58 -310 -20 -332Z', '#5f9a4c', 'M-26 -336C-60 -356 -100 -364 -138 -358M-58 -350l-14 -18M-84 -358l-12 -14M-60 -346l-16 12M-88 -354l-14 12') +
    lf('M-14 -324C-46 -330 -104 -312 -124 -272C-82 -256 -34 -280 -14 -324Z', '#7bb35a', 'M-22 -318C-52 -308 -86 -294 -112 -276M-50 -308l-18 -6M-72 -298l-18 -6M-52 -306l-2 16M-76 -296l-2 14');
}
function bigPeach(x, y, s, o = {}) {
  let g = '';
  if (o.glow) g += pv('p-glow', 0, -170, `<g data-paint="raw">${P(ell(0, -170, 330), rg([[0, '#fff3b8', 0.95], [0.5, '#ffe79a', 0.5], [1, '#ffe79a', 0]]))}</g>`);
  if (!o.noShadow) g += pv('x-shadow', 0, 0, ground(158, 24)); // べつの部品にして 表紙の切り絵では はずせるように
  let b = solid(PD, '#f6a9a0', { s: 30, lo: '#a8445c', hi: '#fff1d6', k: 0.62, h: 0.6, in: skinOf(3) +
    P(taper([[26, -356], [-8, -280], [-24, -170], [-8, -2]], 9, { a: 0.8, b: 0.5 }), '#b53c55', op(0.55) + bl(2)) + P(taper([[34, -340], [6, -270], [-10, -170], [4, -6]], 14, { a: 0.4, b: 0.3 }), '#fff0dc', op(0.4) + bl(5)) });
  b += soft(ell(-94, -222, 24, 40), '#fffaf0', 0.55, 8);
  // みずに うかぶ とき：下は 水面で 切れて、水の色が うつる
  if (o.sink) b = clip('M-400 -500H400V-66Q0 -2 -400 -66Z', b + soft('M-190 -84Q0 -20 190 -84L190 20L-190 20Z', '#3f86a8', 0.55, 8));
  g += b + leaves();
  if (o.cut) g += P(taper([[-22, -214], [-32, -160], [-20, -96]], 26), '#fff0a8', op(0.8) + bl(5)) + P(taper([[-22, -206], [-30, -158], [-20, -104]], 9), '#fffbe0');
  if (o.sparkle || o.cut) g += sparkle(-170, -290, 24) + sparkle(182, -160, 19) + sparkle(130, -344, 15) + sparkle(-186, -104, 14);
  return e('bigPeach', x, y, s, o, g);
}
function peachOpen(x, y, s, o = {}) {
  const half = side => {
    const cutD = 'M26 -352C-42 -270 -64 -90 -8 -3C54 -80 78 -262 26 -352Z';
    let g = solid(HALF, '#f6a9a0', { s: 26, lo: '#a8445c', hi: '#fff1d6', k: 0.55, in: skinOf(5) }) +
      solid(cutD, '#fbe3a6', { s: 12, lo: '#dd8a72', hi: '#fffbe6', in: soft(ell(8, -176, 34, 108), '#fff6d4', 0.9, 12) + LN(cutD, '#e0646e', 12, op(0.55) + bl(3)) + soft(ell(6, -166, 20, 58), '#b9694a', 0.75, 5) + [-200, -170, -140].map(v => P(taper([[2, v - 14], [10, v], [4, v + 14]], 4), '#8f4a38', op(0.5))).join('') });
    if (side === 'L') g += leaves();
    return part('p-half p-half-' + side, side === 'L' ? -150 : 150, 0, 1, { flip: side === 'R', rotate: -16 }, g);
  };
  return e('peachOpen', x, y, s, o, pv('p-glow', 0, -170, `<g data-paint="raw">${P(ell(0, -170, 330), rg([[0, '#fff6cc', 0.95], [0.5, '#ffe79a', 0.5], [1, '#ffe79a', 0]]))}</g>`) + at(0, 0, 1, ground(270, 30)) + half('L') + half('R'));
}

// ---------------------------------------------------------------- かざり（きらきら・はなびら・くも）
function sparkle(x, y, r) {
  const q = 0.13, d = `M0 ${-r}Q${r * q} ${-r * q} ${r} 0Q${r * q} ${r * q} 0 ${r}Q${-r * q} ${r * q} ${-r} 0Q${-r * q} ${-r * q} 0 ${-r}Z`;
  return pv('spk', x, y, `<g transform="translate(${n(x)} ${n(y)})" data-paint="raw">${soft(ell(0, 0, r * 0.75), '#ffe9a0', 0.75, 5)}${P(d, '#fff9dc', bl(1))}${P(ell(0, 0, r * 0.2), '#fff')}</g>`);
}
const sparkles = (l) => l.map(p => sparkle(p[0], p[1], p[2])).join('');
function petals(seed, k, x, y, w, h) {
  const R = rng(seed); let s = '';
  for (let i = 0; i < k; i++) {
    const px = Math.round(x + R() * w), py = Math.round(y + R() * h), v = i % 3, r = [21, 25, 18][v];
    s += pv('pet', px, py, `<g transform="translate(${px} ${py}) rotate(${[24, -38, 70][v]}) scale(0.78 1)">` + solid(`M0 ${r}C${-r * 1.25} ${r * 0.5} ${-r * 1.05} ${-r * 0.8} ${-r * 0.22} ${-r}L${-r * 0.02} ${-r * 0.78}L${r * 0.26} ${-r * 0.94}C${r * 0.95} ${-r * 0.6} ${r * 1.0} ${r * 0.6} 0 ${r}Z`, ['#f7c3cd', '#fbdbe0', '#f2aebd'][v], { s: 7, k: 0.35, e: 0.15, in: soft(ell(0, r * 0.8, r * 0.5), '#e27f98', 0.7, 3) }) + '</g>');
  }
  return s;
}
/* くも：かさなった ふくらみ。上は あたたかい白、下は うすむらさきのかげ */
function cloud(x, y, s, o = {}) {
  const R = rng(o.seed || 2), T = o.tint || ['#fffaf0', '#e9eef3', '#b4c3d8'], c = [];
  for (let i = 0; i < 15; i++) { const t = i / 14 * 2 - 1, u = Math.pow(1 - t * t, 0.6); const r = 26 + u * 38 * R.in(0.7, 1.1); c.push([t * 150, 44 - r * 0.78 - u * R() * 34, r]); }
  for (let i = 0; i < 8; i++) c.push([R.pm(96), -34 - R() * 26, R.in(30, 46)]);
  c.push([0, 0, 56], [-70, 10, 42], [70, 10, 42]);
  let g = '';
  c.forEach(q => { g += soft(ell(q[0], q[1] + 9, q[2] * 1.04, q[2] * 0.88), T[2], 0.75, 5); });
  c.forEach(q => { g += soft(ell(q[0], q[1], q[2] * 0.95, q[2] * 0.83), T[1], 0.9, 5); });
  c.forEach(q => { g += soft(ell(q[0] - q[2] * 0.16, q[1] - q[2] * 0.24, q[2] * 0.7, q[2] * 0.56), T[0], 0.95, 5); });
  g += soft(ell(0, 34, 150, 14), T[2], 0.55, 12);
  return e('cloud', x, y, s, { paint: 'wash' }, g);
}

// ---------------------------------------------------------------- き
const LEAF = { round: ['#2f5a3c', '#41763f', '#63984a', '#8dbb59', '#bdd77c'], sakura: ['#b56a86', '#d98aa2', '#eeaebd', '#f8cdd5', '#fff0ee'], far: ['#5f8d70', '#74a07a', '#8bb588', '#a5c896', '#bfd9a8'], pine: ['#1f4a40', '#2c5f49', '#437a54', '#628f5c', '#8aa96c'], eve: ['#4a4a3c', '#6b6340', '#8f7c48', '#b99a56', '#e3bd72'], sakuraEve: ['#9a5670', '#c4728a', '#e2949f', '#f4b8ad', '#ffe0c0'] };
/* 葉のかたまり。まるい まとまりごとに 暗い葉 → 明るい葉 の順で ちらす */
function foliage(cs, pal, seed, o = {}) {
  const R = rng(seed), sz = o.size || 11, den = o.den || 1; let s = '';
  cs.forEach(c => { s += soft(blob(c[0], c[1], c[2] * 0.94, c[2] * 0.86, R), pal[0], 1, 3); });
  const pass = (c, k, col, fx, fy, spread, z) => { for (let i = 0; i < k; i++) { const a = R() * 6.283, q = Math.sqrt(R()) * spread, x = c[0] + fx * c[2] + Math.cos(a) * c[2] * q, y = c[1] + fy * c[2] + Math.sin(a) * c[2] * 0.9 * q, r = sz * R.in(0.6, 1.25) * z; s += `<ellipse cx="${n(x)}" cy="${n(y)}" rx="${n(r)}" ry="${n(r * R.in(0.45, 0.75))}" transform="rotate(${Math.round(R.pm(70))} ${n(x)} ${n(y)})" fill="${col}"${op(R.in(0.7, 1))}/>`; } };
  cs.forEach(c => {
    const A = c[2] * c[2] / (sz * sz) * den;
    pass(c, A * 0.9, pal[0], 0, 0.02, 1.05, 1); pass(c, A * 0.9, pal[1], -0.03, -0.05, 0.98, 1); pass(c, A * 0.75, pal[2], -0.12, -0.16, 0.84, 0.95); pass(c, A * 0.5, pal[3], -0.2, -0.3, 0.66, 0.85); pass(c, A * 0.22, pal[4], -0.26, -0.42, 0.48, 0.75);
  });
  return s;
}
function trunk(h, w, c, seed) {
  const R = rng(seed); let s = '';
  const br = [[[-w * 0.1, -h * 0.55], [-h * 0.18, -h * 0.82], [-h * 0.34, -h * 1.06]], [[w * 0.1, -h * 0.6], [h * 0.16, -h * 0.86], [h * 0.36, -h * 1.02]], [[0, -h * 0.7], [-h * 0.04, -h], [h * 0.04, -h * 1.25]]];
  br.forEach(b => { s += solid(taper(b, w * 0.62, { a: 0.95, b: 0.3 }), c, { s: 8 }); });
  s += solid(`M${-w * 0.95} 4C${-w * 0.5} ${-h * 0.12} ${-w * 0.42} ${-h * 0.4} ${-w * 0.44} ${-h * 0.8}L${w * 0.4} ${-h * 0.82}C${w * 0.36} ${-h * 0.42} ${w * 0.5} ${-h * 0.12} ${w * 1.05} 4Q0 ${w * 0.3} ${-w * 0.95} 4Z`, c, { s: w * 0.42, in: Array.from({ length: 16 }, () => { const x = R.pm(w * 0.5), y = -R() * h * 0.8, l = R.in(20, 60); return P(taper([[x, y], [x + R.pm(5), y + l / 2], [x * 1.2, y + l]], 5), R.pick([dark(c, 0.6), light(c, 0.4)]), op(0.5)); }).join('') });
  return s;
}
function treeArt(kind, seed = 3, o = {}) {
  const pal = LEAF[kind] || LEAF.round, sak = /sakura/.test(kind), R = rng(seed);
  if (kind === 'pine') {
    let s = solid(taper([[-6, 6], [-18, -90], [10, -200], [-4, -320]], 34, { a: 1, b: 0.4 }), '#7a5240', { s: 10 });
    [[-6, -350, 74], [60, -276, 84], [-74, -240, 86], [54, -176, 76]].forEach((c, i) => { s += P(taper([[0, c[1] + 40], [c[0] * 0.6, c[1] + 26], [c[0], c[1] + 8]], 13), '#6d4838') + foliage([[c[0] - c[2] * 0.62, c[1] + 6, c[2] * 0.36], [c[0], c[1] - 6, c[2] * 0.46], [c[0] + c[2] * 0.62, c[1] + 6, c[2] * 0.36]], pal, seed + i, { size: 7 }); });
    return ground(70) + s;
  }
  const cs = sak ? [[-128, -236, 66], [126, -240, 70], [-86, -308, 76], [84, -316, 78], [0, -366, 80], [-10, -276, 78], [-168, -274, 44], [170, -284, 46], [50, -388, 52]] :
    [[-112, -232, 72], [112, -236, 74], [-70, -314, 80], [72, -318, 80], [0, -372, 78], [0, -268, 84], [-140, -282, 46], [142, -290, 46]];
  return ground(120, 20) + trunk(240, 36, sak ? '#6d4a44' : '#7d5a3e', seed) + foliage(cs.map(c => [c[0] + R.pm(10), c[1] + R.pm(10), c[2]]), pal, seed, { size: o.size || (sak ? 9 : 11) });
}
const tree = (x, y, s, o = {}) => o.still ? at(x, y, s, treeArt(o.kind || 'round', o.seed, o)) : e('tree', x, y, s, o, treeArt(o.kind || 'round', o.seed, o));

// くさ・はな（てまえで ゆれる）
function grass(x, y, s, o = {}) {
  const R = rng(o.seed || 4), pal = o.pal || ['#3f7440', '#5a9148', '#7dad54', '#a6c767']; let g = '';
  for (let i = 0; i < 26; i++) { const b = R.pm(44), h = R.in(34, 92) * (1 - Math.abs(b) / 90), l = b * 0.5 + R.pm(16); g += P(taper([[b, 3], [b + l * 0.3, -h * 0.55], [b + l * 1.2, -h]], R.in(6, 10), { a: 0.7, b: 0 }), pal[Math.min(3, Math.floor(i / 7))]); }
  return e('grass', x, y, s, o, g);
}
const flowerHead = (x, y, r, c, core = '#f2bf45') => [0, 1, 2, 3, 4].map(i => { const a = i * 1.257 - 1.4; return solid(ell(x + Math.cos(a) * r, y + Math.sin(a) * r * 0.92, r * 0.78, r * 0.7), c, { s: r * 0.5, e: 0.3, ew: 1.4 }); }).join('') + solid(ell(x, y, r * 0.5, r * 0.46), core, { s: r * 0.3 });
function flower(x, y, s, o = {}) {
  const c = o.color || '#f2a9b8';
  return e('flower', x, y, s, o, P(taper([[0, 0], [-5, -30], [0, -62]], 6, { a: 0.8, b: 0.7 }), '#4f8443') + P(taper([[-1, -14], [16, -36], [34, -38]], 15), '#6fa14e') + P(taper([[-2, -8], [-18, -24], [-30, -22]], 13), '#5a9148') + flowerHead(0, -68, 15, c));
}

// ---------------------------------------------------------------- かやぶきの いえ（基準=土台の中央）
function houseArt(o = {}) {
  const R = rng(o.seed || 21), W = '#6b4a34', eve = o.evening, wall = eve ? '#e2bd8a' : '#ecdcb8';
  let g = soft(ell(10, 6, 370, 34), '#33452f', 0.5, 12);
  g += solid('M-304 -34L304 -34L312 4L-312 4Z', '#a39c90', { s: 10, in: Array.from({ length: 22 }, (_, i) => solid(blob(-296 + i * 28, -14, 17, 14, R), R.pick(['#aca498', '#958e86', '#bbb2a2']), { s: 5 })).join('') });
  // かべ
  g += solid(box(-262, -262, 524, 220), wall, { s: 10, k: 0.4, in: Array.from({ length: 60 }, () => { const x = R.pm(260), y = R.in(-250, -44); return P(taper([[x, y], [x + 14, y + R.pm(5)], [x + 30, y + R.pm(6)]], 4), R.pick(['#c9b083', '#fff3d6', '#b89c70']), op(0.35)); }).join('') });
  // しょうじ（中の あかり）
  const sh = eve ? '#ffd98a' : '#fbf3de';
  g += solid(box(-108, -222, 208, 182), sh, { s: 8, lo: eve ? '#e09a4a' : '#b8a88c', in: soft(ell(0, -130, 80, 60), '#fffbe8', 0.8, 20) + LN('M-56 -222V-40M-4 -222V-40M48 -222V-40M-108 -178H100M-108 -134H100M-108 -90H100', '#9c7450', 4, op(0.85)) }) + P(box(-7, -222, 7, 182), W, op(0.8));
  g += solid(box(146, -212, 92, 66), eve ? '#ffcf78' : '#4b4a44', { s: 7, in: LN('M164 -212V-146M182 -212V-146M200 -212V-146M218 -212V-146', W, 7) }) + LN(box(146, -212, 92, 66), W, 8);
  g += solid(box(-240, -214, 96, 172), '#4a3a32', { s: 10, in: soft(ell(-190, -80, 40, 50), eve ? '#e0924a' : '#7a5c44', 0.8, 12) });
  for (const x of [-262, -132, -118, 104, 128, 250]) g += solid(box(x - 7, -262, 15, 224), W, { s: 5 });
  g += solid(box(-268, -262, 536, 13), W, { s: 5 }) + solid(box(108, -126, 146, 9), W, { s: 4 });
  g += solid('M-306 -52L306 -52L306 -34L-306 -34Z', '#a37a52', { s: 6, in: LN('M-306 -46H306', '#d0a878', 3, op(0.7)) });
  g += soft(box(-270, -262, 540, 44), '#3a2a2c', 0.55, 8);
  // やね：わらを 1本ずつ
  const rf = 'M-352 -222C-300 -290 -246 -370 -200 -446Q0 -482 200 -446C246 -370 300 -290 352 -222Q180 -196 0 -196Q-180 -196 -352 -222Z', S = eve ? ['#8a5c3c', '#b27a48', '#d69c5a', '#f0c47c'] : ['#8c6c3e', '#b08b4e', '#cfab66', '#e8cd8c'];
  let st = '';
  for (let i = 0; i < 1500; i++) {
    const v = Math.sqrt(R()), yy = -462 + v * 262, hw = 192 + v * 164, u = R.pm(1), x = u * hw, l = R.in(24, 52), dx = u * 0.52, lit = (1 - u) * 0.34 + (1 - v) * 0.3 + R() * 0.5;
    st += `<path d="M${n(x)} ${n(yy)}l${n(l * dx + R.pm(3))} ${n(l)}" stroke="${S[Math.max(0, Math.min(3, Math.floor(lit * 4)))]}" stroke-width="${n(R.in(1.6, 4))}" fill="none"${op(R.in(0.45, 0.95))}/>`;
  }
  g += solid(rf, S[1], { s: 30, k: 0.5, in: st + soft('M60 -480L220 -446L360 -200L120 -196Z', '#5b3f3c', 0.28, 20) + [-400, -345, -285].map((yy, i) => soft(`M-400 ${yy}Q0 ${yy + 22} 400 ${yy}L400 ${yy + 9}Q0 ${yy + 32} -400 ${yy + 9}Z`, '#6d4b34', 0.32, 3)).join('') });
  let eg = ''; for (let i = 0; i < 130; i++) { const u = i / 129 * 2 - 1, x = u * 350, y0 = -222 + (1 - u * u) * 25; eg += `<path d="M${n(x)} ${n(y0 - 8)}l${n(R.pm(3) + u * 5)} ${n(R.in(20, 32))}" stroke="${R.pick(S.slice(0, 3))}" stroke-width="5" fill="none"/>`; }
  g += eg + soft('M-346 -212Q0 -176 346 -212L346 -204Q0 -166 -346 -204Z', '#4b342e', 0.5, 3);
  g += solid('M-206 -440Q0 -478 206 -440L190 -474Q0 -512 -190 -474Z', '#76583a', { s: 9, in: Array.from({ length: 60 }, () => { const x = R.pm(200); return `<path d="M${n(x)} -500l${n(x * 0.05)} 60" stroke="${R.pick(['#5a4230', '#95734c', '#a98a5c'])}" stroke-width="4" opacity=".6"/>`; }).join('') });
  for (const x of [-140, -70, 0, 70, 140]) g += solid(`M${x - 9} -462L${x - 15} -512L${x - 3} -516L${x + 7} -466ZM${x + 9} -462L${x + 15} -512L${x + 3} -516L${x - 7} -466Z`, '#8a6644', { s: 4 });
  return g;
}
const house = (x, y, s, o = {}) => at(x, y, s, houseArt(o));
const smoke = (x, y, s) => part('p-smoke', x, y, s, { paint: 'wash' }, soft(taper([[0, 0], [-16, -50], [18, -96], [2, -150], [30, -200]], 42, { a: 0.4, b: 0.5 }), '#fbf6ea', 0.75, 8) + soft(taper([[0, -20], [-10, -60], [22, -110], [8, -160]], 20), '#d8d9dc', 0.6, 5));

// ---------------------------------------------------------------- ふね・にぐるま・つくえ
function planks(c, y0, y1, k, w, R) { let s = ''; for (let i = 0; i < k; i++) { const y = y0 + (y1 - y0) * i / k; s += P(taper([[-w, y], [0, y + 6], [w, y]], 4, { a: 0.8, b: 0.8 }), dark(c, 0.7), op(0.6)); } for (let i = 0; i < 40; i++) { const x = R.pm(w), y = R.in(y0, y1), l = R.in(30, 90); s += P(taper([[x, y], [x + l / 2, y + R.pm(2)], [x + l, y]], 3.4), R.pick([dark(c, 0.5), light(c, 0.45)]), op(0.5)); } return s; }
function boatArt() {
  const c = '#a06c42', R = rng(4);
  return solid('M-250 -92C-236 -74 -210 -70 -190 -70L196 -70C220 -72 244 -86 262 -108C258 -40 206 12 120 14L-116 14C-190 12 -240 -34 -250 -92Z', c, { s: 18, in: planks(c, -48, 20, 3, 250, R) }) +
    solid('M-254 -98C-236 -80 -210 -78 -190 -78L198 -78C222 -80 248 -96 266 -116L268 -98C248 -76 222 -62 198 -62L-190 -62C-214 -62 -240 -68 -254 -84Z', '#c4935f', { s: 7 });
}
const boat = (x, y, s, o = {}) => e('boat', x, y, s, o, boatArt() + (o.oar === false ? '' : solid('M176 -120L190 -124L296 36L280 44Z', '#c4935f', { s: 5 }) + solid('M268 14C286 4 306 30 330 70C326 84 306 86 296 76C280 54 264 34 268 14Z', '#b98050', { s: 7 })));
function treasure() {
  const R = rng(6); let g = '';
  for (let i = 0; i < 9; i++) { const x = -78 + i * 18, y = -78 - (1 - Math.pow((i - 4) / 4.5, 2)) * 34 + R.pm(4); g += solid(ell(x, y, 21, 14), '#edb942', { s: 7, hi: '#fff3b8', lo: '#a8702c', in: LN(ell(x, y, 13, 8), '#b9802f', 2) + LN(`M${n(x - 8)} ${n(y)}h16`, '#b9802f', 2) }); }
  g += solid(ell(-20, -128, 22), '#8fc3d8', { s: 11, hi: '#ffffff' }) + solid(ell(34, -122, 17), '#d98aa2', { s: 9, hi: '#fff' }) + P(taper([[-70, -98], [-90, -128], [-60, -140], [-84, -160]], 11), '#ce5a4c') + P(taper([[-92, -100], [-110, -128]], 9), '#ce5a4c');
  return g + solid('M-118 -80L118 -80L108 2L-108 2Z', '#bf4a3f', { s: 13, in: P(box(-120, -82, 240, 14), '#dcae4e') + P(box(-120, -10, 240, 13), '#dcae4e') + P(box(-70, -82, 13, 90), '#dcae4e') + P(box(57, -82, 13, 90), '#dcae4e') }) + solid(ell(0, -46, 15), '#dcae4e', { s: 7 });
}
function cart(x, y, s, o = {}) {
  const w = '#9c6e46'; let g = ground(210);
  g += at(0, -122, 1, treasure()) + solid('M176 -118L330 -166L333 -154L180 -100Z', w, { s: 5 });
  g += solid('M-188 -132L188 -132L182 -86L-182 -86Z', w, { s: 11, in: planks(w, -118, -80, 2, 190, rng(3)) });
  for (const k of [-110, 110]) {
    let sp = ''; for (let i = 0; i < 6; i++) sp += `<g transform="rotate(${i * 60} ${k} -52)">${solid(box(k - 5, -98, 10, 46), '#b98656', { s: 4 })}</g>`;
    g += pv('p-wheel', k, -52, soft(ell(k, -52, 44), '#3f3028', 0.35, 2) + sp + `<path d="${ell(k, -52, 53)}${ell(k, -52, 39)}" fill-rule="evenodd" fill="#7d5638"/>` + LN(ell(k, -52, 46), '#b98656', 5, op(0.7)) + solid(ell(k, -52, 13), '#6b4a34', { s: 6 }));
  }
  return e('cart', x, y, s, o, g);
}
function table(x, y, s) {
  const w = '#8a5c3c';
  let g = ground(290, 34);
  for (const k of [-1, 1]) g += solid(`M${k * 236} -104L${k * 206} -104L${k * 212} 0L${k * 240} 0Z`, dark(w, 0.2), { s: 8 });
  return at(x, y, s, g + solid('M-262 -132Q0 -140 262 -132L268 -96Q0 -86 -268 -96Z', w, { s: 11, in: planks(w, -128, -96, 2, 270, rng(2)) + P(taper([[-262, -128], [0, -133], [262, -128]], 7), light(w, 0.5), op(0.8)) }));
}
function tub(x, y, s) {
  const w = '#b98656', R = rng(5);
  let st = ''; for (let i = -6; i <= 6; i++) st += P(taper([[i * 21, -96], [i * 19, -40], [i * 17.5, 8]], 4, { a: 0.8, b: 0.8 }), dark(w, 0.7), op(0.6));
  let g = ground(148, 24) + solid('M-134 -98L-112 -4Q0 16 112 -4L134 -98Z', w, { s: 18, in: st + P(taper([[-134, -72], [0, -54], [134, -72]], 11, { a: 1, b: 1 }), '#7a5438') + P(taper([[-124, -28], [0, -10], [124, -28]], 11, { a: 1, b: 1 }), '#7a5438') });
  g += solid(ell(0, -98, 134, 29), '#d0a06e', { s: 7 }) + solid(ell(0, -96, 119, 22), '#7fb6cf', { s: 9, hi: '#e8f7fa' });
  g += solid('M-84 -96C-70 -126 -30 -118 -8 -126C22 -134 40 -110 60 -98C40 -84 -50 -80 -84 -96Z', '#e8a4aa', { s: 9, in: fold([[-60, -98], [-30, -110], [4, -112]], 6, '#a85a68') });
  for (let i = 0; i < 26; i++) { const a = R() * 6.28, r = R.in(4, 11); g += P(ell(Math.cos(a) * 88 * R(), -98 + Math.sin(a) * 14 - r * 0.6, r), '#ffffff', op(R.in(0.5, 0.9))); }
  return e('tub', x, y, s, {}, g);
}
const dangoBag = (x, y, s, o = {}) => e('dangoBag', x, y, s, o, pouch());
function dangoPlate(x, y, s) { return at(x, y, s, ground(80) + solid(ell(0, -8, 78, 18), '#a3764c', { s: 8 }) + solid(ell(0, -13, 66, 12), '#c99b68', { s: 6 }) + [[-34, -30], [0, -28], [34, -30], [-17, -56], [17, -56], [0, -80]].map(p => dango(p[0], p[1], 21)).join('')); }

module.exports = { bigPeach, peachOpen, sparkle, sparkles, petals, cloud, LEAF, foliage, trunk, treeArt, tree, grass, flower, flowerHead, house, houseArt, smoke, boat, boatArt, cart, treasure, table, tub, dangoBag, dangoPlate, planks };
