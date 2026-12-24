#!/bin/bash
# 使い方: bash render.sh [ページ番号...]（0=表紙）。/tmp/hanasaka/pN.png に出力
mkdir -p /tmp/hanasaka
B=/home/runner/work/ehon/ehon/books/hanasaka
LITE=${LITE:-false}; T=${T:-2500}
for n in "$@"; do
  if [ "$n" = 0 ]; then SRC=cover.js; EXPR="COVERS.hanasaka()"; else SRC=book.js; EXPR="PAGES[$((n-1))].svg()"; fi
  cat > /tmp/hanasaka/p$n.html <<H
<!doctype html><meta charset=utf-8><body style="margin:0"><div id=a style="width:1600px;height:1200px"></div>
<script>window.EHON_LITE=$LITE</script><script src="$B/$SRC"></script>
<script>try{var s=$EXPR;document.getElementById('a').innerHTML=s;console.log('SIZE p$n '+s.length)}catch(e){console.log('ERR '+e.stack)}</script>
H
  chromium --headless --no-sandbox --disable-gpu --hide-scrollbars --enable-logging=stderr --v=0 --virtual-time-budget=$T --screenshot=/tmp/hanasaka/p$n${SUF}.png --window-size=1600,1200 file:///tmp/hanasaka/p$n.html 2>&1 | grep -E "SIZE|ERR|Uncaught|error" | grep -v -i "dbus\|gpu\|sandbox" &
done; wait
