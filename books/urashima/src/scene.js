// うらしまたろう — はいけいの ぶひん（そら・うみ・はま・やま・まつ・いえ・うみの なか・りゅうぐうじょう・けむり）
'use strict';
const L = require('./lib');
const K = require('./chars');
const { P, E, C, G, T, f, fi, rr, ri, pick, blob, closed, open, brush, mix, shade, vary, soft, lg, rg } = L;
const cl = K.cl, D = K.D;
const W = 1600, H = 1200;

// ------------------------------------------------------------ そら
// st: グラデーション、 blots: にじみの いろ
function sky(st, o) {
  o = o || {};
  const y1 = o.h || 700;
  let s = P('M0 0H1600V' + y1 + 'H0Z', lg(null, 0, 0, 0, 1, st));
  // すいさいの ムラ（おおきく うすい にじみ）
  let b = '';
  const cols = o.blots || [st[0][1], st[st.length - 1][1]];
  let sb = '';
  for (let i = 0; i < (o.nb || 9); i++) sb += E(rr(-100, 1700), rr(-60, y1 * .85), rr(220, 520), rr(70, 170), soft(pick(cols), f(rr(.25, .5))));
  s += sb;
  let hb = '';
  for (let i = 0; i < 4; i++) hb += P(blob(rr(0, 1600), rr(40, y1 * .7), rr(200, 380), rr(50, 110), { j: .3, n: 9 }), pick(cols), { opacity: f(rr(.1, .18)) });
  s += G(hb, { filter: L.url('wc') });
  // よこの はけめ
  for (let i = 0; i < (o.ns || 10); i++) {
    const y = rr(20, y1 - 60), x = rr(-200, 1300), w = rr(300, 800);
    b += P(brush([[x, y], [x + w * .5, y + rr(-12, 12)], [x + w, y + rr(-16, 16)]], rr(14, 36), { t0: .3, t1: .3, wob: .3 }), pick(cols), { opacity: f(rr(.12, .25)) });
  }
  s += G(b, { filter: L.url('dry') });
  return s;
}
function sun(x, y, r, c, glow) {
  return E(x, y, r * 4.2, r * 4.2, soft(glow || '#fff3c0', .6)) + E(x, y, r * 2, r * 2, soft(glow || '#fff6d0', .7)) +
    G(P(blob(x, y, r, r, { j: .03 }), c || '#fff1b8') + E(x - r * .2, y - r * .25, r * .55, r * .5, '#fffdf0', { opacity: .6 }), { filter: L.url('wo') });
}
// くも（ふわふわ）
function cloud(x, y, w, o) {
  o = o || {};
  const top = o.top || '#ffffff', bot = o.bot || '#c9d6ea', h = w * .32;
  let s = '';
  const n = o.n || 7;
  s += P(blob(x, y + h * .25, w * .5, h * .32, { j: .1 }), bot, { opacity: .55 });
  for (let i = 0; i < n; i++) {
    const t = i / (n - 1), cx = x - w * .42 + t * w * .84, cy = y - Math.sin(t * Math.PI) * h * .45 + rr(-h * .1, h * .1);
    const r = (0.18 + Math.sin(t * Math.PI) * .22) * w * rr(.85, 1.15);
    s += P(blob(cx, cy, r, r * .78, { j: .12 }), top, { opacity: f(rr(.6, .85)) });
  }
  for (let i = 0; i < 3; i++) s += P(blob(x + rr(-w * .3, w * .1), y - h * rr(.25, .5), w * rr(.1, .16), h * rr(.2, .3), { j: .15 }), o.hi || '#fffdf6', { opacity: .6 });
  for (let i = 0; i < 3; i++) { const sx = pick([-1, 1]); s += P(blob(x + sx * w * rr(.38, .55), y + h * rr(-.05, .25), w * rr(.08, .14), h * rr(.18, .3), { j: .15 }), top, { opacity: f(rr(.5, .8)) }); }
  s += P(blob(x, y + h * .3, w * .46, h * .14, { j: .15 }), bot, { opacity: .5 });
  return G(G(s, { filter: L.url('wo') }), o.anim === false ? {} : { class: cl('dr'), style: 'animation-duration:' + f(rr(14, 22)) + 's;animation-delay:-' + f(rr(0, 10)) + 's' });
}

