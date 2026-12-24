'use strict';
// とうじょうじんぶつ（全ページ共通の見た目）
//  おじいさん: しろい ひげ・はげあたま・あいいろの きもの・きいろの おび
//  おばあさん: しろい まげ・ふじいろの きもの・やまぶきいろの おび
//  かぐやひめ: くろい ひめカット・ももいろの きもの（うすむらさき/わかくさ/しろ の かさね）・きんの みかづきの かみかざり
// 基準点 = 足もと中央。scale 1 で おとな ≒ 380px。
const L = require('./lib');
const { rng, n1, closed, open, blob, blobPts, path, circ, ell, g, tr, stroke, mix, jitter } = L;

const SKIN = { base: '#f6d2b5', light: '#fde8d6', shade: '#e4a98c' };
const SKIN_K = { base: '#fbe2cf', light: '#fff3ea', shade: '#eab8a2' };

function grads(P) {
  if (P._cg) return; P._cg = true;
  P.rg('skin', 0.4, 0.35, 0.7, [[0, SKIN.light], [0.55, SKIN.base], [1, SKIN.shade]]);
  P.rg('skinK', 0.4, 0.35, 0.7, [[0, SKIN_K.light], [0.6, SKIN_K.base], [1, SKIN_K.shade]]);
  P.rg('cheek', 0.5, 0.5, 0.5, [[0, '#ff8f96', 0.6], [0.6, '#ff9aa0', 0.22], [1, '#ffa0a6', 0]]);
  P.lg('ojiK', 0, 0, 0.35, 1, [[0, '#8aa2bd'], [0.45, '#6a84a4'], [1, '#4d6282']]);
  P.lg('obaK', 0, 0, 0.35, 1, [[0, '#c4a2c0'], [0.45, '#a07ba0'], [1, '#7b5880']]);
  P.lg('hime', 0, 0, 0.3, 1, [[0, '#fbc9d3'], [0.4, '#f4a3b6'], [1, '#d97893']]);
  P.lg('himeIn', 0, 0, 0, 1, [[0, '#e7d8f7'], [1, '#b9a0dc']]);
  P.lg('hair', 0, 0, 0.2, 1, [[0, '#4a4359'], [0.35, '#2b2534'], [1, '#1d1924']]);
  P.lg('hairW', 0, 0, 0, 1, [[0, '#ffffff'], [0.6, '#eeeae4'], [1, '#cfc8c0']]);
  P.rg('shadow', 0.5, 0.5, 0.5, [[0, '#2c2440', 0.35], [0.6, '#2c2440', 0.15], [1, '#2c2440', 0]]);
}

// リムライト（横からの光）
function rim(P, l) {
  const k = 'rim' + (l.side > 0 ? 'R' : 'L') + l.color.slice(1);
  P._rim = P._rim || {};
  if (!P._rim[k]) { P._rim[k] = 1; P.lg(k, l.side > 0 ? 0 : 1, 0, l.side > 0 ? 1 : 0, 0, [[0, l.color, 0], [0.68, l.color, 0], [1, l.color, 1]]); }
  return P.url(k);
}
// ───── 顔のパーツ（フィルター外で くっきり・やさしく） ─────
function eyes(P, x, y, sp, kind, sc = 1, o = {}) {
  const ink = '#3a2a26';
  let s = '';
  if (kind === 'smile') {
    for (const sx of [-1, 1]) s += stroke('M' + n1(x + sx * sp - 9 * sc) + ' ' + n1(y + 2 * sc) + 'Q' + n1(x + sx * sp) + ' ' + n1(y - 8 * sc) + ' ' + n1(x + sx * sp + 9 * sc) + ' ' + n1(y + 2 * sc), ink, n1(3.6 * sc), { opacity: 0.85 });
    return s;
  }
  if (kind === 'sad') {
    for (const sx of [-1, 1]) s += stroke('M' + n1(x + sx * sp - 9 * sc) + ' ' + n1(y - 1 * sc) + 'Q' + n1(x + sx * sp) + ' ' + n1(y + 6 * sc) + ' ' + n1(x + sx * sp + 9 * sc) + ' ' + n1(y - 1 * sc), ink, n1(3.4 * sc), { opacity: 0.85 });
    return s;
  }
  // 'dot' / 'big'
  const rx = (kind === 'big' ? 8.5 : 6.5) * sc, ry = (kind === 'big' ? 11 : 8) * sc;
  let e = '';
  for (const sx of [-1, 1]) {
    const cx = x + sx * sp;
    e += ell(cx, y, rx, ry, ink);
    e += circ(cx + rx * 0.3, y - ry * 0.35, rx * 0.38, '#fff', { opacity: 0.95 });
    if (kind === 'big') {
      e += circ(cx - rx * 0.35, y + ry * 0.4, rx * 0.18, '#fff', { opacity: 0.7 });
      e += stroke('M' + n1(cx - sx * rx * 0.2 - rx * 0.9) + ' ' + n1(y - ry * 0.9) + 'Q' + n1(cx) + ' ' + n1(y - ry * 1.45) + ' ' + n1(cx + rx * 1.1 * (sx > 0 ? 1.1 : 0.8) * (sx)) + ' ' + n1(y - ry * 0.85), ink, n1(2.6 * sc), { opacity: 0.75 });
    }
  }
  return g(e, { class: o.blink === false ? undefined : P.cls('blink') });
}
function blinkCss(P) {
  P.style('.$blink{transform-box:fill-box;transform-origin:center;animation:$bl 5.2s infinite}@keyframes $bl{0%,93%,100%{transform:scaleY(1)}96%{transform:scaleY(.1)}}');
}
function cheeks(P, x, y, sp, r) {
  return circ(x - sp, y, r, P.url('cheek')) + circ(x + sp, y, r, P.url('cheek'));
}
function mouth(x, y, kind, sc = 1) {
  const c = '#b85a5a';
  if (kind === 'open') return path('M' + n1(x - 9 * sc) + ' ' + n1(y - 2 * sc) + 'Q' + n1(x) + ' ' + n1(y + 14 * sc) + ' ' + n1(x + 9 * sc) + ' ' + n1(y - 2 * sc) + 'Q' + n1(x) + ' ' + n1(y + 1 * sc) + ' ' + n1(x - 9 * sc) + ' ' + n1(y - 2 * sc) + 'Z', '#c9606a', { opacity: 0.9 });
  if (kind === 'o') return ell(x, y + 2 * sc, 5 * sc, 6.5 * sc, '#b9545e', { opacity: 0.85 });
  if (kind === 'flat') return stroke('M' + n1(x - 6 * sc) + ' ' + n1(y + 2 * sc) + 'Q' + n1(x) + ' ' + n1(y + 1 * sc) + ' ' + n1(x + 6 * sc) + ' ' + n1(y + 2 * sc), c, n1(2.8 * sc), { opacity: 0.8 });
  return stroke('M' + n1(x - 8 * sc) + ' ' + n1(y) + 'Q' + n1(x) + ' ' + n1(y + 8 * sc) + ' ' + n1(x + 8 * sc) + ' ' + n1(y), c, n1(3 * sc), { opacity: 0.85 });
}

