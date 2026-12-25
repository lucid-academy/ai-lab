/* ================= FINAŁ, część pierwsza: w każdym świecie słońce stoi w bramie ================= */
/* pierścienie pasują jeden w drugi tylko w dobranych przybliżeniach; jedno przybliżenie to 1.8 raza */
const SQ=1.8,SRAT={g:.72,n:.68,a:.625},SKID={g:'n',n:'a',a:'j'},SUP={n:'g',a:'n',j:'a'},SFLG={n:'gn',a:'na',j:'aj'},SOFF={g:0,n:1,a:-1,j:-2};
const SBASE=(()=>{const o={};let r=60.5;for(const x of 'gnaj'){o[x]=r*SQ**-SOFF[x];r*=SRAT[x]||1}return o})();
const sunR=(x,k)=>SBASE[x]*SQ**k;
/* słońca o promieniu 100; trzy pierwsze są pierścieniami z pustym środkiem */
const SUN={
 g:()=>ringN(40,i=>P('M-7.8,-87 Q-6.4,-94 0,-100 Q6.4,-94 7.8,-87Z',[gT,'#f7b72c',gC,'#f7b72c'][i%4],`stroke="${gB}" stroke-width="1.5" stroke-linejoin="round"`))+P(annulus(90,72),gB)+ringN(36,()=>P('M-5.4,-87 V-76.6 H4.4 V-84.6 H-1.6 V-80 H1.6','none',`stroke="${gT}" stroke-width="1.9"`))+C(0,0,73.4,'none','stroke="#f7b72c" stroke-width="2.8"')+C(0,0,89.4,'none',`stroke="${gC}" stroke-width="1.3"`),
 n:()=>P(annulus(100,68),nN)+C(0,0,98.4,'none',`stroke="${nY}" stroke-width="1.9"`)+ringN(28,i=>rune(i*5+2,0,-91,.5,nY,0,3.6))+C(0,0,76.4,'none',`stroke="${nI}" stroke-width="15"`)+C(0,0,84.4,'none',`stroke="${nY}" stroke-width="1.5"`)+ringN(14,()=>L('M-17.2,-76.4 C-9,-89 9,-64 17.2,-76.4',nT,5)+L('M-17.2,-76.4 C-9,-64 9,-89 17.2,-76.4',nG,3))+C(0,0,69,'none',`stroke="${nY}" stroke-width="2"`),
 a:()=>P(annulus(100,62.5),aB)+ringN(28,i=>P('M-8.2,-86.4 V-90 H-4.8 V-93.4 H-2 V-97.4 H2 V-93.4 H4.8 V-90 H8.2 V-86.4Z',i%2?aO:aT))+C(0,0,75,'none',`stroke="${aO}" stroke-width="20"`)+ringN(16,i=>jade(0,-75.4,7.9,i%2?aT:aR))+ringN(16,()=>P('M-3,-66.4 L0,-72 L3,-66.4Z',aR),11.25)+C(0,0,64.2,'none',`stroke="${aB}" stroke-width="3.4"`)+C(0,0,64.2,'none',`stroke="${aR}" stroke-width="1.6"`),
 j:()=>C(0,0,100,jI)+ringN(30,()=>C(0,-91,8.6,jI,`stroke="${jS}" stroke-width="1.5"`)+C(0,-91,4.2,'none',`stroke="${jS}" stroke-width="1.5"`))+C(0,0,82,jC,`stroke="${jK}" stroke-width="2"`)+ringN(16,i=>P('M0,-53 C-13,-62 -12,-79 0,-79 C12,-79 13,-62 0,-53Z',i%2?jV:jP,`stroke="${jK}" stroke-width="1.7"`))+C(0,0,51,jV,`stroke="${jK}" stroke-width="2"`)+ringN(24,i=>P('M-5,-37 Q0,-60 5,-37Z',i%2?jC:jG,`stroke="${jK}" stroke-width="1"`))+C(0,0,36,jG,`stroke="${jK}" stroke-width="2"`)+C(0,0,31,'url(#mir)',`stroke="${jK}" stroke-width="1.6"`)+P('M-19,10 L6,-24 L15,-22 L-14,20Z','#fff','opacity=".55"')};
