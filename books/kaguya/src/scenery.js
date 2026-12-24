'use strict';
const L = require('./lib');
const { rng, n0, n1, closed, open, blob, blobPts, path, circ, ell, g, tr, stroke, mix, jitter, glaze } = L;

// ふちが やわらかい ぬり（lite でも かたい ふちが でない）
function softFill(P, color) {
  P._sf = P._sf || {};
  if (!P._sf[color]) { P._sf[color] = 1; P.rg('sf' + color.slice(1), 0.5, 0.5, 0.5, [[0, color, 1], [0.5, color, 0.8], [0.78, color, 0]]); }
  return P.url('sf' + color.slice(1));
}
// 空: たてのグラデーション + にじむ色の雲（wash フィルター）
function sky(P, stops, washes = [], o = {}) {
  const fill = P.lg('sky', 0, 0, 0, 1, stops);
  let s = '<rect width="1600" height="1200" fill="' + fill + '"/>';
  if (washes.length) {
    const R = rng(o.seed || 11);
    let w = '';
    washes.forEach((c, i) => {
      // c = [cx, cy, rx, ry, color, opacity]
      const gr = P.rg('sw' + i, 0.5, 0.5, 0.5, [[0, c[4], 1], [0.42, c[4], 0.65], [0.76, c[4], 0]]);
      w += path(blob(c[0], c[1], c[2], c[3], R, 0.22, 10), gr, { opacity: c[5] });
    });
    s += g(w, { filter: P.F('wash1') });
  }
  return s;
}

// 星
function stars(P, n, area, R, o = {}) {
  const [x0, y0, x1, y1] = area; let s = '';
  const c1 = P.cls('tw1'), c2 = P.cls('tw2');
  P.style('.$tw1{animation:$tw 3.2s ease-in-out infinite}.$tw2{animation:$tw 4.1s ease-in-out 1.3s infinite}@keyframes $tw{0%,100%{opacity:1}50%{opacity:.35}}');
  const glow = P.rg('star', 0.5, 0.5, 0.5, [[0, '#fffbe8', 1], [0.25, '#fff4c8', 0.6], [1, '#fff4c8', 0]]);
  for (let i = 0; i < n; i++) {
    const x = x0 + R() * (x1 - x0), y = y0 + R() * R() * (y1 - y0);
    if (o.avoid && o.avoid(x, y)) continue;
    const r = 2 + R() * R() * 9;
    s += circ(x, y, r * 2.2, glow, { class: R() < 0.5 ? c1 : c2 });
  }
  return g(s);
}

// 月: にじむ光 + まるい月 + うすい もよう
function moon(P, cx, cy, r, o = {}) {
  const R = rng(o.seed || 5);
  const warm = o.warm || ['#fffbe9', '#fff0bd', '#f5d98c'];
  let s = '';
  const halo = P.rg('mhalo', 0.5, 0.5, 0.5, [[0, warm[1], 0.55], [0.3, warm[1], 0.28], [0.6, warm[2], 0.1], [1, warm[2], 0]]);
  s += circ(cx, cy, r * (o.halo || 3.2), halo, { class: o.pulse ? P.cls('mglow') : undefined });
  if (o.pulse) P.style('.$mglow{transform-box:fill-box;transform-origin:center;animation:$mg 6s ease-in-out infinite}@keyframes $mg{0%,100%{opacity:1;transform:scale(1)}50%{opacity:.8;transform:scale(.96)}}');
  const disk = P.rg('mdisk', 0.42, 0.38, 0.62, [[0, warm[0]], [0.65, warm[1]], [1, warm[2]]]);
  s += circ(cx, cy, r * 1.08, P.rg('mbloom', 0.5, 0.5, 0.5, [[0.8, warm[0], 0.9], [0.9, warm[1], 0.35], [1, warm[1], 0]]));
  s += g(path(blob(cx, cy, r, r, R, 0.008, 16), disk), { filter: P.F('edge1') });
  // もよう（ごく うすい しみ・ぼかす）
  let d = '';
  for (let i = 0; i < 6; i++) {
    const a = R() * 6.28, rr = R() * r * 0.55;
    d += path(blob(cx + Math.cos(a) * rr, cy + Math.sin(a) * rr, r * (0.12 + R() * 0.18), r * (0.1 + R() * 0.14), R, 0.3, 8), softFill(P, o.mare || '#e3c98a'), { opacity: n1(0.35 + R() * 0.25) });
  }
  s += g(d, { filter: P.F('soft' + Math.max(4, Math.round(r / 30))) });
  s += circ(cx - r * 0.25, cy - r * 0.25, r * 0.45, P.rg('mhi', 0.5, 0.5, 0.5, [[0, '#ffffff', 0.5], [1, '#ffffff', 0]]));
  return s;
}

