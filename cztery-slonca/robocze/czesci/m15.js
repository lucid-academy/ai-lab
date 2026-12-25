/* ================= MANDALA: farby na wodzie ================= */
const A25={k:'#1d1050',w:'#fff8e6',c:'#fff3d0',t:'#00c4c4',n:'#2b2be0',o:'#ffb400',r:'#ff2f7d',f:'#8a1ee0',m:'#ff6a1f',z:'#00a86b',y:'#ffd23e',l:'#d8f4f2'};
const k25=(w=3,c=A25.k)=>`stroke="${c}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`;
/* ---- wzory na wodzie: litera = czynność; k krople, f przypływ, n gniazdo, s słońce ---- */
const O25=(()=>{const g=rng(5),o=[],A=A25,N=4;g();
 [A.n,A.t,A.c,A.f,A.z,A.m,A.t,A.o,A.f,A.r].forEach(c=>{const Q=Array.from({length:N*N},(_,i)=>[g(),i]).sort((a,b)=>a[0]-b[0]).map(q=>q[1]);Q.slice(0,15).forEach(i=>o.push({k:'k',x:((i%N+.5+(g()-.5)*.9)/N-.5)*430,y:(((i/N|0)+.5+(g()-.5)*.9)/N-.5)*430,r:27*(.6+g()*.8),c}))});
 return{k:o,f:[{k:'g',z:62,s:56.18,o:28.09,l:11,h:230},{k:'g',z:-62,s:56.18,o:0,l:11,h:230}],n:[{k:'w',f:4.4,l:96}],s:[...[[A.n,34],[A.c,22],[A.r,36],[A.o,32],[A.c,18],[A.m,16]].map(([c,r])=>({k:'k',x:0,y:0,r,c})),{k:'p',m:16,r0:10,r1:112,z:44,l:5}]}})();
/* D = co ile punktów kreślić brzeg: 5 na dużym obrazie, więcej na miniaturach */
const Q25=new Map(),wod25=(s,D=5)=>{if(!s)return{n:1,L:[]};let m=Q25.get(s+D);if(!m){m=ebRob(O25[s.at(-1)],wod25(s.slice(0,-1),D),D);Q25.set(s+D,m)}return m};
const R25=new Map(),wz25=(s,e=.25)=>{const k=s+e;let r=R25.get(k);if(!r)R25.set(k,r=ebSvg(wod25(s,e>1?17:e>.4?9:5),e));return r};
/* wzór w prostokącie: x,y,bok; vb = widoczna część wzoru */
const wo25=(s,x,y,w,vb='-200 -200 400 400',e)=>`<svg x="${x}" y="${y}" width="${w}" height="${w}" viewBox="${vb}">${R(-200,-200,400,400,A25.l)}${wz25(s,e)}</svg>`;
/* ---- krajobraz: F zamienia barwę na papier, gdy został sam rysunek ---- */
const tu25=(x,y,s,a,c,F)=>G(`translate(${x},${y}) scale(${s})`,L('M0,0 C4,40 -4,90 6,200',A25.k,10)+L('M0,0 C4,40 -4,90 6,200',F('#12b06a'),4.6)+P('M2,104 C-14,84 -32,40 -36,2 C-16,30 -4,66 4,96Z',F(gv('#8be84a','#0a9a5c')),k25(3))+P('M1,140 C18,112 38,76 42,34 C22,58 6,92 -1,128Z',F(gv('#b4f04a','#0a9a5c')),k25(3))
 +G(`rotate(${a})`,P('M-3,2 C-30,-8 -32,-42 -30,-84 C-20,-66 -12,-50 -4,-34Z',F(c[1]),k25(3))+P('M3,2 C30,-8 32,-42 30,-84 C20,-66 12,-50 4,-34Z',F(c[1]),k25(3))+P('M0,4 C-21,-6 -21,-44 0,-98 C21,-44 21,-6 0,4Z',F(c[0]),k25(3))+L('M0,-12 V-60',F(A25.c),2.8)));
