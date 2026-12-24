'use strict';
const L = require('./lib');
const { smooth, blob, brush, path, ell, circ, rect, g, n1 } = L;

// 空。kind: 'dusk' | 'snowday' | 'night' | 'dawn' | 'morning'
const SKIES = {
  dusk: [[0, '#5f6f99'], [0.38, '#9d97b8'], [0.7, '#e4b8ad'], [1, '#f6d7b8']],
  snowday: [[0, '#aab8cc'], [0.5, '#cfd7e0'], [1, '#eef0ee']],
  night: [[0, '#1d2747'], [0.45, '#33406a'], [0.8, '#56628a'], [1, '#77809f']],
  dawn: [[0, '#7c8fc0'], [0.35, '#b9b2d2'], [0.65, '#f2c4b8'], [0.85, '#fbdcb6'], [1, '#fff0d4']],
  morning: [[0, '#8fb4dc'], [0.45, '#bcd3e8'], [0.8, '#e9eef0'], [1, '#fbf3e4']],
};
function sky(c, kind, h) {
  h = h || 1200;
  const fill = c.lg('sky', 0, 0, 0, 1, SKIES[kind]);
  return rect(-20, -20, 1640, h + 40, fill);
}

// 空の にじみ雲（ぼんやり 横長の 水彩のしみ）
function cloudWash(c, x, y, w, h, color, op, n) {
  const r = c.r;
  let s = '';
  n = n || 5;
  for (let i = 0; i < n; i++) {
    s += path(blob(x + r.pm(w * 0.35), y + r.pm(h * 0.3), w * r.range(0.25, 0.5), h * r.range(0.35, 0.6), r, { n: 12, jit: 0.22, flat: 0.55 }), color, { opacity: n1(op * r.range(0.5, 1)) });
  }
  return s;
}

// 尾根の線（左右に はみ出す）
function ridgePts(r, y, amp, opts) {
  opts = opts || {};
  const pts = [];
  const seg = opts.seg || 14;
  const peaks = opts.peaks || [];
  for (let i = 0; i <= seg; i++) {
    const x = -80 + (1760 * i) / seg;
    let yy = y + r.pm(amp * 0.35);
    peaks.forEach((p) => { const d = (x - p[0]) / p[2]; yy -= p[1] * Math.exp(-d * d); });
    pts.push([x, yy]);
  }
  return pts;
}
function ridge(c, y, amp, fill, opts) {
  opts = opts || {};
  const pts = ridgePts(c.r, y, amp, opts);
  const top = smooth(pts, false);
  const bottom = opts.bottom || 1260;
  return path(top + 'L1700 ' + bottom + 'L-100 ' + bottom + 'Z', fill, opts.attrs);
}

// 遠い山なみ（空気遠近法・雪の筋）
function mountains(c, o) {
  o = o || {};
  const r = c.r;
  const far = c.lg('mtnFar', 0, 0, 0, 1, o.far || [[0, '#a9b3cc'], [1, '#d9dbe4']]);
  const mid = c.lg('mtnMid', 0, 0, 0, 1, o.mid || [[0, '#8e9bb9'], [1, '#c9cedc']]);
  let s = '';
  s += ridge(c, o.y1 || 560, 40, far, { peaks: o.peaks1 || [[380, 210, 190], [900, 150, 230], [1350, 230, 200]] });
  s += ridge(c, o.y2 || 640, 50, mid, { peaks: o.peaks2 || [[150, 120, 200], [700, 90, 260], [1200, 130, 220], [1600, 80, 200]] });
  return g(s, { filter: c.f('wc') });
}

// もや（白いグラデーションの帯）
function mist(c, y, h, op, color) {
  const fill = c.lg('mist' + Math.round(y), 0, 0, 0, 1, [[0, color || '#ffffff', 0], [0.5, color || '#ffffff', op], [1, color || '#ffffff', 0]]);
  return rect(-20, y - h / 2, 1640, h, fill);
}