/* słońce x o promieniu r razem ze wszystkim, co już w nim siedzi */
const sunA=(x,r,f)=>G(`scale(${(r/100).toFixed(4)})`,SUN[x]()+(SKID[x]&&f[SFLG[SKID[x]]]?sunA(SKID[x],100*SRAT[x],f):''));
const cabin=(x,y,s,c)=>G(`translate(${x},${y}) scale(${s})`,R(-22,-26,44,26,c,`stroke="${nN}" stroke-width="3"`)+P('M-30,-24 L0,-50 L30,-24Z','#f6f9ff',`stroke="${nN}" stroke-width="3" stroke-linejoin="round"`)+R(-14,-19,10,10,'#ffd45e',`stroke="${nN}" stroke-width="2"`)+R(5,-19,10,10,'#ffd45e',`stroke="${nN}" stroke-width="2"`)+rep(5,i=>L(`M${-18+i*9},-7 V-1`,nN,1.4)));
/* ktoś, kto wita słońce */
const greet=(x,y,s,c,k)=>G(`translate(${x},${y}) scale(${s})`,L('M-6,-26 L-17,-46 M6,-26 L17,-46',c,6)+P('M-9,0 L-8,-24 Q0,-34 8,-24 L9,0Z',c,`stroke="${nN}" stroke-width="2"`)+C(0,-37,7,'#f4c79a',`stroke="${nN}" stroke-width="2"`)+P('M-8,-38 Q0,-54 8,-38Z',k,`stroke="${nN}" stroke-width="2"`));
const glint2=(c,y0,n,w0,w1)=>rep(n,i=>{const w=w0+(w1-w0)*((i*7%5)/5+i/n*.5),y=y0+i*8;return L(`M${(200-w).toFixed(1)},${y} H${(200+w).toFixed(1)}`,c,3,`opacity="${(.85-i/n*.45).toFixed(2)}"`)});
const GATE={
 g:()=>R(0,0,400,400,'url(#gsky)')+rep(24,i=>G(`rotate(${i*15+7.5} 200 200)`,P('M198,200 L183,-130 H217 L202,200Z','#ffe2a0','opacity=".17"')))
  +P('M0,296 V262 Q34,246 64,266 T130,296Z','#8e2f7c')+P('M400,296 V254 Q356,242 326,268 T262,296Z','#74287e')+R(0,292,400,70,gv('#9a3f8c','#5a2f8c'))+rep(4,i=>L(rep(11,j=>`M${j*40-(i%2)*20},${304+i*15} q10,-7 20,0 q10,7 20,0 `),'#d06aa0',2))+glint2('#ffcf7a',297,7,10,44)
  +[[104,60,26,300],[270,60,26,300]].map(a=>column(...a)).join('')+[[20,40,52,324],[328,40,52,324]].map(a=>column(...a)).join('')
  +R(-4,-4,408,34,gC,`stroke="${gB}" stroke-width="3"`)+meander(0,4,400,20,gB,2.4)+R(-4,30,408,11,gO,`stroke="${gB}" stroke-width="2.4"`)+rep(20,i=>R(4+i*20,32,8,7,gB))
  +R(-4,356,408,48,'#ffdc9a',`stroke="${gB}" stroke-width="3"`)+L('M0,372 H400 M60,356 V372 M140,356 V372 M260,356 V372 M340,356 V372 M20,372 V400 M100,372 V400 M200,372 V400 M300,372 V400 M380,372 V400','#e8a85e',2)+trav(236,364,.92,1),
 n:()=>R(0,0,400,400,'url(#fnor)')+stars(63,46,'#fff',120)+G('translate(0,-46)',aurora(),'opacity=".55"')+C(200,206,150,'url(#glow)','opacity=".7"')
  +P('M-10,262 L50,204 L104,232 L150,212 L200,242 L252,214 L300,234 L356,196 L410,240 V270 H-10Z','#b08ae6')
  +P('M-20,276 V96 L38,38 L72,92 L98,74 L138,164 L160,190 L188,276Z','#4a66d0',`stroke="${nN}" stroke-width="3" stroke-linejoin="round"`)+P('M38,38 L72,92 L98,74 L138,164 L160,190 L188,276 H118 L92,176 L62,140Z','#3046a4')+P('M38,38 L6,70 L22,90 L36,74 L52,104 L62,84 L72,92Z M98,74 L84,104 L98,98 L106,120 L114,108Z','#f6f9ff')
  +P('M420,276 V72 L356,24 L322,84 L296,66 L260,160 L238,188 L212,276Z','#4458c4',`stroke="${nN}" stroke-width="3" stroke-linejoin="round"`)+P('M356,24 L322,84 L296,66 L260,160 L238,188 L212,276 H290 L306,170 L338,132Z','#5a88e4')+P('M356,24 L330,68 L344,80 L356,66 L370,96 L384,74 L396,84 L404,58Z M296,66 L278,112 L290,104 L300,122 L310,98Z','#f6f9ff')
  +R(0,272,400,80,gv('#2a90c4','#2458b4'))+rep(4,i=>L(rep(11,j=>`M${j*40-(i%2)*20},${286+i*15} q10,-6 20,0 q10,6 20,0 `),'#7cc8f0',2,'opacity=".8"'))+glint2('#ffe0a0',277,8,6,30)
  +P('M-10,348 Q70,322 176,344 T410,326 V410 H-10Z','#eef3ff',`stroke="${nN}" stroke-width="3"`)+L('M20,372 q40,-12 90,0 M220,366 q60,-14 120,-4 M90,392 q50,-8 100,0','#b4c4f4',3)
  +cabin(52,362,1.05,'#d6402c')+cabin(108,372,.86,'#f0a62c')+cabin(346,360,1.1,'#d6402c')+cabin(292,368,.82,'#1c9aa8')+greet(176,374,.8,'#1c9aa8','#d6402c')+greet(204,380,.92,'#d6402c','#f6f9ff')+greet(234,375,.76,'#f0a62c','#1f459a'),
 a:()=>R(0,0,400,400,'url(#asky)')+rep(6,i=>R(0,i*24,400,3,'#fff','opacity=".07"'))+ros('a',200,200,250,aO,.3,2)
  +P('M-10,330 V222 Q14,196 36,220 Q58,190 82,226 L96,330Z M410,330 V214 Q384,192 364,220 Q342,188 316,228 L304,330Z','#6a30a4')
  +R(0,318,400,90,gv('#aed23c','#3f9e4a'))+rep(5,i=>L(`M0,${334+i*15} H400`,'#3c8c3c',3,'stroke-dasharray="14 9"'))
  +P('M120,404 L158,352 H242 L280,404Z','#fff0cc',`stroke="${aB}" stroke-width="3"`)+R(128,124,144,190,'url(#adawn)')+rep(16,i=>G(`rotate(${i*22.5} 200 200)`,P('M198,200 L188,60 H212 L202,200Z','#fff','opacity=".2"')))+R(128,286,144,30,'#b04a9c')
  +stone(66,124,66,186,51)+stone(268,124,66,186,52)+stone(66,104,268,34,53)+R(52,92,296,18,aR,`stroke="${aB}" stroke-width="3.5"`)+rep(13,i=>jade(68+i*22,101,6.4))
  +stone(132,42,136,50,54)+R(122,34,156,13,aR,`stroke="${aB}" stroke-width="3"`)+P('M150,34 V22 H164 V12 H236 V22 H250 V34Z','#f5b67e',`stroke="${aB}" stroke-width="3" stroke-linejoin="round"`)+rep(3,i=>R(154+i*36,54,20,26,aB,'rx="3"'))
  +[99,301].map(x=>C(x,168,20,aC,`stroke="${aB}" stroke-width="4"`)+jade(x,168,12)+P(`M${x-22},204 h44 v10 h-10 v10 h-24 v-10 h-10Z`,aT,`stroke="${aB}" stroke-width="3"`)).join('')
  +R(128,138,8,176,aB)+R(264,138,8,176,aB)+R(128,134,144,8,aB)+R(34,310,332,14,aC,`stroke="${aB}" stroke-width="3"`)+stone(26,324,348,30,55)+R(150,310,100,46,aC,`stroke="${aB}" stroke-width="3"`)+rep(3,i=>L(`M150,${321+i*12} h100`,aB,2.4))
  +agave(46,384,.9)+agave(352,388,1)+agave(92,398,.62)+agave(312,400,.6),
 j:()=>R(0,0,400,400,'url(#jdawn)')+ros('j',200,200,230,jV,.26,2)+cloudJ(196,34,1,jC,.85)+cloudJ(-24,20,.8,jC,.75)+cloudJ(150,74,.55,jC,.6)+C(200,200,170,'url(#glow)','opacity=".8"')
  +fuji(200,296,.4)+seig(292,116,'#2a74cc','#a8eeee')+glint2('#ffe3a8',299,11,12,54)
  +P('M-8,344 C-6,262 14,166 38,104 C54,66 88,62 104,96 C124,146 134,250 142,344Z',gv('#7470dc','#2c3a8c'),`stroke="${jK}" stroke-width="4" stroke-linejoin="round"`)+P('M104,96 C124,146 134,250 142,344 H104 C108,250 104,160 84,104Z','#202a72')+L('M30,170 L52,190 L46,226 M66,120 L60,150 L78,176 M22,256 L44,274 M74,226 L64,262 L82,292','#1c2460',3.4)+rep(6,i=>EL(34+i*10,102+(i%3)*9-i*2,9,4,'#5ad08a'))
  +P('M262,346 C264,276 274,196 292,146 C304,116 336,110 352,140 C378,196 398,276 404,346Z',gv('#8478e4','#3440a0'),`stroke="${jK}" stroke-width="4" stroke-linejoin="round"`)+P('M292,146 C274,196 264,276 262,346 H296 C292,276 298,206 312,150Z','#28308a')+L('M330,166 L322,200 L342,222 M362,250 L346,276 L352,306 M314,246 L324,272','#1c2460',3.4)
  +L('M42,70 V44 M66,70 V44',jV,5)+L('M34,44 H74',jV,6)+L('M37,54 H71',jV,4)+L('M32,38 Q54,44 76,38',jK,5)
  +L('M92,96 Q200,130 304,138',jK,15)+L('M92,96 Q200,130 304,138','#ffe08a',10)+rep(15,i=>{const t=(i+.5)/15,x=92+216*t-4*t*t,y=96+68*t-26*t*t;return L(`M${(x-4).toFixed(1)},${(y+5).toFixed(1)} l8,-10`,'#b8702c',2.2)})
  +[[84,86,96,118],[298,124,312,156]].map(([a,b,c,d])=>L(`M${a},${b} L${c},${d}`,jK,13)+L(`M${a},${b} L${c},${d}`,'#ffe08a',8)).join('')
  +[[-6,338,70],[62,346,90],[250,344,80],[328,340,84]].map(([x,y,w])=>P(`M${x},${y} q${w*.12},-16 ${w*.25},-4 q${w*.12},-18 ${w*.27},-2 q${w*.13},-14 ${w*.25},2 q${w*.12},-10 ${w*.23},6 q-${w*.5},14 -${w},-2Z`,'#fffaee',`stroke="${jK}" stroke-width="2"`)).join('')};