const LI25=[[-4,34,20],[24,14,-10],[52,30,30],[6,70,-40],[40,62,60],[74,52,10],[96,78,70],[64,92,130],[28,100,-70],[0,112,-20],[106,108,110],[86,122,160],[14,140,-100],[-8,154,-60],[112,140,95],[34,124,-30]];
/* grzbiety fal: d = 1 biegną w prawo, -1 w lewo */
const gf25=(y,d,n=10)=>(d>0?`M-22,${y}`:`M422,${y}`)+(d>0?'c16,0 24,-15 40,-15c-11,4 -10,13 1,15h7':'c-16,0 -24,-15 -40,-15c11,4 10,13 -1,15h-7').repeat(n);
const sl25=F=>rot(16,i=>P('M-9,-54 C-14,-82 -7,-104 0,-128 C7,-104 14,-82 9,-54Z',F(i%2?gv('#fff6cf','#ffc22e'):gv('#ffe04e','#ff5a3c')),k25(2.6)))+C(0,0,54,F(gr('#fff0a0','#ffb400')),k25(3))+C(0,0,40,F('#fff3d0'),k25(2.4))+C(0,0,28,F(gr('#ffb03a','#ff4f1f')),k25(2.4))+C(0,0,12,F('#fff3d0'),k25(2.2));
const gn25=(F,j)=>C(0,0,30,F('#8a4a2a'),k25(3))+C(0,0,19,F('#4a1f4a'),k25(2.2))+L('M-27,-4 C-20,-26 14,-30 25,-11 M-24,14 C-6,31 24,21 27,2 M-21,-14 C-6,-26 18,-20 22,-3 M-23,6 C-14,23 10,25 21,10',j?A25.k:'#ffb85a',2.2)+[[-6,-3],[6,-5],[1,7]].map(([x,y])=>EL(x,y,5,6.6,F('#7af0e6'),k25(1.8))).join('');
const zg25=F=>P('M112,318 H178 C174,331 163,337 149,337 H137 C124,337 114,331 112,318Z',F(gv('#c0306a','#6a1a4a')),k25(3))+L('M143,318 V254',A25.k,3.6)+P('M147,257 C170,272 178,294 176,312 H147Z',F(gv('#ff8a5a','#ff2f5a')),k25(2.8))+P('M139,266 C124,281 118,298 118,312 H139Z',F(gv('#fff8e6','#ffd8a0')),k25(2.8))+P('M143,254 L128,247 L143,243Z',F('#00c4c4'),k25(2));
/* m = 0 kolorowy, 1 mokry, 2 sam rysunek, 3 z odbitą farbą (wzór p) */
function pej25(m,p){const w=m===1||m===2,F=w?()=>A25.w:c=>c,T=m===3;
 return(T?wo25(p,0,0,400,undefined,.3):R(0,0,400,400,w?A25.w:gv('#3a1ea8',['#9a2ae0',.2],['#ff3f8e',.46],['#ff9a3a',.62],['#ffd24a',.7])))
 +(m===0?C(200,200,200,'url(#glow)'):'')
 +(T?'':L('M300,196 C330,190 340,176 364,178 C386,180 392,192 412,190 M290,170 C304,170 312,162 326,162',w?A25.k:'#ffe0b8',w?2:3.4,w?'opacity=".55"':'opacity=".7"')+L('M128,176 C112,178 108,166 94,168',w?A25.k:'#ffe0b8',w?2:3.4,w?'opacity=".55"':'opacity=".7"'))
 +G('translate(200,200)',T?G('',sl25(()=>'none')):K('spinslow',sl25(F)))
 /* wzgórza, pawilon i morze zasłaniają dół tarczy */
 +'<g data-w="1">'+(T?R(0,268,400,132,'#1238c8','opacity=".34"'):R(0,268,400,132,F(gv('#19e0cc','#1478e8','#2a20b8'))))
 +(m===0?rep(6,i=>EL(200,278+i*19,34-i*3+(i%2)*9,3.4,'#ffe27a','opacity=".85"')).toString():'')
 +P('M-5,272 V244 C18,226 50,228 76,246 C94,258 114,266 136,272Z',T?'#0aa86a':F(gv('#5ae06a','#0a8a6a')),k25(3)+(T?' fill-opacity=".62"':''))
 +P('M405,272 V232 C376,212 340,220 318,240 C300,256 280,266 262,272Z',T?'#8a1ee0':F(gv('#b85af0','#5a20c8')),k25(3)+(T?' fill-opacity=".62"':''))
 +P('M334,226 V206 H372 V226Z',F('#fff3d0'),k25(2.6))+P('M330,206 C330,180 344,170 353,162 C362,170 376,180 376,206Z',F(gv('#5af0e0','#00a0c0')),k25(2.8))+L('M353,162 V152',A25.k,3)+C(353,149,3.4,F('#ffb400'),k25(1.8))+P('M347,226 V216 A6,6 0 0 1 359,216 V226Z',F('#5a2a8a'),k25(2))
 +L('M-4,268 H404',A25.k,3)
 +[[288,0],[334,2],[388,4],[310,1],[360,3]].map(([y,i])=>(i===1?'</g>':'')+K(i%2?'drift':'',L(gf25(y,i%2?-1:1),w?A25.k:T?'#fff':i%2?'#bff8ff':'#0e3ab8',w?2.4:3,T?'opacity=".85"':''))).join('')
 +K('bobb',zg25(F))
 /* drzewo z gniazdem */
 +P('M12,405 C20,330 24,288 32,246 C28,222 10,204 -5,194 V166 C18,178 36,192 48,210 C54,190 68,170 92,156 L102,170 C82,182 72,204 70,236 C66,290 64,345 76,405Z',F(gh('#8a3a7a','#4a1f5a')),k25(3.2))+L('M36,390 C40,340 42,300 48,262 M54,380 C54,340 56,310 58,280',w?A25.k:'#c86ab0',2.4)
 +LI25.map(([x,y,a],i)=>G(`translate(${x},${y}) rotate(${a})`,P('M0,18 C-22,4 -18,-22 0,-34 C18,-22 22,4 0,18Z',F([gv('#b4f04a','#12a85a'),gv('#5ae06a','#0a8a6a'),gv('#e6f04a','#4ac04a')][i%3]),k25(2.8))+L('M0,12 V-20',w?A25.k:'#0a6a4a',1.8))).join('')
 +G('translate(66,186)',gn25(F,w))
 /* tulipany */
 +tu25(326,322,.86,-8,[gv('#ff9a4a','#ff2f5a'),gv('#ffd24a','#ff6a1f')],F)+tu25(388,268,.95,9,[gv('#d06aff','#7a1ee0'),gv('#ff8ad8','#c22bd6')],F)+tu25(356,296,1.06,2,[gv('#ff6a9a','#e01050'),gv('#ff9ab8','#ff2f7d')],F)
 +(m===1?wet25():'')}
/* krople farby spływające z mokrego papieru */
const wet25=()=>'<g class="wt25">'+rep(17,i=>{const x=14+i*23.3+(i*37%11-5),h=46+(i*53%70),c=[A25.f,A25.r,A25.o,A25.t,A25.z,A25.m,A25.n][i*3%7];return P(`M${f1(x-6)},404 V${400-h} C${f1(x-5)},${400-h-26} ${f1(x+5)},${400-h-26} ${f1(x+6)},${400-h} V404Z`,c,'opacity=".9"')+L(`M${f1(x)},${400-h} V${400-h-70-(i*29%60)}`,c,2.6,'opacity=".45"')}).toString()+'</g>';
/* ---- chmura: ciężka, gdy napiła się wody ---- */
const LO25=[[110,104,34],[150,74,40],[205,60,46],[262,72,42],[304,100,34],[252,112,36],[198,116,38],[146,114,34],[76,118,20],[336,118,20]];

const chm25=h=>{const c=h?gl(0,12,0,154,'#8a6aff','#4a2ad8','#241478'):gl(0,12,0,154,'#ffffff','#ffe6f6','#ff9ad8'),s=h?'#b8c8ff':'#ff6ab8';return LO25.map(([x,y,r])=>C(x,y,r+3,A25.k)).join('')+LO25.map(([x,y,r])=>C(x,y,r,c)).join('')+[[150,78,24,-60,1],[208,64,30,200,1],[264,78,25,60,-1],[108,108,18,-40,1],[306,104,18,40,-1],[200,122,18,120,-1]].map(([x,y,r,a,d])=>L(pth(spi(x,y,r,r*.18,a,a+d*420,30)),s,4.2,'opacity=".9"')).join('')+(h?rep(7,i=>P(`M${88+i*38},${146+(i%2)*6} c-7,10 -5,17 0,17 c5,0 7,-7 0,-17Z`,'#5ad0ff',k25(1.8))).toString():'')};
/* ---- wanienka widziana z góry ---- */
const W25=[22,356],wd25=(f)=>f.o?wo25(f.o,W25[0],W25[0],W25[1],undefined,.25)
 :f.w?R(22,22,356,356,gx(170,150,330,'#dcfff8','#7fe8ea','#2ab0d8'))+K('drift',L('M60,96 q30,-14 60,0 t60,0 M210,70 q26,-12 52,0 t52,0 M80,190 q34,-15 68,0 t68,0 M250,170 q24,-12 48,0 t48,0 M50,280 q30,-14 60,0 t60,0 M190,300 q32,-15 64,0 t64,0 M120,346 q26,-12 52,0 t52,0','#fff',4,'opacity=".75"'))+P('M22,22 H150 L22,170Z','#fff','opacity=".2"')
 :R(22,22,356,356,gd('#f6eefc','#cdbbe6'))+L('M22,60 L60,22 M22,150 L150,22 M250,378 L378,250 M340,378 L378,340','#fff',10,'opacity=".5"')+[[90,120,7],[250,90,5],[300,260,8],[150,300,6],[200,200,4],[330,150,4]].map(([x,y,r])=>EL(x,y,r*1.3,r,'#9ae4f0','opacity=".9"')).join('');
