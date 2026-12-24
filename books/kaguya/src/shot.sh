#!/bin/bash
# つかいかた: bash shot.sh <ページ番号 1..13 | cover> [lite(0/1)] [virtual-time ms]
# → /tmp/kaguya/pNN.png（lite は pNN-lite.png）
set -e
N=$1; LITE=${2:-0}; T=${3:-3000}
mkdir -p /tmp/kaguya
B=/home/runner/work/ehon/ehon/books/kaguya
if [ "$N" = cover ]; then
  NAME=cover; SRC=$B/cover.js; JS="document.getElementById('a').innerHTML=COVERS.kaguya()"; W=900; H=1200
  STYLE="width:900px;height:1200px;overflow:hidden"; INNER="<div style='width:1600px;height:1200px;margin-left:-350px' id=a></div>"
else
  NAME=$(printf 'p%02d' $N); SRC=$B/book.js; JS="document.getElementById('a').innerHTML=PAGES[$((N-1))].svg()"; W=1600; H=1200
  STYLE="width:1600px;height:1200px"; INNER="<div id=a style='width:1600px;height:1200px'></div>"
fi
[ "$LITE" = 1 ] && NAME=$NAME-lite
[ "$T" != 3000 ] && NAME=$NAME-t$T
cat > /tmp/kaguya/$NAME.html <<H
<!doctype html><meta charset=utf-8><body style="margin:0"><div style="$STYLE">$INNER</div>
<script>window.EHON_LITE=$([ "$LITE" = 1 ] && echo true || echo false)</script><script src="$SRC"></script>
<script>$JS</script>
H
chromium --headless --no-sandbox --disable-gpu --hide-scrollbars --virtual-time-budget=$T --screenshot=/tmp/kaguya/$NAME.png --window-size=$W,$H file:///tmp/kaguya/$NAME.html 2>/dev/null >/dev/null
echo /tmp/kaguya/$NAME.png