// 竹のグラデーション（色調ごと）
function bambooGrad(P, name, base, light, dark) {
  return P.lg(name, 0, 0, 1, 0, [[0, dark], [0.12, mix(base, dark, 0.3)], [0.28, light], [0.45, base], [0.8, mix(base, dark, 0.55)], [1, dark]]);
}
// 竹 1本
function bamboo(P, x, yTop, yBot, w, o) {
  const R = o.R; const lean = o.lean || 0;
  const pts = [];
  const L = [], Rt = [];
  const segs = 8;
  for (let i = 0; i <= segs; i++) {
    const t = i / segs, y = yBot + (yTop - yBot) * t, xx = x + lean * t * t, ww = w * (1 - 0.18 * t);
    L.push([xx - ww / 2 + (R() - 0.5) * w * 0.03, y]); Rt.push([xx + ww / 2 + (R() - 0.5) * w * 0.03, y]);
  }
  const d = 'M' + L.map(p => n0(p[0]) + ' ' + n0(p[1])).join('L') + 'L' + Rt.reverse().map(p => n0(p[0]) + ' ' + n0(p[1])).join('L') + 'Z';
  let s = path(d, o.fill);
  // 節
  let y = yBot - (40 + R() * 80);
  const nodes = [];
  while (y > yTop + 30) {
    const t = (y - yBot) / (yTop - yBot), xx = x + lean * t * t, ww = w * (1 - 0.18 * t);
    nodes.push([xx, y, ww]);
    if (o.detail !== false) {
      s += ell(xx, y, ww * 0.53, Math.max(2, ww * 0.06), o.node, { opacity: 0.55 });
      s += ell(xx - ww * 0.08, y + Math.max(3, ww * 0.09), ww * 0.4, Math.max(1.2, ww * 0.03), o.ring || '#f4f6d8', { opacity: 0.35 });
    }
    y -= (o.seg || 150) * (0.8 + R() * 0.45) * (1 - 0.1 * t);
  }
  // たての すじ
  if (o.detail !== false && w > 20) {
    for (let i = 0; i < 3; i++) {
      const fx = -0.25 + R() * 0.5;
      s += stroke('M' + n0(x + fx * w) + ' ' + n0(yBot) + 'L' + n0(x + fx * w * 0.82 + lean) + ' ' + n0(yTop), R() < 0.5 ? '#fff' : o.node, n0(1 + w * 0.025), { opacity: 0.12 });
    }
  }
  return { s, nodes };
}
// 竹の葉 1まい（defs の かたちを use で つかいまわす）
function leaf(P, x, y, len, ang, wd, color, op) {
  if (!P._leaf) { P._leaf = 1; P.def('<path id="' + P.k + 'lf" d="M0 0C25 -10 70 -7 100 0C70 4.5 25 7.5 0 0Z"/>'); }
  return '<use href="#' + P.k + 'lf" transform="translate(' + n0(x) + ' ' + n0(y) + ')rotate(' + n0(ang) + ')scale(' + (Math.round(len) / 100) + ' ' + (Math.round(wd * 10) / 100) + ')" fill="' + color + '"' + (op !== undefined ? ' opacity="' + op + '"' : '') + '/>';
}
// 葉のかたまり（小枝 + 葉）
function leafCluster(P, x, y, dir, size, colors, R, n = 6, op) {
  let s = '';
  const tx = x + dir * size * 0.9, ty = y - size * 0.25;
  s += stroke('M' + n0(x) + ' ' + n0(y) + 'Q' + n0(x + dir * size * 0.5) + ' ' + n0(y - size * 0.3) + ' ' + n0(tx) + ' ' + n0(ty), colors[colors.length - 1], n1(Math.max(1.2, size * 0.03)), { opacity: op || 0.8 });
  for (let i = 0; i < n; i++) {
    const t = 0.35 + i / n * 0.65;
    const lx = x + (tx - x) * t, ly = y + (ty - y) * t - Math.sin(t * 3) * size * 0.05;
    const ang = (dir > 0 ? 20 : 160) + (R() - 0.5) * 90 + (dir > 0 ? 25 : -25);
    const col = colors[Math.floor(R() * colors.length)];
    s += leaf(P, lx, ly, size * (0.55 + R() * 0.5), ang, size * (0.08 + R() * 0.05), jitter(col, R, 10), op);
  }
  return s;
}

