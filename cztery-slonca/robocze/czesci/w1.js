/* ================= WITRAŻ 1: Iris. Trzy farby na jednym kartonie, trzy szkła i trzy ukryte rysunki ================= */
const G19={r:'#ff1f3c',g:'#14c552',b:'#2450ff'},N19={r:'czerwone szkło',g:'zielone szkło',b:'niebieskie szkło'},Q19=['r','g','b'];
const TU={c:'#00dcff',m:'#ff2ee6',y:'#ffe800'};
/* trzy rysunki w kole o promieniu 150: góra bogów, morze, podziemna rzeka */
const RY19={
 c:()=>{const c=TU.c;return C(0,0,132,'none',`stroke="${c}" stroke-width="5"`)+rot(36,i=>P(i%2?'M-7,-137 L0,-150 L7,-137Z':'M-5,-137 L0,-145 L5,-137Z',c))+[-3,-2,-1,0,1,2,3].map(i=>G(`rotate(${i*27})`,L('M0,-92 V-122',c,6))).join('')
  +P('M-58,-34 L0,-76 L58,-34Z',c)+R(-54,-30,108,9,c)+[-46,-24,14,36].map(x=>R(x,-19,10,42,c)).join('')+R(-60,25,120,8,c)+R(-70,36,140,8,c)
  +L('M-70,46 L-104,86 L-88,82 L-66,118 M70,46 L104,86 L88,82 L66,118 M-40,58 L-52,92 L-30,84 L-20,126 M36,58 L30,96 L48,90 L34,124 M0,56 L-6,104',c,6.5)
  +[-1,1].map(d=>L(`M${d*126},6 C${d*112},-20 ${d*84},-14 ${d*84},4 C${d*84},18 ${d*104},18 ${d*104},6 M${d*84},6 C${d*72},-6 ${d*64},2 ${d*66},12`,c,7)).join('')},
 m:()=>{const c=TU.m;return rot(18,()=>L('M-23,-141 C-14,-153 -8,-130 0,-141 C8,-153 14,-130 23,-141',c,6))+C(0,0,126,'none',`stroke="${c}" stroke-width="4" stroke-dasharray="3 9" stroke-linecap="round"`)
  +rep(9,i=>{const a=-80+i*20,p=(r,b)=>pm(r,b).map(f2),q=p(78,a-10),w=p(78,a+10),e=p(94,a);return i%2?'':P(`M0,40 L${q[0]},${q[1]+34} Q${e[0]},${f2(e[1]+30)} ${w[0]},${w[1]+34}Z`,c)})+L('M-77,18 Q-70,42 -22,50 L-14,62 H14 L22,50 Q70,42 77,18',c,6)+rep(9,i=>{const q=pm(78,-90+i*20),w=pm(78,-70+i*20),e=pm(97,-80+i*20);return L(`M${f2(q[0])},${f2(q[1]+34)} Q${f2(e[0])},${f2(e[1]+30)} ${f2(w[0])},${f2(w[1]+34)}`,c,5)})
  +[84,104].map((y,k)=>L(`M${-88+k*22},${y} q11,-15 22,0${' t22,0'.repeat(k?5:7)}`,c,6)).join('')
  +[-1,1].map(d=>G(`scale(${d},1)`,P('M-118,-18 C-112,-62 -76,-84 -44,-70 C-54,-68 -60,-64 -62,-58 C-82,-56 -96,-40 -98,-20 L-88,-4 L-106,-10 L-124,-2Z',c)+C(-58,-68,2.4,'#fff'))).join('')},
 y:()=>{const c=TU.y;return rot(24,i=>P(i%2?'M0,-150 L6,-141 L0,-132 L-6,-141Z':'M0,-146 L4,-141 L0,-136 L-4,-141Z',c))+C(0,0,126,'none',`stroke="${c}" stroke-width="5"`)
  +P('M-104,-70 L-84,-94 L-72,-40 L-58,-104 L-42,-58 L-30,-116 H30 L42,-58 L58,-104 L72,-40 L84,-94 L104,-70 L112,-40 L96,-20 L118,20 L98,50 L84,30 L78,72 L60,40 L52,66 L44,20 L40,-60 H-40 L-44,20 L-52,66 L-60,40 L-78,72 L-84,30 L-98,50 L-118,20 L-96,-20 L-112,-40Z',c)
  +[-26,-13,0,13,26].map((x,i)=>L(`M${x},-56 q${i%2?7:-7},18 0,36 t0,36 t0,36`,c,6.5)).join('')+[[0,72,52],[0,88,76],[0,104,50]].map(([x,y,w])=>L(`M${x-w},${y} q${w/2},-9 ${w},0 t${w},0`,c,6.5)).join('')}};
/* karton: k = szkło, przez które patrzymy (wtedy widać głównie jeden rysunek) */
const INK19={r:'c',g:'m',b:'y'};
const kar19=k=>R(0,0,400,400,'#fffef6')+Object.keys(TU).map((q,i)=>`<g style="mix-blend-mode:multiply">${`<path d="M${14+i*4},${20-i*4}H${386+i*2-4}V${382-i*3}H${14+i*4}Z" fill="none" stroke="${TU[q]}" stroke-width="5"/>`}${[[36,36],[364,36],[36,364],[364,364]].map(([x,y],j)=>G(`translate(${x+[0,6,-6][i]},${y+[-6,4,4][i]})`,C(0,0,11,TU[q])+rot(4,()=>P('M-3,-15 L0,-24 L3,-15Z',TU[q]),i*30))).join('')}</g>`).join('')
 +Object.keys(TU).map(q=>`<g transform="translate(200,200)" style="mix-blend-mode:multiply"${k&&INK19[k]!==q?' opacity=".16"':''}>${RY19[q]()}</g>`).join('');
/* ---- krajobraz za oknem pracowni: burza, dopóki bogowie się kłócą, potem słońce ---- */
const kraj19=(sl,r=170)=>{const c=(u,v)=>sl?u:v;return `<g>`+siatk(0,-40,[0,34,74,120,176,250],i=>i?16:8,(i,j)=>sz(nier(c(['#fff6b8','#ffe04a','#ffc02a','#7ad4ff','#3aa0ff'],['#8a84a8','#6f6a98','#5a5690','#464482','#383672'])[i],i,j)),{z:1,w:3.4,b:[-r-20,-r-20,r+20,r+20]})
 +(sl?C(0,-40,27,gj('#ffd01c'),`stroke="${OL}" stroke-width="4"`):[[-70,-74,1],[40,-96,1.2],[78,-40,.8]].map(([x,y,k])=>G(`translate(${x},${y}) scale(${k})`,szyb([['M-46,16 C-62,14 -58,-10 -38,-10 C-34,-32 0,-34 6,-14 C26,-24 46,-8 38,16Z','#a8a2c8']],4))).join('')+L('M-24,-58 L-44,-22 L-26,-26 L-40,14',OL,10)+L('M-24,-58 L-44,-22 L-26,-26 L-40,14','#fff27a',5))
 +szyb([[`M-190,60 Q-110,2 -30,52 L-60,190 H-190Z`,c('#2fc24a','#3f6a6e')],[`M-30,52 Q60,-6 190,46 V190 H-60Z`,c('#0fa86a','#2f5a68')],['M-190,120 Q-60,64 60,116 T190,112 V190 H-190Z',c('#a8e02a','#5a8478')]],4)
 +(sl?'':[-120,-84,-50,-8,28,66,104].map((x,i)=>L(`M${x},${-40+i%3*22} l-14,44 M${x+18},${20+i%2*20} l-12,38`,'#c8d4ff',2.4,'opacity=".7"')).join(''))+'</g>'};