// ───── そで（腕）: 肩を原点に、下向き。ang は外へ ひらく角度(度) ─────
function sleeve(P, side, sx, sy, ang, o) {
  // side: -1 = 画面左の腕, 1 = 右
  const len = o.len || 120, w = o.sw || 40, drop = o.drop || 50;
  const rot = side < 0 ? ang : -ang;
  const R = o.R;
  // そで形（ふりそで風に下へ たれる）
  const pts = [[-w * 0.45, -6], [w * 0.55, -4], [w * 0.62, len * 0.6], [w * 0.5, len + 4], [w * 0.1, len + 10], [-w * 0.6, len + drop * 0.5], [-w * 0.9, len * 0.75 + drop * 0.6], [-w * 0.75, len * 0.4]];
  const mir = pts.map(p => [p[0] * (-side), p[1]]);
  let s = path(closed(L.wob(mir, R, 1.5), 0.8), o.fill);
  // そでの かげ
  s += path(closed([[mir[2][0] * 0.4, len * 0.3], mir[2], mir[3], mir[4], [mir[4][0] * 0.5, len * 0.7]], 0.8), '#1c1830', { opacity: 0.12 });
  // そで口の かさね（ひめ）
  if (o.cuffs) {
    let yy = len + 2;
    o.cuffs.forEach((c, i) => { s += ell(0, yy - i * 5, w * 0.5 - i * 2, 7, c, { opacity: 0.95 }); });
  }
  // 手
  const hand = o.hand !== false ? ell(0, len + 14, (o.hr || 13), (o.hr || 13) * 1.1, P.url(o.skinK ? 'skinK' : 'skin')) : '';
  return { s: g(hand + s, { transform: tr(sx, sy, 1, rot) }), hx: sx + Math.sin(-rot * Math.PI / 180) * (len + 14), hy: sy + Math.cos(rot * Math.PI / 180) * (len + 14) };
}

