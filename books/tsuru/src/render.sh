#!/bin/bash
# 使い方: bash books/tsuru/src/render.sh [ページ番号...|cover] [lite]   → /tmp/tsuru/pN.png
D=/tmp/tsuru; mkdir -p $D
B=/home/runner/work/ehon/ehon/books/tsuru
LITE=false; [ "${@: -1}" = "lite" ] && LITE=true
for p in "$@"; do
  [ "$p" = "lite" ] && continue
  if [ "$p" = "cover" ]; then
    JS="document.getElementById('a').innerHTML=COVERS.tsuru()"; SRC=$B/cover.js
  else
    JS="document.getElementById('a').innerHTML=PAGES[$((p-1))].svg()"; SRC=$B/book.js
  fi
  cat > $D/p$p.html <<H
<!doctype html><meta charset=utf-8><body style="margin:0;overflow:hidden"><div id=a style="width:1600px;height:1200px;transform-origin:0 0;${CROP:+transform:scale(2) translate(-${CROP% *}px,-${CROP#* }px)}"></div>
<script>window.EHON_LITE=$LITE</script><script src="$SRC"></script>
<script>$JS</script>
H
  timeout 60 chromium --headless --no-sandbox --disable-gpu --hide-scrollbars --virtual-time-budget=${VT:-3000} --screenshot=$D/p$p${SUF}.png --window-size=1600,1200 file://$D/p$p.html 2>/dev/null >/dev/null
  echo "$D/p$p${SUF}.png"
done