// ------------------------------------------------------------ やま
function mountains(y, c, o) {
  o = o || {};
  const amp = o.amp || 120, pts = [[-40, H], [-40, y]];
  let x = -40;
  while (x < 1640) { x += rr(90, 200); pts.push([x, y - rr(.2, 1) * amp]); }
  pts.push([1640, H]);
  return G(P(closed(pts.map((p, i) => i < 2 || i === pts.length - 1 ? [p[0], p[1], 1] : p), .8), c, { opacity: o.op == null ? 1 : o.op }) +
    P(closed(pts.map((p, i) => i < 2 || i === pts.length - 1 ? [p[0], p[1], 1] : [p[0] + rr(-10, 10), p[1] + rr(5, 30)]), .8), shade(c, .25), { opacity: .4 }), { filter: L.url('wc') });
}

// ------------------------------------------------------------ うみ（はまから みる）
// yH: すいへいせん、 yS: なみうちぎわ
function sea(yH, yS, o) {
  o = o || {};
  const st = o.st || [[0, '#a9d6e6'], [.35, '#5fa9cf'], [.8, '#3f8fbf'], [1, '#6cc3c8']];
  let s = P('M-40 ' + yH + 'H1640V' + (yS + (o.ext || 40)) + 'H-40Z', lg(null, 0, 0, 0, 1, st));
  // なみの すじ
  let w = '', w2 = '';
  const lt = o.lt || '#e6f6fa', dk = o.dk || '#2f6f9f';
  for (let i = 0; i < (o.n || 52); i++) {
    const t = Math.pow(rnd2(), 1.3), y = yH + 6 + t * (yS - yH - 10);
    const len = 40 + t * 220 * rr(.5, 1.3), x = rr(-100, 1600), th = 2 + t * 9;
    const c = rnd2() < .6 ? lt : dk;
    const pth = P(L.lens(x, y, len, th * .6), vary(c, .06), { opacity: f(rr(.25, .6) * (c === lt ? 1 : .6)) });
    if (rnd2() < .5) w += pth; else w2 += pth;
  }
  s += P('M0 ' + (yH - 30) + 'H1600V' + (yH + 60) + 'H0Z', lg(null, 0, 0, 0, 1, [[0, o.haze || st[0][1], 0], [.4, o.haze || st[0][1], .55], [1, o.haze || st[0][1], 0]]));
  s += G(w, { class: cl('wv') }) + G(w2, { class: cl('wv'), style: 'animation-delay:-3s' });
  // ひかりの きらめき
  if (o.glint) {
    let g = '';
    for (let i = 0; i < 26; i++) {
      const y = yH + rr(4, (yS - yH) * .7), x = o.glint[0] + rr(-1, 1) * (60 + (y - yH) * 1.2);
      g += P(brush([[x - 14, y], [x + 14, y]], rr(2, 5), { t0: .5, t1: .5 }), o.glintC || '#fff8d8', { opacity: f(rr(.4, .9)) });
    }
    s += G(g, { class: cl('gl') });
  }
  return G(s, { filter: L.url('wc') });
}
function rnd2() { return L.rnd(); }
// なみうちぎわ と すなはま
function beach(yS, o) {
  o = o || {};
  const sand = o.sand || [[0, '#f2dcb0'], [.5, '#e8c892'], [1, '#d4a870']];
  const top = [];
  for (let i = 0; i <= 13; i++) { const x = -40 + i * 1680 / 13; top.push([x, yS + (o.slope || 0) * (x - 800) + Math.sin(x / 260 + (o.ph || 0)) * 16 + rr(-6, 6)]); }
  const shape = c => closed([[-40, H + 40, 1]].concat(c).concat([[1640, H + 40, 1]]), .9);
  let s = '';
  // ぬれた すな
  s += P(shape(top.map(p => [p[0], p[1] - 4])), o.wet || '#c9b48c');
  const top2 = top.map(p => [p[0] + rr(-10, 10), p[1] + 20 + rr(0, 14)]);
  s += P(shape(top2), lg(null, 0, 0, 0, 1, sand));
  // すなの ムラ
  let g = '';
  for (let i = 0; i < 10; i++) g += E(rr(0, 1600), rr(yS + 80, H), rr(160, 380), rr(30, 80), soft(pick(o.blots || ['#f7e6c4', '#d9b37a', '#e9cf9f']), f(rr(.35, .6))));
  // はけめ（かすれ）
  let st = '';
  for (let i = 0; i < 16; i++) { const y = rr(yS + 60, H), x = rr(-100, 1500), w = rr(200, 500); st += P(L.lens(x, y, w, rr(6, 14)), pick(['#fff3dc', '#c99a62', '#b8875a']), { opacity: f(rr(.25, .5)) }); }
  g += G(st, { filter: L.url('dry') });
  // かいがら
  for (let i = 0; i < (o.shells == null ? 5 : o.shells); i++) { const x = rr(100, 1500), y = rr(yS + 120, H - 40), r = rr(7, 12); g += E(x + 2, y + 3, r * 1.1, r * .5, '#a07a50', { opacity: .3 }) + P(blob(x, y, r, r * .75, { j: .1, n: 7 }), pick(['#fbe3e0', '#fff6ea', '#f6d6c8'])) + P(brush([[x - r * .5, y], [x, y - r * .6], [x + r * .5, y]], 2, {}), '#d9a8a0', { opacity: .6 }); }
  // すなつぶ
  let d = '';
  for (let i = 0; i < 55; i++) { const y = rr(yS + 30, H); d += C(fi(rr(0, 1600)), fi(y), fi(rr(1, 2.6) * (1 + (y - yS) / 500)), pick(['#b8925e', '#fff4dc', '#a98352']), { opacity: f(rr(.25, .5)) }); }
  // しろい なみ（あわ）
  let fm = '';
  for (let k = 0; k < 2; k++) fm += P(brush(top.map(p => [p[0], p[1] - 2 + k * 12 + rr(-4, 4)]), 16 - k * 6, { t0: .02, t1: .02, wob: .45, per: 4 }), '#ffffff', { opacity: k ? .55 : .85 });
  s = G(s, { filter: L.url('wc') }) + G(g, {}) + d + G(G(fm, { filter: L.url('dry') }), { class: cl('wv'), style: 'animation-duration:5s' });
  return s;
}

