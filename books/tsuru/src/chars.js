'use strict';
// 登場人物（全ページで同じ見た目）。基準点 = 足もと中央（すわりは おしりの下）、右むき 3/4。
const L = require('./lib');
const { smooth, blob, brush, path, ell, circ, g, n1 } = L;

const PAL = {
  skin: ['#fbe0c8', '#f3c6a4', '#d99f80'],
  cheek: '#f39a95',
  oji: { kimono: ['#6f89b0', '#4a6590', '#2f4568'], vest: ['#c48d57', '#9c6a3e', '#74492a'], obi: '#5d4a3a', hair: ['#ffffff', '#e6e4ee', '#b9b8c9'] },
  oba: { kimono: ['#c595a2', '#9d6b7c', '#6f4656'], vest: null, apron: ['#f1e6cc', '#d9c8a6', '#b29f7e'], obi: '#d3a24f', hair: ['#f4f2f2', '#d8d4da', '#aaa5b4'] },
  musume: { kimono: ['#fbfaf7', '#e5e2ea', '#b7b5ca'], obi: ['#e0625a', '#c3443f', '#8f2e2d'], hair: ['#4a4658', '#2b2734', '#17141d'] },
};

// 立体感のある塗り（グラデーション + 影の重ね）
function grad3(c, name, cols, dir) {
  // dir: 'v' 上明るい / 'd' 左上→右下
  return dir === 'v'
    ? c.lg(name, 0, 0, 0, 1, [[0, cols[0]], [0.55, cols[1]], [1, cols[2]]])
    : c.lg(name, 0, 0, 1, 1, [[0, cols[0]], [0.5, cols[1]], [1, cols[2]]]);
}

