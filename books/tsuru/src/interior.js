'use strict';
// へやの 中の 部品（かべ・ゆか・しょうじ・いろり・あんどん・はた・ぬの）
const L = require('./lib');
const { smooth, blob, brush, path, ell, circ, rect, g, n1 } = L;

// 奥のかべ + 柱 + ゆか。o.night で くらく
function room(c, o) {
  o = o || {};
  const r = c.r;
  const fy = o.floorY || 860;
  const wall = c.lg('rwall', 0, 0, 0, 1, o.night ? [[0, '#5d4a44'], [1, '#806452']] : [[0, '#cdb48e'], [1, '#e3cfa8']]);
  const floor = c.lg('rfloor', 0, 0, 0, 1, o.night ? [[0, '#6e4c35'], [1, '#3e2a1f']] : [[0, '#a6744a'], [1, '#6f4a30']]);
  const wood = o.night ? '#3a2a22' : '#5c4130';
  let s = rect(-20, -20, 1640, fy + 40, wall);
  // かべの はけ目
  let t = '';
  (o.lights || []).forEach((lt) => { s += ell(lt[0], lt[1], lt[2], lt[3], c.rg('wl' + lt[0], 0.5, 0.5, 0.5, [[0, lt[4], lt[5]], [1, lt[4], 0]])); });
  for (let i = 0; i < 60; i++) {
    const x = r.range(-100, 1600), y = r.range(0, fy - 20), a = r.range(-1.2, 1.2) + Math.PI / 2 * (r() < 0.5 ? 0 : 1);
    const ln = r.range(40, 140);
    t += path(brush([[x, y], [x + Math.cos(a) * ln, y + Math.sin(a) * ln]], r.range(10, 26), r, { start: 0.4, end: 0.3 }), r.pick(o.night ? ['#4a3a36', '#715848', '#5a4640'] : ['#bba07a', '#ecdcb8', '#c8ab82']), { opacity: n1(r.range(0.08, 0.2)) });
  }
  s += g(t, { filter: c.f('wc') });
  // ゆか（板）
  s += rect(-20, fy, 1640, 1240 - fy, floor);
  let f = '';
  for (let i = 0; i < 9; i++) {
    const y = fy + 18 + Math.pow(i / 8, 1.6) * (1200 - fy);
    f += path(brush([[-40, y], [800, y + r.pm(3)], [1640, y + r.pm(4)]], 3 + i * 0.5, r, { start: 1, end: 1, jit: 0.1 }), '#2e1f17', { opacity: 0.35 });
  }
  for (let i = 0; i < 14; i++) {
    const y = r.range(fy + 10, 1200), x = r.range(-100, 1500);
    f += path(brush([[x, y], [x + r.range(100, 400), y + r.pm(4)]], r.range(3, 8), r), o.night ? '#a0704c' : '#c99a6c', { opacity: n1(r.range(0.15, 0.4)) });
  }
  s += g(f, { filter: c.f('edge') });
  // 柱・はり
  let p = '';
  (o.pillars || [120, 1480]).forEach((x) => {
    p += path(brush([[x, -20], [x + r.pm(2), fy + 6]], 46, r, { start: 1, end: 1, jit: 0.02 }), wood);
    p += path(brush([[x - 12, -20], [x - 12, fy]], 6, r, { start: 1, end: 1 }), '#8a6a50', { opacity: 0.4 });
  });
  p += path(brush([[-40, o.beamY || 140], [1640, (o.beamY || 140) + 4]], 40, r, { start: 1, end: 1, jit: 0.02 }), wood);
  p += path(brush([[-40, fy + 6], [1640, fy + 6]], 16, r, { start: 1, end: 1, jit: 0.02 }), '#3a2a20');
  s += g(p, { filter: c.f('wco') });
  return s;
}

