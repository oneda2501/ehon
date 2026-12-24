// ページ ごとの え
var PG = (function () {
  var f = K.f, mix = K.mix, dk = K.dk, lt = K.lt;
  function tap(inner) { return '<g class="tap">' + inner + '</g>'; }
  // やまの けしき（とおく→ちかく）
  //  o: {sky, fuji:[x,y,w,h], far, mid, near, tint, groundY, hillCols}
  function land(c, r, o) {
    var s = SC.sky(c, o.sky || 'morning');
    if (o.sun) s += SC.sun(c, o.sun[0], o.sun[1], o.sun[2], o.sun[3] || '#ffe7a8', o.sun[4]);
    if (o.clouds) o.clouds.forEach(function (q) { s += SC.cloud(c, r, q[0], q[1], q[2], q[3]); });
    if (o.fuji) s += SC.fuji(c, o.fuji[0], o.fuji[1], o.fuji[2], o.fuji[3], o.fuji[4]);
    var haze = o.haze || '#dfe8ee';
    var far = SC.ridge(c, r, o.farY || 640, 1, o.farPeaks || [[200, 120, 260], [700, 70, 240], [1250, 150, 300]], o.farCol || '#9fb3cc', { base: haze, rough: 6 });
    s += '<g' + c.filt('edge', 3) + '>' + far.d + '</g>';
    var mid = SC.ridge(c, r, o.midY || 720, 1, o.midPeaks || [[0, 140, 260], [520, 90, 300], [1100, 120, 260], [1600, 160, 240]], o.midCol || '#7fa392', { base: lt(o.midCol || '#7fa392', 0.45), rough: 10, rim: dk(o.midCol || '#7fa392', 0.2), ro: 0.3 });
    var midF = SC.forest(c, r, mid.pts, o.midTrees || 80, o.midTreeCols || ['#5f8a78', '#6f9a84', '#86ab92', '#527a6c'], 34, 120, { op: 0.75 });
    s += '<g' + c.filt('paint', 5, 0.035) + '>' + mid.d + midF + '</g>';
    // うすい もや
    s += '<rect x="0" y="' + ((o.midY || 720) - 60) + '" width="1600" height="200" fill="' + c.lg([[0, haze, 0], [0.5, haze, o.mist || 0.3], [1, haze, 0]], 0, 0, 0, 1) + '"/>';
    return s;
  }
  // ちかくの じめん（ゆるい おか）
  function ground(c, r, y, cols, o) {
    o = o || {};
    var pts = [];
    for (var i = 0; i <= 12; i++) { var x = -40 + i * 140; pts.push([x, y + (o.wave ? Math.sin(i * 0.8 + (o.ph || 0)) * o.wave : 0) + (r() - 0.5) * 14 + (o.tilt || 0) * (x - 800) / 800]); }
    var d = K.smooth(pts, false) + 'L1640 1240L-40 1240Z';
    var s = '<path d="' + d + '" fill="' + c.lg([[0, cols[0]], [0.35, cols[1]], [1, cols[2]]], 0, y - 40, 0, 1200, 1) + '"/>';
    // ひかりの むら
    for (var k = 0; k < 6; k++) s += '<ellipse cx="' + f(r() * 1600) + '" cy="' + f(y + 60 + r() * 260) + '" rx="' + f(200 + r() * 260) + '" ry="' + f(40 + r() * 60) + '" fill="' + c.glow(k % 2 ? lt(cols[1], 0.35) : dk(cols[2], 0.15), 0.5) + '"/>';
    // ぬりの むら（にじみ）
    for (var j = 0; j < 8; j++) s += '<ellipse cx="' + f(r() * 1600) + '" cy="' + f(y + 80 + r() * (1150 - y)) + '" rx="' + f(160 + r() * 220) + '" ry="' + f(30 + r() * 50) + '" fill="' + c.glow(j % 3 === 0 ? mix(cols[1], '#f0dc80', 0.45) : j % 3 === 1 ? lt(cols[0], 0.4) : dk(cols[1], 0.2), 0.45) + '"/>';
    s += '<path d="' + K.smooth(pts, false) + '" fill="none" stroke="' + lt(cols[0], 0.3) + '" stroke-width="6" opacity=".5"/>';
    return { d: '<g' + c.filt('edge', 3) + '>' + s + '</g>', pts: pts };
  }

  // ===== p1 ひょうし =====
  function p1(c, r) {
    var s = land(c, r, {
      sky: 'morning', sun: [560, 380, 46, '#ffe2a0', 0.9],
      clouds: [[420, 230, 320], [1240, 300, 380], [900, 160, 260]],
      fuji: [980, 650, 360, 250, 0.75], farY: 660, midY: 760, midTrees: c.cover ? 50 : 80
    });
    s += SC.rays(c, 560, 380, 9, 1100, '#fff3c8', 0.35, 0.2, 1.3);
    var gr = ground(c, r, 840, ['#a9cf7a', '#86bb64', '#5f9a4e'], { wave: 16 });
    s += gr.d;
    s += SC.grass(c, r, 0, 1600, function (x, r) { return SC.heightAt(gr.pts, x) + 10 + r() * 340; }, 260, ['#4f8a44', '#6fa955', '#93c46c', '#3f7838'], 30, 3, 0.5);
    if (!c.cover) {
      s += SC.tree(c, r, 150, 980, 1.25, {});
      s += SC.tree(c, r, 1500, 960, 1.05, { cols: ['#47805a', '#609e62', '#86bb6c', '#b4d68a'] });
    } else {
      s += SC.tree(c, r, 260, 900, 0.9, {});
    }
    // どうぶつ たち
    s += SC.shadow(c, 1180, 900, 110, 18, 0.35);
    s += tap(CH.shika(c, { x: 1120, y: 905, s: 0.95, flip: true, look: [-2, 0] }));
    s += SC.shadow(c, 790, 1012, 250, 32, 0.45);
    var kin = CH.kin(c, { x: -10, y: -150, s: 0.82, legs: 'ride', eyes: 'happy', face: 'open', arms: { l: [-70, -140, -60, -86], r: [86, -200, 104, -262] }, seed: 3, nofilt: 1, anim: 'none' });
    s += tap(CH.bear4(c, { x: 760, y: 1010, s: 1.22, front: '<g>' + kin + '</g>' }));
    s += SC.shadow(c, 470, 1040, 80, 14, 0.4);
    s += tap(CH.saru(c, { x: 470, y: 1040, s: 0.95, eyes: 'happy', face: 'open', arms: { l: [-70, -150, -76, -196], r: [60, -110, 64, -72] } }));
    s += SC.shadow(c, 1160, 1080, 70, 12, 0.4);
    s += tap(CH.usagi(c, { x: 1160, y: 1080, s: 1.05, look: [-2, 0], arms: { l: [-40, -90, -50, -110], r: [36, -70, 40, -50] } }));
    s += SC.flowers(c, r, [[330, 1120], [380, 1150], [620, 1130], [960, 1150], [1010, 1120], [1260, 1140], [1310, 1110], [260, 1080], [1400, 1090]], ['#f7a6b8', '#fff4f0', '#f6d36b']);
    s += SC.grass(c, r, 0, 1600, function (x, r) { return 1110 + r() * 100; }, 140, ['#3f7838', '#5f9a4e', '#86bb64'], 44, 4, 0.7);
    s += SC.butterfly(c, 470, 620, '#ffd76a', 1) + SC.butterfly(c, 1060, 500, '#f9b0c4', 0.9, 2);
    return s;
  }


  // まさかり（はは みせない・まるい きの おもちゃ ふう）。きんたろうの ローカル ざひょう
  function masakari(c) {
    var s = '';
    s += '<path d="M26 -96L156 -300" stroke="#5e3e2a" stroke-width="17" stroke-linecap="round"/>' +
      '<path d="M22 -100L150 -300" stroke="#c99a6a" stroke-width="6" stroke-linecap="round" opacity=".7"/>';
    // あたま（おのの かたち を ひかえめに。はは まるく、ひからせない）
    var U = [0.54, -0.84], V = [0.84, 0.54], P0 = [146, -290];
    var hp = [[-14, -26], [14, -26], [20, 0], [44, 64], [34, 88], [0, 96], [-34, 88], [-44, 64], [-20, 0]].map(function (q) { return [P0[0] + q[0] * U[0] + q[1] * V[0], P0[1] + q[0] * U[1] + q[1] * V[1]]; });
    var hd = K.smooth(hp, true);
    s += c.pt(hd, c.rg([[0, '#d8cbb4'], [0.6, '#a5998a'], [1, '#6f665c']], 0.3, 0.3, 0.9), { shc: '#4a423a', sh: [3, 4] });
    s += '<circle cx="' + f(P0[0] + 30 * V[0]) + '" cy="' + f(P0[1] + 30 * V[1]) + '" r="10" fill="' + CH.COL.red + '" opacity=".9"/>';
    s += '<path d="M136 -270q-6 24 4 40M136 -270q8 22 -2 42" stroke="' + CH.COL.red + '" stroke-width="5" fill="none" stroke-linecap="round" opacity=".8"/>';
    return '<g' + c.filt('paint', 3, 0.05) + '>' + s + '</g>';
  }
  function puff(c, r, x, y, sz, n, col) {
    var d = '';
    for (var i = 0; i < (n || 5); i++) d += K.blob(x + (r() - 0.5) * sz * 2, y - r() * sz * 0.6, sz * (0.3 + r() * 0.4), sz * (0.25 + r() * 0.3), r, 0.2, 7);
    return '<path class="' + c.p + 'puff" d="' + d + '" fill="' + (col || '#e9d6b0') + '" opacity=".7"/>';
  }
  function meadow(c, r, y, o) {
    o = o || {};
    var gr = ground(c, r, y, o.cols || ['#a9cf7a', '#86bb64', '#5f9a4e'], { wave: o.wave || 14, ph: o.ph || 0 });
    var s = gr.d;
    s += SC.grass(c, r, 0, 1600, function (x, r) { return SC.heightAt(gr.pts, x) + 10 + r() * (1200 - y); }, o.n || 240, o.gcols || ['#4f8a44', '#6fa955', '#93c46c', '#3f7838'], 30, 3, 0.5);
    return { d: s, pts: gr.pts };
  }
  function fgGrass(c, r, y, cols) {
    return SC.grass(c, r, 0, 1600, function (x, r) { return y + r() * (1220 - y); }, 150, cols || ['#3f7838', '#5f9a4e', '#86bb64'], 46, 4, 0.7);
  }
  function scatterFlowers(c, r, n, y0, y1, cols, sz) {
    var pts = [];
    for (var i = 0; i < n; i++) pts.push([r() * 1600, y0 + r() * (y1 - y0), sz || 1.3]);
    return SC.flowers(c, r, pts, cols || ['#f7a6b8', '#fff4f0', '#f6d36b', '#c9b2f0']);
  }
  function dohyo(c, r, x, y, rx, ry) {
    var s = '<ellipse cx="' + x + '" cy="' + y + '" rx="' + (rx + 30) + '" ry="' + (ry + 14) + '" fill="' + c.glow('#c9a46a', 0.6) + '"/>';
    s += '<path d="' + K.blob(x, y, rx, ry, r, 0.03, 14) + '" fill="' + c.rg([[0, '#f0d9a8'], [0.8, '#dcbc84'], [1, '#c8a06a']], 0.5, 0.45, 0.6) + '"/>';
    // わら の なわ
    var st = [];
    for (var i = 0; i < 60; i++) { var a = i / 60 * 6.283; st.push('M' + f(x + Math.cos(a) * rx) + ' ' + f(y + Math.sin(a) * ry) + 'l' + f(-Math.sin(a) * 14) + ' ' + f(Math.cos(a) * 5)); }
    s += '<ellipse cx="' + x + '" cy="' + y + '" rx="' + rx + '" ry="' + ry + '" fill="none" stroke="#b98d4c" stroke-width="16"/>' + c.strokes(st, '#f4dc9c', 4, 0.7);
    return '<g' + c.filt('paint', 6, 0.03) + '>' + s + '</g>';
  }
  function bank(c, r, pts, col) {
    return '<path d="' + K.smooth(pts, true) + '" fill="' + col + '"/>';
  }

  // ===== p2 うまれた =====
  function p2(c, r) {
    var s = land(c, r, {
      sky: 'dawn', sun: [1240, 640, 54, '#ffd2a0', 0.9],
      clouds: [[360, 240, 340, { col: '#fff1ec', sh: '#d9b9d6' }], [1100, 200, 300, { col: '#ffe9e0', sh: '#d6b4cf' }]],
      farY: 650, farCol: '#a7a8cc', haze: '#f3dcd4', midY: 760, midCol: '#8a9c9a', midTreeCols: ['#6d8584', '#7f9590', '#95a89e', '#5f7676'], mist: 0.55
    });
    var m = meadow(c, r, 860, { cols: ['#b9cf8a', '#93b872', '#6b9a58'] });
    s += m.d;
    s += SC.cedar(c, r, 90, 900, 420, '#4f6e5c') + SC.cedar(c, r, 200, 880, 330, '#5e7c66', 0.9);
    s += SC.hut(c, r, 560, 900, 1.15, { lit: 1 });
    s += SC.cedar(c, r, 1500, 930, 480, '#4a6a58');
    s += SC.shadow(c, 1000, 1080, 150, 24, 0.4);
    var bb = CH.baby(c, { x: 10, y: -276, s: 1.45 });
    s += tap(CH.mom(c, { x: 1000, y: 1080, s: 1.15, pose: 'hold', mid: bb, tilt: -6 }));
    s += scatterFlowers(c, r, 10, 1060, 1180, ['#fbd0d8', '#fff4f0', '#f6d36b']);
    s += fgGrass(c, r, 1100);
    s += SC.sparkles(c, r, 8, 1100, 380, 1500, 620, '#fff4d8', 9);
    return s;
  }

  // ===== p3 ちからもち、まさかり =====
  function p3(c, r) {
    var s = land(c, r, {
      sky: 'morning', sun: [260, 220, 50, '#fff1b8'],
      clouds: [[620, 200, 360], [1300, 260, 300], [200, 420, 240]],
      fuji: [1280, 640, 300, 210, 0.6], farY: 640, midY: 740
    });
    var m = meadow(c, r, 830, { wave: 30, ph: 1 });
    s += m.d;
    s += SC.tree(c, r, 1420, 960, 1.15);
    // ちいさな ともだち（とおく）
    s += tap(CH.usagi(c, { x: 1150, y: 920, s: 0.7, eyes: 'open', look: [-2, 0], arms: { l: [-40, -90, -46, -110], r: [36, -70, 40, -50] } }));
    // かぜの すじ
    s += c.strokes(['M260 760q80 -10 160 0', 'M200 820q100 -12 200 0', 'M300 880q70 -8 140 0'], '#fffaf0', 6, 0.6);
    s += SC.shadow(c, 760, 1060, 170, 26, 0.45);
    s += tap(CH.kin(c, {
      x: 760, y: 1060, s: 1.5, legs: 'run', face: 'open', eyes: 'open', look: [3, 0], brow: -2,
      arms: { l: [-80, -120, -104, -96], r: [100, -110, 74, -166] }, frontR: 1, propMid: masakari(c), anim: 'bob'
    }));
    s += puff(c, r, 600, 1050, 40, 5) + puff(c, r, 520, 1060, 28, 4);
    s += SC.flowers(c, r, [[200, 1120], [270, 1150], [1150, 1130], [1220, 1150], [980, 1160], [420, 1170]], ['#f7a6b8', '#fff4f0', '#f6d36b']);
    s += fgGrass(c, r, 1110);
    s += SC.butterfly(c, 1000, 600, '#ffd76a', 1.1) + SC.butterfly(c, 420, 640, '#bfe3ff', 0.9, 2);
    return s;
  }

  // ===== p4 ともだち =====
  function p4(c, r) {
    var s = land(c, r, {
      sky: 'noon', sun: [1380, 170, 46, '#fff4c4'],
      clouds: [[400, 230, 380], [1000, 170, 300]],
      farY: 620, midY: 720, farPeaks: [[300, 110, 280], [900, 60, 260], [1400, 130, 260]]
    });
    var m = meadow(c, r, 800, { cols: ['#b3d67c', '#8cc266', '#629e50'] });
    s += m.d;
    s += SC.tree(c, r, 1330, 900, 1.35, {});
    s += scatterFlowers(c, r, 26, 840, 1000, null, 1.1);
    s += SC.shadow(c, 420, 1010, 120, 20, 0.4);
    s += tap(CH.bear(c, { x: 420, y: 1010, s: 1.05, eyes: 'happy', face: 'open', arms: { l: [-120, -190, -150, -250], r: [110, -170, 116, -120] } }));
    s += SC.shadow(c, 1190, 960, 100, 16, 0.35);
    s += tap(CH.shika(c, { x: 1190, y: 960, s: 1.0, flip: true }));
    s += SC.shadow(c, 800, 1060, 110, 20, 0.45);
    s += tap(CH.kin(c, { x: 800, y: 1060, s: 1.2, legs: 'stand', eyes: 'happy', face: 'open', arms: { l: [-96, -190, -120, -236], r: [96, -190, 120, -236] } }));
    s += SC.shadow(c, 610, 1110, 60, 12, 0.4);
    s += tap(CH.usagi(c, { x: 610, y: 1110, s: 1.0, anim: 'hop', eyes: 'happy', face: 'open', arms: { l: [-40, -90, -50, -112], r: [40, -90, 50, -112] } }));
    s += SC.shadow(c, 1000, 1110, 70, 12, 0.4);
    s += tap(CH.saru(c, { x: 1000, y: 1110, s: 1.0, eyes: 'open', face: 'open', look: [-2, 0], arms: { l: [-60, -110, -64, -70], r: [70, -150, 80, -196] } }));
    s += SC.flowers(c, r, [[100, 1150], [180, 1120], [300, 1170], [1300, 1160], [1420, 1130], [1500, 1170], [760, 1180]], ['#f7a6b8', '#fff4f0', '#f6d36b', '#c9b2f0']);
    s += fgGrass(c, r, 1120);
    s += SC.butterfly(c, 700, 560, '#ffd76a', 1.1) + SC.butterfly(c, 960, 640, '#f9b0c4', 1, 2) + SC.butterfly(c, 240, 700, '#bfe3ff', 0.9);
    return s;
  }

  // ===== p5 すもう（ちいさな ともだち と） =====
  function p5(c, r) {
    var s = land(c, r, {
      sky: 'after', sun: [1360, 260, 46, '#fff0c0'],
      clouds: [[300, 200, 340], [900, 250, 280]],
      farY: 640, midY: 730
    });
    var m = meadow(c, r, 800, { cols: ['#b7d282', '#93c06a', '#6aa054'] });
    s += m.d;
    s += SC.tree(c, r, 150, 920, 1.2) + SC.tree(c, r, 1480, 900, 1.1, { cols: ['#47805a', '#609e62', '#86bb6c', '#b4d68a'] });
    s += dohyo(c, r, 800, 1000, 470, 120);
    // みている くま と しか
    s += tap(CH.bear(c, { x: 330, y: 930, s: 0.85, eyes: 'happy', face: 'open', arms: { l: [-120, -200, -110, -270], r: [120, -200, 110, -270] }, anim: 'bob' }));
    s += tap(CH.shika(c, { x: 1260, y: 920, s: 0.85, flip: true, face: 'open' }));
    // きんたろう と さる（おしあい）
    s += SC.shadow(c, 760, 1060, 110, 18, 0.4);
    s += tap(CH.kin(c, { x: 720, y: 1060, s: 1.2, legs: 'wide', eyes: 'open', face: 'smile', look: [3, 0], arms: { l: [-40, -130, 40, -150], r: [100, -150, 130, -160] }, frontL: 1 }));
    s += '<g transform="rotate(-10 930 1060)">' + tap(CH.saru(c, { x: 930, y: 1060, s: 1.15, flip: true, legs: 'wide', face: 'open', eyes: 'shut', arms: { l: [-60, -110, -80, -120], r: [60, -110, 80, -120] } })) + '</g>';
    // ころりん うさぎ
    s += '<g transform="translate(470 1090) rotate(-40)">' + '<g class="' + c.p + 'roll">' + CH.usagi(c, { x: 0, y: 70, s: 1.0, eyes: 'happy', face: 'open', arms: { l: [-40, -90, -50, -110], r: [40, -90, 50, -110] }, legs: 'up' }) + '</g></g>';
    s += puff(c, r, 540, 1100, 34, 5) + puff(c, r, 860, 1080, 26, 4);
    s += c.strokes(['M380 980q-20 -40 0 -80', 'M350 1010q-30 -50 -6 -110'], '#fffaf0', 5, 0.6);
    s += fgGrass(c, r, 1140);
    return s;
  }

  // ===== p6 まるたを はこぶ =====
  function p6(c, r) {
    var s = land(c, r, {
      sky: 'noon', sun: [300, 180, 44, '#fff4c4'],
      clouds: [[700, 200, 360], [1350, 240, 300]],
      farY: 600, midY: 690
    });
    // むこう ぎし
    s += '<path d="' + K.smooth([[-40, 720], [400, 700], [900, 720], [1300, 700], [1640, 715]], false) + 'L1640 800L-40 800Z" fill="' + c.lg([[0, '#9cc372'], [1, '#6f9f58']], 0, 0, 0, 1) + '"/>';
    s += SC.river(c, r, function (x) { return 770 + Math.sin(x / 300) * 8; }, function (x) { return 900 + Math.sin(x / 260 + 1) * 10; });
    // ながされた はし の くい
    s += '<g' + c.filt('paint', 3, 0.05) + '>' + [700, 770].map(function (x, i) { return '<path d="M' + x + ' ' + (820 + i * 10) + 'l6 -50l14 0l4 54z" fill="#6a4a34"/>'; }).join('') + '</g>';
    s += SC.sparkles(c, r, 14, 0, 780, 1600, 890, '#ffffff', 9);
    var m = meadow(c, r, 900, { cols: ['#a9cf7a', '#86bb64', '#5f9a4e'], wave: 10 });
    s += m.d;
    s += SC.tree(c, r, 1480, 1000, 1.0);
    s += tap(CH.usagi(c, { x: 1260, y: 1040, s: 0.85, flip: true, face: 'o', eyes: 'open', look: [-2, -2], arms: { l: [-36, -90, -46, -110], r: [36, -90, 46, -110] } }));
    s += tap(CH.saru(c, { x: 1120, y: 1000, s: 0.8, flip: true, face: 'open', eyes: 'open', look: [-2, -2], arms: { l: [-70, -150, -80, -190], r: [70, -150, 80, -190] } }));
    // きんたろうと まるた
    s += SC.shadow(c, 600, 1110, 300, 30, 0.45);
    var lg = SC.log(c, 230, -372, 980, -388, 92, { seed: 5 });
    var lgK = '<g transform="translate(-600 0)">' + lg + '</g>';
    s += tap(CH.kin(c, { x: 600, y: 1110, s: 1.15, legs: 'step', face: 'smile', eyes: 'happy', brow: -2, arms: { l: [-84, -240, -62, -336], r: [84, -240, 70, -340] }, frontL: 1, frontR: 1, propMid: lgK, anim: 'bob' }));
    s += c.strokes(['M240 760q-10 -24 4 -44', 'M990 760q10 -24 -4 -44'], '#fff', 5, 0.5);
    s += fgGrass(c, r, 1130);
    return s;
  }

  // ===== p7 はしの できあがり =====
  function p7(c, r) {
    var s = land(c, r, {
      sky: 'noon', sun: [1360, 160, 44, '#fff4c4'],
      clouds: [[400, 180, 340], [1000, 260, 260]],
      farY: 600, midY: 690
    });
    s += '<path d="' + K.smooth([[-40, 720], [400, 705], [900, 715], [1300, 700], [1640, 712]], false) + 'L1640 800L-40 800Z" fill="' + c.lg([[0, '#9cc372'], [1, '#6f9f58']], 0, 0, 0, 1) + '"/>';
    s += SC.river(c, r, function (x) { return 760 + Math.sin(x / 300) * 8; }, function (x) { return 1240; }, { c2: '#5d9cc4' });
    s += SC.sparkles(c, r, 22, 0, 780, 1600, 1180, '#ffffff', 10);
    // ちかくの きし（したの ひだり と みぎ）
    s += '<g' + c.filt('paint', 7, 0.02) + '>' + bank(c, r, [[-40, 960], [200, 940], [420, 980], [560, 1060], [600, 1240], [-40, 1240]], c.lg([[0, '#9cc774'], [1, '#5f9a4e']], 0, 0, 0, 1)) +
      bank(c, r, [[1640, 760], [1340, 780], [1180, 820], [1120, 900], [1240, 980], [1640, 1000]], c.lg([[0, '#a7cf7e'], [1, '#6aa058']], 0, 0, 0, 1)) + '</g>';
    s += SC.rock(c, r, 1150, 1010, 60, 40) + SC.rock(c, r, 520, 1100, 70, 50, '#a19a8c');
    // まるたの はし
    s += SC.shadow(c, 800, 1000, 380, 22, 0.3, '#1f4f6a');
    s += SC.log(c, 360, 990, 1230, 860, 70, { seed: 9 });
    // わたる どうぶつ
    s += tap(CH.shika(c, { x: 930, y: 925, s: 0.8, walk: 1 }));
    s += tap(CH.usagi(c, { x: 640, y: 960, s: 0.85, eyes: 'open', look: [3, 0], arms: { l: [-50, -70, -66, -80], r: [50, -70, 66, -80] } }));
    // まつ くま と さる
    s += tap(CH.bear(c, { x: 250, y: 1060, s: 0.9, eyes: 'open', face: 'smile', look: [3, -1], arms: { l: [-110, -170, -116, -120], r: [120, -230, 100, -300] }, back: '' }));
    s += tap(CH.saru(c, { x: 420, y: 1130, s: 0.9, eyes: 'happy', face: 'open', arms: { l: [-60, -110, -64, -70], r: [70, -150, 84, -196] } }));
    // むこうぎしの きんたろう
    s += tap(CH.kin(c, { x: 1380, y: 900, s: 0.95, legs: 'wide', eyes: 'happy', face: 'open', arms: { l: [-90, -200, -110, -250], r: [96, -170, 120, -200] } }));
    s += SC.grass(c, r, 0, 520, function (x, r) { return 1120 + r() * 100; }, 60, ['#3f7838', '#5f9a4e'], 44, 4, 0.7);
    return s;
  }

  // ===== p8 うさぎを たすける =====
  function p8(c, r) {
    var s = SC.sky(c, 'noon', 600);
    s += SC.cloud(c, r, 400, 160, 340) + SC.cloud(c, r, 1200, 120, 280);
    var far = SC.ridge(c, r, 420, 1, [[300, 120, 300], [1200, 140, 320]], '#9fb3cc', { base: '#dfe8ee' });
    s += far.d;
    s += SC.river(c, r, function (x) { return 470 + Math.sin(x / 300) * 6; }, function (x) { return 1240; }, { c0: '#5d9fc8', c1: '#7fbfdc', c2: '#4a8ab5' });
    // なみ
    var wv = [];
    for (var i = 0; i < 40; i++) { var x = r() * 1600, y = 560 + r() * 640, l = 60 + r() * 120; wv.push('M' + f(x) + ' ' + f(y) + 'q' + f(l / 4) + ' -14 ' + f(l / 2) + ' 0q' + f(l / 4) + ' 14 ' + f(l / 2) + ' 0'); }
    s += '<g class="' + c.p + 'flow">' + c.strokes(wv, '#e8f7fc', 5, 0.5) + '</g>';
    s += SC.sparkles(c, r, 16, 0, 520, 1600, 1150, '#ffffff', 12);
    // おおきく まるた（ななめ）
    s += SC.shadow(c, 800, 830, 700, 40, 0.3, '#1f4f6a');
    s += SC.log(c, -60, 820, 1660, 680, 150, { seed: 3 });
    // すべる うさぎ（まるたの ふちから ぶらさがる）
    s += '<g transform="rotate(-30 974 836)"><g class="' + c.p + 'dangle">' + tap(CH.usagi(c, { x: 974, y: 836, s: 1.3, face: 'o', eyes: 'open', look: [-3, -2], arms: { l: [-30, -120, -50, -150], r: [36, -80, 50, -60] }, legs: 'run' })) + '</g></g>';
    // きんたろう（まるたの うえ・てを のばす）
    s += SC.shadow(c, 620, 742, 110, 16, 0.4, '#3a2a1a');
    s += '<g transform="rotate(14 620 745)">' + tap(CH.kin(c, { x: 620, y: 745, s: 1.25, legs: 'wide', eyes: 'open', face: 'open', look: [4, 3], brow: -3, arms: { l: [-90, -150, -110, -110], r: [110, -120, 146, -74] }, frontR: 1 })) + '</g>';
    // しぶき
    var sp = '';
    for (var k = 0; k < 14; k++) { var a = -3 + r() * 2.4, d = 60 + r() * 90; sp += '<circle class="' + c.p + 'twinkle" style="animation-delay:' + f(-r() * 2) + 's" cx="' + f(990 + Math.cos(a) * d) + '" cy="' + f(900 + Math.sin(a) * d * 0.6) + '" r="' + f(5 + r() * 8) + '" fill="#f4fbff" opacity=".85"/>'; }
    s += '<path d="' + K.blob(990, 930, 120, 22, r, 0.15) + '" fill="#e8f7fc" opacity=".55"/>' + sp;
    return s;
  }

  // ===== p9 くまと すもう =====
  function p9(c, r) {
    var s = land(c, r, {
      sky: 'after', sun: [1300, 330, 60, '#ffd890'],
      clouds: [[400, 220, 360, { col: '#fff6e6', sh: '#e2c2b0' }], [1000, 160, 280, { col: '#fff6e6', sh: '#e2c2b0' }]],
      farY: 650, farCol: '#aaa9c4', haze: '#f2e2cc', midY: 740, midCol: '#8a9f84'
    });
    s += SC.rays(c, 1300, 330, 8, 1000, '#ffe9b0', 0.35, 1.9, 3.1);
    var m = meadow(c, r, 820, { cols: ['#c2cf7a', '#9cbc62', '#749c4e'] });
    s += m.d;
    s += dohyo(c, r, 800, 1010, 520, 130);
    s += tap(CH.usagi(c, { x: 230, y: 960, s: 0.8, eyes: 'open', face: 'open', anim: 'hop', look: [3, 0], arms: { l: [-40, -90, -54, -112], r: [40, -90, 54, -112] } }));
    s += tap(CH.saru(c, { x: 1220, y: 1010, s: 0.85, flip: true, eyes: 'open', face: 'open', anim: 'hop', look: [3, 0], arms: { l: [-70, -150, -80, -196], r: [70, -150, 80, -196] } }));
    s += tap(CH.shika(c, { x: 1400, y: 880, s: 0.75, flip: true }));
    s += SC.shadow(c, 800, 1080, 300, 30, 0.45);
    s += '<g transform="rotate(8 650 1080)">' + tap(CH.kin(c, { x: 640, y: 1080, s: 1.2, legs: 'wide', face: 'open', eyes: 'shut', brow: -3, arms: { l: [-20, -150, 100, -190], r: [100, -170, 150, -200] }, frontL: 1 })) + '</g>';
    s += '<g transform="rotate(-8 980 1080)">' + tap(CH.bear(c, { x: 980, y: 1080, s: 1.0, legs: 'wide', face: 'smile', eyes: 'shut', arms: { l: [-140, -230, -190, -250], r: [-40, -200, -150, -170] }, frontR: 1 })) + '</g>';
    s += puff(c, r, 560, 1100, 34, 5) + puff(c, r, 1080, 1100, 34, 5);
    s += c.strokes(['M770 640q20 -30 0 -60', 'M830 640q-20 -30 0 -60', 'M700 660q-30 -16 -50 -50', 'M900 660q30 -16 50 -50'], '#fff8e8', 6, 0.75);
    s += fgGrass(c, r, 1150, ['#5f7f38', '#7c9a48', '#9cb860']);
    return s;
  }

  // ===== p10 きんたろうの かち =====
  function p10(c, r) {
    var s = land(c, r, {
      sky: 'sunset', sun: [1200, 520, 64, '#ffc890'],
      clouds: [[360, 220, 360, { col: '#ffe8d8', sh: '#c9a0c0' }], [1050, 200, 300, { col: '#ffe8d8', sh: '#c9a0c0' }]],
      farY: 660, farCol: '#a69cbf', haze: '#f6d7bf', midY: 750, midCol: '#8f9478', midTreeCols: ['#7d7f68', '#8f8f72', '#a3a080', '#6d7060']
    });
    var m = meadow(c, r, 830, { cols: ['#c7c47a', '#a4b062', '#7c9050'] });
    s += m.d;
    s += dohyo(c, r, 800, 1010, 520, 130);
    s += SC.shadow(c, 1010, 1090, 200, 30, 0.45);
    s += '<g transform="rotate(-7 1010 1110)">' + tap(CH.bear(c, { x: 1010, y: 1120, s: 0.95, legs: 'sit', eyes: 'happy', face: 'open', tilt: -8, arms: { l: [-130, -200, -150, -150], r: [130, -230, 110, -310] } })) + '</g>' + puff(c, r, 1010, 1120, 50, 6);
    s += SC.shadow(c, 640, 1080, 100, 18, 0.45);
    s += tap(CH.kin(c, { x: 640, y: 1080, s: 1.25, legs: 'wide', eyes: 'happy', face: 'open', arms: { l: [-100, -200, -120, -268], r: [100, -200, 120, -268] }, anim: 'hop' }));
    s += tap(CH.usagi(c, { x: 260, y: 1060, s: 0.9, eyes: 'happy', face: 'open', anim: 'hop', delay: -0.5, arms: { l: [-40, -90, -54, -112], r: [40, -90, 54, -112] } }));
    s += tap(CH.saru(c, { x: 1370, y: 1080, s: 0.9, eyes: 'happy', face: 'open', anim: 'hop', delay: -0.9, arms: { l: [-70, -150, -80, -196], r: [70, -150, 80, -196] } }));
    s += tap(CH.shika(c, { x: 360, y: 900, s: 0.75, face: 'open', eyes: 'happy' }));
    // はなびら
    var pe = '';
    var cols = ['#ffd0dc', '#fff2b0', '#ffffff', '#ffc0a8'];
    for (var i = 0; i < 26; i++) { var x = 200 + r() * 1200, y = 300 + r() * 500; pe += '<g transform="translate(' + f(x) + ' ' + f(y) + ')"><path class="' + c.p + 'fall" style="animation-delay:' + f(-r() * 6) + 's" d="' + K.blob(0, 0, 9, 6, r, 0.2, 6) + '" fill="' + cols[i % 4] + '" opacity=".85"/></g>'; }
    s += pe;
    s += fgGrass(c, r, 1150, ['#6a7f3a', '#8c9a4a', '#a8b862']);
    return s;
  }

  // ===== p11 おさむらいさま =====
  function p11(c, r) {
    var s = land(c, r, {
      sky: 'sunset', sun: [1300, 560, 70, '#ffb880'],
      clouds: [[400, 200, 400, { col: '#ffdcc8', sh: '#b998c0' }], [1100, 280, 300, { col: '#ffdcc8', sh: '#b998c0' }]],
      farY: 650, farCol: '#9f94bc', haze: '#f6cdb4', midY: 740, midCol: '#857f7a', midTreeCols: ['#706a6e', '#7c7574', '#958a80', '#625e64'], fuji: [1000, 640, 300, 200, 0.55]
    });
    var m = meadow(c, r, 830, { cols: ['#c9b67a', '#a4a260', '#7a8650'] });
    s += m.d;
    // みち
    s += '<path d="M1600 860Q1300 870 1150 930Q1000 1000 1100 1080Q1180 1140 1000 1240L1300 1240Q1360 1120 1300 1060Q1240 990 1360 940Q1480 900 1600 900Z" fill="' + c.lg([[0, '#e6cfa0'], [1, '#c9a874']], 0, 0, 0, 1) + '" opacity=".9"/>';
    s += SC.tree(c, r, 1540, 930, 1.15, { cols: ['#4f6a48', '#6a8456', '#8c9e64', '#c4b478'] });
    // おさむらいさま
    s += SC.shadow(c, 1190, 990, 100, 20, 0.45);
    s += tap(CH.sam(c, { x: 1190, y: 990, s: 0.92, eyes: 'open', face: 'open', pose: 'open', flip: true }));
    // きんたろうと なかま（ひだり）
    s += tap(CH.bear(c, { x: 260, y: 1000, s: 0.9, eyes: 'open', look: [4, 0], arms: { l: [-110, -170, -116, -120], r: [110, -170, 116, -120] } }));
    s += tap(CH.shika(c, { x: 470, y: 960, s: 0.75, look: [3, 0] }));
    s += SC.shadow(c, 680, 1090, 100, 18, 0.45);
    s += tap(CH.kin(c, { x: 680, y: 1090, s: 1.15, legs: 'stand', eyes: 'open', face: 'smile', look: [4, 0], arms: { l: [-70, -120, -78, -82], r: [80, -150, 50, -180] }, frontR: 1 }));
    s += tap(CH.usagi(c, { x: 500, y: 1130, s: 0.85, eyes: 'open', look: [3, -1] }));
    s += tap(CH.saru(c, { x: 860, y: 1140, s: 0.85, eyes: 'open', look: [3, -1], face: 'o', arms: { l: [-60, -110, -64, -70], r: [60, -150, 30, -170] }, frontR: 1 }));
    s += fgGrass(c, r, 1160, ['#6a6a38', '#8a8248', '#a89a62']);
    return s;
  }

  // ===== p12 おかあさんと おわかれ =====
  function p12(c, r) {
    var s = SC.sky(c, 'dusk');
    s += SC.sun(c, 300, 680, 40, '#ffb078', 0.6);
    var st = '';
    for (var i = 0; i < 26; i++) { st += '<circle class="' + c.p + 'twinkle" style="animation-delay:' + f(-r() * 3) + 's" cx="' + f(r() * 1600) + '" cy="' + f(r() * 380) + '" r="' + f(1.5 + r() * 2.5) + '" fill="#fff8e0"/>'; }
    s += st;
    s += '<circle cx="1280" cy="200" r="46" fill="' + c.rg([[0, '#fffbe8'], [0.8, '#fff2c8'], [1, '#fff2c8', 0]], 0.5, 0.5, 0.5) + '"/>' + '<circle cx="1280" cy="200" r="160" fill="' + c.glow('#fff2c8', 0.35) + '"/>';
    var far = SC.ridge(c, r, 640, 1, [[200, 120, 260], [800, 70, 240], [1300, 150, 300]], '#6a6a9a', { base: '#d9a8a0' });
    s += '<g' + c.filt('edge', 3) + '>' + far.d + '</g>';
    var mid = SC.ridge(c, r, 740, 1, [[0, 140, 260], [600, 80, 300], [1200, 120, 260], [1600, 160, 240]], '#55607a', { base: '#9a8a90' });
    s += '<g' + c.filt('paint', 5, 0.035) + '>' + mid.d + SC.forest(c, r, mid.pts, 100, ['#4a5470', '#56607a', '#636a80'], 34, 120, { op: 0.7 }) + '</g>';
    var m = meadow(c, r, 840, { cols: ['#7d8a72', '#5f7462', '#465a50'], gcols: ['#3f5448', '#566a56', '#6e8064'] });
    s += m.d;
    s += SC.hut(c, r, 360, 930, 1.05, { lit: 1 });
    // ほたる
    for (var k = 0; k < 12; k++) s += '<circle class="' + c.p + 'firefly" style="animation-delay:' + f(-r() * 5) + 's" cx="' + f(100 + r() * 1400) + '" cy="' + f(780 + r() * 300) + '" r="5" fill="#fff6a0"/>';
    // あたたかい ひかり
    s += '<ellipse cx="880" cy="820" rx="420" ry="360" fill="' + c.glow('#ffd79a', 0.3) + '"/>';
    // おさむらいさま（すこし はなれて まつ）
    s += tap(CH.sam(c, { x: 1340, y: 990, s: 0.85, eyes: 'happy', face: 'smile' }));
    // だきしめる
    s += SC.shadow(c, 880, 1110, 180, 26, 0.5);
    var kin = CH.kin(c, { x: 0, y: 0, s: 1.0, legs: 'stand', eyes: 'happy', face: 'smile', nofilt: 1, anim: 'none', arms: { l: [-70, -120, -60, -86], r: [70, -120, 60, -86] } });
    s += tap(CH.mom(c, { x: 880, y: 1110, s: 1.2, pose: 'hug', tilt: 6, mid: kin, eyes: 'shut' }));
    s += '<g' + c.filt('blur', 2) + '>' + '<path d="M820 720q-14 -26 0 -40q14 14 0 40z" fill="#ff9aa8" opacity=".8" class="' + c.p + 'bob"/></g>';
    s += fgGrass(c, r, 1160, ['#34463c', '#465a4a', '#5a6e56']);
    return s;
  }

  // ===== p13 たびだち =====
  function p13(c, r) {
    var s = land(c, r, {
      sky: 'morning', sun: [1180, 330, 56, '#fff0b8'],
      clouds: [[400, 200, 360], [900, 140, 260], [1400, 220, 300]],
      fuji: [1180, 660, 360, 260, 0.7], farY: 660, midY: 760
    });
    s += SC.rays(c, 1180, 330, 9, 1100, '#fff3c8', 0.32, 1.6, 3.4);
    var m = meadow(c, r, 840, { cols: ['#addb7e', '#88c066', '#5f9c4e'] });
    s += m.d;
    // くねくね みち（とおくへ）
    s += '<path d="M600 1240Q640 1100 800 1040Q980 980 1000 930Q1010 890 1120 860L1150 862Q1060 900 1060 940Q1050 1000 880 1070Q740 1130 780 1240Z" fill="' + c.lg([[0, '#efdcae'], [1, '#d6b680']], 0, 0, 0, 1) + '" opacity=".9"/>';
    // とおくの きんたろう と おさむらい
    s += tap(CH.sam(c, { x: 1080, y: 905, s: 0.42, eyes: 'happy' }));
    s += tap(CH.kin(c, { x: 1010, y: 925, s: 0.5, legs: 'step', eyes: 'happy', face: 'open', arms: { l: [-90, -200, -110, -250], r: [70, -120, 78, -82] }, propBack: '' }));
    // てを ふる おかあさん と なかま（てまえ ひだり）
    s += SC.tree(c, r, 120, 1000, 1.2);
    s += SC.shadow(c, 380, 1110, 120, 22, 0.45);
    s += tap(CH.mom(c, { x: 380, y: 1110, s: 0.95, pose: 'wave', eyes: 'happy', face: 'smile' }));
    s += tap(CH.bear(c, { x: 640, y: 1150, s: 0.85, eyes: 'happy', face: 'open', arms: { l: [-110, -170, -116, -120], r: [120, -230, 140, -310] } }));
    s += tap(CH.saru(c, { x: 530, y: 1000, s: 0.58, eyes: 'happy', face: 'open', legs: 'sit', arms: { l: [-60, -110, -64, -70], r: [70, -150, 84, -200] } }));
    s += tap(CH.usagi(c, { x: 820, y: 1170, s: 0.85, eyes: 'happy', face: 'open', anim: 'hop', arms: { l: [-36, -70, -40, -50], r: [40, -90, 54, -114] } }));
    s += tap(CH.shika(c, { x: 1350, y: 1040, s: 0.8, flip: true, eyes: 'happy' }));
    s += scatterFlowers(c, r, 14, 1100, 1190);
    s += fgGrass(c, r, 1150);
    s += SC.butterfly(c, 860, 700, '#ffd76a', 1) + SC.butterfly(c, 560, 640, '#f9b0c4', 0.9, 2);
    // とり
    s += '<g class="' + c.p + 'fly"><path d="M700 300q14 -12 26 0q12 -12 26 0M780 260q10 -9 20 0q10 -9 20 0M640 250q10 -9 20 0q10 -9 20 0" fill="none" stroke="#6a6a80" stroke-width="4" stroke-linecap="round" opacity=".6"/></g>';
    return s;
  }

  var PAGES = [
    { text: 'きんたろう', label: 'くまに のった きんたろうと やまの ともだち', seed: 101, draw: p1 },
    { text: 'むかし むかし、あしがらやまの やまおくに、\nきんたろうという げんきな あかちゃんが\nおかあさんと くらしていました。', label: 'あさやけの やまの いえで、あかちゃんを だく おかあさん', seed: 102, draw: p2 },
    { text: 'きんたろうは とっても ちからもち。\nおおきな まさかりを かついで、\nやまを どんどこ かけまわります。', label: 'まさかりを かついで はしる きんたろう', seed: 103, draw: p3 },
    { text: 'やまの ともだちは、くまに うさぎ、\nさるに しか。\nみんな きんたろうが だいすきです。', label: 'はなの さく のはらで あつまる きんたろうと どうぶつたち', seed: 104, draw: p4 },
    { text: '「みんなで すもうを とろう！」\nはっけよい、のこった、のこった！\nうさぎも さるも、ころりん ころりん。', label: 'さると すもうを とる きんたろう', seed: 105, draw: p5 },
    { text: 'あるひ、かわへ いくと、はしが ながされて\nむこうへ わたれません。\n「まかせて！」 きんたろうは おおきな まるたを\nよいしょ、よいしょと はこびました。', label: 'おおきな まるたを もちあげて はこぶ きんたろう', seed: 106, draw: p6 },
    { text: 'どしん！ まるたの はしの できあがり。\nさあ、みんなで わたろう。\nそろり、そろり。', label: 'まるたの はしを わたる どうぶつたち', seed: 107, draw: p7 },
    { text: 'あっ！ うさぎさんが すべって、\nかわに おちそう！\nきんたろうは さっと てを のばして、\nたすけました。', label: 'まるたから すべった うさぎに てを のばす きんたろう', seed: 108, draw: p8 },
    { text: '「ありがとう、きんたろう！」\nこんどは くまさんと すもうです。\nはっけよい……どすこい、どすこい！', label: 'くまと すもうを とる きんたろう', seed: 109, draw: p9 },
    { text: 'ぐぐぐっと ふんばって、えいっ！\nきんたろうの かち！\nくまさんも 「つよいなあ」と にっこり。', label: 'よろこぶ きんたろうと しりもちを ついて わらう くま', seed: 110, draw: p10 },
    { text: 'そこへ、みやこの おさむらいさまが\nとおりかかりました。\n「なんと ちからもちで、やさしい こだろう」', label: 'ゆうやけの みちに あらわれた おさむらいさま', seed: 111, draw: p11 },
    { text: '「みやこで みんなを まもる、\nつよい さむらいに ならないか」\nおかあさんは にっこり わらって、\nきんたろうを ぎゅっと だきしめました。', label: 'ゆうぐれに きんたろうを だきしめる おかあさん', seed: 112, draw: p12 },
    { text: 'きんたろうは みんなに てを ふって、\nげんきに たびだちました。\nやがて りっぱな おさむらいに なりましたとさ。\nおしまい。', label: 'てを ふって みやこへ たびだつ きんたろう', seed: 113, draw: p13 }
  ];
  function render(i, prefix) {
    var P = PAGES[i];
    var c = new K.Ctx(prefix || ('kintaro-p' + (i + 1) + '-'), P.seed, typeof window !== 'undefined' && window.EHON_LITE === true);
    c.cover = !!prefix;
    c.anim(SC.css(c));
    var inner = P.draw(c, K.rng(P.seed));
    return c.wrap(inner, P.label, P.wrap);
  }
  return { PAGES: PAGES, render: render, land: land, ground: ground, tap: tap, p1: p1 };
})();
