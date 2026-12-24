#!/bin/bash
# つかいかた: bash render.sh <ページ番号(1-)> [lite] [time]   / cover は c
mkdir -p /tmp/sarukani
B=/home/runner/work/ehon/ehon/books/sarukani
p=$1; lite=${2:-false}; t=${3:-3000}
if [ "$p" = c ]; then
cat > /tmp/sarukani/c.html <<H
<!doctype html><meta charset=utf-8><body style="margin:0"><div id=a style="width:${W:-1600}px;height:${H:-1200}px"></div>
<script>window.EHON_LITE=$lite</script><script src="$B/cover.js"></script>
<script>document.getElementById('a').innerHTML=COVERS.sarukani()</script>
H
else
cat > /tmp/sarukani/p$p.html <<H
<!doctype html><meta charset=utf-8><body style="margin:0"><div id=a style="width:${W:-1600}px;height:${H:-1200}px"></div>
<script>window.EHON_LITE=$lite</script><script src="$B/book.js"></script>
<script>var s=PAGES[$p-1].svg();document.getElementById('a').innerHTML=s;document.title=s.length</script>
H
fi
f=/tmp/sarukani/${p}.html; [ "$p" != c ] && f=/tmp/sarukani/p$p.html
out=/tmp/sarukani/${p}${4}.png
timeout 60 chromium --headless --no-sandbox --disable-gpu --hide-scrollbars --virtual-time-budget=$t --screenshot=$out --window-size=${W:-1600},${H:-1200} file://$f 2>/dev/null >/dev/null
echo $out