/* ---- figury ---- */
/* ramiona i szata: od lewej do prawej cztery szyby */
const szat=(a,b,c,d)=>szyb([['M-66,150 V104 C-64,66 -40,50 -16,42 L-30,150Z',a],['M-30,150 L-16,42 L0,84 L-6,150Z',b],['M-6,150 L0,84 L16,42 L30,150Z',c],['M30,150 L16,42 C40,50 64,66 66,104 V150Z',d]],5);
const szyj=(s,k)=>P('M-9,28 L-13,50 L0,64 L13,50 L9,28Z',gv(ton(s,-.1,1.2,-8),s),`stroke="${OL}" stroke-width="3.4" stroke-linejoin="round"`);
const loki=(n,r,a0,a1,k,cf,w=3.4)=>rep(n,i=>{const a=a0+(a1-a0)*i/(n-1),[x,y]=pm(r,a);return C(f2(x),f2(y-6),k,sz(cf(i)),`stroke="${OL}" stroke-width="${w}"`)});
const wien=(c,n=9)=>rep(n,i=>{const a=-72+144*i/(n-1),[x,y]=pm(33,a);return G(`translate(${f2(x)},${f2(y-6)}) rotate(${f2(a+(i<n/2?-50:50))})`,P('M0,-11 Q6,0 0,9 Q-6,0 0,-11Z',c,`stroke="${OL}" stroke-width="1.8"`))});
/* wyciągnięta ręka, palec wskazuje w prawo */
const reka=(c,s)=>szyb([['M-4,-14 L48,-10 L52,10 L-2,16Z',c]],4)+P('M50,-8 L62,-9 L86,-5 Q90,-2 86,1 L66,2 L68,6 L52,10Z',s,`stroke="${OL}" stroke-width="2.6" stroke-linejoin="round"`);
/* złoty dzban: stoi środkiem na x=200, od y=196 do y=316 */
const dzb19=w=>P('M176,214 C146,216 146,262 172,268','none',`stroke="${OL}" stroke-width="13"`)+P('M176,214 C146,216 146,262 172,268','none','stroke="#ffc42a" stroke-width="7"')
 +szyb([['M182,196 H218 L214,212 H186Z','#ffe06a'],['M186,212 H214 L210,230 H190Z','#ffb21c'],['M190,230 C166,236 158,254 162,272 H238 C242,254 234,236 210,230Z','#ffd01c'],['M162,272 C166,292 180,300 186,304 H214 C220,300 234,292 238,272Z','#ff9a1c'],['M186,304 H214 L222,317 H178Z','#ffd01c']],4.4)
 +rep(7,i=>P(`M${166+i*10.4},272 l5.200,-13 l5.200,13Z`,'#d81e4a',`stroke="${OL}" stroke-width="1.6"`))+EL(200,197,17,4.6,w?'#22d4ff':'#6a3a08',`stroke="${OL}" stroke-width="2.4"`)+(w?C(200,190,34,'url(#pol)')+rep(3,i=>C(190+i*10,192-i%2*3,2.6,'#fff')):'')+L('M178,248 Q174,256 176,264 M192,216 L195,227','#fff8d0',3.4);
/* ---- Olimp: Zeus, dwoje skłóconych bogów i stół ze złotym dzbanem ---- */
const NB19=['#fff3a0','#ffd83a','#ff9a1c','#ff4a55','#c81ea8','#5a24e0','#2a1ab0'];
const nieb19=(x,y,rs,A,n=20)=>siatk(x,y,rs,i=>i?n:n/2,(i,j)=>sz(nier(A[i],i,j)),{z:1,w:4});
const tecz=(x,y,r0,w,n=36)=>siatk(x,y,rep7(i=>r0+i*w),n,(i,j)=>sz(ton(tcz(1-i/6),(j%2)*.03,1,(j%3-1)*3)),{w:3,b:[-10,-10,410,Math.min(410,y)]});
const rep7=fn=>Array.from({length:8},(_,i)=>fn(i));
const zeu19=q=>G('translate(200,100) scale(1.38)',P('M-34,-14 C-46,-52 46,-52 34,-14 C44,6 40,30 30,42 H-30 C-40,30 -44,6 -34,-14Z',sz('#c9b8ff'),`stroke="${OL}" stroke-width="3.4"`)+szat('#7a1ed8','#c81e8a','#e8206a','#8a24e8')
 +szyb([['M-66,150 L-52,62 L-26,52 L20,150Z','#ffc42a'],['M-66,150 L-59,104 L-20,150Z','#ff9a1c']],3.6)+szyj('#ffcf9a')
 +loki(9,33,-112,112,10,i=>['#fbf4ff','#d8c8ff'][i%2],2.8)+twarz({s:'#ffcf9a',m:q?2:0,e:'#6a24e0'})
 +szyb([['M-24,4 C-22,18 -14,22 -7,16 L-4,46 C-16,44 -28,28 -24,4Z','#fbf4ff'],['M-7,16 Q0,10 7,16 L5,58 L0,66 L-5,58Z','#d8c8ff'],['M24,4 C22,18 14,22 7,16 L4,46 C16,44 28,28 24,4Z','#fbf4ff']],2.8)+P('M-7,21 Q0,17 7,21 Q0,27 -7,21Z','#e0244c',`stroke="${OL}" stroke-width="1.4"`)+wien(sz('#12b850')));
const bogL=q=>G('translate(66,172)',P('M-30,-10 C-34,-46 34,-46 30,-10 C40,20 34,50 24,60 H-24 C-34,50 -40,20 -30,-10Z',sz('#ff8a1c'),`stroke="${OL}" stroke-width="4"`)+szat('#0aa86a','#12d08a','#08b6b0','#0a8ad8')+szyj('#ffd6b0')+twarz({g:q?0:1,dx:1,m:q?2:1,e:'#12803a'})+P('M-27,-16 C-24,-46 24,-46 27,-16 C14,-28 -14,-28 -27,-16Z',sz('#ff6a1c'),`stroke="${OL}" stroke-width="3.4"`)+P('M-28,-17 Q0,-32 28,-17 L28,-23 Q0,-39 -28,-23Z',sz('#ffd01c'),`stroke="${OL}" stroke-width="2.6"`));
const bogP=q=>G('translate(334,172)',P('M-28,-12 C-36,-50 36,-50 28,-12 C34,4 30,24 22,34 H-22 C-30,24 -34,4 -28,-12Z',sz(q?'#5a5480':'#2a1a6a'),`stroke="${OL}" stroke-width="4"`)+(q?szat('#8a84b0','#a49ec8','#8a84b0','#6f6a98'):szat('#e8206a','#ff4a3a','#ff7a1c','#e0183a'))+szyj(q?'#cfc8e4':'#ffcf9a')+G(q?'rotate(16) translate(6,6)':'',twarz(q?{s:'#d4cdea',z:1,u:'#8a6a9a',r:0}:{s:'#ffc890',g:1,dx:-1,m:1,e:'#c8351c'})
 +P('M-27,-14 C-26,-48 26,-48 27,-14 L20,-24 L12,-15 L4,-26 L-4,-15 L-12,-26 L-20,-15Z',sz(q?'#5a5480':'#3a1a7a'),`stroke="${OL}" stroke-width="3.2" stroke-linejoin="round"`)));