// ------------------------------------------------------------ まつ
function pine(x, y, sc, o) {
  o = o || {};
  const leaf = o.leaf || '#3f6e4a', leaf2 = o.leaf2 || '#5f8f5a', trunk = o.trunk || '#7a5238';
  const lean = o.lean || 1;
  let s = '';
  const tp = [[0, 0], [lean * 20, -120], [lean * -10, -240], [lean * 30, -360], [lean * 10, -440]];
  s += P(brush(tp, 34, { t0: .05, t1: .4, wob: .1 }), trunk);
  s += P(brush(tp.map(p => [p[0] - 6, p[1]]), 10, { t0: .05, t1: .5 }), shade(trunk, .3), { opacity: .5 });
  // えだ と はの かたまり
  const pads = [[lean * 10, -450, 120, 40], [lean * -90, -360, 100, 34], [lean * 110, -320, 110, 34], [lean * -40, -250, 90, 30], [lean * 120, -200, 80, 28]];
  for (const [px, py, w, h] of pads) {
    s += P(brush([[lean * 10, py + 30], [px * .6, py + 10], [px, py + 6]], 10, { t0: .1, t1: .6 }), trunk);
    s += P(blob(px, py + 6, w, h, { j: .18, n: 10 }), shade(leaf, -.15)) + P(blob(px + rr(-8, 8), py - 4, w * .9, h * .8, { j: .2, n: 9 }), leaf, { opacity: .9 });
    for (let i = 0; i < 4; i++) s += P(blob(px + rr(-w * .6, w * .6), py - h * .25 + rr(-6, 6), w * rr(.15, .3), h * rr(.25, .4), { j: .2, n: 6 }), leaf2, { opacity: f(rr(.4, .8)) });
    let nd = '';
    for (let i = 0; i < 8; i++) { const nx = px + rr(-w * .85, w * .85), ny = py + rr(-h * .4, h * .5); nd += P(L.lens(nx - 18, ny + 3, 36, 3.5, -6), pick([shade(leaf, -.3), leaf2, shade(leaf2, .25)]), { opacity: .7 }); }
    s += nd;
  }
  return G(s, { transform: T(x, y, sc), filter: L.url('wc'), opacity: o.op });
}

