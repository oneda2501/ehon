/* p.8 いぬに あう — のみちで ももたろうが きびだんごを さしだし、おすわりした いぬが にっこり */
(function () {
  window.SVG_PAGES = window.SVG_PAGES || {};
  window.SVG_PAGES[8] = function () {
    var K = window.SVGKit, C = K.C, g = '';
    var line = function (d, c, w, extra) { return '<path d="' + d + '" fill="none" stroke="' + c + '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round"' + (extra || '') + '/>'; };
    // くりかえす パーツは <defs> に 1回だけ書いて <use> で ならべる（かるくする）
    var LD = '', seen = {};
    var U = function (id, make, x, y, s, flip) {
      if (!seen[id]) { seen[id] = 1; LD += '<g id="p8-' + id + '">' + make() + '</g>'; }
      return '<use href="#p8-' + id + '" transform="translate(' + x + ' ' + y + ') scale(' + (flip ? -s : s) + ' ' + s + ')"/>';
    };
    var roundT = function (x, y, s, f) { return U('round', function () { return K.tree(0, 0, 1, { seed: 5 }); }, x, y, s, f); };
    var tallT = function (x, y, s, f) { return U('tall', function () { return K.tree(0, 0, 1, { kind: 'tall', seed: 8 }); }, x, y, s, f); };
    var fl = function (x, y, s, c) { return U('f' + c.slice(1), function () { return K.flower(0, 0, 1, { color: c }); }, x, y, s); };
    // ちょうちょ（基準=からだの中心）
    var butterfly = function (x, y, s, c, a) {
      return '<g transform="translate(' + x + ' ' + y + ') rotate(' + (a || 0) + ') scale(' + s + ')" stroke="' + C.olSoft + '" stroke-width="3" stroke-linejoin="round">' +
        '<path d="M0 0 C-10 -26 -36 -30 -38 -12 C-40 2 -18 6 0 0Z" fill="' + c + '"/><path d="M0 0 C10 -26 36 -30 38 -12 C40 2 18 6 0 0Z" fill="' + c + '"/>' +
        '<path d="M0 2 C-8 14 -26 20 -24 8 C-22 0 -10 0 0 2Z" fill="' + c + '"/><path d="M0 2 C8 14 26 20 24 8 C22 0 10 0 0 2Z" fill="' + c + '"/>' +
        '<ellipse cx="0" cy="2" rx="3.5" ry="11" fill="' + C.ol + '" stroke="none"/><path d="M-2 -8 q-4 -10 -10 -12 M2 -8 q4 -10 10 -12" fill="none" stroke-linecap="round"/></g>';
    };
    // ちいさな ハート（基準=中心）
    var heart = function (x, y, r, a) {
      return '<path transform="translate(' + x + ' ' + y + ') rotate(' + (a || 0) + ') scale(' + (r / 20) + ')" d="M0 18 C-30 -2 -24 -26 -8 -24 C-2 -23 0 -16 0 -12 C0 -16 2 -23 8 -24 C24 -26 30 -2 0 18Z" fill="#ffb3c1" stroke="' + C.peachDeep + '" stroke-width="4" stroke-linejoin="round"/>';
    };
    // たんぽぽ（基準=くきの根元）
    var dandelion = function (x, y, s) {
      return U('dand', function () {
        var d = '<path d="M0 0 Q-3 -24 0 -46" fill="none" stroke="' + C.leafDeep + '" stroke-width="4" stroke-linecap="round"/>' +
          '<path d="M0 -2 C-20 -6 -30 -18 -34 -26 C-20 -22 -10 -16 0 -2Z M0 -2 C20 -6 30 -16 34 -22 C20 -20 10 -14 0 -2Z" fill="' + C.leaf + '" stroke="' + C.leafDeep + '" stroke-width="3" stroke-linejoin="round"/>';
        for (var i = 0; i < 10; i++) d += '<ellipse transform="translate(0 -52) rotate(' + (i * 36) + ')" cx="0" cy="-10" rx="5" ry="11" fill="#ffd24d" stroke="#e0a93a" stroke-width="2"/>';
        return d + '<circle cx="0" cy="-52" r="7" fill="#ffc23a"/>';
      }, x, y, s);
    };

    // 1 空
    g += K.sky();
    g += K.sun(1400, 160, 0.6);
    g += K.cloud(300, 180, 0.7) + K.cloud(880, 120, 0.45) + K.cloud(1150, 300, 0.35);
    // 2 遠景
    g += K.mountain(1180, 600, 0.85, { wc: true, snow: true }) + K.mountain(420, 610, 0.65, { wc: true });
    g += K.hills(600, { amp: 24, phase: 3.3, fill: K.grad('hill1'), lw: 4, wc: true });
    g += roundT(240, 640, 0.16) + roundT(300, 650, 0.13) + tallT(1460, 640, 0.17) + roundT(1520, 650, 0.14);
    // 3 中景：おか・木
    g += K.hills(720, { amp: 30, phase: 0.4, fill: K.grad('hill2') });
    g += tallT(90, 800, 0.5) + roundT(200, 820, 0.38, true) + roundT(1500, 800, 0.46) + tallT(1380, 790, 0.32);
    g += roundT(940, 740, 0.22) + roundT(1000, 750, 0.17, true) + tallT(880, 745, 0.18);
    // 4 地面と のみち
    g += '<path d="M-100 1300 L-100 860 C250 820 560 800 820 806 C1100 812 1400 830 1700 852 L1700 1300Z" fill="url(#k-hill3)" stroke="#8fb57a" stroke-width="5" stroke-linejoin="round"/>';
    g += K.pathway(780, 1240, 720, 810, { w0: 360, w1: 36, bend: -140 });
    g += line('M560 1180 q20 -6 40 0 M900 1140 q16 -4 30 0 M640 930 q12 -3 24 0 M700 860 q10 -3 18 0', '#d8bf8a', 4);
    g += K.rock(1290, 1010, 0.32) + K.grass(1250, 1010, 0.6) + K.grass(330, 900, 0.6);
    g += fl(400, 880, 0.5, '#fff3a0') + fl(1180, 900, 0.5, '#ffc2d0') + fl(1400, 930, 0.55, '#d8ccf5') + dandelion(250, 920, 0.6) + dandelion(1460, 900, 0.55);
    // 5 キャラクター
    g += K.momotaro(520, 1090, 1.1, { pose: 'offer', hold: 'dango', bag: true, flag: true, expr: 'happy' });
    g += K.inu(1060, 1090, 1.25, { pose: 'sit', expr: 'happy', look: -4, tap: true });
    // うれしい きもち：ハート・きらきら
    g += heart(930, 760, 22, -14) + heart(890, 700, 14, -6) + heart(1210, 770, 16, 12);
    g += K.sparkle(752, 868, 14) + K.sparkle(770, 950, 9) + K.sparkle(700, 830, 8);
    // しっぽ ふりふりの せん
    g += line('M1218 900 q14 -16 8 -36 M1240 920 q20 -14 20 -38', C.olSoft, 5);
    // 6 前景
    g += K.grass(60, 1190, 1.3) + K.grass(240, 1180, 1) + K.grass(1330, 1185, 1.1) + K.grass(1500, 1190, 1.3);
    g += fl(140, 1170, 1.0, '#ffc2d0') + fl(320, 1140, 0.75, '#d8ccf5') + fl(40, 1080, 0.7, '#fff3a0') +
      fl(1260, 1150, 0.85, '#ffd6a8') + fl(1440, 1160, 1.0, '#ffc2d0') + fl(1570, 1080, 0.75, '#d8ccf5');
    g += dandelion(190, 1060, 0.9) + dandelion(1370, 1080, 0.85) + dandelion(900, 1190, 0.7);
    g += butterfly(300, 520, 0.9, '#ffc2d0', 10) + butterfly(1340, 480, 0.75, '#fff3a0', -14);
    return K.svg('<defs>' + LD + '</defs>' + g, { label: 'いぬに あう' });
  };
})();