const tek25=f=>R(0,0,400,400,gd('#f0a060','#b04a4a','#6a2450'))+L('M0,6 H400 M0,394 H400 M6,0 V400 M394,0 V400','#ffd9a0',2,'opacity=".5"')+wd25(f)+R(22,22,356,356,'none',`stroke="${A25.k}" stroke-width="5"`)+L('M27,378 V27 H378',A25.k,5,'opacity=".28"')
 +[[11,11],[389,11],[11,389],[389,389]].map(([x,y])=>G(`translate(${x},${y})`,rot(8,()=>P('M-2.6,0 L0,-9 L2.6,0Z','#ffd23e'))+C(0,0,3.4,'#ffd23e',k25(1.2)))).join('');
/* ---- rama okna z kotem ---- */
const LK25='M58,346 V176 C58,96 118,58 200,34 C282,58 342,96 342,176 V346Z';
const ka25=(x,y,s,k=0)=>G(`translate(${x},${y}) scale(${s})`,(k%2?C(0,0,17,'#fff8e6')+rot(4,()=>P('M0,-3 C-7,-8 -7,-15 0,-18 C7,-15 7,-8 0,-3Z','#1478e8'))+C(0,0,3.6,'#ff4f5a'):C(0,0,17,'#fff8e6')+rot(8,i=>P('M0,-2 C-4,-8 -4,-13 0,-17 C4,-13 4,-8 0,-2Z',i%2?'#00b4b8':'#ff4f5a'))+C(0,0,3,'#2b2be0')));
const kot25=(x,y,s)=>G(`translate(${x},${y}) scale(${s})`,K('ogo25',L('M34,-6 C70,-2 78,-34 60,-46 C52,-52 46,-44 52,-38',A25.k,17)+L('M34,-6 C70,-2 78,-34 60,-46 C52,-52 46,-44 52,-38','#ff9a3a',11))+P('M-34,2 C-44,-40 -24,-70 -2,-74 C24,-76 46,-44 42,2Z',gv('#ffb84a','#ff7a2a'),k25(3.4))+P('M-26,-92 L-30,-120 L-10,-108 C-4,-110 4,-110 10,-108 L30,-120 L27,-92 C28,-74 16,-64 0,-64 C-16,-64 -28,-74 -26,-92Z',gv('#ffc05a','#ff8a2e'),k25(3.4))+L('M-8,-106 V-94 M0,-108 V-92 M8,-106 V-94 M-24,-44 C-14,-40 -8,-40 0,-42 M-30,-26 C-18,-20 -8,-20 2,-22 M40,-30 C30,-26 22,-26 14,-28','#c84a1a',4));
const ram25=()=>P(`M0,0H400V400H0Z ${LK25}`,gv('#ff5a8a','#d81e6a','#8a1258'),'fill-rule="evenodd"')+rep(9,i=>rep(9,j=>{const x=24+i*44,y=24+j*44,u=Math.abs(x-200),ins=y>20&&y<352&&u<142+22&&(y>150||u<(y-10)*1.15+16);return ins?'':C(x,y,2.6,'#ffd23e','opacity=".7"')})).toString().replace(/,/g,m=>m)
 +P(LK25,'none',`stroke="${A25.k}" stroke-width="22"`)+P(LK25,'none','stroke="#fff8e6" stroke-width="16"')+P(LK25,'none','stroke="#1478e8" stroke-width="16" stroke-dasharray="7 15"')+P(LK25,'none',`stroke="#ff4f5a" stroke-width="5" stroke-dasharray="5 17" stroke-dashoffset="-1"`)
 +R(34,342,332,26,gv('#fff8e6','#ffd0a0'),k25(3.2))+R(-6,372,412,34,gh('#8a2a5a','#5a1a4a'),k25(3))+ka25(20,389,.7)+ka25(380,389,.7);