// 雪の地面（なだらかな丘を重ねる）
function snowGround(c, y, o) {
  o = o || {};
  const r = c.r;
  const sh = o.shade || '#b9c0d8';
  const base = c.lg('snowG' + Math.round(y), 0, 0, 0, 1, o.stops || [[0, '#f4f4f8'], [0.4, '#e9eaf2'], [1, '#d3d6e6']]);
  let s = ridge(c, y, o.amp || 30, base, { seg: 8, peaks: o.peaks || [] });
  // 影のしみ
  for (let i = 0; i < (o.shadows || 6); i++) {
    const x = r.range(-50, 1650), yy = r.range(y + 40, Math.min(1200, y + 380));
    s += path(blob(x, yy, r.range(120, 300), r.range(14, 34), r, { jit: 0.25 }), sh, { opacity: n1(r.range(0.15, 0.35)) });
  }
  // 光
  for (let i = 0; i < (o.lights || 4); i++) {
    const x = r.range(0, 1600), yy = r.range(y + 10, y + 200);
    s += path(blob(x, yy, r.range(100, 240), r.range(8, 18), r, { jit: 0.25 }), o.light || '#ffffff', { opacity: n1(r.range(0.4, 0.8)) });
  }
  return g(s, { filter: c.f('wc') });
}

// 空の はけ目（横長の 半透明ストローク）
function skyStrokes(c, y0, y1, n, colors, op) {
  const r = c.r;
  let s = '';
  for (let i = 0; i < n; i++) {
    const y = r.range(y0, y1), x = r.range(-200, 1500), w = r.range(300, 800);
    s += path(brush([[x, y], [x + w * 0.5, y + r.pm(14)], [x + w, y + r.pm(20)]], r.range(30, 90), r, { start: 0.3, end: 0.2, jit: 0.2 }), r.pick(colors), { opacity: n1(r.range(op * 0.4, op)) });
  }
  return s;
}

// 山（下が もやに とける 水彩の にじみ）
function mountains2(c, o) {
  o = o || {};
  const r = c.r;
  const far = c.lg('mtF', 0, 0, 0, 1, o.far || [[0, '#9aa5c4', 0.95], [0.55, '#b9bdd3', 0.7], [1, '#d8d4e0', 0]]);
  const mid = c.lg('mtM', 0, 0, 0, 1, o.mid || [[0, '#7e8bb0', 0.95], [0.6, '#a4abc8', 0.6], [1, '#c8c8da', 0]]);
  const snowc = c.lg('mtS', 0, 0, 0, 1, [[0, '#f3f2f7', 0.95], [1, '#f3f2f7', 0]]);
  let s = '';
  const y1 = o.y1 || 560, y2 = o.y2 || 650;
  const p1 = ridgePts(r, y1, 30, { seg: 16, peaks: o.peaks1 || [[380, 210, 170], [900, 140, 220], [1350, 240, 180]] });
  s += path(smooth(p1, false) + 'L1700 ' + (y1 + 200) + 'L-100 ' + (y1 + 200) + 'Z', far);
  // 雪の ハイライト（尾根の少し下に）
  s += path(smooth(p1.map((p) => [p[0] + 6, p[1] + 4]), false) + 'L1700 ' + (y1 - 40) + 'L-100 ' + (y1 - 40) + 'Z', snowc, { opacity: 0.55 });
  const p2 = ridgePts(r, y2, 40, { seg: 16, peaks: o.peaks2 || [[150, 110, 190], [700, 80, 240], [1200, 120, 200], [1600, 70, 200]] });
  s += path(smooth(p2, false) + 'L1700 ' + (y2 + 180) + 'L-100 ' + (y2 + 180) + 'Z', mid);
  return g(s, { filter: c.f('wc') });
}