// 竹やぶ（層）: { y0: 上, y1: 下, n, wMin, wMax, tones:{fill,node}, leaves, R }
function bambooLayer(P, o) {
  const R = o.R;
  let s = '', lv = '';
  const xs = [];
  for (let i = 0; i < o.n; i++) {
    let x = o.x0 + (o.x1 - o.x0) * (i + 0.2 + R() * 0.6) / o.n;
    if (o.skip && o.skip(x)) continue;
    xs.push(x);
  }
  for (const x of xs) {
    const w = o.wMin + R() * (o.wMax - o.wMin);
    const yb = o.y1 + (R() - 0.5) * (o.yj || 30);
    const b = bamboo(P, x, o.y0 - R() * 100, yb, w, { R, fill: o.fill, node: o.node, ring: o.ring, lean: (R() - 0.5) * (o.lean || 40), seg: o.seg || 150, detail: o.detail });
    s += b.s;
    if (o.leaves) {
      for (const nd of b.nodes) {
        if (nd[1] > (o.leafBelow || 600) || R() < (o.leafSkip || 0.45)) continue;
        lv += leafCluster(P, nd[0], nd[1], R() < 0.5 ? -1 : 1, o.leafSize * (0.7 + R() * 0.6), o.leafColors, R, (o.leafN || 4) + Math.floor(R() * 4), o.leafOp);
      }
    }
  }
  return { stalks: s, leaves: lv };
}

// 霧の帯
function mist(P, y, h, color, op, R, o = {}) {
  let s = '';
  for (let i = 0; i < (o.n || 5); i++) {
    const x = (i + R()) / (o.n || 5) * 1800 - 100;
    s += path(blob(x, y + (R() - 0.5) * h * 0.4, 300 + R() * 220, h * (0.45 + R() * 0.35), R, 0.2, 9), softFill(P, color), { opacity: n1(Math.min(1, op * (0.8 + R() * 0.6))) });
  }
  return s;
}