// ───── おとな（おじいさん・おばあさん） ─────
// o: who:'oji'|'oba', arms:[angL, angR], face:{eyes, mouth}, tilt, view:'front'|'back', seated, wave:'L'|'R', tap
function adult(P, x, y, s, o = {}) {
  grads(P); blinkCss(P);
  const R = rng(o.seed || (o.who === 'oji' ? 31 : o.who === 'oba' ? 47 : 59));
  const oji = o.who === 'oji', noble = o.who === 'noble';
  let K = P.url(oji ? 'ojiK' : 'obaK');
  let obiC = oji ? '#d2ae6c' : '#e7bd55';
  let dark = oji ? '#3f5170' : '#664669';
  if (noble) {
    const c = o.color;
    K = P.lg('nob' + c.slice(1), 0, 0, 0.35, 1, [[0, mix(c, '#fff', 0.3)], [0.45, c], [1, mix(c, '#000', 0.3)]]);
    obiC = '#f4ead0'; dark = mix(c, '#000', 0.45);
  }
  const fid = noble ? 'wcs' + (o.fid || 5) : (oji ? 'wcs1' : 'wcs2');
  const seated = !!o.seated;
  const H = seated ? 0.62 : 1;          // からだの高さ
  const neckY = -232 * H, hy = neckY - 62;
  const back = o.view === 'back';
  let body = '';
  // 足もとの かげ
  const sh = ell(0, 0, seated ? 130 : 110, 18, P.url('shadow'));
  // からだ（きもの）
  let bp;
  if (seated) bp = [[-24, neckY - 4], [-66, neckY + 14], [-92, neckY + 70], [-118, -40], [-122, -6], [0, 2], [122, -6], [118, -40], [92, neckY + 70], [66, neckY + 14], [24, neckY - 4]];
  else bp = [[-24, neckY - 4], [-64, neckY + 12], [-80, neckY + 70], [-86, -90], [-98, -12], [-40, -4], [0, -8], [40, -4], [98, -12], [86, -90], [80, neckY + 70], [64, neckY + 12], [24, neckY - 4]];
  bp = L.wob(bp, R, 2);
  body += path(closed(bp, 0.85), K);
  // かげ（右がわ）+ ひかり（左がわ）
  body += path(closed([[20, neckY + 10], [64, neckY + 14], [82, neckY + 80], [92, -40], [96, -12], [40, -6], [36, neckY + 120]], 0.8), dark, { opacity: 0.28 });
  body += path(closed([[-60, neckY + 22], [-72, neckY + 80], [-80, -60], [-66, -50], [-56, neckY + 60]], 0.8), '#fff', { opacity: 0.14 });
  if (!seated) body += stroke('M-30 ' + n1(neckY + 150) + 'Q-40 ' + n1(neckY + 200) + ' -44 -14M34 ' + n1(neckY + 150) + 'Q44 ' + n1(neckY + 190) + ' 50 -14M-60 ' + n1(neckY + 160) + 'Q-70 -60 -78 -16', dark, 5, { opacity: 0.22 });
  if (o.light) body += path(closed(bp, 0.85), rim(P, o.light), { opacity: o.light.op || 0.6 });
  if (!seated) {
    // すそから のぞく足（たび）
    body += ell(-26, -6, 20, 10, '#f4efe4') + ell(26, -6, 20, 10, '#f4efe4');
    body += ell(-26, -10, 22, 6, '#3d2e2a', { opacity: 0.6 });
    body += ell(26, -10, 22, 6, '#3d2e2a', { opacity: 0.6 });
  }
  if (!back) {
    // えり（左前で 右が上）
    body += path('M-24 ' + n1(neckY - 4) + 'L14 ' + n1(neckY + 96 * H) + 'L28 ' + n1(neckY + 84 * H) + 'L-6 ' + n1(neckY - 4) + 'Z', '#f5efe2');
    body += path('M24 ' + n1(neckY - 4) + 'L-12 ' + n1(neckY + 100 * H) + 'L4 ' + n1(neckY + 108 * H) + 'L40 ' + n1(neckY + 4) + 'Z', noble ? mix(o.color, '#000', 0.25) : mix(oji ? '#4d6282' : '#7b5880', '#000', 0.1), { opacity: 0.9 });
  } else {
    body += path('M-26 ' + n1(neckY - 2) + 'Q0 ' + n1(neckY + 16) + ' 26 ' + n1(neckY - 2) + 'L20 ' + n1(neckY + 8) + 'Q0 ' + n1(neckY + 22) + ' -20 ' + n1(neckY + 8) + 'Z', '#f5efe2', { opacity: 0.9 });
  }
  // おび
  const oy = neckY + 110 * H;
  body += path('M' + n1(-80 - (seated ? 10 : 0)) + ' ' + n1(oy) + 'Q0 ' + n1(oy + 10) + ' ' + n1(80 + (seated ? 10 : 0)) + ' ' + n1(oy) + 'L' + n1(82 + (seated ? 12 : 0)) + ' ' + n1(oy + 34) + 'Q0 ' + n1(oy + 44) + ' ' + n1(-82 - (seated ? 12 : 0)) + ' ' + n1(oy + 34) + 'Z', obiC);
  body += stroke('M-78 ' + n1(oy + 16) + 'Q0 ' + n1(oy + 27) + ' 78 ' + n1(oy + 16), '#fff', 3, { opacity: 0.3 });
  if (back && !oji) {
    // おたいこ（せなかの むすび）
    body += path(closed([[-46, oy - 14], [46, oy - 14], [50, oy + 60], [0, oy + 70], [-50, oy + 60]], 0.6), mix(obiC, '#a07020', 0.15));
  }
  // そで（腕）
  const arms = o.arms || [10, 10];
  const sw = { R, fill: K, len: seated ? 95 : 118, sw: noble ? 50 : 44, drop: oji ? 30 : (noble ? 60 : 46), hand: !back || (arms[0] > 60) };
  const aL = sleeve(P, -1, -60, neckY + 16, arms[0], sw);
  const aR = sleeve(P, 1, 60, neckY + 16, arms[1], Object.assign({}, sw, { hand: !back || arms[1] > 60 }));
  const waveCls = P.cls('wave');
  if (o.wave) P.style('.$wave{transform-box:view-box;animation:$wv 1.6s ease-in-out infinite alternate}@keyframes $wv{0%{transform:rotate(-7deg)}100%{transform:rotate(7deg)}}');
  const armL = o.wave === 'L' ? g(aL.s, { class: waveCls, style: 'transform-origin:' + n1(-60) + 'px ' + n1(neckY + 16) + 'px' }) : aL.s;
  const armR = o.wave === 'R' ? g(aR.s, { class: waveCls, style: 'transform-origin:' + n1(60) + 'px ' + n1(neckY + 16) + 'px' }) : aR.s;
  const armsFront = o.armsFront;
  // あたま
  let head = '';
  const tilt = o.tilt || 0;
  // 首
  head += ell(0, neckY - 6, 22, 16, P.url('skin'));
  if (!back) {
    head += ell(-62, hy + 8, 13, 17, P.url('skin')) + ell(62, hy + 8, 13, 17, P.url('skin')); // みみ
    head += path(blob(0, hy, 64, 62, R, 0.03, 12), P.url('skin'));
  }
  if (noble) {
    head += path('M-64 ' + n1(hy) + 'C-66 ' + n1(hy - 50) + ' -30 ' + n1(hy - 68) + ' 0 ' + n1(hy - 66) + 'C30 ' + n1(hy - 68) + ' 66 ' + n1(hy - 50) + ' 64 ' + n1(hy) + 'C50 ' + n1(hy - 30) + ' 20 ' + n1(hy - 40) + ' 0 ' + n1(hy - 38) + 'C-20 ' + n1(hy - 40) + ' -50 ' + n1(hy - 30) + ' -64 ' + n1(hy) + 'Z', P.url('hair'));
    // えぼし
    head += path('M-40 ' + n1(hy - 50) + 'C-46 ' + n1(hy - 110) + ' -20 ' + n1(hy - 170) + ' 20 ' + n1(hy - 180) + 'C30 ' + n1(hy - 150) + ' 44 ' + n1(hy - 100) + ' 42 ' + n1(hy - 50) + 'C20 ' + n1(hy - 60) + ' -20 ' + n1(hy - 60) + ' -40 ' + n1(hy - 50) + 'Z', '#2a2630');
    head += stroke('M-20 ' + n1(hy - 70) + 'C-18 ' + n1(hy - 110) + ' 0 ' + n1(hy - 150) + ' 14 ' + n1(hy - 166), '#5a5466', 4, { opacity: 0.6 });
  } else if (oji) {
    if (back) {
      head += path(blob(0, hy, 64, 62, R, 0.03, 12), P.url('skin'));
      head += path(closed([[-66, hy - 6], [-60, hy + 36], [-30, hy + 56], [30, hy + 56], [60, hy + 36], [66, hy - 6], [40, hy + 20], [0, hy + 26], [-40, hy + 20]], 0.8), P.url('hairW'));
    } else {
      // よこの しらが
      for (const sx of [-1, 1]) head += path(blob(sx * 58, hy - 4, 20, 30, R, 0.18, 8), P.url('hairW'));
      // ひげ
      head += path(closed([[-46, hy + 18], [-40, hy + 62], [-20, hy + 98], [0, hy + 112], [20, hy + 98], [40, hy + 62], [46, hy + 18], [24, hy + 36], [0, hy + 40], [-24, hy + 36]], 0.85), P.url('hairW'));
      head += stroke('M-20 ' + n1(hy + 60) + 'q4 20 10 34M4 ' + n1(hy + 64) + 'q0 22 -2 38M22 ' + n1(hy + 58) + 'q-2 18 -8 30', '#c9c1b6', 2, { opacity: 0.6 });
    }
  } else {
    // おばあさんの かみ
    if (back) {
      head += path(blob(0, hy, 66, 64, R, 0.03, 12), P.url('hairW'));
      head += stroke('M-40 ' + n1(hy - 30) + 'Q-10 ' + n1(hy + 10) + ' -20 ' + n1(hy + 50) + 'M10 ' + n1(hy - 40) + 'Q20 ' + n1(hy + 10) + ' 12 ' + n1(hy + 54) + 'M40 ' + n1(hy - 20) + 'Q30 ' + n1(hy + 20) + ' 34 ' + n1(hy + 46), '#b9b0a8', 2.4, { opacity: 0.5 });
      head += path(blob(0, hy - 64, 34, 26, R, 0.08, 9), P.url('hairW'));
    } else {
      head += path('M-66 ' + n1(hy + 10) + 'C-74 ' + n1(hy - 50) + ' -30 ' + n1(hy - 76) + ' 0 ' + n1(hy - 72) + 'C30 ' + n1(hy - 76) + ' 74 ' + n1(hy - 50) + ' 66 ' + n1(hy + 10) + 'C58 ' + n1(hy - 22) + ' 30 ' + n1(hy - 40) + ' 2 ' + n1(hy - 34) + 'C-30 ' + n1(hy - 40) + ' -58 ' + n1(hy - 22) + ' -66 ' + n1(hy + 10) + 'Z', P.url('hairW'));
      head += path(blob(0, hy - 82, 32, 24, R, 0.08, 9), P.url('hairW'));
      head += stroke('M-30 ' + n1(hy - 60) + 'Q-10 ' + n1(hy - 40) + ' -2 ' + n1(hy - 34) + 'M30 ' + n1(hy - 60) + 'Q10 ' + n1(hy - 40) + ' 2 ' + n1(hy - 34), '#c9c1b6', 2, { opacity: 0.6 });
      head += ell(22, hy - 86, 24, 4, '#9a6a3a', { transform: 'rotate(-18 22 ' + n1(hy - 86) + ')' }) + circ(42, hy - 92, 6, '#e06a6a'); // かんざし
    }
  }
  let face = '';
  if (!back) {
    const f = o.face || {};
    const ey = hy + 2;
    face += cheeks(P, 0, ey + 22, 36, 16);
    // まゆ
    if (noble) {
      face += stroke('M-34 ' + n1(ey - 20) + 'q9 -5 18 -2M34 ' + n1(ey - 20) + 'q-9 -5 -18 -2', '#3a2a26', 3, { opacity: 0.7 });
    } else if (oji) {
      face += path(blob(-24, ey - 22, 15, 7, R, 0.2, 7), '#fbfaf6') + path(blob(24, ey - 22, 15, 7, R, 0.2, 7), '#fbfaf6');
      face += stroke('M-34 ' + n1(ey - 22) + 'q10 -6 20 -2M34 ' + n1(ey - 22) + 'q-10 -6 -20 -2', '#c8c0b4', 1.8, { opacity: 0.7 });
    } else {
      face += stroke('M-32 ' + n1(ey - 20) + 'q8 -5 16 -2M32 ' + n1(ey - 20) + 'q-8 -5 -16 -2', '#9b8f86', 2.6, { opacity: 0.6 });
    }
    face += eyes(P, 0, ey, 24, f.eyes || (noble ? 'dot' : 'smile'), 1);
    face += ell(0, ey + 16, 8, 6, SKIN.shade, { opacity: 0.55 }); // はな
    if (oji) {
      // くちひげ
      face += path(closed([[-2, ey + 22], [-26, ey + 26], [-34, ey + 34], [-14, ey + 34], [0, ey + 28], [14, ey + 34], [34, ey + 34], [26, ey + 26], [2, ey + 22]], 0.6), '#fbfaf6');
      face += mouth(0, ey + 40, f.mouth || 'smile', 0.8);
    } else if (noble) {
      face += mouth(0, ey + 32, f.mouth || 'smile', 1);
    } else {
      face += mouth(0, ey + 32, f.mouth || 'smile', 1);
      face += stroke('M-46 ' + n1(ey + 10) + 'q4 6 10 6M46 ' + n1(ey + 10) + 'q-4 6 -10 6', SKIN.shade, 2, { opacity: 0.6 }); // しわ
    }
    if (f.tear) face += tear(P, 34, ey + 14);
  }
  const headG = g(g(head, { filter: P.F(fid) }) + face, { transform: tilt ? 'rotate(' + tilt + ' 0 ' + n1(neckY) + ')' : undefined });
  const bodyG = g(body, { filter: P.F(fid) });
  const armsG = g(armL + armR, { filter: P.F(fid) });
  const gift = o.gift ? g(o.gift, { transform: tr(0, neckY + 96) }) : '';
  const inner = sh + (armsFront ? bodyG + headG + armsG + gift : armsG + bodyG + headG + gift) + (o.extra || '');
  const breathe = P.cls('br');
  P.style('.$br{transform-box:fill-box;transform-origin:50% 100%;animation:$brt 4s ease-in-out infinite}@keyframes $brt{0%,100%{transform:scale(1,1)}50%{transform:scale(1.008,1.014)}}');
  return g(g(inner, { class: o.still ? undefined : breathe }), { transform: tr(x, y, s) + (o.flip ? ' scale(-1 1)' : ''), class: o.tap ? 'tap' : undefined });
}