// 遠い 木立（ぎざぎざの 帯 + 少しの 高い木。下は もやに とける）
function forest(c, x0, x1, y, h, o) {
  o = o || {};
  const r = c.r;
  const cols = o.colors || ['#6f7c9a', '#7d89a6', '#5f6c8c'];
  const id = 'fo' + Math.round(y) + Math.round(h);
  const fill = c.lg(id, 0, 0, 0, 1, [[0, cols[0], 1], [0.55, cols[1] || cols[0], 0.85], [1, cols[1] || cols[0], 0.15]]);
  const fill2 = c.lg(id + 'b', 0, 0, 0, 1, [[0, cols[2] || cols[0], 1], [1, cols[2] || cols[0], 0.1]]);
  let s = '';
  function band(hh, yy, f, step) {
    const pts = [[x0 - 40, yy + 40]];
    let x = x0 - 40;
    while (x < x1 + 40) {
      const ph = hh * (r() < 0.12 ? r.range(0.9, 1.25) : r.range(0.35, 0.8));
      const w = r.range(step * 0.7, step * 1.4);
      pts.push([x + w * 0.5, yy - ph]);
      pts.push([x + w, yy - ph * r.range(0.15, 0.4)]);
      x += w;
    }
    pts.push([x1 + 40, yy + 40]);
    // とがった ところは 少しだけ まるく
    let d = 'M' + Math.round(pts[0][0]) + ' ' + Math.round(pts[0][1]);
    for (let i = 1; i < pts.length; i++) {
      const p = pts[i], q = pts[i - 1];
      d += 'Q' + Math.round((p[0] + q[0]) / 2 + r.pm(3)) + ' ' + Math.round((p[1] + q[1]) / 2 + r.pm(4)) + ' ' + Math.round(p[0]) + ' ' + Math.round(p[1]);
    }
    return path(d + 'Z', f);
  }
  s += band(h * 0.75, y - h * 0.12, fill2, 46);
  s += band(h, y, fill, 34);
  if (o.snow !== false) {
    for (let i = 0; i < (x1 - x0) / 40; i++) {
      const x = r.range(x0, x1), yy = y - r.range(h * 0.15, h * 0.6);
      s += path(blob(x, yy, r.range(5, 14), r.range(2, 4), r, { jit: 0.3 }), o.snowc || '#eef0f6', { opacity: n1(r.range(0.35, 0.75)) });
    }
  }
  return g(s, { filter: c.f(o.filter || 'wc'), opacity: o.op });
}

// 雪の地面（白い紙をいかし、影は 横長の にじみ）
function snowField(c, y, o) {
  o = o || {};
  const r = c.r;
  const base = c.lg('sf' + Math.round(y), 0, 0, 0, 1, o.stops || [[0, '#f1f0f5'], [0.5, '#f6f5f8'], [1, '#e4e3ee']]);
  const gd = smooth(ridgePts(r, y, o.amp || 24, { seg: 8, peaks: o.peaks || [] }), false) + 'L1700 1260L-100 1260Z';
  const under = path(gd, base, { transform: 'translate(0 12)' });
  let s = path(gd, base);
  const sh = o.shade || ['#aeb3d0', '#c2bfd8', '#b7c3da'];
  for (let i = 0; i < (o.shadows == null ? 16 : o.shadows); i++) {
    const yy = r.range(y + 30, 1210), x = r.range(-200, 1500), w = r.range(200, 600);
    s += path(brush([[x, yy], [x + w * 0.5, yy + r.pm(8)], [x + w, yy + r.pm(10)]], r.range(10, 34) * (0.6 + (yy - y) / 600), r, { start: 0.2, end: 0.15, jit: 0.25 }), r.pick(sh), { opacity: n1(r.range(0.18, 0.42)) });
  }
  if (o.warm) {
    o.warm.forEach((w) => { s += ell(w[0], w[1], w[2], w[3], c.rg('warmS', 0.5, 0.5, 0.5, [[0, w[4] || '#ffc27a', w[5] || 0.75], [0.5, w[4] || '#ffb070', (w[5] || 0.75) * 0.4], [1, w[4] || '#ffa060', 0]])); });
  }
  return under + g(s, { filter: c.f('wc') });
}