/* ---- pracownia ---- */
const pap25=(s,x,y,a,h=46)=>G(`translate(${x},${y}) rotate(${a})`,L(`M0,-8 V2`,A25.k,4)+`<svg x="-18" y="0" width="36" height="${h}" viewBox="-78 -100 156 200" preserveAspectRatio="none">${R(-200,-200,400,400,A25.l)}${wz25(s,1.6)}</svg>`+R(-18,0,36,h,'none',k25(2.2)));
const slj25=(x,y,c)=>G(`translate(${x},${y})`,P('M-13,0 C-17,-12 -16,-24 -10,-30 H10 C16,-24 17,-12 13,0Z',gh('#fff8e6','#e0c8f0'),k25(2.4))+EL(0,-30,10.5,3.6,c,k25(2.2))+P('M-14.500,-10 C-6,-14 6,-6 14.500,-11 L13,0 H-13Z',c));
const izb25=f=>R(0,0,400,400,gv('#ff7a9a','#e02a78','#9a1460'))+rep(8,i=>rep(5,j=>i>2&&i<6&&j?'':C(25+i*50+(j%2)*25,18+j*44,2.4,'#ffd23e','opacity=".65"'))).toString()
 /* okno */
 +`<svg x="126" y="36" width="148" height="176" viewBox="28 8 344 392" preserveAspectRatio="xMidYMid slice"><defs><clipPath id="c25o"><path d="${LK25}"/></clipPath></defs><g clip-path="url(#c25o)">${f.ok?R(0,0,400,400,gv('#ffe27a','#ff9a5a'))+rep(7,i=>rep(8,j=>G(`translate(${72+i*43},${60+j*43})`,rot(8,()=>P('M-5,-8 L0,-21 L5,-8Z','#a83a4a'))+C(0,0,8,'none','stroke="#a83a4a" stroke-width="5"')))).toString():pej25(0).replace(/ class="[^"]*"/g,'')+(f.ch?'':chm25(0))}</g>${P(LK25,'none',`stroke="${A25.k}" stroke-width="26"`)}${P(LK25,'none','stroke="#fff8e6" stroke-width="16"')}${P(LK25,'none','stroke="#1478e8" stroke-width="16" stroke-dasharray="8 14"')}${R(20,344,360,26,'#fff8e6',k25(6))}</svg>`
 /* sznur z odbitkami */
 +L('M-4,54 C40,72 86,70 124,52 M276,52 C314,70 360,72 404,54',A25.k,3)+pap25('kf',26,66,-3)+pap25('kn',76,68,3)+pap25('kfn',322,68,-3)+pap25('ks',374,66,4)
 /* pas kafli */
 +R(0,224,400,38,'#0a5ad0',k25(3))+rep(11,i=>ka25(19+i*36.5,243,.92,i)).toString()
 /* stół */
 +R(-6,262,412,144,gv('#c86a4a','#7a2a4a'),k25(3.4))+L('M0,292 H400 M0,330 H400 M0,372 H400','#5a1a3a',2,'opacity=".45"')
 /* wanienka z ukosa */
 +P('M116,288 H284 L312,372 H88Z',gv('#f0a060','#a0404a'),k25(3.4))+P('M126,296 H274 L296,362 H104Z',A25.k)
 +`<svg x="104" y="297" width="192" height="64" viewBox="0 0 192 64"><defs><clipPath id="c25w"><path d="M23,0 H169 L190,64 H2Z"/></clipPath></defs><g clip-path="url(#c25w)">${f.o?G('translate(96,32) scale(.5,.19)',R(-200,-200,400,400,A25.l)+wz25(f.o,1.6)):f.w?R(0,0,192,64,gv('#d8fff8','#4cc8e6'))+L('M30,18 q12,-6 24,0 t24,0 M90,38 q14,-7 28,0 t28,0 M40,52 q10,-5 20,0 t20,0','#fff',3,'opacity=".8"'):R(0,0,192,64,gv('#f6eefc','#cdbbe6'))}</g></svg>`
 /* książka na podpórce */
 +P('M22,356 L78,300 M78,356 L22,300','none',k25(8))+P('M22,356 L78,300 M78,356 L22,300','none',k25(4,'#ffb400'))+G('translate(50,304)',P('M0,4 C-14,-8 -34,-8 -46,-2 V-44 C-34,-50 -14,-50 0,-38 C14,-50 34,-50 46,-44 V-2 C34,-8 14,-8 0,4Z','#fff8e6',k25(3))+L('M0,4 V-38',A25.k,2.4)+[[-36,-41,'kfn'],[-36,-23,'k'],[12,-41,'kfns'],[12,-23,'kf']].map(([x,y,s])=>`<svg x="${x+3}" y="${y}" width="20" height="15" viewBox="-130 -98 260 196">${R(-200,-200,400,400,A25.l)}${wz25(s,3)}</svg>`+R(x+3,y,20,15,'none',k25(1.2))).join(''))
 /* farby i pędzle */
 +L('M346,306 L334,272 M354,306 L360,266',A25.k,6)+L('M346,306 L334,272 M354,306 L360,266','#ffd08a',3)+P('M334,272 l-8,-15 l12,3Z M360,266 l-2,-17 l9,11Z','#5a2a3a',k25(2))+slj25(332,330,A25.r)+slj25(368,328,A25.o)+slj25(350,362,A25.t)+slj25(384,360,A25.f);
/* ---- księga z odbitkami ---- */
const KS25=[['kfn',38,76],['k',38,212],['kfns',222,76],['kf',222,212]];
/* znak czynności, od której powstał wzór: kropla, fala, gniazdo albo słońce */
const zn25=(k,x,y,s)=>G(`translate(${x},${y}) scale(${s})`,C(0,0,19,k==='s'?'#ffd23e':'#fff8e6',k25(3))+({k:P('M0,-13 C5,-5 9,-1 9,4 A9,9 0 0 1 -9,4 C-9,-1 -5,-5 0,-13Z','#ff2f7d',k25(2)),f:L('M-13,6 c9,0 14,-9 23,-9 c-6,2 -6,8 1,9','#1478e8',4),n:L(pth(spi(0,0,12,2,0,640,40)),'#a04a1a',3.4),s:rot(8,()=>L('M0,-9 V-14',A25.k,3))+C(0,0,6.5,'#ff6a1f',k25(2))})[k]);
const ksi25=()=>R(0,0,400,400,gv('#8a2a6a','#4a1258'))+rep(9,i=>rep(9,j=>G(`translate(${i*50},${j*50+(i%2)*25})`,P('M0,-17 L11,0 L0,17 L-11,0Z','#b03a7a','opacity=".5"')))).toString()
 +P('M8,54 H392 V362 H8Z',gd('#ff5a4a','#b0144a'),k25(4))+P('M14,60 H386 V356 H14Z','none','stroke="#ffd23e" stroke-width="3"')
 +P('M200,64 C160,50 60,50 20,58 V346 C60,338 160,338 200,352Z',gh('#fff8e6',['#fff3d8',.8],'#e8d0a8'),k25(3))+P('M200,64 C240,50 340,50 380,58 V346 C340,338 240,338 200,352Z',gh('#e8d0a8',['#fff3d8',.2],'#fff8e6'),k25(3))+L('M200,66 V350',A25.k,3)
 +KS25.map(([s,x,y],i)=>(s==='kfns'?R(x-9,y-9,158,138,gd('#ffe27a','#ffb400','#ff8a1f'),k25(2.4)):R(x-6,y-6,152,132,'none',`stroke="${['#00a8b0','#ff4f5a','','#2b2be0'][i]}" stroke-width="2.6"`))+`<svg x="${x}" y="${y}" width="140" height="120" viewBox="-200 -171.4 400 342.8">${R(-200,-200,400,400,A25.l)}${wz25(s,.6)}</svg>`+R(x,y,140,120,'none',k25(3))+zn25(s.at(-1),x+136,y+116,.92)).join('');