// ------------------------------------------------------------ いえ（わらぶき）
function hut(x, y, sc, o) {
  o = o || {};
  const wall = o.wall || '#d9b98c', roof = o.roof || '#c9a25c', dark = '#5a4030';
  let s = E(0, 4, 190, 16, soft('#3a2a20', .3));
  s += P(closed([[-150, 0, 1], [-150, -130, 1], [150, -130, 1], [150, 0, 1]]), lg(null, 0, 0, 0, 1, [[0, shade(wall, -.1)], [1, wall]]));
  for (let i = -130; i < 150; i += 46) s += P(brush([[i, -126], [i + rr(-3, 3), -4]], 5, { t0: .1, t1: .1 }), shade(wall, -.25), { opacity: .4 });
  s += P(closed([[-30, 0, 1], [-30, -96, 1], [34, -96, 1], [34, 0, 1]]), dark, { opacity: .85 });
  s += P(closed([[70, -100, 1], [120, -100, 1], [120, -62, 1], [70, -62, 1]]), '#6b4b36', { opacity: .7 });
  // やね
  const rf = [[-196, -120], [-100, -230], [0, -290], [100, -230], [196, -120], [100, -134], [0, -130], [-100, -134]];
  s += P(closed(rf, .8), lg(null, 0, 0, 0, 1, [[0, shade(roof, .2)], [1, shade(roof, -.2)]]));
  for (let i = 0; i < 26; i++) { const t = rr(-1, 1), bx = t * 170, by = -130 - (1 - Math.abs(t)) * 140 * rr(.3, .95); s += P(brush([[bx, by], [bx + t * 20, by + 40]], 4, { t0: .3, t1: .3, per: 3 }), pick([shade(roof, -.3), shade(roof, .35)]), { opacity: .5 }); }
  s += P(brush([[-60, -268], [0, -296], [60, -268]], 22, { t0: .2, t1: .2 }), shade(roof, -.35), { opacity: .8 });
  return G(s, { transform: T(x, y, sc), filter: L.url('wc') });
}
// いえ（かわらやね・しろかべ）: 「かわってしまった むら」
function house2(x, y, sc, o) {
  o = o || {};
  const wall = o.wall || '#f1e8da', roof = o.roof || '#5f6f8a';
  let s = E(0, 4, 210, 16, soft('#3a2a20', .3));
  s += P(closed([[-170, 0, 1], [-170, -160, 1], [170, -160, 1], [170, 0, 1]]), lg(null, 0, 0, 0, 1, [[0, shade(wall, -.12)], [1, wall]]));
  s += P(closed([[-170, -40, 1], [170, -40, 1], [170, 0, 1], [-170, 0, 1]]), '#8a6a50', { opacity: .7 });
  for (let i = -150; i < 160; i += 60) s += P(closed([[i, -130, 1], [i + 36, -130, 1], [i + 36, -80, 1], [i, -80, 1]]), '#b99a78', { opacity: .6 });
  const rf = [[-220, -150, 1], [-150, -232], [0, -250], [150, -232], [220, -150, 1], [150, -170], [0, -176], [-150, -170]];
  s += P(closed(rf, .7), lg(null, 0, 0, 0, 1, [[0, shade(roof, .25)], [1, shade(roof, -.2)]]));
  for (let i = -200; i <= 200; i += 22) s += P(brush([[i * .72, -240 + Math.abs(i) * .05], [i, -158]], 5, { t0: .1, t1: .2 }), shade(roof, -.3), { opacity: .45 });
  s += P(brush([[-160, -236], [0, -256], [160, -236]], 16, { t0: .1, t1: .1 }), shade(roof, -.35));
  return G(s, { transform: T(x, y, sc), filter: L.url('wc') });
}
// こぶね
function boat(x, y, sc, o) {
  o = o || {};
  let s = E(0, 10, 230, 22, soft('#3a2a20', .4));
  s += P(closed([[-230, -70], [-160, -64], [150, -64], [236, -78], [210, -58], [140, -8], [-150, -8], [-214, -52]]), lg(null, 0, 0, 0, 1, [[0, '#b07c52'], [1, '#6e4630']]));
  s += P(closed([[-206, -70], [-150, -82], [140, -82], [212, -76], [150, -68], [-150, -68]]), '#4a3020');
  s += P(brush([[-224, -70], [-150, -66], [150, -66], [230, -76]], 9, { t0: .05, t1: .05 }), '#d0a070', { opacity: .8 });
  for (const yy of [-44, -26]) s += P(brush([[-190, yy - 10], [0, yy], [190, yy - 10]], 3, { t0: .1, t1: .1 }), '#5a3a26', { opacity: .4 });
  s += P(brush([[-40, -80], [-30, -76], [180, -110]], 7, { t0: .1, t1: .2 }), '#9a6a3a');
  return G(s, { transform: T(x, y, sc, o.r), filter: L.url('wc') });
}
// くさ（はまの くさ）
function grass(x, y, n, o) {
  o = o || {};
  let s = '';
  const cs = o.c || ['#6f9a4f', '#88ad5a', '#557f45', '#a3b968'];
  for (let i = 0; i < n; i++) {
    const bx = x + rr(-o.w || -60, o.w || 60), h = rr(40, 110) * (o.h || 1), lean = rr(-30, 30);
    s += P(brush([[bx, y], [bx + lean * .4, y - h * .55], [bx + lean, y - h]], rr(5, 10), { t0: .05, t1: .9, min: .02 }), pick(cs), { opacity: f(rr(.7, 1)) });
  }
  return G(G(s, { filter: L.url('wcs') }), o.anim === false ? {} : { class: cl('sw'), style: 'animation-delay:-' + f(rr(0, 4)) + 's' });
}