// ---------------- 顔 ----------------
// who: 'oji' | 'oba' | 'musume'
function head(c, who, hx, hy, o) {
  o = o || {};
  const r = L.rng(who === 'oji' ? 11 : who === 'oba' ? 22 : 33); // 顔は 毎回 同じ形
  const P = PAL[who];
  const R = who === 'musume' ? 64 : 68;
  const skin = c.rg('skin', 0.38, 0.32, 0.75, [[0, PAL.skin[0]], [0.6, PAL.skin[1]], [1, PAL.skin[2]]]);
  const cheek = c.rg('cheek', 0.5, 0.5, 0.5, [[0, PAL.cheek, 0.75], [1, PAL.cheek, 0]]);
  const fx = hx + 10; // 顔の中心（右むき）
  const ey = hy + (o.up ? -8 : 2);
  let back = '', s = '';
  // 髪（うしろ）
  if (who === 'musume') {
    const hc = grad3(c, 'mhair', P.hair, 'v');
    back += path(smooth([[hx - 62, hy - 20], [hx - 70, hy + 60], [hx - 64, hy + 150], [hx - 40, hy + 220], [hx - 20, hy + 200], [hx - 22, hy + 120], [hx - 10, hy + 40], [hx + 20, hy - 30]], true), hc);
  }
  if (who === 'oba') {
    const hc = grad3(c, 'bhair', P.hair, 'd');
    back += path(blob(hx - 30, hy - 66, 40, 34, r, { jit: 0.08 }), hc); // おだんご
    back += path(blob(hx - 30, hy - 66, 24, 18, r, { jit: 0.1 }), P.hair[2], { opacity: 0.35 });
  }
  // みみ
  s += ell(hx - R * 0.78, hy + 6, 13, 17, PAL.skin[1]);
  s += ell(hx - R * 0.78 + 2, hy + 7, 6, 9, PAL.skin[2], { opacity: 0.5 });
  // かお
  s += path(blob(hx, hy, R, R * 0.96, r, { n: 14, jit: 0.025 }), skin);
  // ほお
  s += ell(fx + 30, hy + 22, 20, 13, cheek);
  s += ell(fx - 26, hy + 22, 17, 12, cheek, { opacity: 0.8 });
  // 髪（まえ）
  if (who === 'oji') {
    const hc = grad3(c, 'jhair', P.hair, 'd');
    // あたまの てっぺんの 光（はげ）
    s += ell(hx - 12, hy - 42, 26, 14, '#fff6ea', { opacity: 0.55 });
    // よこの しろい かみ
    s += path(blob(hx - 56, hy - 14, 24, 30, r, { jit: 0.2 }), hc);
    s += path(blob(hx - 46, hy - 32, 18, 16, r, { jit: 0.2 }), hc);
    for (let i = 0; i < 4; i++) s += path(brush([[hx - 70 + i * 6, hy - 30 + i * 8], [hx - 58 + i * 4, hy - 4 + i * 6]], 4, r), '#a9a8bb', { opacity: 0.45 });
    // まゆ
    s += path(brush([[fx - 32, ey - 24], [fx - 20, ey - 32], [fx - 6, ey - 28]], 10, r, { start: 0.5, end: 0.2 }), '#f7f6fa');
    s += path(brush([[fx + 18, ey - 28], [fx + 32, ey - 32], [fx + 44, ey - 24]], 10, r, { start: 0.2, end: 0.5 }), '#f7f6fa');
    s += path(brush([[fx - 30, ey - 22], [fx - 8, ey - 26]], 3, r), '#a5a3b8', { opacity: 0.55 });
  }
  if (who === 'oba') {
    const hc = grad3(c, 'bhair2', P.hair, 'd');
    s += path(smooth([[hx - R - 2, hy + 4], [hx - R + 4, hy - 40], [hx - 30, hy - R - 4], [hx + 20, hy - R - 2], [hx + R - 8, hy - 34], [hx + R - 2, hy - 14], [hx + 30, hy - 40], [hx - 10, hy - 42], [hx - 44, hy - 26], [hx - 52, hy + 10]], true), hc);
    for (let i = 0; i < 6; i++) s += path(brush([[hx - 50 + i * 16, hy - 58 + Math.abs(i - 2) * 4], [hx - 40 + i * 18, hy - 40 + Math.abs(i - 3) * 2]], 3, r), '#a7a2b2', { opacity: 0.45 });
    s += path(brush([[fx - 30, ey - 24], [fx - 10, ey - 28]], 5, r), '#b6b0bc', { opacity: 0.8 });
    s += path(brush([[fx + 20, ey - 28], [fx + 40, ey - 24]], 5, r), '#b6b0bc', { opacity: 0.8 });
  }
  if (who === 'musume') {
    const hc = grad3(c, 'mhair2', P.hair, 'v');
    s += path(smooth([[hx - R - 4, hy + 30], [hx - R - 2, hy - 30], [hx - 30, hy - R - 8], [hx + 20, hy - R - 6], [hx + R, hy - 30], [hx + R + 4, hy + 10], [hx + 50, hy - 20], [hx + 20, hy - 34], [hx - 4, hy - 20], [hx - 20, hy - 30], [hx - 40, hy - 6], [hx - 46, hy + 30]], true), hc);
    // つや
    s += path(brush([[hx - 40, hy - 46], [hx - 6, hy - 60], [hx + 30, hy - 52]], 7, r), '#7c7a92', { opacity: 0.6 });
    // かみかざり（あかい ひも）
    s += path(brush([[hx - 56, hy + 26], [hx - 66, hy + 36]], 12, r, { start: 1, end: 1 }), PAL.musume.obi[1]);
    s += path(brush([[fx - 30, ey - 26], [fx - 12, ey - 29]], 4, r), '#3a3444', { opacity: 0.7 });
    s += path(brush([[fx + 20, ey - 29], [fx + 38, ey - 26]], 4, r), '#3a3444', { opacity: 0.7 });
  }
  // め
  const eyeC = '#2d2226';
  const ex1 = fx - 18 + (o.look || 0), ex2 = fx + 26 + (o.look || 0);
  const sBeforeEyes = s; s = '';
  const e = o.eyes || 'open';
  if (e === 'close') {
    [ex1, ex2].forEach((x) => { s += path(brush([[x - 10, ey + 2], [x, ey - 5], [x + 10, ey + 2]], 4.5, r, { start: 0.4, end: 0.4 }), eyeC); });
  } else if (e === 'sad') {
    [ex1, ex2].forEach((x) => { s += path(brush([[x - 10, ey - 2], [x, ey + 4], [x + 10, ey - 2]], 4.5, r, { start: 0.4, end: 0.4 }), eyeC); });
  } else {
    const ry = who === 'musume' ? 10 : 8;
    [ex1, ex2].forEach((x, i) => {
      s += ell(x, ey, ry * 0.75, ry, eyeC);
      s += circ(x + 2.5, ey - 3.5, 2.6, '#ffffff', { opacity: 0.95 });
    });
    if (who === 'musume') [ex1, ex2].forEach((x) => { s += path(brush([[x - 10, ey - 9], [x, ey - 12], [x + 9, ey - 9]], 3.5, r), eyeC, { opacity: 0.8 }); });
    if (who !== 'musume') [ex1, ex2].forEach((x) => { s += path(brush([[x - 9, ey + 12], [x + 9, ey + 12]], 2, r), PAL.skin[2], { opacity: 0.6 }); });
  }
  s = sBeforeEyes + (o.blink && e === 'open' ? g(s, { class: o.blink }) : s);
  // はな
  s += ell(fx + 4, hy + 14, who === 'musume' ? 5 : 9, who === 'musume' ? 4 : 7, PAL.skin[2], { opacity: 0.55 });
  s += ell(fx + 2, hy + 11, 3, 2.5, '#fff3ea', { opacity: 0.6 });
  // くち
  const m = o.mouth || 'smile';
  const my = hy + 36;
  if (who === 'oji') {
    // ひげ
    const bc = grad3(c, 'beard', ['#ffffff', '#ecebf2', '#bdbcd0'], 'v');
    s += path(smooth([[fx - 34, my - 8], [fx - 20, my - 14], [fx + 4, my - 12], [fx + 30, my - 16], [fx + 44, my - 6], [fx + 40, my + 20], [fx + 20, my + 44], [fx + 2, my + 52], [fx - 18, my + 40], [fx - 34, my + 18]], true), bc);
    for (let i = 0; i < 5; i++) s += path(brush([[fx - 24 + i * 12, my + 4], [fx - 20 + i * 10, my + 34 - Math.abs(i - 2) * 6]], 3, r), '#b2b1c6', { opacity: 0.5 });
  }
  if (m === 'smile') s += path(brush([[fx - 8, my - 2], [fx + 4, my + 5], [fx + 16, my - 2]], 4.5, r, { start: 0.3, end: 0.3 }), '#9b4b44');
  else if (m === 'oh') s += ell(fx + 4, my + 2, 7, 9, '#9b4b44');
  else if (m === 'open') { s += path(smooth([[fx - 10, my - 3], [fx + 18, my - 3], [fx + 12, my + 10], [fx + 4, my + 13], [fx - 4, my + 9]], true), '#a8504a'); s += ell(fx + 4, my + 7, 6, 3, '#e57f7b'); }
  else if (m === 'flat') s += path(brush([[fx - 6, my + 1], [fx + 14, my + 1]], 3.5, r), '#9b4b44');
  return { back, front: s };
}

