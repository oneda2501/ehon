/* ももたろう えほん — さしえの アニメーション
 *
 * books/momotaro/src/ の 絵が もっている「うごきの めじるし」(class) を つかって、
 *   ① いつも ゆれている ちいさな うごき（まばたき・いきづかい・くも・はなびら など）
 *   ② おはなしに あわせた うごき（ももが ながれる／ぱかーん／いぬが はいってくる …）
 * を Web Animations API で うごかします。ライブラリは つかいません。
 *
 *   Anim.play(ページばんごう, svgを いれた ようそ)  … はじめる（まえの うごきは とまる）
 *   Anim.stop()                                   … ぜんぶ とめる
 *   Anim.kenburns(imgようそ)                      … 画像版の ゆっくりした ズーム
 *   Anim.low = true                               … おもい たんまつ向け（かざりの うごきを へらす）
 *
 * うごきの きめかた:
 *   ・ももたろう … この ファイルの STORY[ページ]
 *   ・ほかの 本  … book.js の window.EHON_STORY[ページ-1]（したの OPS の めいれいを ならべたもの）
 *
 * めじるし（class）:
 *   .e-なまえ     … 部品ぜんたい（momotaro, inu, bigPeach, cloud …）。中に .in（うごかす ところ）
 *   .p-head .p-armL .p-armR .p-tail .p-wing .p-legA .p-legB .p-eyes .p-flag … キャラクターの ぶぶん
 *   .c-live(いきづかい) .c-fly(はばたく) .c-fish(およぐ) … ほかの 本の キャラクターの しゅるい
 *   .x-snow(ふる ゆき) .x-bub(あわ) .x-flame(ほのお) .x-sway(ゆれる くさ・ちょうちん) .x-float(ぷかぷか)
 *   .spk(きらきら) .pet(はなびら) .wv(なみ) .p-smoke(けむり) .p-rays .p-glow …  かざり
 */
