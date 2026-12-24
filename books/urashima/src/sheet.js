// かいはつよう: キャラクター いちらん を /tmp/urashima/sheet.svg に かく
const L=require('./lib'),K=require('./chars'),fs=require('fs');
L.begin('urashima-sh-',3);K.stdCss();
let s=L.P('M0 0H1600V1200H0Z','#f4ead8');
s+=L.G(K.person({face:{}}),{transform:'translate(220 560) scale(1)'});
s+=L.G(K.person({la:120,ra:-20,face:{mouth:'open',eye:'wide',brow:'up'},tilt:-6}),{transform:'translate(520 560)'});
s+=L.G(K.otohime({}),{transform:'translate(860 560)'});
s+=L.G(K.person({kim:'#e9b949',kimD:'#b5822a',obi:'#5c9e6a',hair:'bowl',face:{mouth:'grin'},la:40,ra:-10}),{transform:'translate(1150 560) scale(.7)'});
s+=L.G(K.person({kim:'#7fb07a',kimD:'#4d7f52',obi:'#e05a5a',hair:'tails',face:{eye:'smile'},la:-20,ra:-20}),{transform:'translate(1400 560) scale(.7)'});
s+=L.G(K.turtle({}),{transform:'translate(300 1000)'});
s+=L.G(K.tamatebako({}),{transform:'translate(700 1000)'});
s+=L.G(K.tai(),{transform:'translate(950 900)'})+L.G(K.hirame(),{transform:'translate(1250 900)'});
s+=L.G(K.fishS('#6fb6e8'),{transform:'translate(900 1080)'})+L.G(K.jelly(),{transform:'translate(1100 1060)'});
s+=L.G(K.person({legs:'sit',la:-30,ra:-30}),{transform:'translate(1400 1150) scale(.6)'});
fs.writeFileSync('/tmp/urashima/sheet.svg',L.end(s,'sheet'));
