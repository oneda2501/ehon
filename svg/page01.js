/* p.1 表紙「ももたろう」 — 丘の上で ひかる 大きな もも。上部は 空の余白 */
(function () {
  window.SVG_PAGES = window.SVG_PAGES || {};
  window.SVG_PAGES[1] = function () {
    var K = window.SVGKit, g = '';
    // 1 空
    g += K.sky();
    g += K.sun(1350, 200, 0.85, { tap: true });
    g += K.cloud(330, 230, 0.85) + K.cloud(960, 150, 0.55) + K.cloud(1530, 420, 0.45);
    // 2 遠景：やま
    g += K.mountain(330, 780, 1.15, { wc: true }) + K.mountain(1260, 790, 0.95, { wc: true, snow: true });
    g += K.hills(760, { amp: 26, phase: 1.2, fill: K.grad('hill1'), lw: 5 });
    g += K.tree(170, 840, 0.42, { kind: 'sakura', seed: 4 }) + K.tree(300, 830, 0.32, { kind: 'sakura', seed: 8 }) + K.tree(1430, 850, 0.4, { kind: 'round', seed: 2 });
    // 3 中景：おか
    g += K.hills(880, { amp: 34, phase: 4.1, fill: K.grad('hill2') });
    // 4 地面：ももの のる まるい おか
    g += '<path d="M-100 1300 L-100 1010 C200 960 420 900 800 890 C1180 900 1400 960 1700 1010 L1700 1300Z" fill="url(#k-hill3)" stroke="' + '#8fb57a' + '" stroke-width="5" stroke-linejoin="round"/>';
    // 5 しゅやく：もも
    g += K.bigPeach(800, 960, 1.5, { glow: true, sparkle: true, tap: true });
    // 6 前景：くさ・はな・はなびら
    g += K.grass(120, 1180, 1.3) + K.grass(260, 1150, 1) + K.grass(1480, 1175, 1.3) + K.grass(1340, 1150, 1);
    g += K.flower(200, 1170, 1.1, { color: '#ffc2d0' }) + K.flower(380, 1130, 0.9, { color: '#fff3a0' }) +
      K.flower(1230, 1140, 0.9, { color: '#ffd6a8' }) + K.flower(1420, 1170, 1.1, { color: '#ffc2d0' }) + K.flower(560, 1100, 0.7, { color: '#d8ccf5' }) + K.flower(1060, 1100, 0.7, { color: '#fff3a0' });
    g += K.petals({ seed: 12, n: 5, x: 90, y: 330, w: 380, h: 380 }) + K.petals({ seed: 31, n: 5, x: 1130, y: 380, w: 380, h: 300 });
    return K.svg(g, { label: 'ももたろう' });
  };
})();