// 地面
function ground(P, y, colors, R, o = {}) {
  const pts = [];
  for (let i = 0; i <= 10; i++) pts.push([-40 + i * 168, y + Math.sin(i * 1.3 + (o.ph || 0)) * (o.amp || 14) + (R() - 0.5) * 10]);
  const d = open(pts) + 'L1640 1240L-40 1240Z';
  const fill = P.lg(o.name || 'gnd', 0, 0, 0, 1, colors);
  return path(d, fill);
}
// 草むら（ドライブラシのストローク）
function grass(P, x0, x1, yBase, h, colors, R, n, o = {}) {
  let s = '';
  for (let i = 0; i < n; i++) {
    const x = x0 + R() * (x1 - x0), y = yBase + (R() - 0.2) * (o.yj || 30), hh = h * (0.5 + R() * 0.7);
    const bend = (R() - 0.5) * hh * 0.7 + (o.wind || 0) * hh;
    const col = jitter(colors[Math.floor(R() * colors.length)], R, 12);
    const w = (o.w || 3) * (0.7 + R() * 0.7);
    s += '<path d="M' + n1(x - w) + ' ' + n1(y) + 'Q' + n1(x + bend * 0.3) + ' ' + n1(y - hh * 0.6) + ' ' + n1(x + bend) + ' ' + n1(y - hh) + 'Q' + n1(x + bend * 0.3 + w * 0.5) + ' ' + n1(y - hh * 0.55) + ' ' + n1(x + w) + ' ' + n1(y) + 'Z" fill="' + col + '" opacity="' + n1(0.6 + R() * 0.4) + '"/>';
  }
  return s;
}
// 草の かたまり（ふさ）: 根もとから ひろがる 細い葉
function tufts(P, n, area, h, colors, R, o = {}) {
  const [x0, y0, x1, y1] = area; let s = '';
  for (let t = 0; t < n; t++) {
    const x = x0 + R() * (x1 - x0), y = y0 + R() * (y1 - y0), k = (0.6 + R() * 0.7) * (o.persp ? (y - y0) / (y1 - y0 + 1) * 0.7 + 0.5 : 1);
    const m = 5 + Math.floor(R() * 5);
    const base = colors[Math.floor(R() * colors.length)];
    let d = '';
    for (let i = 0; i < m; i++) {
      const a = (i / (m - 1) - 0.5) * 1.6 + (R() - 0.5) * 0.4 + (o.wind || 0);
      const hh = h * k * (0.5 + R() * 0.6) * (1 - Math.abs(a) * 0.3);
      const tx = x + Math.sin(a) * hh, ty = y - Math.cos(a) * hh;
      const w = (o.w || 3.2) * k * (0.7 + R() * 0.6);
      const cx = x + Math.sin(a) * hh * 0.3, cy = y - Math.cos(a) * hh * 0.6;
      d += 'M' + n0(x - w) + ' ' + n0(y) + 'Q' + n0(cx) + ' ' + n0(cy) + ' ' + n0(tx) + ' ' + n0(ty) + 'Q' + n0(cx + w) + ' ' + n0(cy) + ' ' + n0(x + w) + ' ' + n0(y) + 'Z';
    }
    s += '<path d="' + d + '" fill="' + jitter(base, R, 14) + '"/>';
  }
  return s;
}
// 手前の ささ（ぼかして 奥行き）
function sasa(P, x, y, size, dir, colors, R, n = 9) {
  let s = '';
  for (let i = 0; i < n; i++) {
    const ang = -90 + dir * (10 + R() * 70) + (R() - 0.5) * 30;
    s += leaf(P, x + (R() - 0.5) * size * 0.4, y + (R() - 0.5) * size * 0.2, size * (0.6 + R() * 0.5), ang, size * 0.12, jitter(colors[Math.floor(R() * colors.length)], R, 10));
  }
  return s;
}
// すすき
function susuki(P, x, y, h, R, o = {}) {
  let s = '';
  const n = o.n || 5;
  for (let i = 0; i < n; i++) {
    const a = (R() - 0.5) * 0.7 + (o.lean || 0.15), hh = h * (0.7 + R() * 0.4);
    const tx = x + Math.sin(a) * hh, ty = y - Math.cos(a) * hh;
    const mx = x + Math.sin(a) * hh * 0.5 - a * 20, my = y - Math.cos(a) * hh * 0.55;
    s += stroke('M' + n1(x) + ' ' + n1(y) + 'Q' + n1(mx) + ' ' + n1(my) + ' ' + n1(tx) + ' ' + n1(ty), o.stem || '#a89a6a', 2.4, { opacity: 0.85 });
    // 穂
    const pl = hh * 0.32;
    for (let k = 0; k < 7; k++) {
      const t = k / 7;
      const px = tx - Math.sin(a) * pl * t, py = ty + Math.cos(a) * pl * t;
      const ang = -90 + a * 57 + (k % 2 ? 1 : -1) * (25 + R() * 15) + 70 + (o.droop || 0);
      s += leaf(P, px, py, pl * (0.4 + R() * 0.3), ang, 4 + R() * 3, jitter(o.plume || '#f1e3c0', R, 14), n1(0.55 + R() * 0.35));
    }
    // 葉
    s += leaf(P, x, y - 5, hh * 0.6, -90 + (R() - 0.5) * 80, 5, o.leaf || '#8a8a58', 0.8);
  }
  return s;
}

