/* p10 いえに かえって はなすと、おばあさんは にっこり */
PG[9] = {
  text: 'いえに かえって はなすと、\nおばあさんは にっこり わらいました。\n「それは よい ことを しましたね」',
  draw: function (pfx) {
    var c = K.ctx(pfx, 10), R = K.rng(1010), g = E.base(c, '#3a2a24');
    c.chf = 'chF';
    g += E.room(c, { posts: [90, 1510] });
    g += E.window(c, 140, 160, 300, 250, true);
    g += K.soft(c, 800, 880, 980, 600, '#ffb45a', 0.6, 'roomglow');
    // いろり（ちいさな ひ）
    g += PR.irori(c, 800, 1250, 1.3, { pot: false });
    // ふたり（ちかく、むかいあって）
    g += CH.shadow(c, 450, 1210, 300, 40);
    g += CH.jiisan(c, { x: 450, y: 1210, s: 2.0, pose: 'sit', light: 'L', face: 'smile', fx: 14, cls: 'tap', hl: [-20, -84], hr: [30, -84],
      extra: K.P(K.blob(-50, -170, 22, 8, R, 0.2, 7), '#f4f6fb', ' opacity="0.9"') + K.P(K.blob(54, -168, 20, 7, R, 0.2, 7), '#f4f6fb', ' opacity="0.9"') });
    g += CH.shadow(c, 1160, 1210, 300, 40);
    g += CH.baasan(c, { x: 1160, y: 1210, s: 2.0, pose: 'sit', face: 'joy', fx: -14, cls: 'tap', hl: [-14, -150], hr: [14, -150] });
    // あたたかい きもち（ふわふわ ひかる つぶ）
    g += E.twinkles(c, 12, R, [600, 300, 400, 400], '#ffe0a0', 11);
    g += K.soft(c, 800, 1170, 320, 200, '#ffd890', 0.55, 'fglow2');
    return c.svg('いえで はなしを きいて にっこり わらう おばあさん', g);
  }
};