(function () {
  'use strict';

  var list = [], timers = [], root = null, LOW = false;

  // ---------------------------------------------------------------- ぬき出し・計算
  function rnd(a, b) { return a + Math.random() * (b - a); }
  function all(sel) { return root ? Array.prototype.slice.call(root.querySelectorAll(sel)) : []; }
  function E(name, i) { return root ? root.querySelectorAll('.e-' + name)[i || 0] || null : null; }
  function IN(e) { return e ? e.querySelector(':scope > .in') : null; }
  function P(e, sel, i) { return e ? e.querySelectorAll(sel)[i || 0] || null : null; }
  // ぶひんの いちばん そとの <g transform="translate() scale()"> の ひきのばし
  function sc(e) {
    var m = /scale\(\s*(-?[\d.]+)[\s,]+(-?[\d.]+)/.exec((e && e.getAttribute('transform')) || '');
    return m ? { x: +m[1] || 1, y: +m[2] || 1 } : { x: 1, y: 1 };
  }
  function flipSign(el) {
    var e = el && el.closest ? el.closest('.e') : null;
    return sc(e).x < 0 ? -1 : 1;
  }
  // ぶひんの なかの ざひょうで あらわす。x,y は「がめんの px(ビューボックス)」、r は がめんで とけいまわりが +
  function tr(e, x, y, r, s, sy) {
    var k = sc(e);
    x = x || 0; y = y || 0; r = r || 0;
    if (s === undefined) s = 1;
    if (sy === undefined) sy = s;
    return 'translate(' + (x / k.x).toFixed(1) + 'px,' + (y / k.y).toFixed(1) + 'px) rotate(' + (r * (k.x < 0 ? -1 : 1)).toFixed(2) + 'deg) scale(' + s + ',' + sy + ')';
  }
  // ぶひん「の なか」の ようそ（あたま・うで）用。がめんで とけいまわりが +
  function rot(el, deg) { return 'rotate(' + (deg * flipSign(el)).toFixed(2) + 'deg)'; }

  function an(el, kf, o) {
    if (!el || !el.animate) return null;
    try {
      var a = el.animate(kf, Object.assign({ duration: 1000, fill: 'both', easing: 'ease-in-out' }, o || {}));
      list.push(a);
      return a;
    } catch (e) { return null; }
  }
  // いつも ゆれる ものは composite:'add' で、おはなしの うごきの うえに かさねる
  function loop(el, kf, dur, o) {
    return an(el, kf, Object.assign({ duration: dur, iterations: Infinity, direction: 'alternate', composite: 'add', delay: -rnd(0, dur) }, o || {}));
  }
  function later(fn, ms) { timers.push(setTimeout(fn, ms)); }

  function stop() {
    list.forEach(function (a) { try { a.cancel(); } catch (e) { } });
    timers.forEach(clearTimeout);
    list = []; timers = []; root = null;
  }

  // ---------------------------------------------------------------- ① いつもの うごき
  function ambient() {
    // まばたき
    all('.p-eyes').forEach(function (el) {
      var per = rnd(2800, 5600);
      an(el, [{ transform: 'scaleY(1)', offset: 0 }, { transform: 'scaleY(1)', offset: 0.93 }, { transform: 'scaleY(0.08)', offset: 0.965 }, { transform: 'scaleY(1)', offset: 1 }],
        { duration: per, iterations: Infinity, delay: -rnd(0, per), easing: 'linear', composite: 'replace' });
    });
    // キャラクター：いきづかい・あたま・うで・しっぽ・つばさ
    all('.e-momotaro,.e-ojiisan,.e-obaasan,.e-inu,.e-saru,.e-oniRed,.e-oniBlue,.c-live').forEach(function (e) {
      if (!LOW) loop(IN(e), [{ transform: 'scale(1,1)' }, { transform: 'scale(1.008,0.986)' }], rnd(1500, 2300));
    });
    all('.p-head').forEach(function (h) {
      if (!LOW) loop(h, [{ transform: rot(h, -2.2) }, { transform: rot(h, 2.2) }], rnd(2200, 3600));
    });
    all('.p-arm').forEach(function (a) {
      if (!LOW) loop(a, [{ transform: rot(a, -2.5) }, { transform: rot(a, 2.5) }], rnd(1800, 2800));
    });
    all('.p-tail').forEach(function (t) {
      var e = t.closest('.e'), cls = e ? e.getAttribute('class') : '';
      if (/c-fish\b/.test(cls)) loop(t, [{ transform: 'scaleX(0.72)' }, { transform: 'scaleX(1.06)' }], rnd(260, 420), { composite: 'replace' });
      else if (/e-inu\b/.test(cls)) loop(t, [{ transform: rot(t, -16) }, { transform: rot(t, 16) }], 380);
      else if (/e-saru\b/.test(cls)) loop(t, [{ transform: rot(t, -9) }, { transform: rot(t, 9) }], 1100);
      else loop(t, [{ transform: rot(t, -3) }, { transform: rot(t, 3) }], 1700);
    });
    all('.e-kiji,.c-fly').forEach(function (e) {
      if (e.querySelector('.p-wingB')) { // とんでいる
        all('.p-wing').forEach(function (w) {
          if (e.contains(w)) loop(w, [{ transform: rot(w, 16) }, { transform: rot(w, -20) }], 360, { delay: 0 });
        });
        loop(IN(e), [{ transform: 'translate(0px,-9px)' }, { transform: 'translate(0px,9px)' }], 900);
      }
    });
    all('.p-flag').forEach(function (f) {
      loop(f, [{ transform: 'scaleX(0.9) skewY(-3deg)' }, { transform: 'scaleX(1.04) skewY(3deg)' }], 650);
    });
    // おひさま・ひかり
    all('.p-rays').forEach(function (r) { an(r, [{ transform: 'rotate(0deg)' }, { transform: 'rotate(360deg)' }], { duration: 48000, iterations: Infinity, easing: 'linear', composite: 'add' }); });
    all('.p-glow,.x-glow,.x-sunglow').forEach(function (g) {
      loop(g, [{ transform: 'scale(0.94)', opacity: 0.8 }, { transform: 'scale(1.08)', opacity: 1 }], rnd(2200, 3200), { composite: 'replace' });
    });
    all('.x-rays').forEach(function (r) { an(r, [{ transform: 'rotate(0deg)' }, { transform: 'rotate(360deg)' }], { duration: 70000, iterations: Infinity, easing: 'linear' }); });
    all('.x-beam').forEach(function (b) { loop(b, [{ opacity: 0.55 }, { opacity: 1 }], 3800, { composite: 'replace' }); });
    // くも
    all('.e-cloud').forEach(function (c) {
      var d = rnd(16000, 26000), a = rnd(26, 52);
      loop(IN(c), [{ transform: 'translate(' + (-a / sc(c).x).toFixed(1) + 'px,0px)' }, { transform: 'translate(' + (a / sc(c).x).toFixed(1) + 'px,0px)' }], d);
    });
    // きらきら
    all('.spk').forEach(function (s) {
      var d = rnd(900, 1900);
      loop(s, [{ transform: 'scale(0.45) rotate(0deg)', opacity: 0.25 }, { transform: 'scale(1.18) rotate(35deg)', opacity: 1 }], d, { composite: 'replace' });
    });
    // はなびら
    all('.pet').forEach(function (p, k) {
      if (LOW && k % 2) return;
      var d = rnd(6000, 10000);
      an(p, [{ transform: 'translate(0px,-30px) rotate(0deg)', opacity: 0 }, { opacity: 1, offset: 0.12 }, { opacity: 1, offset: 0.8 },
        { transform: 'translate(' + rnd(-90, 90).toFixed(0) + 'px,' + rnd(200, 300).toFixed(0) + 'px) rotate(' + rnd(200, 420).toFixed(0) + 'deg)', opacity: 0 }],
        { duration: d, iterations: Infinity, delay: -rnd(0, d), easing: 'linear', composite: 'replace' });
    });
    // けむり
    all('.p-smoke').forEach(function (s) {
      an(s, [{ transform: 'translate(0px,0px)', opacity: 0.1 }, { opacity: 0.9, offset: 0.25 }, { transform: 'translate(10px,-70px)', opacity: 0 }],
        { duration: 4200, iterations: Infinity, easing: 'ease-out', composite: 'replace' });
    });
    // なみ
    if (!LOW) all('.wv').forEach(function (w) {
      var a = rnd(8, 16);
      loop(w, [{ transform: 'translate(' + (-a).toFixed(0) + 'px,0px)' }, { transform: 'translate(' + a.toFixed(0) + 'px,0px)' }], rnd(1800, 3400));
    });
    all('.e-ripples').forEach(function (r) {
      loop(IN(r), [{ transform: 'scale(0.98,0.97)' }, { transform: 'scale(1.03,1.06)' }], 1900);   // かさねる（ももと いっしょに ながれる うごきを けさない）
    });
    all('.e-boat').forEach(function (b) {
      loop(IN(b), [{ transform: 'rotate(-2deg) translate(0px,4px)' }, { transform: 'rotate(2deg) translate(0px,-4px)' }], 2400);
    });
    // くさ・き・はな の ゆれ
    if (!LOW) {
      all('.e-tree').forEach(function (t) { loop(IN(t), [{ transform: 'rotate(-0.9deg)' }, { transform: 'rotate(0.9deg)' }], rnd(3200, 5200)); });
      all('.e-grass').forEach(function (t) { loop(IN(t), [{ transform: 'rotate(-3.5deg)' }, { transform: 'rotate(3.5deg)' }], rnd(1800, 3000)); });
      all('.e-flower').forEach(function (t) { loop(IN(t), [{ transform: 'rotate(-5deg)' }, { transform: 'rotate(5deg)' }], rnd(1800, 3000)); });
    }
    // ゆき・あわ・ほのお・ゆれる もの
    all('.x-snow').forEach(function (p, k) {
      if (LOW && k % 2) return;
      var d = rnd(9000, 15000), w = rnd(20, 60);
      an(p, [{ transform: 'translate(0px,-190px)', opacity: 0 }, { transform: 'translate(' + w.toFixed(0) + 'px,-60px)', opacity: 1, offset: 0.22 }, { transform: 'translate(' + (-w).toFixed(0) + 'px,170px)', opacity: 1, offset: 0.74 }, { transform: 'translate(0px,300px)', opacity: 0 }],
        { duration: d, iterations: Infinity, delay: -rnd(0, d), easing: 'linear', composite: 'replace' });
    });
    all('.x-bub').forEach(function (p, k) {
      if (LOW && k % 2) return;
      var d = rnd(5000, 9000), w = rnd(10, 26);
      an(p, [{ transform: 'translate(0px,120px) scale(0.6)', opacity: 0 }, { transform: 'translate(' + w.toFixed(0) + 'px,40px) scale(0.85)', opacity: 0.9, offset: 0.25 }, { transform: 'translate(' + (-w).toFixed(0) + 'px,-160px) scale(1)', opacity: 0.9, offset: 0.75 }, { transform: 'translate(0px,-280px) scale(1.1)', opacity: 0 }],
        { duration: d, iterations: Infinity, delay: -rnd(0, d), easing: 'linear', composite: 'replace' });
    });
    all('.x-flame').forEach(function (f) { loop(f, [{ transform: 'scale(1.05,0.9) skewX(-3deg)' }, { transform: 'scale(0.95,1.1) skewX(3deg)' }], rnd(260, 460), { composite: 'replace' }); });
    if (!LOW) all('.x-sway').forEach(function (f) { loop(f, [{ transform: 'rotate(-3deg)' }, { transform: 'rotate(3deg)' }], rnd(2200, 3600)); });
    all('.x-float').forEach(function (f) { loop(f, [{ transform: 'translate(0px,-8px)' }, { transform: 'translate(0px,8px)' }], rnd(1500, 2400)); });
    all('.c-fish').forEach(function (e) { loop(IN(e), [{ transform: 'translate(-7px,-6px)' }, { transform: 'translate(7px,6px)' }], rnd(1300, 2200)); });
    // とり・ほたる
    all('.x-bird').forEach(function (b, k) {
      var d = rnd(18000, 24000);
      an(b, [{ transform: 'translate(-760px,40px)', opacity: 0 }, { opacity: 1, offset: 0.06 }, { opacity: 1, offset: 0.92 }, { transform: 'translate(1000px,-120px)', opacity: 0 }],
        { duration: d, iterations: Infinity, delay: -d * (0.3 + k * 0.05), easing: 'linear', composite: 'replace' });
      an(b, [{ transform: 'scaleY(1)' }, { transform: 'scaleY(0.5)' }], { duration: 360, iterations: Infinity, direction: 'alternate', composite: 'add' });
    });
    all('.x-fly').forEach(function (f) {
      var d = rnd(2600, 4200);
      loop(f, [{ transform: 'translate(-26px,10px) scale(0.7)', opacity: 0.35 }, { transform: 'translate(24px,-22px) scale(1.2)', opacity: 1 }], d, { composite: 'replace' });
    });
  }

  // ---------------------------------------------------------------- ② おはなしの うごき
  var EASE_OUT = 'cubic-bezier(.2,.7,.25,1)';
  var SPRING = 'cubic-bezier(.25,1.5,.4,1)';

  // ぴょん。el の .in を ふわっと ジャンプ
  function hop(e, h, dur, delay, times) {
    return an(IN(e), [{ transform: tr(e, 0, 0, 0, 1, 1), easing: 'ease-out' }, { transform: tr(e, 0, -h, 0, 0.97, 1.04), offset: 0.45, easing: 'ease-in' }, { transform: tr(e, 0, 0, 0, 1.04, 0.95), offset: 0.88 }, { transform: tr(e, 0, 0, 0, 1, 1) }],
      { duration: dur || 650, delay: delay || 0, iterations: times || 1, fill: 'none', composite: 'add' });
  }
  // ふわっと でてくる
  function appear(e, dx, dy, dur, delay) {
    return an(IN(e), [{ transform: tr(e, dx || 0, dy || 40, 0, 1), opacity: 0 }, { transform: tr(e, 0, 0, 0, 1), opacity: 1 }], { duration: dur || 800, delay: delay || 0, easing: EASE_OUT });
  }
  // うでを ふる
  function wave(arm, amp, dur, delay, times) {
    return an(arm, [{ transform: rot(arm, -amp) }, { transform: rot(arm, amp) }], { duration: dur || 480, delay: delay || 0, iterations: times || Infinity, direction: 'alternate', composite: 'add', fill: times ? 'none' : 'both' });
  }
  function nod(head, deg, dur, delay, times) {
    return an(head, [{ transform: 'rotate(0deg)' }, { transform: rot(head, deg) }, { transform: 'rotate(0deg)' }], { duration: dur || 900, delay: delay || 0, iterations: times || 1, composite: 'add', fill: 'none' });
  }
  // あるく（からだの ゆれ と あしの ふり）
  function march(e, dur) {
    dur = dur || 520;
    var b = IN(e);
    an(b, [{ transform: 'translate(0px,0px) rotate(-1.2deg)' }, { transform: 'translate(0px,-13px) rotate(1.2deg)' }], { duration: dur, iterations: Infinity, direction: 'alternate', composite: 'add', easing: 'ease-in-out' });
    var A = P(e, '.p-legA:not(.p-leg)'), B = P(e, '.p-legB:not(.p-leg)');
    if (A) an(A, [{ transform: 'rotate(-20deg)' }, { transform: 'rotate(20deg)' }], { duration: dur, iterations: Infinity, direction: 'alternate', composite: 'add' });
    if (B) an(B, [{ transform: 'rotate(20deg)' }, { transform: 'rotate(-20deg)' }], { duration: dur, iterations: Infinity, direction: 'alternate', composite: 'add' });
    all('.p-leg').forEach(function (l) {
      if (!e.contains(l)) return;
      var s = l.classList.contains('p-legA') ? 1 : -1;
      an(l, [{ transform: 'rotate(' + (-14 * s) + 'deg)' }, { transform: 'rotate(' + (14 * s) + 'deg)' }], { duration: dur, iterations: Infinity, direction: 'alternate', composite: 'add' });
    });
  }
  function bobSea(els, dur) {
    els.forEach(function (e) {
      an(IN(e), [{ transform: 'translate(0px,-6px)' }, { transform: 'translate(0px,7px)' }], { duration: dur || 1200, iterations: Infinity, direction: 'alternate', composite: 'add', delay: -300 });
    });
  }
  // ぐるっと まわる とびかた
  function circle(e, rx, ry, dur, delay) {
    var kf = [], n = 8, i;
    for (i = 0; i <= n; i++) {
      var a = i / n * Math.PI * 2;
      kf.push({ transform: 'translate(' + (Math.sin(a) * rx / sc(e).x).toFixed(1) + 'px,' + ((-Math.cos(a) * ry + ry) / sc(e).y).toFixed(1) + 'px)' });
    }
    return an(IN(e), kf, { duration: dur, iterations: Infinity, easing: 'linear', composite: 'add', delay: delay || 0 });
  }

  var STORY = {};

  // 1 ひょうし：もものが ぽーんと おちて きて ゆらゆら
  STORY[1] = function () {
    var pe = E('bigPeach');
    an(IN(pe), [
      { transform: tr(pe, 0, -900, 0, 1, 1), opacity: 0, easing: 'ease-in' },
      { transform: tr(pe, 0, 0, 0, 1, 1), opacity: 1, offset: 0.5 },
      { transform: tr(pe, 0, 0, 0, 1.14, 0.84), offset: 0.6, easing: 'ease-out' },
      { transform: tr(pe, 0, -70, 0, 0.96, 1.05), offset: 0.76, easing: 'ease-in' },
      { transform: tr(pe, 0, 0, 0, 1.06, 0.95), offset: 0.9 },
      { transform: tr(pe, 0, 0, 0, 1, 1) }], { duration: 2000 });
    an(IN(pe), [{ transform: 'rotate(-3.5deg)' }, { transform: 'rotate(3.5deg)' }], { duration: 1500, iterations: Infinity, direction: 'alternate', composite: 'add', delay: 2000 });
  };

  // 2 おじいさんと おばあさん：てを ふって あいさつ
  STORY[2] = function () {
    var oj = E('ojiisan'), ob = E('obaasan');
    appear(oj, 0, 50, 800, 100);
    appear(ob, 0, 50, 800, 450);
    hop(oj, 26, 600, 1100, 2);
    hop(ob, 26, 600, 1400, 2);
    wave(P(oj, '.p-armR'), 14, 460, 900);
    wave(P(ob, '.p-armR'), 14, 520, 1200);
    nod(P(oj, '.p-head'), 6, 1200, 2600, 3);
    nod(P(ob, '.p-head'), -6, 1200, 2900, 3);
  };

  // 3 かわを おおきな ももが ながれてくる
  STORY[3] = function () {
    var pe = E('bigPeach'), rp = E('ripples'), ob = E('obaasan');
    var dur = 9000;
    an(IN(pe), [{ transform: tr(pe, 760, 0, -6, 1) }, { transform: tr(pe, -40, 0, 0, 1) }], { duration: dur, easing: 'cubic-bezier(.15,.55,.3,1)' });
    an(IN(rp), [{ transform: tr(rp, 760, 0, 0, 1) }, { transform: tr(rp, -40, 0, 0, 1) }], { duration: dur, easing: 'cubic-bezier(.15,.55,.3,1)' });
    // どんぶらこ どんぶらこ
    an(IN(pe), [{ transform: 'translate(0px,-14px) rotate(-6deg)' }, { transform: 'translate(0px,10px) rotate(6deg)' }], { duration: 1500, iterations: Infinity, direction: 'alternate', composite: 'add' });
    // おばあさん：ごしごし → びっくり
    var aL = P(ob, '.p-armL'), aR = P(ob, '.p-armR');
    an(aL, [{ transform: rot(aL, -9) }, { transform: rot(aL, 9) }], { duration: 420, iterations: 16, direction: 'alternate', composite: 'add', fill: 'none' });
    an(aR, [{ transform: rot(aR, 9) }, { transform: rot(aR, -9) }], { duration: 420, iterations: 16, direction: 'alternate', composite: 'add', fill: 'none' });
    an(IN(ob), [{ transform: tr(ob, 0, 0, 0, 1, 1) }, { transform: tr(ob, 0, 0, -1.2, 1, 1) }], { duration: 420, iterations: 16, direction: 'alternate', composite: 'add', fill: 'none' });
    hop(ob, 34, 520, 6800, 2);
    wave(aL, 22, 380, 6800, 8);
    wave(aR, 22, 380, 6800, 8);
    nod(P(ob, '.p-head'), 8, 900, 6800, 2);
  };

  // 4 ももが ぷるぷる ふるえる。ふたりは のぞきこむ
  STORY[4] = function () {
    var pe = E('bigPeach'), oj = E('ojiisan'), ob = E('obaasan');
    an(IN(pe), [
      { transform: 'rotate(0deg) scale(1,1)' }, { transform: 'rotate(-5deg) scale(1.02,0.98)', offset: 0.08 }, { transform: 'rotate(5deg) scale(0.99,1.02)', offset: 0.16 },
      { transform: 'rotate(-4deg)', offset: 0.24 }, { transform: 'rotate(4deg)', offset: 0.32 }, { transform: 'rotate(-2deg)', offset: 0.4 }, { transform: 'rotate(0deg)', offset: 0.46 }, { transform: 'rotate(0deg)' }],
      { duration: 2600, iterations: Infinity, composite: 'add', easing: 'ease-in-out', delay: 600 });
    an(IN(oj), [{ transform: tr(oj, 0, 0, 0) }, { transform: tr(oj, 14, 0, 2.6) }], { duration: 1400, easing: EASE_OUT, delay: 300 });
    an(IN(ob), [{ transform: tr(ob, 0, 0, 0) }, { transform: tr(ob, -14, 0, -2.6) }], { duration: 1400, easing: EASE_OUT, delay: 300 });
    nod(P(oj, '.p-head'), 7, 1300, 1700, 4);
    nod(P(ob, '.p-head'), -7, 1300, 2000, 4);
    wave(P(oj, '.p-armR'), 5, 300, 800, 8);
    wave(P(ob, '.p-armL'), 5, 300, 900, 8);
  };

  // 5 ぱかーん！ あかちゃんが ぴょこっ
  STORY[5] = function () {
    var po = E('peachOpen'), baby = E('momotaro'), oj = E('ojiisan'), ob = E('obaasan');
    var L = P(po, '.p-half-L > .in'), R = P(po, '.p-half-R > .in');
    // ひらく まえは とじた ももの かたち
    an(L, [{ transform: 'rotate(16deg) translate(150px,0px)' }, { transform: 'rotate(0deg) translate(0px,0px)' }], { duration: 900, delay: 700, easing: SPRING });
    an(R, [{ transform: 'rotate(16deg) translate(150px,0px)' }, { transform: 'rotate(0deg) translate(0px,0px)' }], { duration: 900, delay: 700, easing: SPRING });
    an(IN(po), [{ transform: 'rotate(0deg)' }, { transform: 'rotate(-1.5deg)', offset: 0.1 }, { transform: 'rotate(1.5deg)', offset: 0.2 }, { transform: 'rotate(-1.5deg)', offset: 0.3 }, { transform: 'rotate(0deg)', offset: 0.4 }, { transform: 'rotate(0deg)' }], { duration: 700, composite: 'add', fill: 'none' });
    // あかちゃん
    an(IN(baby), [{ transform: tr(baby, 0, 140, 0, 0.3), opacity: 0 }, { transform: tr(baby, 0, -110, 0, 1.12), opacity: 1, offset: 0.5, easing: 'ease-in' }, { transform: tr(baby, 0, 0, 0, 1) }], { duration: 1100, delay: 1150, easing: EASE_OUT });
    all('.x-glow').forEach(function (g) { an(g, [{ transform: 'scale(0.2)', opacity: 0 }, { transform: 'scale(1)', opacity: 1 }], { duration: 1200, delay: 700, easing: EASE_OUT, composite: 'replace' }); });
    // あかちゃん ばんざい
    wave(P(baby, '.p-armL'), 14, 380, 2200);
    wave(P(baby, '.p-armR'), 14, 380, 2200);
    // ふたり びっくり → おおよろこび
    hop(oj, 52, 700, 1500, 3);
    hop(ob, 52, 700, 1700, 3);
    wave(P(oj, '.p-armL'), 9, 420, 1500);
    wave(P(oj, '.p-armR'), 9, 420, 1500);
    wave(P(ob, '.p-armL'), 9, 420, 1700);
    wave(P(ob, '.p-armR'), 9, 420, 1700);
  };

  // 6 すくすく おおきくなって「いくよ！」
  STORY[6] = function () {
    var mm = E('momotaro'), oj = E('ojiisan'), ob = E('obaasan');
    an(IN(mm), [{ transform: tr(mm, 0, 0, 0, 0.52), opacity: 0.4 }, { transform: tr(mm, 0, 0, 0, 1.08, 1.1), opacity: 1, offset: 0.8 }, { transform: tr(mm, 0, 0, 0, 1) }], { duration: 2800, easing: EASE_OUT });
    hop(mm, 70, 700, 3100, 1);
    wave(P(mm, '.p-armR'), 11, 420, 3100, 10);
    wave(P(mm, '.p-armL'), 6, 420, 3100, 10);
    nod(P(mm, '.p-head'), -5, 900, 3000, 3);
    hop(oj, 24, 620, 3400, 2);
    hop(ob, 24, 620, 3600, 2);
    nod(P(oj, '.p-head'), 8, 1000, 3300, 2);
    nod(P(ob, '.p-head'), -8, 1000, 3500, 2);
  };

  // 7 きびだんごを うけとって しゅっぱつ
  STORY[7] = function () {
    var ob = E('obaasan'), mm = E('momotaro'), bag = E('dangoBag'), oj = E('ojiisan');
    // ふくろが おばあさんから ももたろうへ
    an(IN(bag), [
      { transform: tr(bag, -70, 6, -8, 1), offset: 0 }, { transform: tr(bag, -70, 6, -8, 1), offset: 0.28 },
      { transform: tr(bag, 20, -64, 6, 1.06), offset: 0.62, easing: 'ease-in' }, { transform: tr(bag, 122, 22, 0, 0.9), offset: 1 }], { duration: 3200, easing: 'ease-out' });
    // ももたろう：ぺこり → ぴょん → ばいばい
    an(IN(mm), [{ transform: tr(mm, 0, 0, 0) }, { transform: tr(mm, 0, 0, -7) }, { transform: tr(mm, 0, 0, 0) }], { duration: 1500, delay: 900, composite: 'add', fill: 'none' });
    hop(mm, 44, 620, 3500, 2);
    wave(P(mm, '.p-armR'), 14, 440, 4300);
    nod(P(mm, '.p-head'), -6, 1000, 900, 2);
    // おばあさん：うでを おろして てを ふる
    var oa = P(ob, '.p-armR');
    an(oa, [{ transform: 'rotate(0deg)' }, { transform: rot(oa, 68) }], { duration: 1000, delay: 3300, easing: EASE_OUT });
    nod(P(ob, '.p-head'), 6, 1100, 1200, 3);
    // とおくの おじいさん
    wave(P(oj, '.p-armR'), 16, 420, 400);
    hop(oj, 14, 600, 2500, 3);
  };

  // 8 いぬが かけてきて なかまに なる
  STORY[8] = function () {
    var dog = E('inu'), mm = E('momotaro');
    an(IN(dog), [{ transform: tr(dog, 760, 0, 0, 1), opacity: 1 }, { transform: tr(dog, 0, 0, 0, 1) }], { duration: 2400, easing: 'cubic-bezier(.2,.6,.3,1)' });
    an(IN(dog), [{ transform: 'translate(0px,0px)' }, { transform: 'translate(0px,-34px)' }], { duration: 300, iterations: 8, direction: 'alternate', composite: 'add', easing: 'ease-out', fill: 'none' });
    nod(P(dog, '.p-head'), 9, 900, 2600, 2);
    hop(dog, 44, 600, 4200, 3);
    // いっしょに いこう：いぬが ももたろうの ほうへ ちかづく
    an(IN(dog), [{ transform: tr(dog, 0, 0, 0) }, { transform: tr(dog, -130, 0, 0) }], { duration: 1600, delay: 6600, easing: 'ease-in-out', composite: 'add' });
    var arm = P(mm, '.p-armR');
    wave(arm, 6, 700, 1200);
    hop(mm, 30, 600, 4500, 2);
    nod(P(mm, '.p-head'), -5, 900, 3000, 2);
  };

  // 9 さるが きから ぴょん
  STORY[9] = function () {
    var sa = E('saru'), dog = E('inu'), mm = E('momotaro');
    an(IN(sa), [
      { transform: tr(sa, 150, -520, 14, 1), opacity: 0, offset: 0, easing: 'ease-in' }, { transform: tr(sa, 40, -300, 8, 1), opacity: 1, offset: 0.12, easing: 'ease-in' },
      { transform: tr(sa, 0, 0, 0, 1.06, 0.92), offset: 0.52, easing: 'ease-out' }, { transform: tr(sa, 0, -56, 0, 0.98, 1.04), offset: 0.68, easing: 'ease-in' },
      { transform: tr(sa, 0, 0, 0, 1.03, 0.97), offset: 0.82 }, { transform: tr(sa, 0, -14, 0, 1, 1), offset: 0.92 }, { transform: tr(sa, 0, 0, 0, 1, 1) }], { duration: 2000, delay: 300 });
    wave(P(sa, '.p-armL'), 8, 520, 2400);
    wave(P(sa, '.p-armR'), 8, 520, 2400);
    nod(P(sa, '.p-head'), 8, 900, 2600, 3);
    hop(sa, 40, 520, 5200, 2);
    wave(P(mm, '.p-armR'), 5, 700, 900);
    hop(dog, 22, 520, 3000, 2);
    hop(mm, 24, 560, 4600, 2);
  };

  // 10 きじが ひらひら おりてきて、みんなで あるいていく
  STORY[10] = function () {
    var ki = E('kiji'), mm = E('momotaro'), dog = E('inu'), sa = E('saru'), boat = E('boat');
    an(IN(ki), [{ transform: tr(ki, 760, -560, 0), opacity: 0 }, { transform: tr(ki, 340, -170, 0), opacity: 1, offset: 0.4 }, { transform: tr(ki, 70, -30, 0), offset: 0.8 }, { transform: tr(ki, 0, 0, 0) }], { duration: 3600, easing: EASE_OUT });
    [dog, mm, sa].forEach(function (e, i) {
      an(IN(e), [{ transform: tr(e, 0, 0, 0) }, { transform: tr(e, 220, 0, 0) }], { duration: 11000, easing: 'linear', delay: 1500, composite: 'add' });
      later(function () { march(e, 500 + i * 30); }, 1500);
    });
    wave(P(sa, '.p-armR'), 14, 440, 300);
    wave(P(mm, '.p-armL'), 6, 500, 1500);
    an(IN(boat), [{ transform: 'translate(0px,0px)' }, { transform: tr(boat, -50, 0, 0) }], { duration: 12000, easing: 'linear', composite: 'add' });
  };

  // 11 おにがしまに ふねで ついた。おには ぷんぷん
  STORY[11] = function () {
    var boat = E('boat'), dog = E('inu'), sa = E('saru'), mm = E('momotaro'), ki = E('kiji');
    var ob = E('oniBlue'), or = E('oniRed');
    var ship = [boat, dog, sa, mm];
    ship.forEach(function (e) {
      an(IN(e), [{ transform: tr(e, -680, 0, 0) }, { transform: tr(e, 0, 0, 0) }], { duration: 5200, easing: 'cubic-bezier(.12,.65,.3,1)' });
    });
    bobSea(ship, 1200);
    circle(ki, 110, 46, 4200);
    an(IN(ki), [{ transform: tr(ki, -300, 0, 0) }, { transform: tr(ki, 0, 0, 0) }], { duration: 5200, easing: EASE_OUT });
    // おにが ひょっこり
    an(IN(or), [{ transform: tr(or, 0, 70, 0, 1), opacity: 0 }, { transform: tr(or, 0, -10, 0, 1.04, 0.97), opacity: 1, offset: 0.6 }, { transform: tr(or, 0, 0, 0, 1) }], { duration: 800, delay: 2200, easing: EASE_OUT });
    an(IN(ob), [{ transform: tr(ob, 0, 70, 0, 1), opacity: 0 }, { transform: tr(ob, 0, -10, 0, 1.04, 0.97), opacity: 1, offset: 0.6 }, { transform: tr(ob, 0, 0, 0, 1) }], { duration: 800, delay: 2700, easing: EASE_OUT });
    [or, ob].forEach(function (o, i) {
      var h = P(o, '.p-head');
      an(h, [{ transform: 'rotate(0deg)' }, { transform: rot(h, -4), offset: 0.08 }, { transform: rot(h, 4), offset: 0.16 }, { transform: rot(h, -4), offset: 0.24 }, { transform: rot(h, 4), offset: 0.32 }, { transform: 'rotate(0deg)', offset: 0.4 }, { transform: 'rotate(0deg)' }],
        { duration: 2400, iterations: Infinity, composite: 'add', delay: 3000 + i * 400 });
      var a = P(o, '.p-armL'), b = P(o, '.p-armR');
      wave(a, 7, 300, 3000 + i * 400);
      wave(b, 7, 300, 3150 + i * 400);
    });
    // ももたろうは むねを はる
    an(IN(mm), [{ transform: 'scale(1,1)' }, { transform: 'scale(1.07,1.05)' }, { transform: 'scale(1,1)' }], { duration: 900, delay: 5400, composite: 'add', fill: 'none', iterations: 2 });
  };

  // 12 ごめんなさい → なかなおり！
  STORY[12] = function () {
    var rb = E('rainbow'), ob = E('oniBlue'), or = E('oniRed'), mm = E('momotaro'), sa = E('saru'), dog = E('inu'), ki = E('kiji');
    if (rb) {
      rb.style.transformOrigin = '800px 760px';
      an(rb, [{ transform: 'scale(0.82)', opacity: 0 }, { transform: 'scale(1)', opacity: 0.7 }], { duration: 2400, delay: 2200, easing: EASE_OUT });
    }
    // あおおに：ぺこり ぺこり
    var hb = P(ob, '.p-head');
    an(IN(ob), [{ transform: tr(ob, 0, 0, 0) }, { transform: tr(ob, 0, 0, -7) }, { transform: tr(ob, 0, 0, -7) }, { transform: tr(ob, 0, 0, 0) }], { duration: 3000, iterations: Infinity, composite: 'add', delay: 300 });
    an(hb, [{ transform: 'rotate(0deg)' }, { transform: rot(hb, -8) }, { transform: rot(hb, -8) }, { transform: 'rotate(0deg)' }], { duration: 3000, iterations: Infinity, composite: 'add', delay: 300 });
    // あかおに と ももたろう：あくしゅ（うでを ぶんぶん）
    wave(P(or, '.p-armR'), 7, 280, 800);
    wave(P(mm, '.p-armR'), 7, 280, 800);
    nod(P(or, '.p-head'), 6, 1200, 700, 3);
    // みんな おおよろこび
    [[dog, 0], [sa, 160], [mm, 320], [or, 480], [ob, 640]].forEach(function (p) { hop(p[0], 48, 700, 3600 + p[1], 3); });
    wave(P(sa, '.p-armL'), 16, 360, 1200);
    wave(P(sa, '.p-armR'), 16, 360, 1200);
    circle(ki, 130, 44, 5200);
  };

  // 13 むらに かえって めでたし めでたし
  STORY[13] = function () {
    var mm = E('momotaro'), ct = E('cart'), sa = E('saru'), dog = E('inu'), oj = E('ojiisan'), ob = E('obaasan'), ki = E('kiji'), sun = E('sun');
    var D = 6800, EZ = 'cubic-bezier(.15,.6,.3,1)';
    [mm, ct, sa, dog].forEach(function (e) {
      an(IN(e), [{ transform: tr(e, -760, 0, 0) }, { transform: tr(e, 0, 0, 0) }], { duration: D, easing: EZ });
    });
    all('.p-wheel').forEach(function (w) { an(w, [{ transform: 'rotate(0deg)' }, { transform: 'rotate(1000deg)' }], { duration: D, easing: EZ }); });
    // ひろわれて あるく ゆれ（おわりに むかって おさまる）
    [mm, dog].forEach(function (e) {
      an(IN(e), [{ transform: 'translate(0px,0px)' }, { transform: 'translate(0px,-12px)' }], { duration: 480, iterations: 14, direction: 'alternate', composite: 'add', fill: 'none' });
    });
    an(IN(ct), [{ transform: 'translate(0px,0px)' }, { transform: 'translate(0px,-5px)' }], { duration: 400, iterations: 17, direction: 'alternate', composite: 'add', fill: 'none' });
    an(IN(sa), [{ transform: 'translate(0px,0px)' }, { transform: 'translate(0px,-8px)' }], { duration: 400, iterations: 17, direction: 'alternate', composite: 'add', fill: 'none' });
    wave(P(mm, '.p-armR'), 14, 440, 700);
    wave(P(sa, '.p-armL'), 16, 380, 700);
    wave(P(sa, '.p-armR'), 16, 380, 700);
    // おじいさん おばあさん：うれしなみだで おでむかえ
    wave(P(oj, '.p-armR'), 10, 460, 2500);
    wave(P(ob, '.p-armR'), 10, 460, 2700);
    wave(P(oj, '.p-armL'), 10, 460, 2500);
    wave(P(ob, '.p-armL'), 10, 460, 2700);
    hop(oj, 30, 640, 6000, 2);
    hop(ob, 30, 640, 6200, 2);
    // さいごに みんなで ぴょん
    [mm, dog, sa].forEach(function (e, i) { hop(e, 50, 700, 8800 + i * 150, 3); });
    hop(oj, 40, 700, 8900, 2);
    hop(ob, 40, 700, 9100, 2);
    // ゆうひが ゆっくり しずむ
    an(IN(sun), [{ transform: 'translate(0px,0px)' }, { transform: tr(sun, 0, 70, 0) }], { duration: 16000, easing: 'ease-in-out', composite: 'add' });
    // きじ
    circle(ki, 160, 36, 7000);
  };

  // ---------------------------------------------------------------- ほかの 本の おはなし（book.js の EHON_STORY）
  /* 1つの めいれい = [しゅるい, だれ, せってい]。
   *   だれ: 'taro'（e-taro） / 'saru#1'（2ばんめ） / '.x-glow'（class） / 'taro,kame'（いっしょに）
   *   せってい: at=はじまる とき(ms) ms=ながさ n=くりかえし（0 は ずっと） part=からだの ぶぶん
   *            x,y=がめんの px  r=かたむき(ど)  s,sy=おおきさ  o=こさ  ease=きゅうかん */
  var OPS = {
    // はじめは ずれた ところに いて、もとの ばしょへ くる
    from: function (e, q) { an(IN(e), [{ transform: tr(e, q.x, q.y, q.r, q.s, q.sy), opacity: q.o === undefined ? 1 : q.o }, { transform: tr(e, 0, 0, 0, 1), opacity: 1 }], { duration: q.ms || 1600, delay: q.at || 0, easing: q.ease || EASE_OUT }); },
    // いまの ばしょから うごいていく
    to: function (e, q) { an(IN(e), [{ transform: tr(e, 0, 0, 0, 1) }, { transform: tr(e, q.x, q.y, q.r, q.s, q.sy) }], { duration: q.ms || 1600, delay: q.at || 0, easing: q.ease || 'ease-in-out', composite: 'add' }); },
    // とおる みち pts: [とき(0-1), x, y, かたむき, おおきさ, こさ]
    path: function (e, q) {
      an(IN(e), q.pts.map(function (p) { var k = { offset: p[0], transform: tr(e, p[1], p[2], p[3], p[4]) }; if (p[5] !== undefined) k.opacity = p[5]; if (q.each) k.easing = q.each; return k; }),
        { duration: q.ms || 3000, delay: q.at || 0, easing: q.ease || 'linear', iterations: q.n === 0 ? Infinity : q.n || 1, composite: q.add ? 'add' : 'replace' });
    },
    fade: function (e, q) { an(q.self ? e : IN(e) || e, [{ opacity: q.a === undefined ? 0 : q.a }, { opacity: q.b === undefined ? 1 : q.b }], { duration: q.ms || 900, delay: q.at || 0 }); },
    // ぽんっと でてくる
    pop: function (e, q) { an(IN(e) || e, [{ transform: 'scale(0.05)', opacity: 0 }, { transform: 'scale(1.14)', opacity: 1, offset: 0.65 }, { transform: 'scale(1)', opacity: 1 }], { duration: q.ms || 700, delay: q.at || 0, easing: 'ease-out' }); },
    hop: function (e, q) { hop(e, q.h || 36, q.ms || 640, q.at || 0, q.n === 0 ? Infinity : q.n || 1); },
    walk: function (e, q) { later(function () { if (root) march(e, q.ms || 480); }, q.at || 0); },
    // からだの ぶぶんを ふる
    wave: function (e, q) { var a = P(e, q.part || '.p-armR'); wave(a, q.deg || 14, q.ms || 440, q.at || 0, q.n || 0); },
    turn: function (e, q) { var a = P(e, q.part || '.p-armR'); an(a, [{ transform: 'rotate(0deg)' }, { transform: rot(a, q.deg || 40) }], { duration: q.ms || 900, delay: q.at || 0, easing: EASE_OUT, composite: 'add' }); },
    nod: function (e, q) { nod(P(e, '.p-head'), q.deg || 7, q.ms || 1000, q.at || 0, q.n === 0 ? Infinity : q.n || 2); },
    // おじぎ
    bow: function (e, q) { var d = q.deg || 8, h = P(e, '.p-head'), o = { duration: q.ms || 2200, delay: q.at || 0, iterations: q.n === 0 ? Infinity : q.n || 1, composite: 'add', fill: 'none' }; an(IN(e), [{ transform: tr(e, 0, 0, 0) }, { transform: tr(e, 0, 0, d), offset: 0.3 }, { transform: tr(e, 0, 0, d), offset: 0.65 }, { transform: tr(e, 0, 0, 0) }], o); if (h) an(h, [{ transform: 'rotate(0deg)' }, { transform: rot(h, d), offset: 0.3 }, { transform: rot(h, d), offset: 0.65 }, { transform: 'rotate(0deg)' }], o); },
    // ぶるぶる
    shake: function (e, q) { var d = q.deg || 3; an(IN(e) || e, [{ transform: 'rotate(' + -d + 'deg)' }, { transform: 'rotate(' + d + 'deg)' }], { duration: q.ms || 110, delay: q.at || 0, iterations: q.n === 0 ? Infinity : q.n || 10, direction: 'alternate', composite: 'add', fill: 'none' }); },
    // ゆらゆら（ずっと）
    rock: function (e, q) { an(IN(e) || e, [{ transform: tr(e, -(q.x || 0), -(q.y || 0), -(q.r || 0)) }, { transform: tr(e, q.x || 0, q.y || 0, q.r || 0) }], { duration: q.ms || 1500, delay: q.at || 0, iterations: q.n || Infinity, direction: 'alternate', composite: 'add', fill: q.n ? 'none' : 'both' }); },
    circle: function (e, q) { circle(e, q.x || 100, q.y || 40, q.ms || 5000, q.at || 0); }
  };
  function who(names) {
    var out = [];
    String(names).split(',').forEach(function (s) {
      s = s.trim();
      if (s.charAt(0) === '.') { out = out.concat(all(s)); return; }
      var k = s.split('#'), e = E(k[0], +k[1] || 0);
      if (e) out.push(e); else if (window.console) console.warn('anim: みつからない', s);
    });
    return out;
  }
  function tell(list2) {
    (list2 || []).forEach(function (c) {
      var q = c[2] || {};
      who(c[1]).forEach(function (e, i) { OPS[c[0]](e, q.gap ? Object.assign({}, q, { at: (q.at || 0) + i * q.gap }) : q); });
    });
  }

  // ---------------------------------------------------------------- こうかい
  function play(pageNo, svgRoot) {
    stop();
    root = svgRoot;
    if (!root) return;
    try { if (window.EHON_STORY) tell(window.EHON_STORY[pageNo - 1]); else if (STORY[pageNo]) STORY[pageNo](); } catch (e) { if (window.console) console.warn('anim story', pageNo, e); }
    try { ambient(); } catch (e2) { if (window.console) console.warn('anim ambient', e2); }
  }
  function kenburns(img) {
    stop();
    if (!img || !img.animate) return;
    an(img, [{ transform: 'scale(1) translate(0,0)' }, { transform: 'scale(1.08) translate(-1.5%,-1%)' }], { duration: 16000, easing: 'linear' });
  }

  window.Anim = {
    play: play, stop: stop, kenburns: kenburns,
    get low() { return LOW; }, set low(v) { LOW = !!v; },
    _story: STORY
  };
})();
