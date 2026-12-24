// 各ページの絵（13ページ）。CSS = K の共通 CSS + S.CSS
var CSS_ALL = S.CSS;
var G = ['#6aa85a', '#8cc46e', '#4e8a4a', '#a6d080', '#5d9a56'];
var FL = ['#fff4c8', '#ffd24d', '#f7b6c8', '#c8b4f0', '#ffffff'];

function grassFront(y, h, cols, extra) {
  return K.layer('wc', K.grass(-20, 1620, y, h, cols || G, 120) + (extra || ''));
}

// ---------- p1 / 表紙 ----------
function coverScene(prefix, label, cv) {
  K.begin(prefix); K.seed(101);
  var g = '';
  g += K.sky([[0, '#a9cbe8'], [0.45, '#d9e6ef'], [0.62, '#f8e4dc'], [1, '#fbe8d2']], [[1250, 180, 420, 200, '#fff3dc', 0.6], [300, 300, 400, 160, '#e9f0fa', 0.5]]);
  g += K.glow(1250, 260, 520, '#fff1d0', 0.55);
  g += K.cloud(1180, 330, 240, { op: 0.75, bot: '#e8d0d8' }) + K.cloud(380, 380, 200, { op: 0.6, bot: '#d8dcec' });
  // 遠景
  var far = K.mountain(420, 700, 760, 230, '#aab6d6') + K.mountain(1220, 700, 900, 180, '#b9c1dc');
  far += K.hill(700, 22, '#bcd2bc', { strokes: 3 });
  far += K.farTrees(60, 1540, 712, '#e8b6c6', 20, 32);
  g += K.layer('wc', far);
  g += S.mist(690, 90, '#fbeef0', 0.42);
  // 中景
  var mid = K.hill(790, 30, '#a8cd8a', { strokes: 8 }) + K.hill(900, 26, '#8fc070', { strokes: 8, tilt: -20 });
  mid += K.flowers(80, 1520, 850, 1000, FL, 28, 7);
  g += K.layer('wc', mid);
  // 主役の木（左の大きな桜）と右の小さな桜
  g += '<g' + K.F('wcc') + '>' + K.blossomTree(1260, 900, 420, { lean: -6, k: cv ? 0 : 1 }) + '</g>';
  g += '<g' + K.F('wcc') + '>' + K.blossomTree(540, 960, 570, { lean: 6, cw: 0.17, k: 2 }) + '</g>';
  // おじいさん（はいを まく）としろ
  var oji = C.person(780, 1060, 1.12, {
    type: 'oji', expr: 'happy', tap: true, arms: { r: [150, 175], l: [30, -50] },
    hold: function (h) { return C.zaru(h.l[0] + 4, h.l[1] + 6, 46, true); }
  });
  g += oji.svg;
  var hp = oji.map(oji.hands.r);
  g += S.ash(hp[0], hp[1], S.arcPts(hp[0], hp[1], 500, 520, 200, 24, 60));
  g += K.sparkles(cv ? 5 : 9, 400, 820, 380, 640, 16);
  g += C.dog(1010, 1090, 0.92, { pose: 'bark', flip: true, tap: true });
  // 前景
  g += grassFront(1200, 70, G, K.flowers(0, 1600, 1120, 1190, FL, 22, 10));
  g += K.petals(cv ? 12 : 18, 100, 1600, 120, 900);
  return K.svg(g, label, CSS_ALL);
}