/* ---- zbliżenia ---- */
const mo25=(m,p)=>{const w=m===1||m===2;return m===3?wo25(p,0,0,400,'-54 82 108 108',.2)+R(0,0,400,400,'#1238c8','opacity=".3"')+fa25('#fff',7):R(0,0,400,400,w?A25.w:gv('#22f0d8','#12a0e8','#2440d0'))+(w?'':K('drift',rep(8,i=>EL(60+(i*137%300),20+i*50,46,6,'#d8fff8','opacity=".35"')).toString()))+fa25(A25.k,w?6:10)+(w?'':fa25('#e8fff8',4.6))+(m===1?wet25():'')};
const fa25=(c,w)=>rep(8,i=>L(gf25(25+i*50,1),c,w)+L(gf25(50+i*50,-1),c,w)).toString();
/* gniazdo: trzy splecione gałązki zwijają się ku środkowi */
const sp25=(c,w,n=3)=>rep(n,i=>L(pth(spi(200,200,190,46,i*360/n,i*360/n+560,110)),c,w)).toString();
const gz25=(m,p)=>{const w=m===1||m===2,F=w?()=>A25.w:c=>c,e=[[176,184,-24],[226,178,20],[204,226,4]].map(([x,y,a],i)=>G(`translate(${x},${y}) rotate(${a})`,EL(0,0,25,33,F(gj('#4ae0dc',.12,.14)),k25(4))+[[-8,-10],[9,2],[-3,14],[6,-18]].map(([u,v])=>C(u,v,2.6,w?A25.k:'#1a7a9a')).join(''))).join('');
 return(m===3?wo25(p,0,0,400,'-172 -52 76 76',.2):R(0,0,400,400,w?A25.w:gv('#5ae06a','#0a8a6a')))+(m===3?'':rep(14,i=>{const[x,y]=pm(214+(i%3)*16,i*25.7);return G(`translate(${f1(200+x)},${f1(200+y)}) rotate(${f1(i*25.7+20)})`,P('M0,40 C-34,14 -30,-30 0,-50 C30,-30 34,14 0,40Z',F([gv('#b4f04a','#12a85a'),gv('#e6f04a','#4ac04a')][i%2]),k25(3.6))+L('M0,30 V-34',w?A25.k:'#0a6a4a',3))}).toString()+C(200,200,188,F('#7a3a2a'),k25(5)))+'<g class="sp25" style="transform-origin:200px 200px">'+(m===3?sp25('#fff8e6',6):sp25(A25.k,w?6:26)+(w?'':sp25('#e8964a',17)+sp25('#ffd08a',5)))+'</g>'+(m===3?'':C(200,200,62,F('#4a1f4a'),k25(4))+e)+(m===1?wet25():'')};
const so25=(m,p)=>{const w=m===1||m===2,F=w?()=>A25.w:c=>c;return(m===3?wo25(p,0,0,400,'-100 -100 200 200',.12):R(0,0,400,400,w?A25.w:gv('#c22be0','#ff3f8e','#ff9a3a')))+(m===0?C(200,200,280,'url(#glow)'):'')+G('translate(200,200) scale(2)',m===3?'':K('spinslow',sl25(F)))+(m===1?wet25():'')};
/* ---- widoki ---- */
const HS25={s:{r:[100,100,200,200],to:'eb_s',n:'słońce'},n:{r:[28,148,76,76],to:'eb_n',n:'gniazdo'},f:{r:[146,282,108,108],to:'eb_f',n:'morze'}};
V.eb_w={name:'pracownia',hs:f=>[...(f.ok?[]:[{r:[126,44,148,148],to:'eb_o',n:'okno'}]),{r:[106,260,188,118],to:'eb_t',n:'wanienka'},{r:[4,252,94,94],to:'eb_b',n:'książka'}],draw:izb25};
V.eb_o={name:'okno',out:'eb_w',peel:{top:'eb_r',under:'eb_l1',set:'ok'},draw:f=>V.eb_l1.draw(f)+ram25()+kot25(284,344,.8)};
V.eb_r={cut:1,name:'rama okna',out:'eb_w',draw:()=>ram25()+kot25(284,344,.8)};
V.eb_l1={name:'morze o zachodzie, nad nim chmura',peel:{top:'eb_c',under:'eb_l',set:'ch',if:f=>!f.m&&!f.c},draw:f=>pej25(0)+chm25(0)};
V.eb_l={name:'krajobraz',hs:f=>[HS25.s,HS25.n,HS25.f],draw:f=>pej25(f.m||0,f.p)};
V.eb_c={cut:1,name:'chmura',draw:f=>K('bobb',chm25(f.c))};
V.eb_t={name:'wanienka',out:'eb_w',draw:tek25};
V.eb_b={name:'książka',out:'eb_w',hs:()=>KS25.map(([s,x,y],i)=>({r:[x+10,y,120,120],to:'eb_b'+i,n:'odbitka',sq:1})),draw:ksi25};
KS25.forEach(([s],i)=>{V['eb_b'+i]={name:'odbitka',out:'eb_b',draw:()=>R(0,0,400,400,gd('#fff8e6','#f0dcb8'))+(s==='kfns'?R(12,12,376,376,gd('#ffe27a','#ffb400','#ff8a1f'),k25(3)):'')+wo25(s,24,24,352,undefined,.25)+R(24,24,352,352,'none',k25(4))+zn25(s.at(-1),358,358,1.6)}});
V.eb_f={name:'fale',out:'eb_l',draw:f=>mo25(f.m||0,f.p)};
V.eb_n={name:'gniazdo',out:'eb_l',draw:f=>gz25(f.m||0,f.p)};
V.eb_s={name:'słońce',out:'eb_l',draw:f=>so25(f.m||0,f.p)};
/* ---- mandala: ta sama farba i te same ruchy, tylko w kole ---- */
const M25=(()=>{const T='#00c8c8',G='#2b2be0',Z='#ffb400',R='#ff2f7d',K='#fff3d0',F='#8a1ee0',O='#ff6a1f',Y='#ffd23e',B='#3a6bff',V='#c22bd6',p=(...L)=>L.map(([c,r])=>({k:'k',x:0,y:0,r,c})),w=(m,R,o,...L)=>L.map(([c,r])=>({k:'W',m,R,o,r,c}));
 return[...w(12,70,0,[T,30]),...w(12,160,.5,[F,44],[V,26]),...w(24,260,0,[B,36],[G,22]),...w(24,360,.5,[F,44],[T,24]),...w(36,460,0,[G,42],[V,24]),...w(36,560,.5,[T,44],[B,26]),...p([T,130],[G,110],[Z,100],[R,120],[K,60],[F,100],[O,80],[Y,60]),...w(12,218,0,[K,30],[R,24],[Y,15],[G,6]),...p([T,60],[G,50],[K,34],[R,34],[Z,18]),{k:'p',m:12,r0:110,r1:460,z:-74,l:9},{k:'p',m:12,o:.5,r0:18,r1:470,z:96,l:12}]})();