const stol19=()=>szyb(Array.from({length:8},(_,i)=>[`M${-10+i*52.5},314 H${42.5+i*52.5} L${44+i*52-(i-3.5)*2},338 H${-8+i*52-(i-3.5)*2}Z`,i%2?'#fff0c0':'#ffe07a']),4.4)+szyb(Array.from({length:9},(_,i)=>[`M${-8+i*47},338 H${39+i*47} V410 H${-8+i*47}Z`,['#c81e8a','#7a1ed8','#2a3ae8'][Math.abs(i-4)%3]]),4.4)+rep(9,i=>G(`translate(${15.5+i*47},374)`,P('M0,-24 L17,0 L0,24 L-17,0Z',sz('#ffd01c'),`stroke="${OL}" stroke-width="3.4" stroke-linejoin="round"`)+C(0,0,6.5,sz('#ff4a55'),`stroke="${OL}" stroke-width="2.4"`)));
const oly19=f=>{const q=f.prz;return nieb19(200,96,[0,62,112,166,226,296,390],NB19)+(q?tecz(200,316,208,9.5):'')+zeu19(q)+bogL(q)+bogP(q)+(q?'':G('translate(94,262) rotate(-20) scale(.72)',reka('#0a8ad8','#ffd6b0'))+G('translate(306,262) scale(-1,1) rotate(-20) scale(.72)',reka('#e0183a','#ffc890')))+stol19()+(f.dw&&!q?EL(200,316,34,6,'#b8862a','opacity=".55"'):dzb19(q))+szkl(200,60,360)+rama()};
/* ---- paw Hery: jedno oko w ogonie jest szkłem ---- */
const okp=(k,c)=>EL(0,0,25*k,30*k,sz('#ffc42a'),`stroke="${OL}" stroke-width="${f2(4.4*k)}"`)+EL(0,1.500*k,19*k,23*k,sz('#12b850'),`stroke="${OL}" stroke-width="${f2(2.4*k)}"`)+EL(0,3*k,13.500*k,16.500*k,sz('#08c8d0'))+P(`M0,${f2(16*k)} C${f2(-10*k)},${f2(14*k)} ${f2(-11*k)},${f2(-4*k)} ${f2(-4*k)},${f2(-7*k)} Q0,${f2(-1*k)} ${f2(4*k)},${f2(-7*k)} C${f2(11*k)},${f2(-4*k)} ${f2(10*k)},${f2(14*k)} 0,${f2(16*k)}Z`,sz('#2a24c8'),`stroke="${OL}" stroke-width="${f2(1.6*k)}"`);
const OKO=[200,70];
const paw19=f=>nieb19(200,300,[0,120,190,262,330,420],['#ffd83a','#ff8a1c','#ff3f7a','#a81ed8','#3a24d8'],30)
 +rep(13,i=>{const a=-84+i*14;return P(wyc(200,300,40,262,a-7,a+7),gx(200,300,262,'#ffe03a',['#5ad82a',.35],['#0aa86a',.7],'#0a7ab8'),`stroke="${OL}" stroke-width="3.4" stroke-linejoin="round"`)})
 +rep(14,i=>{const a=-91+i*14;return i&&i<13?G(`translate(200,300) rotate(${a}) translate(0,-174)`,okp(.74)):''})
 +rep(13,i=>{const a=-84+i*14;return G(`translate(200,300) rotate(${a}) translate(0,-128)`,okp(.52))+(i===6?'':G(`translate(200,300) rotate(${a}) translate(0,-230)`,okp(.98)))})
 +rep(12,i=>{const a=-77+i*14;return G(`translate(200,300) rotate(${a}) translate(0,-90)`,okp(.36))})
 +G(`translate(${OKO[0]},${OKO[1]})`,f.gz?C(0,0,33,'url(#per)',`stroke="${OL}" stroke-width="5"`):C(0,0,36,sz('#ffd01c'),`stroke="${OL}" stroke-width="4"`)+tarcz(G19.g,30)+C(-2,-3,48,'url(#pol)','class="drift" opacity=".6"'))
 +szyb([['M-10,410 V352 Q100,330 200,344 T410,350 V410Z','#c8b4ff'],['M-10,410 V380 Q100,366 200,376 T410,378 V410Z','#8a5af0']],5)
 +L('M182,352 L176,384 M176,384 l-12,5 M176,384 l0,8 M176,384 l12,4 M218,352 L224,384 M224,384 l12,5 M224,384 l0,8 M224,384 l-12,4',OL,8)+L('M182,352 L176,384 M176,384 l-12,5 M176,384 l0,8 M176,384 l12,4 M218,352 L224,384 M224,384 l12,5 M224,384 l0,8 M224,384 l-12,4','#ff9a1c',3)
 +szyb([['M200,226 C176,240 150,270 150,306 C150,340 176,360 200,362Z','#2a3ae8'],['M200,226 C224,240 250,270 250,306 C250,340 224,360 200,362Z','#5a1ee0'],['M200,226 C188,232 178,262 180,300 Q200,322 220,300 C222,262 212,232 200,226Z','#0a9af0']],5)
 +rep(4,j=>rep(3-(j>>1),i=>P(`M${200-(2-(j>>1))*11+i*22-9},${300+j*14} a9,9 0 0 0 18,0`,sz(['#12d0c0','#ffd01c','#12b850','#08b6f0'][(i+j)%4]),`stroke="${OL}" stroke-width="2.4"`)))
 +[-2,-1,0,1,2].map(i=>G(`translate(200,212) rotate(${i*17})`,L('M0,-10 V-40',OL,3)+C(0,-44,5.5,sz(['#ffd01c','#ff4a55','#08c8d0'][Math.abs(i)]),`stroke="${OL}" stroke-width="2.4"`))).join('')
 +P('M200,190 C182,190 176,206 180,220 C182,232 190,240 200,246 C210,240 218,232 220,220 C224,206 218,190 200,190Z',sz('#1c48e8'),`stroke="${OL}" stroke-width="4"`)+C(191,212,5,'#fff',`stroke="${OL}" stroke-width="1.8"`)+C(209,212,5,'#fff',`stroke="${OL}" stroke-width="1.8"`)+C(191.6,212.6,2.2,OL)+C(208.4,212.6,2.2,OL)+P('M194,220 H206 L200,234Z',sz('#ffb21c'),`stroke="${OL}" stroke-width="2.2" stroke-linejoin="round"`)
 +szkl(200,120,340)+rama();