var PAGES_DEF = [
  // 1 表紙
  { text: 'はなさかじいさん', svg: function () { return coverScene('hs-p1-', 'はなさかじいさん'); } },

  // 2 むかし むかし（あさ）
  {
    text: 'むかし むかし、あるところに\nやさしい おじいさんと おばあさんが\nしろい いぬの しろと くらしていました。',
    svg: function () {
      K.begin('hs-p2-'); K.seed(202);
      var g = K.sky([[0, '#b8c4e6'], [0.35, '#e6d6e4'], [0.55, '#fcdcc4'], [1, '#fff0d6']], [[300, 520, 500, 220, '#fff0c8', 0.8]]);
      g += S.sun(300, 560, 52, '#ffe6a0');
      g += '<g opacity="0.6">' + K.rays(300, 560, 1100, 40, 130, 7, '#fff3cf', 0.5) + '</g>';
      g += '<g class="hs-drift">' + K.cloud(1050, 260, 300, { bot: '#f0c8c8', op: 0.8 }) + '</g>' + K.cloud(560, 200, 200, { bot: '#e8c8d8', op: 0.6 });
      g += K.layer('wc', K.mountain(1150, 640, 900, 240, '#b4acd0') + K.mountain(300, 650, 600, 150, '#c4b8d4') + K.hill(650, 18, '#c6c8c0', { strokes: 2 }) + K.farTrees(700, 1560, 660, '#a8b0a8', 18, 22));
      g += S.mist(640, 110, '#fff4ea', 0.48);
      g += K.layer('wc', K.hill(730, 26, '#b4cc90', { strokes: 6 }) + K.hill(820, 16, '#9cc47a', { strokes: 8 }) +
        '<path d="M760 1210 C700 1050 560 960 470 880 L560 880 C680 960 900 1060 1000 1210Z" fill="#e8d4a8" opacity="0.85"/>');
      g += C.house(430, 880, 0.82);
      g += S.smoke(480, 520, 5, '#f4efec', 0.9);
      g += '<g' + K.F('wcc') + '>' + K.greenTree(1480, 900, 560, '#7aa860') + '</g>';
      g += C.person(860, 1050, 1.0, { type: 'oji', expr: 'smile', look: 4, tap: true, arms: { r: [120, 160] } }).svg;
      g += C.person(1080, 1060, 0.96, { type: 'oba', expr: 'happy', arms: { l: [10, -60], r: [10, -60] } }).svg;
      g += C.dog(1290, 1090, 0.88, { pose: 'sit', expr: 'happy', flip: true, tap: true });
      g += S.birds(900, 330, 3);
      g += grassFront(1205, 60, G, K.flowers(0, 1600, 1130, 1190, FL, 26, 9));
      g += '<g opacity="0.5">' + K.sparkles(6, 100, 700, 400, 800, 10, '#fff4d0') + '</g>';
      return K.svg(g, 'あさの いえの まえの おじいさん おばあさん しろ', CSS_ALL);
    }
  },

  // 3 ここほれ わんわん（ひる）
  {
    text: 'ある ひ、はたけで しろが なきました。\n「ここほれ わんわん、\nここほれ わんわん！」',
    svg: function () {
      K.begin('hs-p3-'); K.seed(303);
      var g = K.sky([[0, '#7fb6e6'], [0.5, '#c4e0f2'], [1, '#eef6f2']], [[1300, 200, 300, 160, '#ffffff', 0.5]]);
      g += K.glow(1380, 140, 300, '#fffbe6', 0.7);
      g += '<g class="hs-drift">' + K.cloud(420, 250, 340, {}) + '</g>' + K.cloud(1120, 330, 240, { op: 0.8 });
      g += K.layer('wc', K.mountain(500, 640, 800, 220, '#9eb6d2') + K.mountain(1300, 650, 700, 170, '#aec0d8') + K.hill(650, 16, '#a8c6a8', { strokes: 3 }) + K.farTrees(0, 1600, 660, '#88ac88', 24, 22));
      g += S.mist(650, 60, '#f4f8f4', 0.36);
      g += K.layer('wc', K.hill(700, 14, '#a6cc84', { strokes: 4 }) + S.field(720, 1220, '#c9a678', '#9c7650', 9));
      g += '<g' + K.F('wcc') + '>' + K.greenTree(1360, 880, 640, '#6a9e50') + '</g>';
      // しろが ほるところ
      g += K.glow(1060, 1040, 120, '#fff4b0', 0.55);
      g += '<g class="hs-twk">' + K.sparkle(1080, 1030, 18, '#fff6c0', 0) + '</g>';
      g += C.dog(980, 1060, 0.95, { pose: 'bark', tap: true });
      for (var i = 0; i < 6; i++) g += '<g class="hs-ash" style="--dx:' + K.f(-K.rnd(30, 80)) + 'px;--dy:' + K.f(K.rnd(40, 80)) + 'px;animation-delay:' + K.f1(-K.rnd(0, 2)) + 's;animation-duration:1.4s">' + K.el(1140 + K.rnd(0, 60), 980 - K.rnd(0, 60), K.rnd(5, 9), K.rnd(4, 7), '#8a6240', 0.9) + '</g>';
      var oji = C.person(470, 1080, 1.05, {
        type: 'oji', expr: 'surprised', look: 6, arms: { r: [40, -10], l: [40, -30] },
        hold: function (h) { return C.hoe(h.l[0] - 40, h.l[1] + 70, h.r[0] + 70, h.r[1] - 150); }
      });
      g += oji.svg;
      g += S.butterfly(700, 640, 1.1, '#ffe27a') + S.butterfly(1200, 560, 0.8, '#ffffff');
      g += grassFront(1210, 55, G, K.flowers(0, 1600, 1140, 1195, FL, 22, 9));
      return K.svg(g, 'はたけで なく しろと おじいさん', CSS_ALL);
    }
  },

  // 4 おおばん こばん
  {
    text: 'おじいさんが ほってみると…\nざっくざっく！\nおおばん こばんが でてきました。',
    svg: function () {
      K.begin('hs-p4-'); K.seed(404);
      var g = K.sky([[0, '#8ec0e6'], [0.5, '#e8e8d8'], [1, '#fbefc8']], [[820, 700, 600, 300, '#fff0b0', 0.7]]);
      g += '<g class="hs-drift">' + K.cloud(320, 230, 280, { bot: '#e8dcc4' }) + '</g>' + K.cloud(1300, 200, 220, { op: 0.8, bot: '#e8dcc4' });
      g += K.layer('wc', K.mountain(1200, 650, 900, 200, '#a8b6cc') + K.hill(660, 16, '#b8c8a0', { strokes: 3 }) + K.farTrees(0, 1600, 670, '#94b088', 22, 22));
      g += K.layer('wc', K.hill(720, 14, '#b2cc84', { strokes: 4 }) + S.field(730, 1220, '#cfae80', '#a07a52', 9));
      g += '<g' + K.F('wcc') + '>' + K.greenTree(1480, 860, 600, '#6a9e50') + '</g>';
      // 光の柱
      g += K.glow(820, 960, 420, '#ffe590', 0.75);
      g += '<g style="mix-blend-mode:screen">' + K.rays(820, 1000, 900, -40, 40, 9, '#fff2b0', 0.75) + '</g>';
      g += '<g' + K.F('wcc') + '>' + S.dirtPile(1010, 1060, 90) + S.hole(820, 1020, 130, true) + '</g>';
      // こばんが とびだす
      var coins = '';
      for (var i = 0; i < 16; i++) {
        var a = K.rnd(-1.2, 1.2), d = K.rnd(120, 420), x = 820 + Math.sin(a) * d, y = 990 - Math.cos(a) * d * 0.9;
        coins += '<g class="hs-pop" style="--dx:' + K.f(820 - x) + 'px;--dy:' + K.f(1000 - y) + 'px;animation-delay:' + K.f1(0.2 + i * 0.08) + 's"><g class="hs-bob" style="animation-delay:' + K.f1(K.rnd(0, 2)) + 's">' + C.koban(x, y, K.rnd(20, 30), K.rnd(-40, 40)) + '</g></g>';
      }
      // 地面の こばんの山
      var pile = '';
      for (var j = 0; j < 12; j++) pile += C.koban(820 + K.rnd(-120, 120), 1040 + K.rnd(-10, 30), 22, 70 + K.rnd(-15, 15));
      g += '<g' + K.F('wcc') + '>' + pile + '</g>';
      g += '<g class="tap"><g' + K.F('wcc') + '>' + coins + '</g></g>';
      g += K.sparkles(14, 560, 1080, 560, 980, 18);
      g += C.person(470, 1080, 1.05, {
        type: 'oji', expr: 'joy', look: 6, tap: true, arms: { r: [140, 160], l: [140, 160] }
      }).svg;
      g += '<g' + K.F('wcc') + '>' + C.hoe(600, 1150, 300, 1120) + '</g>';
      g += '<g class="hs-jump">' + C.dog(1220, 1090, 0.9, { pose: 'jump', flip: true, open: true, tap: true }) + '</g>';
      g += grassFront(1212, 50, G, K.flowers(0, 1600, 1150, 1195, FL, 16, 9));
      return K.svg(g, 'あなから おおばん こばんが でてくる', CSS_ALL);
    }
  },

  // 5 となりの いじわるじいさん
  {
    text: 'それを みていた となりの いじわるじいさん。\n「わしにも しろを かしておくれ」\nむりやり しろを つれていきました。',
    svg: function () {
      K.begin('hs-p5-'); K.seed(505);
      var g = K.sky([[0, '#a8b8cc'], [0.5, '#dcdcd4'], [1, '#efe6d4']], [[400, 300, 500, 200, '#f6f0e4', 0.6]]);
      g += '<g class="hs-drift">' + K.cloud(1000, 220, 420, { bot: '#b8bccc' }) + '</g>' + K.cloud(300, 300, 260, { bot: '#c0c4d0', op: 0.8 });
      g += K.layer('wc', K.mountain(600, 640, 1000, 190, '#a8acc0') + K.hill(650, 14, '#b4bca4', { strokes: 2 }) + K.farTrees(0, 1600, 660, '#8e9c88', 22, 22));
      g += K.layer('wc', K.hill(720, 12, '#b0c08a', { strokes: 6 }) + '<path d="M-20 860 C400 840 900 900 1620 880 L1620 1220 L-20 1220Z" fill="' + K.lg([[0, '#c4c090'], [1, '#a8a874']]) + '"/>');
      g += C.house(1230, 860, 0.75, { patch: true, roof: '#b49a64', wall: '#e2d6bc' });
      g += '<g' + K.F('wcc') + '>' + C.fence(-20, 560, 900, 150) + '</g>';
      g += C.person(300, 905, 0.72, { type: 'oji', expr: 'sorry', look: 8, arms: { r: [40, -20], l: [40, -20] } }).svg;
      // なわ
      var iji = C.person(960, 1080, 1.05, { type: 'iji', expr: 'grumpy', look: -6, arms: { l: [70, 80], r: [16, 8] } });
      var hd = iji.map(iji.hands.l);
      g += C.dog(560, 1100, 0.85, { pose: 'sit', expr: 'sad', wag: false, tap: true, headTilt: -10 });
      g += K.line([[642, 960], [740, 1000], [hd[0], hd[1]]], '#a88a5a', 5);
      g += '<g class="tap">' + iji.svg + '</g>';
      g += grassFront(1210, 55, ['#7a9a5a', '#94b070', '#60804a']);
      return K.svg(g, 'いじわるじいさんが しろを つれていく', CSS_ALL);
    }
  },

  // 6 なにも でない
  {
    text: '「さあ ほれ！」 ほっても ほっても\nでてくるのは いしころと ふるい なべ。\nかえるが ぴょんと とびだしました。',
    svg: function () {
      K.begin('hs-p6-'); K.seed(606);
      var g = K.sky([[0, '#9fb0c4'], [0.55, '#d8d8d0'], [1, '#e8e2cc']]);
      g += K.cloud(500, 230, 460, { bot: '#a8aec0' }) + '<g class="hs-drift">' + K.cloud(1250, 300, 300, { bot: '#b0b4c4' }) + '</g>';
      g += K.layer('wc', K.mountain(1100, 650, 1000, 200, '#a4a8bc') + K.hill(660, 14, '#b0b8a0', { strokes: 2 }) + K.farTrees(0, 1600, 670, '#8a9886', 20, 22));
      g += K.layer('wc', K.hill(720, 12, '#aebc88', { strokes: 4 }) + S.field(730, 1220, '#bc9e74', '#8e7050', 9));
      g += C.house(1460, 740, 0.32);
      g += '<g' + K.F('wcc') + '>' + S.dirtPile(560, 1080, 110) + S.hole(800, 1040, 120, false) + S.stone(640, 1110, 26) + S.stone(950, 1120, 20, '#a8a29a') + S.stone(700, 1140, 16) + S.stone(1000, 1080, 14) + '</g>';
      g += S.pot(900, 1080, 0.9);
      g += '<g class="tap"><g class="hs-hop">' + C.frog(790, 1010, 1.0) + '</g></g>';
      g += C.person(420, 1080, 1.05, {
        type: 'iji', expr: 'surprised', kneel: true, arms: { r: [120, 150], l: [120, 150] }
      }).svg;
      g += '<g' + K.F('wcc') + '>' + C.hoe(250, 1140, 520, 1150) + '</g>';
      g += '<g class="hs-bob">' + C.dog(1230, 1080, 0.82, { pose: 'run', tap: true }) + '</g>';
      g += grassFront(1212, 50, ['#7a9a5a', '#94b070', '#60804a']);
      return K.svg(g, 'いしころと なべと かえる', CSS_ALL);
    }
  },

  // 7 ゆうやけ だきしめる
  {
    text: 'しろは いちもくさんに かえってきました。\nおじいさんは「よしよし、こわかったね」と\nしろを ぎゅっと だきしめました。',
    svg: function () {
      K.begin('hs-p7-'); K.seed(707);
      var g = K.sky([[0, '#8a86b8'], [0.35, '#e8a0a0'], [0.6, '#fbc28a'], [1, '#ffe2a8']], [[1200, 560, 500, 250, '#ffd890', 0.8]]);
      g += S.sun(1220, 620, 80, '#ffcf70', '#ffd59a');
      g += K.cloud(400, 230, 380, { top: '#f8c8b8', bot: '#a88aa8', op: 0.85 }) + '<g class="hs-drift">' + K.cloud(1000, 330, 260, { top: '#ffd8b8', bot: '#c89aa8', op: 0.8 }) + '</g>';
      g += K.layer('wc', K.mountain(1250, 680, 900, 190, '#a684a8') + K.mountain(400, 690, 700, 140, '#b890a8') + K.hill(690, 14, '#b89880', { strokes: 2 }));
      g += S.mist(690, 80, '#ffd8b0', 0.36);
      g += K.layer('wc', '<path d="M-20 780 C400 760 900 800 1620 770 L1620 1220 L-20 1220Z" fill="' + K.lg([[0, '#c8a070'], [0.4, '#a88a5a'], [1, '#7c6a4a']]) + '"/>' + K.hill(800, 10, '#b09868', { strokes: 8 }));
      g += C.house(250, 830, 0.7, { night: true, roof: '#b08858', wall: '#e0c8a8' });
      // ながい かげ と あたたかい光
      g += K.glow(820, 960, 380, '#ffd88a', 0.5);
      g += '<path d="M700 1080 L200 1160 L240 1200 L760 1110Z" fill="#5a3a4a" opacity="0.18"/>';
      g += C.person(1080, 1050, 0.95, { type: 'oba', expr: 'happy', look: -6, arms: { l: [10, -60], r: [10, -60] } }).svg;
      g += C.person(780, 1090, 1.08, { type: 'oji', kneel: true, expr: 'happy', headTilt: 8, arms: { r: [60, 30], l: [20, -50] } }).svg;
      g += C.dog(860, 1110, 0.9, { pose: 'sit', expr: 'happy', flip: true, tap: true, headTilt: 6 });
      g += '<g class="hs-pulse">' + K.glow(830, 890, 60, '#ffe0e8', 0.7) + '</g>';
      g += K.sparkles(8, 600, 1100, 760, 960, 12, '#fff0d0');
      g += grassFront(1210, 55, ['#9a8a50', '#b8a060', '#7a7040']);
      return K.svg(g, 'ゆうやけの なか しろを だきしめる おじいさん', CSS_ALL);
    }
  },

  // 8 よる もちつき → おたから
  {
    text: 'にわの おおきな きで うすを つくり\nぺったん ぺったん おもちを つくと…\nうすから おたからが あふれだしました！',
    svg: function () {
      K.begin('hs-p8-'); K.seed(808);
      var g = K.sky([[0, '#1e2650'], [0.5, '#3a4478'], [1, '#6a6a90']]);
      g += S.stars(40, 560) + S.moon(1280, 220, 70);
      g += K.layer('wc', K.mountain(500, 700, 1000, 200, '#3e4670') + K.hill(720, 18, '#3e5058', { strokes: 2 }) + K.farTrees(0, 1600, 730, '#34444a', 20, 24));
      g += K.layer('wc', '<path d="M-20 820 L1620 800 L1620 1220 L-20 1220Z" fill="' + K.lg([[0, '#4a5a5a'], [1, '#30383c']]) + '"/>' + K.hill(840, 8, '#46585a', { strokes: 6 }));
      g += C.house(260, 860, 0.8, { night: true, roof: '#6e6050', wall: '#8a8070' });
      // 切りかぶ
      g += '<g' + K.F('wcc') + '>' + K.paint('M1380 1000 L1520 1000 L1530 900 L1370 900Z', K.lg([[0, '#8a6a4a'], [1, '#4e3a2a']], 0, 0, 1, 0)) + K.el(1450, 900, 80, 20, K.rg([[0, '#e8c898'], [0.5, '#c09a6a'], [1, '#8a6a4a']])) + '</g>';
      g += C.lantern(560, 600, 1.1) + C.lantern(1100, 590, 0.9);
      // あたたかい光
      g += K.glow(800, 900, 520, '#ffcf70', 0.45);
      g += C.usu(800, 1080, 1.0, { inside: '#fbf4e4' });
      g += K.glow(800, 900, 220, '#fff0a0', 0.7, 'hs-pulse');
      g += '<g style="mix-blend-mode:screen">' + K.rays(800, 930, 600, -35, 35, 7, '#fff2b0', 0.6) + '</g>';
      var tr = '';
      for (var i = 0; i < 12; i++) {
        var x = 800 + K.rnd(-200, 200), y = 900 - K.rnd(40, 300);
        tr += '<g class="hs-pop" style="--dx:' + K.f(800 - x) + 'px;--dy:' + K.f(930 - y) + 'px;animation-delay:' + K.f1(0.3 + i * 0.1) + 's"><g class="hs-bob" style="animation-delay:' + K.f1(K.rnd(0, 2)) + 's">' +
          (i % 3 === 0 ? S.treasure(x, y, 0.7) : C.koban(x, y, K.rnd(18, 26), K.rnd(-40, 40))) + '</g></g>';
      }
      g += '<g class="tap"><g' + K.F('wcc') + '>' + tr + S.treasure(800, 935, 1) + '</g></g>';
      g += K.sparkles(16, 560, 1060, 560, 960, 16);
      var oji = C.person(560, 1080, 1.0, {
        type: 'oji', expr: 'joy', look: 6, arms: { r: [150, 120], l: [160, 100] },
        hold: function (h) { return C.kine(h.l[0], h.l[1] + 40, h.r[0] + 70, h.r[1] - 60); }
      });
      g += oji.svg;
      g += C.person(1060, 1080, 0.95, { type: 'oba', kneel: true, expr: 'joy', look: -6, arms: { r: [120, 150], l: [120, 150] } }).svg;
      g += C.dog(1300, 1110, 0.82, { pose: 'sit', expr: 'happy', flip: true, tap: true });
      g += '<rect width="1600" height="1200" fill="' + K.rg([[0.4, '#1a1e40', 0], [1, '#1a1e40', 0.35]], 0.5, 0.75, 0.75) + '"/>';
      g += grassFront(1212, 45, ['#3e5a4a', '#4e6a50', '#304a3e']);
      return K.svg(g, 'よるの もちつき うすから おたから', CSS_ALL);
    }
  },

  // 9 いじわるじいさんが うすを もやす
  {
    text: 'いじわるじいさんが うすを かりて ついても\nでてくるのは どろんこ ばかり。\nおこって うすを もやして しまいました。',
    svg: function () {
      K.begin('hs-p9-'); K.seed(909);
      var g = K.sky([[0, '#3e4a7a'], [0.45, '#8a88b0'], [0.75, '#d8b0b0'], [1, '#f0c8a8']]);
      g += S.stars(14, 300);
      g += K.cloud(1200, 260, 380, { top: '#c8b8d0', bot: '#6a6a90', op: 0.8 });
      g += K.layer('wc', K.mountain(400, 680, 900, 190, '#6e6a94') + K.hill(700, 16, '#7a7890', { strokes: 2 }) + K.farTrees(500, 1600, 710, '#5e6480', 16, 22));
      g += K.layer('wc', '<path d="M-20 800 C500 780 1000 820 1620 790 L1620 1220 L-20 1220Z" fill="' + K.lg([[0, '#8a7e78'], [1, '#5a5058']]) + '"/>' + K.hill(820, 8, '#827a70', { strokes: 6 }));
      g += C.house(1340, 830, 0.7, { patch: true, roof: '#8a7860', wall: '#b8a898', night: true });
      // どろんこ
      g += '<g' + K.F('wcc') + '>' + S.mud(250, 1110, 50) + S.mud(380, 1160, 34) + S.mud(170, 1170, 26) + '</g>';
      // たきび と うす
      g += K.glow(820, 1000, 420, '#ffa84a', 0.45);
      g += S.smoke(820, 820, 6, '#c8c4cc', 1.2);
      var tilted = C.usu(860, 1075, 0.95, { inside: '#5a4030' }).replace('scale(0.95)', 'scale(0.95) rotate(-16)');
      g += tilted;
      g += C.fire(800, 1105, 1.05);
      // かがやく はい（つぎの ページの まほうの けはい）
      g += S.ash(820, 900, S.arcPts(820, 900, 760, 420, 40, 16, 120), { cols: ['#f4eef8', '#fff4d8', '#e8e4f0'] });
      g += C.person(480, 1080, 1.0, { type: 'iji', expr: 'grumpy', look: 6, arms: { l: [30, -70], r: [30, -70] } }).svg;
      g += '<g' + K.F('wcc') + '>' + S.mud(520, 960, 10) + S.mud(440, 1000, 8) + '</g>';
      g += C.person(1160, 1070, 0.82, { type: 'oji', expr: 'sorry', look: -6, tap: true, arms: { l: [30, -60], r: [30, -60] }, hold: function (h) { return C.zaru((h.l[0] + h.r[0]) / 2, h.l[1] + 4, 52, false); } }).svg;
      g += '<rect width="1600" height="1200" fill="' + K.rg([[0.4, '#2a2440', 0], [1, '#2a2440', 0.3]], 0.5, 0.75, 0.75) + '"/>';
      g += grassFront(1212, 45, ['#5a5a4a', '#6a6a50', '#4a4a3e']);
      return K.svg(g, 'たきびで もえる うす', CSS_ALL);
    }
  },

  // 10 ふゆ はいが かれきに
  {
    text: 'おじいさんは のこった はいを\nざるに いれて もちかえりました。\nかぜで はいが かれきに かかると…\nぽっ！ さくらの はなが ひらきました。',
    svg: function () {
      K.begin('hs-p10-'); K.seed(1010);
      var g = K.sky([[0, '#a8b8d4'], [0.5, '#d8e0ea'], [1, '#f2f0ee']], [[1100, 300, 500, 250, '#fff6ee', 0.6]]);
      g += K.glow(1100, 280, 400, '#fff4ea', 0.5);
      g += K.layer('wc', K.mountain(400, 680, 900, 240, '#b4bcd4', { snow: true }) + K.mountain(1300, 690, 700, 180, '#c0c6da', { snow: true }) + K.hill(690, 14, '#dfe4ee', { strokes: 2, rim: '#a8b4c8' }) + K.farTrees(0, 1600, 700, '#a4aab8', 20, 20));
      g += S.mist(700, 80, '#ffffff', 0.42);
      g += K.layer('wc', K.hill(800, 16, '#eef2f8', { rim: '#a6b4ca', strokes: 0 }) + K.hill(930, 12, '#f6f8fc', { rim: '#b0bcd0', strokes: 0 }) + K.wash(800, 1050, 600, 120, '#c8d4e8', 0.5));
      g += C.house(220, 860, 0.62, { snow: true });
      // かれき
      var bt = K.bareTree(1110, 960, 720, { snow: true, lean: -4 });
      g += '<g' + K.F('wcc') + '>' + bt.svg + '</g>';
      g += '<g' + K.F('wcc') + '>' + K.bareTree(1500, 900, 420, { snow: true }).svg + '</g>';
      // はなが ひらく（枝先から順に）
      var bl = '';
      bt.tips.forEach(function (p, i) {
        if (i % 2) return;
        bl += '<g class="hs-bloom" style="animation-delay:' + K.f1(0.8 + i * 0.12) + 's">' + K.cluster(p[0], p[1], 34, 26, { k: 3 }) + '</g>';
      });
      g += '<g class="tap"><g' + K.F('wcc') + '>' + bl + '</g></g>';
      var oji = C.person(500, 1080, 1.05, {
        type: 'oji', expr: 'surprised', look: 8, arms: { l: [40, -30], r: [70, 40] },
        hold: function (h) { return C.zaru(h.l[0] + 40, h.l[1] - 2, 56, true); }
      });
      g += oji.svg;
      var hp = oji.map(oji.hands.r);
      g += S.ash(hp[0] + 20, hp[1] - 30, S.arcPts(hp[0], hp[1] - 20, 1100, 420, 120, 30, 80), { cols: ['#e8e4e0', '#f4f0ec', '#ffe8ee', '#d8d4d0'] });
      g += S.wind(560, 760, 300) + '<g style="animation-delay:-1.6s" class="hs-wind">' + K.stroke([[700, 620], [800, 590], [880, 610], [960, 570]], 3, 7, '#ffffff', 0.5) + '</g>';
      g += C.dog(800, 1100, 0.82, { pose: 'stand', headTilt: -14, tap: true });
      // ゆき
      var sn = '';
      for (var i = 0; i < 40; i++) sn += '<g class="hs-snow" style="animation-delay:' + K.f1(-K.rnd(0, 9)) + 's;animation-duration:' + K.f1(K.rnd(7, 12)) + 's">' + K.el(K.rnd(0, 1600), K.rnd(-40, 700), K.rnd(3, 7), K.rnd(3, 7), '#ffffff', 0.85) + '</g>';
      g += sn;
      g += K.layer('wc', K.grass(-20, 1620, 1205, 40, ['#8a9a80', '#a0ae94', '#6e7e68'], 90) + K.wash(800, 1180, 900, 50, '#ffffff', 0.8));
      return K.svg(g, 'ふゆの かれきに はなが ひらく', CSS_ALL);
    }
  },

  // 11 かれきに はなを さかせましょう
  {
    text: 'おじいさんは きに のぼって いいました。\n「かれきに はなを さかせましょう！」\nぱあっ！ いちめん まんかいの さくら。',
    svg: function () {
      K.begin('hs-p11-'); K.seed(1111);
      var g = K.sky([[0, '#86bce8'], [0.5, '#d4e6f4'], [1, '#fbeef0']], [[300, 150, 400, 200, '#fffbe8', 0.7]]);
      g += K.glow(250, 120, 520, '#fff8dc', 0.7);
      g += '<g style="mix-blend-mode:screen;opacity:.7">' + K.rays(150, 0, 1500, 100, 160, 7, '#fffbe6', 0.6) + '</g>';
      g += K.layer('wc', K.mountain(1250, 680, 900, 220, '#aab8d8') + K.hill(690, 14, '#c0d4bc', { strokes: 2 }) + K.farTrees(0, 1600, 700, '#f0b8c8', 34, 26));
      g += S.mist(690, 80, '#fff2f4', 0.42);
      g += K.layer('wc', K.hill(800, 18, '#acd28c', { strokes: 6 }) + K.hill(930, 12, '#98c47a', { strokes: 8 }) + K.flowers(0, 1600, 880, 1100, FL, 26, 8));
      g += '<g' + K.F('wcc') + '>' + K.blossomTree(170, 900, 580, { lean: 6, k: 1 }) + K.blossomTree(1470, 880, 540, { lean: -6, k: 1 }) + '</g>';
      // 大きな木と おじいさん
      var big = K.trunk(820, 1000, 900, 80, '#6e5450', { depth: 3, lean: 2 });
      var cl = '', tips = big.tips;
      g += '<g' + K.F('wcc') + '>' + big.svg + '</g>';
      tips.forEach(function (p, i) { cl += '<g class="hs-bloom" style="animation-delay:' + K.f1(0.2 + (i % 9) * 0.12) + 's">' + K.cluster(p[0], p[1], K.rnd(80, 110), K.rnd(60, 80), { k: 2 }) + '</g>'; });
      for (var j = 0; j < 4; j++) { var x = 820 + K.rnd(-420, 420), y = 420 + K.rnd(-60, 120); cl = '<g class="hs-bloom" style="animation-delay:' + K.f1(0.1 + j * 0.1) + 's">' + K.cluster(x, y, K.rnd(90, 120), K.rnd(60, 80), { k: 3, lit: -0.2 }) + '</g>' + cl; }
      g += '<g' + K.F('wcc') + '>' + cl + '</g>';
      // えだ と すわる おじいさん
      g += '<g' + K.F('wcc') + '>' + K.stroke([[840, 720], [740, 676], [620, 668], [520, 640]], 40, 12, '#6a5048') + K.stroke([[840, 714], [740, 670], [620, 662]], 8, 3, '#a08070', 0.5) + '</g>';
      var oji = C.person(690, 672, 0.82, {
        type: 'oji', kneel: true, expr: 'joy', tap: true, arms: { r: [150, 175], l: [30, -50] },
        hold: function (h) { return C.zaru(h.l[0] + 4, h.l[1] + 6, 46, true); }
      });
      g += oji.svg;
      var hp = oji.map(oji.hands.r);
      g += S.ash(hp[0], hp[1], S.arcPts(hp[0], hp[1], 1300, 380, 160, 16, 90)) + S.ash(hp[0], hp[1], S.arcPts(hp[0], hp[1], 300, 400, 140, 12, 90));
      g += K.sparkles(10, 300, 1300, 200, 700, 18);
      g += '<g class="hs-jump">' + C.dog(1120, 1110, 0.85, { pose: 'jump', flip: true, open: true }) + '</g>';
      g += grassFront(1208, 60, G, K.flowers(0, 1600, 1130, 1195, FL, 26, 9));
      g += K.petals(22, 0, 1600, 0, 1000);
      return K.svg(g, 'きの うえで はいを まく おじいさんと まんかいの さくら', CSS_ALL);
    }
  },

  // 12 とのさま
  {
    text: 'そこへ とのさまが とおりかかりました。\n「なんと みごとな さくらじゃ！」\nおじいさんは ごほうびを もらいました。',
    svg: function () {
      K.begin('hs-p12-'); K.seed(1212);
      var g = K.sky([[0, '#7cb4e4'], [0.55, '#cfe4f2'], [1, '#f8eee8']], [[800, 200, 500, 200, '#ffffff', 0.5]]);
      g += '<g class="hs-drift">' + K.cloud(500, 200, 300, {}) + '</g>';
      g += K.layer('wc', K.mountain(300, 660, 800, 200, '#a8b8d8') + K.hill(670, 14, '#bcd0b8', { strokes: 2 }) + K.farTrees(0, 1600, 690, '#f2bccb', 30, 24));
      g += S.castle(1250, 660, 0.9);
      g += S.mist(680, 70, '#fff4f4', 0.42);
      g += K.layer('wc', K.hill(780, 14, '#b2d290', { strokes: 6 }) + '<path d="M600 1220 C700 1000 760 880 790 780 L850 780 C900 880 1100 1000 1300 1220Z" fill="#ecdcb4" opacity="0.8"/>');
      g += '<g' + K.F('wcc') + '>' + K.blossomTree(150, 920, 680, { lean: 8, k: 1 }) + K.blossomTree(1480, 900, 640, { lean: -8, k: 1 }) + K.blossomTree(820, 760, 300, { k: 1 }) + '</g>';
      // けらい と とのさま
      g += C.person(1240, 1060, 0.95, { type: 'kerai', expr: 'smile', look: -4, arms: { l: [50, 150], r: [16, 8] } }).svg;
      g += '<g' + K.F('wcc') + '>' + K.line([[1170, 860], [1060, 560]], '#6a4a30', 7) + S.parasol(1050, 540, 1.1) + '</g>';
      g += C.person(1000, 1070, 1.05, {
        type: 'tono', expr: 'open', look: -6, tap: true, arms: { r: [130, 150], l: [30, -40] },
        hold: function (h) { return '<g transform="translate(' + K.f(h.r[0]) + ' ' + K.f(h.r[1]) + ') rotate(-20)">' + K.paint('M0 0 L-50 -70 Q0 -90 50 -70Z', K.lg([[0, '#f8dc80'], [1, '#d8a840']]), { rim: '#a07a2a', rw: 2, ro: 0.5 }) + K.line([[0, 0], [-30, -70]], '#c09030', 2, 0.6) + K.line([[0, 0], [30, -70]], '#c09030', 2, 0.6) + '</g>'; }
      }).svg;
      g += C.person(540, 1080, 1.0, {
        type: 'oji', expr: 'happy', look: 6, arms: { l: [40, -40], r: [40, -40] },
        hold: function (h) { return S.giftBox((h.l[0] + h.r[0]) / 2, h.l[1] + 20, 0.9); }
      }).svg;
      g += C.dog(310, 1110, 0.8, { pose: 'sit', expr: 'happy', tap: true });
      g += K.sparkles(6, 420, 700, 820, 980, 12);
      g += grassFront(1208, 55, G, K.flowers(0, 1600, 1140, 1195, FL, 20, 9));
      g += K.petals(30, 0, 1600, 0, 900);
      return K.svg(g, 'とのさまが さくらを ほめる', CSS_ALL);
    }
  },

  // 13 なかなおり おはなみ
  {
    text: 'いじわるじいさんも「ごめんなさい」。\nみんなで なかよく おはなみを しました。\nめでたし、めでたし。おしまい。',
    svg: function () {
      K.begin('hs-p13-'); K.seed(1313);
      var g = K.sky([[0, '#a49ccc'], [0.35, '#f0b8b8'], [0.62, '#fcd6a8'], [1, '#fff0cc']], [[1300, 560, 500, 260, '#ffe4b0', 0.8]]);
      g += S.sun(1330, 600, 60, '#ffe0a0', '#ffe0b0');
      g += K.cloud(1100, 300, 300, { top: '#ffe0d0', bot: '#c8a0b8', op: 0.75 }) + '<g class="hs-drift">' + K.cloud(420, 200, 240, { top: '#ffe0d8', bot: '#c0a0c0', op: 0.6 }) + '</g>';
      g += K.layer('wc', K.mountain(1250, 680, 800, 180, '#b8a0c0') + K.hill(690, 14, '#d0b8b0', { strokes: 2 }) + K.farTrees(0, 1600, 700, '#f0b0c0', 30, 24));
      g += S.mist(690, 80, '#ffe8d8', 0.42);
      g += K.layer('wc', K.hill(790, 14, '#b8c888', { strokes: 6 }) + K.hill(900, 10, '#a8bc78', { strokes: 6 }));
      g += '<g' + K.F('wcc') + '>' + K.blossomTree(1460, 900, 560, { lean: -6, k: 2 }) + K.blossomTree(420, 930, 820, { lean: 10, cw: 0.17, k: 3 }) + '</g>';
      g += C.lantern(300, 520, 0.8) + C.lantern(640, 470, 0.75);
      g += K.glow(800, 1000, 500, '#ffd8a0', 0.45);
      g += '<g' + K.F('wcc') + '>' + S.mat(820, 1100, 1060, 170) + '</g>';
      g += C.person(470, 1090, 1.0, { type: 'oji', kneel: true, expr: 'happy', look: 6, arms: { r: [60, 40], l: [20, -40] }, hold: function (h) { return S.cup(h.r[0] + 6, h.r[1] + 10, 1); } }).svg;
      g += C.person(700, 1100, 0.96, { type: 'oba', kneel: true, expr: 'happy', look: 6, arms: { l: [20, -50], r: [20, -50] } }).svg;
      g += C.person(1080, 1100, 1.0, { type: 'iji', kneel: true, expr: 'sorry', look: -6, headTilt: -10, tap: true, arms: { r: [160, 210], l: [20, -50] } }).svg;
      g += '<g' + K.F('wcc') + '>' + S.plate(880, 1120, 1.1) + S.cup(990, 1150, 1) + S.cup(800, 1160, 1) + '</g>';
      g += C.dog(1300, 1140, 0.82, { pose: 'sit', expr: 'happy', flip: true, tap: true });
      g += K.sparkles(6, 300, 1300, 600, 900, 10, '#fff0d0');
      g += grassFront(1210, 45, ['#8aa058', '#a8b870', '#6e8a4a']);
      g += K.petals(36, 0, 1600, 0, 1000);
      return K.svg(g, 'みんなで なかよく おはなみ', CSS_ALL);
    }
  }
];