function tear(P, x, y) {
  P.style('.$tear{animation:$tr 3s ease-in infinite}@keyframes $tr{0%{opacity:0;transform:translateY(0)}20%{opacity:1}80%{opacity:1;transform:translateY(16px)}100%{opacity:0;transform:translateY(20px)}}');
  return path('M' + n1(x) + ' ' + n1(y) + 'q-6 10 0 14q6 -4 0 -14Z', '#9fd0f2', { class: P.cls('tear'), opacity: 0.9 });
}

// ───── かぐやひめ（おとな） ─────
// o: arms, face:{eyes,mouth}, hagoromo, lookUp, tilt, view
function hime(P, x, y, s, o = {}) {
  grads(P); blinkCss(P);
  const R = rng(o.seed || 77);
  const neckY = -292, hy = neckY - 60;
  const back = o.view === 'back';
  let pink = P.url('hime');
  if (o.robe) { const c = o.robe; pink = P.lg('robe' + c[0].slice(1), 0, 0, 0.3, 1, [[0, c[0]], [0.45, c[1]], [1, c[2]]]); }
  let body = '';
  const sh = ell(0, 0, 150, 20, P.url('shadow'));
  // うしろ髪（ながい）
  let hairBack = path(closed([[-60, hy - 20], [-78, hy + 60], [-96, neckY + 100], [-104, neckY + 200], [-92, -40], [-60, -20], [0, -30], [60, -20], [92, -40], [104, neckY + 200], [96, neckY + 100], [78, hy + 60], [60, hy - 20], [0, hy - 66]], 0.8), P.url('hair'));
  hairBack += stroke('M-50 ' + n1(neckY + 40) + 'Q-66 ' + n1(neckY + 140) + ' -70 -40M50 ' + n1(neckY + 40) + 'Q66 ' + n1(neckY + 140) + ' 70 -40', '#5a5270', 3, { opacity: 0.45 });
  // きもの（すそが ひろがる）
  let bp = [[-24, neckY - 2], [-60, neckY + 14], [-76, neckY + 80], [-96, -80], [-148, -10], [-110, 4], [0, -2], [110, 4], [148, -10], [96, -80], [76, neckY + 80], [60, neckY + 14], [24, neckY - 2]];
  bp = L.wob(bp, R, 2);
  // かさね（すその いろ）
  body += path(closed(bp.map(p => [p[0] * 1.06, p[1] + (p[1] > -100 ? 10 : 0)]), 0.85), '#c7b2e3');
  body += path(closed(bp.map(p => [p[0] * 1.03, p[1] + (p[1] > -100 ? 5 : 0)]), 0.85), '#bfe0b4');
  body += path(closed(bp, 0.85), pink);
  body += path(closed([[22, neckY + 10], [60, neckY + 16], [78, neckY + 90], [100, -70], [140, -14], [60, -6], [34, neckY + 140]], 0.8), '#a24a6e', { opacity: 0.2 });
  body += path(closed([[-56, neckY + 24], [-70, neckY + 90], [-90, -70], [-74, -60], [-52, neckY + 70]], 0.8), '#fff', { opacity: 0.18 });
  if (o.light) body += path(closed(bp, 0.85), rim(P, o.light), { opacity: o.light.op || 0.6 });
  body += stroke('M-34 ' + n1(neckY + 170) + 'Q-50 -90 -70 -16M30 ' + n1(neckY + 170) + 'Q50 -90 76 -14M0 ' + n1(neckY + 180) + 'Q-4 -80 4 -10', '#b8577a', 5, { opacity: 0.2 });
  // もよう（さくらの はな ちらし）
  for (let i = 0; i < 9; i++) {
    const px = (R() - 0.5) * 150, py = neckY + 150 + R() * 210;
    if (py > -20) continue;
    body += flower5(px, py, 7 + R() * 4, '#fff4f6', 0.55);
  }
  if (!back) {
    // えりの かさね
    const cols = ['#ffffff', '#bfe0b4', '#c7b2e3', '#e88aa6'];
    cols.forEach((c, i) => {
      const k = i * 7;
      body += path('M' + n1(-26 - k) + ' ' + n1(neckY - 4) + 'L' + n1(4 - k * 0.2) + ' ' + n1(neckY + 110) + 'L' + n1(12 - k * 0.2) + ' ' + n1(neckY + 104) + 'L' + n1(-18 - k) + ' ' + n1(neckY - 4) + 'Z', c);
      body += path('M' + n1(26 + k) + ' ' + n1(neckY - 4) + 'L' + n1(-4 + k * 0.2) + ' ' + n1(neckY + 110) + 'L' + n1(-12 + k * 0.2) + ' ' + n1(neckY + 104) + 'L' + n1(18 + k) + ' ' + n1(neckY - 4) + 'Z', c);
    });
    // むねの ひも
    body += path('M-48 ' + n1(neckY + 118) + 'Q0 ' + n1(neckY + 128) + ' 48 ' + n1(neckY + 118) + 'L50 ' + n1(neckY + 134) + 'Q0 ' + n1(neckY + 144) + ' -50 ' + n1(neckY + 134) + 'Z', '#c7b2e3');
    body += path(blob(0, neckY + 132, 12, 9, R, 0.1, 7), '#e5c46a');
  }
  // そで
  const arms = o.arms || [12, 12];
  const sOpt = { R, fill: pink, len: 128, sw: 48, drop: 84, cuffs: ['#ffffff', '#bfe0b4', '#c7b2e3'], skinK: true, hr: 12, hand: o.hands !== false };
  const aL = sleeve(P, -1, -56, neckY + 18, arms[0], sOpt);
  const aR = sleeve(P, 1, 56, neckY + 18, arms[1], sOpt);
  P.style('.$wave{transform-box:view-box;animation:$wv 1.6s ease-in-out infinite alternate}@keyframes $wv{0%{transform:rotate(-7deg)}100%{transform:rotate(7deg)}}');
  const armL = o.wave === 'L' ? g(aL.s, { class: P.cls('wave'), style: 'transform-origin:-56px ' + (neckY + 18) + 'px' }) : aL.s;
  const armR = o.wave === 'R' ? g(aR.s, { class: P.cls('wave'), style: 'transform-origin:56px ' + (neckY + 18) + 'px' }) : aR.s;
  // あたま
  let head = ell(0, neckY - 6, 20, 16, P.url('skinK'));
  head += path(blob(0, hy, 60, 60, R, 0.02, 12), P.url('skinK'));
  // まえがみ（ひめカット）+ よこの かみ
  let hair = '';
  if (!back && o.tennin) {
    hair += path('M-64 ' + n1(hy + 6) + 'C-70 ' + n1(hy - 60) + ' -30 ' + n1(hy - 80) + ' 0 ' + n1(hy - 78) + 'C30 ' + n1(hy - 80) + ' 70 ' + n1(hy - 60) + ' 64 ' + n1(hy + 6) + 'C56 ' + n1(hy - 30) + ' 30 ' + n1(hy - 50) + ' 0 ' + n1(hy - 52) + 'C-30 ' + n1(hy - 50) + ' -56 ' + n1(hy - 30) + ' -64 ' + n1(hy + 6) + 'Z', P.url('hair'));
    hair += circ(-34, hy - 86, 22, P.url('hair')) + circ(34, hy - 86, 22, P.url('hair'));
    hair += path('M-60 ' + n1(hy - 100) + 'Q0 ' + n1(hy - 130) + ' 60 ' + n1(hy - 100), 'none', { stroke: '#f6e6a8', 'stroke-width': 5 });
  } else if (!back) {
    hair += path('M-64 ' + n1(hy + 6) + 'C-70 ' + n1(hy - 60) + ' -30 ' + n1(hy - 80) + ' 0 ' + n1(hy - 78) + 'C30 ' + n1(hy - 80) + ' 70 ' + n1(hy - 60) + ' 64 ' + n1(hy + 6) + 'L56 ' + n1(hy - 18) + 'L-56 ' + n1(hy - 18) + 'Z', P.url('hair'));
    hair += path('M-52 ' + n1(hy - 40) + 'Q0 ' + n1(hy - 56) + ' 52 ' + n1(hy - 40) + 'L54 ' + n1(hy - 14) + 'Q0 ' + n1(hy - 20) + ' -54 ' + n1(hy - 14) + 'Z', P.url('hair'));
    for (const sx of [-1, 1]) hair += path('M' + n1(sx * 64) + ' ' + n1(hy - 20) + 'L' + n1(sx * 68) + ' ' + n1(hy + 58) + 'L' + n1(sx * 44) + ' ' + n1(hy + 56) + 'L' + n1(sx * 48) + ' ' + n1(hy - 18) + 'Z', P.url('hair'));
    // つや
    hair += stroke('M-36 ' + n1(hy - 62) + 'Q0 ' + n1(hy - 74) + ' 34 ' + n1(hy - 62), '#8a82a8', 5, { opacity: 0.45 });
  } else {
    hair += path(blob(0, hy - 6, 66, 70, R, 0.03, 12), P.url('hair'));
  }
  // みかづきの かみかざり
  if (!o.tennin) hair += path('M' + n1(-40) + ' ' + n1(hy - 70) + 'a20 20 0 1 0 26 -16a15 15 0 1 1 -26 16Z', '#f2cf6a', { transform: 'rotate(-20 -30 ' + n1(hy - 70) + ')' });
  if (!o.tennin) hair += circ(-10, hy - 66, 4, '#fff6c8') + circ(44, hy - 64, 5, '#f2cf6a');
  if (o.light) hair += path(blob(0, hy - 10, 66, 70, R, 0.03, 12), rim(P, o.light), { opacity: (o.light.op || 0.6) * 0.7 });
  let face = '';
  if (!back) {
    const f = o.face || {};
    const ey = hy + 6;
    face += cheeks(P, 0, ey + 20, 32, 15);
    face += stroke('M-30 ' + n1(ey - 20) + 'q8 -4 15 -1M30 ' + n1(ey - 20) + 'q-8 -4 -15 -1', '#5a4448', 2.2, { opacity: 0.5 });
    face += eyes(P, 0, ey, 22, f.eyes || 'big', 1);
    face += ell(0, ey + 16, 4, 3, SKIN_K.shade, { opacity: 0.6 });
    face += mouth(0, ey + 30, f.mouth || 'smile', 0.85);
    if (f.tear) face += tear(P, 30, ey + 12);
  }
  const fl = P.F('wcs3');
  const headG = g(g(head + hair, { filter: fl }) + face, { transform: o.tilt ? 'rotate(' + o.tilt + ' 0 ' + neckY + ')' : undefined });
  const hago = o.hagoromo ? hagoromo(P, neckY, R) : '';
  P.style('.$br{transform-box:fill-box;transform-origin:50% 100%;animation:$brt 4s ease-in-out infinite}@keyframes $brt{0%,100%{transform:scale(1,1)}50%{transform:scale(1.008,1.014)}}');
  const inner = (o.noShadow ? '' : sh) + (hago ? hago.back : '') + g(hairBack + body, { filter: fl }) + g(armL + armR, { filter: fl }) + headG + (hago ? hago.front : '');
  return g(g(inner, { class: o.still ? undefined : P.cls('br') }), { transform: tr(x, y, s) + (o.flip ? ' scale(-1 1)' : ''), class: o.tap ? 'tap' : undefined });
}
// はごろも（すきとおる ひれ）
function hagoromo(P, neckY, R) {
  const gr = P.lg('hago', 0, 0, 1, 0, [[0, '#fff8e6', 0.2], [0.5, '#fffdf6', 0.75], [1, '#e9f2ff', 0.2]]);
  P.style('.$hg{transform-box:fill-box;transform-origin:50% 0;animation:$hgo 3.5s ease-in-out infinite alternate}@keyframes $hgo{0%{transform:skewX(-4deg)}100%{transform:skewX(5deg)}}');
  const back = path('M-170 ' + n1(neckY + 30) + 'C-120 ' + n1(neckY - 40) + ' 120 ' + n1(neckY - 40) + ' 170 ' + n1(neckY + 30) + 'C200 ' + n1(neckY + 90) + ' 220 ' + n1(neckY + 180) + ' 260 ' + n1(neckY + 230) + 'C200 ' + n1(neckY + 200) + ' 150 ' + n1(neckY + 120) + ' 140 ' + n1(neckY + 50) + 'C80 ' + n1(neckY + 10) + ' -80 ' + n1(neckY + 10) + ' -140 ' + n1(neckY + 50) + 'C-160 ' + n1(neckY + 130) + ' -210 ' + n1(neckY + 210) + ' -270 ' + n1(neckY + 250) + 'C-220 ' + n1(neckY + 180) + ' -200 ' + n1(neckY + 90) + ' -170 ' + n1(neckY + 30) + 'Z', gr, { class: P.cls('hg') });
  const front = path('M-80 ' + n1(neckY + 150) + 'C-20 ' + n1(neckY + 190) + ' 60 ' + n1(neckY + 170) + ' 120 ' + n1(neckY + 140) + 'C150 ' + n1(neckY + 200) + ' 190 ' + n1(neckY + 260) + ' 230 ' + n1(neckY + 290) + 'C170 ' + n1(neckY + 270) + ' 130 ' + n1(neckY + 220) + ' 110 ' + n1(neckY + 170) + 'C50 ' + n1(neckY + 200) + ' -30 ' + n1(neckY + 200) + ' -80 ' + n1(neckY + 150) + 'Z', gr, { opacity: 0.8, class: P.cls('hg') });
  return { back, front };
}
function flower5(x, y, r, c, op) {
  let s = '';
  for (let i = 0; i < 5; i++) {
    const a = i / 5 * 6.283 - 1.57;
    s += ell(x + Math.cos(a) * r * 0.55, y + Math.sin(a) * r * 0.55, r * 0.42, r * 0.32, c, { transform: 'rotate(' + n1(a * 57.3) + ' ' + n1(x + Math.cos(a) * r * 0.55) + ' ' + n1(y + Math.sin(a) * r * 0.55) + ')' });
  }
  return g(s + circ(x, y, r * 0.18, '#f6c65a'), { opacity: op });
}

