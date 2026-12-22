/* p.9 さるに あう — あかるい もりの みち。木から おりてきた さるが きびだんごに てを のばす */
(function () {
  window.SVG_PAGES = window.SVG_PAGES || {};
  window.SVG_PAGES[9] = function () {
    var K = window.SVGKit, C = K.C, g = '';
    var line = function (d, c, w, extra) { return '<path d="' + d + '" fill="none" stroke="' + c + '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round"' + (extra || '') + '/>'; };
    // くりかえす パーツは <defs> に 1回だけ書いて <use> で ならべる（かるくする）
    var LD = '', seen = {};
    var U = function (id, make, x, y, s, flip) {
      if (!seen[id]) { seen[id] = 1; LD += '<g id="p9-' + id + '">' + make() + '</g>'; }
      return '<use href="#p9-' + id + '" transform="translate(' + x + ' ' + y + ') scale(' + (flip ? -s : s) + ' ' + s + ')"/>';
    };
    var roundT = function (x, y, s, f) { return U('round', function () { return K.tree(0, 0, 1, { seed: 6 }); }, x, y, s, f); };
    var tallT = function (x, y, s, f) { return U('tall', function () { return K.tree(0, 0, 1, { kind: 'tall', seed: 2 }); }, x, y, s, f); };
    var fl = function (x, y, s, c) { return U('f' + c.slice(1), function () { return K.flower(0, 0, 1, { color: c }); }, x, y, s); };
    // とおくの もりの シルエット（うすい みどりの まるい木）
    var farTree = function (x, y, s) {
      return U('far', function () {
        return '<path d="M-8 0 L-6 -120 L6 -120 L8 0Z" fill="#b7a58c"/>' +
          '<path d="M-70 -110 C-96 -150 -70 -210 -30 -214 C-20 -262 40 -262 50 -214 C90 -206 104 -150 74 -110 Q0 -92 -70 -110Z" fill="#b9dba3" stroke="#9cc48a" stroke-width="4" stroke-linejoin="round"/>';
      }, x, y, s);
    };
    // きのこ（基準=根元）
    var mushroom = function (x, y, s, f) {
      return U('mush', function () {
        return '<g stroke="' + C.ol + '" stroke-width="4" stroke-linejoin="round">' +
          '<path d="M-12 0 C-14 -20 -12 -34 -10 -40 L10 -40 C12 -34 14 -20 12 0 Q0 4 -12 0Z" fill="#fff6e0"/>' +
          '<path d="M-38 -38 C-38 -70 -18 -82 0 -82 C18 -82 38 -70 38 -38 Q0 -28 -38 -38Z" fill="#f4849b"/>' +
          '<circle cx="-16" cy="-58" r="6" fill="#fff" stroke="none"/><circle cx="10" cy="-66" r="5" fill="#fff" stroke="none"/><circle cx="20" cy="-48" r="4" fill="#fff" stroke="none"/></g>';
      }, x, y, s, f);
    };
    // しだ（基準=根元）
    var fern = function (x, y, s, f) {
      return U('fern', function () {
        var d = '';
        for (var k = 0; k < 7; k++) {
          var yy = -24 - k * 13, L = 26 - k * 2.6, sd = k % 2 ? 1 : -1;
          d += '<ellipse transform="translate(' + (sd * L * 0.55 + k * 0.6) + ' ' + yy + ') rotate(' + (sd * -28) + ')" cx="0" cy="0" rx="' + L * 0.75 + '" ry="' + L * 0.42 + '"/>';
        }
        return '<path d="M0 0 Q-6 -60 6 -112" fill="none" stroke="#4f8f4a" stroke-width="4" stroke-linecap="round"/>' +
          '<g fill="#6fb466" stroke="#4f8f4a" stroke-width="3">' + d + '</g>';
      }, x, y, s, f);
    };
    // うえの はっぱの かざり（画面の上のすみ）
    var leafCluster = function (x, y, s, f) {
      return U('canopy', function () {
        var cs = [[-180, -10, 120], [-50, -40, 130], [90, -20, 120], [210, 10, 100], [-120, 70, 90], [40, 70, 100], [170, 90, 70]], o = '', i = '';
        cs.forEach(function (c) { o += '<circle cx="' + c[0] + '" cy="' + c[1] + '" r="' + c[2] + '" fill="none" stroke="' + C.ol + '" stroke-width="10"/>'; i += '<circle cx="' + c[0] + '" cy="' + c[1] + '" r="' + c[2] + '" fill="url(#k-canopy)"/>'; });
        i += '<path d="M-120 60 q12 8 24 0 M30 40 q12 8 24 0 M150 70 q10 7 20 0 M-40 100 q12 8 24 0" fill="none" stroke="#5fa55a" stroke-width="4" stroke-linecap="round" opacity="0.8"/>';
        i += '<ellipse cx="-30" cy="60" rx="34" ry="18" fill="#c8eeb0" opacity="0.6"/><ellipse cx="120" cy="40" rx="26" ry="14" fill="#c8eeb0" opacity="0.6"/>';
        return o + i;
      }, x, y, s, f);
    };

    // 1 空（もりの すきまから みえる）
    g += K.sky();
    g += K.cloud(820, 170, 0.5) + K.cloud(1130, 260, 0.35);
    // 2 遠景：とおくの もり
    var farTree2 = function (x, y, s) {
      return U('far2', function () {
        return '<path d="M-70 -110 C-96 -150 -70 -210 -30 -214 C-20 -262 40 -262 50 -214 C90 -206 104 -150 74 -110 Q0 -92 -70 -110Z" fill="#d7ecc8" stroke="#bfdcae" stroke-width="3" stroke-linejoin="round"/><path d="M-6 -104 L-5 0 L5 0 L6 -104Z" fill="#cfc2ae"/>';
      }, x, y, s);
    };
    [[60, 600], [270, 590], [480, 600], [700, 585], [920, 600], [1140, 588], [1350, 600], [1560, 590]].forEach(function (t, i) { g += farTree2(t[0], t[1], 1.45 + (i % 2) * 0.15); });
    g += K.hills(600, { amp: 16, phase: 1.4, fill: K.grad('hill1'), lw: 4, wc: true });
    [[120, 630, 1.1], [230, 645, 0.85], [360, 640, 0.9], [470, 630, 0.75], [600, 640, 1], [760, 630, 0.8], [880, 640, 0.95], [1010, 630, 0.75], [1130, 645, 0.9], [1260, 630, 1.05], [1390, 640, 0.85], [1520, 630, 1.1]].forEach(function (t) { g += farTree(t[0], t[1], t[2]); });
    // 3 中景：木の みき と まるい木
    g += K.hills(720, { amp: 18, phase: 3.0, fill: K.grad('hill2') });
    g += tallT(560, 790, 0.5) + roundT(760, 770, 0.42, true) + tallT(960, 780, 0.46) + roundT(260, 800, 0.55);
    // 4 地面と もりの みち
    g += '<path d="M-100 1300 L-100 850 C220 820 560 812 820 816 C1100 820 1400 832 1700 846 L1700 1300Z" fill="url(#k-hill3)" stroke="#8fb57a" stroke-width="5" stroke-linejoin="round"/>';
    g += K.pathway(700, 1240, 820, 820, { w0: 520, w1: 40, bend: 0 });
    g += line('M520 1180 q20 -6 40 0 M980 1140 q16 -4 30 0 M760 900 q12 -3 24 0 M880 980 q14 -4 26 0', '#d8bf8a', 4);
    // ひだりの 木（はしっこ）
    g += tallT(40, 980, 0.95);
    // 木もれ日（しろい はんとうめいの おび）
    LD += '<linearGradient id="p9-beam" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fffbe6" stop-opacity="0.55"/><stop offset="0.7" stop-color="#fffbe6" stop-opacity="0.25"/><stop offset="1" stop-color="#fffbe6" stop-opacity="0"/></linearGradient>';
    g += '<g class="x-beam" fill="url(#p9-beam)"><path d="M1140 0 L1260 0 L900 1100 L700 1100Z"/><path d="M1340 0 L1400 0 L1120 1000 L1020 1000Z"/><path d="M880 0 L940 0 L520 980 L420 980Z" opacity="0.6"/></g>';
    // 5 キャラクター
    g += K.tree(1300, 1060, 1.1, { seed: 6 });
    // 木の えだから たれる つる
    g += line('M1190 760 C1180 820 1196 880 1182 940', C.leafDeep, 7) + line('M1190 760 C1180 820 1196 880 1182 940', '#8fd07a', 3);
    g += '<path d="M1182 820 q-18 -4 -24 8 q16 6 24 -8Z M1188 880 q18 -6 24 6 q-14 8 -24 -6Z" fill="' + C.leaf + '" stroke="' + C.leafDeep + '" stroke-width="3" stroke-linejoin="round"/>';
    g += K.momotaro(380, 1090, 1.0, { pose: 'offer', hold: 'dango', expr: 'happy', bag: true });
    g += K.inu(640, 1110, 0.85, { pose: 'stand', expr: 'happy' });
    g += K.saru(1120, 1070, 1.1, { pose: 'reach', expr: 'open', flip: true, tap: true });
    g += K.sparkle(620, 830, 13) + K.sparkle(580, 900, 8) + K.sparkle(900, 820, 10);
    // 6 前景
    g += leafCluster(60, 40, 1.1) + leafCluster(1560, 20, 1.0, true);
    g += fern(30, 1190, 1.3) + fern(130, 1200, 1.0, true) + fern(1560, 1200, 1.3, true) + fern(1470, 1190, 0.9);
    g += mushroom(220, 1170, 0.9) + mushroom(270, 1185, 0.6, true) + mushroom(1400, 1160, 0.8);
    g += K.grass(1000, 1190, 1.0) + K.grass(330, 1195, 0.9) + K.grass(1290, 1195, 1.0);
    g += fl(60, 1080, 0.8, '#fff3a0') + fl(1530, 1070, 0.8, '#ffc2d0') + fl(1060, 1170, 0.7, '#d8ccf5') + fl(1340, 1180, 0.7, '#fff3a0') + fl(420, 1170, 0.6, '#ffc2d0');
    return K.svg('<defs>' + LD + '</defs>' + g, { label: 'さるに あう' });
  };
})();