// しょうじ（x,y = 左上、w,h）。o.lit: うしろから 光る / o.open: すきま
function shoji(c, x, y, w, h, o) {
  o = o || {};
  const r = c.r;
  const paper = o.lit
    ? c.rg('shojiLit', 0.5, 0.55, 0.7, [[0, '#fff3c8'], [0.6, '#ffd98e'], [1, '#e9ae62']])
    : c.lg('shojiDay', 0, 0, 0, 1, [[0, '#f7f0de'], [1, '#e8dcc0']]);
  const fr = o.frame || '#5a4030';
  let s = '';
  s += rect(x, y, w, h, paper);
  if (o.inner) s += o.inner; // かげ絵など
  // 桟（くみこ）
  const cols = o.cols || 3, rows = o.rows || 6;
  let k = '';
  for (let i = 1; i < cols; i++) { const xx = x + (w * i) / cols + r.pm(4); k += path(brush([[xx, y], [xx + r.pm(5), y + h]], 5, r, { start: 1, end: 1, jit: 0.08 }), fr, { opacity: 0.85 }); }
  for (let j = 1; j < rows; j++) { const yy = y + (h * j) / rows + r.pm(4); k += path(brush([[x, yy], [x + w, yy + r.pm(5)]], 5, r, { start: 1, end: 1, jit: 0.08 }), fr, { opacity: 0.85 }); }
  // わく
  k += path(brush([[x, y], [x + w, y]], 14, r, { start: 1, end: 1, jit: 0.03 }), fr) + path(brush([[x, y + h], [x + w, y + h]], 18, r, { start: 1, end: 1, jit: 0.03 }), fr);
  k += path(brush([[x, y], [x, y + h]], 14, r, { start: 1, end: 1, jit: 0.03 }), fr) + path(brush([[x + w, y], [x + w, y + h]], 14, r, { start: 1, end: 1, jit: 0.03 }), fr);
  s += k;
  // 紙のむら
  if (!o.lit) for (let i = 0; i < 4; i++) s += path(blob(x + r.range(0.2, 0.8) * w, y + r.range(0.2, 0.8) * h, w * 0.3, h * 0.12, r), '#d9c9a6', { opacity: 0.14 });
  return g(s, { filter: c.f('edge') });
}

// いろり（x,y=中心）。返り値に 炎の アニメ class を 使う
function irori(c, x, y, sc, o) {
  o = o || {};
  const r = c.r;
  let s = '';
  // 光（ゆかに ひろがる）
  s += ell(x, y - 20, 520 * sc, 220 * sc, c.rg('fireGlow', 0.5, 0.5, 0.5, [[0, '#ffb45c', 0.55], [0.5, '#ff9c4a', 0.2], [1, '#ff8a3a', 0]]), { class: o.glowCls });
  // わく
  let q = '';
  q += path(smooth([[x - 230 * sc, y - 30 * sc], [x + 230 * sc, y - 30 * sc], [x + 260 * sc, y + 40 * sc], [x - 260 * sc, y + 40 * sc]], true, 0.04), '#4a3324');
  q += path(smooth([[x - 200 * sc, y - 22 * sc], [x + 200 * sc, y - 22 * sc], [x + 222 * sc, y + 26 * sc], [x - 222 * sc, y + 26 * sc]], true, 0.04), '#8c8378');
  q += path(blob(x, y + 2 * sc, 150 * sc, 18 * sc, r), '#b5aa9a', { opacity: 0.8 });
  // まき
  q += path(brush([[x - 110 * sc, y + 10 * sc], [x + 40 * sc, y - 10 * sc]], 22 * sc, r, { start: 1, end: 1 }), '#6b4a32');
  q += path(brush([[x + 110 * sc, y + 12 * sc], [x - 30 * sc, y - 8 * sc]], 22 * sc, r, { start: 1, end: 1 }), '#5b3e2a');
  q += ell(x, y, 60 * sc, 14 * sc, '#ff8c3a', { opacity: 0.9 });
  s += g(q, { filter: c.f('wco') });
  // 炎
  const fl = c.rg('flame', 0.5, 0.8, 0.8, [[0, '#fff4c0'], [0.35, '#ffd36a'], [0.75, '#ff8a3a', 0.85], [1, '#ff6a2a', 0]]);
  let f = '';
  f += path(smooth([[x - 60 * sc, y], [x - 30 * sc, y - 80 * sc], [x - 8 * sc, y - 150 * sc], [x + 10 * sc, y - 90 * sc], [x + 40 * sc, y - 120 * sc], [x + 60 * sc, y]], true), fl);
  f += path(smooth([[x - 30 * sc, y], [x - 6 * sc, y - 90 * sc], [x + 22 * sc, y - 40 * sc], [x + 30 * sc, y]], true), '#fff1b8', { opacity: 0.8 });
  s += g(f, { class: o.flameCls });
  return s;
}