// ───── かぐやひめ（こども）: 背は おとなの 0.55 くらい ─────
function child(P, x, y, s, o = {}) {
  grads(P); blinkCss(P);
  const R = rng(o.seed || 91);
  const neckY = -150, hy = neckY - 62;
  const pink = P.url('hime');
  let body = ell(0, 0, 80, 12, P.url('shadow'));
  let b = '';
  // うしろ髪（かた まで）
  b += path(closed([[-60, hy - 10], [-66, hy + 60], [-50, neckY + 16], [50, neckY + 16], [66, hy + 60], [60, hy - 10], [0, hy - 66]], 0.8), P.url('hair'));
  let bp = [[-22, neckY - 2], [-50, neckY + 10], [-60, neckY + 70], [-70, -10], [0, -4], [70, -10], [60, neckY + 70], [50, neckY + 10], [22, neckY - 2]];
  b += path(closed(L.wob(bp, R, 1.5), 0.85), pink);
  b += path(closed([[18, neckY + 8], [50, neckY + 12], [62, neckY + 80], [68, -12], [30, -6]], 0.8), '#a24a6e', { opacity: 0.2 });
  b += ell(-22, -4, 14, 8, '#f4efe4') + ell(22, -4, 14, 8, '#f4efe4');
  for (let i = 0; i < 5; i++) b += flower5((R() - 0.5) * 90, neckY + 70 + R() * 70, 6 + R() * 3, '#fff4f6', 0.55);
  b += path('M-20 ' + n1(neckY - 2) + 'L6 ' + n1(neckY + 62) + 'L16 ' + n1(neckY + 56) + 'L-8 ' + n1(neckY - 2) + 'Z', '#fff');
  b += path('M20 ' + n1(neckY - 2) + 'L-8 ' + n1(neckY + 64) + 'L2 ' + n1(neckY + 70) + 'L30 ' + n1(neckY + 4) + 'Z', '#e88aa6');
  // おび（うすむらさき）
  b += path('M-56 ' + n1(neckY + 60) + 'Q0 ' + n1(neckY + 68) + ' 56 ' + n1(neckY + 60) + 'L58 ' + n1(neckY + 84) + 'Q0 ' + n1(neckY + 92) + ' -58 ' + n1(neckY + 84) + 'Z', '#c7b2e3');
  const arms = o.arms || [20, 20];
  const so = { R, fill: pink, len: 66, sw: 30, drop: 34, skinK: true, hr: 10 };
  const aL = sleeve(P, -1, -44, neckY + 12, arms[0], so), aR = sleeve(P, 1, 44, neckY + 12, arms[1], so);
  let head = ell(0, neckY - 4, 16, 12, P.url('skinK')) + path(blob(0, hy, 58, 56, R, 0.02, 12), P.url('skinK'));
  head += path('M-62 ' + n1(hy + 4) + 'C-68 ' + n1(hy - 58) + ' -30 ' + n1(hy - 76) + ' 0 ' + n1(hy - 74) + 'C30 ' + n1(hy - 76) + ' 68 ' + n1(hy - 58) + ' 62 ' + n1(hy + 4) + 'L54 ' + n1(hy - 16) + 'L-54 ' + n1(hy - 16) + 'Z', P.url('hair'));
  head += path('M-50 ' + n1(hy - 38) + 'Q0 ' + n1(hy - 52) + ' 50 ' + n1(hy - 38) + 'L52 ' + n1(hy - 12) + 'Q0 ' + n1(hy - 18) + ' -52 ' + n1(hy - 12) + 'Z', P.url('hair'));
  head += stroke('M-32 ' + n1(hy - 58) + 'Q0 ' + n1(hy - 70) + ' 30 ' + n1(hy - 58), '#8a82a8', 5, { opacity: 0.45 });
  head += path('M-36 ' + n1(hy - 64) + 'a16 16 0 1 0 21 -13a12 12 0 1 1 -21 13Z', '#f2cf6a', { transform: 'rotate(-20 -28 ' + n1(hy - 64) + ')' });
  const f = o.face || {};
  const ey = hy + 6;
  let face = cheeks(P, 0, ey + 20, 30, 15) + eyes(P, 0, ey, 21, f.eyes || 'big', 0.95) + mouth(0, ey + 28, f.mouth || 'open', 0.8);
  const fl = P.F('wcs4');
  const inner = body + g(b, { filter: fl }) + g(aL.s + aR.s, { filter: fl }) + g(g(head, { filter: fl }) + face, { transform: o.tilt ? 'rotate(' + o.tilt + ' 0 ' + neckY + ')' : undefined });
  if (o.hop) P.style('.$hop{animation:$hp 1.4s ease-in-out infinite}@keyframes $hp{0%,100%{transform:translateY(0)}40%{transform:translateY(-22px)}60%{transform:translateY(-22px)}}');
  return g(g(inner, { class: o.hop ? P.cls('hop') : undefined }), { transform: tr(x, y, s) + (o.flip ? ' scale(-1 1)' : ''), class: o.tap ? 'tap' : undefined });
}