// ---------------- 体 ----------------
function sleeve(c, who, sx, sy, hx, hy, fill, o) {
  // 着物の そで（肩→手首）。袖（たもと）が 下に たれる
  const r = L.rng(Math.round(Math.abs(sx * 7 + hy * 3 + hx)) + 99);
  o = o || {};
  const P = PAL[who];
  const dx = hx - sx, dy = hy - sy;
  const w = o.w || 50;
  let s = '';
  const ex = sx + dx * 0.45, ey = sy + dy * 0.45 + 6; // ひじ
  // たもと（ひじ〜手首の 下に たれる ふくろ）
  if (o.drape !== false) {
    const low = Math.max(ey, hy) + (o.drop || 60);
    const wx = hx - dx * 0.1, wy = hy - dy * 0.1;
    const side = hx >= 0 ? 1 : -1;
    let left = Math.min(ex, wx) - 16, right = Math.max(ex, wx) + 16;
    if (right - left < 60) { if (side > 0) right = left + 60; else left = right - 60; }
    const top = Math.min(ey, wy);
    const pts = [[left, top], [right, top - 4], [right + 3, low - 26], [right - 8, low - 6], [right - 26, low], [left + 22, low + 2], [left + 4, low - 8], [left - 3, low - 24]];
    s += path(smooth(pts, true, 0.12), fill);
    // 内がわの かげ・ひだ
    s += path(smooth([[left + 6, (top + low) / 2], [right - 6, (top + low) / 2 + 6], [right - 14, low - 6], [left + 14, low - 4]], true), P.kimono[2], { opacity: 0.3 });
    s += path(brush([[(left + right) / 2, top + 20], [(left + right) / 2 + r.pm(6), low - 10]], 5, r, { start: 0.2, end: 0.5 }), P.kimono[2], { opacity: 0.35 });
    s += path(brush([[left + 10, top + 10], [left + 8, low - 26]], 6, r, { start: 0.2, end: 0.4 }), P.kimono[0], { opacity: 0.45 });
  }
  // 腕
  s += path(brush([[sx, sy], [ex, ey], [hx, hy]], w, r, { start: 0.95, end: 0.78, jit: 0.03 }), fill);
  s += path(brush([[sx, sy - w * 0.3], [ex, ey - w * 0.32]], w * 0.25, r, { start: 0.5, end: 0.3 }), P.kimono[0], { opacity: 0.5 });
  // そでぐち
  s += ell(hx - dx * 0.04, hy - dy * 0.04, w * 0.28, w * 0.36, P.kimono[2], { opacity: 0.8 });
  return s;
}
function hand(c, x, y, rr) {
  const skin = c.rg('hand', 0.4, 0.35, 0.7, [[0, PAL.skin[0]], [1, PAL.skin[1]]]);
  return ell(x, y, rr || 15, (rr || 15) * 0.9, skin);
}