// きらきら（十字の光）
function sparkle(x, y, r, color, o = {}) {
  const k = r * 0.18;
  const d = 'M' + n1(x) + ' ' + n1(y - r) + 'Q' + n1(x + k) + ' ' + n1(y - k) + ' ' + n1(x + r) + ' ' + n1(y) + 'Q' + n1(x + k) + ' ' + n1(y + k) + ' ' + n1(x) + ' ' + n1(y + r) + 'Q' + n1(x - k) + ' ' + n1(y + k) + ' ' + n1(x - r) + ' ' + n1(y) + 'Q' + n1(x - k) + ' ' + n1(y - k) + ' ' + n1(x) + ' ' + n1(y - r) + 'Z';
  return path(d, color, o);
}
function sparkles(P, n, area, R, o = {}) {
  const [x0, y0, x1, y1] = area;
  P.style('.$sp{transform-box:fill-box;transform-origin:center;animation:$spk 2.6s ease-in-out infinite both}@keyframes $spk{0%,100%{opacity:0;transform:scale(.3) rotate(0)}50%{opacity:1;transform:scale(1) rotate(45deg)}}');
  let s = '';
  for (let i = 0; i < n; i++) {
    const x = x0 + R() * (x1 - x0), y = y0 + R() * (y1 - y0), r = (o.r || 14) * (0.5 + R() * 0.8);
    s += sparkle(x, y, r, o.color || '#fff8d8', { class: P.cls('sp'), style: 'animation-delay:-' + n1(R() * 2.6) + 's' });
  }
  return s;
}
// 光のつぶ（ふわふわ上がる）
function motes(P, n, area, R, o = {}) {
  const [x0, y0, x1, y1] = area;
  P.style('.$mo{animation:$mot 6s ease-in-out infinite}@keyframes $mot{0%{opacity:0;transform:translateY(0)}30%{opacity:1}100%{opacity:0;transform:translateY(-120px)}}');
  const gr = P.rg('mote', 0.5, 0.5, 0.5, [[0, o.c1 || '#fffbe0', 1], [0.35, o.c2 || '#ffe9a0', 0.7], [1, o.c2 || '#ffe9a0', 0]]);
  let s = '';
  for (let i = 0; i < n; i++) {
    const x = x0 + R() * (x1 - x0), y = y0 + R() * (y1 - y0), r = (o.r || 8) * (0.5 + R());
    s += circ(x, y, r, gr, { class: P.cls('mo'), style: 'animation-delay:-' + n1(R() * 6) + 's;animation-duration:' + n1(5 + R() * 4) + 's' });
  }
  return s;
}

// 光の筋
function rays(P, x, y, angs, len, color, op, w = 60) {
  let s = '';
  const gr = P.lg('ray', 0, 0, 1, 0, [[0, color, op], [1, color, 0]]);
  for (const a of angs) {
    s += '<path d="M0 ' + n1(-w * 0.15) + 'L' + n1(len) + ' ' + n1(-w) + 'L' + n1(len) + ' ' + n1(w) + 'L0 ' + n1(w * 0.15) + 'Z" fill="' + gr + '" transform="' + tr(x, y, 1, a) + '"/>';
  }
  return s;
}