// 雪をかぶった すぎの木（ふぞろいな 枝先・雪のかたまり）
function sugi(c, x, y, h, o) {
  o = o || {};
  const r = c.r;
  const dark = o.dark || '#34504f', mid = o.mid || '#4f6e66', snow = o.snow || '#f4f5f9', snowSh = o.snowSh || '#b9c1d6';
  const w = h * (o.wr || 0.36) * r.range(0.85, 1.15);
  const tiers = o.tiers || 7;
  let s = '';
  s += path(brush([[x, y + 6], [x + r.pm(2), y - h * 0.4]], h * 0.045, r, { start: 0.9, end: 0.6 }), o.trunk || '#4a3a30');
  const left = [], right = [];
  const T = [];
  for (let i = 0; i < tiers; i++) {
    const t = i / tiers;
    const ty = y - h * 0.1 - t * h * 0.88;
    const tw = w * Math.pow(1 - t, 0.9) * r.range(0.8, 1.15) + h * 0.02;
    T.push([ty, tw]);
    const lean = r.pm(h * 0.03);
    left.push([x - tw + lean, ty + r.pm(h * 0.03)], [x - tw * r.range(0.35, 0.7) + lean, ty - h * r.range(0.03, 0.08)]);
    right.push([x + tw * r.range(0.85, 1.15) + lean, ty + r.pm(h * 0.03)], [x + tw * r.range(0.35, 0.7) + lean, ty - h * r.range(0.03, 0.08)]);
  }
  const top = [x + r.pm(3), y - h];
  const sil = left.concat([top], right.reverse());
  s += path(smooth(sil, true, 0.1), dark);
  // 右がわの かげ / 左がわの 中間色
  s += path(smooth(left.map((p) => [x + (p[0] - x) * 0.7, p[1]]).concat([top, [x + 6, y - h * 0.1]]), true, 0.1), mid, { opacity: 0.55 });
  // 雪のかたまり
  T.forEach((tt, i) => {
    const [ty, tw] = tt;
    const k = 1 + Math.floor(r() * 2) + (tw > h * 0.15 ? 1 : 0);
    for (let j = 0; j < k; j++) {
      const u = (j + 0.5) / k * 2 - 1 + r.pm(0.15);
      const bx = x + u * tw * 0.75, by = ty - h * 0.045 - Math.abs(u) * -h * 0.02;
      const bw = tw * r.range(0.25, 0.5), bh = h * r.range(0.018, 0.04);
      s += path(blob(bx + bw * 0.08, by + bh * 0.55, bw, bh, r, { jit: 0.2, rot: u * 0.35 }), snowSh, { opacity: 0.9 });
      s += path(blob(bx, by, bw * 0.95, bh, r, { jit: 0.2, rot: u * 0.35, flat: 0.6 }), snow);
    }
  });
  s += path(blob(top[0], top[1] + h * 0.04, h * 0.025, h * 0.04, r), snow);
  return o.nofilter ? s : g(s, { filter: c.f(o.filter || 'wco') });
}

// はだかの木（筆の枝。先へ いくほど 細く 多く）
function bareTree(c, x, y, h, o) {
  o = o || {};
  const r = c.r;
  const col = o.color || '#5b4a44';
  let s = '';
  function branch(x0, y0, ang, len, w, depth) {
    const pts = [[x0, y0]];
    let px = x0, py = y0, a = ang;
    for (let i = 0; i < 3; i++) {
      a += r.pm(0.18);
      px += Math.cos(a) * len / 3; py += Math.sin(a) * len / 3;
      pts.push([px, py]);
    }
    s += path(brush(pts, w, r, { start: 1, end: 0.55, jit: 0.1 }), col);
    if (o.snow && w > 3 && Math.abs(Math.cos(a)) > 0.3) {
      s += path(brush(pts.slice(1).map((p) => [p[0], p[1] - w * 0.4]), w * 0.55, r, { start: 0.2, end: 0.1 }), '#f2f3f8', { opacity: 0.85 });
    }
    if (depth > 0) {
      const n = depth >= 4 ? 2 : r() < 0.6 ? 2 : 3;
      for (let i = 0; i < n; i++) {
        const spread = (i - (n - 1) / 2) * r.range(0.45, 0.75);
        branch(px, py, a + spread + r.pm(0.15), len * r.range(0.62, 0.8), w * 0.62, depth - 1);
      }
    }
  }
  // みき（すこし まがる）
  branch(x, y, -Math.PI / 2 + r.pm(0.1), h * 0.34, h * 0.06, o.depth || 5);
  return g(s, { filter: c.f('edge'), opacity: o.op });
}