// 人物 ぜんたい
// o.pose: 'stand' | 'sit'   o.arms: { l:[x,y], r:[x,y] }（手の位置・ローカル座標）、o.armFront: { l:bool, r:bool }
function person(c, who, x, y, sc, o) {
  o = o || {};
  const P = PAL[who];
  const r = L.rng(who.length * 17 + 5);
  const sit = o.pose === 'sit';
  const hy = sit ? -250 : who === 'musume' ? -318 : -300;
  const hx = 4 + (o.lean || 0);
  const shY = hy + 72; // 肩
  const kim = grad3(c, who + 'K', P.kimono, 'd');
  const kimV = c.lg(who + 'Kv', 0, 0, 1, 0, [[0, P.kimono[0]], [0.55, P.kimono[1]], [1, P.kimono[2]]]);
  const shade = c.lg('shadeR', 0, 0, 1, 0.3, [[0, '#fff8ea', 0.28], [0.4, '#000000', 0], [1, '#1d1838', 0.45]]);
  let s = '';
  // 足もとの影
  s += ell(10, 0, sit ? 140 : 100, 16, c.rg('footSh', 0.5, 0.5, 0.5, [[0, '#4a4466', 0.35], [1, '#4a4466', 0]]));
  const H = head(c, who, hx, hy, o);
  s += H.back;
  if (o.behind) s += o.behind;
  const armL = (o.arms && o.arms.l) || (sit ? [-30, shY + 120] : [-62, shY + 140]);
  const armR = (o.arms && o.arms.r) || (sit ? [50, shY + 128] : [64, shY + 136]);
  const af = o.armFront || {};
  // うしろの腕
  if (!af.l) s += sleeve(c, who, hx - 50, shY + 18, armL[0], armL[1], kimV, { drop: o.dropL }) + hand(c, armL[0], armL[1] + 4);
  // 胴体
  let body;
  if (!sit) {
    body = [[hx - 30, shY - 6], [hx - 66, shY + 18], [hx - 78, shY + 110], [-92, -60], [-98, -16], [-40, -6], [30, -6], [96, -14], [90, -70], [hx + 80, shY + 110], [hx + 66, shY + 16], [hx + 30, shY - 6]];
  } else {
    body = [[hx - 30, shY - 6], [hx - 64, shY + 18], [hx - 82, shY + 100], [-116, -40], [-110, -4], [0, 4], [120, 2], [146, -26], [120, -64], [hx + 76, shY + 96], [hx + 64, shY + 16], [hx + 30, shY - 6]];
  }
  s += path(smooth(body, true), kim);
  s += path(smooth(body, true), shade);
  // 筆の はけ目（体の形で クリップ）
  const cid = c.P + 'cl' + (c._clip = (c._clip || 0) + 1);
  c.defs.push('<clipPath id="' + cid + '"><path d="' + smooth(body, true) + '"/></clipPath>');
  let tex = '';
  for (let i = 0; i < 14; i++) {
    const x0 = r.range(-110, 110), y0 = r.range(shY, -10);
    tex += path(brush([[x0, y0], [x0 + r.range(20, 60), y0 + r.range(40, 120)]], r.range(10, 26), r, { start: 0.3, end: 0.2 }), r.pick([P.kimono[0], P.kimono[2], P.kimono[1]]), { opacity: n1(r.range(0.15, 0.4)) });
  }
  if (who === 'musume') for (let i = 0; i < 16; i++) {
    const x0 = r.range(-100, 100), y0 = r.range(shY + 40, -20), a = r.range(-0.5, 0.5);
    tex += path(brush([[x0, y0], [x0 + Math.sin(a) * 18, y0 + Math.cos(a) * 18], [x0 + Math.sin(a) * 34, y0 + Math.cos(a) * 34]], 9, r, { start: 0.5, end: 0.1 }), r.pick(['#d9cde8', '#cfdcf0', '#f0d6dc']), { opacity: 0.7 });
  }
  s += g(tex, { 'clip-path': 'url(#' + cid + ')' });
  // しわ・はけ目
  for (let i = 0; i < 4; i++) {
    const xx = -50 + i * 34 + r.pm(8);
    s += path(brush([[xx, shY + 70 + r.pm(10)], [xx + r.pm(10), sit ? -30 : -40]], r.range(4, 8), r, { start: 0.1, end: 0.4 }), P.kimono[2], { opacity: n1(r.range(0.15, 0.3)) });
  }
  // 足（立ち）
  if (!sit) {
    s += ell(-30, -6, 28, 12, '#4b3a30');
    s += ell(36, -6, 30, 12, '#4b3a30');
    s += ell(-24, -10, 14, 5, '#f4efe6', { opacity: 0.7 });
    s += ell(42, -10, 14, 5, '#f4efe6', { opacity: 0.7 });
  }
  // おばあさんの まえかけ
  if (who === 'oba') {
    const ap = grad3(c, 'apron', P.apron, 'v');
    const top = shY + 92;
    s += path(smooth(sit ? [[hx - 50, top], [hx + 56, top], [hx + 80, -40], [hx + 40, -6], [hx - 60, -10], [hx - 66, -50]] : [[hx - 52, top], [hx + 58, top], [hx + 68, -34], [hx + 4, -24], [hx - 62, -30]], true), ap);
    for (let i = 0; i < 3; i++) s += path(brush([[hx - 26 + i * 30, top + 14], [hx - 30 + i * 34, sit ? -24 : -40]], 4, r), P.apron[2], { opacity: 0.3 });
  }
  // えり（白い したぎ + 着物の えり）
  s += path(smooth([[hx - 28, shY - 4], [hx + 2, shY + 54], [hx + 32, shY - 4], [hx + 14, shY - 6], [hx + 2, shY + 30], [hx - 12, shY - 6]], true), '#f6f2ea');
  s += path(brush([[hx - 34, shY - 2], [hx + 2, shY + 74], [hx + 18, shY + 92]], 15, r, { start: 0.8, end: 0.6 }), P.kimono[2], { opacity: 0.85 });
  s += path(brush([[hx + 36, shY - 2], [hx + 8, shY + 60]], 13, r, { start: 0.8, end: 0.6 }), P.kimono[2], { opacity: 0.75 });
  // おじいさんの ちゃんちゃんこ
  if (who === 'oji') {
    const vest = grad3(c, 'vest', P.vest, 'd');
    s += path(smooth([[hx - 40, shY - 2], [hx - 70, shY + 22], [hx - 80, shY + 140], [hx - 20, shY + 152], [hx - 10, shY + 70], [hx - 26, shY + 10]], true), vest);
    s += path(smooth([[hx + 40, shY - 2], [hx + 22, shY + 20], [hx + 22, shY + 70], [hx + 40, shY + 150], [hx + 84, shY + 138], [hx + 72, shY + 22]], true), vest);
    s += path(smooth([[hx - 80, shY + 140], [hx - 20, shY + 152], [hx - 20, shY + 140], [hx - 78, shY + 128]], true), P.vest[2], { opacity: 0.5 });
    for (let i = 0; i < 3; i++) s += path(brush([[hx - 60 + i * 12, shY + 40], [hx - 62 + i * 14, shY + 130]], 3, r), P.vest[2], { opacity: 0.35 });
  }
  // おび
  const obiY = shY + (sit ? 92 : 104);
  const obiC = who === 'musume' ? grad3(c, 'mobi', P.obi, 'v') : P.obi;
  if (who !== 'oba' || true) s += path(smooth([[hx - 72, obiY - 14], [hx + 76, obiY - 16], [hx + 80, obiY + 18], [hx - 74, obiY + 20]], true, 0.08), obiC, { opacity: who === 'oji' ? 0.95 : 1 });
  if (who === 'musume') {
    s += path(brush([[hx - 70, obiY - 2], [hx + 76, obiY - 4]], 4, r), '#f6c36a', { opacity: 0.8 });
  }
  // まえの腕
  if (!af.r) s += sleeve(c, who, hx + 52, shY + 18, armR[0], armR[1], kimV, { drop: o.dropR }) + hand(c, armR[0], armR[1] + 4);
  if (af.l) s += sleeve(c, who, hx - 50, shY + 18, armL[0], armL[1], kimV, { drop: o.dropL }) + hand(c, armL[0], armL[1] + 4);
  if (af.r) { const arm = sleeve(c, who, hx + 52, shY + 18, armR[0], armR[1], kimV, { drop: o.dropR, drape: o.drapeR }) + hand(c, armR[0], armR[1] + 4); s += o.armCls ? g(arm, { class: o.armCls, style: 'transform-origin:' + (hx + 52) + 'px ' + (shY + 18) + 'px' }) : arm; }
  // 首 + 頭
  s += ell(hx + 4, shY - 10, 24, 18, PAL.skin[1]);
  const headG = g(H.front, Object.assign({ filter: c.f('soft') }, o.headTilt ? { transform: 'rotate(' + o.headTilt + ' ' + hx + ' ' + (hy + 50) + ')' } : {}));
  const bodyG = g(s, { filter: c.f('wco') });
  let all = bodyG + (o.headClass ? g(headG, { class: o.headClass }) : headG);
  if (o.extra) all += o.extra;
  const tf = 'translate(' + n1(x) + ' ' + n1(y) + ') scale(' + (o.flip ? -sc : sc) + ' ' + sc + ')';
  return g(g(all, o.cls ? { class: o.cls } : null), { transform: tf });
}