// かやぶきの いえ（正面・少しななめ）: 基準 = 地面の中央
function house(P, x, y, s, o = {}) {
  const R = rng(o.seed || 3);
  let b = '';
  const thatch = P.lg('thatch', 0, 0, 0, 1, [[0, '#c9a46a'], [0.5, '#a9844f'], [1, '#7a5c37']]);
  const wall = P.lg('hwall', 0, 0, 0, 1, [[0, '#f3e6c8'], [1, '#d9c7a0']]);
  // 床下の影
  b += path(blob(0, 4, 330, 26, R, 0.1, 10), '#4a3a2a', { opacity: 0.25 });
  // かべ
  b += path('M-260 -10 L-260 -205 L260 -205 L260 -10 Z', wall);
  // 柱
  for (const px of [-260, -130, 0, 130, 255]) b += path('M' + (px - 9) + ' -8 L' + (px - 8) + ' -210 L' + (px + 9) + ' -210 L' + (px + 9) + ' -8Z', '#6e4a2e', { opacity: 0.9 });
  // しょうじ
  const glowC = o.night ? '#ffd98a' : '#f8efd8';
  for (const px of [-121, 9]) {
    b += path('M' + px + ' -30 L' + px + ' -190 L' + (px + 112) + ' -190 L' + (px + 112) + ' -30Z', glowC, { opacity: o.night ? 0.95 : 0.9 });
    let lines = '';
    for (let k = 1; k < 4; k++) lines += 'M' + (px + k * 28) + ' -190V-30';
    for (let k = 1; k < 5; k++) lines += 'M' + px + ' ' + (-190 + k * 32) + 'H' + (px + 112);
    b += stroke(lines, '#8a6a48', 2.2, { opacity: 0.45 });
  }
  // えんがわ
  b += path('M-290 -10 L290 -10 L300 12 L-300 12Z', '#8a6040');
  b += stroke('M-290 -6H290', '#c79a6a', 3, { opacity: 0.6 });
  // やね
  const roof = closed([[-360, -170], [-230, -330], [-90, -430], [90, -430], [230, -330], [360, -170], [0, -190]], 0.35);
  let r = path('M-370 -165 C-300 -250 -200 -380 -110 -440 L110 -440 C200 -380 300 -250 370 -165 C250 -185 -250 -185 -370 -165Z', thatch);
  // わらの すじ
  let st = '';
  for (let i = 0; i < 120; i++) {
    const t = R(), yy = -440 + t * 270, half = 110 + t * 255;
    const xx = (R() - 0.5) * 2 * half * 0.95;
    st += 'M' + n1(xx) + ' ' + n1(yy) + 'l' + n1(xx * 0.02 + (R() - 0.5) * 4) + ' ' + n1(16 + R() * 26);
  }
  r += stroke(st, '#6f5230', 2, { opacity: 0.35 });
  r += stroke('M-370 -166 C-250 -186 250 -186 370 -166', '#5d4327', 7, { opacity: 0.55 });
  // 棟
  r += path('M-125 -438 L125 -438 L115 -470 L-115 -470Z', '#5e4a36');
  r += path('M-80 -470 L80 -470 L70 -486 L-70 -486Z', '#7a6448');
  if (o.night) r += path('M-370 -165 C-300 -250 -200 -380 -110 -440 L-125 -470 L125 -470 L110 -440 C200 -380 300 -250 370 -165 C250 -185 -250 -185 -370 -165Z', '#1a2050', { opacity: 0.5 });
  b += r;
  return g(g(b, { filter: P.F(o.filt || 'wcs6') }), { transform: tr(x, y, s) });
}

// 雲（やわらかい）
function cloud(P, x, y, w, color, op, R, o = {}) {
  let s = '';
  const n = o.n || 6;
  for (let i = 0; i < n; i++) {
    const t = i / (n - 1) - 0.5;
    s += path(blob(x + t * w, y - Math.cos(t * 3) * w * 0.12, w * (0.24 + R() * 0.14), w * (0.14 + R() * 0.09), R, 0.2, 8), softFill(P, color), { opacity: op });
  }
  s += path(blob(x, y + w * 0.04, w * 0.7, w * 0.11, R, 0.1, 9), softFill(P, o.under || color), { opacity: n1(op * 0.9) });
  return s;
}