const pro19=(A,cx=200,cy=200,n=36,rs=[160,184,214,252,300,380])=>siatk(cx,cy,rs,n,(i,j)=>sz(nier(A[i],i,j)),{z:1,w:4});
const oko19=f=>pro19(['#ffc42a','#ff7a1c','#5ad82a','#08b6b0','#2a3ae8'])+(f.gz?C(200,200,160,'url(#per)')+olk(200,200,160,12):G('translate(200,200)',tarcz(G19.g)))+rama();
/* ---- morze: Taumas, ojciec Iris, i muszla z perłą ---- */
const delf=()=>szyb([['M-52,20 C-46,-20 -8,-40 30,-22 C40,-20 48,-14 54,-6 C44,-6 40,-2 32,0 C6,0 -20,12 -34,34Z','#5a6af8'],['M-34,34 C-20,12 6,0 32,0 C12,14 -10,18 -24,40Z','#c8e4ff'],['M-52,20 L-34,34 L-24,40 L-34,56 L-44,42 L-66,40Z','#2a3ae8'],['M-2,-32 C6,-48 14,-52 22,-52 C18,-42 20,-34 24,-25Z','#2a3ae8']],3.6)+C(34,-12,2.6,'#fff',`stroke="${OL}" stroke-width="1.4"`);
const musz19=(x,y,R0,cf,n=9)=>{let s='',d='';const p=(r,a)=>{const[u,v]=pm(r,a);return f2(x+u)+','+f2(y+v*.94)};rep(n,i=>{const a=-78+i*156/n,b=a+156/n,w=`M${x},${y} L${p(R0,a)} Q${p(R0*1.16,(a+b)/2)} ${p(R0,b)}Z`;s+=P(w,cf(i));d+=w;return''});return s+ol(d,4.6)};
const mor19=f=>pasy([-20,40,88,140,190,240,290,340,420],{n:5,a:8,l:150,w:4.4},(i,j)=>sz(nier(['#a8fff0','#3ae8d8','#12c8e8','#1a9af8','#2a5af8','#4a2ae8','#7a1ed8','#a81eb8'][i],i,j)))
 +[[60,-34],[150,-10],[250,10],[340,34]].map(([x,d])=>P(`M${x-16},-10 H${x+16} L${x+44+d},410 H${x-44+d}Z`,'#fff','opacity=".1"')).join('')
 +G('translate(66,104) rotate(-12)',delf())+G('translate(334,104) scale(-1,1) rotate(-12)',delf())
 /* broda i włosy z fal */
 +G('translate(200,92) scale(1.24)',szyb([['M-30,-6 C-62,2 -66,44 -96,58 C-110,64 -122,58 -124,48 C-128,72 -104,88 -82,80 C-52,70 -46,40 -22,22Z','#08b6b0'],['M-26,8 C-46,34 -48,70 -78,92 C-90,100 -104,96 -108,88 C-104,112 -78,116 -62,104 C-36,84 -30,56 -12,34Z','#12d89a'],['M-18,20 C-26,56 -22,84 -46,112 C-20,108 -8,84 0,44Z','#08a0e8'],
  ['M30,-6 C62,2 66,44 96,58 C110,64 122,58 124,48 C128,72 104,88 82,80 C52,70 46,40 22,22Z','#08b6b0'],['M26,8 C46,34 48,70 78,92 C90,100 104,96 108,88 C104,112 78,116 62,104 C36,84 30,56 12,34Z','#12d89a'],['M18,20 C26,56 22,84 46,112 C20,108 8,84 0,44Z','#08a0e8']],3.6)
  +loki(9,33,-100,100,9.500,i=>['#08b6b0','#12d89a','#08a0e8'][i%3],2.8)+twarz({s:'#a8f0d8',m:2,u:'#e8206a',e:'#d8581f'})
  +L('M-30,-36 L-40,-58 M-36,-48 L-50,-52 M-38,-54 L-34,-68 M30,-36 L40,-58 M36,-48 L50,-52 M38,-54 L34,-68 M-10,-42 L-14,-62 M10,-42 L14,-62 M-12,-54 L-22,-62 M12,-54 L22,-62',OL,9)+L('M-30,-36 L-40,-58 M-36,-48 L-50,-52 M-38,-54 L-34,-68 M30,-36 L40,-58 M36,-48 L50,-52 M38,-54 L34,-68 M-10,-42 L-14,-62 M10,-42 L14,-62 M-12,-54 L-22,-62 M12,-54 L22,-62','#ff3a4a',5))
 +musz19(200,352,136,i=>sz(['#ff6a8a','#ff9a3a','#ffc84a'][Math.abs(i-4)%3]))
 +szyb([['M66,346 Q130,300 200,304 Q270,300 334,346 Q270,392 200,388 Q130,392 66,346Z','#ffd0e0'],['M94,348 Q146,322 200,324 Q254,322 306,348 Q254,374 200,372 Q146,374 94,348Z','#ff8ab8']],4.6)
 +(f.bz?EL(200,346,26,9,'#d85a90','opacity=".6"'):G('translate(200,318)',tarcz(G19.b,37)+C(-4,-6,56,'url(#pol)','class="drift" opacity=".5"')))
 +G('translate(48,356) scale(.9)',szyb([['M-34,0 Q-6,-26 24,0 Q-6,26 -34,0Z','#ffd01c'],['M24,0 L46,-18 L40,0 L46,18Z','#ff7a1c']],3.6)+C(-18,-4,3,'#fff',`stroke="${OL}" stroke-width="1.6"`))+G('translate(354,372) scale(-.8,.8)',szyb([['M-34,0 Q-6,-26 24,0 Q-6,26 -34,0Z','#ff4a7a'],['M24,0 L46,-18 L40,0 L46,18Z','#ffd01c']],3.6)+C(-18,-4,3,'#fff',`stroke="${OL}" stroke-width="1.6"`))
 +szkl(200,40,380)+rama();
const per19=f=>siatk(200,470,[0,90,170,250,330,410,500],i=>40,(i,j)=>sz(nier(['#fff0a0','#ffd84a','#ff9a3a','#ff6a7a','#ff4aa8','#c83ae0'][i],i,j)),{w:4})+(f.bz?C(200,200,160,'url(#per)')+olk(200,200,160,12):G('translate(200,200)',tarcz(G19.b)))+rama();
/* ---- Styks: z włosów i rąk bogini płynie zimna woda ---- */
const kol19=x=>szyb([[`M${x-15},70 H${x-5} V318 H${x-15}Z`,'#d8d4ff'],[`M${x-5},70 H${x+6} V318 H${x-5}Z`,'#ffffff'],[`M${x+6},70 H${x+15} V318 H${x+6}Z`,'#a49ee8'],[`M${x-22},50 H${x+22} L${x+15},70 H${x-15}Z`,'#ece8ff'],[`M${x-15},318 H${x+15} L${x+22},334 H${x-22}Z`,'#c0b8f8']],4);
const NUR=[['M-10,40 C-60,60 -30,150 -74,236','#22d4ff'],['M-14,36 C-86,60 -58,150 -104,238','#2a5af8'],['M-18,32 C-110,56 -86,150 -132,240','#8a3af8']];
const sty19=f=>siatk(200,150,[0,90,140,196,256,330],i=>i?15:10,(i,j)=>sz(nier(['#1a7ab8','#1e4aa8','#2f2f9e','#3a1c86','#2a1068'][i],i,j,.06)),{z:1,w:4.6})
 +[34,82,318,366].map(kol19).join('')
 +[210,168,126,84,44].map((r,i)=>EL(200,350,r,r*.27,sz(['#2a1ab0','#1a5af0','#12b8f0','#5ae8f0','#d8fbff'][i]),`stroke="${OL}" stroke-width="4"`)).join('')
 +G('translate(200,92) scale(1.12)',[-1,1].map(d=>G(`scale(${d},1)`,szyb([['M4,-46 C-56,-46 -62,20 -78,70 C-94,120 -86,170 -112,222 L-86,226 C-66,176 -70,120 -54,72 C-44,36 -36,0 -24,-14Z','#7a3af8'],['M-24,-14 C-36,0 -44,36 -54,72 C-70,120 -66,176 -86,226 L-60,228 C-44,180 -46,124 -34,80 C-26,50 -24,30 -20,14Z','#2a5af8'],['M-20,14 C-24,30 -26,50 -34,80 C-46,124 -44,180 -60,228 L-36,229 C-26,186 -26,130 -18,92 C-14,70 -8,56 -4,36Z','#22c8ff']],4))).join('')
  +szyb([['M-18,92 C-26,130 -26,186 -36,229 H36 C26,186 26,130 18,92 L0,60Z','#4a24c8']],4)+szyj('#dfe4ff')+P('M-27,-12 C-30,-48 30,-48 27,-12 C16,-34 4,-36 0,-36 C-4,-36 -16,-34 -27,-12Z',sz('#a46aff'),`stroke="${OL}" stroke-width="3.4" stroke-linejoin="round"`)+twarz({s:'#dfe4ff',z:1,u:'#8a5ac8',r:0}))
 +(f.woda?L('M200,184 V196',OL,27)+L('M200,184 V196','#5ae8ff',21):L('M200,184 V344',OL,27)+L('M200,184 V344','#5ae8ff',21)+K('sty',L('M194,186 V340 M205,186 V340 M200,186 V340','#fff',3.4,'stroke-dasharray="16 22"')))
 +szyb([['M200,176 C186,160 158,162 150,178 C156,202 182,206 200,196Z','#ece8ff'],['M200,176 C214,160 242,162 250,178 C244,202 218,206 200,196Z','#d8dcff']],4)+L('M166,176 Q176,184 178,196 M182,172 Q190,180 191,194 M234,176 Q224,184 222,196 M218,172 Q210,180 209,194',OL,2)
 +szkl(200,120,340)+rama();