// あんどん（紙の ランプ）
function andon(c, x, y, sc, o) {
  o = o || {};
  const r = c.r;
  let s = '';
  s += circ(x, y - 150 * sc, 300 * sc, c.rg('andonGlow', 0.5, 0.5, 0.5, [[0, '#ffd88a', 0.55], [0.45, '#ffc56a', 0.2], [1, '#ffb050', 0]]), { class: o.glowCls });
  let q = '';
  q += path(brush([[x - 50 * sc, y], [x - 46 * sc, y - 250 * sc]], 9 * sc, r, { start: 1, end: 1 }), '#3e2c22');
  q += path(brush([[x + 50 * sc, y], [x + 46 * sc, y - 250 * sc]], 9 * sc, r, { start: 1, end: 1 }), '#3e2c22');
  q += path(smooth([[x - 46 * sc, y - 240 * sc], [x + 46 * sc, y - 240 * sc], [x + 46 * sc, y - 70 * sc], [x - 46 * sc, y - 70 * sc]], true, 0.03), c.lg('andonP', 0, 0, 0, 1, [[0, '#fff2c4'], [1, '#ffc970']]));
  q += path(brush([[x - 48 * sc, y - 156 * sc], [x + 48 * sc, y - 156 * sc]], 4 * sc, r), '#6a4a34', { opacity: 0.6 });
  q += path(brush([[x, y - 240 * sc], [x, y - 70 * sc]], 4 * sc, r), '#6a4a34', { opacity: 0.4 });
  q += path(brush([[x - 54 * sc, y - 60 * sc], [x + 54 * sc, y - 60 * sc]], 10 * sc, r, { start: 1, end: 1 }), '#3e2c22');
  s += g(q, { filter: c.f('wco') });
  return s;
}

// ひかる ぬの。x0..x1 の 上の ふち（手で もつ ところ）から 下へ たれる
function cloth(c, x, y, w, h, o) {
  o = o || {};
  const r = c.r;
  const base = c.lg('clothB', 0, 0, 1, 0.4, [[0, '#fffdf8'], [0.3, '#f8eef6'], [0.55, '#eef4fc'], [0.8, '#fdf5e6'], [1, '#ece4f2']]);
  const sheen = c.lg('clothS', 0, 0, 1, 0, [[0, '#ffffff', 0], [0.4, '#ffffff', 0.85], [0.5, '#fff6dc', 0.9], [0.6, '#ffffff', 0], [1, '#ffffff', 0]]);
  let s = '';
  const n = 7;
  const top = [], bot = [];
  for (let i = 0; i <= n; i++) {
    const t = i / n;
    top.push([x + w * t, y + Math.sin(t * Math.PI) * 18 + r.pm(3)]);
    bot.push([x - 20 + (w + 40) * t + r.pm(6), y + h + (i % 2 ? -14 : 10) + r.pm(5)]);
  }
  const pts = top.concat(bot.reverse());
  const d = smooth(pts, true, 0.12);
  s += ell(x + w / 2, y + h + 6, w * 0.65, 24, '#5a4030', { opacity: 0.25 });
  s += path(d, base);
  // ひだ（光と かげの たて の すじ）
  for (let i = 0; i < n; i++) {
    const t = (i + 0.5) / n;
    const xx = x + w * t;
    s += path(brush([[xx, y + 26], [xx + r.pm(6) - 8 + t * 16, y + h * 0.55], [xx - 20 + t * 40 + r.pm(6), y + h - 6]], r.range(16, 26), r, { start: 0.25, end: 0.7 }), '#c4bedb', { opacity: 0.4 });
    s += path(brush([[xx + 20, y + 24], [xx + 22 - 6 + t * 12, y + h * 0.55], [xx + 10 - 14 + t * 30, y + h - 8]], r.range(8, 14), r, { start: 0.25, end: 0.6 }), '#ffffff', { opacity: 0.9 });
  }
  // 羽もよう（にじいろ）
  for (let i = 0; i < (o.feathers || 10); i++) {
    const fx = x + r.range(0.08, 0.92) * w, fy = y + r.range(0.15, 0.85) * h, a = r.range(-0.6, 0.6);
    const L1 = r.range(22, 38);
    s += path(brush([[fx, fy], [fx + Math.sin(a) * L1 * 0.5, fy + Math.cos(a) * L1 * 0.5], [fx + Math.sin(a) * L1, fy + Math.cos(a) * L1]], 11, r, { start: 0.5, end: 0.1 }), r.pick(['#e6d0f0', '#cfe0f6', '#f8e0c4', '#f6d4dc']), { opacity: 0.75 });
  }
  s += path(d, sheen, { class: o.sheenCls });
  return g(s, { filter: c.f('wco') });
}