const F25={},fu25=e=>F25[e]||(F25[e]=ebSvg(F25.m||(F25.m=ebRob(M25,{n:12,L:[]},4)),e));
FULL[20]=(ln,_,m)=>(ln?`<clipPath id="c25l"><circle r="402"/></clipPath>`:R(-406,-406,812,812,'#1a0f5c'))+`<g ${ln?'clip-path="url(#c25l)"':''}>${fu25(m?1.3:ln?.7:.18)}</g>`;

/* ================= ruch ================= */
/* płótno nad całą planszą (jednostki jak na planszy) i płótno na wodzie w wanience (środek wzoru w 0,0) */
const plt25=(z=1.5)=>{$('#plt')?.remove();const c=document.createElement('canvas'),W=Math.round(Math.min(devicePixelRatio||1,z)*board.clientWidth/2)*2,q=W/UN;c.id='plt';c.width=c.height=W;c.style.cssText='position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:8;will-change:transform';board.append(c);const g=ebPl(c);g.scale(q,q);return{c,g}};
const wpl25=t=>{const w=t.el.querySelector('.win'),c=document.createElement('canvas');c.width=c.height=Math.max(280,Math.round(Math.min(1.6,devicePixelRatio||1)*w.clientWidth*.8775));c.style.cssText='position:absolute;left:6.125%;top:6.125%;width:87.75%;height:87.75%;pointer-events:none;will-change:transform';w.append(c);const g=ebPl(c),k=c.width/394.4;g.setTransform(k,0,0,k,c.width/2,c.width/2);return{c,g,rys:M=>{g.fillStyle=A25.l;g.fillRect(-200,-200,400,400);ebRys(g,M)}}};
/* stary obraz kafla t leży jeszcze na nowym i znika według klatek kf */
const zm25=async(t,ms,kf,e='linear')=>{const o=t.el.querySelector('.win').cloneNode(true);paint(t);const n=t.el.querySelector('.win');n.after(o);o.style.pointerEvents='none';await anim(o,kf,ms,e);o.remove()};
const kr25=(g,x,y,r,c,s=1)=>{g.fillStyle=c;g.beginPath();g.moveTo(x,y-r*1.9*s);g.bezierCurveTo(x+r*.5,y-r*.8,x+r,y-r*.4,x+r,y+r*.1);g.arc(x,y+r*.1,r,0,Math.PI);g.bezierCurveTo(x-r,y-r*.4,x-r*.5,y-r*.8,x,y-r*1.9*s);g.fill()};
/* chmura c wypija wodę z wanienki b */
const pij25=async(c,b)=>{const q=S,{c:pl,g}=plt25(),r=rng(8),[bx,by]=bp(b.slot,0,0),[cx,cy]=bp(c.over??c.slot,200,96),N=90,D=Array.from({length:N},(_,i)=>({x:bx+40+r()*320,y:by+40+r()*320,t:i/N*1900+r()*160,r:3+r()*4.5,a:r()*6.3,k:r()<.3?'#ffffff':r()<.5?'#5ad8f0':'#2fa8e0'}));S.f.c=1;S.f.w=0;noise(2.4,260,1500,.12);for(let i=0;i<9;i++)note(deg(i,2),.15+i*.24,.5,.05,'sine');
 const a=zm25(b,2300,[{opacity:1},{opacity:1,offset:.15},{opacity:0}]),d=sleep(500).then(()=>zm25(c,1700,[{opacity:1},{opacity:0}]));
 await tween(2700,u=>{const t=u*2700;g.clearRect(0,0,UN,UN);D.forEach(p=>{const v=(t-p.t)/650;if(v<0||v>1)return;const e=v*v*(3-2*v),X=p.x+(cx+(p.x-cx)*.42-p.x)*e+Math.sin(p.a+v*7)*8*(1-e),Y=p.y+(cy+26-p.y)*e;g.globalAlpha=v>.8?(1-v)*5:Math.min(1,v*6);kr25(g,X,Y,p.r*(1-.35*e),p.k)});g.globalAlpha=1});
 pl.remove();if(S!==q)return;await Promise.all([a,d]);sfx('thud');await puls(c.el,[{scale:'1'},{scale:'1.05'},{scale:'1'}],420)};
/* z ciężkiej chmury c pada na obraz l: farba spływa z papieru od góry do dołu */
const dez25=async(c,l)=>{const q=S,{c:pl,g}=plt25(),r=rng(21),[cx,cy]=bp(c.over??c.slot,0,0),[lx,ly]=bp(l.slot,0,0),sam=(c.over??c.slot)===l.slot,N=300,K=13,ks=[A25.f,A25.r,A25.o,A25.t,A25.z,A25.m,A25.n];
 const D=Array.from({length:N},(_,i)=>({x:cx+66+r()*268,t:i/N*2900,e:sam?ly+190+r()*205:ly+20+r()*370,l:16+r()*16})),Z=Array.from({length:34},(_,i)=>({x:lx+8+i*11.6+r()*5,t:500+r()*900,v:130+r()*150,w:4+r()*8,n:50+r()*130,c:ks[r()*7|0]}));
 S.f.c=0;S.f.m=1;delete S.f.p;noise(3.4,2600,1700,.07);for(let i=0;i<22;i++)note(deg(7-i%5+(i*3%4),2),.2+i*.13,.16,.022,'sine');
 const J=Array.from({length:K},()=>r()*.24),kf=Array.from({length:9},(_,k)=>{const u=k/8;return{clipPath:`polygon(${J.map((j,i)=>`${(i/(K-1)*100).toFixed(1)}% ${Math.max(0,Math.min(100,(u*1.26-j)*100)).toFixed(1)}%`).join(',')},100% 101%,0% 101%)`}});
 const a=sleep(450).then(()=>S===q&&zm25(l,2500,kf)),d=sleep(1700).then(()=>S===q&&zm25(c,1300,[{opacity:1},{opacity:0}]));
 await tween(3500,u=>{const t=u*3500;g.clearRect(0,0,UN,UN);g.lineCap='round';Z.forEach(z=>{const v=(t-z.t)/1000;if(v<0)return;const h=v*z.v*(1+v*.55),y0=ly+Math.max(6,h-z.n);if(y0>ly+390)return;g.globalAlpha=t>2900?Math.max(0,1-(t-2900)/500):.9;g.strokeStyle=z.c;g.lineWidth=z.w;g.beginPath();g.moveTo(z.x,y0);g.lineTo(z.x,Math.min(ly+394,ly+h));g.stroke()});
  g.strokeStyle='#4ac4ff';D.forEach(p=>{const s=cy+150,y=s+(t-p.t)*.95;if(t<p.t||y-p.l>p.e)return;g.globalAlpha=.9;g.lineWidth=2.6;g.beginPath();g.moveTo(p.x,Math.max(s,y-p.l));g.lineTo(p.x,Math.min(p.e,y));g.stroke();if(y>p.e-8){g.lineWidth=1.8;g.beginPath();g.ellipse(p.x,p.e,8,3,0,0,7);g.stroke()}});g.globalAlpha=1});
 pl.remove();await Promise.all([a,d])};
