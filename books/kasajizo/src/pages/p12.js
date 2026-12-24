/* p12 あさ、とぐちを あけると おくりものの やま */
PG[11] = {
  text: 'あさ、とぐちを あけると びっくり！\nおもちに おこめ、やさいに おさかな、\nきらきらの たからものまで。',
  draw: function (pfx) {
    var c = K.ctx(pfx, 12), R = K.rng(1212), g = E.base(c);
    g += E.sky(c, 'sky', [[0, '#8cc0ea'], [0.4, '#c3e0f4'], [0.6, '#fff1d6']], [[300, 160, 520, 110, '#a9d0f0', 0.4], [800, 260, 420, 70, '#ffffff', 0.5]]);
    g += K.soft(c, 1320, 330, 380, 300, '#fff4c8', 0.9, 'sunG') + K.Cc(1320, 330, 56, '#fffbe8');
    g += E.mountains(c, 640, [[1000, 160, 360], [1450, 200, 380]], '#a7bde0', '#f8fbff', 12);
    var s1 = E.ridge(c, 700, 12, 121, c.lg('sn1', [0, 660, 0, 1200], [[0, '#f6f4f2'], [1, '#d4dcef']], 1), { freq: 3 });
    g += '<g' + c.f('wash') + '>' + s1.s + K.P('M1660 760C1400 770 1200 790 1000 830L1000 850C1200 820 1400 800 1660 800Z', '#ffffff', ' opacity="0.7"') + '</g>';
    // とおくへ かえって いく おじぞうさま（ちいさく）
    for (var i = 0; i < 6; i++) g += CH.jizo(c, { x: 1150 + i * 70, y: 790 - i * 6, s: 0.22 - i * 0.008, seed: 60 + i, walk: true, hat: i !== 5, tenu: i === 5 });
    // いえ（とぐちが あいて いる）
    g += E.hut(c, 420, 960, 1.25, { door: true, glow: 0.3, seed: 65 });
    // とぐちの ふたり
    g += CH.shadow(c, 230, 1010, 110, 20) + CH.shadow(c, 400, 1025, 120, 22);
    g += CH.baasan(c, { x: 230, y: 1010, s: 0.92, face: 'wow', fx: 10, cls: 'tap', hl: [-50, -220], hr: [50, -220] });
    g += CH.jiisan(c, { x: 400, y: 1025, s: 0.98, face: 'wow', fx: 12, cls: 'tap', hl: [-110, -250], hr: [110, -250] });
    // おくりものの やま
    var gifts = '';
    gifts += CH.shadow(c, 900, 1060, 420, 50, 0.7);
    gifts += PR.tawara(c, 760, 1010, 1.0, -4) + PR.tawara(c, 980, 1020, 1.0, 3) + PR.tawara(c, 870, 900, 0.95, 1);
    gifts += PR.mochi(c, 1170, 1060, 0.95);
    gifts += PR.daikon(c, 640, 1060, 0.9, -60) + PR.daikon(c, 610, 1080, 0.85, -70) + PR.ninjin(c, 700, 1100, 1.0, -50) + PR.ninjin(c, 730, 1110, 0.9, -40);
    gifts += PR.tai(c, 1330, 1100, 0.85, -6);
    gifts += PR.chest(c, 1000, 1140, 0.85);
    g += '<g class="tap"><g' + c.f('ch') + '>' + gifts + '</g></g>';
    // こばんの きらきら
    c.add(c.sel('glint') + '{animation:' + c.id('kgl') + ' 2.4s ease-in-out infinite}@keyframes ' + c.id('kgl') + '{0%,100%{opacity:.3}50%{opacity:1}}');
    g += '<g class="kzglint">' + K.soft(c, 1000, 1040, 160, 90, '#fff0a0', 0.7, 'goldG') + '</g>';
    g += E.twinkles(c, 22, R, [580, 820, 840, 320], '#fff6c0', 13);
    return c.svg('とぐちの まえに おもちや おこめや たからものが いっぱい', g);
  }
};
