# ももたろう えほん イラスト生成プロンプト（Nano Banana 用）

3歳向け・ひらがなのみの絵本「ももたろう」全13ページ分のプロンプトです。
ページ構成は試作版（ブランチ `claude/issue-2-20261222-2132` の `story.js`）に合わせています。

## 使い方のコツ（キャラクターを揃える）

1. **最初に「共通スタイル」と「キャラクター設定」を貼る**。そのあとに各ページの「場面プロンプト」を続けて入力します。
2. 同じチャットで続けて生成すると、顔や服が揃いやすくなります。
3. 2ページ目で出来た「ももたろう」「おじいさん」などの絵が気に入ったら、**その画像を参照画像として添付**して以降のページを作ると、さらに揃います。
4. 画像内に文字は入れない設定です（文字は HTML 側で表示します）。文字が混ざったら「no text」を強調して再生成してください。
5. 画像サイズは **4:3（横長）**。表示は横向き優先です。保存名は `images/page01.png` 〜 `images/page13.png` を想定しています。
6. 出来た画像を `images/` に置いてもらえれば、`story.js` の差し替えは私が行います。

---

## 共通スタイル（毎回、場面プロンプトの前に付ける）

```
A children's picture book illustration for a 3-year-old, in the style of a soft Japanese watercolor picture book. Gentle, warm, rounded shapes, thick soft outlines in warm brown, pastel colors with a hint of traditional Japanese palette (peach pink, soft green, sky blue, warm yellow, cream). Simple, uncluttered composition with a clear main subject, large friendly characters with big round eyes and gentle smiles. Soft paper texture, bright and cheerful, calm and safe mood. Landscape orientation, 4:3 aspect ratio. No text, no letters, no words, no captions, no watermark, no signature. Nothing scary, no weapons, no blood.
```

## キャラクター設定（共通スタイルの次に付ける）

```
Character designs (keep identical across all pages):
- Momotaro: a cute small boy about 4 years old, round face, rosy cheeks, short black hair with a white headband bearing a red circle, a short white kimono (haori) with a red sash, small straw sandals. Always cheerful and brave-looking, not fierce.
- Grandfather (ojiisan): a kind old man, white hair tied in a small topknot, a short white beard, gentle smiling eyes, a green-gray kimono, holding a small bundle of firewood or a sickle only when needed.
- Grandmother (obaasan): a kind old woman, white hair in a bun, round gentle face, a pink-and-cream kimono with a white apron.
- Dog (inu): a friendly small cream-colored dog with floppy light-brown ears, a round body, a curled tail, a red scarf.
- Monkey (saru): a friendly small light-brown monkey with a cream face and belly, round ears, a long curled tail, a yellow scarf.
- Pheasant (kiji): a friendly small green pheasant with a dark-green head, a red patch around the eye, a bright green body with soft gold feathers and a long tail, a blue scarf.
- Oni (two friendly ogres): a round red oni and a round blue oni, each with two short small cream-colored horns, big round eyes, a tiger-print loincloth. They look funny and cute, not scary; when apologizing they look sorry and shy.
- Giant peach (momo): a very large, round, soft pink peach with a green leaf on top, a gentle glow.
```

---

## ページ別 場面プロンプト

### p.1 表紙「ももたろう」
文章：ももたろう　／　保存名：`images/page01.png`

```
Cover illustration. A big, round, glowing pink peach in the center of the picture, with green leaves, standing on a soft green hill. Behind it, a bright blue sky with a warm yellow sun and fluffy white clouds, and distant gentle mountains. Small cherry blossoms floating around. Leave an empty calm sky area in the upper part of the picture. Very simple, symmetrical, welcoming cover composition.
```

### p.2 おじいさんとおばあさん
文章：むかしむかし、あるところに、おじいさんと おばあさんが いました。　／　`images/page02.png`

```
A peaceful old-Japan countryside scene. A small thatched-roof farmhouse on a green hill, with a gentle mountain and a river in the background. In front of the house, the grandfather and the grandmother stand side by side, smiling kindly and waving. The grandfather carries a small bundle of firewood on his back. Warm morning light, blue sky, a few white clouds.
```

### p.3 川から大きな桃
文章：おばあさんが かわで せんたくを していると、おおきな ももが どんぶらこ どんぶらこと ながれて きました。　／　`images/page03.png`

```
A clear, sparkling river with gentle ripples. On the left bank, the grandmother kneels on a flat rock, washing clothes in a wooden tub, looking up in surprise with wide eyes and a happy open mouth. On the right, a huge round pink peach, larger than a basket, floats down the river toward her, with small splash ripples around it. Green grass and a few flowers on the bank, bright blue sky.
```

### p.4 桃をもって帰る
文章：おばあさんが ももを うちに もって かえって、おじいさんと きろうと すると…　／　`images/page04.png`

```
Inside a cozy traditional Japanese farmhouse, warm light from a window. The grandfather and the grandmother stand at a wooden table, both looking at the huge pink peach on the table with wide, excited eyes. The grandfather holds a big kitchen knife raised carefully (kind, safe, cartoon feeling, pointing up, not at anyone). A hint of mystery: a soft sparkle around the peach. A kettle and rice bowls in the background.
```

### p.5 桃から桃太郎
文章：ももが ぱかーんと われて、なかから げんきな おとこのこが うまれました。　／　`images/page05.png`