// かやぶきの いえ（正面よりの 3/4）。基準 = 地面の中心
function house(c, x, y, sc, o) {
  o = o || {};
  const r = c.r;
  const thatch = c.lg('thatch', 0, 0, 0, 1, [[0, '#a88456'], [0.6, '#8a6a45'], [1, '#6b5138']]);
  const wall = c.lg('wall', 0, 0, 0, 1, [[0, '#5d4535'], [1, '#433126']]);
  const plaster = c.lg('plaster', 0, 0, 0, 1, [[0, '#e6dccb'], [1, '#c9bba6']]);
  const glow = c.rg('winGlow', 0.5, 0.5, 0.5, [[0, '#ffd98a', 0.9], [0.4, '#ffbf6a', 0.45], [1, '#ffaa55', 0]]);
  const win = c.lg('win', 0, 0, 0, 1, [[0, '#ffe7a8'], [1, '#ffbe6a']]);
  let s = '';
  // 落ち影
  s += ell(0, 8, 440, 34, '#8f93b3', { opacity: 0.35 });
  // かべ
  s += path(smooth([[-330, 0], [-330, -230], [330, -230], [330, 0]], true, 0.02), plaster);
  // 柱・はり
  [-330, -170, 0, 170, 312].forEach((px) => { s += path(brush([[px, 4], [px + r.pm(2), -235]], 22, r, { start: 1, end: 1, jit: 0.05 }), '#4e3a2c'); });
  s += path(brush([[-340, -228], [340, -228]], 22, r, { start: 1, end: 1, jit: 0.04 }), '#4e3a2c');
  // 戸（いた）
  if (o.doorOpen) {
    const inside = c.rg('doorIn', 0.5, 0.7, 0.8, [[0, '#ffe6a8'], [0.6, '#ffc272'], [1, '#d98a48']]);
    s += path(smooth([[-160, 0], [-160, -200], [-10, -200], [-10, 0]], true, 0.02), inside);
    s += path(smooth([[-150, -10], [-150, -110], [-30, -110], [-30, -10]], true, 0.05), '#c47a42', { opacity: 0.35 });
    // ひらいた 戸
    s += path(smooth([[-8, 0], [-8, -200], [130, -200], [130, 0]], true, 0.02), wall);
    for (let i = 0; i < 5; i++) s += path(brush([[2 + i * 26, -195], [2 + i * 26 + r.pm(2), -5]], 3, r), '#2e221a', { opacity: 0.4 });
  } else {
    s += path(smooth([[-160, 0], [-160, -200], [-10, -200], [-10, 0]], true, 0.02), wall);
    for (let i = 0; i < 6; i++) s += path(brush([[-150 + i * 24, -195], [-150 + i * 24 + r.pm(2), -5]], 3, r), '#2e221a', { opacity: 0.4 });
  }
  // まど（あかり）
  if (o.light !== false) s += ell(85, -120, 210, 150, glow);
  s += path(smooth([[20, -60], [20, -175], [150, -175], [150, -60]], true, 0.02), o.light === false ? '#7a6a5a' : win);
  for (let i = 1; i < 4; i++) s += path(brush([[20 + i * 32, -172], [20 + i * 32, -62]], 5, r, { start: 1, end: 1 }), '#5a4232', { opacity: 0.8 });
  s += path(brush([[18, -118], [152, -118]], 5, r, { start: 1, end: 1 }), '#5a4232', { opacity: 0.8 });
  // やね（かや）
  const roof = [[-430, -200], [-360, -290], [-260, -420], [-130, -520], [0, -545], [130, -520], [260, -420], [360, -290], [430, -200], [200, -215], [0, -218], [-200, -215]];
  s += path(smooth(L.wobble(roof, r, 6), true, 0.12), thatch);
  // かやの すじ（かすれ）
  let st = '';
  for (let i = 0; i < 70; i++) {
    const t = r();
    const xx = -400 + t * 800;
    const yTop = -540 + Math.abs(xx) * 0.75 + r.range(0, 40);
    st += path(brush([[xx, yTop], [xx * 1.05 + r.pm(5), -215 + r.pm(8)]], r.range(3, 7), r), r() < 0.5 ? '#5d4630' : '#c4a06c', { opacity: n1(r.range(0.25, 0.6)) });
  }
  s += g(st, { filter: c.f('dry') });
  // のき下の かげ
  s += path(brush([[-420, -204], [0, -214], [420, -204]], 20, r, { start: 0.4, end: 0.4 }), '#3f2f22', { opacity: 0.7 });
  // むね
  s += path(brush([[-60, -548], [60, -548]], 26, r, { start: 0.6, end: 0.6 }), '#3d3028');
  // やねの雪（白は べつの グループ: ムラで よごれない ように）
  let w = '';
  if (o.snow !== false) {
    const sn = roof.slice(0, 9).map((p) => [p[0] * 0.86 * 1.04, -556 + (p[1] + 556) * 0.8]);
    for (let i = 0; i < 9; i++) sn.push([330 - i * 82, -300 + r.pm(14) - (i % 2) * 16]);
    w += path(smooth(L.wobble(sn.map((p) => [p[0] + 6, p[1] + 12]), r, 5), true, 0.14), '#9fa6c4', { opacity: 0.85 });
    w += path(smooth(L.wobble(sn, r, 5), true, 0.14), c.lg('roofSnow', 0, 0, 1, 1, [[0, '#ffffff'], [0.5, '#f1f2f8'], [1, '#c9cde2']]));
    // 雪の かげ（右下）と 光（左上）
    for (let i = 0; i < 7; i++) {
      const xx = r.range(-300, 330), yy = r.range(-500, -330);
      w += path(brush([[xx, yy], [xx + r.range(60, 140), yy + r.range(10, 50)]], r.range(14, 30), r, { start: 0.3, end: 0.2 }), xx > 0 ? '#b9bfd8' : '#ffffff', { opacity: n1(r.range(0.25, 0.5)) });
    }
    w += path(blob(0, -566, 70, 14, r, { jit: 0.15 }), '#f5f6fa');
    w += path(blob(-250, 2, 140, 26, r, { flat: 0.3 }), '#f3f4f8');
    w += path(blob(240, 2, 120, 24, r, { flat: 0.3 }), '#eff0f6');
  }
  return g(g(s, { filter: c.f('wco') }) + g(w, { filter: c.f('edge') }), { transform: 'translate(' + n1(x) + ' ' + n1(y) + ') scale(' + sc + ')' });
}

// やわらかい 光の玉（ぼかしではなく 放射グラデーション）
function glowDot(c, x, y, rr, color, op) {
  const fill = c.rg('gl' + color.replace('#', ''), 0.5, 0.5, 0.5, [[0, color, 1], [0.35, color, 0.5], [1, color, 0]]);
  return circ(x, y, rr, fill, op != null ? { opacity: op } : null);
}

// 草（雪から のぞく かれ草）
function dryGrass(c, x, y, n, o) {
  o = o || {};
  const r = c.r;
  let s = '';
  for (let i = 0; i < n; i++) {
    const xx = x + r.pm(o.spread || 60), h = r.range(30, o.h || 90);
    const lean = r.pm(30);
    s += path(brush([[xx, y], [xx + lean * 0.4, y - h * 0.5], [xx + lean, y - h]], r.range(3, 6), r, { start: 1, end: 0.05 }), r.pick(o.colors || ['#9c8461', '#b49b72', '#7d6a52']), { opacity: n1(r.range(0.6, 0.95)) });
  }
  return s;
}

module.exports = { skyStrokes, mountains2, forest, snowField, sky, cloudWash, ridge, ridgePts, mountains, mist, snowGround, sugi, bareTree, house, glowDot, dryGrass, SKIES };