// たたんだ ぬの（さしだす）。中心 x,y
function clothFolded(c, x, y, w, o) {
  o = o || {};
  const r = c.r;
  const base = c.lg('cfB', 0, 0, 1, 0.3, [[0, '#fffefa'], [0.35, '#f7eef7'], [0.65, '#eef4fc'], [1, '#fbf2e2']]);
  const sheen = c.lg('cfS', 0, 0, 1, 0, [[0, '#ffffff', 0], [0.45, '#ffffff', 0.95], [0.55, '#fff3d0', 0.9], [0.65, '#ffffff', 0], [1, '#ffffff', 0]]);
  let s = '';
  const hh = w * 0.12;
  // たれる はし
  s += path(smooth([[x + w * 0.3, y + hh * 1.4], [x + w * 0.48, y + hh * 1.6], [x + w * 0.55, y + hh * 3.6], [x + w * 0.42, y + hh * 4.8], [x + w * 0.3, y + hh * 4.4], [x + w * 0.24, y + hh * 2.6]], true), base);
  s += path(brush([[x + w * 0.4, y + hh * 1.8], [x + w * 0.44, y + hh * 3.4], [x + w * 0.38, y + hh * 4.4]], 10, r), '#cfc8e0', { opacity: 0.45 });
  // かさなり（下から）
  for (let i = 2; i >= 0; i--) {
    const yy = y + i * hh * 0.85, ww = w * (1 - i * 0.04);
    const d = smooth([[x - ww / 2, yy - hh * 0.4], [x, yy - hh * 0.55], [x + ww / 2, yy - hh * 0.4], [x + ww / 2 + 6, yy + hh * 0.2], [x + ww / 2, yy + hh * 0.55], [x, yy + hh * 0.6], [x - ww / 2, yy + hh * 0.55], [x - ww / 2 - 6, yy + hh * 0.1]], true, 0.12);
    s += path(d, base);
    s += path(brush([[x - ww / 2 + 6, yy + hh * 0.42], [x + ww / 2 - 6, yy + hh * 0.42]], 6, r, { start: 0.4, end: 0.4 }), '#c9c2dc', { opacity: 0.55 });
    s += path(brush([[x - ww / 2 + 4, yy - hh * 0.36], [x, yy - hh * 0.5], [x + ww / 2 - 4, yy - hh * 0.36]], 3, r, { start: 1, end: 1 }), '#f0cf86', { opacity: 0.85 });
    if (i === 0) s += path(d, sheen, { class: o.sheenCls });
  }
  for (let i = 0; i < 8; i++) {
    const fx = x + r.pm(w * 0.42), fy = y + r.pm(hh * 0.3), a = r.range(-0.4, 0.4) + Math.PI / 2;
    s += path(brush([[fx, fy], [fx + Math.cos(a) * 9, fy + Math.sin(a) * 4], [fx + Math.cos(a) * 18, fy + Math.sin(a) * 8]], 7, r, { start: 0.5, end: 0.1 }), r.pick(['#d9bdf0', '#b9d3f6', '#f8d0a4', '#f4bcd0']), { opacity: 0.85 });
  }
  return g(s, { filter: c.f('wco') });
}