/* z mokrego obrazu l farba kapie do wanienki b: każda kropla rozpycha poprzednie */
const kap25=async(l,b)=>{const q=S,{c:pl,g}=plt25(),w=wpl25(b),E=O25.k.map((o,i)=>({o,t:460+i*25,d:300})),[lx,ly]=bp(l.slot,0,400),[bx,by]=bp(b.slot,200,200),P0=440,T9=E.at(-1).t+400;const wt=l.el.querySelector('.wt25');if(wt)anim(wt,[{opacity:1},{opacity:1,offset:.55},{opacity:0}],T9,'linear');
 w.rys({n:1,L:[]});const M=await ebGraj({n:1,L:[]},E,-1,(M,t)=>{w.rys(M);g.clearRect(0,0,UN,UN);E.forEach(({o,t:s})=>{const v=(t-s+P0)/P0;if(v<0||v>1||Math.abs(o.x)>196||Math.abs(o.y)>196)return;const x=bx+o.x*.89,y1=by+o.y*.89,y0=ly-6,e=v*v;kr25(g,x,y0+(y1-y0)*e,4+o.r*.12*(1-v*.3),o.c,1+v*.7)})},i=>{if(i%15===0)note(deg(i/15|0,2),0,.9,.09,'sine');else if(i%3===0)note(deg((i*7)%12,3),0,.12,.018,'sine')},()=>S===q);
 pl.remove();if(!M||S!==q)return;S.f.o='k';S.f.m=2;paint(b);paint(l);sfx('chime')};
/* arkusz a z rysunkiem n leży na wodzie b: linie rysunku ciągną farbę */
const nar25=async(n,a,b)=>{const q=S,w=wpl25(b);w.rys(wod25(S.f.o));a.el.classList.add('mul');a.el.style.opacity=.62;const art=a.el.querySelector('.art'),O=O25[n],E=[];let t=250;
 if(n==='f'){O.forEach(o=>{E.push({o,t,d:1350});t+=1450});noise(1.5,260,900,.2);setTimeout(()=>S===q&&noise(1.5,900,260,.2),1450/FAST);anim(art,[{transform:'none'},{transform:'translateX(7%)',offset:.46},{transform:'translateX(7%)',offset:.5},{transform:'translateX(-7%)',offset:.95},{transform:'none'}],3300,'ease-in-out');for(let i=0;i<8;i++)note(deg(i<4?i:7-i,2),.2+i*.34,.7,.07)}
 if(n==='n'){O.forEach(o=>{E.push({o,t,d:2300});t+=2400});noise(2.4,300,1100,.14);const s=a.el.querySelector('.sp25');if(s)anim(s,[{transform:'none'},{transform:'rotate(252deg)'}],2700,'ease-in-out');for(let i=0;i<14;i++)note(deg(i%7+(i>6?1:0),2),.2+i*.15,.4,.06,'sine')}
 if(n==='s'){O.forEach((o,i)=>{const r=o.k==='k';E.push({o,t,d:r?420:2000});t+=r?250:2100;if(i===5)t+=260});anim(art,[{transform:'none'},{transform:'scale(1.06)',offset:.4},{transform:'none'}],4000,'ease-in-out')}
 const M=await ebGraj(ebCz(wod25(S.f.o),.5),E,-.5,M=>w.rys(M),i=>{if(n==='s')i<6?note(deg(i,2),0,1.1,.1):(noise(1.8,400,1800,.12),[0,2,4,6,7,9].forEach((d,k)=>note(deg(d,1),k*.2,1.6,.08)))},()=>S===q);
 if(!M||S!==q)return;S.f.o+=n;paint(b);await sleep(250);a.el.classList.remove('mul');a.el.style.opacity='';sfx('match')};
/* papier a położony na wodzie b zabiera cały wzór */
const odb25=async(a,b)=>{const q=S,p=S.f.o;await sleep(150);noise(.5,500,240,.14);const o=a.el.querySelector('.win').cloneNode(true);S.f.p=p;S.f.m=3;S.f.o='';S.f.w=1;paint(a);const n=a.el.querySelector('.win');n.before(o);n.style.zIndex=2;[...p].forEach((_,i)=>note(deg(i*2,1),i*.22,1.6,.1));
 await anim(n,[{clipPath:'circle(0% at 50% 50%)'},{clipPath:'circle(74% at 50% 50%)'}],1700,'ease-in-out');o.remove();n.getAnimations().forEach(x=>x.cancel());n.style.zIndex='';paint(b);if(S!==q)return;await sleep(250);
 if(p==='kfns'){a.over=undefined;place(a);await sleep(450);a.el.classList.remove('top');sfx('lit');const g=nsG(),[x,y]=bp(a.slot,200,200);g.innerHTML=C(x,y,260,'url(#glow)');anim(g,[{opacity:0},{opacity:1,offset:.4},{opacity:0}],1900).then(()=>g.remove());await sleep(1300);if(S===q)await finishM(a.slot)}};