// ---------------- つる ----------------
// pose: 'stand' | 'trap' | 'fly' | 'open'（立って つばさを ひろげる）
// 基準 = 足もと中央（fly は 胴の中心）。右むき。
function crane(c, x, y, sc, o) {
  o = o || {};
  const r = L.rng(o.seed || 4242);
  const W = c.lg('crW', 0, 0, 0.3, 1, [[0, '#ffffff'], [0.55, '#f2f1f4'], [1, '#c9cadb']]);
  const WS = '#aeb3cc';
  const BK = c.lg('crB', 0, 0, 0, 1, [[0, '#3d3c48'], [1, '#18171d']]);
  const red = c.rg('crRed', 0.4, 0.4, 0.6, [[0, '#f06a5c'], [1, '#c8352f']]);
  const BEAK = c.lg('crBeak', 0, 0, 1, 0, [[0, '#9a9a84'], [1, '#c9c6aa']]);
  const LEG = '#4a4851';
  const pose = o.pose || 'stand';
  let s = '';

  const rot = (pt, ox, oy, a, my) => { const ca = Math.cos(a), sa = Math.sin(a); const px = pt[0], py = my ? -pt[1] : pt[1]; return [ox + px * ca - py * sa, oy + px * sa + py * ca]; };

  // 翼（肩 ox,oy から 角度 a へ のびる）。my=true で うらがえし
  function wing(ox, oy, a, len, my, o2) {
    o2 = o2 || {};
    const T = (p) => rot([p[0] * len, p[1] * len], ox, oy, a, my);
    let q = '';
    // 翼の 面
    q += path(smooth([T([0, -0.05]), T([0.3, -0.1]), T([0.55, -0.1]), T([0.75, -0.06]), T([0.9, 0.0]), T([0.84, 0.1]), T([0.6, 0.19]), T([0.35, 0.24]), T([0.1, 0.26]), T([-0.03, 0.15])], true), W);
    // 初列風切（白い ゆび）
    for (let i = 0; i < 6; i++) {
      const sx0 = 0.6 + i * 0.05, sy0 = 0.0 + i * 0.028;
      const ang = -0.12 + i * 0.13;
      const fl = 0.34 - i * 0.03;
      q += path(brush([T([sx0, sy0]), T([sx0 + Math.cos(ang) * fl * 0.5, sy0 + Math.sin(ang) * fl * 0.5]), T([sx0 + Math.cos(ang + 0.08) * fl, sy0 + Math.sin(ang + 0.08) * fl])], len * 0.07, r, { start: 0.9, end: 0.3 }), i % 2 ? '#f7f6f9' : '#e4e4ee');
    }
    // 雨おおいの 羽の すじ
    for (let row = 0; row < 2; row++) for (let i = 0; i < 6; i++) {
      const t = 0.06 + i * 0.09 + row * 0.03;
      q += path(brush([T([t, 0.02 + row * 0.09]), T([t - 0.015, 0.1 + row * 0.09])], len * 0.045, r, { start: 0.6, end: 0.2 }), WS, { opacity: 0.38 });
    }
    // かげ（うしろの ふち）
    q += path(smooth([T([0.02, 0.14]), T([0.35, 0.18]), T([0.62, 0.15]), T([0.5, 0.22]), T([0.2, 0.26])], true), WS, { opacity: o2.shade || 0.35 });
    // 黒い 風切り羽（うしろの ふち）: 長さ・向きを すこしずつ かえる
    for (let i = 0; i < 10; i++) {
      const t = 0.03 + i * 0.058 + r.pm(0.01);
      const ln = 0.2 + Math.sin((i / 9) * Math.PI) * 0.09 + r.pm(0.02);
      const lean = -0.05 - i * 0.012;
      q += path(brush([T([t + 0.01, 0.13]), T([t + lean * 0.5, 0.13 + ln * 0.55]), T([t + lean, 0.13 + ln])], len * (0.085 + r.pm(0.01)), r, { start: 0.7, end: 0.08 }), BK, { opacity: n1(0.85 + r() * 0.15) });
    }
    for (let i = 0; i < 5; i++) {
      const t = 0.08 + i * 0.1;
      q += path(brush([T([t, 0.17]), T([t - 0.03, 0.28])], len * 0.018, r, { start: 0.3, end: 0.1 }), '#7c7c92', { opacity: 0.5 });
    }
    return q;
  }
  function neckHead(bx, by, hx, hy, ha, bend, look) {
    let q = '';
    const mx = (bx + hx) / 2 + bend, my = (by + hy) / 2;
    const pts = [[bx, by], [mx, my], [hx - 4, hy + 10]];
    q += path(brush(pts, 34, r, { start: 1.1, end: 0.6, jit: 0.02 }), W);
    // 黒い 首（上 2/3）
    const C2 = L.resample(pts, 9);
    q += path(brush(C2.slice(3), 30, r, { start: 0.4, end: 0.7, jit: 0.02 }), BK);
    // うなじの 白い すじ
    const back = C2.slice(4).map((p, i) => [p[0] - 7 + i * 0.5, p[1] + 2]);
    q += path(brush(back, 9, r, { start: 0.2, end: 0.8 }), '#f4f3f6', { opacity: 0.95 });
    // 頭
    const T = (p) => rot(p, hx, hy, ha, false);
    q += path(smooth([T([-24, 0]), T([-16, -16]), T([2, -20]), T([20, -12]), T([26, 4]), T([8, 14]), T([-14, 14])], true), BK);
    q += path(smooth([T([-24, -2]), T([-14, -10]), T([-4, 4]), T([-12, 14]), T([-22, 10])], true), '#f6f5f7');
    q += path(smooth([T([-8, -14]), T([2, -21]), T([14, -17]), T([12, -9]), T([0, -8])], true), red);
    q += path(smooth([T([18, -6]), T([46, -2]), T([82, 6]), T([46, 8]), T([18, 10])], true, 0.1), BEAK);
    q += path(brush([T([22, 3]), T([72, 5])], 1.6, r), '#5d5d4c', { opacity: 0.6 });
    q += circ(...T([7 + (look || 0), -3]), 4.6, '#141216');
    q += circ(...T([8.8 + (look || 0), -4.8]), 1.7, '#ffffff');
    return q;
  }
  function bustle(bx, by) {
    let q = '';
    for (let i = 0; i < 8; i++) {
      const sx = bx + 20 - i * 9 + r.pm(4), sy = by - 30 + i * 3;
      const ex = bx - 70 - i * 6 + r.pm(8), ey = by + 26 + i * 6 + r.pm(6);
      q += path(brush([[sx, sy], [sx - 40, sy - 6 + i], [ex, ey]], 24 - i, r, { start: 0.8, end: 0.12 }), BK, { opacity: 0.95 });
    }
    q += path(brush([[bx, by - 26], [bx - 50, by - 24], [bx - 86, by]], 5, r), '#6a6a7c', { opacity: 0.5 });
    return q;
  }

  if (pose === 'stand' || pose === 'trap' || pose === 'open') {
    const bx = 0, by = -262;
    // 脚
    const lg = (x0, kx, fx, lift) => {
      let q = path(brush([[x0, by + 40], [kx, -112 - lift], [fx, -lift]], 9, r, { start: 1, end: 0.85, jit: 0.04 }), LEG);
      q += path(brush([[fx, -lift], [fx + 30, 2 - lift]], 6, r, { start: 1, end: 0.3 }), LEG) + path(brush([[fx, -lift], [fx + 18, 6 - lift]], 5, r, { start: 1, end: 0.3 }), LEG) + path(brush([[fx, -lift], [fx - 20, 3 - lift]], 5, r, { start: 1, end: 0.3 }), LEG);
      return q;
    };
    s += ell(10, 4, 120, 14, c.rg('crSh', 0.5, 0.5, 0.5, [[0, '#53507a', 0.3], [1, '#53507a', 0]]));
    s += lg(-8, -16, -6, 0);
    s += lg(22, 20, 30, 0);
    if (pose === 'trap') {
      // わら縄が 足に からまる（ちは 出さない）
      s += path(brush([[34, -18], [80, -10], [160, -4], [260, 6], [320, 2]], 7, r, { start: 1, end: 1, jit: 0.05 }), '#b39360');
      s += path(brush([[16, -26], [44, -16]], 9, r, { start: 1, end: 1 }), '#b39360');
      s += path(brush([[16, -12], [44, -24]], 7, r, { start: 1, end: 1 }), '#9a7a48');
      s += circ(320, 2, 8, '#8a6a40');
    }
    // 奥の翼（ひろげる）
    if (pose === 'open' || pose === 'trap') {
      const a = pose === 'open' ? -2.0 : -2.3;
      s += g(wing(-10, by - 30, a, pose === 'open' ? 330 : 240, true, { shade: 0.5 }), { class: o.wingCls2, style: 'transform-origin:-10px ' + (by - 30) + 'px' });
    }
    s += bustle(bx - 50, by + 6);
    // 胴
    s += path(blob(bx, by, 112, 62, r, { jit: 0.03, rot: -0.2, n: 12 }), W);
    s += path(blob(bx + 10, by + 26, 86, 30, r, { jit: 0.1, rot: -0.2 }), WS, { opacity: 0.4 });
    // たたんだ 翼
    if (pose === 'stand') {
      s += path(smooth([[bx - 80, by - 14], [bx + 10, by - 52], [bx + 80, by - 40], [bx + 50, by + 6], [bx - 40, by + 32], [bx - 96, by + 24]], true), W);
      for (let i = 0; i < 6; i++) s += path(brush([[bx - 60 + i * 22, by + 2 - i * 5], [bx - 74 + i * 20, by + 24 - i * 4]], 10, r, { start: 0.5, end: 0.2 }), WS, { opacity: 0.45 });
    }
    s += bustle(bx - 40, by + 10);
    const hd = o.head || (pose === 'trap' ? [160, -470, -0.25] : [158, -540, 0.08]);
    s += neckHead(bx + 78, by - 26, hd[0], hd[1], hd[2], o.bend == null ? 26 : o.bend, o.look);
    if (pose === 'open' || pose === 'trap') {
      const a = pose === 'open' ? -1.25 : -0.95;
      s += g(wing(20, by - 36, a, pose === 'open' ? 360 : 260, true), { class: o.wingCls, style: 'transform-origin:20px ' + (by - 36) + 'px' });
    }
  } else if (pose === 'fly') {
    const bx = 0, by = 0;
    // 奥の翼
    const up = o.wing === 'down' ? 0.5 : 0;
    s += g(wing(-20, -14, -1.85 + up * 2.4, 300, !up, { shade: 0.6 }), { class: o.wingCls2, style: 'transform-origin:-20px -14px', opacity: 0.92 });
    // 脚
    s += path(brush([[-80, 16], [-190, 32], [-262, 40]], 8, r, { start: 1, end: 0.6 }), LEG);
    s += path(brush([[-74, 24], [-180, 44], [-254, 54]], 8, r, { start: 1, end: 0.6 }), LEG);
    // 胴
    s += path(blob(bx, by, 116, 44, r, { jit: 0.03, rot: -0.04 }), W);
    s += path(blob(bx, by + 18, 90, 18, r, { jit: 0.1 }), WS, { opacity: 0.45 });
    // 尾
    s += path(smooth([[-100, -10], [-150, -4], [-160, 8], [-110, 20]], true), W);
    // 首（まっすぐ前）
    const hx = 266, hy = -44;
    s += neckHead(90, -12, hx, hy, 0.05, -4, 2);
    // 手前の翼
    s += g(wing(10, -20, -1.25 + up * 2.3, 330, !up), { class: o.wingCls, style: 'transform-origin:10px -20px' });
  }
  const tf = 'translate(' + n1(x) + ' ' + n1(y) + ') scale(' + (o.flip ? -sc : sc) + ' ' + sc + ')' + (o.rot ? ' rotate(' + o.rot + ')' : '');
  const inner = g(s, { filter: o.nofilter ? null : c.f(o.filter || 'wco') });
  return g(g(inner, o.cls ? { class: o.cls } : null), { transform: tf });
}

module.exports = { PAL, person, crane, head };