const gateV=(x,k,dark)=>G(`translate(200,200) scale(${(SQ**k).toFixed(3)}) translate(-200,-200)`,GATE[x]())+(dark?R(0,0,400,400,'#0a0c38','opacity=".7"')+stars(80+k,40,'#fff',190)+C(200,200,sunR(x,k).toFixed(1),'#050816','opacity=".55"')+C(200,200,sunR(x,k).toFixed(1),'none','stroke="#fff" stroke-width="3" stroke-dasharray="7 9" opacity=".5"'):'');
for(const x of 'gnaj')for(let k=0;k<3;k++){const r=sunR(x,k),w=400/SQ,c=200-w/2,nm={g:'słońce między kolumnami',n:'słońce między górami',a:'słońce w drzwiach świątyni',j:'słońce między skałami'}[x],
 zo=p=>({out:k?p+x+(k-1):undefined,hs:k<2?[{r:[c,c,w,w],to:p+x+(k+1),n:nm,sq:1}]:[]});
 V['f_'+x+k]={name:nm,draw:f=>gateV(x,k)+G('translate(200,200)',C(0,0,(r*1.45).toFixed(1),'url(#glow)')+sunA(x,r,f)),...zo('f_')};
 if(x!=='g'){V['f_'+x+k].peel={top:'fr_'+x+k,under:'fd_'+x+k};V['fd_'+x+k]={name:'świat bez słońca',draw:()=>gateV(x,k,1),...zo('fd_')};V['fr_'+x+k]={cut:1,name:'zdjęte słońce',draw:f=>G('translate(200,200)',sunA(x,r,f))}}}