/* ---- pracownia ---- */
const PW19={r:[284,92],g:[237,176],b:[331,176]};
const lukW='M186,300 V128 C186,70 238,30 284,14 C330,30 382,70 382,128 V300Z';
const szklarz=()=>G('translate(150,262) scale(1.02)',szat('#12803a','#1aa84a','#12b850','#0a6a3a')+szyb([['M-26,150 L-20,58 H20 L26,150Z','#ffb45a']],4)+szyj('#ffcf9a')+twarz({s:'#ffcf9a',m:2,e:'#6a3a12'})+szyb([['M-24,6 C-22,20 -12,24 -6,17 Q0,12 6,17 C12,24 22,20 24,6 C28,30 14,48 0,50 C-14,48 -28,30 -24,6Z','#e8743a']],2.8)+P('M-6,21 Q0,17.500 6,21 Q0,26 -6,21Z','#e0244c',`stroke="${OL}" stroke-width="1.3"`)+szyb([['M-36,-18 Q0,-36 36,-18 L28,-26 C26,-54 -26,-54 -28,-26Z','#e8206a']],3.4));
const war19=f=>{const d=!f.prz;return romb(0,0,400,330,50,66,(x,y,i,j)=>sz(ton(mix(mix('#5a24e0','#e8208a',Math.min(1,x/330)),'#ff8a1c',Math.max(0,Math.min(1,(y-60)/330))),d?-.09:.02,d?.8:1,((i*3+j*5)%5-2)*4)),4)
 +P(lukW,sz('#e8dcff'))+siatk(284,150,[0,70,110,150,200],i=>i?18:6,(i,j)=>sz(nier(['#d8c8ff','#bfe0ff','#ffd8ec','#d8c8ff'][i],i,j,.05)),{z:1,w:3,b:[180,10,390,306]}).replace('<path',`<g clip-path="url(#k19w)"><path`)+'</g>'
 +Q19.map(c=>{const[x,y]=PW19[c];return G(`translate(${x},${y})`,`<g clip-path="url(#k19o)">${G('scale(.26)',kraj19(f.prz))}</g>`+(f['n'+c]?'':mnoz(tarcz(G19[c],42)))+olk(0,0,43,8)+rot(8,()=>P('M-5,-51 L0,-46 L5,-51 L0,-56Z',G19[c],`stroke="${OL}" stroke-width="1.6"`)))}).join('')
 +P('M186,300 V128 C186,70 238,30 284,14 C330,30 382,70 382,128 V300','none',`stroke="${OL}" stroke-width="13" stroke-linejoin="round"`)+P('M186,300 V128 C186,70 238,30 284,14 C330,30 382,70 382,128 V300','none','stroke="#ffb23a" stroke-width="6.500" stroke-linejoin="round"')+szyb([['M176,300 H392 V316 H176Z','#ffc84a']],4)
 /* sztaluga */
 +L('M70,80 V60 M34,316 L58,86 M112,316 L88,86 M22,236 H124',OL,15)+L('M70,80 V60 M34,316 L58,86 M112,316 L88,86 M22,236 H124','#ff9a3a',8)+(f.ks?R(14,100,116,128,'#fffdf4',`stroke="${OL}" stroke-width="6"`)+G('translate(72,164)',szk19(.3)):`<g transform="translate(12,98) scale(.3)">${kar19()}</g>`+P('M12,98 h120 v120 h-120Z','none',`stroke="${OL}" stroke-width="6"`))
 +szklarz()
 /* stół z kawałkami szkła */
 +szyb(Array.from({length:7},(_,i)=>[`M${-6+i*59},338 H${53+i*59} L${56+i*59},366 H${-9+i*59}Z`,i%2?'#ffb45a':'#ff9a3a']),4)+szyb(Array.from({length:6},(_,i)=>[`M${-6+i*70},366 H${64+i*70} V410 H${-6+i*70}Z`,i%2?'#c8501c':'#a83a2a']),4)
 +[['M18,352 l22,-14 l10,16 l-18,8Z','#e8206a'],['M60,356 l16,-18 l18,10 l-8,12Z','#1c48e8'],['M222,350 l26,-10 l8,16 l-22,6Z','#12b850'],['M262,356 l14,-18 l22,6 l-6,14Z','#ffd01c'],['M306,350 l24,-12 l12,14 l-20,10Z','#8a20e0'],['M350,356 l12,-16 l22,8 l-10,12Z','#08b6d0']].map(([p,c])=>P(p,sz(c),`stroke="${OL}" stroke-width="3" stroke-linejoin="round"`)).join('')
 +szkl(284,130,f.prz?360:240)+(d?R(0,0,400,400,'#1a0a5a','opacity=".16"'):'')+rama()};
