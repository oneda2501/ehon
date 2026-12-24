#!/bin/sh
# つかいかた: shot.sh NAME 'JSしき(SVGもじれつ)' [budget] [lite]
D=/home/runner/work/ehon/ehon/books/kintaro/src
N=$1; E=$2; B=${3:-2000}; L=${4:-false}
cat > /tmp/kintaro/$N.html <<H
<!doctype html><meta charset=utf-8><body style="margin:0"><div id=a style="width:1600px;height:1200px"></div>
<script>window.EHON_LITE=$L</script>
<script src="$D/kit.js"></script><script src="$D/chars.js"></script><script src="$D/animals.js"></script><script src="$D/scene.js"></script><script src="$D/pages.js"></script>
<script>try{var s=($E);document.getElementById('a').innerHTML=s;document.title=s.length}catch(e){document.body.innerHTML='<pre style="font-size:30px">'+e.stack+'</pre>'}</script>
H
chromium --headless --no-sandbox --disable-gpu --hide-scrollbars --force-device-scale-factor=1 --virtual-time-budget=$B --screenshot=/tmp/kintaro/$N.png --window-size=1600,1200 file:///tmp/kintaro/$N.html 2>/dev/null >/dev/null
echo /tmp/kintaro/$N.png