/* cała mandala maluje się na planszy: wianki kropli, pierścienie, a na koniec pociągnięcia do środka i na zewnątrz */
const mal25=async slot=>{const q=S,{c,g}=plt25(1.4),[x,y]=bp(slot,200,200),E=[];let t=0;M25.forEach((o,i)=>{const p=o.k==='p',d=p?1900:560;E.push({o,t,d});t+=p?1950:i<11?135:i<19?190:210;if(M25[i+1]?.k==='p'&&!p)t+=480});
 const rys=M=>{g.save();if(M.L.length>3)ebKli(g,M,'#1a0f5c');else{g.translate(406,406);g.fillStyle='#1a0f5c';g.fillRect(-406,-406,812,812);ebRys(g,M)}g.restore()};rys({n:12,L:[]});sfx('lit');await anim(c,[{clipPath:`circle(0px at ${x/UN*100}% ${y/UN*100}%)`},{clipPath:`circle(150% at ${x/UN*100}% ${y/UN*100}%)`}],900);if(S!==q)return c;c.getAnimations().forEach(a=>a.cancel());
 /* kafle pod płótnem i tak są zasłonięte, więc niech przeglądarka ich nie maluje */S.t.forEach(t=>t.el.style.visibility='hidden');
 await ebGraj({n:12,L:[]},E,-1,rys,i=>{const o=M25[i];if(o.k==='p'){noise(1.8,i%2?300:1600,i%2?1900:320,.13);[0,2,4,5,7,9,11].forEach((d,k)=>note(deg(i%2?d:11-d,2),k*.17,1.8,.07,'sine'))}else{note(deg(o.k==='W'?[0,2,3,4,5,7,8,9,10,11,12,4,5,7,9][i]??i%12:i%9,o.k==='W'?2:1),0,1.3,o.k==='W'?.06:.11,o.k==='W'?'sine':'triangle')}},()=>S===q);
 return c};
/* ---- najbliższy ruch i podpowiedzi ---- */
const NX25={f:'eb_f',n:'eb_n',s:'eb_s'},ok25=o=>'kfns'.startsWith(o||'');
/* kafel z widokiem va ma stanąć nad kaflem z widokiem vb: najkrótsza droga, na której żaden kafel nie wpada po drodze w inny
   (lekka chmura położona na obrazie wróciłaby na niebo) */
const nad25=(va,vb)=>{let A,B;for(const a of pick(va))for(const b of pick(vb))if(a!==b&&!A){A=a;B=b}if(!A)return null;const n=nav(A,va)||nav(B,vb);if(n)return n;
 const zl=(t,o)=>o&&(joinOf(t,o)||lv().rules.some(r=>r.stack&&r.a===t.view&&r.b===o.view&&(!r.if||r.if(S.f,t,o)))),ok=s=>[0,1].some(i=>s[i]===A&&s[i+2]===B);let Q=[[[0,1,2,3].map(at),null]];
 for(let k=0;k<4;k++){const N=[];for(const[s,m]of Q)for(let i=0;i<4;i++)if(s[i])for(let j=0;j<4;j++)if(i!==j&&!zl(s[i],s[j])){const q=[...s];q[i]=s[j];q[j]=s[i];const w=m||{t:s[i],slot:j};if(ok(q))return w;N.push([q,w])}Q=N}return null};
const plan25=()=>{const f=S.f;if(f.c)return nad25('eb_c','eb_l');if(f.m===1)return nad25('eb_l','eb_t');if(f.m===2){const n='kfns'[f.o.length];return ok25(f.o)&&n?toPair(NX25[n],'eb_t'):toPair('eb_l','eb_t')}return nad25('eb_c','eb_t')};
const hin25=f=>f.m===3?'Ta odbitka ma inny wzór niż złota karta w książce. Chmura może wypić wodę i jeszcze raz spłukać farbę z papieru.':f.c?'Chmura napiła się i zrobiła się ciężka. Ustaw ją nad obrazem albo odłóż na jego niebo.':f.m===1?'Deszcz rozpuścił farbę i teraz kapie z papieru. Podstaw pod obraz pustą wanienkę.'
 :!f.m?'Chmura jest lekka i sucha. Woda czeka w pracowni, trzeba tylko ustawić chmurę nad nią.':!ok25(f.o)?'Kolejność miała znaczenie i ten wzór już nie dojdzie do złotej karty. Odbij go na papierze i zacznij od nowa: chmura znów spłucze farbę.'
 :f.o==='kfns'?'Na wodzie pływa wzór ze złotej karty. Połóż na niej cały obraz.':'W książce każdy wzór powstał z poprzedniego: same krople, potem fale, potem gniazdo, na końcu słońce. Te same kształty są na obrazie. Przybliż właściwy i połóż go na wodzie.';
CH[24]={n:'Farby na wodzie',m:1,lb:'.bobb,.drift',e:'g',bg:'#c2185b',sc:[0,1,4,5,7,8,10,12],base:174.6,t:[['eb_w',2]],f:{w:1},card:()=>mandCard(24),mal:mal25,init:()=>{setTimeout(()=>{wod25('k');setTimeout(()=>wod25('kf'),400)},900)},
 rules:[
 {a:'eb_c',b:'eb_t',dir:'v',mute:1,if:f=>!f.c&&f.w,st:2,run:pij25},
 {stack:1,mute:1,a:'eb_c',b:'eb_t',if:f=>!f.c&&f.w,st:2,run:pij25},
 {a:'eb_c',b:'eb_l',dir:'v',mute:1,if:f=>f.c,st:3,run:dez25},
 {stack:1,mute:1,a:'eb_c',b:'eb_l',if:f=>f.c,st:3,run:dez25},
 {a:'eb_l',b:'eb_t',dir:'v',mute:1,if:f=>f.m===1,st:4,run:kap25},
 ...['f','n','s'].map((n,i)=>({stack:1,mute:1,a:NX25[n],b:'eb_t',if:f=>f.m===2&&f.o&&!f.o.includes(n),st:5+i,run:(a,b)=>nar25(n,a,b)})),
 {stack:1,mute:1,a:'eb_l',b:'eb_t',if:f=>f.m===2&&f.o,run:odb25}],
 steps:[
 {done:f=>f.ok||f.m,plan:()=>toPeel('eb_o'),h:'Za oknem pracowni ktoś namalował cały świat. Przybliż okno i zdejmij jego ramę.'},
 {done:f=>f.ch||f.m,plan:()=>toPeel('eb_l1'),h:'Chmura wisi przed obrazem, osobno. Można ją zdjąć z nieba.'},
 {done:f=>f.c||f.m,plan:plan25,h:hin25},
 {done:f=>f.m,plan:plan25,h:hin25},
 {done:f=>f.o,plan:plan25,h:hin25},
 {done:f=>/^kf/.test(f.o),plan:plan25,h:hin25},
 {done:f=>/^kfn/.test(f.o),plan:plan25,h:hin25},
 {done:f=>f.o==='kfns',plan:plan25,h:hin25},
 {done:f=>f.fin,plan:plan25,h:hin25}]};
