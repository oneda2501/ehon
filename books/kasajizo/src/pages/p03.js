/* p3 いろりばたで かさを あむ ふたり（よる・ひの あかり） */
PG[2] = {
  text: 'もうすぐ おしょうがつ。でも おもちを\nかう おかねが ありません。\n「そうだ、かさを あんで まちで うろう」\nふたりは すげの かさを いつつ あみました。',
  draw: function (pfx) {
    var c = K.ctx(pfx, 3), R = K.rng(303), g = E.base(c, '#3a2a24');
    c.chf = 'chF';
    g += E.room(c, { posts: [120, 1480], mat: true });
    g += E.window(c, 1060, 200, 340, 260, true);
    // ひの ひかり（へや ぜんたい）
    g += K.soft(c, 800, 860, 1000, 620, '#ffb45a', 0.6, 'roomglow');
    // わらの たば
    var st = '';
    for (var i = 0; i < 40; i++) { var x = 40 + R() * 150; st += 'M' + r1(x) + ' 1100L' + r1(x + (R() - 0.5) * 120) + ' ' + r1(930 + R() * 40); }
    g += '<g' + c.f('dry') + '>' + K.S(st, '#d8b064', 5, ' opacity="0.8"') + K.S(st, '#9a7036', 2, ' opacity="0.6"') + '</g>';
    g += K.P('M60 1050h120v22h-120Z', '#8a6430');
    // できあがった かさ（みっつ かさねて）
    g += CH.shadow(c, 1470, 1090, 150, 22, 0.7);
    g += CH.kasa(c, 1470, 1080, 230, 0, { seed: 1, simple: 1 }) + CH.kasa(c, 1470, 1046, 226, 0, { seed: 2, simple: 1 }) + CH.kasa(c, 1470, 1012, 222, 0, { seed: 3 });
    // いろり
    g += PR.irori(c, 800, 1150, 1.3);
    // ふたり（ひの ほうが あかるい）
    g += CH.shadow(c, 420, 1120, 230, 34);
    g += CH.jiisan(c, { x: 420, y: 1120, s: 1.45, pose: 'sit', light: 'L', face: 'smile', cls: 'tap', hl: [-10, -86], hr: [70, -92],
      extra: CH.kasa(c, 40, -60, 150, 8, { seed: 5 }) });
    g += CH.shadow(c, 1180, 1120, 220, 34);
    g += CH.baasan(c, { x: 1180, y: 1120, s: 1.45, pose: 'sit', face: 'joy', fx: -10, cls: 'tap', hl: [-70, -88], hr: [10, -82],
      extra: CH.kasa(c, -36, -56, 146, -8, { seed: 6 }) });
    // ひの こ（きらきら）
    g += E.twinkles(c, 10, R, [680, 760, 240, 260], '#ffd27a', 9);
    g += K.soft(c, 800, 1060, 320, 200, '#ffd890', 0.5, 'fglow2');
    return c.svg('いろりばたで かさを あむ おじいさんと おばあさん', g);
  }
};
