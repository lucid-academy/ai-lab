/* ================= WITRAŻ 3: Pani Tęcza. Szary świat budzi się tam, gdzie padnie na niego kolorowe światło z okna ================= */
/* szary odpowiednik koloru i całego rysunku: mleczne szkło, przez które nic nie świeci */
const SZM=new Map(),szr=c=>{let g=SZM.get(c);if(!g){const A=hx2(c);SZM.set(c,g=A[0]<.24?c:ok2([.4+A[0]*.56,.022,4.98]))}return g};
const szar=s=>s.replace(/url\(#(f_\w+)\)/g,(m,id)=>frb('sz'+id,n=>[...FDEF.values()].find(f=>f[0]===id)[1].replace(`id="${id}"`,`id="${n}"`).replace(/#[0-9a-f]{6}/gi,szr))).replace(/#[0-9a-f]{6}(?![\w])/gi,szr).replace(/#fff(?![\w])/g,'#f1eef8');
/* pięć kolorów Majów i ich miejsca w oknie: żółty na południu, zielony w środku, czerwony na wschodzie (u góry), biały na północy, czarny na zachodzie */
const G21={y:'#ffc21c',z:'#08c48a',r:'#f0163a',b:'#fbf6ff',c:'#221440'},OT21={y:[322,200],z:[200,200],r:[200,78],b:[78,200],c:[200,322]},Q21=[...'yzrbc'],N21={y:'żółte',z:'zielone',r:'czerwone',b:'białe',c:'czarne'},RO=52;
const szk21=(c,r=RO)=>c==='c'?C(0,0,r,gx(-r*.3,-r*.36,r*1.5,'#6a4ab8','#2a1650','#0c0624'))+[.35,.6,.85].map((k,i)=>C(0,0,f2(r*k),'none',`stroke="${['#c8a0ff','#7ae0ff','#ffd01c'][i]}" stroke-width="${f2(r*.02)}" opacity=".5"`)).join('')+P(`M${f2(-r*.62)},${f2(-r*.34)} A${f2(r*.71)},${f2(r*.71)} 0 0 1 ${f2(-r*.2)},${f2(-r*.68)} A${f2(r*.9)},${f2(r*.9)} 0 0 0 ${f2(-r*.62)},${f2(-r*.34)}Z`,'#fff','opacity=".6"')+olk(0,0,r,r*.09):c==='b'?C(0,0,r,gx(-r*.3,-r*.36,r*1.5,'#ffffff','#f4ecff','#d8ccf4'))+[.3,.47,.63,.8].map(k=>C(0,0,f2(r*k),'none',`stroke="#b8a8e8" stroke-width="${f2(r*.02)}" opacity=".5"`)).join('')+olk(0,0,r,r*.09):tarcz(G21[c],r,{w:r*.09});
/* kamienny korek w otworze bez szkła */
const kor21=(r=RO)=>C(0,0,r,gx(-r*.3,-r*.4,r*1.5,'#d8cdea','#a99cc8','#7a6ca8'))+siatk(0,0,[r*.42,r],6,()=>'none',{w:3.4,b:[-90,-90,90,90]})+olk(0,0,r*.42,3)+L(`M${f2(-r*.2)},0 H${f2(r*.2)} M0,${f2(-r*.2)} V${f2(r*.2)}`,OL,3.4)+olk(0,0,r,r*.09);
/* czterolistna brama: cztery koła wokół środka */
const LIS=(R=86,d=118)=>{const a=[[0,-d],[d,0],[0,d],[-d,0]],k=d-0,q=Math.sqrt(Math.max(0,R*R-d*d/2)),h=d/2,e=q/Math.SQRT2,p=(x,y)=>f2(200+x)+','+f2(200+y);/* punkty przecięcia sąsiednich kół leżą na przekątnych */const u=h+e;return`M${p(-u,-u)} A${R},${R} 0 1 1 ${p(u,-u)} A${R},${R} 0 1 1 ${p(u,u)} A${R},${R} 0 1 1 ${p(-u,u)} A${R},${R} 0 1 1 ${p(-u,-u)}Z`};
const grek21=(x,y,k,c,d=1)=>G(`translate(${x},${y}) scale(${k*d},${k})`,L('M-20,16 H16 V-14 H-10 V4 H4 V-4',OL,11)+L('M-20,16 H16 V-14 H-10 V4 H4 V-4',c,5.500));
/* kwezal siedzi w górnym otworze: jego czerwona pierś działa jak szyba */
const kwp21=()=>G('translate(200,78)',tarcz(G21.r,RO,{w:5})+[-1,1].map(d=>G(`scale(${d},1)`,szyb([['M-12,-30 C-44,-30 -62,6 -48,44 C-40,30 -34,2 -12,-14Z','#08c48a'],['M-48,44 C-34,34 -24,8 -12,-14 L-10,10 C-18,30 -30,46 -48,44Z','#12d8b0']],3.4))).join(''))
 +L('M192,128 C150,146 138,170 140,206 C142,260 128,300 138,392 M206,128 C164,152 150,176 152,206 C154,262 142,310 152,392',OL,13)+L('M192,128 C150,146 138,170 140,206 C142,260 128,300 138,392','#08c48a',7)+L('M206,128 C164,152 150,176 152,206 C154,262 142,310 152,392','#12d8e0',7)
 +G('translate(200,44)',rep(7,i=>P('M0,-14 L-5,-32 Q0,-38 5,-32Z',sz(['#12e09a','#08c48a','#8ae02a'][i%3]),`stroke="${OL}" stroke-width="2.6" stroke-linejoin="round" transform="rotate(${-54+i*18})"`))+C(0,0,21,sz('#12d08a'),`stroke="${OL}" stroke-width="4"`)+[-8,8].map(x=>C(x,-3,5,'#1a0a2a')+C(x-1.500,-5,1.700,'#fff')).join('')+P('M-7,4 H7 L0,17Z',sz('#ffc21c'),`stroke="${OL}" stroke-width="2.600" stroke-linejoin="round"`));
const okno21=f=>{const m={y:1,z:f.oz,r:f.or,b:f.ob,c:f.oc};return szyb([['M0,0H400V400H0Z','#e01e4a']],1)+siatk(200,200,[186,232,290],24,(i,j)=>sz(nier(['#ff3a5a','#c8145a'][i],i,j)),{w:5,z:1})
 +[[46,46,1],[354,46,-1],[46,354,1],[354,354,-1]].map(([x,y,d])=>C(x,y,38,sz('#08b8c8'),`stroke="${OL}" stroke-width="6"`)+grek21(x,y+(y>200?0:0),.92,'#ffe88a',d)).join('')
 +P(LIS(80),gu21(),`stroke="${OL}" stroke-width="20" stroke-linejoin="round"`)+P(LIS(80),'none','stroke="#ffc21c" stroke-width="11" stroke-linejoin="round"')+P(LIS(80),'none',`stroke="#ff7a1c" stroke-width="3" stroke-dasharray="5 13"`)+P(LIS(68),'none',`stroke="${OL}" stroke-width="5" stroke-linejoin="round"`)
 +`<g clip-path="url(#k21l)">${siatk(200,200,[52,96,140,190],i=>[16,24,24][i],(i,j)=>sz(nier(['#ffe9a0','#ffc46a','#ff9a5a'][i],i,j)),{w:4,z:1})}</g>`
 +Q21.map(c=>{const[x,y]=OT21[c];return c==='r'&&m.r?'':G(`translate(${x},${y})`,m[c]?szk21(c)+C(-4,-6,RO*1.2,'url(#pol)','opacity=".3"'):kor21())}).join('')+(m.r?kwp21():'')+rama()};
const gu21=()=>gx(200,200,200,'#fff0b0','#ffb04a','#e8641c'),KL21=`<clipPath id="k21c"><circle cx="200" cy="200" r="186"/></clipPath><clipPath id="k21d"><circle cx="200" cy="206" r="120"/></clipPath><clipPath id="k21e"><path d="${LIS(82,112)}"/></clipPath><clipPath id="k21l"><path d="${LIS(66)}"/></clipPath><clipPath id="k21m"><path d="${LIS(78,112)}"/></clipPath>`;
/* liście i kwiaty dżungli */
const lis21=(x,y,a,k,c)=>G(`translate(${x},${y}) rotate(${a}) scale(${k})`,szyb([['M0,0 C-34,-20 -36,-70 0,-104 L0,0Z',c],['M0,0 C34,-20 36,-70 0,-104 L0,0Z',ton(c,.07,1,14)]],5)+L('M0,-22 L-20,-40 M0,-22 L20,-40 M0,-46 L-22,-64 M0,-46 L22,-64 M0,-70 L-14,-84 M0,-70 L14,-84',OL,2.4));
const kwi21=(x,y,k,c,c2='#ffd01c')=>G(`translate(${x},${y}) scale(${k})`,rot(6,()=>P(petal(4,30,13),sz(c),`stroke="${OL}" stroke-width="3" stroke-linejoin="round"`))+C(0,0,8,sz(c2),`stroke="${OL}" stroke-width="3"`));
/* rozety na sierści */
const cet=(x,y,r=9,c='#a83a12')=>G(`translate(${x},${y})`,rep(5,i=>{const[u,v]=pm(r,i*72+x),[p,q]=pm(r,i*72+x+44);return L(`M${f2(u)},${f2(v)} A${r},${r} 0 0 1 ${f2(p)},${f2(q)}`,OL,f2(r*.52))})+C(0,0,r*.42,c));
const jgl21=a=>{const Y='#ffb81c',Y2='#ff9a1c',Y3='#ffd86a',K='#fff3cc';return [-1,1].map(d=>G(`scale(${d},1)`,C(48,-50,21,sz(Y2),`stroke="${OL}" stroke-width="6"`)+C(49,-49,10,sz('#ff6a8a'),`stroke="${OL}" stroke-width="3"`))).join('')
 +szyb([['M0,-62 C-44,-64 -66,-40 -64,-8 L-34,4 L0,-20Z',Y],['M0,-62 C44,-64 66,-40 64,-8 L34,4 L0,-20Z',Y],['M-64,-8 C-64,30 -44,52 -24,60 L-30,20 L-34,4Z',Y2],['M64,-8 C64,30 44,52 24,60 L30,20 L34,4Z',Y2],['M0,-20 L-34,4 L-30,20 L0,14Z',Y3],['M0,-20 L34,4 L30,20 L0,14Z',Y3],['M-30,20 L0,14 L30,20 L24,60 Q0,72 -24,60Z',K]],5)
 +[[0,-46],[-18,-44],[18,-44],[-34,-34],[34,-34],[0,-30]].map(([x,y])=>EL(x,y,4.600,6,OL)).join('')+L('M-56,14 L-44,16 M-52,28 L-42,28 M56,14 L44,16 M52,28 L42,28',OL,5)
 +(a?[-1,1].map(d=>G(`translate(${d*27},-6)`,P('M-17,2 Q-2,-17 16,-2 Q4,12 -17,2Z'.replace(/^/,''),'#fff',`stroke="${OL}" stroke-width="4" stroke-linejoin="round" ${d>0?'':'transform="scale(-1,1)"'}`)+C(0,-1,8,sz(G21.z),`stroke="${OL}" stroke-width="2"`)+C(0,-1,3.200,OL)+C(-2.500,-4,2,'#fff'))).join(''):L('M-44,-6 Q-28,6 -12,-4 M44,-6 Q28,6 12,-4',OL,5.500))
 +P('M-12,18 H12 L4,30 H-4Z',sz('#ff4a7a'),`stroke="${OL}" stroke-width="3.600" stroke-linejoin="round"`)+L('M0,30 V38 M0,38 Q-12,50 -22,42 M0,38 Q12,50 22,42',OL,4)+[[-18,34],[-24,28],[18,34],[24,28]].map(([x,y])=>C(x,y,1.900,OL)).join('')};
const jag21=a=>{const Y='#ffb81c',Y2='#ff9a1c',Y3='#ffd86a',K='#fff3cc';return G('translate(84,196)',
 /* tułów, łapy i ogon */
 L('M262,18 C318,20 318,-52 282,-60 C262,-62 262,-38 276,-36',OL,30)+L('M262,18 C318,20 318,-52 282,-60 C262,-62 262,-38 276,-36',Y2,19)+L('M300,6 l-14,-8 M311,-22 l-17,2 M299,-52 l-10,14',OL,6)
 +szyb([['M20,-22 C70,-70 120,-80 150,-76 L148,72 H20Z',Y],['M150,-76 C214,-74 262,-44 272,6 C278,44 262,66 236,72 H148Z',Y2],['M170,20 C196,-2 238,8 246,40 C250,64 240,78 214,80 H164Z',Y3],['M10,40 H170 L166,84 H20Z',K]],6)
 +[[84,-46,10],[116,-56,9],[104,-20,11],[140,-34,10],[172,-52,10],[204,-42,11],[184,-18,10],[232,-18,10],[214,8,8],[242,14,8],[134,0,10],[160,4,9],[206,40,9],[230,52,7],[186,44,8],[92,10,9]].map(([x,y,r])=>cet(x,y,r)).join('')
 +szyb([['M150,86 C150,66 196,62 210,78 C218,92 208,104 190,104 H150Z',Y3],['M-6,86 C-6,62 60,60 74,78 C82,94 74,106 54,106 H-6Z',Y3],['M66,84 C70,66 116,64 128,80 C134,94 126,106 108,106 H60Z',Y]],5)+L('M8,104 v-12 M26,104 v-14 M44,104 v-12 M78,104 v-12 M94,104 v-13 M164,102 v-11 M180,102 v-12',OL,3.600)+jgl21(a))};
/* tło sceny: szyby biegną od zwierzęcia na boki */
const tlo21=(x,y,A,n=22)=>siatk(x,y,[0,70,124,184,250,330,430,560].slice(0,A.length+1),n,(i,j)=>sz(nier(A[i],i,j)),{z:1,w:4});
const sj21=a=>tlo21(84,196,['#fff6b0','#ffd84a','#ff9a3a','#f0507a','#b02ab8','#5a2ad8','#3a1ab0'])
 +szyb([['M-10,-10 H70 C56,60 90,90 60,140 C40,110 10,90 -10,96Z','#b8501c'],['M70,-10 H150 C130,40 150,80 120,120 C96,90 84,60 70,-10Z','#8a2a3a'],['M300,-10 H410 V120 C380,90 350,110 330,150 C320,90 300,50 300,-10Z','#b8501c'],['M250,-10 H300 C300,50 320,90 330,150 C290,120 260,70 250,-10Z','#8a2a3a']],6)
 +lis21(24,330,-24,1.1,'#12b850')+lis21(380,320,24,1.2,'#0a9a6a')+lis21(200,120,-60,.7,'#12b850')+lis21(214,120,38,.72,'#5ad82a')
 +szyb([['M-10,296 Q100,276 200,292 T410,284 V410 H-10Z','#12c87a'],['M-10,344 Q110,326 210,342 T410,334 V410 H-10Z','#0a8a6a']],6)+jag21(a)
 +lis21(60,424,-32,.9,'#5ad82a')+lis21(130,430,10,.8,'#12b850')+lis21(300,430,-12,.86,'#5ad82a')+lis21(360,428,28,.9,'#12b850')+kwi21(216,356,.9,'#ff3a8a')+kwi21(28,366,.8,'#ff7a1c')+kwi21(376,372,.8,'#c83af0')+szkl(84,190,430)+rama();
/* oko jaguara: tęczówka to zielone szkło */
/* otwór po wyjętej szybie: świeci przez niego słońce */
const dzi21=r=>C(0,0,r,gu(r,'#ffffff','#fff3b8','#ffc85a'))+rot(16,i=>P(`M${f2(-r*.05)},${f2(-r*.3)} L0,${f2(-r*(i%2?.96:.8))} L${f2(r*.05)},${f2(-r*.3)}Z`,'#fff','opacity=".75"'))+olk(0,0,r,r*.08);
const oj21=f=>tlo21(200,200,['#fff3cc','#ffd86a','#ffc42a','#ffa01c','#ff7a1c'],20)
 +[[40,60],[110,28],[200,16],[290,28],[362,62],[30,350],[372,346],[120,384],[286,384]].map(([x,y])=>cet(x,y,17)).join('')
 +P('M4,212 Q96,66 214,74 Q336,84 398,196 Q300,320 196,322 Q84,318 4,212Z','#fff',`stroke="${OL}" stroke-width="13" stroke-linejoin="round"`)+L('M4,212 Q96,66 214,74 Q336,84 398,196','#ffe88a',4)
 +G('translate(200,198)',(f.gz?dzi21(104):szk21('z',104))+C(0,0,46,OL)+C(-30,-34,17,'#fff','opacity=".9"')+C(24,30,8,'#fff','opacity=".6"'))+szkl(200,190,340)+rama();
/* ---- kwezal w dziupli ---- */
const pio21=(x,y,a,k,c)=>G(`translate(${x},${y}) rotate(${a}) scale(${k})`,P('M0,0 C-15,-18 -14,-46 0,-62 C14,-46 15,-18 0,0Z',sz(c),`stroke="${OL}" stroke-width="3.600" stroke-linejoin="round"`)+L('M0,-6 V-48',OL,1.800));
const kwe21=a=>L('M190,270 C176,320 196,360 172,420 M210,270 C226,320 204,362 232,420',OL,25)+L('M190,270 C176,320 196,360 172,420','#08c48a',16)+L('M210,270 C226,320 204,362 232,420','#12c8e0',16)
 +P('M200,150 C150,150 138,196 144,232 C150,268 176,284 200,286 C224,284 250,268 256,232 C262,196 250,150 200,150Z',sz('#12d08a'),`stroke="${OL}" stroke-width="6"`)
 +P('M200,206 C172,206 162,226 166,246 C170,270 186,280 200,282 C214,280 230,270 234,246 C238,226 228,206 200,206Z',sz('#f0163a'),`stroke="${OL}" stroke-width="5"`)+L('M176,240 q8,8 16,0 q8,8 16,0 q8,8 16,0 M184,256 q8,8 16,0 q8,8 16,0','#8a0a2a',2.600)
 +[-1,1].map(d=>G(`translate(200,0) scale(${d},1)`,szyb([['M46,176 C64,196 66,240 44,276 C34,262 32,230 36,206Z','#08a8a0'],['M30,184 C46,176 54,186 50,206 C46,240 40,262 30,272 C24,250 22,214 30,184Z','#12c87a']],4.600)+L('M40,206 q-6,8 -12,8 M40,226 q-6,8 -12,8 M37,246 q-5,6 -9,6',OL,2.400))).join('')
 +rep(9,i=>P('M0,-34 L-7,-60 Q0,-70 7,-60Z',sz(['#12e09a','#08c48a','#8ae02a'][i%3]),`stroke="${OL}" stroke-width="3.400" stroke-linejoin="round" transform="translate(200,160) rotate(${-64+i*16})"`))+C(200,160,38,sz('#12d08a'),`stroke="${OL}" stroke-width="6"`)
 +(a?[-15,15].map(x=>C(200+x,156,8,'#1a0a2a')+C(197+x,152,2.800,'#fff')).join(''):L('M178,158 q8,7 15,0 M207,158 q8,7 15,0',OL,5))+P('M188,168 H212 L200,188Z',sz('#ffc21c'),`stroke="${OL}" stroke-width="4" stroke-linejoin="round"`);
const kor2=(A,o='')=>{let s=[];const X=[-10,40,84,118,150,250,284,322,364,410];for(let i=0;i<9;i++)for(let j=0;j<4;j++){const y0=j*118-60+(i%2)*46,w=k=>(X[k]+Math.sin((y0+k*90)/70)*7);s.push([`M${f2(w(i))},${y0} C${f2(w(i)+6)},${y0+40} ${f2(w(i)-6)},${y0+80} ${f2(w(i))},${y0+118} L${f2(w(i+1))},${y0+118} C${f2(w(i+1)-6)},${y0+80} ${f2(w(i+1)+6)},${y0+40} ${f2(w(i+1))},${y0}Z`,nier(A[(i+j*2)%A.length],i,j)])}return R(0,0,400,400,'#4a1438')+szyb(s,5)};
const sq21=(a,o)=>kor2(['#b8501c','#8a2a3a','#d8762a','#a83a4a','#7a1e4a'])+C(200,206,112,sz('#5a1a6a'),`stroke="${OL}" stroke-width="16"`)+C(200,206,112,'none','stroke="#ffb01c" stroke-width="6"')+siatk(200,206,[0,56,104],i=>i?20:10,(i,j)=>sz(nier(['#8a2ad8','#4a1a98'][i],i,j)),{z:1,w:4})
 +(o?[[176,276,-8],[222,278,10]].map(([x,y,r])=>EL(x,y,19,24,gj('#8ae8ff'),`stroke="${OL}" stroke-width="5" transform="rotate(${r} ${x} ${y})"`)).join('')+L('M118,292 Q200,326 284,292 M130,302 Q200,336 270,302',OL,11)+L('M118,292 Q200,326 284,292 M130,302 Q200,336 270,302','#e8a03a',5):kwe21(a))
 +lis21(40,120,-50,.95,'#12b850')+lis21(356,96,44,1,'#0a9a6a')+lis21(38,330,-110,.9,'#5ad82a')+lis21(370,330,96,.86,'#12b850')+kwi21(66,232,.9,'#c83af0')+kwi21(344,212,.9,'#ff3a8a')+kwi21(330,372,.7,'#ff7a1c')+szkl(200,200,340)+rama();
/* ---- ara: śpiąc, wisi głową w dół ---- */
const arl21=a=>{const R='#f0163a';return P('M-4,-150 C-46,-148 -56,-108 -46,-74 C-34,-52 28,-52 36,-76 C46,-108 34,-150 -4,-150Z',sz(R),`stroke="${OL}" stroke-width="6"`)+P('M4,-130 C-26,-128 -32,-104 -24,-86 C-12,-74 20,-76 30,-88 C36,-108 28,-130 4,-130Z',sz('#fbf6ff'),`stroke="${OL}" stroke-width="4.600"`)+L('M-16,-94 h16 M-14,-86 h18 M-18,-102 h10',R,2.200)
 +(a?C(4,-112,8.500,'#ffe04a',`stroke="${OL}" stroke-width="3"`)+C(5,-112,4,OL)+C(3,-114.500,1.500,'#fff'):L('M-6,-112 q9,8 18,0',OL,4.600))
 +szyb([['M24,-128 C60,-130 76,-100 66,-66 C60,-84 46,-92 28,-90Z','#fff3d8'],['M28,-90 C44,-92 54,-86 56,-74 C48,-66 34,-68 26,-76Z','#3a1a5a']],4.600)};
const ara21=a=>{const R='#f0163a',R2='#c80e4a';return szyb([['M-20,40 C-30,110 -22,170 -8,206 L4,206 C6,170 4,110 6,40Z',R],['M6,40 C4,110 6,170 4,206 L18,200 C30,150 32,100 24,40Z','#1c6af0'],['M-20,40 C-40,90 -40,140 -26,182 L-14,186 C-22,140 -22,90 -6,44Z','#ff7a1c']],5)
 +szyb([['M0,-70 C-44,-66 -58,-20 -46,30 C-38,64 -14,78 4,76 L10,0Z',R],['M0,-70 C34,-64 48,-20 40,30 C34,60 20,74 4,76 L10,0Z',R2]],6)
 +szyb([['M-14,-46 C-58,-34 -70,10 -58,50 C-40,44 -20,20 -10,-10Z',R],['M-58,50 C-40,44 -20,20 -10,-10 L-2,10 C-10,50 -30,76 -50,84Z','#ffc21c'],['M-50,84 C-30,76 -10,50 -2,10 L8,24 C2,66 -18,98 -42,112Z','#1c6af0']],5)+L('M-54,20 L-34,10 M-50,36 L-26,20 M-40,62 L-18,40 M-32,72 L-12,48 M-32,92 L-8,62',OL,2.600)+arl21(a)};
const ara2=(a)=>G('translate(200,200)',G(a?'':'rotate(180)',G('translate(0,-20) scale(.98)',ara21(a)+L('M-14,72 q-4,14 6,20 M12,72 q-4,14 6,20',OL,11)+L('M-14,72 q-4,14 6,20 M12,72 q-4,14 6,20','#8a7ac8',4))));
const sm21=a=>tlo21(a?200:200,a?78:322,['#fff0a0','#ffc42a','#ff7a2a','#f03a8a','#a82ae0','#4a2ae0','#1c4ae8'],24)
 +[[36,60,46,'#0a9a6a'],[92,20,40,'#12b850'],[330,44,48,'#12b850'],[380,110,40,'#0a9a6a'],[28,340,44,'#12b850'],[84,392,44,'#5ad82a'],[374,330,46,'#0a9a6a'],[322,392,42,'#12b850']].map(([x,y,r,c],i)=>C(x,y,r,sz(c),`stroke="${OL}" stroke-width="6"`)+rep(6,k=>{const[u,v]=pm(r*.58,k*60+i*20);return C(f2(x+u),f2(y+v),r*.17,sz(['#ffd01c','#ff4a8a','#c8f03a'][(i+k)%3]),`stroke="${OL}" stroke-width="2.600"`)})).join('')
 +ara2(a)+szyb([['M-10,258 C60,244 130,268 200,256 S340,246 410,262 V282 C340,266 270,276 200,278 S60,266 -10,280Z','#b8501c']],6)+[[60,250,-30],[118,266,150],[300,252,28],[350,270,160]].map(([x,y,r])=>lis21(x,y,r,.52,'#5ad82a')).join('')+szkl(200,a?90:310,340)+rama();
/* policzek ary z bliska */
const mf21=f=>tlo21(214,200,['#fbf6ff','#ffe0e8','#ff8a9a','#f0304a','#d8143a'],22)
 +szyb([['M330,60 C420,40 460,140 430,300 C410,240 380,226 336,230Z','#fff3d8'],['M336,230 C380,226 410,240 430,300 L410,350 C380,350 346,320 330,290Z','#3a1a5a']],7)
 +P('M214,46 C104,44 62,130 84,226 C104,330 250,366 322,300 C356,250 350,110 300,70 C276,52 246,46 214,46Z',sz('#f4ecff'),`stroke="${OL}" stroke-width="10"`)
 +rep(6,i=>L(`M${96+i*3},${236+i*16} q30,${10-i} 60,0 t60,0 t${60-i*8},0`,'#f0304a',4.600))+G('translate(214,176)',(f.wz?dzi21(84):szk21('b',84))+C(0,0,40,'#ffe04a',`stroke="${OL}" stroke-width="5"`)+C(0,0,20,OL)+C(-9,-10,7,'#fff'))+szkl(214,176,330)+rama();
/* ---- jabiru w lagunie: biały bocian z czarną głową ---- */
const jbl21=()=>C(258,84,27,sz('#221440'),`stroke="${OL}" stroke-width="6"`)+szyb([['M236,72 C190,70 150,86 122,118 C160,112 200,108 238,100Z','#4a3a8a'],['M238,100 C200,108 160,112 122,118 C160,128 206,122 246,106Z','#1a1030']],5)+C(252,78,6.500,'#ffc21c',`stroke="${OL}" stroke-width="2"`)+C(251,78,3,OL);
const jab21=a=>L('M306,262 V372 M334,262 V360',OL,13)+L('M306,262 V372 M334,262 V360','#5a4a8a',5.500)+EL(306,374,26,6,'none',`stroke="${OL}" stroke-width="4"`)+EL(334,362,24,6,'none',`stroke="${OL}" stroke-width="4"`)
 +(a?szyb([['M286,196 C250,170 240,130 252,98 L276,96 C272,130 286,158 316,176Z','#1a1030'],['M262,176 C254,164 250,152 250,140 L275,136 C278,152 288,166 304,176 L286,196Z','#f0163a']],5):'')
 +szyb([['M268,206 C276,160 330,136 372,158 C400,174 404,214 384,244 C362,276 306,280 282,254 C268,240 264,222 268,206Z','#fbf6ff'],['M300,186 C330,160 380,170 396,206 C392,240 366,262 334,262 C312,246 300,216 300,186Z','#e4dcff'],['M330,190 C352,180 384,190 402,222 C412,240 408,256 400,264 C376,262 346,246 336,226Z','#ffffff']],5)+L('M340,204 q20,2 34,16 M344,222 q18,4 30,16 M318,206 q2,22 18,38',OL,3)
 +(a?jbl21()
  :szyb([['M300,150 C282,152 270,170 276,196 C282,212 300,214 312,204 C322,190 320,156 300,150Z','#221440'],['M284,200 C286,232 300,262 326,282 C322,250 318,222 310,204Z','#4a3a8a'],['M296,152 C310,140 332,144 338,160 L316,178Z','#f0163a']],5)+L('M284,180 q7,7 15,2','#fff',3.600));
const sb21=a=>siatk(322,200,[0,70,120,180,250,330,430],i=>26,(i,j)=>sz(nier(['#ffffff','#e0f0ff','#9ae4ff','#4ab8ff','#4a7af8','#6a3ae8'][i],i,j)),{z:1,w:4})
 +szyb([['M-10,176 L40,120 L84,166 L130,132 L190,184 L240,190 V210 H-10Z','#12b880'],['M-10,196 Q100,180 240,196 V214 H-10Z','#0a8a6a']],5)
 +pasy([212,246,286,330,372,412],{n:5,a:6,l:140,w:4.400},(i,j)=>sz(nier(['#8af0ff','#2ad0f8','#1c98f8','#2a5af0','#4a2ad8'][i],i,j)))
 +[[70,262,1],[150,306,1.2],[60,350,1.300],[216,372,1]].map(([x,y,k],i)=>G(`translate(${x},${y}) scale(${k})`,EL(0,6,34,9,sz('#0a9a6a'),`stroke="${OL}" stroke-width="4"`)+[-50,-25,0,25,50].map(q=>P('M0,2 C-9,-8 -8,-22 0,-30 C8,-22 9,-8 0,2Z',sz(['#ffffff','#ffc8f0','#ff7ad0'][(i+Math.abs(q)/25)%3]),`stroke="${OL}" stroke-width="2.800" transform="rotate(${q})"`)).join('')+C(0,-6,4,'#ffd01c'))).join('')
 +[18,34,52].map((x,i)=>L(`M${x},410 Q${x+4},${250-i*26} ${x+(i-1)*16},${200-i*30}`,OL,8)+L(`M${x},410 Q${x+4},${250-i*26} ${x+(i-1)*16},${200-i*30}`,'#5ad82a',3)+EL(x+(i-1)*16,190-i*30,6,17,'#b8501c',`stroke="${OL}" stroke-width="3"`)).join('')
 +jab21(a)+szkl(322,190,430)+rama();
/* głowa jabiru z bliska */
const bh21=f=>tlo21(230,200,['#f4ecff','#c8f0ff','#6ac8ff','#4a7af8','#5a2ae0'],22)
 +szyb([['M120,120 C40,130 -20,170 -60,220 L-10,236 C40,226 90,222 130,226Z','#4a3a8a'],['M130,226 C90,222 40,226 -10,236 V276 C50,270 100,262 146,262Z','#221440']],8)
 +P('M230,56 C130,56 86,130 96,206 C106,290 190,330 260,330 L300,410 H410 V210 C390,110 320,56 230,56Z',sz('#2a1a50'),`stroke="${OL}" stroke-width="11" stroke-linejoin="round"`)+szyb([['M260,330 L300,410 H410 V300 C370,336 310,344 260,330Z','#f0163a']],8)+L('M330,120 q22,22 26,52 M346,250 q-14,28 -40,42','#6a5ab0',5)
 +G('translate(220,190)',f.cz?dzi21(88)+C(0,0,38,'none',`stroke="${OL}" stroke-width="13"`)+C(0,0,38,'none','stroke="#ffc21c" stroke-width="7"'):szk21('c',88)+C(0,0,38,'none','stroke="#ffc21c" stroke-width="8"')+C(-28,-30,12,'#fff','opacity=".85"'))+szkl(220,180,340)+rama();
/* ---- nietoperz w jaskini: budzi go cień ---- */
const niet=(a)=>[-1,1].map(d=>G(`scale(${d},1)`,a?szyb([['M8,-6 C40,-44 96,-62 150,-46 C138,-30 138,-14 146,4 C124,-4 110,4 104,26 C88,10 70,12 60,36 C46,20 28,18 8,34Z','#7a2ae0'],['M8,-6 C40,-44 96,-62 150,-46 C112,-40 70,-20 60,36 C52,10 34,0 8,2Z','#a83af0']],4.600):szyb([['M0,-34 C34,-30 46,10 40,56 C34,92 14,116 0,124Z','#7a2ae0'],['M0,-34 C22,-20 30,20 24,60 C18,92 8,110 0,124Z','#a83af0']],5))).join('')
 +(a?EL(0,10,17,28,sz('#d8641c'),`stroke="${OL}" stroke-width="4.600"`):'')
 +G(a?'translate(0,-22)':'translate(0,132) rotate(180) scale(1.18)',[-1,1].map(d=>G(`scale(${d},1)`,P('M6,-14 C10,-44 30,-46 30,-40 C32,-22 26,-8 18,-2Z',sz('#ff8a4a'),`stroke="${OL}" stroke-width="4" stroke-linejoin="round"`))).join('')+C(0,0,22,sz('#e8783a'),`stroke="${OL}" stroke-width="4.600"`)+P('M0,-10 L7,6 H-7Z',sz('#ff4a8a'),`stroke="${OL}" stroke-width="2.600" stroke-linejoin="round"`)
 +(a?[-10,10].map(x=>C(x,-4,4.600,'#ffe04a',`stroke="${OL}" stroke-width="2"`)+C(x,-4,1.800,OL)).join(''):L('M-15,-4 q5,4 9,0 M6,-4 q5,4 9,0',OL,3))+L('M-8,12 Q0,17 8,12',OL,3)+P('M-6,13 l2,6 l2,-5Z M6,13 l-2,6 l-2,-5Z','#fff',`stroke="${OL}" stroke-width="1.200"`));
/* jaskinia: czterolistny otwór w skale, w głębi światło */
const jas21=(on)=>kor22(['#4a2a9a','#6a2ab8','#3a1a88','#8a2ab0','#2a3ab8'])+P(LIS(78,112),gx(200,214,190,'#fff0b0','#ff9a3a','#d8246a','#5a1a9a'),`stroke="${OL}" stroke-width="16" stroke-linejoin="round"`)+P(LIS(78,112),'none','stroke="#ffc21c" stroke-width="5" stroke-linejoin="round"')
 +`<g clip-path="url(#k21m)">${siatk(200,220,[0,44,86,134,190],i=>i?20:10,(i,j)=>sz(nier((on?['#fff6c0','#ffd84a','#ff8a2a','#e0306a']:['#5a2ab0','#4a1f98','#3a1680','#2a0f68'])[i],i,j)),{z:1,w:4})}</g>`;
const kor22=A=>{const s=[];for(let j=0;j<7;j++)for(let i=0;i<6;i++){const o=j%2?-40:0,x=i*84+o-10,y=j*62-14,q=(a,b)=>`${f2(a+Math.sin(a*.7+b)*7)},${f2(b+Math.cos(b*.6+a)*7)}`;s.push([`M${q(x,y)} L${q(x+84,y)} L${q(x+84,y+62)} L${q(x,y+62)}Z`,nier(A[(i*2+j*3)%A.length],i,j)])}return R(0,0,400,400,'#2a1266')+szyb(s,6)};
const sta21=(x,h,c,d=1)=>G(`translate(${x},${d>0?-6:406}) scale(1,${d})`,szyb([[`M-16,0 H0 V${h} Z`,c],[`M0,0 H16 L0,${h}Z`,ton(c,-.1)]],4.600));
const sn21=(a,o)=>jas21(a)+[[24,74,'#7a3af0'],[60,46,'#a83ae0'],[120,34,'#5a4af8'],[284,40,'#7a3af0'],[340,64,'#a83ae0'],[380,90,'#5a4af8']].map(([x,h,c])=>sta21(x,h,c)).join('')+[[40,70,'#ff5a9a'],[96,40,'#ff8a3a'],[312,46,'#ff8a3a'],[364,78,'#ff5a9a']].map(([x,h,c])=>sta21(x,h,c,-1)).join('')
 +(o?szyb([['M120,322 H280 L296,346 H104Z','#ffd84a'],['M104,346 H296 L316,372 H84Z','#ff9a3a'],['M84,372 H316 L340,410 H60Z','#e0306a']],5):G('translate(200,30)',L('M-8,-20 V-34 M8,-20 V-34',OL,6)+niet(a)))+szkl(200,a?210:80,330)+rama();
/* ---- drzewo świata: cała dżungla w jednym obrazie; w pniu, koronie i korzeniach siedzą te same sceny, tylko małe ---- */
const wst=(x,y,k,clip,s)=>`<g transform="translate(${x},${y}) scale(${k})"><g clip-path="url(#${clip})">${s}</g></g>`;
const SM=new Map(),sm=(k,fn)=>{let s=SM.get(k);if(!s)SM.set(k,s=fn());return s};
const kron=(x,y,r,c,i)=>C(x,y,r,sz(c),`stroke="${OL}" stroke-width="5"`)+rep(6,k=>{const[u,v]=pm(r*.62,k*60+i*23);return C(f2(x+u),f2(y+v),f2(r*.15),sz(['#ffd01c','#ff4a8a','#c8f03a'][(i+k)%3]),`stroke="${OL}" stroke-width="2"`)});
const nb21=()=>siatk(200,214,[0,60,110,160,214,270,340],i=>i?28:14,(i,j)=>sz(nier(['#fff6c0','#ffe06a','#8af0e0','#38c8f8','#3a7af8','#5a3ae8'][i],i,j)),{z:1,w:4});
const kr21=()=>[[96,140,30,'#12b850'],[304,140,30,'#0a9a6a'],[126,104,36,'#5ad82a'],[274,104,36,'#12b850'],[158,74,32,'#0a9a6a'],[242,74,32,'#5ad82a'],[200,62,30,'#12b850'],[150,140,30,'#0a9a6a'],[250,140,30,'#12b850']].map(([x,y,r,c],i)=>kron(x,y,r,c,i)).join('');
const pn21=()=>szyb([['M172,128 C178,190 176,226 164,256 C150,290 116,300 84,304 L130,312 C160,308 184,296 192,268 L196,128Z','#b8501c'],['M196,128 L192,268 L200,300 L208,268 L204,128Z','#d8762a'],['M204,128 L208,268 C216,296 240,308 270,312 L316,304 C284,300 250,290 236,256 C224,226 222,190 228,128Z','#8a2a3a']],6)+L('M180,160 V230 M220,166 V240 M168,276 Q160,290 140,298 M232,276 Q240,290 260,298',OL,3);
const zl21=()=>szyb([['M-10,250 Q40,232 90,250 T190,300 V320 H-10Z','#12c87a'],['M-10,284 Q60,270 120,292 L190,304 V352 H-10Z','#5ad82a'],['M-10,330 Q70,318 150,340 V410 H-10Z','#0a9a5a']],5)+kwi21(20,362,.7,'#ff3a8a')+kwi21(96,370,.62,'#ffb01c')+kwi21(52,386,.5,'#c83af0')+lis21(132,398,18,.5,'#5ad82a')+lis21(8,300,20,.6,'#12b850');
const wo21=()=>szyb([['M210,300 Q300,226 410,246 V290 H210Z','#12b880']],5)+pasy([276,304,334,366,412],{n:3,a:5,l:90,w:4,x0:208,x1:410},(i,j)=>sz(nier(['#8af0ff','#2ad0f8','#1c98f8','#2a5af0'][i],i,j)))+kwi21(276,372,.56,'#ff8ad8')+kwi21(376,378,.66,'#ffffff')+kwi21(326,390,.5,'#ffc8f0');
const po21=()=>szyb([['M134,308 H266 L286,410 H114Z','#4a2a9a']],6)+szyb([['M134,308 L164,306 L150,352 L122,360Z','#6a2ab8'],['M266,308 L236,306 L250,352 L278,360Z','#6a2ab8'],['M122,360 L150,352 L160,410 H114Z','#3a1a88'],['M278,360 L250,352 L240,410 H286Z','#8a2ab0']],5);
const kra=(k,on,fn)=>on?fn():sm('g'+k,()=>szar(fn()));
/* tęcza nad drzewem: siedem pasów szkła */
const tz21=()=>`<g class="tz21">${tecz(200,214,160,7.7,28)}</g>`;
const dz21=f=>kra('n',f.t,nb21)+(f.t?tz21():'')+kra('z',f.j,zl21)+kra('w',f.b,wo21)+kra('p',f.n,po21)+kra('d',f.q,pn21)+kra('k',f.m,kr21)
 +wst(152,44,.24,'k21c',V.x_m.draw(f))+olk(200,92,44,7)+wst(150,146,.25,'k21d',V.x_q.draw(f))+wst(4,226,.29,'k21c',V.x_j.draw(f))+olk(62,284,54,8)+wst(280,226,.29,'k21c',V.x_b.draw(f))+olk(338,284,54,8)+wst(146,292,.27,'k21e',V.x_n.draw(f))+P(LIS(82,112),'none',`stroke="${OL}" stroke-width="22" transform="translate(146,292) scale(.27)"`)+szkl(200,150,380)+rama();
/* ---- Pani Tęcza: stara bogini z wężem we włosach i dzbanem ---- */
const dzb21=(p)=>szyb([['M-34,-26 H34 L42,-14 H-42Z','#ffc21c'],['M-28,-14 H28 C60,8 58,56 24,70 H-24 C-58,56 -60,8 -28,-14Z','#e8641c'],['M-47,14 C-54,38 -44,58 -24,70 H24 C44,58 54,38 47,14Z','#d8246a']],5)+L('M-40,24 l10,-9 l10,9 l10,-9 l10,9 l10,-9 l10,9 l10,-9 l10,9',OL,8)+L('M-40,24 l10,-9 l10,9 l10,-9 l10,9 l10,-9 l10,9 l10,-9 l10,9','#ffe88a',3.600);
const waz21=()=>{const d='M-46,-34 C-64,-62 -40,-88 -14,-76 C10,-66 26,-92 48,-80 C68,-68 58,-42 40,-36';return L(d,OL,25)+L(d,'#08c48a',16)+`<path d="${d}" fill="none" stroke="#ffe04a" stroke-width="7" stroke-dasharray="6 13" stroke-linecap="round"/>`+G('translate(38,-34) rotate(38)',P('M-12,-12 C6,-20 28,-12 34,0 C28,12 6,18 -12,12Z',sz('#12d8a0'),`stroke="${OL}" stroke-width="4.600" stroke-linejoin="round"`)+C(10,-5,4.600,'#ffe04a',`stroke="${OL}" stroke-width="2.200"`)+C(11,-5,1.800,OL)+L('M34,0 h13 l7,-5 M47,0 l7,5','#ff2a4a',3))};
const glo21=(a)=>{const S='#d88a5a';return P('M-40,-14 C-46,-50 -20,-58 0,-58 C20,-58 46,-50 40,-14 C52,10 50,40 44,58 L26,40 H-26 L-44,58 C-50,40 -52,10 -40,-14Z',sz('#f4ecff'),`stroke="${OL}" stroke-width="5" stroke-linejoin="round"`)+L('M-38,4 Q-44,28 -40,44 M38,4 Q44,28 40,44 M-32,10 Q-36,30 -33,42 M32,10 Q36,30 33,42','#a89ad8',2.600)
 +twarz({s:S,k:'#4a1a10',z:!a,m:2,e:'#08a87a',u:'#c8244a'}).replace('<g','<g')+L('M-18,-24 Q-9,-28 -2,-24 M2,-24 Q9,-28 18,-24 M-14,-30 Q0,-35 14,-30 M-21,2 Q-19,8 -14,10 M21,2 Q19,8 14,10 M-15,15 Q-17,22 -13,27 M15,15 Q17,22 13,27','#8a4a2a',1.900)
 +[-1,1].map(d=>C(d*30,8,10,sz('#12c8e0'),`stroke="${OL}" stroke-width="4"`)+C(d*30,8,3.600,'#ffe04a')).join('')};
/* spódnica w tęczowe pasy i bluzka */
const cia21=()=>szyb([['M-64,58 C-60,36 -36,34 -20,36 L0,54 L20,36 C36,34 60,36 64,58 L74,112 H-74Z','#fbf6ff']],6)+[-1,1].map(d=>G(`scale(${d},1)`,L('M26,50 l10,8 l10,-8 M24,64 l12,9 l12,-9','#f0163a',4.600)+L('M28,82 l10,8 l10,-8','#1c6af0',4.600))).join('')
 +rep(7,i=>P(`M${f2(-74-i*9)},${112+i*13} H${f2(74+i*9)} L${f2(83+i*9)},${125+i*13} H${f2(-83-i*9)}Z`,sz(TCZ[i]),`stroke="${OL}" stroke-width="3.400" stroke-linejoin="round"`))+[1,3,5].map(i=>L(`M${f2(-70-i*9)},${121+i*13} ${rep(18,k=>`l${f2((140+i*18)/18)},${k%2?5:-5} `)}`,'#ffffff',1.700,'opacity=".75"')).join('');
const pac21=()=>rep(9,i=>{const a=-64+i*16,[x,y]=pm(34,a+180);return C(f2(x),f2(y+18),6,sz(i%2?'#12c8a0':'#1cb0f0'),`stroke="${OL}" stroke-width="2.400"`)});
const spi21=(a)=>cia21()+glo21(a)+pac21()+waz21()+G('translate(0,104) scale(.92)',dzb21())+[-1,1].map(d=>G(`scale(${d},1)`,L('M56,62 C76,92 66,120 38,120',OL,21)+L('M56,62 C76,92 66,120 38,120','#d88a5a',12.500)+L('M66,84 l-9,5 M66,94 l-9,3','#ffd01c',4))).join('');
const gro21=()=>jas21(0).replace(/$/,'');
const jb21=(a)=>nieb19(200,150,[0,74,124,180,240,310,400],['#fff0a0','#ffb83a','#ff5a6a','#c82ab8','#6a2ae0','#2a1a98'],24)
 +[[20,96,'#7a3af0'],[58,60,'#ff5a9a'],[104,34,'#5a4af8'],[296,40,'#ff8a3a'],[342,70,'#7a3af0'],[382,104,'#5a4af8']].map(([x,h,c])=>sta21(x,h,c)).join('')
 +szyb([['M-10,330 Q100,306 200,318 T410,326 V410 H-10Z','#6a2ab8'],['M-10,366 Q110,350 220,362 T410,360 V410 H-10Z','#3a1a88']],6)
 +[[44,330,.7],[356,334,.8]].map(([x,y,k])=>G(`translate(${x},${y}) scale(${k})`,dzb21())).join('');
const bg21=f=>{const a=f.g;const s=(a?1:0)?jb21(1)+(f.bo?'':G('translate(200,156) scale(1.28)',spi21(1))):sm('gb',()=>szar(jb21(0)+G('translate(200,156) scale(1.28)',spi21(0))));return s+szkl(200,150,380)+rama()};
/* ---- niebo: bogini przechyla dzban, a z paszczy węża nieba leje się woda ---- */
const DW21='M-30,150 C10,40 90,16 160,40 C220,62 250,26 306,34 C346,40 366,62 362,96';
/* tułów węża: szyby łusek wzdłuż krzywej */
const krz21=(P0,n)=>{const o=[];P0.forEach(([a,b,c,d],k)=>{for(let i=k?1:0;i<=n;i++){const t=i/n,u=1-t,w=[u*u*u,3*u*u*t,3*u*t*t,t*t*t],v=[-3*u*u,3*u*u-6*u*t,6*u*t-3*t*t,3*t*t],q=[a,b,c,d],s=(W,j)=>q.reduce((m,p,l)=>m+p[j]*W[l],0),x=s(w,0),y=s(w,1),dx=s(v,0),dy=s(v,1),L0=Math.hypot(dx,dy)||1;o.push([x,y,dx/L0,dy/L0])}});return o};
const lus21=(pt,w,cf,lw=4)=>{let s='',d='';for(let i=0;i<pt.length-1;i++){const[x,y,a,b]=pt[i],[u,v,c,e]=pt[i+1],W0=w(i/(pt.length-1)),W1=w((i+1)/(pt.length-1));[-1,1].forEach((k,j)=>{const p=`M${f2(x)},${f2(y)} L${f2(x-k*b*W0)},${f2(y+k*a*W0)} L${f2(u-k*e*W1)},${f2(v+k*c*W1)} L${f2(u)},${f2(v)}Z`;s+=P(p,sz(cf(i,j)));d+=p})}return s+ol(d,lw)};
const lbw21=()=>szyb([['M-34,-20 C-20,-46 22,-50 44,-30 L84,-22 C94,-18 94,-4 84,-2 L38,-2 L-30,12Z','#12d08a'],['M-30,12 L38,-2 L72,18 C80,26 70,36 58,32 L10,30 C-10,30 -26,26 -30,12Z','#08a8b0']],5.500)+P('M38,-2 L48,8 L56,-2Z M62,-2 L70,8 L77,-2Z','#fff',`stroke="${OL}" stroke-width="2.400" stroke-linejoin="round"`)+C(16,-24,11,'#ffe04a',`stroke="${OL}" stroke-width="4.400"`)+C(18,-24,4.600,OL)+C(80,-14,3,OL)
 +[['#ff3a5a',-30],['#ffd01c',-52],['#ff7a1c',-74],['#c83af0',-96]].map(([c,a],i)=>G(`translate(-26,-16) rotate(${a})`,P('M0,0 C-9,-16 -8,-38 0,-54 C8,-38 9,-16 0,0Z',sz(c),`stroke="${OL}" stroke-width="3.400" stroke-linejoin="round"`))).join('');
const chm21=(x,y,k,A)=>G(`translate(${x},${y}) scale(${k})`,[[-54,8,26],[54,8,26],[-26,-8,32],[28,-6,30],[0,4,36]].map(([a,b,r],i)=>C(a,b,r,sz(A[i%A.length]),`stroke="${OL}" stroke-width="6"`)+P(wyc(a,b,r*.5,r*.62,200,320),'#fff','opacity=".6"')).join(''));
/* strumień wody: trzy pasy szkła */
const str21=(d,w)=>L(d,OL,w+7,'stroke-linecap="butt"')+L(d,'#1c98f8',w,'stroke-linecap="butt"')+`<g transform="translate(${-w*.22},0)">${L(d,'#7af0ff',w*.36,'stroke-linecap="butt"')}</g>`+`<g transform="translate(${w*.3},0)">${L(d,'#2a5af0',w*.22,'stroke-linecap="butt"')}</g>`;
const dsz21=(x0,x1,y0,y1,n)=>rep(n,i=>{const x=x0+(x1-x0)*((i*.7549+.08)%1),y=y0+(y1-y0)*((i*.5698+.1)%1);return L(`M${f2(x)},${f2(y)} l-5,17`,OL,7)+L(`M${f2(x)},${f2(y)} l-5,17`,['#7af0ff','#2ab8ff','#e8fbff'][i%3],3.400)});
const PW21=krz21([[[-30,150],[10,40],[90,16],[160,40]],[[160,40],[214,64],[250,44],[300,56]]],13);
const nie21=f=>nieb19(170,170,[0,70,120,176,236,300,380],['#fff6c0','#ffc84a','#ff6a5a','#d82aa0','#7a2ae0','#2a2ac8'],24)
 +str21('M346,112 C356,160 350,260 358,410',26)+lus21(PW21,t=>10+16*Math.min(1,t*2.2),(i,j)=>[['#12c87a','#ffd01c'],['#08a8b0','#ff7a1c'],['#8ae02a','#ff4a8a']][i%3][j])+G('translate(312,64) rotate(54) scale(.84)',lbw21())
 +G('translate(150,176) scale(.98)',cia21()+glo21(1)+pac21()+waz21())+str21('M262,222 C290,226 292,270 292,410',34)
 +L('M214,232 C230,226 240,206 238,186',OL,21)+L('M214,232 C230,226 240,206 238,186','#d88a5a',12.500)+G('translate(246,214) rotate(112) scale(.84)',dzb21())
 +L('M92,236 C100,280 168,290 226,262',OL,21)+L('M92,236 C100,280 168,290 226,262','#d88a5a',12.500)+L('M118,262 l7,-12 M129,266 l6,-12','#ffd01c',4)
 +chm21(66,330,.98,['#ffffff','#c8f0ff','#ffd0f0'])+chm21(176,346,.9,['#c8f0ff','#ffffff','#d8c8ff'])+chm21(330,338,.86,['#ffd0f0','#ffffff','#c8f0ff'])
 +dsz21(8,392,372,400,14)+szkl(170,140,360)+rama();
/* ---- widoki ---- */
/* czy na policzek ary pada czerwone światło: kafel stoi nad oknem */
const cz21=()=>{const a=has('x_mf'),w=has('x_w');return!!(a&&w&&S.f.or&&beside(a,w,'v'))};
V.x_w={name:'czterolistne okno',draw:okno21};
V.x_d={name:'drzewo świata',hs:[{r:[4,226,116,116],to:'x_j',n:'zwierzę między korzeniami'},{r:[150,146,100,100],to:'x_q',n:'dziupla'},{r:[152,44,96,96],to:'x_m',n:'ptak w koronie'},{r:[280,226,116,116],to:'x_b',n:'laguna'},{r:[146,292,108,108],to:'x_n',n:'jaskinia pod korzeniami'}],draw:f=>dz21(f)};
V.x_j={name:'jaguar',out:'x_d',hs:f=>f.j===1?[{r:[70,149,82,82],to:'x_je',n:'oko jaguara'}]:[],draw:f=>f.j?sj21(f.j===1):szar(sj21(0))};
V.x_je={name:'oko jaguara',out:'x_j',peel:{top:'x_z',under:'x_je',set:'gz',if:f=>!f.gz},draw:oj21};
V.x_q={name:'dziupla',out:'x_d',draw:f=>f.q?sq21(f.q===1,f.or):szar(sq21(0))};
V.x_m={name:'ara',out:'x_d',hs:f=>f.m===1?[{r:[154,32,100,100],to:'x_mf',n:'biały policzek ary'}]:[],draw:f=>f.m?sm21(f.m===1):szar(sm21(0))};
V.x_mf={name:'policzek ary',out:'x_m',peel:{top:'x_s',under:'x_mf',set:'wz',if:f=>!f.wz&&!cz21()},draw:mf21};
V.x_b={name:'laguna i jabiru',out:'x_d',hs:f=>f.b===1?[{r:[212,38,92,92],to:'x_bh',n:'głowa jabiru'}]:[],draw:f=>f.b?sb21(f.b===1):szar(sb21(0))};
V.x_bh={name:'głowa jabiru',out:'x_b',peel:{top:'x_e',under:'x_bh',set:'cz',if:f=>!f.cz},draw:bh21};
V.x_n={name:'jaskinia',out:'x_d',hs:f=>f.n===1?[{r:[120,140,160,160],to:'x_g',n:'schody w głąb jaskini'}]:[],draw:f=>f.n?sn21(1,f.n===1):szar(sn21(0))};
V.x_g={name:'stara bogini w jaskini',out:'x_n',peel:{top:'x_c',under:'x_g',set:'bo',if:f=>f.g===1&&!f.bo},draw:bg21};
V.x_c={cut:1,name:'Pani Tęcza',draw:()=>G('translate(200,156) scale(1.28)',spi21(1))};
V.x_ch={name:'niebo, z którego bogini leje deszcz',draw:nie21};
const KR21={z:[200,198,104],b:[214,176,84],c:[220,190,88]};
[['x_z','z','zielona szyba'],['x_s','b','biała szyba'],['x_e','c','czarna szyba']].forEach(([v,c,name])=>{const[x,y,r]=KR21[c];V[v]={cut:1,name,draw:()=>G(`translate(${x},${y})`,szk21(c,r))}});
/* ---- światło z okna na sąsiednich polach ---- */
const NAD21={y:[1,0],r:[0,-1],b:[-1,0],c:[0,1]},ma21=c=>c==='y'||S.f['o'+c],kto21=(s,c)=>{const x=s%2+NAD21[c][0],y=(s>>1)+NAD21[c][1];return x<0||x>1||y<0||y>1?null:x+y*2};
const al=(id,x,y,r,c,A)=>`<radialGradient id="${id}" gradientUnits="userSpaceOnUse" cx="${x}" cy="${y}" r="${r}">${A.map(([o,a])=>`<stop offset="${o}" stop-color="${c}" stop-opacity="${a}"/>`).join('')}</radialGradient>`;
const smu21=(w,c)=>{const t=kto21(w,c);if(t==null)return'';const[ax,ay]=bp(w,...OT21[c]),[bx,by]=bp(t,200,200),[dx,dy]=NAD21[c],col={y:'#ffc400',r:'#ff1f3c',b:'#ffffff',c:'#160a52'}[c],P1=156,p=(x,y,r,k)=>`${x+dy*r*k},${y+dx*r*k}`,D=Math.abs(bx-ax)+Math.abs(by-ay),E=79,ex=ax+dx*E,ey=ay+dy*E,er=RO+(P1*.93-RO)*E/D,k=c==='b'?.5:c==='c'?.85:.72;
 return`<defs>${al('sw'+c,bx,by,P1,col,[[0,k],[.72,k*.92],[.9,k*.6],[1,0]])}<linearGradient id="sv${c}" gradientUnits="userSpaceOnUse" x1="${ax}" y1="${ay}" x2="${bx}" y2="${by}"><stop offset="0" stop-color="${col}" stop-opacity="${k*.9}"/><stop offset=".55" stop-color="${col}" stop-opacity="${k*.42}"/><stop offset="1" stop-color="${col}" stop-opacity="0"/></linearGradient></defs>`
 +`<path d="M${p(ex,ey,er,1)} L${p(bx,by,P1*.93,1)} L${p(bx,by,P1*.93,-1)} L${p(ex,ey,er,-1)}Z" fill="url(#sv${c})"/><circle cx="${bx}" cy="${by}" r="${P1}" fill="url(#sw${c})"/>`+(c==='c'?'':[.34,.58,.8].map(q=>`<circle cx="${bx}" cy="${by}" r="${P1*q}" fill="none" stroke="${c==='b'?'#fff':col}" stroke-width="4" opacity=".28"/>`).join(''))};
/* w czarnym cieniu widać gwiazdy */
const gwz21=t=>{const[x,y]=bp(t,200,200);return rep(17,i=>{const[u,v]=pm(24+((i*47)%112),i*137.5);return G(`translate(${f2(x+u)},${f2(y+v)}) scale(${[.8,1.2,.6][i%3]})`,P('M0,-7 L1.800,-1.800 L7,0 L1.800,1.800 L0,7 L-1.800,1.800 L-7,0 L-1.800,-1.800Z',['#fff','#ffe88a','#b8e8ff'][i%3]))})};
const swi21=()=>{const w=has('x_w'),n=has('x_ch');let m=$('#sw');if(!m){m=document.createElementNS('http://www.w3.org/2000/svg','svg');m.id='sw';m.setAttribute('viewBox','0 0 812 812');m.setAttribute('aria-hidden','true');board.insertBefore(m,ov)}
 if(w){m.innerHTML='<g class="po">'+['y','r','c'].filter(ma21).map(c=>smu21(w.slot,c)).join('')+'</g>';const g=nsG();g.setAttribute('class','kl po');/* odrobina światła dodanego, żeby szary kafel nie był pod kolorem brudny */const bl=['y','r'].filter(ma21).map(c=>{const t=kto21(w.slot,c);if(t==null)return'';const[x,y]=bp(t,200,200);return`<defs>${al('sg'+c,x,y,156,{y:'#ffe14a',r:'#ff4a5e'}[c],at(t)?[[0,.42],[.7,.34],[1,0]]:[[0,.95],[.45,.74],[.8,.3],[1,0]])}</defs>`+C(x,y,156,`url(#sg${c})`)}).join('');g.innerHTML=bl+(ma21('b')?smu21(w.slot,'b'):'')+(ma21('c')&&kto21(w.slot,'c')!=null?gwz21(kto21(w.slot,'c')):'')}
 /* deszcz z nieba pada na kafel pod spodem */
 if(n&&n.slot<2){const g=nsG(),[x,y]=bp(n.slot+2,0,0);g.setAttribute('class','kl po');g.innerHTML=G(`translate(${x},${y})`,rep(46,i=>{const u=8+384*((i*.7549+.03)%1),v=-6+372*((i*.5698+.07)%1);return L(`M${f2(u)},${f2(v)} l-6,22`,['#1c98f8','#7af0ff','#ffffff'][i%3],3.600,'opacity=".8"')}))}};
/* ---- przebudzenia ---- */
/* kolory rozchodzą się po kaflu od punktu x,y; potem zwierzę otwiera oczy */
const kol21=async(t,x,y,ms=1500)=>{const old=t.el.querySelector('.win').cloneNode(true);paint(t);const n=t.el.querySelector('.win');n.before(old);await anim(n,[{clipPath:`circle(0% at ${x/4}% ${y/4}%)`},{clipPath:`circle(150% at ${x/4}% ${y/4}%)`}],ms,'cubic-bezier(.45,0,.6,1)');old.remove();n.getAnimations().forEach(a=>a.cancel())};
const swit=(o=1)=>[0,1,2,3,4,5].forEach(i=>note(deg(i*2,o),i*.13,2.2,.07,'sine'));
const bud21=(k,x,y,snd)=>async(a,b)=>{const q=S,t=[a,b].find(t=>t.view===({j:'x_j',m:'x_m',b:'x_b',q:'x_q'})[k]);await sleep(500);if(S!==q)return;S.f[k]=.5;swit();await kol21(t,x,y);if(S!==q)return;S.f[k]=1;snd();await fade(t)};
const GL21={j:()=>{noise(1.1,110,70,.5);note(92,0,1.1,.16,'sawtooth',58)},q:()=>[0,.32,.64].forEach((t,i)=>note([880,990,1175][i],t,.4,.1,'sine',[1320,1480,1568][i])),m:()=>[0,.2,.36].forEach((t,i)=>note(760+i*90,t,.18,.07,'sawtooth',420)),b:()=>rep(12,i=>{setTimeout(()=>noise(.03,2400,1500,.16),i*62/FAST);return''}),n:()=>[0,.09,.2,.29,.42].forEach((t,i)=>note(3200+i*160,t,.06,.05,'square',4200))};
/* szyba wpada w swój otwór w oknie */
const wst21=c=>async(a,b)=>{const q=S,[x0,y0,r0]=KR21[c],[x1,y1]=OT21[c],k=RO/r0,w=a.el.querySelector('.win'),u=a.el.clientWidth/400;w.style.transformOrigin='0 0';w.style.overflow='visible';await anim(w,[{transform:'none'},{transform:`matrix(${k},0,0,${k},${(x1-x0*k)*u},${(y1-y0*k)*u})`}],800);if(S!==q)return;S.f['o'+c]=1;kill(a);paint(b);sfx('tick');[0,1,2].forEach(i=>note(deg(i*2,2),i*.1,1.8,.12,'sine'))};
/* kwezal sfruwa do górnego otworu */
const lot21=async(a,b)=>{const q=S;GL21.q();S.f.or=1;const s=S.f.or;delete S.f.or;const old=S.f;S.f={...old,or:1};paint(a);S.f=old;const art=G('translate(-200,-78)',kwp21());await fly(art,[[a.slot,200,196,1.150],[a.slot,214,60,1.250,-6],[a.slot,190,330,1.120,4],[b.slot,200,78,1]],1900);if(S!==q)return;S.f.or=1;paint(b);sfx('chime')};
/* nietoperz budzi się w cieniu i odlatuje */
const nie2=async(a,b)=>{const q=S,t=b;await sleep(500);if(S!==q)return;S.f.n=.5;GL21.n();await kol21(t,200,60,1300);if(S!==q)return;await sleep(350);S.f.n=1;const old=t.el.querySelector('.win').cloneNode(true);paint(t);GL21.n();sfx('fold');const u=t.slot%2?-1:1;await fly(G('scale(1)',niet(1)),[[t.slot,200,30,1],[t.slot,200+u*40,150,1.150,u*8],[t.slot,200-u*70,250,1.250,-u*10],[t.slot,200+u*150,120,1,u*12],[t.slot+(u>0?1:-1),u>0?160:240,-30,.7,u*10],[t.slot-2+(u>0?1:-1),u>0?360:40,60,.300,u*10]],2300,{fade:.2});if(S!==q)return;sfx('chime')};
/* wszystkie pięć kolorów naraz budzi boginię */
const bog2=async(a,b)=>{const q=S,t=a.view==='x_g'?a:b,g=nsG(),[x,y]=bp(b.slot,200,200);g.innerHTML=G(`translate(${x},${y})`,`<g>${Q21.map((c,i)=>{const[u,v]=[OT21[c][0]-200,OT21[c][1]-200];return C(u,v,RO,G21[c],'opacity=".85"')+C(u,v,RO*1.5,'url(#pol)','opacity=".6"')}).join('')}</g>`);
 const e=g.firstElementChild.firstElementChild;Q21.forEach((c,i)=>note(deg(i*2,1),i*.22,2.4,.1,'sine'));swell(deg(0,.5),5,.08);await tween(1900,u=>{const z=u*u*(3-2*u);e.setAttribute('transform',`rotate(${f2(z*450)}) scale(${f2((1-z)*100)/100+.02})`)});g.remove();if(S!==q)return;S.f.g=.5;swit();await kol21(t,200,150,1700);if(S!==q)return;S.f.g=1;await fade(t);sfx('chime')};
/* słońce z lewej, deszcz z góry: tęcza zapala się szyba po szybie, a wąż nieba okrąża całą planszę i chwyta własny ogon */
const fin21=async()=>{const q=S,d=has('x_d');await sleep(700);anim($('#sw'),[{opacity:1},{opacity:0}],900,'linear');S.f.t=1;swit(2);const old=d.el.querySelector('.win').cloneNode(true);paint(d);const n=d.el.querySelector('.win');n.before(old);n.querySelectorAll('.tz21>path').forEach((p,i)=>{const w=i%28;p.animate([{opacity:0},{opacity:1}],{duration:380/FAST,delay:(400+Math.min(w,28-w)*0+((w+7)%28)*46)/FAST,fill:'backwards'})});await anim(n,[{opacity:0},{opacity:1}],700);old.remove();n.getAnimations().forEach(a=>a.cancel());await sleep(1500);if(S!==q)return;
 const g=nsG();g.innerHTML=`<g transform="translate(406,406)"><g class="wz21">${wez21()}</g><g>${gwa21()}</g></g>`;const ps=[...g.querySelectorAll('.wz21>g')],h=g.firstChild.lastChild;ps.forEach(p=>p.setAttribute('opacity',0));noise(3,300,900,.12);swell(deg(0,1),6,.07);
 let k=-1;await tween(3400,u=>{const z=u*u*(3-2*u),m=Math.floor(z*ps.length);h.setAttribute('transform',`rotate(${f2(z*360)})`);for(;k<m&&k<ps.length-1;){ps[++k].setAttribute('opacity',1);if(k%6===0)note(deg(k/6|0,2),0,1.2,.06,'sine')}});if(S!==q)return;sfx('lit');await sleep(300)};
/* ---- rozeta: wąż nieba dookoła, w nim tęcza, a w środku cztery strony świata i piąta, zielona ---- */
const WN=66,wez21=()=>rep(WN,i=>{const a=4+i*352/WN,b=a+352/WN,w=9+23*Math.min(1,i/12),A=[['#12c87a','#ffd01c'],['#08a8b0','#ff7a1c'],['#8ae02a','#ff3a8a']][i%3],p=wyc(0,0,353,353+w,a,b),q=wyc(0,0,353-w,353,a,b);return`<g>${P(p,sz(A[0]))+P(q,sz(A[1]))+ol(p+q,5)}</g>`});
const gwa21=()=>G('translate(-42,-348) scale(1.14)',lbw21());
const KIE=['#f0163a','#ff7a12','#ffc21c','#5ac82a','#2a1266','#1c48e8','#eef0ff','#ff6ab0'],kie21=t=>{const u=((t%1)+1)%1*8,i=u|0;return mix(KIE[i],KIE[(i+1)%8],u-i)};
const kol2=(c,c2)=>szyb([['M0,40 C-34,24 -40,-20 -30,-52 C-26,-20 -18,8 0,40Z','#12b850'],['M0,40 C34,24 40,-20 30,-52 C26,-20 18,8 0,40Z','#5ad82a']],4.600)+P('M0,34 C-22,22 -24,-30 0,-66 C24,-30 22,22 0,34Z',sz(c),`stroke="${OL}" stroke-width="5" stroke-linejoin="round"`)+rep(6,i=>[-1,0,1].map(k=>{const w=[5.500,11,12.500,12,10.500,7][i];return EL(k*w*.86,f2(-46+i*13),w*.4,5.200,sz(c2),`stroke="${OL}" stroke-width="1.800"`)}).join(''));
const roz21=()=>{const S0=(rs,n,cf,o)=>siatk(0,0,rs,n,cf,{b:[-420,-420,420,420],...o}),LS=(d,R1)=>{const u=d/2+Math.sqrt(R1*R1-d*d/2)/Math.SQRT2;return`M${f2(-u)},${f2(-u)} A${R1},${R1} 0 1 1 ${f2(u)},${f2(-u)} A${R1},${R1} 0 1 1 ${f2(u)},${f2(u)} A${R1},${R1} 0 1 1 ${f2(-u)},${f2(u)} A${R1},${R1} 0 1 1 ${f2(-u)},${f2(-u)}Z`},L1=LS(148,112);
 return`<g>${C(0,0,403,gu(404,['#2a1266',.76],['#4a1ab8',.84],['#1c1a98',1]))}${S0([382,402],72,(i,j)=>sz(kbr(j/72)),{w:4})}${C(0,0,321,OL)}</g><g class="hal">${S0(rep7(i=>270+i*7),24,(i,j)=>sz(ton(tcz(1-i/6),(j%2)*.04)),{w:3})}</g>`
 +`<g>${S0([84,150,208,264],i=>[24,48,48][i],(i,j,k)=>sz(nier(ton(kie21(j/k),[.05,.02,-.02][i]),i,j,.02)),{w:5})}${P(L1,'none',`stroke="${OL}" stroke-width="20" stroke-linejoin="round"`)}${P(L1,'none','stroke="#ffd01c" stroke-width="10" stroke-linejoin="round"')}${P(L1,'none',`stroke="#ff5a1c" stroke-width="3" stroke-dasharray="5 13"`)}</g>`
 +`<g>${rep(4,i=>G(`rotate(${45+i*90}) translate(0,-196)`,kol2(['#ffb01c','#ff9a1c','#e8e0ff','#ff4a5a'][i],['#ffd84a','#5a2aa8','#ffffff','#f0163a'][i])))}</g>`
 +`<g class="hal">${rot(16,i=>P(petal(66,136,17),gv(['#8ae02a','#12e0c0'][i%2],'#08c48a','#0a7ab0'),`stroke="${OL}" stroke-width="4.600" stroke-linejoin="round"`)+L('M0,-84 V-122',OL,2.200))}</g>`
 +[['r',0,-172,()=>G('translate(-4,80) scale(.76)',arl21(1))],['y',172,0,()=>G('translate(0,2) scale(.74)',jgl21(1))],['b',-172,0,()=>G('translate(18,8) scale(.62) translate(-240,-88)',jbl21())],['c',0,172,()=>G('scale(.42)',niet(1))]].map(([c,x,y,m])=>G(`translate(${x},${y})`,(c==='c'?C(0,0,66,gx(-20,-24,100,'#7a5ad8','#3a1a80','#160a40'))+rep(9,i=>{const[u,v]=pm(28+(i*17)%32,i*137.5);return C(f2(u),f2(v),2.400,'#ffe88a')})+olk(0,0,66,8):tarcz({r:'#ff5a7a',y:'#ffd84a',b:'#c8e8ff'}[c],66,{w:8}))+m())).join('')
 +`<g>${C(0,0,86,gu(88,'#fff6c0','#ffd84a','#ff8a2a'))}${rot(24,()=>L('M0,-52 V-84',OL,2.600))}${olk(0,0,86,9)}${G('translate(0,10) scale(1.06)',glo21(1)+pac21()+waz21())}</g>`
 +`<g class="hal">${wez21()}${gwa21()}</g>`};
FULL[17]=ln=>(ln?'':tloR('#e01e5a','#6a1ab0','#1a0850'))+roz21();
CH[21]={n:'Pani Tęcza',w:1,e:'a',bg:'#e0286a',lk:['#ffc21c','#08c48a','#f0163a'],sc:[0,2,4,7,9],base:220,t:[['x_w',0],['x_d',3]],f:{},card:()=>mandCard(21),settled:swi21,
 rules:[
 {a:'x_w',b:'x_j',dir:'h',mute:1,if:f=>!f.j,run:bud21('j',84,196,()=>GL21.j())},
 {stack:1,mute:1,a:'x_z',b:'x_w',run:wst21('z')},{stack:1,mute:1,a:'x_s',b:'x_w',run:wst21('b')},{stack:1,mute:1,a:'x_e',b:'x_w',run:wst21('c')},
 ...[['x_q','x_w'],['x_w','x_q']].map(([a,b])=>({stack:1,mute:1,a,b,if:f=>f.oz&&!f.q,run:zie21})),
 {a:'x_q',b:'x_w',dir:'v',mute:1,if:f=>f.q&&!f.or,run:lot21},
 {a:'x_m',b:'x_w',dir:'v',mute:1,if:f=>f.or&&!f.m,run:bud21('m',200,320,()=>GL21.m())},
 {a:'x_b',b:'x_w',dir:'h',mute:1,if:f=>f.ob&&!f.b,run:bud21('b',322,200,()=>GL21.b())},
 {a:'x_w',b:'x_n',dir:'v',mute:1,if:f=>f.oc&&!f.n,run:nie2},
 ...[['x_g','x_w'],['x_w','x_g']].map(([a,b])=>({stack:1,mute:1,a,b,if:f=>f.oc&&!f.g,run:bog2})),
 {mute:1,check:()=>{const t=has('x_c');return!!t&&t.slot!=null&&!S.f.nb},run:async()=>{const t=has('x_c');S.f.nb=1;noise(1.6,300,1200,.1);swell(deg(0,1),4,.07);await fade(t,'x_ch');sfx('chime')}},
 {mute:1,check:()=>{const n=has('x_ch'),d=has('x_d'),w=has('x_w');return!!(n&&d&&w)&&n.slot===1&&d.slot===3&&w.slot===2&&!S.f.fin},run:async()=>{const q=S;await fin21();if(S===q)await finishM(null)}}],
 steps:[
 {done:f=>f.j,plan:()=>toPair('x_w','x_j','h'),h:'Świat stracił kolory. W oknie została jedna szyba, żółta, i świeci w prawo. Między korzeniami drzewa śpi ktoś, kto lubi takie światło.'},
 {done:f=>f.oz,plan:()=>S.f.gz?toPair('x_z','x_w'):toPeel('x_je'),h:f=>f.gz?'Zielona szyba pasuje do pustego otworu w środku okna.':'Jaguar otworzył oczy. Zajrzyj w nie: są ze szkła, które da się wyjąć.'},
 {done:f=>f.q,plan:()=>toPair('x_q','x_w'),h:'Środkowa szyba nie świeci w bok, tylko prosto przed siebie. Połóż na oknie dziuplę, w której śpi ptak.'},
 {done:f=>f.or,plan:()=>toPair('x_q','x_w','v'),h:'Kwezal ma pierś czerwoną jak szkło. Górny otwór w oknie jest pusty, a on lubi siadać wysoko. Postaw dziuplę tuż nad oknem.'},
 {done:f=>f.m,plan:()=>toPair('x_m','x_w','v'),h:'Czerwone światło idzie w górę. Śpiąca ara wisi głową w dół, jakby na nie czekała.'},
 {done:f=>f.ob,plan:()=>S.f.wz?toPair('x_s','x_w'):bia21(),h:f=>f.wz?'Biała szyba trafi do otworu po lewej stronie okna.':'Ara ma biały policzek, ale w czerwonym świetle wszystko jest czerwone. Odsuń ją od okna, a biel wróci.'},
 {done:f=>f.b,plan:()=>toPair('x_b','x_w','h'),h:'Białe światło pada w lewo. Nad laguną śpi bocian z głową pod skrzydłem.'},
 {done:f=>f.oc,plan:()=>S.f.cz?toPair('x_e','x_w'):toPeel('x_bh'),h:f=>f.cz?'Czarna szyba zamknie ostatni otwór, ten na dole.':'Jabiru podniósł głowę, a głowa jest czarna. Przyjrzyj się jej z bliska.'},
 {done:f=>f.n,plan:()=>toPair('x_w','x_n','v'),h:'Czarna szyba rzuca w dół cień. W jaskini pod korzeniami śpi ktoś, kto budzi się dopiero w nocy.'},
 {done:f=>f.g,plan:()=>toPair('x_g','x_w'),h:'Nietoperz odsłonił schody, a na ich końcu siedzi stara bogini. Ją obudzi tylko pięć kolorów naraz. Połóż ją na oknie, tak jak wcześniej dziuplę.'},
 {done:f=>f.nb,plan:()=>toPeel('x_g'),h:'Bogini nie śpi i ma pełny dzban. Wyprowadź ją z jaskini na wolne pole.'},
 {done:f=>f.fin,plan:()=>tro21(),h:'Do tęczy trzeba naraz deszczu i słońca. Oddal drzewo i ustaw je tak, żeby deszcz padał na nie z góry, a żółte światło wpadało z boku.'}]};
/* biały policzek trzeba najpierw zabrać z czerwonego światła */
function bia21(){const t=pick('x_mf')[0],n=t&&nav(t,'x_mf');if(!t||n)return n;const w=has('x_w');return cz21()?{t,slot:[0,1].find(s=>s!==t.slot&&s!==w.slot&&s+2!==w.slot)??free()[0]}:toPeel('x_mf')}
/* niebo nad drzewem, okno po lewej stronie drzewa */
function tro21(){const d=pick('x_d')[0],n=d&&nav(d,'x_d');if(n)return n;for(const[v,s]of[['x_d',3],['x_ch',1],['x_w',2]]){const t=has(v);if(t&&t.slot!==s)return{t,slot:s}}return null}
/* zielone światło idzie prosto przed siebie */
async function zie21(a,b){const q=S,t=a.view==='x_q'?a:b,g=nsG(),[x,y]=bp(b.slot,200,200);g.innerHTML=C(x,y,60,G21.z,'opacity=".75"')+C(x,y,60,'url(#pol)');sfx('lit');await tween(1100,u=>g.setAttribute('transform',`translate(${f2(x*(1-(1+u*2.2)))},${f2(y*(1-(1+u*2.2)))}) scale(${f2((1+u*2.2)*100)/100})`));anim(g,[{opacity:1},{opacity:0}],900).then(()=>g.remove());if(S!==q)return;S.f.q=.5;await kol21(t,200,206);if(S!==q)return;S.f.q=1;GL21.q();await fade(t)}