/* szkic rozety na pobielonej desce */
const szk19=(k=1,c='#8a7ac8')=>G(`scale(${k})`,[150,118,60,24].map(r=>C(0,0,r,'none',`stroke="${c}" stroke-width="3"`)).join('')+rot(12,()=>L('M0,-60 L-15,-90 Q0,-122 15,-90 Z M0,-118 L-20,-140 M0,-118 L20,-140',c,2.6))+rot(6,()=>L('M0,-24 V-60',c,2.6)));
const des19=()=>R(0,0,400,400,'#ff9a3a')+rep(5,i=>L(`M${-10},${40+i*82} Q120,${28+i*82} 200,${42+i*82} T410,${36+i*82}`,'#d8641c',3))+R(26,26,348,348,'#fffdf6',`stroke="${OL}" stroke-width="7"`)+G('translate(200,200)',szk19(1.04))+L('M60,346 H340 M60,346 v-10 M100,346 v-6 M140,346 v-10 M180,346 v-6 M220,346 v-10 M260,346 v-6 M300,346 v-10 M340,346 v-6','#8a7ac8',2.4)+rama();
/* otwór w oknie z bliska */
const otw19=(c,f)=>romb(0,0,400,400,80,100,(x,y,i,j)=>sz(nier(['#e8dcff','#cfe4ff','#ffdcee'][((i+j)%3+3)%3],i,j,.05)),4)+`<g clip-path="url(#k19k)">${G('translate(200,200)',kraj19(f.prz))}</g>`+(f['n'+c]?'':mnoz(G('translate(200,200)',tarcz(G19[c]))))+olk(200,200,166,13)+G('translate(200,200)',rot(16,()=>P('M-9,-184 L0,-175 L9,-184 L0,-193Z',G19[c],`stroke="${OL}" stroke-width="2.4"`)))+rama();
/* ---- widoki: d_w… pracownia, d_k… karton i to, co za nim ---- */
const m19=s=>G('translate(200,200)',s);
V.d_w={name:'pracownia szklarza',hs:f=>[...Q19.map(c=>({r:[PW19[c][0]-43,PW19[c][1]-43,86,86],to:'d_w'+c,n:'okrągły otwór w oknie'})),{r:[8,94,128,134],sq:1,to:f.ks?'d_w0':'d_ws',n:'sztaluga'}],draw:war19};
Q19.forEach((c,i)=>{V['d_w'+c]={name:'otwór w oknie',out:'d_w',left:i?'d_w'+Q19[i-1]:undefined,right:i<2?'d_w'+Q19[i+1]:undefined,peel:{top:'d_s'+c,under:'d_w'+c,set:'n'+c,if:f=>!f['n'+c]},draw:f=>otw19(c,f)};
 V['d_s'+c]={cut:1,mul:1,name:N19[c],draw:()=>m19(tarcz(G19[c]))};
 V['d_k'+c]={name:'karton pod szkłem',hs:[[{r:[118,104,164,136],to:'d_k1',n:'świątynia na górze'}],[{r:[108,132,184,136],to:'d_km',n:'muszla'}],[{r:[146,86,108,176],to:'d_kx',n:'wodospad'}]][i],peel:{top:'d_s'+c,under:'d_k'},draw:()=>kar19(c)+mnoz(m19(tarcz(G19[c])))+rama()}});
V.d_ws={name:'karton na sztaludze',out:'d_w',peel:{top:'d_k',under:'d_w0',set:'ks'},draw:()=>kar19()+rama()};
V.d_w0={name:'pobielona deska ze szkicem',out:'d_w',draw:des19};
V.d_k={name:'karton z trzema rysunkami',draw:()=>kar19()+rama()};
V.d_k1={name:'Olimp: Zeus i dwoje skłóconych bogów',out:'d_kr',right:'d_kp',peel:{top:'d_d',under:'d_k1',set:'dw',if:f=>!f.dw},draw:oly19};
V.d_kp={name:'paw Hery',out:'d_kr',left:'d_k1',hs:[{r:[OKO[0]-40,OKO[1]-40,80,80],to:'d_ke',n:'oko w pawim ogonie'}],draw:paw19};
V.d_ke={name:'oko w pawim ogonie',out:'d_kp',peel:{top:'d_sg',under:'d_ke',set:'gz',if:f=>!f.gz},draw:oko19};
V.d_km={name:'bóg mórz i muszla',out:'d_kg',hs:[{r:[156,274,88,88],to:'d_kq',n:'perła w muszli'}],draw:mor19};
V.d_kq={name:'perła w muszli',out:'d_km',peel:{top:'d_sb',under:'d_kq',set:'bz',if:f=>!f.bz},draw:per19};
V.d_kx={name:'Styks, bogini podziemnej rzeki',out:'d_kb',draw:sty19};
V.d_d={cut:1,name:'pusty złoty dzban',draw:()=>dzb19(0)};
V.d_dp={cut:1,name:'dzban pełen wody ze Styksu',draw:()=>dzb19(1)};
/* ---- ruch ---- */
const W19=()=>S.t.find(t=>/^d_w/.test(t.view)),K19=()=>S.t.find(t=>/^d_k/.test(t.view)),kr19=v=>/^d_k[rgb]?$/.test(v),okw19=v=>/^d_w[rgb]?$/.test(v);
/* Iris w locie, twarzą w prawo */
const iri19=()=>[...TCZ].map((c,i)=>P(`M-14,${-5+i*1.6} C-40,${-14+i*5} -66,${-6+i*4.5} -${92-Math.abs(i-3)*6},${-16+i*7} C-64,${4+i*4} -40,${-6+i*5} -14,${-3+i*1.6}Z`,c)).join('')
 +[0,1,2,3,4].map(i=>P(`M0,-4 C${-14-i*5},${-26-i*4} ${-26-i*7},${-44+i*5} ${-44-i*7},${-60+i*13} C${-36-i*4},${-34+i*8} ${-16-i*2},${-6+i} 0,-4Z`,sz(TCZ[i]),`stroke="${OL}" stroke-width="1.8" stroke-linejoin="round"`)).join('')
 +szyb([['M-16,-6 Q2,-14 18,-7 L20,4 Q2,10 -16,6Z','#ffd01c']],2.4)+L('M16,-2 L44,-10',OL,6)+L('M16,-2 L44,-10','#ffd6b0',3)+C(27,-14,8.5,'#ffd6b0',`stroke="${OL}" stroke-width="2.2"`)+P('M20,-12 C12,-24 30,-28 34,-20 C28,-20 24,-16 20,-12Z','#7a2ad8',`stroke="${OL}" stroke-width="1.6"`)+C(31,-14,1.2,OL)+L('M38,-20 L52,2',OL,3.6)+L('M38,-20 L52,2','#ffd01c',1.6);