// はた（おりき）。x,y = 足もと左、sc。o.cloth: 織られた ぬのを 下に
function loom(c, x, y, sc, o) {
  o = o || {};
  const r = c.r;
  const wd = '#6e4c34', wdD = '#4a3223';
  const X = (v) => x + v * sc, Y = (v) => y - v * sc;
  let s = '';
  // 影
  s += ell(X(200), Y(0), 280 * sc, 22 * sc, '#2a1c14', { opacity: 0.3 });
  // 奥の わく
  s += path(brush([[X(60), Y(0)], [X(60), Y(520)]], 22 * sc, r, { start: 1, end: 1 }), wdD);
  s += path(brush([[X(380), Y(0)], [X(380), Y(520)]], 22 * sc, r, { start: 1, end: 1 }), wdD);
  // たて糸
  let th = '';
  for (let i = 0; i < 22; i++) {
    const t = i / 21;
    th += path(brush([[X(90 + t * 260), Y(480)], [X(90 + t * 260 + r.pm(1)), Y(220)]], 2.2 * sc, r, { start: 1, end: 1, jit: 0.05 }), '#f8f2e6', { opacity: 0.85 });
  }
  s += th;
  // 織られた ぬの（ひかる）
  const cl = c.lg('loomCloth', 0, 0, 1, 0, [[0, '#f9f2ea'], [0.5, '#ffffff'], [1, '#eef0fa']]);
  s += path(smooth([[X(86), Y(230)], [X(354), Y(230)], [X(354), Y(120)], [X(86), Y(120)]], true, 0.02), cl);
  for (let i = 0; i < 4; i++) s += path(brush([[X(90), Y(130 + i * 26)], [X(350), Y(130 + i * 26)]], 4 * sc, r), r.pick(['#ead9f2', '#d9e6f8', '#f6e4cc']), { opacity: 0.6 });
  if (o.glowCls || o.glow) s += ell(X(220), Y(175), 200 * sc, 110 * sc, c.rg('loomGlow', 0.5, 0.5, 0.5, [[0, '#ffffff', 0.7], [1, '#ffffff', 0]]), { class: o.glowCls });
  // おさ（よこの 棒）
  s += path(brush([[X(70), Y(250)], [X(372), Y(254)]], 16 * sc, r, { start: 1, end: 1 }), wd);
  s += path(brush([[X(70), Y(486)], [X(372), Y(486)]], 20 * sc, r, { start: 1, end: 1 }), wd);
  s += path(brush([[X(40), Y(520)], [X(400), Y(520)]], 24 * sc, r, { start: 1, end: 1 }), wdD);
  s += path(brush([[X(70), Y(110)], [X(372), Y(110)]], 22 * sc, r, { start: 1, end: 1 }), wd);
  // 手前の あし・こしかけ
  s += path(brush([[X(20), Y(0)], [X(40), Y(300)]], 24 * sc, r, { start: 1, end: 1 }), wd);
  s += path(brush([[X(400), Y(0)], [X(390), Y(300)]], 24 * sc, r, { start: 1, end: 1 }), wd);
  s += path(brush([[X(0), Y(300)], [X(420), Y(296)]], 18 * sc, r, { start: 1, end: 1 }), wd);
  s += path(brush([[X(10), Y(60)], [X(410), Y(60)]], 14 * sc, r, { start: 1, end: 1 }), wdD);
  // ひ（よこ糸の 舟）
  s += g(path(smooth([[X(150), Y(240)], [X(250), Y(236)], [X(270), Y(244)], [X(250), Y(252)], [X(150), Y(250)]], true), '#b08a5c'), { class: o.shuttleCls });
  return g(s, { filter: c.f('wco') });
}