// ───── ちいさな かぐやひめ（たけの なか・すわった すがた） 高さ ≒ 150 ─────
function tiny(P, x, y, s, o = {}) {
  grads(P); blinkCss(P);
  const R = rng(o.seed || 13);
  const hy = -112;
  let b = '';
  b += path(closed([[-46, hy - 10], [-52, hy + 44], [52, hy + 44], [46, hy - 10], [0, hy - 54]], 0.8), P.url('hair'));
  b += path(closed([[-20, -66], [-44, -54], [-62, -14], [-58, 4], [0, 8], [58, 4], [62, -14], [44, -54], [20, -66]], 0.8), P.url('hime'));
  b += path(closed([[14, -62], [44, -52], [60, -12], [30, 0]], 0.8), '#a24a6e', { opacity: 0.18 });
  b += path('M-16 -66L4 -28L12 -32L-6 -66Z', '#fff') + path('M16 -66L-6 -26L2 -22L24 -62Z', '#e88aa6');
  b += path('M-44 -36Q0 -30 44 -36L46 -20Q0 -14 -46 -20Z', '#c7b2e3');
  // ひざの上の 手
  b += ell(-16, -22, 10, 8, P.url('skinK')) + ell(16, -22, 10, 8, P.url('skinK'));
  let head = ell(0, -68, 12, 9, P.url('skinK')) + path(blob(0, hy, 44, 42, R, 0.02, 12), P.url('skinK'));
  head += path('M-47 ' + (hy + 4) + 'C-52 ' + (hy - 44) + ' -22 ' + (hy - 58) + ' 0 ' + (hy - 56) + 'C22 ' + (hy - 58) + ' 52 ' + (hy - 44) + ' 47 ' + (hy + 4) + 'L41 ' + (hy - 12) + 'L-41 ' + (hy - 12) + 'Z', P.url('hair'));
  head += path('M-38 ' + (hy - 28) + 'Q0 ' + (hy - 40) + ' 38 ' + (hy - 28) + 'L40 ' + (hy - 9) + 'Q0 ' + (hy - 14) + ' -40 ' + (hy - 9) + 'Z', P.url('hair'));
  head += stroke('M-24 ' + (hy - 44) + 'Q0 ' + (hy - 53) + ' 22 ' + (hy - 44), '#8a82a8', 4, { opacity: 0.45 });
  head += path('M-28 ' + (hy - 48) + 'a12 12 0 1 0 16 -10a9 9 0 1 1 -16 10Z', '#f2cf6a', { transform: 'rotate(-20 -22 ' + (hy - 48) + ')' });
  const ey = hy + 5;
  const face = cheeks(P, 0, ey + 15, 23, 12) + eyes(P, 0, ey, 16, 'big', 0.75) + mouth(0, ey + 21, o.mouth || 'open', 0.65);
  const fl = P.F('wcs4');
  return g(g(b, { filter: fl }) + g(head, { filter: fl }) + face, { transform: tr(x, y, s), class: o.tap ? 'tap' : undefined });
}

