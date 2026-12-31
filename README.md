# ehon

3さいむけの HTMLえほん。トップページ `index.html` は えほんの ほんだな（ひょうしが みえる）です。

- ほんだな: `index.html` / `shelf.js` / `shelf.css`。えほんの いちらんは `books/registry.js`
  - ひょうしは うごかない JPG（`books/<id>/cover.jpg`）。`node tools/make-covers.js` で つくる（デザインは `tools/cover-designs.js`、しくみは `docs/svg-design.md` の 9）
- えほんを ひらく: `book.html?b=<id>`（よみこみ・さいせい・ページおくりは `app.js`）
- えほん: ももたろう / うらしまたろう / かぐやひめ / つるのおんがえし / かさじぞう / はなさかじいさん / さるかにがっせん / きんたろう / おむすびころりん / いっすんぼうし / かちかちやま / したきりすずめ / わらしべちょうじゃ / こぶとりじいさん / ぶんぶくちゃがま / いっきゅうさん / ねずみの よめいり / ゆきおんな
  - ももたろう: `books/momotaro/book.js` と `books/momotaro/art/`（筆で塗った絵の WebP）, `anim.js`。絵を なおす ときは `books/momotaro/src/` を かえて `node books/momotaro/src/build.js`（しくみは `docs/svg-design.md`）
  - ほかの ほん: ももたろうと おなじく 筆で塗った絵の WebP（`books/<id>/art/`）を `books/<id>/book.js` が ならべて `anim.js` で うごかす。なおす ときは `books/<id>/src/pages.js`・`art.js` を かえて `node tools/paint/build.js <id>`（しくみは `docs/svg-design.md` の 10）
  - `books/<id>/cover.js` は ほんだなの JPG を つくる ための もとの え（アプリは よまない）
- よみあげ: Irodori-TTS v5 で音声合成した MP3（`books/<id>/audio/pageNN.mp3`）を さいせいします。「🔊 さいせい」を おすと、よみおわるたびに じどうで つぎの ページへ すすみます（「⏸ とめる」で とまります）。音声の再生成には `tools/generate-audio.py` と `tools/audio-scripts.json` を 使います。音声が まだ ない ページは、もじの ながさに あわせた じかんで つぎへ すすみます
- ひらがなのみ / 3さいむけ / Android(Chrome)
- オフライン: いちど ひらくと `sw.js` が ぜんぶの えほんを ほぞんするので、つうしんが なくても よめます。ファイルを かえたら `sw.js` の `VERSION` を あげてください
- ホームがめんに ついか: `manifest.webmanifest` と `icons/`（アイコンは `node tools/make-icons.js` で つくる）
- あたらしい ほんを ふやす: `books/registry.js` に 1行 たして、`books/<id>/` に `cover.js` と `book.js` を おく（筆で塗る ほんは `painted:true` を つけて `node tools/paint/build.js <id>` で つくる）。`tools/cover-designs.js` に ひょうしの デザインを たして、`node tools/make-covers.js <id>` で `cover.jpg` を つくる