/* ślad tęczy: siedem równoległych nitek */
async function lot19(d,ms){const g=nsG();g.innerHTML=TCZ.map((c,i)=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="5" stroke-linecap="round" transform="translate(0,${(i-3)*4.6})"/>`).join('')+`<g>${iri19()}</g>`;const ps=[...g.querySelectorAll(':scope>path')],b=g.lastChild,T=ps[0].getTotalLength();ps.forEach(p=>p.style.strokeDasharray=`${T} ${T}`);
 await tween(ms,u=>{const e=u*u*(3-2*u)*T,q=ps[0].getPointAtLength(e),w=ps[0].getPointAtLength(Math.min(T,e+3)),l=q.x>w.x+.4?-1:1;ps.forEach(p=>p.style.strokeDashoffset=T-e);b.setAttribute('transform',`translate(${f2(q.x)},${f2(q.y)}) scale(${l*1.15},1.15)`)});return g}
/* szkło wraca do swojego otworu w oknie */
const cel19=(W,c)=>W.view==='d_w'?[W.slot,PW19[c][0],PW19[c][1],.26]:[W.slot,200,200,1];
async function wraca19(c,z){const W=W19();/* okno pokazuje otwór, do którego wraca szkło */if(W.view!=='d_w'&&W.view!=='d_w'+c){const u=Q19.indexOf(W.view[3]),v=Q19.indexOf(c);await(u<0?go(W,'d_w','out'):go(W,'d_w'+c,v>u?'r':'l'));busy=true}sfx('move');/* lecące szkło też przepuszcza światło */ov.classList.add('mul');await fly(tarcz(G19[c]),[z,cel19(W,c)],850);ov.classList.remove('mul');delete S.f['n'+c];paint(W);note(deg(4,2),0,1.4,.1,'sine')}
/* światło z okna: trzy smugi przechodzą na karton i schodzą się w biel */
async function fin19(a,b){const[bx,by]=bp(b.slot,0,0),[ax,ay]=bp(a.slot,0,0),w=b.el.querySelector('.art'),g=nsG(),Z={r:[200,60],g:[70,300],b:[330,300]};g.style.opacity='.8';
 w.insertAdjacentHTML('beforeend',`<g style="mix-blend-mode:multiply"><rect class="cz" width="400" height="400" fill="#0a0428" opacity="0"/>${Q19.map(c=>`<circle class="s${c}" r="4" fill="${{r:'#ff1a1a',g:'#12f02a',b:'#1a2cff'}[c]}" style="mix-blend-mode:screen"/>`).join('')}</g>`);
 g.innerHTML=Q19.map(c=>`<path fill="${gl(ax+PW19[c][0],0,bx+260,0,ton(G19[c],.12),G19[c])}" style="mix-blend-mode:screen"/>`).join('');const cz=w.querySelector('.cz'),K=Object.fromEntries(Q19.map(c=>[c,w.querySelector('.s'+c)])),pr=[...g.children];sfx('lit');
 /* smuga: styczne do dwóch kół */
 const smu=(x0,y0,r0,x1,y1,r1)=>{const a=Math.atan2(y1-y0,x1-x0),n=a+Math.PI/2,c=Math.cos(n),s=Math.sin(n);return`M${f2(x0+c*r0)},${f2(y0+s*r0)} L${f2(x1+c*r1)},${f2(y1+s*r1)} A${f2(r1)},${f2(r1)} 0 0 0 ${f2(x1-c*r1)},${f2(y1-s*r1)} L${f2(x0-c*r0)},${f2(y0-s*r0)} A${r0},${r0} 0 0 0 ${f2(x0+c*r0)},${f2(y0+s*r0)}Z`};
 const rys=(p,q,R0)=>{cz.setAttribute('opacity',Math.min(1,p*1.6));Q19.forEach((c,i)=>{const[x0,y0]=PW19[c],x=Z[c][0]+(200-Z[c][0])*q*.62,y=Z[c][1]+(200-Z[c][1])*q*.62,u=Math.min(1,p*1.15),X=ax+x0+(bx+x-ax-x0)*u,Y=ay+y0+(by+y-ay-y0)*u,r=42+(R0-42)*u;K[c].setAttribute('cx',f2(X-bx));K[c].setAttribute('cy',f2(Y-by));K[c].setAttribute('r',f2(u<1?r*.9:R0));pr[i].setAttribute('d',smu(ax+x0,ay+y0,40,X,Y,r*.92))})};
 await tween(1500,u=>rys(u*u*(3-2*u),0,78));await tween(1900,u=>{const e=u*u*(3-2*u);rys(1,e,78+e*46)});sfx('match');await sleep(700);
 await Promise.all([anim(g,[{opacity:.8},{opacity:0}],900),tween(1100,u=>rys(1,1+u*.61,124+u*u*190))]);g.remove()}
/* ---- podpowiedzi ---- */
const gl19=()=>S.t.find(t=>/^d_s[rgb]$/.test(t.view));
const odl19=()=>{const g=gl19(),W=W19();return g&&(okw19(W.view)?{t:g,slot:W.slot}:nav(W,'d_w'))};
const zdj19=()=>free().length?{t:K19(),slot:free()[0],peel:1}:odl19();
/* zaprowadź karton do widoku v, który widać tylko pod szkłem c */
function dok19(v,c){const K=K19(),p=route(K.view,v),W=W19();if(p)return p.length?{t:K,e:p[0]}:0;if(!kr19(K.view)){const z=Q19.map(x=>route(K.view,'d_k'+x)).find(x=>x&&x.length);return{t:K,e:z[0]}}
 const g=has('d_s'+c);return g?{t:g,slot:K.slot}:nav(W,'d_w'+c)||{t:W,slot:free()[0]??K.slot,peel:1}}
function kon19(){const K=K19(),W=W19(),g=gl19();if(g)return odl19();if(!kr19(K.view))return dok19('d_kr','r');if(K.view!=='d_k')return okw19(W.view)?{t:K,slot:W.slot,peel:1}:nav(W,'d_w');return toPair('d_w','d_k','h')}
/* ---- rozeta ---- */
const mot19=[()=>P('M-24,-6 L0,-24 L24,-6Z',OL)+R(-22,-3,44,4,OL)+[-18,-6,6,14].map(x=>R(x,3,5,16,OL)).join('')+R(-25,21,50,4,OL),
 ()=>rep(5,i=>{const p=(r,a)=>pm(r,a).map(f2);return P(`M0,20 L${p(34,-64+i*28).map((v,k)=>k?v+14:v)} L${p(34,-48+i*28).map((v,k)=>k?v+14:v)}Z`,OL)})+L('M-30,2 Q-24,20 0,22 Q24,20 30,2',OL,3.4),
 ()=>[-15,-5,5,15].map((x,i)=>L(`M${x},-26 q${i%2?5:-5},11 0,22 t0,22`,OL,4)).join('')+L('M-24,24 q12,-7 24,0 t24,0',OL,3.6)];
const roz19=()=>{const S0=(rs,n,cf,o)=>siatk(0,0,rs,n,cf,{b:[-420,-420,420,420],...o});return `<g>${S0([352,398],48,(i,j)=>sz(kbr(j/48,(j%2)*.05)),{w:5})}${rot(48,i=>P('M-22,-354 L0,-396 L22,-354Z',sz(kbr(i/48+.5)),`stroke="${OL}" stroke-width="4" stroke-linejoin="round"`))}</g>`
 +`<g class="hal">${S0([258,352],24,(i,j)=>sz(nier(['#1c2ad8','#5a1ae0'][j%2],1,j)),{w:5})}${rot(12,i=>G('translate(0,-306)',G(`rotate(${-i*30})`,tarcz([G19.r,'#ffc21c',G19.g,'#12c8e0',G19.b,'#c81ed0'][i%6],42)+(i%2?rot(8,()=>P('M-5,-13 L0,-29 L5,-13Z','#fff',`opacity=".8"`)):mot19[i/2%3]()))),0)}</g>`
 +`<g class="hal">${S0([158,258],24,(i,j)=>sz(nier(['#ffe04a','#ff9a1c'][j%2],i,j)),{w:4})}${rot(12,i=>P(petal(160,262,50),gl(0,-160,0,-262,kbr(i/12,.12),kbr(i/12),kbr(i/12+.06,-.08)),`stroke="${OL}" stroke-width="6" stroke-linejoin="round"`)+P(petal(178,240,25),kbr(i/12+.5,.06),`stroke="${OL}" stroke-width="4" stroke-linejoin="round"`)+C(0,-216,9,'#fff',`stroke="${OL}" stroke-width="3"`))}</g>`
 +`<g>${C(0,0,162,OL)}${S0([0,52,104,156],i=>i?24:12,(i,j)=>sz(nier(['#fff6c0','#ffe04a','#ffb21c'][i],i,j)),{z:1,w:4})}`
 +[-1,1].map(d=>G(`scale(${d},1)`,[[96,136],[58,96],[22,58]].map(([r0,r1],k)=>rep(8,i=>{const a=22+i*14.5,[x,y]=pm(r0,a+7),[u,v]=pm(r1,a+7),[p,q]=pm(r1*.93,a+.6),[s,t]=pm(r1*.93,a+13.6),[m,n]=pm(r0,a),[o,z]=pm(r0,a+14.500);return P(`M${f2(12+m)},${f2(-26+n)} L${f2(12+p)},${f2(-26+q)} Q${f2(12+u*1.05)},${f2(-26+v*1.05)} ${f2(12+s)},${f2(-26+t)} L${f2(12+o)},${f2(-26+z)}Z`,sz(ton(tcz(i/7),[.0,.05,.1][k])),`stroke="${OL}" stroke-width="3" stroke-linejoin="round"`)})).join(''))).join('')
 +szyb([['M-17,-22 L-52,128 Q-40,140 -30,146 L-6,-10Z','#e8206a'],['M-6,-10 L-30,146 Q-12,154 0,155 V-4Z','#ff8a1c'],['M0,-4 V155 Q12,154 30,146 L6,-10Z','#ffd01c'],['M6,-10 L30,146 Q40,140 52,128 L17,-22Z','#12b850']],4)+szyb([['M-20,16 H20 L22,28 H-22Z','#1c48e8']],3.4)
 +G('translate(0,-62) scale(.86)',P('M-28,-12 C-36,-50 36,-50 28,-12 C40,10 36,34 26,46 C22,30 24,10 20,-4 H-20 C-24,10 -22,30 -26,46 C-36,34 -40,10 -28,-12Z',sz('#8a20e0'),`stroke="${OL}" stroke-width="4"`)+szyj('#ffd6b0')+twarz({m:2,e:'#1c48e8'})+P('M-27,-16 C-24,-46 24,-46 27,-16 C14,-28 -14,-28 -27,-16Z',sz('#8a20e0'),`stroke="${OL}" stroke-width="3.4"`)+P('M-28,-17 Q0,-32 28,-17 L28,-23 Q0,-39 -28,-23Z',sz('#ffd01c'),`stroke="${OL}" stroke-width="2.6"`))
 +G('translate(-116,-108) scale(.58)',dzb19(1))+[-1,1].map(d=>P(`M${d*16},-14 C${d*36},-2 ${d*34},24 ${d*8},22`,'none',`stroke="${OL}" stroke-width="13" stroke-linecap="round"`)+P(`M${d*16},-14 C${d*36},-2 ${d*34},24 ${d*8},22`,'none','stroke="#ffd6b0" stroke-width="8" stroke-linecap="round"')).join('')+olk(0,0,157,10)+'</g>'};
const tloR=(a,b,c)=>R(-406,-406,812,812,gu(580,a,b,c))+[[-1,-1],[1,-1],[-1,1],[1,1]].map(([x,y])=>G(`translate(${x*352},${y*352})`,tarcz(kbr((x+y*2+3)/7+.1),34)+rot(8,()=>P('M-5,-40 L0,-50 L5,-40Z','#ffd01c')))).join('');
FULL[15]=ln=>(ln?'':tloR('#4a1ae0','#1c0a78','#0c0440'))+roz19();
CH[19]={n:'Iris',w:1,e:'g',bg:'#8a2ae8',lk:['#ff1f3c','#14c552','#2450ff'],sc:[0,2,4,7,9],base:220,t:[['d_w',0]],f:{ng:1,nb:1},card:()=>mandCard(19),
 rules:[
 /* szkło na karton; poprzednie samo wraca do okna */
 {stack:1,mute:1,eat:1,a:v=>/^d_s[rgb]$/.test(v),b:v=>kr19(v),run:async(a,b)=>{const c=a.view[3],o=b.view[3],n=!S.f.s1;b.view='d_k'+c;S.f.s1=1;paint(b);kill(a);sfx(n?'lit':'chime');if(o)await wraca19(o,[b.slot,200,200,1]);else await sleep(500)}},
 /* szkło do okna */
 {stack:1,mute:1,eat:1,a:v=>/^d_s[rgb]$/.test(v),b:v=>okw19(v),run:async(a,b)=>{const c=a.view[3];a.el.style.opacity=0;kill(a);await wraca19(c,[b.slot,200,200,1])}},
 /* dzban pod strumień */
 {stack:1,mute:1,a:'d_d',b:'d_kx',run:async(a,b)=>{S.f.woda=1;paint(b);const[x,y]=bp(b.slot,0,0),g=await lot19(`M${x-60},${y+40} C${x+40},${y-30} ${x+330},${y+10} ${x+330},${y+120} C${x+330},${y+230} ${x+110},${y+250} ${x+104},${y+176} C${x+110},${y+130} ${x+150},${y+130} ${x+176},${y+156}`,2100);noise(1.4,1200,2600,.1);a.view='d_dp';paint(a);S.f.dz=1;[0,1,2,3,4].forEach(i=>note(deg(i,2),i*.12,1.2,.1,'sine'));await sleep(700);await anim(g,[{opacity:1},{opacity:0}],500);g.remove();delete S.f.woda;paint(b)}},
 /* dzban z wodą na stół: przysięga */
 {stack:1,mute:1,eat:1,a:'d_dp',b:'d_k1',run:async(a,b)=>{const g=nsG(),[x,y]=bp(b.slot,200,196);g.innerHTML=G(`translate(${x},${y})`,rep(3,()=>C(0,0,30,'none','stroke="#8af0ff" stroke-width="7"')));sfx('match');[...g.querySelectorAll('circle')].forEach((c,i)=>{c.style.opacity=0;setTimeout(()=>anim(c,[{opacity:1,transform:'scale(.4)'},{opacity:0,transform:'scale(6)'}],1500,'ease-out'),i*320/FAST)});await sleep(1500);g.remove();S.f.prz=1;const W=W19();sfx('lit');kill(a);await Promise.all([fade(b),fade(W)]);busy=true;await sleep(500)}},
 {a:'d_w',b:'d_k',dir:'h',if:f=>f.prz&&!f.nr&&!f.ng&&!f.nb,run:async(a,b)=>{await fin19(a,b);await finishM(b.slot)}}],
 steps:[
 {done:f=>f.ks,plan:()=>toPeel('d_ws'),h:'Na sztaludze stoi karton, na którym wszystko się miesza. Podejdź do niego i zdejmij go.'},
 {done:f=>f.s1,plan:()=>dok19('d_kr','r'),h:'Na kartonie są trzy rysunki naraz, każdy innym kolorem. Popatrz na nie przez kolorowe szkło. Jedno jest w oknie.'},
 {done:f=>f.dw||f.prz,plan:()=>dok19('d_k1','r')||zdj19(),h:'Czerwone szkło odsłania świątynię na górze. Wejdź do środka. Na stole stoi dzban, a w nim nie ma ani kropli.'},
 {done:f=>f.gz,plan:()=>dok19('d_ke','r')||zdj19(),h:'Na Olimpie jest jeszcze paw. Przewiń obraz i obejrzyj jego ogon. Jedno oko nie jest z piór.'},
 {done:f=>f.bz,plan:()=>dok19('d_kq','g')||zdj19(),h:'Zielone szkło pokaże na kartonie inny rysunek niż czerwone. Tam też szukaj czegoś okrągłego.'},
 {done:f=>f.dz,plan:()=>dok19('d_kx','b')||{t:has('d_d'),slot:K19().slot},h:'Został trzeci rysunek, a do niego trzecie szkło. Z rąk bogini leci woda, a dzban jest pusty.'},
 {done:f=>f.prz,plan:()=>dok19('d_k1','r')||{t:has('d_dp'),slot:K19().slot},h:'Skłóceni bogowie czekają na wodę ze Styksu. Zanieś im pełny dzban na stół.'},
 {done:f=>f.fin,plan:kon19,h:'Burza minęła i do pracowni zagląda słońce. Wstaw wszystkie trzy szkła z powrotem w okno i zobacz, dokąd poleci światło.'}]};