// 遠い山なみ
function hills(P, y, amp, color, op, R, o = {}) {
  const pts = [];
  for (let i = 0; i <= 12; i++) pts.push([-60 + i * 145, y - Math.abs(Math.sin(i * 0.9 + (o.ph || 0))) * amp - R() * amp * 0.4]);
  return path(open(pts) + 'L1660 1240L-60 1240Z', color, { opacity: op });
}

// にじみの かたまり（地面・霧・光などの うわぬり）
function washLayer(P, name, list, seed, filt) {
  const R = rng(seed || 7);
  let w = '';
  list.forEach((c, i) => {
    const gr = P.rg(name + i, 0.5, 0.5, 0.5, [[0, c[4], 1], [0.42, c[4], 0.6], [0.76, c[4], 0]]);
    w += path(blob(c[0], c[1], c[2], c[3], R, 0.22, 10), gr, { opacity: c[5] });
  });
  return g(w, { filter: P.F(filt || 'wash2') });
}
// かご（たけで あんだ）
function basket(P, x, y, s, R, o = {}) {
  const c = o.color || '#c9a45e', d = mix(c, '#5a3d1a', 0.45);
  let b = ell(0, 4, 70, 12, '#3a2a1a', { opacity: 0.25 });
  b += path('M-62 -70 C-60 -20 -48 0 0 2 C48 0 60 -20 62 -70 Z', c);
  b += path('M10 -70 C20 -30 40 -8 60 -40 L62 -70Z', d, { opacity: 0.3 });
  let w = '';
  for (let i = 1; i < 6; i++) w += 'M' + (-62 + i * 2) + ' ' + (-70 + i * 12) + 'Q0 ' + (-62 + i * 12) + ' ' + (62 - i * 2) + ' ' + (-70 + i * 12);
  for (let i = -5; i <= 5; i++) w += 'M' + (i * 11) + ' -70Q' + (i * 10) + ' -30 ' + (i * 8) + ' 0';
  b += stroke(w, d, 2.2, { opacity: 0.55 });
  b += ell(0, -70, 62, 12, mix(c, '#fff', 0.2));
  b += ell(0, -69, 52, 8, d, { opacity: 0.5 });
  if (o.handle) b += stroke('M-50 -74 C-40 -150 40 -150 50 -74', c, 7);
  return g(b, { transform: tr(x, y, s) });
}
// 竹の こずえ（葉の かたまりを にじみで）
function foliage(P, list, colors, R, filt) {
  let s = '';
  for (const f of list) {
    const [x, y, rx, ry] = f;
    for (let i = 0; i < 4; i++) s += path(blob(x + (R() - 0.5) * rx * 0.6, y + (R() - 0.5) * ry * 0.5, rx * (0.5 + R() * 0.4), ry * (0.5 + R() * 0.4), R, 0.3, 9), colors[(i + Math.floor(R() * 9)) % colors.length], { opacity: n1(0.45 + R() * 0.35) });
  }
  return g(s, { filter: P.F(filt || 'wash5') });
}
// さくらの 木
function sakuraTree(P, x, y, s, R, o = {}) {
  let t = '';
  const bark = o.bark || '#6a4a3e';
  t += path('M-26 0 C-20 -80 -30 -160 -10 -240 C0 -280 -30 -320 -70 -360 L-60 -370 C-20 -340 10 -300 14 -260 C30 -300 70 -330 110 -350 L116 -340 C80 -310 40 -280 26 -220 C20 -150 30 -80 30 0Z', bark);
  t += stroke('M-10 -240 C-60 -260 -120 -270 -170 -250M14 -260 C40 -260 120 -250 170 -280M-40 -330 C-30 -380 0 -410 20 -430', bark, 10);
  t += path('M-6 -10 C0 -90 -8 -170 4 -230', '#a07a64', { opacity: 0.4, fill: 'none', stroke: '#a07a64', 'stroke-width': 6 });
  const pinks = o.colors || ['#f7c4d0', '#f2a9bd', '#fbd9e0', '#eea0b6'];
  const list = [[-150, -300, 130, 90], [0, -400, 170, 110], [150, -320, 140, 90], [-60, -230, 120, 70], [90, -230, 120, 70]];
  let f = '';
  for (const b of list) for (let i = 0; i < 4; i++) f += path(blob(b[0] + (R() - 0.5) * b[2] * 0.5, b[1] + (R() - 0.5) * b[3] * 0.5, b[2] * (0.5 + R() * 0.4), b[3] * (0.5 + R() * 0.4), R, 0.3, 9), pinks[Math.floor(R() * pinks.length)], { opacity: n1(0.5 + R() * 0.35) });
  let d = '';
  for (let i = 0; i < 40; i++) { const b = list[i % list.length]; d += circ(b[0] + (R() - 0.5) * b[2] * 1.4, b[1] + (R() - 0.5) * b[3] * 1.3, 3 + R() * 5, R() < 0.5 ? '#fff3f6' : '#e58aa4', { opacity: n1(0.5 + R() * 0.5) }); }
  return g(g(t, { filter: P.F('wc' + (o.fs || 6)) }) + g(f, { filter: P.F('wash7') }) + d, { transform: tr(x, y, s) });
}
// まう はなびら
function petals(P, n, R, area, o = {}) {
  const [x0, y0, x1, y1] = area;
  P.style('.$pt{animation:$ptf 9s linear infinite}@keyframes $ptf{0%{transform:translate(0,-40px) rotate(0);opacity:0}10%{opacity:1}90%{opacity:1}100%{transform:translate(-180px,420px) rotate(400deg);opacity:0}}');
  let s = '';
  for (let i = 0; i < n; i++) {
    const x = x0 + R() * (x1 - x0), y = y0 + R() * (y1 - y0);
    s += g(ell(0, 0, 14, 8, o.color || (R() < 0.5 ? '#f7b8c8' : '#fde0e6')), { transform: tr(x, y), }).replace('<g', '<g') ;
    s = s.slice(0, s.lastIndexOf('<g')) + '<g class="' + P.cls('pt') + '" style="animation-delay:-' + n1(R() * 9) + 's;animation-duration:' + n1(7 + R() * 5) + 's">' + s.slice(s.lastIndexOf('<g')) + '</g>';
  }
  return s;
}
// ひかる くも（つきの むかえ）
function glowCloud(P, cx, cy, w, h, R, o = {}) {
  let s = '';
  s += ell(cx, cy, w * 0.9, h * 1.4, P.rg('gcg', 0.5, 0.5, 0.5, [[0, '#fffbe8', 0.7], [0.5, '#fff2c8', 0.3], [1, '#fff2c8', 0]]));
  let c = '';
  for (let i = 0; i < 12; i++) {
    const t = i / 11 - 0.5;
    c += path(blob(cx + t * w, cy - Math.cos(t * 2.6) * h * 0.35 + (R() - 0.5) * h * 0.2, w * (0.14 + R() * 0.08), h * (0.32 + R() * 0.2), R, 0.2, 9), ['#ffffff', '#fff8e6', '#f4f0ff', '#fff4d8'][i % 4], { opacity: n1(0.75 + R() * 0.25) });
  }
  c += path(blob(cx, cy + h * 0.25, w * 0.55, h * 0.3, R, 0.15, 10), '#e8e0f4', { opacity: 0.8 });
  s += g(path(blob(cx, cy, w * 0.62, h * 0.75, R, 0.2, 10), '#fffaf0', { opacity: 0.6 }), { filter: P.F('soft12') });
  s += g(c, { filter: P.F(o.filt || 'wash9') });
  return s;
}
module.exports = { glowCloud, sakuraTree, petals, foliage, basket, tufts, sasa, washLayer, sky, stars, moon, bambooGrad, bamboo, leaf, leafCluster, bambooLayer, mist, ground, grass, susuki, sparkle, sparkles, motes, rays, house, cloud, hills };