// 月
function moon(c, x, y, rr) {
  let s = '';
  s += circ(x, y, rr * 4, c.rg('moonHalo', 0.5, 0.5, 0.5, [[0, '#fff6dc', 0.45], [0.3, '#e8e4f0', 0.18], [1, '#c8cce4', 0]]));
  s += circ(x, y, rr, c.rg('moonB', 0.4, 0.4, 0.6, [[0, '#fffbea'], [0.7, '#fbf0cc'], [1, '#efdca8']]));
  s += path(blob(x - rr * 0.3, y + rr * 0.1, rr * 0.3, rr * 0.22, c.r), '#e8d6a6', { opacity: 0.35 });
  s += path(blob(x + rr * 0.25, y - rr * 0.3, rr * 0.18, rr * 0.14, c.r), '#e8d6a6', { opacity: 0.3 });
  return g(s, { filter: c.f('edge') });
}

// 光の すじ（上から）
function rays(c, x, y, n, len, color, cls) {
  const r = c.r;
  let s = '';
  const fill = len > 0 ? c.lg('ray', 0, 0, 0, 1, [[0, color, 0.5], [1, color, 0]]) : c.lg('rayU', 0, 1, 0, 0, [[0, color, 0.6], [1, color, 0]]);
  for (let i = 0; i < n; i++) {
    const a = (i / (n - 1) - 0.5) * 1.1 + r.pm(0.05);
    const w = r.range(30, 80);
    const ex = x + Math.sin(a) * len, ey = y + Math.cos(a) * len;
    s += path('M' + n1(x - w * 0.2) + ' ' + n1(y) + 'L' + n1(x + w * 0.2) + ' ' + n1(y) + 'L' + n1(ex + w) + ' ' + n1(ey) + 'L' + n1(ex - w) + ' ' + n1(ey) + 'Z', fill, { opacity: n1(r.range(0.4, 0.9)) });
  }
  return g(s, { class: cls });
}

// きらきら（十字の 光）
function sparkle(c, x, y, s0, cls, delay) {
  const fill = c.rg('spk', 0.5, 0.5, 0.5, [[0, '#ffffff', 1], [0.4, '#fff6d0', 0.7], [1, '#fff0b0', 0]]);
  const d = 'M' + n1(x) + ' ' + n1(y - s0) + 'Q' + n1(x + s0 * 0.12) + ' ' + n1(y - s0 * 0.12) + ' ' + n1(x + s0) + ' ' + n1(y) + 'Q' + n1(x + s0 * 0.12) + ' ' + n1(y + s0 * 0.12) + ' ' + n1(x) + ' ' + n1(y + s0) + 'Q' + n1(x - s0 * 0.12) + ' ' + n1(y + s0 * 0.12) + ' ' + n1(x - s0) + ' ' + n1(y) + 'Q' + n1(x - s0 * 0.12) + ' ' + n1(y - s0 * 0.12) + ' ' + n1(x) + ' ' + n1(y - s0) + 'Z';
  return '<g class="' + cls + '" style="animation-delay:' + (delay || 0) + 's">' + circ(x, y, s0 * 0.7, fill, { opacity: 0.6 }) + path(d, '#fffdf2') + '</g>';
}

// ふわふわ 舞う 羽
function feather(c, x, y, len, ang, cls, delay) {
  const r = c.r;
  const a = (ang || 0) * Math.PI / 180;
  const ex = x + Math.cos(a) * len, ey = y + Math.sin(a) * len;
  let s = path(brush([[x, y], [(x + ex) / 2 + r.pm(3), (y + ey) / 2 + r.pm(3)], [ex, ey]], len * 0.32, r, { start: 0.35, end: 0.15 }), '#fbfaf8');
  s += path(brush([[x, y], [ex, ey]], len * 0.05, r, { start: 1, end: 0.2 }), '#c9cadb', { opacity: 0.8 });
  return '<g class="' + cls + '" style="animation-delay:' + (delay || 0) + 's">' + s + '</g>';
}

// 画面の すみを くらく（ビネット）
function vignette(c, color, op) {
  return g(rect(-20, -20, 1640, 1240, c.rg('vig', 0.5, 0.5, 0.75, [[0, color, 0], [0.65, color, 0], [1, color, op]])), { 'pointer-events': 'none' });
}

module.exports = { clothFolded, room, shoji, irori, andon, cloth, loom, moon, rays, sparkle, feather, vignette };
