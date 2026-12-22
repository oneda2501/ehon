/* ももたろう えほん — 手描き風 SVG イラストキット
 * 依存なし・モジュールなし。window.SVGKit を公開します。
 * 仕様は docs/svg-design.md を参照。
 *
 * きまり
 *  - キャンバス: viewBox 0 0 1600 1200
 *  - ビルダー関数は (x, y, scale, opts) を受け取り SVG 断片の文字列を返す
 *  - キャラクター・立ち物の基準点(x,y)は「足もと（接地点）の中央」。
 *    雲・太陽・花びら・きらきらなど浮いている物は「中心」。
 *  - scale=1 のとき各キャラは正しい相対サイズ（同じ scale で並べれば背の比が合う）
 *  - opts.flip=true で左右反転（既定は正面 or 右向き）
 *  - opts.tap=true で内側の <g class="tap"> に包む（app.js がタップで .pop アニメ）
 *    ※ transform を持つ要素に .tap を付けると CSS アニメで位置が飛ぶので、必ず内側に付ける
 */
(function () {
  'use strict';

  // ---------------------------------------------------------------- palette
  var C = {
    ol: '#7a4a2e',      // 主線（あたたかい茶）
    olSoft: '#b0805f',  // 背景用のやわらかい線
    ink: '#3b2618',     // ひとみ・まゆ
    mouth: '#c9524e', tongue: '#ff9c9c',
    cheek: '#ff8f9a',
    white: '#fffdf7', cream: '#fff6e0',
    skin: '#ffe2c8', skinShade: '#f5c4a2',
    peach: '#ffb3c1', peachDeep: '#f4849b', peachLight: '#ffe1e4', peachFlesh: '#fff0c8',
    leaf: '#7cc576', leafDeep: '#4f9a52',
    sky: '#a9d8f5', skyLow: '#e6f6fb',
    sun: '#ffd66b', sunDeep: '#ffb84a',
    green1: '#c9e7b0', green2: '#a6d68f', green3: '#86c47a', green4: '#64a95e',
    water: '#8fd0f0', waterDeep: '#5fb2e0', foam: '#ffffff',
    wood: '#b77b4b', woodDeep: '#8c5a35', straw: '#e9c67f', strawDeep: '#c99a4e',
    red: '#e8524f', yellow: '#ffd24d', blue: '#5aa9e6',
    hairBlack: '#3a2a22', hairWhite: '#f6f3ec', hairWhiteShade: '#ddd6c8',
    oji: '#93a98c', ojiDeep: '#6f8669', obi: '#8b6a4a',
    oba: '#f4a9b6', obaDeep: '#e0899a', apron: '#fffdf7',
    inu: '#fbeccd', inuDeep: '#e9cf9f', inuEar: '#c9935a',
    saru: '#c98a55', saruDeep: '#a86c3e', saruFace: '#fde3c3',
    kiji: '#6cc08a', kijiDeep: '#3f9a5c', kijiHead: '#2f7d5b', kijiGold: '#e8b84a',
    oniRed: '#f07a6a', oniRedDeep: '#d65d52', oniBlue: '#6fa8e8', oniBlueDeep: '#4f86cc',
    horn: '#fff3d1', tiger: '#ffcf4a', oniHair: '#5a3a2a',
    rock: '#c8bfb4', rockDeep: '#a69a8e', island: '#b9a9c4', islandDeep: '#9585a3'
  };

  var LITE = false; // true にするとフィルター（紙・にじみ）を使わない

  // ---------------------------------------------------------------- helpers
  function n(v) { return Math.round(v * 10) / 10; }
  function attrs(o) {
    var s = '';
    for (var k in o) if (o[k] !== undefined && o[k] !== null) s += ' ' + k + '="' + o[k] + '"';
    return s;
  }
  function P(d, fill, extra) { return '<path d="' + d + '" fill="' + (fill || 'none') + '"' + (extra || '') + '/>'; }
  function E(cx, cy, rx, ry, fill, extra) { return '<ellipse cx="' + n(cx) + '" cy="' + n(cy) + '" rx="' + n(rx) + '" ry="' + n(ry) + '" fill="' + fill + '"' + (extra || '') + '/>'; }
  function O(cx, cy, r, fill, extra) { return '<circle cx="' + n(cx) + '" cy="' + n(cy) + '" r="' + n(r) + '" fill="' + fill + '"' + (extra || '') + '/>'; }
  var NS = ' stroke="none"';
  function SW(w, c) { return ' stroke="' + (c || C.ol) + '" stroke-width="' + w + '"'; }
  function G(i) { return 'url(#k-' + i + ')'; }

  // 位置・拡大・反転・タップをまとめる
  function place(x, y, s, o, inner, extra) {
    o = o || {};
    var t = 'translate(' + n(x) + ' ' + n(y) + ') scale(' + (o.flip ? -s : s) + ' ' + s + ')';
    if (o.rotate) t += ' rotate(' + o.rotate + ')';
    var body = '<g class="in">' + (o.tap ? '<g class="tap">' + inner + '</g>' : inner) + '</g>';
    return '<g' + (o.cls ? ' class="' + o.cls + '"' : '') + ' transform="' + t + '"' + (extra || '') + '>' + body + '</g>';
  }
  var LINE = ' stroke="' + C.ol + '" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"';
  function chr(x, y, s, o, inner) { return place(x, y, s, o, inner, LINE); }

  // 再現性のある乱数
  function rng(seed) {
    var a = seed >>> 0 || 1;
    return function () {
      a |= 0; a = a + 0x6D2B79F5 | 0;
      var t = Math.imul(a ^ a >>> 15, 1 | a);
      t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
      return ((t ^ t >>> 14) >>> 0) / 4294967296;
    };
  }
  // Catmull-Rom → cubic Bezier（なめらかな稜線用）
  function smooth(pts) {
    var d = 'M' + n(pts[0][0]) + ' ' + n(pts[0][1]);
    for (var i = 0; i < pts.length - 1; i++) {
      var p0 = pts[i - 1] || pts[i], p1 = pts[i], p2 = pts[i + 1], p3 = pts[i + 2] || p2;
      d += 'C' + n(p1[0] + (p2[0] - p0[0]) / 6) + ' ' + n(p1[1] + (p2[1] - p0[1]) / 6) + ' ' +
        n(p2[0] - (p3[0] - p1[0]) / 6) + ' ' + n(p2[1] - (p3[1] - p1[1]) / 6) + ' ' + n(p2[0]) + ' ' + n(p2[1]);
    }
    return d;
  }

  // ---------------------------------------------------------------- defs
  function stops(a) {
    return a.map(function (s) {
      return '<stop offset="' + s[0] + '" stop-color="' + s[1] + '"' + (s[2] !== undefined ? ' stop-opacity="' + s[2] + '"' : '') + '/>';
    }).join('');
  }
  function rg(id, st, cx, cy, r, fx, fy) {
    return '<radialGradient id="k-' + id + '"' + attrs({ cx: cx, cy: cy, r: r, fx: fx, fy: fy }) + '>' + stops(st) + '</radialGradient>';
  }
  function lg(id, st, x1, y1, x2, y2) {
    return '<linearGradient id="k-' + id + '"' + attrs({ x1: x1 || 0, y1: y1 || 0, x2: x2 || 0, y2: y2 === undefined ? 1 : y2 }) + '>' + stops(st) + '</linearGradient>';
  }
  // 立体感: 左上から光。ふち側を少し濃く
  function ball(id, hi, mid, lo) { return rg(id, [[0, hi], [0.55, mid], [1, lo]], 0.42, 0.38, 0.7, 0.36, 0.3); }

  function defs() {
    var d = '';
    d += ball('skin', '#fff2e4', C.skin, C.skinShade);
    d += lg('skinV', [[0, C.skin], [1, C.skinShade]]);
    d += rg('cheek', [[0, C.cheek, 0.75], [1, C.cheek, 0]], 0.5, 0.5, 0.5);
    d += rg('shadow', [[0, '#6b4a2a', 0.28], [1, '#6b4a2a', 0]], 0.5, 0.5, 0.5);
    d += lg('hairB', [[0, '#5a463a'], [0.5, C.hairBlack], [1, '#2a1e18']]);
    d += lg('hairW', [[0, '#ffffff'], [1, C.hairWhiteShade]]);
    d += lg('white', [[0, '#ffffff'], [1, '#efe4d3']]);
    d += lg('red', [[0, '#f47a6e'], [1, '#d64543']]);
    d += lg('blueBand', [[0, '#bfe0f3'], [1, '#8cc3e4']]);
    d += lg('oji', [[0, '#a7bb9f'], [1, C.ojiDeep]]);
    d += lg('obi', [[0, '#a0805e'], [1, '#76573a']]);
    d += lg('oba', [[0, '#f9c0ca'], [1, C.obaDeep]]);
    d += lg('apron', [[0, '#ffffff'], [1, '#efe7dc']]);
    d += ball('inu', '#fffaf0', C.inu, C.inuDeep);
    d += lg('inuEar', [[0, '#d9a56b'], [1, '#b07a45']]);
    d += ball('saru', '#dfa575', C.saru, C.saruDeep);
    d += ball('saruFace', '#fff4e6', C.saruFace, '#f1c9a0');
    d += ball('kiji', '#a8e2b5', C.kiji, C.kijiDeep);
    d += ball('kijiHead', '#58ad83', C.kijiHead, '#226248');
    d += lg('gold', [[0, '#f8d77e'], [1, '#d49c3a']]);
    d += ball('oniR', '#ffab9c', C.oniRed, C.oniRedDeep);
    d += ball('oniB', '#a9cdf7', C.oniBlue, C.oniBlueDeep);
    d += lg('horn', [[0, '#fffbea'], [1, '#f1dca8']]);
    d += lg('tiger', [[0, '#ffe07a'], [1, '#f6b93b']]);
    d += rg('peach', [[0, '#fff3cf'], [0.35, '#ffd3cf'], [0.75, C.peach], [1, C.peachDeep]], 0.42, 0.72, 0.85, 0.4, 0.8);
    d += rg('peachBlush', [[0, '#ff7f98', 0.7], [1, '#ff7f98', 0]], 0.5, 0.5, 0.5);
    d += rg('peachIn', [[0, '#fff8de'], [0.7, C.peachFlesh], [1, '#ffd9a8']], 0.5, 0.5, 0.6);
    d += lg('leaf', [[0, '#9ad889'], [1, C.leafDeep]], 0, 0, 1, 1);
    d += ball('dango', '#fffbe8', '#fbe3a0', '#eebf62');
    d += rg('glow', [[0, '#fff7c2', 0.95], [0.45, '#ffe9a0', 0.45], [1, '#ffe9a0', 0]], 0.5, 0.5, 0.5);
    d += rg('sun', [[0, '#fff5c4'], [0.6, C.sun], [1, C.sunDeep]], 0.45, 0.4, 0.65);
    d += lg('sky', [[0, '#8fcdf2'], [0.65, '#c9ebfa'], [1, C.skyLow]]);
    d += lg('skyEve', [[0, '#f6a77d'], [0.5, '#ffcf9a'], [1, '#fff0c9']]);
    d += lg('cloud', [[0, '#ffffff'], [1, '#e3f0f8']]);
    d += lg('hill1', [[0, '#d5ecc1'], [1, '#b7dca1']]);
    d += lg('hill2', [[0, '#b5e09b'], [1, '#8fca7d']]);
    d += lg('hill3', [[0, '#9fd68a'], [1, '#74b866']]);
    d += lg('mtn', [[0, '#b0d2e8'], [1, '#d6ecf1']]);
    d += lg('mtn2', [[0, '#9cc79a'], [1, '#bcdcb0']]);
    d += lg('river', [[0, '#bfe8f8'], [0.4, C.water], [1, C.waterDeep]]);
    d += lg('sea', [[0, '#9ad6f2'], [1, '#4f9fd6']]);
    d += lg('thatch', [[0, '#f1d48e'], [1, C.strawDeep]]);
    d += lg('wood', [[0, '#c99063'], [1, C.woodDeep]]);
    d += lg('wall', [[0, '#fff6e2'], [1, '#f0dfc0']]);
    d += lg('rock', [[0, '#ddd6cc'], [1, C.rockDeep]]);
    d += lg('island', [[0, '#cbbdd4'], [1, C.islandDeep]]);
    d += ball('trunkBall', '#c99063', C.wood, C.woodDeep);
    d += ball('canopy', '#b6e39a', '#8fcf78', '#5fa55a');
    d += ball('sakura', '#ffeef2', '#ffc9d5', '#f59bb2');
    d += lg('tatami', [[0, '#e8dc9c'], [1, '#cdbd75']]);
    d += lg('room', [[0, '#f8e4bf'], [1, '#e9c995']]);
    if (!LITE) {
      // 紙の質感（全面に1回だけ。低オクターブで軽量）
      d += '<filter id="k-paper" x="0" y="0" width="1" height="1" filterUnits="objectBoundingBox" color-interpolation-filters="sRGB">' +
        '<feTurbulence type="fractalNoise" baseFrequency="0.07 0.055" numOctaves="2" seed="7" result="t"/>' +
        '<feColorMatrix in="t" type="matrix" values="0 0 0 0 0.55  0 0 0 0 0.4  0 0 0 0 0.25  0.32 0 0 0 -0.1"/>' +
        '</filter>';
      // 水彩のにじみ（遠景の大きな面だけに使う）
      d += '<filter id="k-wc" x="-5%" y="-5%" width="110%" height="110%">' +
        '<feTurbulence type="fractalNoise" baseFrequency="0.018" numOctaves="2" seed="3" result="n"/>' +
        '<feDisplacementMap in="SourceGraphic" in2="n" scale="14" xChannelSelector="R" yChannelSelector="G"/>' +
        '</filter>';
    }
    return '<defs>' + d + '</defs>';
  }

  // ページ全体の <svg> ラッパー
  function svg(inner, o) {
    o = o || {};
    return '<svg viewBox="0 0 1600 1200" xmlns="http://www.w3.org/2000/svg" role="img"' +
      (o.label ? ' aria-label="' + o.label + '"' : '') + '>' + defs() + inner +
      (o.paper === false ? '' : paper()) + '</svg>';
  }
  function paper() {
    if (LITE) return '';
    return '<rect width="1600" height="1200" filter="url(#k-paper)" opacity="0.5" pointer-events="none"/>' +
      // 周囲をほんのり暗く（絵本の紙っぽさ）
      '<rect x="6" y="6" width="1588" height="1188" rx="18" fill="none" stroke="#e9d6b4" stroke-width="12" opacity="0.5" pointer-events="none"/>';
  }
  function wc() { return LITE ? '' : ' filter="url(#k-wc)"'; }

  // ---------------------------------------------------------------- faces
  function eye(x, y, rx, ry) {
    return E(x, y, rx, ry, C.ink, NS) +
      O(x - rx * 0.3, y - ry * 0.36, rx * 0.44, '#fff', NS) +
      O(x + rx * 0.34, y + ry * 0.38, rx * 0.2, '#fff', NS);
  }
  function arcEye(x, y, rx, w) { // にっこり ^ ^
    return P('M' + n(x - rx) + ' ' + n(y + rx * 0.3) + 'Q' + n(x) + ' ' + n(y - rx * 1.1) + ' ' + n(x + rx) + ' ' + n(y + rx * 0.3), 'none', SW(w, C.ink));
  }
  function lidEye(x, y, rx, ry) { // むすっ（上まぶたが平ら）
    return P('M' + n(x - rx) + ' ' + n(y - ry * 0.15) + 'L' + n(x + rx) + ' ' + n(y - ry * 0.15) + 'A' + n(rx) + ' ' + n(ry * 0.85) + ' 0 0 1 ' + n(x - rx) + ' ' + n(y - ry * 0.15) + 'Z', C.ink, NS) +
      O(x - rx * 0.25, y + ry * 0.12, rx * 0.32, '#fff', NS);
  }
  /* f: { ex:目のx間隔(片側), ey, erx, ery, my:口のy, mw:口の半幅, cx, cy, crx, cry:ほお,
   *      by:まゆのy, bw:まゆ半幅, lw:線幅, expr, look:ひとみの横ずれ, browColor } */
  function face(f) {
    var e = f.expr || 'smile', lw = f.lw || 4.5, lk = f.look || 0, s = '';
    var ex = f.ex, ey = f.ey, erx = f.erx, ery = f.ery;
    // ほお
    s += E(-f.cx, f.cy, f.crx, f.cry, G('cheek'), NS) + E(f.cx, f.cy, f.crx, f.cry, G('cheek'), NS);
    if (e === 'grumpy') { // ほっぺをぷくっと
      s += E(-f.cx, f.cy, f.crx * 1.25, f.cry * 1.3, G('cheek'), NS) + E(f.cx, f.cy, f.crx * 1.25, f.cry * 1.3, G('cheek'), NS);
    }
    // 目（まばたき用に まとめる）
    var sPre = s; s = '';
    if (e === 'happy' || e === 'gentle' || e === 'joytears') {
      s += arcEye(-ex, ey, erx * 1.1, lw + 1) + arcEye(ex, ey, erx * 1.1, lw + 1);
    } else if (e === 'grumpy') {
      s += lidEye(-ex + lk, ey, erx, ery) + lidEye(ex + lk, ey, erx, ery);
    } else {
      var k = e === 'surprised' ? 1.15 : 1;
      var dy = e === 'sorry' ? ery * 0.15 : 0;
      s += eye(-ex + lk, ey + dy, erx * k, ery * k) + eye(ex + lk, ey + dy, erx * k, ery * k);
    }
    s = sPre + '<g class="p-eyes" style="transform-origin:0px ' + n(ey) + 'px">' + s + '</g>';
    // まゆ
    var bc = f.browColor || C.ink, by = f.by, bw = f.bw || erx * 1.1;
    if (by !== undefined) {
      var bwid = f.bwid || lw;
      var brow = function (sx) {
        var x0 = sx * (ex - bw), x1 = sx * (ex + bw);
        if (e === 'surprised') return P('M' + n(x0) + ' ' + n(by - 6) + 'Q' + n(sx * ex) + ' ' + n(by - 16) + ' ' + n(x1) + ' ' + n(by - 6), 'none', SW(bwid, bc));
        if (e === 'sorry') return P('M' + n(x0) + ' ' + n(by - 8) + 'Q' + n(sx * ex) + ' ' + n(by - 2) + ' ' + n(x1) + ' ' + n(by + 4), 'none', SW(bwid, bc));
        if (e === 'grumpy') return P('M' + n(x0) + ' ' + n(by + 4) + 'Q' + n(sx * ex) + ' ' + n(by - 4) + ' ' + n(x1) + ' ' + n(by - 6), 'none', SW(bwid, bc));
        if (e === 'brave') return P('M' + n(x0) + ' ' + n(by + 2) + 'Q' + n(sx * ex) + ' ' + n(by - 6) + ' ' + n(x1) + ' ' + n(by - 4), 'none', SW(bwid, bc));
        return P('M' + n(x0) + ' ' + n(by) + 'Q' + n(sx * ex) + ' ' + n(by - 8) + ' ' + n(x1) + ' ' + n(by), 'none', SW(bwid, bc));
      };
      s += brow(-1) + brow(1);
    }
    // 口
    var my = f.my, mw = f.mw;
    if (!f.noMouth) {
      if (e === 'smile' || e === 'gentle') {
        s += P('M' + n(-mw) + ' ' + n(my) + 'Q0 ' + n(my + mw * 0.95) + ' ' + n(mw) + ' ' + n(my), 'none', SW(lw, C.ol));
      } else if (e === 'happy' || e === 'open' || e === 'brave' || e === 'joytears') {
        var w = e === 'brave' ? mw * 1.1 : mw;
        s += P('M' + n(-w) + ' ' + n(my - 2) + 'Q0 ' + n(my - 2 + w * 1.7) + ' ' + n(w) + ' ' + n(my - 2) + 'Q0 ' + n(my + w * 0.2) + ' ' + n(-w) + ' ' + n(my - 2) + 'Z', C.mouth, SW(lw - 0.5, C.ol)) +
          E(0, my + w * 0.62, w * 0.42, w * 0.2, C.tongue, NS);
      } else if (e === 'surprised') {
        s += E(0, my + mw * 0.3, mw * 0.42, mw * 0.55, C.mouth, SW(lw - 0.5, C.ol));
      } else if (e === 'grumpy') {
        s += P('M' + n(-mw * 0.7) + ' ' + n(my + 6) + 'Q' + n(-mw * 0.35) + ' ' + n(my - 2) + ' 0 ' + n(my + 4) + 'Q' + n(mw * 0.35) + ' ' + n(my - 2) + ' ' + n(mw * 0.7) + ' ' + n(my + 6), 'none', SW(lw, C.ol));
      } else if (e === 'sorry') {
        s += P('M' + n(-mw * 0.6) + ' ' + n(my + 4) + 'Q0 ' + n(my - 4) + ' ' + n(mw * 0.6) + ' ' + n(my + 4), 'none', SW(lw, C.ol));
      }
    }
    // なみだ（ごめんなさい／うれしなみだ）
    if (e === 'sorry' || e === 'joytears') {
      var tx = ex + erx * 0.9, ty = ey + ery * 1.1, tr = erx * 0.55;
      s += P('M' + n(tx) + ' ' + n(ty) + 'q' + n(tr) + ' ' + n(tr * 1.4) + ' 0 ' + n(tr * 2) + 'q' + n(-tr) + ' ' + n(-tr * 0.6) + ' 0 ' + n(-tr * 2) + 'Z', '#bfe6ff', SW(2.5, '#7fb8e0'));
    }
    return s;
  }

  // うで（肩を原点に下へ伸びる。angle 0=真下、+で画面左へ振れる）
  function arm(sx, sy, angle, sleeve, hand) {
    return '<g transform="translate(' + n(sx) + ' ' + n(sy) + ') rotate(' + angle + ')"><g class="p-arm ' + (sx < 0 ? 'p-armL' : 'p-armR') + '">' + hand + sleeve + '</g></g>';
  }
  /* きものの うで。L=そでの長さ W=そでの半はば。|angle|>100 で「うでを あげた」形（そでが さがり、うでが見える） */
  function kArm(sx, sy, angle, L, W, fill, cuff, deco, hand) {
    var raised = Math.abs(angle) > 100, l = raised ? L * 0.72 : L, g = '';
    var hy = raised ? L * 1.4 : l + W * 0.5;
    if (raised) g += '<rect x="' + n(-W * 0.42) + '" y="' + n(l * 0.6) + '" width="' + n(W * 0.84) + '" height="' + n(hy - l * 0.6) + '" rx="' + n(W * 0.42) + '" fill="url(#k-skinV)"/>';
    g += '<g transform="translate(0 ' + n(hy) + ')">' + hand + '</g>';
    var d = 'M' + n(-W * 0.72) + ' 0Q0 ' + n(-W * 0.45) + ' ' + n(W * 0.72) + ' 0C' + n(W * 0.98) + ' ' + n(l * 0.35) + ' ' + n(W * 1.16) + ' ' + n(l * 0.7) + ' ' + n(W * 1.1) + ' ' + n(l) +
      'Q0 ' + n(l + W * 0.42) + ' ' + n(-W * 1.1) + ' ' + n(l) + 'C' + n(-W * 1.16) + ' ' + n(l * 0.7) + ' ' + n(-W * 0.98) + ' ' + n(l * 0.35) + ' ' + n(-W * 0.72) + ' 0Z';
    g += P(d, fill);
    if (cuff) g += P('M' + n(-W * 1.12) + ' ' + n(l - W * 0.42) + 'Q0 ' + n(l) + ' ' + n(W * 1.12) + ' ' + n(l - W * 0.42) + 'L' + n(W * 1.1) + ' ' + n(l) + 'Q0 ' + n(l + W * 0.42) + ' ' + n(-W * 1.1) + ' ' + n(l) + 'Z', cuff, SW(4.5));
    g += deco || '';
    return '<g transform="translate(' + n(sx) + ' ' + n(sy) + ') rotate(' + angle + ')"><g class="p-arm ' + (sx < 0 ? 'p-armL' : 'p-armR') + '">' + g + '</g></g>';
  }
  function shadow(rx) { return E(0, 0, rx, rx * 0.16, G('shadow'), NS); }

  // ---------------------------------------------------------------- props carried
  function dangoBall(x, y, r) {
    return O(x, y, r, G('dango'), SW(Math.max(2.5, r * 0.18))) + O(x - r * 0.35, y - r * 0.38, r * 0.22, '#fff', NS + ' opacity="0.8"');
  }
  function kibidango(x, y, s, o) {
    o = o || {};
    var k = o.count || 3, g = '';
    if (o.plate) g += E(0, -6, 70, 18, G('wood'), SW(5)) + E(0, -12, 60, 12, '#e0b88a', SW(3));
    var pos = [[0, -26], [-30, -24], [30, -24], [-15, -56], [15, -56], [0, -86]].slice(0, k);
    if (k === 1) pos = [[0, -26]];
    if (k === 2) pos = [[-15, -26], [15, -26]];
    if (k === 3) pos = [[-28, -26], [28, -26], [0, -60]];
    pos.forEach(function (p) { g += dangoBall(p[0], p[1] - (o.plate ? 8 : 0), 26); });
    return place(x, y, s, o, '<g stroke-linejoin="round">' + g + '</g>');
  }
  function bagShape() { // きびだんご ぶくろ（ももいろの きんちゃく）
    return P('M-30 -4 C-46 -20 -40 -56 -18 -62 L18 -62 C40 -56 46 -20 30 -4 Q0 6 -30 -4Z', '#ffc2cc', SW(5)) +
      O(-14, -34, 4, '#fff', NS) + O(12, -22, 4, '#fff', NS) + O(14, -46, 4, '#fff', NS) + O(-8, -14, 3.5, '#fff', NS) +
      P('M-20 -62 Q0 -54 20 -62', 'none', SW(5)) +
      P('M0 -62 C-14 -80 -26 -72 -12 -62 M0 -62 C14 -80 26 -72 12 -62', 'none', SW(4, C.red));
  }
  function dangoBag(x, y, s, o) { return place(x, y, s, o, bagShape(), ' stroke-linejoin="round" stroke-linecap="round"'); }

  // ---------------------------------------------------------------- MOMOTARO
  /* momotaro(x, y, s, {pose, expr, look, flip, tap, flag, bag, hold})
   *  pose: stand | wave | fist | offer | walk | cheer | open | baby
   *  expr: smile | happy | open | brave | surprised
   *  hold: 'dango' 右手（画面右）に きびだんご
   *  flag: true 背中に のぼり（赤い丸。文字なし）  bag: true こしに きびだんご袋
   *  高さ ≈ 370 (scale 1)
   */
  var MOMO_ARMS = { stand: [14, -14], wave: [14, -140], fist: [14, -146], offer: [14, -82], walk: [30, -24], cheer: [138, -138], open: [70, -70], hold: [14, -40] };
  function momoHead(expr, look, tiesSide) {
    var h = '';
    // はちまきの結び目（うしろ）
    h += '<g transform="translate(' + (78 * tiesSide) + ' -300) scale(' + tiesSide + ' 1)">' +
      P('M0 0 C24 -10 44 -6 62 -26 C60 -2 40 12 4 14Z', G('white'), SW(5)) +
      P('M2 10 C28 16 44 30 52 50 C30 42 14 32 -4 22Z', G('white'), SW(5)) + O(0, 6, 11, '#fff', SW(5)) + '</g>';
    // 耳
    h += O(-88, -250, 17, G('skin')) + O(88, -250, 17, G('skin')) +
      P('M-92 -256 q6 6 0 12 M92 -256 q-6 6 0 12', 'none', SW(3.5, C.olSoft));
    // かお
    h += E(0, -258, 90, 84, G('skin'));
    // かみ（まえがみ ぎざぎざ）
    h += P('M-93 -258 C-102 -330 -52 -354 0 -354 C52 -354 102 -330 93 -258 C90 -272 82 -282 72 -286 C70 -276 64 -270 56 -268 C56 -280 50 -288 40 -292 C38 -280 30 -274 20 -274 C20 -284 12 -292 2 -294 C0 -282 -8 -276 -18 -276 C-20 -286 -28 -292 -38 -292 C-40 -280 -48 -272 -58 -270 C-60 -280 -66 -286 -74 -288 C-80 -278 -86 -268 -93 -258Z', G('hairB'));
    // ちょんまげ風の つむじ
    h += E(0, -364, 28, 22, G('hairB')) + P('M-14 -348 Q0 -342 14 -348', 'none', SW(6, '#fff'));
    // かみのつや
    h += P('M-50 -338 Q-20 -350 10 -346', 'none', SW(5, '#8a7466') + ' opacity="0.7"');
    // はちまき
    h += P('M-92 -296 C-50 -330 50 -330 92 -296 L90 -276 C50 -310 -50 -310 -90 -276Z', G('white'), SW(5));
    h += O(0, -306, 13, G('red'), SW(4));
    // かおのパーツ
    h += '<g transform="translate(0 -250)">' + face({ ex: 34, ey: 2, erx: 12, ery: 15, my: 30, mw: 15, cx: 56, cy: 30, crx: 19, cry: 12, by: -18, bw: 11, lw: 4.5, expr: expr, look: look }) +
      P('M-3 14 q3 3 6 0', 'none', SW(3.5, C.olSoft)) + '</g>';
    return h;
  }
  function momotaro(x, y, s, o) {
    o = o || {};
    var pose = o.pose || 'stand', expr = o.expr || 'smile', g = '';
    if (pose === 'baby') return babyMomotaro(x, y, s, o);
    var A = MOMO_ARMS[pose] || MOMO_ARMS.stand;
    g += shadow(86);
    if (o.flag) {
      g += P('M-60 -40 L-60 -470', 'none', SW(14)) + P('M-60 -40 L-60 -470', 'none', SW(7, '#c99063'));
      g += '<g class="p-flag" style="transform-origin:-56px -380px">' + P('M-56 -456 L-150 -456 Q-146 -380 -152 -300 L-56 -300Z', G('white'), SW(5)) +
        O(-104, -380, 26, G('red'), SW(4)) + P('M-56 -462 L-156 -462', 'none', SW(8, C.red)) + '</g>';
    }
    // あし
    var lift = pose === 'walk' ? -12 : 0;
    g += '<g class="p-legA" style="transform-origin:-28px -72px"><rect x="-40" y="-72" width="25" height="64" rx="12" fill="url(#k-skinV)"/>' +
      E(-28, -8, 24, 9, C.straw, SW(5)) + P('M-34 -16 L-28 -8 L-22 -16', 'none', SW(4, C.red)) + '</g>';
    g += '<g class="p-legB" style="transform-origin:28px -72px"><rect x="15" y="' + (-72 + lift) + '" width="25" height="64" rx="12" fill="url(#k-skinV)"/>' +
      E(28, -8 + lift, 24, 9, C.straw, SW(5)) + P('M22 ' + (-16 + lift) + ' L28 ' + (-8 + lift) + ' L34 ' + (-16 + lift), 'none', SW(4, C.red)) + '</g>';
    // そで（うしろ側＝体より先に描く）
    var fold = P('M-6 18 Q-10 40 -4 60', 'none', SW(3, '#dccfbb'));
    var handL = O(0, 0, 19, G('skin'));
    var handR = O(0, 0, 19, G('skin'));
    if (o.hold === 'dango') handR = handR + dangoBall(16, 8, 19);
    if (pose === 'fist' || pose === 'cheer') { handR = O(0, 0, 21, G('skin')) + P('M-12 -6 q12 -5 24 0', 'none', SW(3.5, C.olSoft)); handL = pose === 'cheer' ? handR : handL; }
    var arms = kArm(-58, -162, A[0], 82, 27, G('white'), G('blueBand'), fold, handL) + kArm(58, -162, A[1], 82, 27, G('white'), G('blueBand'), fold, handR);
    g += arms;
    // からだ（きもの）
    g += P('M-32 -178 C-56 -172 -68 -160 -70 -140 L-78 -64 Q0 -52 78 -64 L70 -140 C68 -160 56 -172 32 -178Z', G('white'));
    // すその あおい線
    g += P('M-77 -76 Q0 -64 77 -76 L78 -64 Q0 -52 -78 -64Z', G('blueBand'), SW(4.5));
    // えり（ひだりまえ）と しわ
    g += P('M-24 -180 L2 -134 L26 -180Z', '#ffc2cc', SW(4.5));
    g += P('M-34 -178 L-18 -180 L10 -126 L-4 -112Z', G('white'), SW(4.5));
    g += P('M34 -178 L18 -181 L-18 -104 L-2 -96Z', G('white'), SW(4.5));
    g += P('M-2 -96 L30 -64', 'none', SW(4.5));
    g += P('M-40 -78 Q-46 -100 -40 -124 M44 -74 Q50 -98 42 -120 M12 -74 Q16 -86 12 -94', 'none', SW(3, '#dccfbb'));
    // おび
    g += P('M-73 -110 Q0 -98 73 -110 L74 -86 Q0 -74 -74 -86Z', G('red'), SW(5));
    g += P('M-73 -103 Q0 -91 73 -103', 'none', SW(2.5, '#ffb0a8') + ' opacity="0.8"');
    g += P('M44 -88 Q56 -66 50 -46 L64 -48 Q68 -70 58 -90Z', G('red'), SW(4.5));
    if (o.bag) g += '<g transform="translate(-48 -58) scale(0.72)">' + bagShape() + '</g>';
    // あたま
    g += '<g class="p-head" style="transform-origin:0px -190px">' + momoHead(expr, o.look || 0, 1) + '</g>';
    return chr(x, y, s, o, g);
  }
  // あかちゃん（p.5）高さ ≈ 260
  function babyMomotaro(x, y, s, o) {
    var g = shadow(70);
    // からだ（はだか＋ももいろの ぬの）
    g += E(0, -62, 64, 58, G('skin'));
    g += P('M-62 -60 Q0 -30 62 -60 Q66 -20 40 -6 Q0 6 -40 -6 Q-66 -20 -62 -60Z', '#ffc2cc', SW(5));
    g += O(-20, -30, 4, '#fff', NS) + O(14, -20, 4, '#fff', NS) + O(34, -36, 4, '#fff', NS);
    g += P('M-8 -92 q8 6 16 0', 'none', SW(3.5, C.olSoft)); // おへそ代わりの しわ
    // りょうて ばんざい
    g += arm(-50, -100, 150, P('M-14 0 C-18 30 -16 50 -12 64 L12 64 C16 50 18 30 14 0Z', G('skinV')), O(0, 70, 17, G('skin')));
    g += arm(50, -100, -150, P('M-14 0 C-18 30 -16 50 -12 64 L12 64 C16 50 18 30 14 0Z', G('skinV')), O(0, 70, 17, G('skin')));
    // あたま
    g += '<g transform="translate(0 -168)"><g class="p-head" style="transform-origin:0px 70px">' +
      O(-74, 0, 15, G('skin')) + O(74, 0, 15, G('skin')) +
      E(0, 0, 78, 72, G('skin')) +
      P('M-60 -42 C-40 -78 40 -78 60 -42 Q40 -58 22 -52 Q12 -64 0 -58 Q-14 -66 -24 -52 Q-42 -58 -60 -42Z', G('hairB')) +
      P('M-4 -70 C-14 -96 10 -100 6 -84', 'none', SW(6, C.hairBlack)) +
      face({ ex: 28, ey: 4, erx: 11, ery: 13, my: 28, mw: 14, cx: 46, cy: 28, crx: 16, cry: 10, by: -16, bw: 9, lw: 4.5, expr: (o && o.expr) || 'happy' }) +
      '</g></g>';
    return chr(x, y, s, o, g);
  }

  // ---------------------------------------------------------------- OJIISAN
  /* ojiisan(x, y, s, {pose, expr, firewood, flip, tap, look})
   *  pose: stand | wave | open | hold(両手を前に) | point
   *  expr: gentle(既定) | smile | happy | surprised | open | joytears
   *  高さ ≈ 440
   */
  var OJI_ARMS = { stand: [10, -10], wave: [10, -150], open: [75, -75], hold: [-30, 30], cheer: [150, -150], reach: [10, -70] };
  function ojiisan(x, y, s, o) {
    o = o || {};
    var A = OJI_ARMS[o.pose || 'stand'] || OJI_ARMS.stand, ex = o.expr || 'gentle', g = '';
    g += shadow(110);
    if (o.firewood) { // せなかの まきの たば（右かたの うしろから のぞく）
      g += '<g transform="translate(70 -250) rotate(18)">';
      [[-34, 0], [-12, -14], [10, -6], [30, 4]].forEach(function (b) {
        g += '<rect x="' + (b[0] - 11) + '" y="' + (-190 + b[1]) + '" width="22" height="260" rx="11" fill="url(#k-wood)"/>' +
          E(b[0], -186 + b[1], 10, 6, '#e9c08f', SW(4));
      });
      g += P('M-44 -110 Q-2 -100 40 -110 M-44 30 Q-2 40 40 30', 'none', SW(7, '#e4cf9a')) + '</g>';
    }
    // ぞうり
    g += E(-34, -10, 30, 11, C.straw, SW(5)) + E(34, -10, 30, 11, C.straw, SW(5)) +
      '<rect x="-46" y="-40" width="24" height="32" rx="10" fill="url(#k-skinV)"/><rect x="22" y="-40" width="24" height="32" rx="10" fill="url(#k-skinV)"/>';
    var odeco = P('M-10 40 Q-16 80 -10 120', 'none', SW(3.5, C.ojiDeep));
    var hand = O(0, 0, 22, G('skin'));
    var front = o.pose === 'hold';
    var oarms = kArm(-82, -240, A[0], 138, 34, G('oji'), null, odeco, hand) + kArm(82, -240, A[1], 138, 34, G('oji'), null, odeco, hand);
    if (!front) g += oarms;
    // からだ
    g += P('M-36 -262 C-72 -256 -90 -240 -92 -214 L-100 -30 Q0 -16 100 -30 L92 -214 C90 -240 72 -256 36 -262Z', G('oji'));
    g += P('M-50 -40 Q-56 -110 -48 -170 M54 -36 Q60 -110 52 -168 M8 -36 Q12 -70 8 -110', 'none', SW(3.5, C.ojiDeep));
    // えり
    g += P('M-28 -264 L0 -214 L28 -264Z', '#f4ead4', SW(4.5));
    g += P('M-38 -262 L-22 -266 L8 -206 L-6 -194Z', '#e8dcc0', SW(4.5));
    g += P('M38 -262 L22 -266 L-20 -178 L-4 -170Z', '#e8dcc0', SW(4.5));
    g += P('M-4 -170 L44 -32', 'none', SW(4.5));
    // おび
    g += P('M-95 -168 Q0 -154 95 -168 L96 -140 Q0 -126 -96 -140Z', G('obi'), SW(5));
    if (front) g += oarms;
    // あたま
    var hd = '';
    hd += O(-80, 0, 17, G('skin')) + O(80, 0, 17, G('skin'));
    hd += E(0, 0, 82, 78, G('skin'));
    // よこの しらが
    hd += P('M-84 -30 C-108 -20 -104 30 -78 36 C-70 20 -64 -6 -66 -28Z', G('hairW'));
    hd += P('M84 -30 C108 -20 104 30 78 36 C70 20 64 -6 66 -28Z', G('hairW'));
    // ちょんまげ
    hd += P('M-14 -74 C-16 -96 -2 -110 24 -112 C32 -112 30 -100 20 -98 C8 -96 10 -84 12 -74Z', G('hairW'));
    hd += P('M-14 -78 L12 -78', 'none', SW(5, '#c9b9a0'));
    // あたまの つや
    hd += E(-30, -54, 22, 10, '#fff', NS + ' opacity="0.55" transform="rotate(-20 -30 -54)"');
    // ひげ
    hd += P('M-58 14 C-70 50 -40 86 0 90 C40 86 70 50 58 14 C40 32 22 26 0 30 C-22 26 -40 32 -58 14Z', G('hairW'));
    hd += face({ ex: 32, ey: -6, erx: 11, ery: 13, my: 40, mw: 13, cx: 46, cy: 12, crx: 17, cry: 10, by: -32, bw: 16, lw: 4.5, bwid: 9, browColor: C.hairWhite, expr: ex, look: o.look || 0, noMouth: true });
    // まゆを ふちどり
    // くちひげ と 口
    var openM = (ex === 'happy' || ex === 'open' || ex === 'joytears' || ex === 'surprised');
    if (openM) hd += E(0, 46, 14, ex === 'surprised' ? 14 : 11, C.mouth, SW(4));
    hd += P('M-4 28 C-20 18 -44 22 -50 38 C-34 40 -18 40 -4 34 M4 28 C20 18 44 22 50 38 C34 40 18 40 4 34Z', '#fff', SW(4.5));
    // はな
    hd += O(0, 12, 13, '#ffd0b4', SW(4.5));
    g += '<g transform="translate(0 -332)"><g class="p-head" style="transform-origin:0px 76px">' + hd + '</g></g>';
    return chr(x, y, s, o, g);
  }

  // ---------------------------------------------------------------- OBAASAN
  /* obaasan(x, y, s, {pose, expr, flip, tap, look})
   *  pose: stand | wave | open | hold | kneel(せんたく：両手を前へ) | give(右手をさしだす)
   *  expr: gentle(既定) | smile | happy | surprised | open | joytears
   *  高さ ≈ 430（kneel は ≈ 310）
   */
  var OBA_ARMS = { stand: [10, -10], wave: [10, -150], open: [75, -75], hold: [-30, 30], kneel: [-14, 14], give: [10, -78], cheer: [150, -150] };
  function obaasan(x, y, s, o) {
    o = o || {};
    var pose = o.pose || 'stand', A = OBA_ARMS[pose] || OBA_ARMS.stand, ex = o.expr || 'gentle', g = '';
    var kneel = pose === 'kneel', dy = kneel ? 120 : 0;
    g += shadow(kneel ? 140 : 105);
    var bdeco = O(-8, 40, 5, '#fff3dc', NS) + O(12, 80, 5, '#fff3dc', NS) + O(-14, 104, 5, '#fff3dc', NS);
    var hand = O(0, 0, 21, G('skin'));
    var front = pose === 'hold' || pose === 'kneel';
    var barms = kArm(-78, -230, A[0], 132, 34, G('oba'), '#fff3dc', bdeco, hand) + kArm(78, -230, A[1], 132, 34, G('oba'), '#fff3dc', bdeco, hand);
    if (kneel) {
      // せいざ：ひざを まえに ひろげた すそ
      g += P('M-150 -4 C-158 -44 -132 -74 -96 -84 L96 -84 C132 -74 158 -44 150 -4 Q0 12 -150 -4Z', G('oba'));
      g += O(-116, -30, 6, '#fff3dc', NS) + O(-96, -62, 6, '#fff3dc', NS) + O(104, -40, 6, '#fff3dc', NS) + O(124, -20, 6, '#fff3dc', NS);
      g += P('M-86 -8 Q-80 -40 -92 -72 M86 -8 Q80 -40 92 -72', 'none', SW(3.5, C.obaDeep));
      g += P('M-62 -84 L62 -84 C74 -56 78 -32 74 -6 Q0 6 -74 -6 C-78 -32 -74 -56 -62 -84Z', G('apron'), SW(5));
    } else {
      g += E(-32, -10, 28, 10, C.straw, SW(5)) + E(32, -10, 28, 10, C.straw, SW(5)) +
        '<rect x="-44" y="-38" width="24" height="30" rx="10" fill="url(#k-skinV)"/><rect x="20" y="-38" width="24" height="30" rx="10" fill="url(#k-skinV)"/>';
    }
    var b = '';
    // からだ
    b += P('M-34 -252 C-70 -246 -86 -230 -88 -204 L-96 -30 Q0 -16 96 -30 L88 -204 C86 -230 70 -246 34 -252Z', G('oba'));
    // こもん（クリームの水玉）
    [[-66, -190], [-70, -110], [-60, -50], [62, -196], [70, -120], [64, -56], [-30, -46], [30, -40]].forEach(function (p) { b += O(p[0], p[1], 6, '#fff3dc', NS); });
    // えり
    b += P('M-26 -254 L0 -206 L26 -254Z', '#fff3dc', SW(4.5));
    b += P('M-36 -252 L-20 -256 L8 -198 L-6 -186Z', '#fff3dc', SW(4.5));
    b += P('M36 -252 L20 -256 L-18 -172 L-4 -164Z', '#fff3dc', SW(4.5));
    // まえかけ
    b += P('M-60 -170 L60 -170 L66 -44 Q54 -34 44 -44 Q32 -32 22 -44 Q10 -32 0 -44 Q-10 -32 -22 -44 Q-32 -32 -44 -44 Q-54 -34 -66 -44Z', G('apron'), SW(5));
    b += P('M-60 -170 Q-80 -176 -86 -168 M60 -170 Q80 -176 86 -168', 'none', SW(5));
    b += P('M-60 -170 L60 -170 L61 -152 L-61 -152Z', '#ffe1e6', SW(4.5));
    b += P('M-30 -136 Q-34 -96 -28 -60 M28 -132 Q34 -96 30 -60', 'none', SW(3, '#e6dccd'));
    if (kneel) {
      // 上半身だけ下げる（すその下半分はかくす）
      g += '<g transform="translate(0 ' + dy + ')">' + '<clipPath id="k-obaClip"><rect x="-200" y="-400" width="400" height="290"/></clipPath>' +
        (front ? '' : barms) + '<g clip-path="url(#k-obaClip)">' + b + '</g>' + (front ? barms : '') + '</g>';
    } else {
      g += front ? b + barms : barms + b;
    }
    // あたま
    var hd = '';
    hd += O(0, -92, 34, G('hairW')) + P('M-14 -112 Q0 -120 14 -112', 'none', SW(3.5, C.hairWhiteShade));
    hd += P('M22 -110 L52 -128', 'none', SW(6, C.red)) + O(54, -129, 8, C.red, SW(4));
    hd += O(-76, 6, 16, G('skin')) + O(76, 6, 16, G('skin'));
    hd += E(0, 0, 78, 74, G('skin'));
    // かみ（まんなか わけ）
    hd += P('M-80 10 C-92 -56 -48 -84 0 -84 C48 -84 92 -56 80 10 C74 -14 64 -30 50 -38 C36 -44 18 -46 4 -56 L0 -48 L-4 -56 C-18 -46 -36 -44 -50 -38 C-64 -30 -74 -14 -80 10Z', G('hairW'));
    hd += P('M-40 -64 Q-16 -76 -2 -66 M40 -64 Q16 -76 2 -66', 'none', SW(3, C.hairWhiteShade));
    hd += face({ ex: 30, ey: 2, erx: 11, ery: 13, my: 34, mw: 13, cx: 50, cy: 28, crx: 17, cry: 10, by: -22, bw: 11, lw: 4.5, browColor: '#b8ab98', expr: ex, look: o.look || 0 });
    hd += P('M-3 18 q3 3 6 0', 'none', SW(3.5, C.olSoft));
    g += '<g transform="translate(0 ' + (-320 + dy) + ')"><g class="p-head" style="transform-origin:0px 70px">' + hd + '</g></g>';
    return chr(x, y, s, o, g);
  }

  // ---------------------------------------------------------------- INU
  /* inu(x, y, s, {pose, expr, flip, tap, look, wag})
   *  pose: sit(正面おすわり) | stand(右向き 4本あし) | walk
   *  expr: smile | happy | open | surprised
   *  高さ ≈ 230
   */
  function inuHead(ex, look) {
    var h = '';
    // みみ（たれみみ）
    h += P('M-40 -54 C-86 -62 -106 -14 -94 30 C-88 52 -64 50 -60 28 C-56 2 -44 -22 -40 -54Z', G('inuEar'));
    h += P('M40 -54 C86 -62 106 -14 94 30 C88 52 64 50 60 28 C56 2 44 -22 40 -54Z', G('inuEar'));
    h += P('M0 -64 C48 -64 76 -36 74 6 C72 42 44 62 0 62 C-44 62 -72 42 -74 6 C-76 -36 -48 -64 0 -64Z', G('inu'));
    h += P('M-8 -64 Q0 -76 10 -64', 'none', SW(5));
    // まゆの もよう（ちいさな まる）
    h += E(-26, -34, 9, 6, '#f0d4a8', NS) + E(26, -34, 9, 6, '#f0d4a8', NS);
    // マズル
    h += E(0, 26, 34, 25, '#fffaf0', SW(4.5, C.olSoft));
    h += face({ ex: 28, ey: -6, erx: 10, ery: 12, my: 34, mw: 12, cx: 46, cy: 22, crx: 15, cry: 9, lw: 4.5, expr: ex, look: look, noMouth: true });
    // はな
    h += P('M-12 12 Q0 4 12 12 Q12 24 0 26 Q-12 24 -12 12Z', C.ink, SW(3));
    h += E(-4, 13, 4, 2.5, '#fff', NS + ' opacity="0.8"');
    // くち
    var happy = (ex === 'happy' || ex === 'open');
    if (happy) h += P('M-14 34 Q0 62 14 34Z', C.mouth, SW(4)) + E(0, 46, 6, 7, C.tongue, NS);
    h += P('M0 26 L0 34 M-16 32 Q-8 40 0 34 Q8 40 16 32', 'none', SW(4));
    if (ex === 'surprised') h += E(0, 42, 6, 7, C.mouth, SW(3.5));
    return h;
  }
  function scarf(color, w, dyKnot) { // くびの スカーフ（三角）
    return P('M' + (-w) + ' -8 Q0 10 ' + w + ' -8 L' + (w - 2) + ' 10 Q0 28 ' + (-w + 2) + ' 10Z', color, SW(5)) +
      P('M-24 14 Q0 22 24 14 L4 ' + (54 + (dyKnot || 0)) + ' Q0 58 -4 ' + (54 + (dyKnot || 0)) + 'Z', color, SW(5)) +
      O(-30, 4, 4, '#fff', NS + ' opacity="0.85"') + O(24, 2, 4, '#fff', NS + ' opacity="0.85"') + O(0, 30, 4, '#fff', NS + ' opacity="0.85"');
  }
  function inu(x, y, s, o) {
    o = o || {};
    var pose = o.pose || 'sit', ex = o.expr || 'smile', g = '';
    if (pose === 'sit') {
      g += shadow(86);
      // しっぽ（くるん）
      var tail = 'M50 -40 C96 -44 112 -96 86 -118 C70 -130 54 -114 66 -100';
      g += '<g class="p-tail" style="transform-origin:50px -40px">' + P(tail, 'none', SW(30)) + P(tail, 'none', SW(19, C.inu)) + '</g>';
      // うしろあし
      g += E(-56, -24, 30, 22, G('inu')) + E(56, -24, 30, 22, G('inu'));
      // からだ
      g += P('M-58 -14 C-70 -70 -48 -124 0 -128 C48 -124 70 -70 58 -14 Q0 2 -58 -14Z', G('inu'));
      g += E(0, -64, 28, 40, '#fffaf0', NS + ' opacity="0.9"');
      // まえあし
      g += P('M-30 -70 L-32 -18 M30 -70 L32 -18', 'none', SW(42)) + P('M-30 -70 L-32 -18 M30 -70 L32 -18', 'none', SW(31, C.inu));
      g += E(-34, -12, 25, 15, G('inu')) + E(34, -12, 25, 15, G('inu')) +
        P('M-40 -14 l0 6 M-28 -14 l0 6 M28 -14 l0 6 M40 -14 l0 6', 'none', SW(3, C.olSoft));
      g += '<g transform="translate(0 -122)">' + scarf(C.red, 50) + '</g>';
      g += '<g transform="translate(0 -170)"><g class="p-head" style="transform-origin:0px 50px">' + inuHead(ex, o.look || 0) + '</g></g>';
    } else {
      // 右向き 4本あし
      var walk = pose === 'walk';
      g += shadow(120);
      var tail2 = 'M-86 -96 C-120 -110 -126 -160 -100 -172 C-84 -178 -74 -164 -84 -152';
      g += '<g class="p-tail" style="transform-origin:-86px -96px">' + P(tail2, 'none', SW(30)) + P(tail2, 'none', SW(19, C.inu)) + '</g>';
      var leg = function (lx, a, far) {
        var c = far ? C.inuDeep : C.inu;
        return '<g transform="translate(' + lx + ' -76) rotate(' + a + ')"><g class="p-leg ' + ((lx === -50 || lx === 30) ? 'p-legA' : 'p-legB') + '">' + P('M0 0 L0 62', 'none', SW(40)) + P('M0 0 L0 62', 'none', SW(29, c)) + E(4, 66, 22, 12, c, SW(5)) + '</g></g>';
      };
      g += leg(-50, walk ? 14 : 0, true) + leg(50, walk ? -14 : 0, true);
      g += E(-6, -96, 96, 52, G('inu'));
      g += E(-2, -76, 60, 22, '#fffaf0', NS + ' opacity="0.8"');
      g += E(-40, -112, 26, 18, '#e9c48a', NS + ' opacity="0.8"'); // せなかの ぶち
      g += leg(-70, walk ? -14 : 0, false) + leg(30, walk ? 14 : 0, false);
      g += '<g transform="translate(66 -128) rotate(-18)">' + scarf(C.red, 46) + '</g>';
      g += '<g transform="translate(86 -182) scale(0.92)"><g class="p-head" style="transform-origin:0px 50px">' + inuHead(ex, o.look === undefined ? 4 : o.look) + '</g></g>';
    }
    return chr(x, y, s, o, g);
  }

  // ---------------------------------------------------------------- SARU
  /* saru(x, y, s, {pose, expr, flip, tap, look, hold})
   *  pose: stand | wave | reach(両手を画面右へ) | cheer(ばんざい) | hang(片手を上に)
   *  hold:'dango' 右手に きびだんご
   *  高さ ≈ 250
   */
  var SARU_ARMS = { stand: [22, -22], wave: [22, -138], reach: [-62, -96], offer: [22, -86], cheer: [150, -150], hang: [170, -22], clap: [-40, 40] };
  function saru(x, y, s, o) {
    o = o || {};
    var A = SARU_ARMS[o.pose || 'stand'] || SARU_ARMS.stand, ex = o.expr || 'smile', g = '';
    g += shadow(80);
    var tail = 'M36 -44 C112 -40 146 -86 128 -124 C114 -152 84 -146 86 -124 C88 -110 104 -110 106 -122';
    g += '<g class="p-tail" style="transform-origin:36px -44px">' + P(tail, 'none', SW(24)) + P(tail, 'none', SW(13, C.saru)) + '</g>';
    // あし
    g += P('M-26 -50 Q-40 -26 -30 -8 M26 -50 Q40 -26 30 -8', 'none', SW(30)) + P('M-26 -50 Q-40 -26 -30 -8 M26 -50 Q40 -26 30 -8', 'none', SW(19, C.saru));
    g += E(-34, -8, 24, 10, '#f4c99a', SW(5)) + E(34, -8, 24, 10, '#f4c99a', SW(5));
    // からだ
    g += P('M-48 -40 C-58 -96 -40 -130 0 -132 C40 -130 58 -96 48 -40 Q0 -22 -48 -40Z', G('saru'));
    g += E(0, -78, 30, 36, G('saruFace'), SW(4, C.olSoft));
    var sarm = function (sx, a, hold) {
      var L = Math.abs(a) > 100 ? 104 : 80;
      var h = O(0, L + 8, 15, '#f4c99a');
      if (hold) h = h + dangoBall(14, L + 4, 17);
      return arm(sx, -116, a, P('M0 0 L0 ' + L, 'none', SW(26)) + P('M0 0 L0 ' + L, 'none', SW(15, C.saru)), h);
    };
    g += sarm(-38, A[0]) + sarm(38, A[1], o.hold === 'dango');
    g += '<g transform="translate(0 -128)">' + scarf(C.yellow, 40, -8) + '</g>';
    // あたま
    var hd = '';
    hd += O(-62, 4, 21, G('saru')) + O(62, 4, 21, G('saru')) + O(-62, 4, 11, '#f4c99a', NS) + O(62, 4, 11, '#f4c99a', NS);
    hd += E(0, 0, 62, 56, G('saru'));
    hd += P('M-10 -54 Q-6 -76 4 -70 Q4 -82 16 -76 Q10 -64 10 -54Z', G('saru'));
    hd += P('M0 -18 C-14 -40 -52 -40 -52 -6 C-52 22 -34 44 0 48 C34 44 52 22 52 -6 C52 -40 14 -40 0 -18Z', G('saruFace'), SW(4.5));
    hd += face({ ex: 22, ey: -4, erx: 9.5, ery: 12, my: 26, mw: 14, cx: 38, cy: 18, crx: 12, cry: 8, lw: 4.5, expr: ex, look: o.look || 0 });
    hd += O(-4, 12, 2.8, C.ol, NS) + O(4, 12, 2.8, C.ol, NS);
    g += '<g transform="translate(0 -178)"><g class="p-head" style="transform-origin:0px 50px">' + hd + '</g></g>';
    return chr(x, y, s, o, g);
  }

  // ---------------------------------------------------------------- KIJI
  /* kiji(x, y, s, {pose, expr, flip, tap})  右向き
   *  pose: stand | fly(つばさを ひろげる)
   *  expr: smile | happy | open | surprised
   *  高さ ≈ 200（尾は うしろに 260 ほど のびる）
   */
  function kijiWing(up) {
    if (up) {
      return P('M-20 -100 C-40 -190 -110 -250 -176 -250 C-152 -232 -156 -214 -136 -204 C-160 -198 -152 -176 -124 -172 C-142 -160 -124 -140 -96 -142 C-100 -122 -70 -104 -40 -96Z', G('gold')) +
        P('M-150 -232 C-120 -220 -80 -190 -50 -130 M-136 -200 C-104 -188 -74 -162 -48 -116 M-118 -170 C-90 -160 -66 -140 -44 -104', 'none', SW(3, '#b98238'));
    }
    return P('M-56 -96 C-24 -124 32 -116 44 -86 C34 -52 -22 -42 -62 -62 C-74 -74 -68 -88 -56 -96Z', G('gold')) +
      P('M-46 -70 Q-36 -58 -22 -64 Q-10 -52 4 -60 Q16 -50 28 -62 M-40 -88 Q-28 -76 -14 -84 Q0 -72 14 -82 Q24 -72 34 -82', 'none', SW(3, '#b98238'));
  }
  function kiji(x, y, s, o) {
    o = o || {};
    var fly = o.pose === 'fly', ex = o.expr || 'smile', g = '';
    if (!fly) g += shadow(80);
    // しっぽ（2まい。ゆるく上へ カーブ、しまもよう）
    g += '<g class="p-tail" style="transform-origin:-50px -90px"><g transform="translate(-50 -90) scale(0.84) translate(50 90)">';
    g += P('M-52 -90 C-104 -100 -150 -106 -190 -118 C-208 -124 -214 -104 -198 -98 C-152 -80 -106 -68 -56 -62Z', '#d8a648');
    g += P('M-50 -106 C-100 -130 -150 -152 -196 -182 C-214 -194 -228 -176 -214 -164 C-170 -126 -116 -92 -56 -74Z', G('gold'));
    g += P('M-96 -136 l12 22 M-130 -153 l13 21 M-166 -170 l13 19 M-104 -101 l4 18 M-144 -108 l4 17', 'none', SW(4, '#a8702e'));
    g += '</g></g>';
    if (fly) g += '<g transform="translate(26 4) scale(0.82)"><g class="p-wing p-wingB" style="transform-origin:-20px -100px">' + kijiWing(true) + '</g></g>';
    // あし
    if (!fly) {
      g += P('M-12 -36 L-16 -6 M18 -36 L22 -6', 'none', SW(7, '#e39a3a'));
      g += P('M-30 -4 L-16 -6 L-4 -2 M8 -4 L22 -6 L36 -2', 'none', SW(5, '#e39a3a'));
    } else {
      g += P('M-6 -40 L-24 -28 M16 -40 L2 -28', 'none', SW(7, '#e39a3a'));
    }
    // からだ
    g += E(0, -86, 72, 54, G('kiji'));
    g += E(18, -64, 44, 22, '#b6e7c0', NS + ' opacity="0.75"');
    // あたま（からだに ちょくせつ のる）
    g += O(52, -142, 38, G('kijiHead'));
    g += P('M34 -176 Q26 -198 44 -200 Q42 -188 52 -180', G('kijiHead'));
    g += E(30, -160, 12, 7, '#fff', NS + ' opacity="0.25" transform="rotate(-30 30 -160)"');
    // あかい めのまわり（ちいさめ）
    g += P('M50 -150 C50 -166 64 -170 74 -164 C84 -156 82 -138 72 -132 C60 -128 50 -136 50 -150Z', '#ff7b6b', SW(4));
    var k = ex === 'surprised' ? 1.15 : 1;
    g += ex === 'happy' ? arcEye(66, -148, 8, 5) : eye(66, -150, 6.5 * k, 8 * k);
    g += E(70, -118, 9, 5.5, G('cheek'), NS);
    // くちばし
    g += P('M84 -150 Q104 -142 86 -128 Q80 -138 84 -150Z', '#ffcf4a', SW(4.5));
    if (ex === 'open' || ex === 'happy') g += P('M86 -138 Q96 -138 92 -133', 'none', SW(3));
    // スカーフ
    g += '<g transform="translate(40 -108) rotate(-22)">' + P('M-34 -6 Q0 10 34 -6 L32 10 Q0 26 -32 10Z', C.blue, SW(5)) +
      P('M-30 8 C-50 14 -64 30 -74 26 C-66 16 -58 6 -40 0Z', C.blue, SW(5)) + O(-8, 8, 3.5, '#fff', NS) + O(14, 6, 3.5, '#fff', NS) + '</g>';
    // つばさ（てまえ）
    g += '<g class="p-wing p-wingF" style="transform-origin:' + (fly ? '-20px -100px' : '-10px -80px') + '">' + (fly ? kijiWing(true) : kijiWing(false)) + '</g>';
    return chr(x, y, s, o, g);
  }

  // ---------------------------------------------------------------- ONI
  /* oni(x, y, s, {color:'red'|'blue', pose, expr, flip, tap, look})
   *  pose: stand | bow(ぺこり) | wave | shake(右手を さしだす) | peek(片手を顔の横) | cheer
   *  expr: grumpy(ぷんぷん) | sorry(ごめんなさい) | smile | happy | surprised
   *  高さ ≈ 430（ももたろうより 少し大きい）
   */
  var ONI_ARMS = { stand: [18, -18], bow: [-26, 26], wave: [18, -140], shake: [18, -78], peek: [18, -150], cheer: [140, -140], fists: [40, -40] };
  function oni(x, y, s, o) {
    o = o || {};
    var blue = o.color === 'blue', body = blue ? G('oniB') : G('oniR'), base = blue ? C.oniBlue : C.oniRed, deep = blue ? C.oniBlueDeep : C.oniRedDeep;
    var pose = o.pose || 'stand', A = ONI_ARMS[pose] || ONI_ARMS.stand, ex = o.expr || 'smile', g = '';
    g += shadow(120);
    // あし
    g += '<rect x="-62" y="-80" width="44" height="74" rx="20" fill="' + body + '"/><rect x="18" y="-80" width="44" height="74" rx="20" fill="' + body + '"/>';
    g += E(-42, -8, 32, 11, deep, SW(5)) + E(42, -8, 32, 11, deep, SW(5));
    // からだ
    g += E(0, -150, 104, 92, body);
    g += E(0, -138, 62, 54, '#ffffff', NS + ' opacity="0.22"');
    g += O(0, -150, 5, 'none', SW(3.5, deep)); // おへそ
    // とらがらの こしまき
    g += P('M-100 -122 Q0 -96 100 -122 L94 -78 L72 -62 L52 -78 L30 -60 L10 -76 L-12 -60 L-32 -76 L-52 -60 L-72 -78 L-92 -64Z', G('tiger'), SW(5));
    g += P('M-80 -110 l10 18 l-10 10 M-44 -102 l8 18 l-8 10 M-6 -98 l8 18 l-8 10 M32 -100 l8 18 l-8 10 M68 -108 l8 16 l-8 10', 'none', SW(6, C.ol) + ' stroke-linejoin="round"');
    // うで
    var oarm = function (sx, ang) {
      var L = Math.abs(ang) > 100 ? 150 : 96;
      return arm(sx, -200 + (pose === 'bow' ? 10 : 0), ang, '<rect x="-24" y="-6" width="48" height="' + L + '" rx="24" fill="' + body + '"/>',
        O(0, L, 28, body) + P('M-12 ' + (L + 8) + ' q12 6 24 0', 'none', SW(3.5, deep)));
    };
    g += oarm(-92, A[0]) + oarm(92, A[1]);
    // あたま
    var hd = '';
    // つの
    hd += P('M-64 -76 C-70 -106 -64 -130 -52 -142 C-40 -124 -32 -100 -34 -82Z', G('horn'), SW(5));
    hd += P('M64 -76 C70 -106 64 -130 52 -142 C40 -124 32 -100 34 -82Z', G('horn'), SW(5));
    hd += P('M-60 -104 q10 -4 18 2 M60 -104 q-10 -4 -18 2', 'none', SW(3, '#d9be86'));
    // みみ
    hd += P('M-106 -10 C-130 -24 -138 10 -116 22 Z M106 -10 C130 -24 138 10 116 22Z', body);
    hd += E(0, 0, 112, 100, body);
    // かみ（もじゃもじゃ）
    hd += P('M-96 -46 C-110 -70 -90 -96 -66 -88 C-60 -112 -26 -116 -14 -98 C0 -118 34 -114 40 -96 C60 -110 92 -92 86 -70 C108 -66 112 -40 98 -30 C86 -48 66 -54 50 -48 C38 -64 14 -64 0 -54 C-14 -66 -40 -62 -50 -48 C-66 -56 -88 -50 -96 -30 C-104 -34 -104 -42 -96 -46Z', '#6b4632');
    hd += P('M-60 -80 q8 -8 18 -4 M10 -96 q10 -6 20 0', 'none', SW(3.5, '#9a6e54'));
    hd += face({ ex: 42, ey: 4, erx: 17, ery: 21, my: 48, mw: 26, cx: 72, cy: 40, crx: 22, cry: 14, by: -28, bw: 18, lw: 5.5, bwid: 11, expr: ex, look: o.look || 0, browColor: '#5a3a2a' });
    // はな
    hd += E(0, 26, 16, 12, deep, SW(4.5));
    hd += E(-5, 22, 5, 3, '#fff', NS + ' opacity="0.5"');
    // ちいさな きば（かわいい）
    if (ex === 'smile' || ex === 'grumpy' || ex === 'sorry') hd += P('M-16 ' + (ex === 'smile' ? 58 : 56) + ' l6 -14 l6 14Z', '#fffbea', SW(3.5));
    var bow = pose === 'bow';
    g += '<g transform="translate(0 ' + (-262 + (bow ? 26 : 0)) + ')' + (bow ? ' rotate(8)' : '') + '"><g class="p-head" style="transform-origin:0px 90px">' + hd + '</g></g>';
    if (bow && o.tap) { /* nothing */ }
    return chr(x, y, s, o, g);
  }
  function oniRed(x, y, s, o) { o = o || {}; o.color = 'red'; return oni(x, y, s, o); }
  function oniBlue(x, y, s, o) { o = o || {}; o.color = 'blue'; return oni(x, y, s, o); }

  // ---------------------------------------------------------------- PEACH
  /* bigPeach(x, y, s, {glow, cut, sparkle, tap, flip})  基準=底の中央。高さ ≈ 330, はば ≈ 340 */
  var PEACH_D = 'M26 -352 C58 -318 172 -280 168 -160 C164 -56 96 0 0 0 C-96 0 -164 -56 -168 -160 C-172 -264 -92 -306 -40 -304 C-8 -304 12 -322 26 -352Z';
  var LEAF_STEM = P('M-6 -312 C-10 -324 -14 -332 -24 -340', 'none', SW(11)) + P('M-6 -312 C-10 -324 -14 -332 -24 -340', 'none', SW(4.5, '#8c5a35'));
  function peachLeaves() {
    return LEAF_STEM +
      P('M-18 -330 C-44 -372 -110 -384 -146 -354 C-114 -320 -56 -312 -18 -330Z', G('leaf')) +
      P('M-26 -334 C-58 -348 -96 -354 -132 -352', 'none', SW(3.5, '#3f8a45')) +
      P('M-14 -322 C-48 -326 -100 -310 -118 -276 C-80 -264 -36 -284 -14 -322Z', G('leaf')) +
      P('M-22 -318 C-50 -310 -82 -298 -106 -280', 'none', SW(3.5, '#3f8a45'));
  }
  function bigPeach(x, y, s, o) {
    o = o || {};
    var g = '';
    if (o.glow) g += '<g class="p-glow" style="transform-origin:0px -170px">' + O(0, -170, 310, G('glow'), NS) + '</g>';
    if (!o.noShadow) g += shadow(150);
    g += P(PEACH_D, G('peach'));
    g += E(70, -230, 84, 76, G('peachBlush'), NS); // ほんのり あかい ほっぺ
    g += P('M26 -352 C-8 -290 -30 -160 -8 -4', 'none', SW(5, C.peachDeep) + ' opacity="0.7"');
    g += E(-92, -200, 30, 48, '#fff', NS + ' opacity="0.45" transform="rotate(-22 -92 -200)"');
    g += E(-66, -262, 11, 8, '#fff', NS + ' opacity="0.65"');
    g += peachLeaves();
    if (o.cut) { // ちいさな きれめ と ひかり（はものは かかない）
      g += P('M-20 -210 C-28 -170 -26 -130 -20 -100', 'none', SW(16, '#fff3b0') + ' opacity="0.8"');
      g += P('M-20 -210 C-28 -170 -26 -130 -20 -100', 'none', SW(4.5, '#e0a040'));
    }
    if (o.sparkle || o.cut) g += sparkleShape(-160, -290, 22) + sparkleShape(176, -160, 17) + sparkleShape(120, -340, 13) + sparkleShape(-178, -110, 12);
    return chr(x, y, s, o, g);
  }
  /* peachHalf(x, y, s, {side:'left'|'right', tap, rotate})  われた もも（片方）。基準=底の中央 */
  function peachHalf(x, y, s, o) {
    o = o || {};
    var g = '';
    // 左半分（右側に きりくち）を描き、right は反転
    g += P('M26 -352 C12 -322 -8 -304 -40 -304 C-92 -306 -172 -264 -168 -160 C-164 -56 -96 0 -8 -4 C-30 -160 -8 -290 26 -352Z', G('peach'));
    g += E(-92, -200, 28, 46, '#fff', NS + ' opacity="0.45" transform="rotate(-22 -92 -200)"');
    // きりくち（なかみ）
    g += P('M26 -352 C-40 -270 -60 -90 -8 -4 C50 -80 74 -260 26 -352Z', G('peachIn'));
    g += E(2, -166, 20, 56, '#f3c27e', NS + ' opacity="0.5"');
    if (o.side !== 'right') g += peachLeaves();
    var fo = { flip: o.side === 'right' ? !o.flip : !!o.flip, tap: o.tap, rotate: o.rotate, cls: 'p-half p-half-' + (o.side === 'right' ? 'R' : 'L') };
    return chr(x, y, s, fo, g);
  }
  /* peachOpen(x, y, s, {gap, tap})  ぱかーん と ひらいた もも（左右）。中央に あかちゃんを置く */
  function peachOpen(x, y, s, o) {
    o = o || {};
    var gap = o.gap === undefined ? 150 : o.gap;
    return place(x, y, s, { tap: o.tap }, '<g class="p-glow" style="transform-origin:0px -170px">' + O(0, -170, 260, G('glow'), NS) + '</g>' + shadowAt(0, 0, 260) +
      peachHalf(-gap, 0, 1, { side: 'left', rotate: -16 }) + peachHalf(gap, 0, 1, { side: 'right', rotate: 16 }));
  }
  function shadowAt(cx, cy, rx) { return E(cx, cy, rx, rx * 0.14, G('shadow'), NS); }

  // ---------------------------------------------------------------- nature
  function sparkleShape(x, y, r, c) {
    return '<g class="spk" style="transform-origin:' + n(x) + 'px ' + n(y) + 'px">' + P('M' + n(x) + ' ' + n(y - r) + 'Q' + n(x + r * 0.18) + ' ' + n(y - r * 0.18) + ' ' + n(x + r) + ' ' + n(y) + 'Q' + n(x + r * 0.18) + ' ' + n(y + r * 0.18) + ' ' + n(x) + ' ' + n(y + r) +
      'Q' + n(x - r * 0.18) + ' ' + n(y + r * 0.18) + ' ' + n(x - r) + ' ' + n(y) + 'Q' + n(x - r * 0.18) + ' ' + n(y - r * 0.18) + ' ' + n(x) + ' ' + n(y - r) + 'Z', c || '#fff4a8', SW(Math.max(2, r * 0.14), '#e8b84a') + ' stroke-linejoin="round"') + '</g>';
  }
  /* sparkles(x, y, s, {n, seed, w, h}) きらきらを はんいに ちらす（中心基準） */
  function sparkles(x, y, s, o) {
    o = o || {};
    var R = rng(o.seed || 5), k = o.n || 5, w = o.w || 300, h = o.h || 200, g = '';
    for (var i = 0; i < k; i++) g += sparkleShape((R() - 0.5) * w, (R() - 0.5) * h, 10 + R() * 16);
    return place(x, y, s, o, g);
  }
  function sky(o) {
    o = o || {};
    return '<rect width="1600" height="1200" fill="' + (o.evening ? G('skyEve') : G('sky')) + '"/>';
  }
  /* sun(x, y, s, {face}) 中心基準 半径 ≈ 90 */
  function sun(x, y, s, o) {
    o = o || {};
    var g = '<g class="p-glow">' + O(0, 0, 150, G('glow'), NS) + '</g><g class="p-rays">';
    for (var i = 0; i < 12; i++) {
      g += '<path transform="rotate(' + (i * 30) + ')" d="M-12 -104 Q0 -140 12 -104Z" fill="' + C.sun + '" stroke="' + C.sunDeep + '" stroke-width="4" stroke-linejoin="round"/>';
    }
    g += '</g>' + O(0, 0, 90, G('sun'), SW(5, C.sunDeep));
    if (o.face !== false) {
      g += arcEye(-30, -6, 12, 5) + arcEye(30, -6, 12, 5) + E(-50, 20, 14, 8, G('cheek'), NS) + E(50, 20, 14, 8, G('cheek'), NS) +
        P('M-16 22 Q0 38 16 22', 'none', SW(5, '#d88a2a'));
      g = g.replace(new RegExp(C.ink, 'g'), '#d88a2a');
    }
    return place(x, y, s, o, g, ' stroke-linecap="round"');
  }
  /* cloud(x, y, s, {seed}) 中心基準 はば ≈ 300 */
  function cloud(x, y, s, o) {
    o = o || {};
    var cs = [[-100, 10, 52], [-48, -22, 66], [24, -34, 74], [92, -6, 56], [130, 20, 38], [40, 22, 60], [-40, 26, 54]];
    var out = '', fill = '';
    cs.forEach(function (c) { out += O(c[0], c[1], c[2], 'none', SW(10, '#c9dcea')); fill += O(c[0], c[1], c[2], G('cloud'), NS); });
    fill += E(-20, -24, 46, 18, '#fff', NS + ' opacity="0.9"');
    return place(x, y, s, o, out + fill);
  }
  /* hills(baseY, {amp, phase, freq, fill, line, seed})  画面はばの おか（下まで ぬりつぶし） */
  function hills(baseY, o) {
    o = o || {};
    var amp = o.amp === undefined ? 40 : o.amp, ph = o.phase || 0, fr = o.freq || 1, pts = [];
    for (var X = -100; X <= 1700; X += 100) pts.push([X, baseY - amp * Math.sin((X / 1600) * Math.PI * 2 * fr + ph) - amp * 0.4 * Math.sin((X / 1600) * Math.PI * 5.3 * fr + ph * 2)]);
    var d = smooth(pts) + 'L1700 1300L-100 1300Z';
    return P(d, o.fill || G('hill2'), SW(o.lw || 5, o.line || '#8fb57a') + ' stroke-linejoin="round"' + (o.wc ? wc() : ''));
  }
  /* mountain(x, y, s, {fill, snow, wc}) 基準=ふもと中央 はば ≈ 700 高さ ≈ 300 */
  function mountain(x, y, s, o) {
    o = o || {};
    var g = P('M-360 0 C-250 -40 -150 -250 -30 -292 C10 -306 40 -300 70 -280 C170 -210 250 -60 360 0Z', o.fill || G('mtn'), SW(6, o.line || '#93b5c6'));
    g += P('M70 -280 C120 -200 150 -110 140 0 L360 0 C250 -60 170 -210 70 -280Z', '#ffffff', NS + ' opacity="0.18"');
    if (o.snow) g += P('M-82 -258 C-50 -290 30 -312 70 -280 C60 -258 40 -264 26 -246 C10 -262 -6 -240 -24 -254 C-40 -238 -60 -250 -82 -258Z', '#fff', SW(5, '#c4d8e2'));
    return place(x, y, s, o, g, ' stroke-linejoin="round"' + (o.wc ? wc() : ''));
  }
  /* tree(x, y, s, {kind:'round'|'sakura'|'tall', seed, tap}) 基準=みきの根元 高さ ≈ 420 */
  function tree(x, y, s, o) {
    o = o || {};
    var kind = o.kind || 'round', fill = kind === 'sakura' ? G('sakura') : G('canopy'), g = shadow(110);
    g += P('M-26 0 C-18 -60 -22 -140 -16 -210 L16 -210 C22 -140 18 -60 26 0Z', G('wood'));
    g += P('M-8 -150 C-30 -180 -60 -196 -80 -200 M8 -170 C30 -196 52 -206 74 -210', 'none', SW(12)) + P('M-8 -150 C-30 -180 -60 -196 -80 -200 M8 -170 C30 -196 52 -206 74 -210', 'none', SW(6, C.wood));
    g += P('M-6 -40 Q-2 -80 -8 -120', 'none', SW(3, '#7a4a2e') + ' opacity="0.5"');
    var cs = kind === 'tall' ? [[0, -400, 80], [-60, -320, 80], [60, -320, 80], [-70, -230, 70], [70, -230, 70], [0, -260, 80]] :
      [[-110, -240, 80], [110, -240, 80], [-60, -320, 90], [60, -320, 90], [0, -360, 90], [0, -250, 90]];
    var out = '', fl = '';
    cs.forEach(function (c) { out += O(c[0], c[1], c[2], 'none', SW(12)); fl += O(c[0], c[1], c[2], fill, NS); });
    g += out + fl;
    // はの もよう
    var R = rng(o.seed || 11);
    for (var i = 0; i < 9; i++) {
      var px = (R() - 0.5) * 220, py = -250 - R() * 140;
      if (kind === 'sakura') g += flowerShape(px, py, 9, '#fff3f6', '#f7a8bb');
      else g += E(px, py, 16, 10, '#c8eeb0', NS + ' opacity="0.7"') + P('M' + n(px - 10) + ' ' + n(py + 12) + 'q10 6 20 0', 'none', SW(3.5, '#5fa55a') + ' opacity="0.8"');
    }
    g += E(-40, -350, 40, 22, '#fff', NS + ' opacity="0.22"');
    return place(x, y, s, o, g, ' stroke-linejoin="round" stroke-linecap="round" stroke="' + C.ol + '"');
  }
  function flowerShape(x, y, r, c, cc) {
    var g = '';
    for (var i = 0; i < 5; i++) {
      var a = i * Math.PI * 2 / 5 - Math.PI / 2;
      g += O(x + Math.cos(a) * r, y + Math.sin(a) * r, r * 0.75, c, SW(Math.max(1.5, r * 0.16), cc || C.olSoft));
    }
    return g + O(x, y, r * 0.45, '#ffd24d', NS);
  }
  /* flower(x, y, s, {color, tap}) 基準=くきの根元 高さ ≈ 80 */
  function flower(x, y, s, o) {
    o = o || {};
    var c = o.color || '#ffc2d0';
    var g = P('M0 0 Q-4 -30 0 -60', 'none', SW(5, C.leafDeep)) + P('M0 -24 Q16 -40 26 -30 Q14 -18 0 -24Z', C.leaf, SW(3, C.leafDeep));
    g += flowerShape(0, -66, 16, c, C.ol);
    return place(x, y, s, o, g, ' stroke-linecap="round"');
  }
  /* grass(x, y, s, {color}) 基準=根元 くさの ふさ */
  function grass(x, y, s, o) {
    o = o || {};
    var c = o.color || C.green4;
    var g = P('M-30 0 Q-34 -30 -44 -48 Q-22 -30 -14 0Z M-12 0 Q-12 -46 -4 -70 Q4 -40 8 0Z M6 0 Q18 -34 38 -50 Q24 -26 26 0Z', c, SW(4, '#4f8f4a') + ' stroke-linejoin="round"');
    return place(x, y, s, o, g);
  }
  function petalShape(x, y, r, a) {
    return '<g class="pet" style="transform-origin:' + n(x) + 'px ' + n(y) + 'px"><path transform="translate(' + n(x) + ' ' + n(y) + ') rotate(' + n(a) + ')" d="M0 ' + n(r) + 'C' + n(-r * 1.2) + ' ' + n(r * 0.2) + ' ' + n(-r * 0.7) + ' ' + n(-r) + ' ' + n(-r * 0.15) + ' ' + n(-r * 0.75) + 'L0 ' + n(-r * 0.45) + 'L' + n(r * 0.15) + ' ' + n(-r * 0.75) + 'C' + n(r * 0.7) + ' ' + n(-r) + ' ' + n(r * 1.2) + ' ' + n(r * 0.2) + ' 0 ' + n(r) + 'Z" fill="#ffd0dc" stroke="#ef9fb4" stroke-width="2.5" stroke-linejoin="round"/></g>';
  }
  /* petals({seed, n, x, y, w, h})  さくらの はなびら を はんいに ちらす */
  function petals(o) {
    o = o || {};
    var R = rng(o.seed || 3), k = o.n || 12, X = o.x || 0, Y = o.y || 0, w = o.w || 1600, h = o.h || 600, g = '';
    for (var i = 0; i < k; i++) g += petalShape(X + R() * w, Y + R() * h, 12 + R() * 9, R() * 360);
    return g;
  }
  /* river(y, h, {seed, ripples}) 画面はばの かわ。上の岸 y、はば h */
  function river(y, h, o) {
    o = o || {};
    var top = smooth([[-100, y + 10], [300, y - 6], [700, y + 12], [1100, y - 8], [1700, y + 6]]);
    var bot = [[1700, y + h], [1200, y + h + 16], [800, y + h - 6], [400, y + h + 14], [-100, y + h]];
    var d = top + 'L' + bot[0][0] + ' ' + bot[0][1] + smooth(bot).replace(/^M[^C]+/, '') + 'Z';
    var g = P(d, G('river'), SW(6, '#6aa9c9') + ' stroke-linejoin="round"');
    var R = rng(o.seed || 9);
    for (var i = 0; i < (o.ripples || 16); i++) {
      var rx = R() * 1600, ry = y + 30 + R() * (h - 50), w = 30 + R() * 50;
      g += '<g class="wv">' + P('M' + n(rx - w) + ' ' + n(ry) + 'q' + n(w / 2) + ' -12 ' + n(w) + ' 0 t' + n(w) + ' 0', 'none', SW(5, '#ffffff') + ' stroke-linecap="round" opacity="0.75"') + '</g>';
    }
    return g;
  }
  /* ripples(x, y, s) もの の まわりの みずの わ（基準=中心） */
  function ripples(x, y, s, o) {
    var g = E(0, 0, 230, 34, 'none', SW(6, '#fff') + ' opacity="0.85"') + E(0, 8, 300, 50, 'none', SW(5, '#fff') + ' opacity="0.5"') +
      O(-214, -30, 9, '#fff', SW(3.5, '#9fd3ea')) + O(-236, -58, 6, '#fff', SW(3, '#9fd3ea')) + O(214, -30, 9, '#fff', SW(3.5, '#9fd3ea')) + O(240, -54, 6, '#fff', SW(3, '#9fd3ea'));
    return place(x, y, s, o, g, ' stroke-linecap="round" stroke-linejoin="round"');
  }
  /* sea(y, {seed}) 水平線 y から下を うみに */
  function sea(y, o) {
    o = o || {};
    var g = '<rect x="0" y="' + y + '" width="1600" height="' + (1200 - y) + '" fill="' + G('sea') + '"/>';
    g += P('M0 ' + y + ' L1600 ' + y, 'none', SW(5, '#6aa9c9'));
    var R = rng(o.seed || 4);
    for (var i = 0; i < 22; i++) {
      var wx = R() * 1600, wy = y + 20 + R() * (1200 - y - 30), w = 20 + (wy - y) * 0.12;
      g += '<g class="wv">' + P('M' + n(wx - w) + ' ' + n(wy) + 'q' + n(w / 2) + ' -12 ' + n(w) + ' 0 t' + n(w) + ' 0', 'none', SW(5, '#fff') + ' stroke-linecap="round" opacity="0.8"') + '</g>';
    }
    return g;
  }
  /* rock(x, y, s, {flat}) 基準=底中央 はば ≈ 300 */
  function rock(x, y, s, o) {
    o = o || {};
    var g = o.flat ? P('M-160 0 C-170 -40 -120 -70 -40 -72 C60 -76 150 -60 164 -24 C168 -8 160 0 150 2 Q0 14 -160 0Z', G('rock')) +
      P('M-100 -54 Q-20 -66 60 -60', 'none', SW(4, '#fff') + ' opacity="0.6"')
      : P('M-120 0 C-136 -60 -90 -150 -10 -150 C80 -150 140 -80 124 0 Q0 12 -120 0Z', G('rock')) + P('M-70 -110 Q-30 -136 20 -130', 'none', SW(5, '#fff') + ' opacity="0.6"');
    return chr(x, y, s, o, g);
  }
  /* tub(x, y, s, {cloth}) せんたく たらい 基準=底中央 はば ≈ 260 */
  function tub(x, y, s, o) {
    o = o || {};
    var g = shadow(140);
    g += P('M-130 -96 L-110 -6 Q0 10 110 -6 L130 -96Z', G('wood'));
    g += P('M-124 -66 Q0 -52 124 -66 M-116 -28 Q0 -14 116 -28', 'none', SW(8, '#6f4a2c'));
    g += P('M-70 -90 L-62 -4 M0 -86 L0 2 M70 -90 L62 -4', 'none', SW(3, '#8c5a35'));
    g += E(0, -96, 130, 28, '#d9a372');
    g += E(0, -94, 114, 20, '#bfe8f8', SW(4, '#6aa9c9'));
    if (o.cloth !== false) g += P('M-60 -100 C-40 -120 0 -116 20 -100 C30 -88 -10 -80 -40 -84Z', '#ffc2cc', SW(4)) + O(-20, -100, 3.5, '#fff', NS);
    g += O(50, -104, 9, '#fff', SW(3, '#9fd3ea')) + O(70, -112, 6, '#fff', SW(3, '#9fd3ea')) + O(30, -112, 5, '#fff', SW(3, '#9fd3ea'));
    return chr(x, y, s, o, g);
  }
  /* house(x, y, s, {smoke}) かやぶきの いえ 基準=土台中央 はば ≈ 660 高さ ≈ 500 */
  function house(x, y, s, o) {
    o = o || {};
    var g = shadowAt(0, 0, 360);
    g += '<rect x="-290" y="-36" width="580" height="36" rx="8" fill="' + G('rock') + '"/>';
    g += '<rect x="-260" y="-250" width="520" height="216" fill="' + G('wall') + '"/>';
    g += P('M-260 -250 L260 -250 M-260 -150 L260 -150', 'none', SW(10, C.woodDeep));
    g += P('M-250 -250 L-250 -36 M-120 -250 L-120 -36 M120 -250 L120 -36 M250 -250 L250 -36', 'none', SW(12, C.woodDeep));
    // しょうじの と
    g += '<rect x="-104" y="-214" width="200" height="178" fill="#fffaf0"/>';
    g += P('M-54 -214 L-54 -36 M-4 -214 L-4 -36 M46 -214 L46 -36 M-104 -170 L96 -170 M-104 -126 L96 -126 M-104 -82 L96 -82', 'none', SW(4, '#c99063'));
    g += '<rect x="-104" y="-214" width="200" height="178" fill="none" stroke-width="8" stroke="' + C.woodDeep + '"/>';
    // まど
    g += '<rect x="150" y="-210" width="80" height="54" fill="#ffe9a8"/>' + P('M170 -210 L170 -156 M190 -210 L190 -156 M210 -210 L210 -156', 'none', SW(5, C.woodDeep));
    // えんがわ
    g += '<rect x="-290" y="-48" width="580" height="18" rx="4" fill="' + G('wood') + '"/>';
    // やね
    g += P('M-340 -228 L-196 -440 Q0 -480 196 -440 L340 -228 Q0 -206 -340 -228Z', G('thatch'));
    g += P('M-340 -228 Q0 -206 340 -228 L346 -204 Q0 -180 -346 -204Z', '#c69548');
    var R = rng(o.seed || 21), t = '';
    for (var i = 0; i < 26; i++) {
      var tx = -280 + R() * 560, ty = -420 + R() * 180, lim = 196 + (ty + 440) / 212 * 144;
      if (Math.abs(tx) > lim - 30) continue;
      t += 'M' + n(tx) + ' ' + n(ty) + 'l' + n(tx * 0.04) + ' 26';
    }
    g += P(t, 'none', SW(3.5, '#b8873e'));
    g += P('M-196 -440 Q0 -480 196 -440 L178 -462 Q0 -500 -178 -462Z', '#8b6a3e');
    g += P('M-120 -470 L-110 -492 M-40 -480 L-36 -504 M40 -480 L36 -504 M120 -470 L110 -492', 'none', SW(8, '#6f5230'));
    if (o.smoke) g += '<g class="p-smoke">' + P('M150 -470 C130 -520 190 -540 160 -590 C140 -620 190 -650 170 -690', 'none', SW(14, '#fff') + ' opacity="0.7"') + '</g>';
    return chr(x, y, s, o, g);
  }
  /* path(x0,y0,x1,y1,{w0,w1}) ほそみち（てまえ w0 → おく w1） */
  function pathway(x0, y0, x1, y1, o) {
    o = o || {};
    var w0 = o.w0 || 220, w1 = o.w1 || 40, mx = (x0 + x1) / 2 + (o.bend || 120), my = (y0 + y1) / 2;
    var d = 'M' + (x0 - w0) + ' ' + y0 + 'Q' + (mx - (w0 + w1) / 3) + ' ' + my + ' ' + (x1 - w1) + ' ' + y1 + 'L' + (x1 + w1) + ' ' + y1 + 'Q' + (mx + (w0 + w1) / 3) + ' ' + my + ' ' + (x0 + w0) + ' ' + y0 + 'Z';
    return P(d, '#f1dfb3', SW(5, '#d8bf8a') + ' stroke-linejoin="round"');
  }
  /* oniIsland(x, y, s, {tap}) おにがしま（いわ＋もん＋たてもの）基準=海面の中央 はば ≈ 760 */
  function oniIsland(x, y, s, o) {
    o = o || {};
    var g = '';
    g += P('M-380 10 C-360 -80 -300 -150 -220 -170 C-200 -260 -120 -300 -60 -270 C-20 -330 80 -330 110 -260 C180 -280 260 -220 260 -150 C330 -130 380 -60 380 10 Z', G('island'));
    g += P('M-220 -170 C-180 -150 -170 -110 -180 -70 M110 -260 C120 -220 110 -190 90 -170 M260 -150 C240 -120 250 -80 270 -60', 'none', SW(4, '#8a7a98'));
    // たてもの
    g += '<rect x="-10" y="-380" width="190" height="130" fill="' + G('wall') + '"/>';
    g += P('M-40 -380 L30 -440 L140 -440 L210 -380Z', '#8a5a6a');
    g += '<rect x="40" y="-350" width="40" height="40" fill="#ffe9a8"/>';
    // もん
    g += '<rect x="-190" y="-250" width="200" height="200" fill="' + G('wood') + '"/>';
    g += P('M-90 -250 L-90 -50', 'none', SW(5));
    [[-160, -210], [-120, -210], [-60, -210], [-20, -210], [-160, -130], [-120, -130], [-60, -130], [-20, -130]].forEach(function (p) { g += O(p[0], p[1], 7, '#ffd24d', SW(3)); });
    g += P('M-220 -250 L40 -250 L20 -290 L-200 -290Z', '#a5525a');
    g += P('M-200 -290 Q-90 -320 20 -290', 'none', SW(6));
    // なみうちぎわ
    g += P('M-380 10 Q-300 -10 -200 4 T0 4 T200 4 T380 10', 'none', SW(8, '#fff') + ' opacity="0.9"');
    return chr(x, y, s, o, g);
  }
  /* boat(x, y, s) ちいさな ふね 基準=水面中央 はば ≈ 460 */
  function boat(x, y, s, o) {
    var g = P('M-230 -70 L230 -70 C210 -10 150 10 0 10 C-150 10 -210 -10 -230 -70Z', G('wood'));
    g += P('M-220 -52 L220 -52', 'none', SW(5, '#6f4a2c')) + P('M-200 -70 L200 -70', 'none', SW(10, '#d9a372'));
    return chr(x, y, s, o, g);
  }
  /* rainbow(cx, cy, r) にじ（中心と半径） */
  function rainbow(cx, cy, r, o) {
    var cols = ['#ffb3b3', '#ffd6a0', '#fff1a0', '#c7ecb0', '#b3dcf5', '#d2c4f2'], g = '';
    cols.forEach(function (c, i) { var rr = r - i * 26; g += P('M' + (cx - rr) + ' ' + cy + 'A' + rr + ' ' + rr + ' 0 0 1 ' + (cx + rr) + ' ' + cy, 'none', ' stroke="' + c + '" stroke-width="26"'); });
    return '<g opacity="' + ((o && o.opacity) || 0.75) + '">' + g + '</g>';
  }
  /* treasure(x, y, s) たからもの（こばん・たま・まきもの）基準=底中央 はば ≈ 220 */
  function treasure(x, y, s, o) {
    var g = '';
    g += '<rect x="-110" y="-70" width="220" height="70" rx="10" fill="' + G('red') + '"/>' + P('M-110 -46 L110 -46', 'none', SW(5, '#ffd24d'));
    g += E(-50, -96, 30, 20, '#ffd24d', SW(5)) + E(-50, -96, 18, 10, 'none', SW(3, '#d49c3a'));
    g += O(20, -102, 26, '#b3dcf5', SW(5)) + O(12, -110, 7, '#fff', NS);
    g += '<rect x="44" y="-128" width="60" height="58" rx="10" fill="#c7ecb0"/>' + P('M74 -128 L74 -70', 'none', SW(4, '#7cc576'));
    g += O(-86, -86, 18, '#d2c4f2', SW(4)) + E(-10, -130, 26, 16, '#ffd24d', SW(5));
    return chr(x, y, s, o, g);
  }
  /* cart(x, y, s, {treasure}) にぐるま 基準=車輪の接地中央 はば ≈ 380 */
  function cart(x, y, s, o) {
    o = o || {};
    var g = shadow(200);
    if (o.treasure !== false) g += '<g transform="translate(0 -120)">' + treasure(0, 0, 1) + '</g>';
    g += '<rect x="-180" y="-130" width="360" height="40" rx="8" fill="' + G('wood') + '"/>';
    g += P('M180 -110 L300 -150', 'none', SW(10, C.woodDeep));
    [-110, 110].forEach(function (wx) { g += '<g class="p-wheel" style="transform-origin:' + wx + 'px -50px">' + O(wx, -50, 50, '#d9a372') + O(wx, -50, 12, C.woodDeep) + P('M' + (wx - 46) + ' -50 L' + (wx + 46) + ' -50 M' + wx + ' -96 L' + wx + ' -4', 'none', SW(5)) + '</g>'; });
    return chr(x, y, s, o, g);
  }
  /* interior({}) いえの なか（ぜんめん はいけい：かべ・まど・たたみ） */
  function interior(o) {
    o = o || {};
    var g = '<rect width="1600" height="1200" fill="' + G('room') + '"/>';
    g += P('M0 120 L1600 120 M0 760 L1600 760', 'none', SW(18, C.woodDeep));
    g += P('M200 0 L200 760 M1400 0 L1400 760', 'none', SW(26, C.woodDeep));
    // まど（ひかり）
    g += '<rect x="1060" y="220" width="260" height="300" fill="#fff6d0"/>' + P('M1190 220 L1190 520 M1060 370 L1320 370', 'none', SW(10, C.woodDeep)) +
      '<rect x="1060" y="220" width="260" height="300" fill="none" stroke="' + C.woodDeep + '" stroke-width="14"/>';
    g += P('M1060 520 L860 900 L1500 900 L1320 520Z', '#fff6d0', NS + ' opacity="0.35"');
    // たたみ
    g += '<rect x="0" y="760" width="1600" height="440" fill="' + G('tatami') + '"/>';
    g += P('M0 960 L1600 960 M520 760 L460 1200 M1080 760 L1140 1200', 'none', SW(8, '#5f8a4a') + ' opacity="0.7"');
    return g;
  }
  /* table(x, y, s) ひくい つくえ 基準=あし中央 はば ≈ 520 */
  function table(x, y, s, o) {
    var g = shadow(280) + P('M-230 -100 L-220 0 M230 -100 L220 0', 'none', SW(26, C.woodDeep)) +
      '<rect x="-260" y="-130" width="520" height="40" rx="10" fill="' + G('wood') + '"/>' + P('M-240 -122 L240 -122', 'none', SW(4, '#e0b88a'));
    return chr(x, y, s, o, g);
  }
  /* kettle(x, y, s) てつびん  bowl(x,y,s) おちゃわん */
  function kettle(x, y, s, o) {
    var g = E(0, -60, 70, 60, '#7d6a6a') + P('M-50 -100 Q0 -170 50 -100', 'none', SW(10)) + P('M60 -70 L110 -110', 'none', SW(16)) + P('M60 -70 L110 -110', 'none', SW(8, '#7d6a6a')) +
      E(0, -116, 26, 8, '#6a5858') + E(-24, -80, 14, 20, '#fff', NS + ' opacity="0.3"');
    return chr(x, y, s, o, g);
  }
  function bowl(x, y, s, o) {
    var g = P('M-50 -50 Q-46 0 0 0 Q46 0 50 -50Z', '#fffaf0') + E(0, -50, 50, 10, '#f4ead4') + P('M-40 -30 Q0 -18 40 -30', 'none', SW(4, '#5aa9e6'));
    return chr(x, y, s, o, g);
  }
  /* gate(x, y, s, {open}) おにがしまの もん（単体・大きく描く時）基準=底中央 はば ≈ 520 */
  function gate(x, y, s, o) {
    o = o || {};
    var g = '<rect x="-260" y="-420" width="40" height="420" fill="' + G('wood') + '"/><rect x="220" y="-420" width="40" height="420" fill="' + G('wood') + '"/>';
    g += P('M-300 -420 L300 -420 L270 -480 L-270 -480Z', '#a5525a') + P('M-270 -480 Q0 -520 270 -480', 'none', SW(8));
    if (!o.open) {
      g += '<rect x="-220" y="-400" width="440" height="400" fill="' + G('wood') + '"/>' + P('M0 -400 L0 0', 'none', SW(6));
      for (var r = 0; r < 4; r++) for (var c2 = 0; c2 < 4; c2++) g += O(-170 + c2 * 100 + (c2 > 1 ? 20 : -20) * 0, -340 + r * 90, 9, '#ffd24d', SW(3));
    } else {
      g += '<rect x="-220" y="-400" width="440" height="400" fill="#3d2a3a" opacity="0.7"/>';
    }
    return chr(x, y, s, o, g);
  }

  // ---------------------------------------------------------------- sheets (確認用)
  function _sheet() {
    var g = sky() + hills(820, { amp: 20, fill: G('hill2') });
    g += momotaro(150, 560, 1, { pose: 'stand' }) + momotaro(390, 560, 1, { pose: 'fist', expr: 'brave', flag: true }) + momotaro(620, 560, 1, { pose: 'offer', hold: 'dango', bag: true, expr: 'open' });
    g += ojiisan(870, 560, 0.95, { firewood: true }) + obaasan(1110, 560, 0.95, { pose: 'wave', expr: 'smile' }) + obaasan(1400, 560, 0.95, { pose: 'kneel', expr: 'surprised', look: 4 });
    g += inu(110, 1130, 1, { pose: 'sit' }) + inu(380, 1130, 1, { pose: 'stand', expr: 'happy' }) + saru(640, 1130, 1, { pose: 'reach', expr: 'open' }) + kiji(900, 1100, 1, {}) + kiji(1130, 1000, 0.8, { pose: 'fly', expr: 'happy' });
    g += oniRed(1300, 1180, 0.75, { expr: 'grumpy', pose: 'fists' }) + oniBlue(1500, 1180, 0.75, { expr: 'sorry', pose: 'bow' });
    return svg(g, { paper: false });
  }
  function _props() {
    var g = sky() + sun(1440, 140, 0.8) + cloud(300, 140, 0.8) + mountain(800, 420, 0.8, { snow: true }) + hills(500, { amp: 30 });
    g += bigPeach(220, 560, 0.9, { glow: true }) + peachOpen(620, 560, 0.7) + bigPeach(1000, 560, 0.7, { cut: true }) + house(1350, 560, 0.5, { smoke: true });
    g += tree(120, 1000, 0.7) + tree(330, 1000, 0.7, { kind: 'sakura' }) + rock(560, 960, 0.7, { flat: true }) + tub(560, 1000, 0.8) +
      kibidango(760, 980, 1, { plate: true }) + dangoBag(860, 980, 1) + flower(940, 1000, 1) + grass(1000, 1000, 1) +
      oniIsland(1300, 1000, 0.45) + cart(1300, 1180, 0.5) + petals({ seed: 1, n: 10, x: 0, y: 1050, w: 1600, h: 140 });
    return svg(g, { paper: false });
  }

  // 動きの目印：どの部品にも class="e e-なまえ" を付ける（anim.js が つかう）
  function tag(name, fn) {
    var c = 'e e-' + name;
    return function () {
      var h = fn.apply(null, arguments);
      if (h.indexOf('<g class="') === 0) return h.replace('<g class="', '<g class="' + c + ' ');
      if (h.indexOf('<g ') === 0) return h.replace('<g ', '<g class="' + c + '" ');
      return '<g class="' + c + '">' + h + '</g>';
    };
  }

  window.SVGKit = {
    C: C, palette: C, defs: defs, svg: svg, paper: paper,
    set lite(v) { LITE = !!v; }, get lite() { return LITE; },
    // characters
    momotaro: tag('momotaro', momotaro), ojiisan: tag('ojiisan', ojiisan), obaasan: tag('obaasan', obaasan), inu: tag('inu', inu), saru: tag('saru', saru), kiji: tag('kiji', kiji),
    oni: tag('oni', oni), oniRed: tag('oniRed', oniRed), oniBlue: tag('oniBlue', oniBlue),
    // peach & props
    bigPeach: tag('bigPeach', bigPeach), peachHalf: tag('peachHalf', peachHalf), peachOpen: tag('peachOpen', peachOpen), kibidango: tag('kibidango', kibidango), dangoBag: tag('dangoBag', dangoBag),
    tub: tag('tub', tub), rock: tag('rock', rock), treasure: tag('treasure', treasure), cart: tag('cart', cart), boat: tag('boat', boat), table: tag('table', table), kettle: tag('kettle', kettle), bowl: tag('bowl', bowl), gate: tag('gate', gate),
    // scenery
    sky: sky, sun: tag('sun', sun), cloud: tag('cloud', cloud), hills: hills, mountain: mountain, tree: tag('tree', tree), house: tag('house', house), pathway: pathway,
    river: tag('river', river), ripples: tag('ripples', ripples), sea: tag('sea', sea), oniIsland: tag('oniIsland', oniIsland), rainbow: tag('rainbow', rainbow), interior: interior,
    flower: tag('flower', flower), grass: tag('grass', grass), petals: tag('petals', petals), sparkles: tag('sparkles', sparkles), sparkle: function (x, y, r) { return sparkleShape(x, y, r); },
    shadow: function (x, y, rx) { return shadowAt(x, y, rx); },
    // low-level
    place: place, rng: rng, smooth: smooth, grad: G,
    _sheet: _sheet, _props: _props
  };
})();