// ------------------------------------------------------------ うみの なか
function underwater(o) {
  o = o || {};
  const st = o.st || [[0, '#9fe0e6'], [.35, '#4fb0cf'], [.75, '#2a73a8'], [1, '#1d4f86']];
  let s = P('M0 0H1600V1200H0Z', lg(null, 0, 0, 0, 1, st));
  let b = '';
  for (let i = 0; i < 12; i++) b += E(rr(-100, 1700), rr(0, 1100), rr(240, 520), rr(100, 240), soft(pick(o.blots || ['#7fd0dc', '#2f6fa8', '#5aa8c8', '#3a8ab8']), f(rr(.3, .55))));
  s += b;
  let hb = '';
  for (let i = 0; i < 5; i++) hb += P(blob(rr(0, 1600), rr(100, 1000), rr(200, 380), rr(70, 140), { j: .3, n: 9 }), pick(o.blots || ['#7fd0dc', '#2f6fa8', '#5aa8c8', '#3a8ab8']), { opacity: f(rr(.08, .15)) });
  s += G(hb, { filter: L.url('wc') });
  return s;
}
// ひかりの すじ
function rays(x0, o) {
  o = o || {};
  const g = lg(null, 0, 0, 0, 1, [[0, '#fffbe0', .65], [.6, '#e8fbff', .18], [1, '#e8fbff', 0]]);
  let s = '';
  for (let i = 0; i < (o.n || 6); i++) {
    const x = x0 + rr(-500, 500), w = rr(40, 130), sk = rr(80, 260);
    s += G(P(closed([[x - w * .3, -20, 1], [x + w * .3, -20, 1], [x + sk + w, o.h || 1000, 1], [x + sk - w, o.h || 1000, 1]]), g, { opacity: f(rr(.35, .8)) }), { class: cl('gl'), style: 'animation-delay:-' + f(rr(0, 4)) + 's;animation-duration:' + f(rr(4, 7)) + 's' });
  }
  return s;
}
// ただよう つぶ
function motes(n, o) {
  o = o || {};
  let s = '';
  for (let i = 0; i < n; i++) s += C(rr(0, 1600), rr(o.y0 || 0, o.y1 || 1100), rr(1.5, 4), o.c || '#e8fbff', { opacity: f(rr(.2, .6)) });
  return G(s, { class: cl('dr'), style: 'animation-duration:20s' });
}
// あわ
function bubbles(x, y, n, o) {
  o = o || {};
  const g = L.ctx.bub || (L.ctx.bub = rg('bub', .5, .5, .5, [[0, '#ffffff', .05], [.7, '#e6fbff', .18], [.92, '#ffffff', .75], [1, '#ffffff', 0]]));
  let s = '';
  for (let i = 0; i < n; i++) {
    const r = rr(5, o.r || 16), bx = x + rr(-(o.w || 40), o.w || 40), by = y + rr(-(o.h || 60), 20);
    s += G(C(bx, by, r, g) + C(bx - r * .35, by - r * .35, r * .22, '#fff', { opacity: .85 }), { class: cl('rise'), style: 'animation-delay:-' + f(rr(0, 7)) + 's;animation-duration:' + f(rr(5, 9)) + 's' });
  }
  return s;
}
// うみくさ（ゆれる）
function seaweed(x, y, h, o) {
  o = o || {};
  const cs = o.c || ['#3f8a5a', '#5aa86a', '#2f7050', '#7cbf6a'];
  let s = '';
  for (let i = 0; i < (o.n || 4); i++) {
    const bx = x + rr(-30, 30), hh = h * rr(.6, 1.1), pts = [];
    for (let k = 0; k <= 5; k++) pts.push([bx + Math.sin(k * 1.3 + i) * 22 * (k / 5), y - hh * k / 5]);
    s += P(brush(pts, rr(16, 28), { t0: .02, t1: .7, wob: .25 }), pick(cs), { opacity: f(rr(.75, 1)) });
  }
  return G(G(s, { filter: L.url('wcs') }), { class: cl('sw'), style: 'animation-duration:' + f(rr(4, 6)) + 's;animation-delay:-' + f(rr(0, 4)) + 's' });
}
// さんご
function coral(x, y, sc, c) {
  c = c || '#f58c7a';
  let s = '';
  const br = (x0, y0, a, len, w, d) => {
    if (d > 3 || len < 18) return;
    const x1 = x0 + Math.sin(a) * len, y1 = y0 - Math.cos(a) * len;
    s += P(brush([[x0, y0], [(x0 + x1) / 2 + rr(-6, 6), (y0 + y1) / 2], [x1, y1]], w, { t0: .02, t1: .3, min: .5 }), vary(c, .08));
    s += C(x1, y1, w * .45, shade(c, .3), { opacity: .8 });
    br(x1, y1, a - rr(.3, .6), len * rr(.62, .8), w * .78, d + 1);
    br(x1, y1, a + rr(.3, .6), len * rr(.62, .8), w * .78, d + 1);
  };
  br(0, 0, rr(-.15, .15), 90, 26, 0);
  return G(s, { transform: T(x, y, sc), filter: L.url('wcs') });
}
function rock(x, y, w, h, c) {
  c = c || '#5a6f8a';
  return G(P(blob(x, y, w, h, { j: .15 }), lg(null, 0, 0, 0, 1, [[0, shade(c, .25)], [1, shade(c, -.25)]])) + P(blob(x - w * .2, y - h * .35, w * .5, h * .3, { j: .2 }), shade(c, .4), { opacity: .4 }), { filter: L.url('wc') });
}
// うみの そこの すな
function seabed(y, o) {
  o = o || {};
  const top = [];
  for (let i = 0; i <= 10; i++) { const x = -40 + i * 168; top.push([x, y + Math.sin(x / 300 + (o.ph || 0)) * 30 + rr(-10, 10)]); }
  let s = P(closed([[-40, H + 40, 1]].concat(top).concat([[1640, H + 40, 1]]), .9), lg(null, 0, 0, 0, 1, o.st || [[0, '#cfe0c8'], [1, '#a9c2a8']]));
  let g = '';
  for (let i = 0; i < 8; i++) g += E(rr(0, 1600), rr(y + 50, H), rr(140, 320), rr(24, 50), soft(pick(['#e6efd8', '#8fae9a']), .5));
  for (let i = 0; i < 50; i++) g += C(fi(rr(0, 1600)), fi(rr(y + 30, H)), f(rr(1.5, 3.4)), pick(['#fffbe8', '#7f9a88']), { opacity: .5 });
  return G(s, { filter: L.url('wc') }) + g;
}
// きらきら
function sparkles(pts, o) {
  o = o || {};
  let s = '';
  for (const [x, y, r] of pts) {
    const rr2 = r || 14;
    s += G(E(x, y, rr2 * 1.6, rr2 * 1.6, soft(o.glow || '#fff6c8', .6)) + P('M' + f(x) + ' ' + f(y - rr2) + 'Q' + f(x + rr2 * .15) + ' ' + f(y - rr2 * .15) + ' ' + f(x + rr2) + ' ' + f(y) + 'Q' + f(x + rr2 * .15) + ' ' + f(y + rr2 * .15) + ' ' + f(x) + ' ' + f(y + rr2) + 'Q' + f(x - rr2 * .15) + ' ' + f(y + rr2 * .15) + ' ' + f(x - rr2) + ' ' + f(y) + 'Q' + f(x - rr2 * .15) + ' ' + f(y - rr2 * .15) + ' ' + f(x) + ' ' + f(y - rr2) + 'Z', o.c || '#fffbe6'),
      { class: cl('tw'), style: 'animation-delay:-' + f(rr(0, 2.6)) + 's' });
  }
  return s;
}