// ───── あかちゃん（おくるみ） ─────
function baby(P, x, y, s, o = {}) {
  grads(P); blinkCss(P);
  const R = rng(o.seed || 19);
  let b = path(blob(0, 0, 70, 46, R, 0.06, 10), P.url('hime'));
  b += path(closed([[-60, -10], [0, 30], [60, -10], [40, 30], [-40, 30]], 0.7), '#fff', { opacity: 0.4 });
  b += flower5(-30, 16, 9, '#fff4f6', 0.6) + flower5(26, 22, 8, '#fff4f6', 0.6);
  let head = path(blob(-58, -16, 36, 34, R, 0.02, 10), P.url('skinK'));
  head += path('M-96 -14C-98 -50 -74 -58 -58 -56C-40 -58 -18 -50 -20 -14L-26 -28L-90 -28Z', P.url('hair'));
  const face = cheeks(P, -58, -4, 18, 10) + eyes(P, -58, -14, 12, 'smile', 0.6, { blink: false }) + mouth(-58, 2, 'smile', 0.6);
  const fl = P.F('wcs4');
  return g(g(b + head, { filter: fl }) + face, { transform: tr(x, y, s) + (o.rot ? ' rotate(' + o.rot + ')' : ''), class: o.tap ? 'tap' : undefined });
}

module.exports = { adult, hime, child, tiny, baby, eyes, mouth, cheeks, grads, flower5, SKIN, SKIN_K };
