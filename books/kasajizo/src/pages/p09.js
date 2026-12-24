/* p9 かさが ひとつ たりない。じぶんの てぬぐいを むすぶ */
PG[8] = {
  text: 'ところが、かさは いつつ。\nおじぞうさまは むっつ。\n「そうだ、わしの てぬぐいを どうぞ」\nさいごの おじぞうさまに、きゅっと むすびました。',
  draw: function (pfx) {
    var c = K.ctx(pfx, 9), R = K.rng(909), g = E.base(c);
    c.chf = 'chD';
    g += E.sky(c, 'sky', [[0, '#2f3a6a'], [0.35, '#545d92'], [0.6, '#8e8db6'], [0.72, '#b9abc4']],
      [[400, 160, 560, 120, '#26305c', 0.4], [1200, 240, 560, 120, '#4c548a', 0.35]]);
    g += E.mountains(c, 620, [[200, 170, 380], [800, 140, 360], [1350, 200, 420]], '#737aa8', '#c9cae2', 9);
    var far = '';
    for (var i = 0; i < 12; i++) far += E.cedar(c, -40 + i * 145 + R() * 60, 670 + R() * 20, 150 + R() * 90, 900 + i, { tiers: 4, simple: 1, dark: '#525a88', mid: '#5f6792', snow: '#cfd0e6', snowD: '#a6a9ca', trunk: '#585676' });
    g += '<g' + c.f('far') + ' opacity="0.9">' + far + '</g>';
    var s1 = E.ridge(c, 700, 14, 91, c.lg('sn1', [0, 660, 0, 1200], [[0, '#d4d3e8'], [1, '#a0a5cc']], 1), { freq: 3 });
    g += '<g' + c.f('wash') + '>' + s1.s + '</g>';
    // やさしい ひかり（おもいやりの ぬくもり）
    g += K.soft(c, 1180, 760, 420, 340, '#ffe2a8', 0.45, 'warm');
    // かさを かぶった いつつ（おく→てまえ）
    var pos = [[170, 860, 0.7], [330, 880, 0.76], [500, 905, 0.82], [680, 935, 0.88], [870, 970, 0.95]];
    g += CH.shadow(c, 520, 920, 460, 40, 0.6);
    pos.forEach(function (p, j) {
      g += CH.jizo(c, { x: p[0], y: p[1], s: p[2] * 1.1, seed: 60 + j, base: true, hat: true, snow: 0.2, fx: 6, cls: 'tap' });
    });
    // むっつめ（てぬぐい）
    c.add(c.sel('tie') + '{transform-box:fill-box;transform-origin:50% 50%;animation:' + c.id('ktie') + ' 1.6s ease-out 0.4s both}@keyframes ' + c.id('ktie') + '{0%{transform:scale(0.6);opacity:0}60%{transform:scale(1.08);opacity:1}100%{transform:none;opacity:1}}');
    g += CH.shadow(c, 1180, 1050, 120, 20);
    g += CH.jizo(c, { x: 1180, y: 1050, s: 1.18, seed: 65, base: true, snow: 0.15, fx: -6, cls: 'tap', tenu: true, tenuCls: 'kztie' });
    // おじいさん（てぬぐいを はずした あたま）
    g += CH.shadow(c, 1420, 1110, 130, 24);
    g += CH.jiisan(c, { x: 1420, y: 1110, s: 1.05, flip: true, face: 'joy', hl: [120, -290], hr: [150, -250], cls: 'tap' });
    g += E.twinkles(c, 10, R, [1060, 640, 260, 180], '#fff2c8', 10);
    var s3 = E.ridge(c, 1140, 14, 93, c.lg('sn3', [0, 1110, 0, 1250], [[0, '#eceef8'], [1, '#bcc0de']], 1), { freq: 3 });
    g += '<g' + c.f('wash') + '>' + s3.s + '</g>';
    g += K.snow(c, { n: 44, seed: 99, rmin: 3, rmax: 10, dur: [9, 15] });
    return c.svg('さいごの おじぞうさまに てぬぐいを むすぶ おじいさん', g);
  }
};