// ------------------------------------------------------------ りゅうぐうじょう
function palace(x, y, sc, o) {
  o = o || {};
  const red = lg(null, 0, 0, 1, 0, [[0, '#f27a5e'], [.5, '#dc4a40'], [1, '#a8303a']]);
  const roof = lg(null, 0, 0, 0, 1, [[0, '#8fe0cc'], [.55, '#3fa89c'], [1, '#257479']]);
  const wall = lg(null, 0, 0, 0, 1, [[0, '#fffaf0'], [1, '#eedcc4']]);
  const gold = '#f6d272', goldD = '#d9a23e';
  let s = '';
  s += E(0, -300, 700, 460, soft('#fff4cc', .6));
  // やね（そりかえる）
  const rf = (cx, cy, w, h) => {
    const pts = [[cx - w * .56, cy + h * .12], [cx - w * .42, cy - h * .2], [cx - w * .2, cy - h * .72], [cx, cy - h], [cx + w * .2, cy - h * .72], [cx + w * .42, cy - h * .2], [cx + w * .56, cy + h * .12], [cx + w * .4, cy - h * .02], [cx, cy - h * .08], [cx - w * .4, cy - h * .02]];
    let r = P(closed(pts, .9), roof);
    let ln = '';
    for (let i = -5; i <= 5; i++) ln += 'M' + fi(cx + i * w * .036) + ' ' + fi(cy - h * .95) + 'L' + fi(cx + i * w * .085 + rr(-2, 2)) + ' ' + fi(cy - h * .1);
    r += P(ln, 'none', { stroke: '#1f6a70', 'stroke-width': 3.5, 'stroke-linecap': 'round', opacity: .3 });
    r += P(brush([[cx - w * .2, cy - h * .74], [cx, cy - h * 1.02], [cx + w * .2, cy - h * .74]], h * .16, { t0: .1, t1: .1 }), '#b8f0e0', { opacity: .45 });
    r += P(brush([[cx - w * .55, cy + h * .1], [cx - w * .3, cy - h * .06], [cx + w * .3, cy - h * .06], [cx + w * .55, cy + h * .1]], h * .1, { t0: .04, t1: .04 }), gold);
    r += C(cx - w * .56, cy + h * .1, h * .09, gold) + C(cx + w * .56, cy + h * .1, h * .09, gold);
    return r;
  };
  // はしらの ある へや
  const hall = (cx, by, w, h, cols) => {
    let r = P(closed([[cx - w / 2, by, 1], [cx - w / 2, by - h, 1], [cx + w / 2, by - h, 1], [cx + w / 2, by, 1]]), wall);
    r += P(closed([[cx - w / 2, by - h * .62, 1], [cx + w / 2, by - h * .62, 1], [cx + w / 2, by - h * .1, 1], [cx - w / 2, by - h * .1, 1]]), lg(null, 0, 0, 0, 1, [[0, '#ffe9a8'], [1, '#ffc768']]), { opacity: .85 });
    for (let i = 0; i <= cols; i++) { const px = cx - w / 2 + i * w / cols; r += P(closed([[px - 7, by, 1], [px - 7, by - h, 1], [px + 7, by - h, 1], [px + 7, by, 1]]), red); }
    r += P(closed([[cx - w / 2 - 6, by - h * .12, 1], [cx + w / 2 + 6, by - h * .12, 1], [cx + w / 2 + 6, by - h * .02, 1], [cx - w / 2 - 6, by - h * .02, 1]]), goldD);
    let bl = '';
    for (let i = 0; i < cols * 3; i++) { const px = cx - w / 2 + (i + .5) * w / cols / 3; bl += 'M' + fi(px) + ' ' + fi(by - h * .12) + 'V' + fi(by - h * .26); }
    r += P(bl, 'none', { stroke: goldD, 'stroke-width': 4 });
    r += P(closed([[cx - w / 2 - 6, by - h * .28, 1], [cx + w / 2 + 6, by - h * .28, 1], [cx + w / 2 + 6, by - h * .24, 1], [cx - w / 2 - 6, by - h * .24, 1]]), gold);
    return r;
  };
  // かべ（よこに のびる）
  for (const sx of [-1, 1]) {
    s += P(closed([[sx * 160, -60, 1], [sx * 520, -60, 1], [sx * 520, -150, 1], [sx * 160, -150, 1]]), wall);
    s += P(brush([[sx * 150, -156], [sx * 340, -162], [sx * 530, -156]], 22, { t0: .02, t1: .02 }), roof);
    s += P(brush([[sx * 150, -146], [sx * 530, -146]], 5, { t0: .02, t1: .02 }), gold);
    s += hall(sx * 380, -150, 160, 100, 3) + rf(sx * 380, -250, 250, 70) + hall(sx * 380, -268, 90, 60, 2) + rf(sx * 380, -330, 160, 55);
    s += C(sx * 380, -392, 9, gold);
  }
  // だいざ・かいだん
  s += P(closed([[-560, 0, 1], [-540, -60, 1], [540, -60, 1], [560, 0, 1]]), lg(null, 0, 0, 0, 1, [[0, '#f6ecda'], [1, '#cdb89e']]));
  for (let i = 0; i < 4; i++) s += P(closed([[-110 - i * 16, -60 + i * 15, 1], [110 + i * 16, -60 + i * 15, 1], [110 + i * 16, -46 + i * 15, 1], [-110 - i * 16, -46 + i * 15, 1]]), shade('#f6ecda', -i * .04));
  // りゅうぐうもん（しろい だい と アーチ）
  s += P(closed([[-200, -60, 1], [-186, -270, 1], [186, -270, 1], [200, -60, 1]]), wall);
  s += P(brush([[-150, -250], [-170, -150], [-160, -80]], 40, { t0: .3, t1: .3 }), '#e2ccb0', { opacity: .35 });
  s += P('M-74 -60V-190C-74 -240 74 -240 74 -190V-60Z', '#a8303a', { opacity: .9 });
  s += P('M-62 -60V-186C-62 -228 62 -228 62 -186V-60Z', rg(null, .5, .7, .7, [[0, '#fffbe0'], [.6, '#ffd98a'], [1, '#f0a64a']]));
  s += P(brush([[-220, -276], [0, -290], [220, -276]], 26, { t0: .03, t1: .03 }), roof) + P(brush([[-210, -266], [210, -266]], 6, { t0: .02, t1: .02 }), gold);
  // うえの たかどの
  s += hall(0, -290, 230, 120, 4) + rf(0, -410, 420, 110);
  s += hall(0, -430, 130, 76, 2) + rf(0, -506, 260, 90);
  s += P(brush([[0, -590], [0, -640]], 10, { t0: .1, t1: .1 }), goldD) + C(0, -652, 16, rg(null, .4, .35, .7, [[0, '#fff6c8'], [1, '#f0b84a']]));
  return G(G(s, { filter: L.url('wc') }), { transform: T(x, y, sc) });
}
// ちょうちん・ひかる たま
function lantern(x, y, r) {
  return G(E(x, y, r * 3, r * 3, soft('#ffe9a8', .6)) + P(blob(x, y, r, r * 1.15, { j: .04 }), rg(null, .4, .35, .7, [[0, '#fff6d0'], [.6, '#ffc75a'], [1, '#f08a3a']])) +
    E(x, y - r * 1.15, r * .4, r * .15, '#7a4a2e') + E(x, y + r * 1.15, r * .4, r * .15, '#7a4a2e'), { class: cl('gl'), style: 'animation-delay:-' + f(rr(0, 4)) + 's' });
}
// けむり（もくもく）
function smoke(x, y, w, h, o) {
  o = o || {};
  let s = '';
  const cs = o.c || ['#ffffff', '#f4efff', '#e9e4f8', '#fff8ee'];
  for (let i = 0; i < (o.n || 18); i++) {
    const t = i / (o.n || 18), cy = y - t * h, cx = x + Math.sin(t * 7) * w * .25 * t + rr(-w * .1, w * .1), r = w * (.18 + t * .22) * rr(.8, 1.2);
    s += P(blob(cx, cy, r, r * .8, { j: .18 }), pick(cs), { opacity: f(rr(.5, .85) * (1 - t * .5)) });
  }
  return G(s, { filter: L.url('wc') });
}

module.exports = { sky, sun, cloud, mountains, sea, beach, pine, hut, house2, boat, grass, underwater, rays, motes, bubbles, seaweed, coral, rock, seabed, sparkles, palace, lantern, smoke };