```
The big pink peach has split cleanly into two halves, and baby Momotaro, a cute healthy baby boy with black hair, rosy cheeks and a big joyful smile, sits in the middle with his arms raised, surrounded by soft golden sparkles and light rays. The grandfather and the grandmother lean in on both sides with astonished, delighted faces. Warm, bright, magical atmosphere inside the farmhouse.
```

### p.6 すくすく成長・出発の決意
文章：ももたろうは すくすく おおきくなりました。そして いいました。「おにがしまの おにを やっつけに いくよ！」　／　`images/page06.png`

```
Momotaro, now a cheerful boy of about 4 years old with a white headband with a red circle, stands in front of the farmhouse on a green hill, raising one fist high in a cheerful, determined pose, with a big confident smile. The grandfather and the grandmother stand behind him, smiling proudly. Wide blue sky, sun, and a path winding into the distance. Positive, hopeful mood.
```

### p.7 きびだんごをもって出発
文章：おばあさんは きびだんごを つくって くれました。ももたろうは いえを でて、たびに でかけます。　／　`images/page07.png`

```
The grandmother hands Momotaro a small cloth bag of round, cream-yellow kibi-dango dumplings, smiling warmly. Momotaro, with the bag tied at his waist, a small flag with the word-less red sun symbol on his back, starts to walk down a country path, waving back. The grandfather waves from the house. Blue sky, cherry blossoms in bloom, a feeling of a happy departure.
```

### p.8 犬とであう
文章：さいしょに いぬに あいました。「きびだんご ひとつ ちょうだい」「いいよ、いっしょに いこう！」　／　`images/page08.png`

```
On a sunny country path with green grass and wildflowers, Momotaro holds out one round kibi-dango to the friendly cream-colored dog wearing a red scarf. The dog sits happily with its tail wagging, big sparkling eyes, looking at the dumpling with joy. Both are smiling. Gentle hills and a few trees in the background.
```

### p.9 猿とであう
文章：つぎに さるに あいました。「ぼくも きびだんごが ほしいな」「どうぞ。いっしょに いこう！」　／　`images/page09.png`

```
Walking along a forest path with a few tall trees. Momotaro and the dog walk together, and a friendly light-brown monkey with a yellow scarf has just climbed down from a tree and reaches out its hands happily for a kibi-dango that Momotaro offers. The monkey has a big cheerful smile. Sunbeams filtering through green leaves.
```

### p.10 雉とであう
文章：さいごに きじに あいました。「わたしも なかまに いれて！」こうして みんなで おにがしまへ むかいます。　／　`images/page10.png`

```
A wide, open grassland with a distant blue sea on the horizon. A friendly green pheasant with a blue scarf flies down from the sky with wings spread, joining Momotaro, the dog and the monkey, who walk happily together and look up with smiles. They are now a team of four, all facing forward in the same direction, as if marching toward the sea. Bright, hopeful sky.
```

### p.11 鬼ヶ島に到着
文章：おにがしまに ついたよ。おにたちが こわい かおで でてきました。でも ももたろうたちは にげません。　／　`images/page11.png`

```
A small rocky island with a big wooden gate and a stone castle-like house, across calm blue sea. Momotaro, the dog, the monkey, and the pheasant stand together on a small boat or shore in the foreground, looking brave but cheerful. In front of the gate, a round red oni and a round blue oni peek out with grumpy, funny faces (puffed cheeks, not scary at all, cartoon style). Clear sky, shiny waves. Keep it playful and not frightening.
```

### p.12 仲直り
文章：おにたちは「ごめんなさい」と あやまりました。ももたろうたちは にっこり。「いっしょに あそぼう！」みんな なかよく なりました。　／　`images/page12.png`

```
A joyful reconciliation scene on the grass in front of the island gate. The red oni and the blue oni bow their heads shyly with little teardrops of regret and small smiles, and Momotaro shakes hands with the red oni, smiling warmly. The dog, the monkey and the pheasant cheer and dance around them, tossing a few kibi-dango. Confetti-like cherry blossom petals fall from above, a rainbow in the sky. Everyone is happy and friendly.
```

### p.13 帰宅・おしまい
文章：ももたろうは むらに かえりました。おじいさんと おばあさんは おおよろこび。めでたし めでたし。　／　`images/page13.png`

```
A happy homecoming at sunset. Momotaro, the dog, the monkey and the pheasant walk up the path to the farmhouse, pulling a small cart loaded with colorful presents and treasure from the island. The grandfather and the grandmother run out of the house with arms wide open and joyful tears. A warm orange-pink sunset sky, cherry blossoms, calm and satisfying ending mood, soft golden light.
```

---

## 生成後のチェックリスト

- [ ] 画像の中に文字・看板の文字が入っていないか
- [ ] 全ページで「ももたろう」の鉢巻き・服、犬／さる／きじのスカーフの色が揃っているか
- [ ] 鬼が怖すぎないか（3歳向け。こわい場合は「cute, funny, round, friendly」を強めて再生成）
- [ ] 刃物・武器が目立っていないか（p.4 の包丁は、気になる場合は「the grandfather holds a wooden spoon」などに変更）
- [ ] 画像の上下に文章を重ねないため、余白は不要（文章は画像の下に別表示）
