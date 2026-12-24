/* p1 ひょうし — ゆきの ゆうぐれ、おじぞうさまに かさを かぶせる おじいさん（たて長に きりとっても まんなかが みえる） */
PG[0] = {
  text: 'かさじぞう',
  draw: function (pfx, cover) {
    var c = K.ctx(pfx, 1), R = K.rng(101), g = E.base(c);
    c.chf = 'chD';
    g += E.sky(c, 'sky', [[0, '#46548a'], [0.3, '#6e78ad'], [0.55, '#b4a8c8'], [0.68, '#e4c6c4']],
      [[400, 120, 560, 120, '#3c4a80', 0.35], [1200, 160, 560, 130, '#5a5c94', 0.3]]);
    g += K.soft(c, 760, 700, 620, 360, '#ffe0b0', 0.55, 'hz');
    g += E.mountains(c, 690, [[260, 180, 380], [760, 130, 320], [1300, 200, 400]], '#8d93bd', '#e1e1f0', 1);
    var far = '';
    for (var i = 0; i < 9; i++) far += E.cedar(c, -40 + i * 200 + R() * 60, 720 + R() * 20, 140 + R() * 80, 150 + i, { tiers: 4, simple: 1, dark: '#6a72a0', mid: '#7880aa', snow: '#e0e1f0', snowD: '#bfc1da', trunk: '#76748f' });
    g += '<g' + c.f('far') + ' opacity="0.85">' + far + '</g>';
    var s1 = E.ridge(c, 740, 12, 11, c.lg('sn1', [0, 700, 0, 1200], [[0, '#e6e2ef'], [1, '#bfc2de']], 1), { freq: 3 });
    var s2 = E.ridge(c, 860, 18, 12, c.lg('sn2', [0, 830, 0, 1200], [[0, '#f6f3f9'], [0.5, '#dcdcee'], [1, '#b3b8d8']], 1), { freq: 2 });
    g += '<g' + c.f('wash') + '>' + s1.s + s2.s + '</g>';
    g += '<g' + c.f('wc') + '>' + E.cedar(c, 220, 900, 380, 161, {}) + E.cedar(c, 1390, 890, 420, 162, {}) + '</g>';
    // ぬくもりの ひかり
    g += K.soft(c, 760, 820, 460, 380, '#ffe6b0', 0.5, 'warm');
    // おくの おじぞうさま（かさ）
    g += CH.shadow(c, 1160, 990, 200, 24, 0.6);
    g += CH.jizo(c, { x: 1100, y: 990, s: 1.05, seed: 61, base: true, hat: true, snow: 0.3, fx: -4, cls: 'tap' });
    g += CH.jizo(c, { x: 1230, y: 950, s: 0.9, seed: 62, base: true, hat: true, snow: 0.3, fx: -4, cls: 'tap' });
    // いま かぶせて もらう おじぞうさま
    c.add(c.sel('drop') + '{transform-box:fill-box;transform-origin:50% 100%;animation:' + c.id('kdrop') + ' 2.4s ease-out 0.3s both}@keyframes ' + c.id('kdrop') + '{0%{transform:translate(-30px,-70px) rotate(-6deg);opacity:0}30%{opacity:1}100%{transform:none;opacity:1}}');
    g += CH.shadow(c, 900, 1165, 170, 30);
    g += CH.jizo(c, { x: 900, y: 1165, s: 1.62, seed: 60, base: true, hat: true, hatCls: 'kzdrop', hatRot: 3, snow: 0.35, fx: -6, cls: 'tap' });
    // おじいさん
    g += CH.shadow(c, 590, 1185, 170, 30);
    g += CH.jiisan(c, { x: 590, y: 1185, s: 1.36, tenugui: true, carry: 1, face: 'kind', hl: [120, -286], hr: [170, -300], cls: 'tap' });
    var s3 = E.ridge(c, 1160, 12, 13, c.lg('sn3', [0, 1130, 0, 1250], [[0, '#f3f2f9'], [1, '#c9cce4']], 1), { freq: 2 });
    g += '<g' + c.f('wash') + '>' + s3.s + '</g>';
    g += E.twinkles(c, 8, R, [640, 520, 460, 240], '#fff4cc', 11);
    g += K.snow(c, { n: cover ? 30 : 50, seed: 11, rmin: 3, rmax: 11, dur: [9, 15] });
    return c.svg('かさじぞう', g);
  }
};
