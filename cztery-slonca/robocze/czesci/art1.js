/* ---------- pomocniki rysunkowe ---------- */
const C=(x,y,r,f,e='')=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" ${e}/>`;
const EL=(x,y,a,b,f,e='')=>`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${f}" ${e}/>`;
const R=(x,y,w,h,f,e='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}" ${e}/>`;
const P=(d,f='none',e='')=>`<path d="${d}" fill="${f}" ${e}/>`;
const L=(d,s,w=2,e='')=>`<path d="${d}" fill="none" stroke="${s}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${e}/>`;
const G=(t,s,e='')=>`<g transform="${t}" ${e}>${s}</g>`;
const K=(c,s)=>`<g class="${c}">${s}</g>`;
const rep=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
const rng=s=>()=>((s=Math.imul(s^s>>>15,1|s),s^=s+Math.imul(s^s>>>7,61|s),(s^s>>>14)>>>0)/4294967296);
const stars=(seed,n,col,y1=400,y0=0)=>{const r=rng(seed);return rep(n,()=>C((r()*400).toFixed(1),(y0+r()*(y1-y0)).toFixed(1),(.6+r()*1.5).toFixed(1),col,`opacity="${(.45+r()*.55).toFixed(2)}"`))};
const star=(x,y,r,f)=>P(`M${x},${y-r} Q${x},${y} ${x+r},${y} Q${x},${y} ${x},${y+r} Q${x},${y} ${x-r},${y} Q${x},${y} ${x},${y-r}Z`,f);
const sub=(v,x,y,w,f)=>`<svg x="${x}" y="${y}" width="${w}" height="${w}" viewBox="0 0 400 400">${V[v].draw(f)}</svg>`;
const INK='#1d1714';

/* wędrowiec: stopy w punkcie (x,y) */
const travArt=lit=>P('M0,-60 C-11,-60 -14,-49 -12,-41 L-20,0 Q0,5 18,0 L12,-41 C14,-50 9,-60 0,-60Z','#f7efdc',`stroke="${INK}" stroke-width="2" stroke-linejoin="round"`)
 +L('M-6,-30 L-10,-3 M2,-28 L3,-2','#c9b793',1.5)
 +EL(4,-49,6.5,7.5,'#3a2a22')+C(6,-50,1.1,'#fff')+C(2,-50,1.1,'#fff')
 +P('M-13,-42 Q0,-33 13,-42 L13,-35 Q0,-26 -13,-35Z','#c8352b')+P('M-11,-37 L-25,-27 L-20,-22 L-8,-32Z','#a82820')
 +L('M9,-28 L25,-38',INK,2.5)
 +(lit?C(26,-25,17,'url(#glow)'):'')+L('M25,-38 V-33',INK,1.5)
 +R(20,-33,11,14,lit?'#ffd45e':'#4a4038',`rx="3" stroke="${INK}" stroke-width="1.8"`)+(lit?EL(25.5,-26,2.4,4,'#fff6cf'):'');
const trav=(x,y,s,lit,flip)=>G(`translate(${x},${y}) scale(${flip?-s:s},${s})`,travArt(lit));
const flame=(x,y,s)=>G(`translate(${x},${y}) scale(${s})`,C(0,-14,40,'url(#glow)')+K('flick',P('M0,6 C-18,4 -17,-14 -6,-24 C-7,-14 0,-16 0,-40 C14,-26 20,-8 13,1 C10,5 5,6 0,6Z','#f08a24')+P('M0,5 C-9,3 -8,-8 0,-18 C8,-8 9,2 0,5Z','#ffe28a')));

/* ================= GRECJA ================= */
const gB='#1c1018',gT='#e4682c',gC='#fbe6b4',gD='#b53d1c',gO='#f3a23e';
const meander=(x,y,w,s,col,sw)=>{const n=Math.round(w/s);let d=`M${x},${y+s*.9}`;for(let i=0;i<n;i++){const a=x+i*s;d+=` V${y+s*.1} H${a+s*.8} V${y+s*.68} H${a+s*.4} V${y+s*.4}  M${a+s*.8},${y+s*.68} M${a},${y+s*.9} H${a+s}`}return `<path d="${d}" fill="none" stroke="${col}" stroke-width="${sw}"/>`};
const labyWalls=(col,w)=>{const a=(r,left)=>{const g=17,h=Math.sqrt(r*r-g*g),s=left?-1:1;return `M${200+s*h},${200-g} A${r},${r} 0 1 ${left?1:0} ${200+s*h},${200+g}`};
 return L(a(170,1)+a(140,0)+a(110,1)+a(80,0)+a(50,1),col,w)};
const THREAD='M0,200 H45 A155,155 0 0 1 355,200 H325 A125,125 0 0 1 75,200 H105 A95,95 0 0 1 295,200 H265 A65,65 0 0 1 135,200 H175';
const bull=()=>P('M200,232 C188,232 184,218 182,206 C172,204 166,196 164,186 C172,188 178,188 182,184 C168,180 162,166 168,154 C174,168 184,172 200,172 C216,172 226,168 232,154 C238,166 232,180 218,184 C222,188 228,188 236,186 C234,196 228,204 218,206 C216,218 212,232 200,232Z',gB)+C(191,195,2.6,gT)+C(209,195,2.6,gT)+L('M194,220 Q200,226 206,220',gT,2)+C(200,228,4,'none','stroke="#d9a441" stroke-width="2"');
const wheel=()=>C(200,200,170,'none',`stroke="${gB}" stroke-width="34"`)+C(200,200,170,'none','stroke="#f7b72c" stroke-width="26"')
 +rep(24,i=>G(`rotate(${i*15} 200 200)`,P('M200,18 L207,40 H193Z',gB)))
 +rep(8,i=>G(`rotate(${i*45} 200 200)`,P('M193,165 L188,46 H212 L207,165Z','#f7b72c',`stroke="${gB}" stroke-width="4"`)+C(200,100,6,gB)))
 +C(200,200,42,'#f7b72c',`stroke="${gB}" stroke-width="5"`)+C(200,200,26,gT,`stroke="${gB}" stroke-width="4"`)+C(200,200,10,gB);
const labyDisc=f=>{const r=rng(5);return C(200,200,184,gC)+C(200,200,184,'none',`stroke="${gD}" stroke-width="7"`)
 +rep(60,i=>G(`rotate(${i*6} 200 200)`,R(197,17,6,6,i%2?gT:gB)))
 +(f.wheelTaken?C(200,200,170,'#74204a')+C(200,200,150,'#4a123c')+rep(5,i=>C(200,200,40+i*24,'none','stroke="#a83c6c" stroke-width="3" stroke-dasharray="7 6"'))+bull()+L('M184,196 q7,5 12,0 M204,196 q6,5 12,0','#e9b27a',2)
 :R(0,183,32,34,gC)+labyWalls(gB,9)+bull()+(f.thread?L(THREAD,'#c8352b',5):''))
 +(f.thread&&!f.wheelTaken?wheel():'')};
const horse=(k=gB,o='none')=>{const e=o==='none'?'':`stroke="${o}" stroke-width="1.7" stroke-linejoin="round"`,g='#f7b72c';return P('M-59,-20 C-76,-31 -92,-19 -112,-26 C-105,-11 -88,-7 -74,-8 C-67,-6 -60,-7 -55,-8Z',k,e)
 +P('M-60,-10 C-68,0 -75,6 -84,8 C-89,10 -89,15 -86,18 L-103,24 L-114,24 L-115,33 L-101,33 L-79,25 C-64,21 -50,17 -40,10Z',k,e)+P('M-50,2 C-47,12 -43,19 -45,25 C-47,30 -51,33 -54,37 L-66,46 L-65,55 L-53,53 L-45,41 C-37,33 -26,23 -16,10Z',k,e)
 +P('M38,-6 C54,-11 70,-12 84,-8 C89,-6 90,-1 88,2 L101,12 L111,14 L112,22 L99,22 L82,9 C70,7 58,11 44,15Z',k,e)+P('M32,6 C46,7 60,11 70,16 C74,19 73,24 70,26 L61,37 L66,46 L53,48 L50,38 L57,25 C48,23 38,21 28,17Z',k,e)
 +P('M-60,-20 C-44,-35 -14,-31 8,-29 C18,-29 24,-32 30,-39 C40,-52 46,-70 62,-82 L64,-96 L73,-83 L93,-66 C98,-62 99,-55 94,-53 L86,-54 C80,-51 76,-53 73,-59 C71,-48 67,-38 62,-27 C58,-14 60,-2 50,9 C32,16 0,11 -20,9 C-34,9 -40,14 -47,15 C-62,13 -72,-4 -60,-20Z',k,e)
 +P('M27,-37 C38,-51 44,-69 60,-82 L64,-80 C53,-68 47,-50 34,-34Z','#8f2a1c')+L('M34,-39 l-5,-5 M39,-47 l-6,-4 M43,-55 l-6,-4 M48,-63 l-6,-4 M53,-70 l-5,-5 M59,-77 l-3,-6',k,3)
 +L('M66,-76 Q74,-68 73,-60 M87,-57 L94,-58 M50,-32 Q60,-20 52,-4 M-38,-22 Q-26,-8 -40,8 M-66,-18 Q-84,-24 -98,-20 M-66,-13 Q-82,-14 -94,-15',gC,1.5)+C(77,-72,2.6,'none',`stroke="${gC}" stroke-width="1.3"`)+C(77.4,-72,1,gC)+C(92,-62,1,gC)
 +L('M18,-31 Q40,-14 60,-18 M14,-30 Q18,-10 12,11',g,2.6)+L('M70,-82 L73,-60 M88,-68 L80,-54 M73,-60 L86,-61',g,1.8)};
/* czterokonny zaprzęg: konie jeden za drugim, oddzielone cienkim konturem jak na wazach */
const zaprz=()=>[3,2,1,0].map(i=>G(`translate(${i*7},${-i*5})`,horse(gB,gT))).join('');
/* głowa z profilu jak na wazach czarnofigurowych: kobieta ma jasną skórę i oko w kształcie migdała, mężczyzna jest czarny i ma oko okrągłe */
const TWARZ='M1,-15 C7,-15.5 11,-12.5 12,-8.5 L18.6,2.2 Q18.8,4.8 14.6,5 Q17,6.8 16,8.6 L13.6,9.5 Q16.2,10.8 14.9,12.8 Q12.7,14 13.8,16.2 Q13.4,20.8 8,21.2 Q1,21 -3,16 L-9,8 L-8,-8Z';
const glowa=(m,wl)=>{const k=m?gB:gC,o=m?gC:gB;return P(m?'M-8,8 L-12,36 H11 L6,19Z':'M-7,10 L-9,34 H9 L6,19Z',k,`stroke="${gB}" stroke-width="1.6" stroke-linejoin="round"`)+P(TWARZ,k,`stroke="${gB}" stroke-width="1.6" stroke-linejoin="round"`)
 +(m?C(8.4,-3,3.1,'none',`stroke="${o}" stroke-width="1.3"`)+C(8.8,-3,1.2,o)+L('M3,-9.4 Q8,-11.6 12.4,-8.6 M12.6,9.6 H8.6',o,1.3):P('M2.6,-2.4 Q7,-7.2 13,-3 Q8,.6 2.6,-2.4Z','#fff',`stroke="${gB}" stroke-width="1.3"`)+C(8.2,-3,1.9,gB)+L('M1.6,-8.6 Q7,-11.8 13,-8.2 M13,9.6 H9.4',o,1.4))
 +P('M9.4,-13.4 C4,-25 -13,-26 -19,-12 C-23,-2 -18,9 -9,13.5 L-4,14 C-7,7 -3,1.4 1,-2 C6,-5 9.4,-9 9.4,-13.4Z',wl)};
const helios=()=>C(4,-82,21,'#f7b72c',`stroke="${gB}" stroke-width="1.6"`)+rep(16,i=>G(`translate(4,-82) rotate(${i*22.5})`,P(i%2?'M-2.2,-23 L0,-30 L2.2,-23Z':'M-3,-23 L0,-35 L3,-23Z',i%2?gB:'#f7b72c')))
 +P('M-19,2 L-14,-50 Q-13,-58 -5,-59 L9,-59 Q16,-57 16,-49 L20,2Z',gC,`stroke="${gB}" stroke-width="2.2" stroke-linejoin="round"`)+L('M-9,-34 L-12,0 M-2,-34 L-3,0 M5,-34 L6,0 M12,-34 L14,0 M-6,-58 Q2,-52 10,-58',gB,1.5)+L('M-15,-38 Q2,-32 17,-38 M-12,-54 L14,-38 M13,-55 L-14,-38','#a8321f',3.2)
 +L('M-6,-52 L20,-40 L46,-48',gB,7)+L('M10,-51 L30,-44 L49,-53',gB,7.6)+C(47,-48,4.4,gB)+C(50,-53,4.6,gB)+L('M12,-48 L29,-42 L44,-49',gC,1)
 +G('translate(3,-82) scale(.62)',glowa(1,'#7a2c18')+L('M-19,-10 Q-6,-20 9,-14 M-20,-3 Q-6,-12 5,-7','#f7b72c',2.4)+L('M-12,2 Q-8,8 -10,13 M-7,-1 Q-10,4 -8,12',gC,1.2));
const chariot=(w)=>L('M166,200 C205,204 250,206 292,204 M168,196 Q230,170 300,186 M168,198 Q236,184 296,194',gB,2.2)+L('M150,262 C184,254 226,246 262,232',gB,6)+G('translate(264,241)',zaprz())+L('M292,204 Q318,204 334,187 M296,194 Q316,196 332,184',gC,1.2)
 +P('M70,215 Q66,262 92,268 H160 L172,214 Q176,204 164,206 L150,240 Q110,250 92,240 L84,212Z',gB)+L('M96,250 Q124,258 150,250','#f7b72c',3)+G('translate(118,248)',helios())
 +(w?G('translate(115,275) scale(.282) translate(-200,-200)',`<g class="spin" style="transform-origin:200px 200px">${wheel()}</g>`):C(115,275,48,'none',`stroke="${gB}" stroke-width="2.4" stroke-dasharray="6 6"`)+C(115,275,6,gB));
/* dolny pas malowidła. Fale Okeanosu biegną tylko pod Heliosem i pod niebem, żeby było widać, które dwa obrazki leżą obok siebie; Ariadna ma trójkąty */
const pasDol=s=>R(0,338,400,62,gB)+s+R(0,328,400,5,gB),pasTr=()=>pasDol(rep(20,i=>P(`M${i*20},392 L${i*20+10},350 L${i*20+20},392Z`,gT))),
 pasFal=()=>pasDol(L('M0,388 '+rep(8,i=>`M${i*50-4},388 c10,0 14,-8 16,-17 c3,-15 13,-22 23,-19 c11,3 12,17 3,21 c-8,3 -14,-4 -9,-10`)+'M0,388 H400',gT,6.5));
const friezeBg=(pas=pasTr)=>R(0,0,400,400,gT)+R(0,0,400,62,gB)+meander(0,14,400,40,gT,4)+R(0,68,400,5,gB)+pas()
 +rep(7,i=>G(`translate(${30+i*58},${92+(i%2)*14})`,rep(6,k=>G(`rotate(${k*60})`,EL(0,-6,2.2,5,gD)))));
const vaseShape='M165,62 H235 L229,82 Q226,112 258,132 Q312,168 296,238 Q282,300 232,338 L238,356 H162 L168,338 Q118,300 104,238 Q88,168 142,132 Q174,112 171,82Z';
const vaseArt=f=>ros('g',200,200,178,'#ffc070',.35)+P('M168,92 C110,82 92,132 118,158 M232,92 C290,82 308,132 282,158','none',`stroke="${gB}" stroke-width="13"`)+P(vaseShape,gB)
 +`<clipPath id="vc"><path d="${vaseShape}"/></clipPath><g clip-path="url(#vc)">${R(90,150,220,132,gT)}<svg x="110" y="146" width="180" height="140" viewBox="0 60 400 280" preserveAspectRatio="none">${friezeBg(pasFal)}${imie('HELIOS',190,134)}${f.gone?'':chariot(f.wheel)}</svg>${R(90,140,220,8,gT)}${R(90,284,220,5,gT)}${rep(12,i=>P(`M${140+i*11},336 L${145+i*11},300 L${150+i*11},336Z`,gT))}${meander(168,100,66,11,gT,1.8)}${P('M120,130 Q100,220 170,350 L90,350 L80,120Z','#fff','opacity=".10"')}</g>`;
const gSkyBg=()=>R(0,0,400,400,'url(#gsky)');
const column=(x,y,w,h)=>R(x-6,y,w+12,10,gC)+R(x-3,y+10,w+6,6,gO)+R(x,y+16,w,h-28,gC)+rep(4,i=>R(x+3+i*(w-4)/4,y+18,2.6,h-32,'#eab878'))+R(x-6,y+h-12,w+12,12,gC)+L(`M${x-6},${y} h${w+12} M${x},${y+16} V${y+h-12} M${x+w},${y+16} V${y+h-12} M${x-6},${y+h-12} h${w+12}`,gB,1.8);
const olive=(x,y,s)=>G(`translate(${x},${y}) scale(${s})`,L('M0,0 C-6,-30 8,-40 0,-70 M0,-40 L-22,-66 M2,-46 L24,-72','#5a2418',7)+rep(26,i=>{const a=i*2.4,r=8+i*1.7;return G(`translate(${Math.cos(a)*r},${-86+Math.sin(a)*r*.7}) rotate(${i*47})`,EL(0,0,11,4.5,i%3?'#6f9a2c':'#aac64a',`stroke="#234018" stroke-width="1"`))}));
const brazier=f=>L('M180,352 L190,318 M220,352 L210,318 M200,350 V320',gB,5)+P('M170,304 H230 Q226,326 200,326 Q174,326 170,304Z',gB)+meander(178,308,44,11,gT,1.6)+(f.fire?flame(200,302,1):EL(200,304,26,4,'#5a4a40'));
const V={};
V.g_court={name:'dziedziniec',draw:f=>R(0,0,400,400,gv('#ffe9a8','#ffc67e','#f7926c'))+R(0,72,400,10,gB)+R(0,84,400,18,gT)+meander(0,84,400,20,gB,2.4)+R(0,104,400,4,gB)
 +R(0,0,400,72,'#dd7434')+rep(9,i=>R(i*50-6,0,14,72,'#a83a2a'))+R(130,0,140,66,'url(#gnight)')+G('translate(130,0) scale(.35)',f.fire?R(0,0,400,190,'url(#gdawn)'):stars(8,60,'#fff',180))+R(130,0,140,66,'none',`stroke="${gB}" stroke-width="5"`)
 +rep(7,j=>rep(6,i=>R(i*74-(j%2)*37,112+j*32,72,30,(i+j)%3?'#fff3c4':'#f08c48','opacity=".4"')))
 +column(28,104,34,236)+column(338,104,34,236)
 +rep(24,i=>G(`rotate(${i*15} 200 205)`,P('M194,137 L200,121 L206,137Z',i%2?gT:gB)+C(200,117,2.4,gD)))+[[88,150],[312,150]].map(([x,y])=>C(x+(x<200?11:-11),y,25,gT,`stroke="${gB}" stroke-width="2"`)+ros('g',x+(x<200?11:-11),y,22,gB,1,1.2)).join('')+G('translate(200,205) scale(.36) translate(-200,-200)',labyDisc(f))
 +[99,301].map(x=>G(`translate(${x},340)`,R(-24,-30,48,30,gC,`stroke="${gB}" stroke-width="2.5"`)+P('M-9,-30 L-7,-36 Q-24,-56 -12,-76 L-8,-88 H8 L12,-76 Q24,-56 7,-36 L9,-30Z',gB)+P('M-17,-62 Q0,-54 17,-62 L16,-52 Q0,-44 -16,-52Z',gT)+L('M-10,-84 Q-24,-80 -16,-68 M10,-84 Q24,-80 16,-68',gB,3))).join('')
 +R(0,340,400,60,gD)+rep(9,i=>P(`M${200+(i-4)*46},340 L${200+(i-4)*90},400 h45 L${200+(i-4)*46+23},340Z`,'#e96f32'))+L('M0,340 H400',gB,3)+brazier(f),
 hs:[{r:[132,137,136,136],to:'g_laby',n:'mozaika'},{r:[130,0,140,66],to:'g_sky',n:'otwór w dachu'}]};
const archArt=f=>P('M0,0H400V400H0Z M131,125V340H269V125Z','url(#gsky)','fill-rule="evenodd"')
 +rep(5,i=>P(`M${i*90-30},${50+i%2*24} q20,-16 44,-4 q22,-14 42,4Z`,gC,'opacity=".35"'))+olive(22,345,.7)
 +R(24,122,106,218,'#a3244c')+R(270,122,106,218,'#a3244c')+R(66,150,24,190,gB,'opacity=".35"')+R(310,150,24,190,gB,'opacity=".35"')
 +P('M200,22 L388,104 H12Z',gC,`stroke="${gB}" stroke-width="4" stroke-linejoin="round"`)+P('M200,42 L336,98 H64Z',gT,`stroke="${gB}" stroke-width="2"`)
 +C(200,78,15,'#f7b72c',`stroke="${gB}" stroke-width="2.5"`)+rep(12,i=>G(`rotate(${i*30} 200 78)`,P('M197,60 L200,51 L203,60Z',gB)))+G('translate(140,92) scale(.3)',horse())+G('translate(260,92) scale(-.3,.3)',horse())
 +R(14,104,372,22,gC,`stroke="${gB}" stroke-width="3"`)+meander(18,106,360,18,gD,2.4)
 +column(30,126,30,214)+column(94,126,30,214)+column(276,126,30,214)+column(340,126,30,214)
 +[0,1,2].map(i=>R(14-i*14,340+i*20,372+i*28,20,i%2?'#f7cb8c':gC,`stroke="${gB}" stroke-width="2.5"`)).join('')
 +G('translate(320,310) scale(.19) translate(-200,-200)',vaseArt(f))+(f.at==='g'?trav(80,356,1,f.lit):'');
V.g_arch={cut:1,name:'świątynia',draw:archArt,hs:[{r:[288,276,64,68],to:'g_vase',n:'amfora'}]};
V.g_temple={name:'świątynia',draw:f=>V.g_court.draw(f)+R(125,120,150,222,'#3a0a2a','opacity=".28"')+archArt(f),hs:V.g_arch.hs,peel:{top:'g_arch',under:'g_court',set:'open'}};
V.g_vase={name:'amfora',out:f=>f.open?'g_arch':'g_temple',draw:f=>R(0,0,400,400,gv('#c0325c','#7f1c5c','#43124f'))+column(16,-20,74,360)+column(312,-20,74,360)+R(0,338,400,62,gC)+L('M0,338 H400 M0,372 H400',gB,3)+EL(200,358,90,10,gB,'opacity=".3"')+vaseArt(f),hs:[{r:[105,146,190,140],to:'g_frieze',n:'malowidło'}]};
V.g_frieze={name:'rydwan Heliosa',out:'g_vase',left:'g_frieze2',right:'g_frieze2',draw:f=>friezeBg(pasFal)+imie('HELIOS',190,134)+(f.gone?L('M60,322 H330',gD,3,'stroke-dasharray="14 9"'):K(f.wheel?'prance':'',chariot(f.wheel))),hs:[{r:[60,220,110,110],to:'g_axle',n:'oś rydwanu',if:f=>!f.gone}]};
V.g_axle={name:'oś',out:'g_frieze',draw:f=>G('scale(3.546) translate(-58.6,-218.6)',friezeBg(pasFal)+chariot(f.wheel)),hs:[]};
/* imiona obok postaci, tak jak na prawdziwych wazach */
const GREK={A:'M0,12L4,0L8,12M1.7,8H6.3',R:'M0,12V0H4Q7.4,.2 7.4,3.4Q7.4,6.6 4,6.8H0',I:'M4,0V12',D:'M0,12L4,0L8,12Z',N:'M0,12V0L7.4,12V0',E:'M7,0H0V12H7M0,6H5.4',H:'M0,0V12M7.4,0V12M0,6H7.4',L:'M0,12L4,0L8,12',O:'M4,0A4,6 0 1 0 4.1,0Z',S:'M7.4,0H0L4.6,6L0,12H7.4'};
const imie=(s,x,y,k=1,d=13)=>[...s].map((c,i)=>G(`translate(${x+i*d*k},${y}) scale(${k})`,L(GREK[c],gB,2.1))).join('');
const ariad=()=>{const k=`stroke="${gB}" stroke-width="2" stroke-linejoin="round"`,sz='#a8321f',zl='#f7b72c',lz=(x,y,q=1)=>P(`M${x},${y-4*q} l${3.2*q},${4*q} l${-3.2*q},${4*q} l${-3.2*q},${-4*q}Z`,zl);return P('M96,192 Q112,166 140,168 L152,198 Q124,190 112,208Z',sz,k)
 +P('M108,312 Q105,328 114,328 H141 Q143,321 131,319 L126,310Z',gC,k)+P('M150,312 Q147,328 156,328 H188 Q189,320 174,318.6 L166,308Z',gC,k)
 +P('M88,190 L112,194 L107,252 L100,246 L95,260 L89,249 L81,258 Q84,218 88,190Z',sz,k)+rep(5,i=>C(91-i*.8,206+i*9.4,1.5,zl))
 +P('M122,158 Q106,172 95,196 Q96,206 104,226 Q104,234 111,234 Q117,233 115.6,225 Q111,210 110.6,201 Q122,186 134,174Z',gC,k)
 +P('M118,212 Q104,262 93,313 Q136,327 181,313 Q176,262 156,212Z',gB)+L('M105,304 Q112,262 122,240 M116,306 Q121,268 126,240 M170,304 Q164,266 155,240 M158,306 Q155,268 150,240',gC,1.1,'opacity=".75"')
 +P('M133.5,238 L130.5,309 Q137,310.4 145.5,309 L142.5,238Z',sz,`stroke="${zl}" stroke-width="1.2"`)+rep(6,i=>lz(138,247+i*11.4))+rep(5,i=>C(110+(i%2)*9-i*1.6,250+i*12,1.5,zl)+C(166-(i%2)*8+i*1.4,250+i*12,1.5,zl))
 +L('M96.6,300 Q136,313 177.6,300 M94.4,309 Q136,322.4 180,309',zl,1.5)+P('M'+rep(23,i=>{const x=97+i*3.6,u=(x-136.6)/40;return`${i?'L':''}${x.toFixed(1)},${(306.4+6.4*(1-u*u)+(i%2?-3:3)).toFixed(1)} `}),'none',`stroke="${gC}" stroke-width="1.3" stroke-linejoin="round"`)
 +P('M117,208 Q112,226 109,239 L119,233 L126,243 L134,234 L142,243 L149,234 L157,242 L165,236 Q163,222 156,208Z',sz,k)+L('M121,214 Q118,226 119,232 M134,216 V233 M149,214 Q151,226 149,233',gB,1.3)+L('M112,234 L119,228 L126,238 L134,229 L142,238 L149,229 L157,237 L163,232',zl,1.4)
 +P('M121,153 Q115,158 115,167 Q113,190 118,213 H156 Q163,192 160.6,172 Q158.6,155 149,151.6Z',gB)+L('M122,155 Q136,165 150,153',zl,2.2)+L('M116,176 Q138,184 161,176 M116.4,194 Q138,202 160,194',zl,1.4)+rep(6,i=>lz(120.6+i*7,187.4-Math.abs(i-2.5)*.9+(i===2||i===3?.8:0),.8))+L('M117,211 Q137,217 157.6,211',zl,4.6)
 +P('M172,186 L188,194 L193,246 L186,241 L181,254 L175,245 L169,258 L165,242Z',sz,k)+rep(4,i=>C(177.6+i*.7,204+i*10,1.5,zl))
 +P('M137,157 Q149,149 158,160 L183,187 L206,200 Q212,204 214,210 Q220,219 235,219.6 Q240,221 238,225 Q224,231 209,222 Q203,216 200,212 L173,200 Q150,186 138,172Z',gC,k)+L('M196.6,195.6 L191,207.4 M159.6,163 L149,172','#f7b72c',3.2)+L('M104,221 L115.4,218.6','#f7b72c',3.2)
 +G('translate(135,121)',glowa(0,gB)+C(-25,0,10.5,gB)+P('M-33,3 L-46,13 L-41,3 L-49,-1Z',sz)+L('M10,-14 Q-6,-21 -19,-11 M-17,-7 L-15,8',sz,3.4)+L('M4,-18 Q-8,-19 -15,-13 M-2,-8 Q-9,-4 -11,4 M4,-10 Q-6,-7 -8,6 M-33,-3 Q-25,-9 -17,-4 M-33,3 Q-25,-2 -17,2',gC,1.1,'opacity=".8"')+C(-3.4,6,2.3,zl)+P('M-3.4,8 l2.4,6 h-4.8Z',zl)+L('M-7.4,27 Q1,32 8.6,26',zl,1.8))};
const kalat=()=>P('M306,328 L299,298 Q297,276 289,264 H351 Q343,276 341,298 L334,328Z',gB)+[[303,255,10],[338,256,9.4],[320,251,12.6]].map(([x,y,r])=>C(x,y,r,gC,`stroke="${gB}" stroke-width="2"`)+L(`M${x-r*.7},${y-r*.3} Q${x},${y-r*.9} ${x+r*.7},${y-r*.2} M${x-r*.8},${y+r*.3} Q${x},${y-r*.3} ${x+r*.8},${y+r*.35}`,'#b99a63',1.4)).join('')+R(286,261,68,7,gB,'rx="3.5"')+L('M299,278 H341 M300.6,296 H339.4 M304,318 H336','#f7b72c',1.5)+P('M'+rep(15,i=>`${i?'L':''}${300+i*2.86},${i%2?281.4:292.6} `),'none',`stroke="${gC}" stroke-width="1.4"`)+rep(6,i=>P(`M${305.4+i*5.8},302 l2.6,5 l-2.6,5 l-2.6,-5Z`,gT));
V.g_frieze2={name:'Ariadna',out:'g_vase',left:'g_frieze',right:'g_frieze',draw:f=>friezeBg()+ariad()+imie('ARIADNE',196,132)
 +L('M244,206 C290,232 330,180 400,200','#c8352b',5)+C(226,196,21,'#c8352b',`stroke="${gB}" stroke-width="2.6"`)+L('M208,188 Q226,176 243,187 M206,197 Q226,185 246,197 M209,207 Q227,195 243,206',"#7f1d17",2)+L('M214,180 Q210,196 220,214 M224,177 Q218,196 231,215 M236,180 Q228,196 240,210','#e8705a',1.6)
 +kalat()};
V.g_laby={name:'labirynt',out:'g_court',draw:f=>{let s=R(0,0,400,400,'#0a5568');s+=rep(20,j=>rep(20,i=>R(i*20+1,j*20+1,18,18,((i*7+j*13)%5)?'#128c9c':'#0f7488')));return s+R(0,183,40,34,gC)+L('M0,183 H34 M0,217 H34',gB,6)+[[36,36],[364,36],[36,364],[364,364]].map(([x,y])=>rep(8,k=>G(`translate(${x},${y}) rotate(${k*45})`,P('M0,0 Q-7,-14 0,-24 Q7,-14 0,0Z',k%2?gC:gT)))).join('')+labyDisc(f)+(f.thread&&!f.wheelTaken?L('M0,200 H30','#c8352b',5):'')},
 peel:{if:f=>f.thread&&!f.wheelTaken,top:'g_wheel',under:'g_laby',set:'wheelTaken'}};
V.g_wheel={cut:1,name:'koło',draw:wheel};
V.g_sky={name:'niebo',out:'g_court',draw:f=>R(0,0,400,400,f.gone?'url(#gdawn)':'url(#gnight)')+(f.gone?ros('g',330,86,190,'#fff7dc',.7)+ros('g',330,86,80,'#e4682c',.6):ros('g',215,185,165,'#f7b72c',.42)+ros('g',215,185,82,'#f2dfb6',.4))+(f.gone?'':stars(8,90,'#fff',360))
 +L('M0,250 Q180,90 400,70',f.gone?'#fff3c0':'#f7b72c',f.gone?16:2.5,f.gone?'opacity=".6"':'stroke-dasharray="3 11"')
 +(f.gone?C(330,86,80,'url(#glow)')+C(330,86,28,'#fff0b0'):L('M70,80 L110,60 L150,84 L142,126 L98,130Z M150,84 L200,60 M250,220 L290,190 L330,214 L322,262','#f2dfb6',1.2,'opacity=".7"')+[[70,80],[110,60],[150,84],[142,126],[98,130],[200,60],[250,220],[290,190],[330,214],[322,262]].map(([x,y])=>star(x,y,8,'#fff7dc')).join(''))
 +rep(6,i=>G(`translate(${i*76-20},${296+i%2*8})`,P('M0,30 q4,-26 28,-22 q12,-20 34,-4 q28,-4 26,26Z',f.gone?'#fff2c8':'#5c4cb8')+L('M10,24 q6,-14 20,-8 q10,-10 20,2',f.gone?'#e4682c':'#c0acf6',2)))
 +R(0,328,400,72,gT)+pasFal()};

/* ================= PÓŁNOC ================= */
const nN='#10194a',nI='#1f459a',nT='#1ea6a6',nY='#c9f3ea',nBo='#f7ebcb',nR='#cc3c2c',nG='#f0ae2c';
const aurora=()=>K('aur',rep(3,i=>P(`M0,${70+i*28} C90,${10+i*30} 150,${130+i*18} 240,${64+i*24} S360,${30+i*30} 400,${70+i*20} V${120+i*30} C330,${90+i*28} 300,${140+i*20} 230,${130+i*20} S90,${90+i*26} 0,${140+i*20}Z`,['#2ef5a0','#30ccf6','#b866f8'][i],'opacity=".42"')));
const mount=(d,c,snow)=>P(d,c)+P(snow,nY);
const waves=(y,c,l,n=5)=>R(0,y,400,400-y,c)+rep(n,j=>L(rep(11,i=>`M${i*40-(j%2)*20},${y+10+j*22} q10,-9 20,0 q10,9 20,0 `),l,2.4,'opacity=".75"'));
/* kamień w świetle zorzy */
const KAM=()=>gd('#93aef4','#9c8ce6','#c48cda');
const ship=(a,b,c,sail=1)=>P('M-92,-34 C-88,-6 -60,6 0,6 C60,6 88,-6 92,-34 C98,-60 112,-62 114,-50 C122,-66 104,-82 90,-66 C82,-52 80,-32 66,-20 H-66 C-80,-32 -82,-52 -90,-66 C-100,-78 -112,-66 -106,-56 C-100,-60 -96,-50 -92,-34Z',a,`stroke="${b}" stroke-width="3" stroke-linejoin="round"`)
 +L('M-74,-14 Q0,-4 74,-14 M-60,-4 Q0,4 60,-4',b,2)+(sail?L('M0,-20 V-122 M-52,-112 H52',b,5)+P('M-50,-110 H50 Q60,-70 48,-36 Q0,-26 -48,-36 Q-60,-70 -50,-110Z',c,`stroke="${b}" stroke-width="3"`)+rep(4,i=>P(`M${-38+i*22},-110 q${-4+i*3},38 ${i-1},74 h10 q${2},-38 0,-74Z`,nR,'opacity=".85"')):'')
 +rep(6,i=>C(-52+i*21,-20,9,i%2?nG:nR,`stroke="${b}" stroke-width="2.4"`)+C(-52+i*21,-20,2.6,b));
V.n_fjord={name:'fiord',draw:f=>R(0,0,400,400,'url(#nsky)')+stars(21,60,'#fff',180)+aurora()
 +mount('M-20,282 L60,120 L104,190 L140,150 L230,282Z',gv('#7560e0','#3f66c8','#2390b4'),'M60,120 L42,156 L56,150 L64,166 L74,152 L86,162Z M140,150 L126,164 L138,172 L146,166 L156,174Z')+mount('M170,282 L270,130 L310,186 L340,160 L430,282Z',gv('#5a48cc','#2f56b0','#1c7fa8'),'M270,130 L250,160 L264,158 L272,174 L282,160 L294,164Z M340,160 L326,172 L338,182 L350,174Z')
 +P('M0,282 L0,236 L40,250 L80,282Z M400,282 V246 L350,262 L320,282Z','#15206a')+waves(280,gv('#24b6b4','#146ca0','#163c8a'),'#b8f6ec')
 +P('M0,304 Q70,296 128,316 Q170,336 164,400 H0Z','#3d3a8e',`stroke="${nN}" stroke-width="3"`)+L('M14,322 l20,6 M120,340 l18,12 M18,388 l14,-10',nN,2)
 +R(0,284,112,9,'#b8682c',`stroke="${nN}" stroke-width="2"`)+rep(4,i=>R(10+i*28,292,7,20,'#70321c'))
 +G('translate(84,354) scale(.25,.17) translate(-200,-200)',wellArt(f))+(f.ship&&!f.sail?G('translate(262,290) scale(.8)',K('bobb',ship('#bc662a',nN,nBo))):'')+(f.at==='n'?trav(58,284,.95,f.lit):''),
 hs:[{r:[40,322,92,66],to:'n_well',n:'studnia'},{r:[222,112,96,96],to:'n_mnt',n:'góra',if:f=>f.mask},{r:[22,216,72,72],to:'n_bre',n:'wędrowiec',if:f=>f.mask&&f.at==='n'}]};
const RUN='ᚠᚢᚦᚨᚱᚲᚷᚹᚺᚾᛁᛃᛇᛈᛉᛊᛏᛒᛖᛗᛚᛜᛞᛟ';
const runeP=['M0,-9V9M0,-7L7,-1M0,-1L6,4','M-5,9V-9L6,-3V9','M-4,-9V9M-4,-5L5,0L-4,5','M-4,-9V9M-4,-9L5,-3M-4,-2L5,4','M-4,9V-9L5,-4L-4,1L5,9','M4,-9L-5,0L4,9','M-6,-9L6,9M6,-9L-6,9','M-4,-9V9M4,-9V9M-4,-3L4,3','M0,-9V9M-5,-3L5,3','M0,9V-9M-6,-3L0,-9L6,-3','M-4,-9V9M-4,-9L4,-5L-4,0L4,5L-4,9'];
const rune=(i,x,y,s,c,r=0,w=2.6)=>G(`translate(${x},${y}) rotate(${r}) scale(${s})`,L(runeP[i%11],c,w));
function wellArt(f){return C(200,200,190,'#5a5cb8',`stroke="${nN}" stroke-width="6"`)+rep(16,i=>G(`rotate(${i*22.5} 200 200)`,P('M166,14 Q200,2 234,14 L222,64 Q200,58 178,64Z',i%2?'#a8acf4':'#8c90de',`stroke="${nN}" stroke-width="3"`)+rune(i,200,36,1.1,nN)))
 +C(200,200,138,'#12307e',`stroke="${nN}" stroke-width="6"`)+C(200,200,130,'url(#well)')+rep(3,i=>C(200,200,40+i*34,'none',`stroke="${nY}" stroke-width="2" opacity=".4" stroke-dasharray="${60+i*30} 26"`))+rep(9,i=>star(200+Math.cos(i*2.3)*(30+i*10),200+Math.sin(i*2.3)*(30+i*10),7,'#eafcff'))}
V.n_well={name:'studnia Mimira',out:'n_fjord',draw:f=>R(0,0,400,400,'#3d3a8e')+rep(26,i=>{const r=rng(i+3);r();return EL(r()*400,r()*400,16+r()*20,10+r()*12,'#5450ac',`stroke="${nN}" stroke-width="1.5"`)})+wellArt(f)};
const runeStone=f=>P('M58,400 C44,250 60,90 128,40 C190,8 270,22 312,84 C350,160 346,300 340,400Z',gd('#8db4f8','#9a8ce6','#ca8cda'),`stroke="${nN}" stroke-width="5"`)+P('M58,400 C44,250 60,90 128,40 C100,120 96,280 110,400Z','#fff','opacity=".12"')
 +L('M96,372 C70,220 96,100 160,72 C230,50 296,96 304,190 C310,280 308,330 300,372',nR,30)+L('M96,372 C70,220 96,100 160,72 C230,50 296,96 304,190 C310,280 308,330 300,372','#ffeec8',22)
 +[[88,340,-6],[83,300,-4],[82,260,0],[84,220,6],[90,180,12],[102,142,22],[124,106,40],[156,82,66],[194,75,90],[230,84,112],[262,108,138],[284,140,154],[296,178,168],[301,216,174],[303,256,178],[303,296,180],[302,336,182]].map(([x,y,r],i)=>rune(i*4+1,x,y,.85,nR,r)).join('')
 +P('M280,372 q20,-14 42,0 l-10,22 h-22Z',nR)+C(301,380,3,nBo)+P('M80,372 q16,30 40,6',nR)+G(...(f.ship?['translate(204,238) scale(.4)',fishN(f.i2)]:['translate(198,262) scale(.62)',ship('#d4dcff',nR,'#eef0ff')]))+L('M118,272 q10,-8 20,0 t20,0 t20,0 t20,0 t20,0 t20,0 t20,0 M126,290 q10,-8 20,0 t20,0 t20,0 t20,0 t20,0 t20,0',nR,3);
V.n_rune={name:'kamień runiczny',out:'n_tree',draw:f=>R(0,0,400,400,'url(#nsky)')+stars(33,50,'#fff',300)+P('M0,340 Q100,320 200,346 T400,336 V400 H0Z','#dfeaff')+ros('n',200,190,195,nY,.28)+runeStone(f)+P('M0,378 Q90,358 190,384 T400,372 V400 H0Z','#f6f9ff'),hs:[{r:[118,180,165,125],to:'n_ship',n:'rysunek na kamieniu'}]};
V.n_ship={name:'okręt',out:'n_rune',draw:f=>R(0,0,400,400,KAM())+rep(40,i=>{const r=rng(i+90);r();return EL(r()*400,r()*400,3+r()*22,2+r()*6,r()>.5?'#8a7eda':'#b0a4f2')})+L('M30,40 l26,30 l-8,24 M350,60 l-20,22 M366,340 l-26,18','#5f52b8',2.5)
 +G(...(f.ship?['translate(205,206) scale(.86)',fishN(f.i2)]:['translate(205,284) scale(1.35)',ship('#d4dcff',nR,'#eef0ff')]))+rep(4,j=>L(rep(11,i=>`M${i*40-(j%2)*20},${290+j*22} q10,-9 20,0 q10,9 20,0 `),nR,4))+rep(11,i=>rune(i,30+i*34,36,1,nR)),hs:[{r:[115,136,184,140],to:'n_fish',n:'ryba pod okrętem',if:f=>f.ship&&f.mask}]};
const odin=(f,w)=>P('M0,0H400V400H0Z M211,170 a44,44 0 1,0 88,0 a44,44 0 1,0 -88,0Z',w||gv('#d98434','#ac5428','#7c2f2c'),'fill-rule="evenodd"')
 +L(rep(7,i=>`M${10+i*8},0 Q${40-i*3},200 ${6+i*9},400 M${390-i*8},0 Q${362+i*3},200 ${394-i*9},400 `),'#7a2f1c',3)
 +P('M60,120 Q80,40 200,34 Q320,40 340,120 L322,112 Q200,70 78,112Z','#dc8c3a',`stroke="${INK}" stroke-width="4"`)+rep(9,i=>rune(i*3,96+i*26,84-Math.sin(i/8*Math.PI)*20,.9,'#ffeaa8',(i-4)*5))
 +P('M78,130 Q140,106 188,146 L184,160 Q136,130 84,148Z','#f2ac58',`stroke="${INK}" stroke-width="4"`)+P('M322,130 Q260,106 212,146 L216,150 Q262,116 316,148Z','#f2ac58',`stroke="${INK}" stroke-width="4"`)
 +L('M98,176 Q140,200 180,176 M108,190 l-6,10 M126,196 l-3,12 M146,196 l3,12 M164,190 l6,10',INK,5)+L('M150,120 L128,222',nR,5)
 +P('M188,150 L176,236 Q200,254 224,236 L212,150Z','#f2ac58',`stroke="${INK}" stroke-width="4"`)
 +C(255,170,49,'none',`stroke="${INK}" stroke-width="10"`)+C(255,170,49,'none',`stroke="${nG}" stroke-width="4"`)
 +P('M80,244 Q140,250 176,250 Q200,270 224,250 Q260,250 320,244 Q316,320 200,400 Q84,320 80,244Z',gv('#f4f0ff','#b6aeee'),`stroke="${INK}" stroke-width="4"`)
 +L('M120,262 Q140,330 196,384 M148,262 Q164,320 200,376 M280,262 Q260,330 204,384 M252,262 Q236,320 200,376 M98,262 Q120,340 170,380 M302,262 Q280,340 230,380',INK,3)+P('M160,266 Q200,286 240,266 Q200,304 160,266Z','#4e1a2c');
const nW=(w=2.4)=>`stroke="${nY}" stroke-width="${w}" stroke-linejoin="round"`,nSpi=(x,y,r,c,w=3.4,d=1)=>L('M'+Array.from({length:61},(_,i)=>{const a=i/60*4.2*Math.PI*d,q=r*(1-i/68);return`${(x+q*Math.cos(a)).toFixed(1)},${(y+q*Math.sin(a)).toFixed(1)}`}).join('L'),c,w);
const wolfRun=()=>P('M-106,-20 C-126,-50 -158,-58 -186,-46 C-202,-38 -212,-24 -208,-16 C-196,-24 -184,-24 -176,-19 C-190,-14 -198,-5 -194,3 C-178,-7 -160,-4 -142,2 C-128,6 -116,8 -108,6Z','#161e5c',nW())+L('M-194,-28 C-172,-38 -146,-28 -124,-8 M-180,-10 C-166,-14 -150,-10 -136,-4','#88aaff',2.2)
 +P('M-92,-2 C-108,14 -126,18 -146,14 L-176,4 C-186,1 -193,9 -186,16 L-150,31 C-120,38 -94,28 -76,12Z','#10174a',nW())+P('M56,4 C74,20 96,24 118,14 L146,0 C156,-4 164,4 158,12 L128,31 C98,44 64,36 42,18Z','#10174a',nW())
 +P('M-112,-22 C-80,-46 -30,-42 6,-48 L8,-64 L24,-56 L28,-78 L44,-69 L50,-92 L64,-82 L74,-116 C82,-108 89,-100 92,-89 L104,-112 C110,-102 113,-94 113,-85 C126,-83 136,-78 144,-71 C152,-66 162,-66 169,-60 C174,-52 168,-45 158,-45 L112,-40 L150,-21 C155,-15 148,-9 140,-11 L106,-18 C95,-12 92,-4 87,8 C82,26 70,37 54,37 C20,31 -20,21 -56,24 C-86,32 -114,24 -120,2 C-122,-8 -120,-16 -112,-22Z','#232f80',nW(2.8))
 +P('M110,-41 L157,-46 C158,-38 156,-28 150,-21Z','#6b1b28')+P('M116,-38 C130,-37 142,-34 150,-27 C140,-24 128,-28 116,-36Z','#e06a5a')+P('M122,-42 l4,9 l5,-10Z M135,-43 l4,9 l5,-10Z M148,-45 l3,10 l6,-10Z M124,-34 l6,-6 l2,10Z M136,-28 l6,-7 l3,11Z','#fff')
 +P('M-62,10 C-78,33 -102,43 -128,43 L-164,36 C-175,34 -180,44 -172,50 L-132,61 C-94,66 -56,50 -34,22Z','#232f80',nW(2.8))+P('M32,12 C44,34 64,46 92,48 L130,38 C141,36 148,45 141,52 L98,66 C58,70 26,50 10,22Z','#232f80',nW(2.8))+P('M-70,16 L-36,29 L-26,12 L-60,2Z M4,24 L14,28 L40,18 L36,2 L6,6Z','#232f80')
 +L('M-176,38 l-7,5 M-168,46 l-8,6 M140,39 l8,4 M136,49 l9,4 M-184,7 l-7,3 M158,3 l7,2',nY,2.4)
 +nSpi(50,2,22,'#76f6dc',3.4)+nSpi(-84,0,22,'#76f6dc',3.4,-1)+L('M-56,-24 q14,10 28,0 M-26,-26 q14,10 28,0 M4,-28 q12,8 24,-3 M-44,-8 q14,10 28,0 M-14,-10 q14,10 28,0 M-32,8 q14,9 28,1 M34,-46 q12,4 20,-8 M56,-62 q9,3 15,-5','#88aaff',2.4)
 +L('M78,-104 L84,-90 M104,-102 L107,-90','#88aaff',2.4)+P('M94,-72 C102,-78 112,-74 117,-67 C108,-64 99,-64 94,-72Z','#ff5a36',`stroke="#0d1526" stroke-width="1.6"`)+C(107,-70,2.2,'#fff')+P('M160,-62 C166,-60 169,-55 167,-51 C161,-52 158,-57 160,-62Z','#0d1526')+L('M122,-58 q9,-4 16,1','#88aaff',2.2);
const wolfLie=()=>P('M-112,0 C-138,2 -160,-10 -158,-34 C-150,-22 -142,-20 -136,-20 C-139,-30 -136,-38 -129,-44 C-128,-30 -122,-20 -110,-16Z','#161e5c',nW())
 +P('M-118,0 C-130,-42 -98,-76 -52,-76 C-22,-76 2,-68 22,-66 L28,-80 L38,-69 L47,-84 L54,-72 L60,-98 C68,-91 72,-85 74,-76 L86,-95 C91,-88 92,-80 90,-71 C102,-64 114,-53 126,-42 C133,-36 133,-26 124,-24 C110,-20 98,-18 88,-17 L78,0Z','#232f80',nW(2.8))
 +P('M44,0 C42,-12 54,-18 72,-17 C92,-18 112,-17 121,-11 C128,-6 125,0 117,0Z','#232f80',nW(2.6))+L('M108,-14 l3,7 M117,-12 l1,7',nY,2)+L('M-104,-2 C-112,-34 -84,-52 -60,-40 C-42,-30 -44,-10 -56,0',nY,2.4)
 +nSpi(-76,-20,15,'#76f6dc',3)+nSpi(18,-32,16,'#76f6dc',3,-1)+L('M-70,-62 q14,9 28,0 M-38,-62 q14,9 28,0 M-32,-44 q12,8 24,0 M-30,-26 q12,8 24,0','#88aaff',2.4)+L('M84,-49 q8,6 15,1',nY,3)+C(125,-37,3.4,'#0d1526')+L('M96,-30 C106,-28 116,-28 124,-30','#88aaff',2)
 +L('M-50,-76 C-34,-52 -36,-22 -46,0 M-8,-71 C8,-46 6,-20 -4,0 M36,-68 C50,-46 48,-28 38,-8 M-46,-60 C-10,-26 20,-24 44,-44','#0d1526',8)+L('M-50,-76 C-34,-52 -36,-22 -46,0 M-8,-71 C8,-46 6,-20 -4,0 M36,-68 C50,-46 48,-28 38,-8 M-46,-60 C-10,-26 20,-24 44,-44',nG,5)+L('M104,-60 Q113,-40 104,-20','#0d1526',8)+L('M104,-60 Q113,-40 104,-20',nG,5);
const nSun=(x,y,r)=>C(x,y,r*2.4,'url(#glow)')+K('spin2',G(`translate(${x},${y})`,rep(12,i=>G(`rotate(${i*30})`,P(`M-5,${-r-3} L0,${-r-17} L5,${-r-3}Z`,'#f0a030')))))+C(x,y,r,'#ffd15a',`stroke="${nR}" stroke-width="3"`)+L(`M${x-r*.5},${y} a${r*.5},${r*.5} 0 1 1 ${r*.5},${r*.5}`,nR,3);
const wolfSky=()=>R(0,0,400,400,'url(#nsky)')+stars(44,110,'#fff')+rep(4,i=>L(`M${-20+i*30},${330+i*14} C100,${280+i*20} 240,${370+i*8} 420,${300+i*22}`,nT,3,'opacity=".5"'));
V.n_mask={cut:1,name:'maska Odyna',draw:f=>(f.vision?`<clipPath id="ey"><circle cx="255" cy="170" r="46"/></clipPath><g clip-path="url(#ey)">${sub('n_wolf',209,124,92,f)}</g>`:'')+odin(f)+(f.vision&&!f.i3?K('drip',G('translate(200,378) scale(.8)',dropN)):''),hs:[{r:[209,124,92,92],to:'n_wolf',n:'oko',if:f=>f.vision}]};
V.n_face={name:'twarz w pniu',out:'n_tree',draw:f=>V.n_norns.draw(f)+odin(f),peel:{top:'n_mask',under:'n_norns',set:'mask'}};
/* Norny: Skuld z kądzielą, Werdandi z wrzecionem, Urd z drewnem, na którym się rzezało runy */
const norn=(x,h,c,d,hood,skin,k)=>{const y=-h,o=`stroke="${INK}" stroke-width="3" stroke-linejoin="round"`,o2=`stroke="${INK}" stroke-width="2"`,wl=['#e3b45f','#7a4526','#c9c4bb'][k],war=z=>L(`M${z*13},${y+12} q${z*5},14 ${z*2},28 q${-z*3},12 ${z},24`,INK,9.5)+L(`M${z*13},${y+12} q${z*5},14 ${z*2},28 q${-z*3},12 ${z},24`,wl,6)+rep(6,i=>L(`M${z*(14+(i<3?i:4-i*.6))-2.6},${y+19+i*8} l5.2,4`,'#9c7430',1.6))+L(`M${z*14-3.5},${y+63} h7`,nR,3.4);
 return G(`translate(${x},322)`,P(`M-45,0C-43,-46 -37,${y+42} -21,${y+24}H21C37,${y+42} 43,-46 45,0Z`,d,o)+P(`M-31,0C-29,-42 -21,${y+46} -14,${y+26}H14C21,${y+46} 29,-42 31,0Z`,c,`stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"`)
 +L(`M-17,-15C-15,-34 -13,${y+84} -10,${y+72}M17,-15C15,-34 13,${y+84} 10,${y+72}M-38,-6C-36,-34 -34,${y+66} -28,${y+48}M38,-6C36,-34 34,${y+66} 28,${y+48}`,INK,1.8,'opacity=".45"')
 +P('M-30.4,-13H30.4L31,-2H-31Z',nG,o2)+L('M-28,-4l4.7,-7 4.7,7 4.7,-7 4.7,7 4.7,-7 4.5,7 4.7,-7 4.7,7 4.7,-7 4.7,7 4.7,-7 4.7,7',nR,1.8)
 +P(`M-18.5,${y+63}H18.5L19.4,${y+69}H-19.4Z`,nG,`stroke="${INK}" stroke-width="1.8"`)
 +P(`M0,${y-23}C-28,${y-21} -29,${y+12} -22,${y+36}C-12,${y+42} 12,${y+42} 22,${y+36}C29,${y+12} 28,${y-21} 0,${y-23}Z`,hood,o)+(k?'':war(-1)+war(1))
 +EL(0,y+8,14.4,18.6,k===2?'#7a66ba':INK,'opacity=".32"')+EL(0,y+8.5,12.6,16.4,skin)+P(`M-12.6,${y+9}C-13,${y-10} -5,${y-9} 0,${y-6}C5,${y-9} 13,${y-10} 12.6,${y+9}C11,${y} 6,${y-3} 0,${y-4.4}C-6,${y-3} -11,${y} -12.6,${y+9}Z`,wl)
 +L(`M-8.6,${y+7.6}q3.2,3.4 6.4,0M2.2,${y+7.6}q3.2,3.4 6.4,0`,INK,1.9)+L(`M-8.4,${y+2.6}q3,-2 6,0M2.4,${y+2.6}q3,-2 6,0`,wl,1.7)+L(`M0,${y+8}l-1.6,5.4h2.8`,'#a0664a',1.4)+L(`M-3.6,${y+17.6}q3.6,2.6 7.2,0`,nR,2.2)+C(-7.6,y+13.6,2.6,nR,'opacity=".22"')+C(7.6,y+13.6,2.6,nR,'opacity=".22"')+(k===2?L(`M-10.4,${y+10.4}l2.4,1.4M10.4,${y+10.4}l-2.4,1.4M-6.2,${y+14.6}q-1.6,2.4 -.6,5M6.2,${y+14.6}q1.6,2.4 .6,5`,'#a0826a',1.2):'')
 +rep(7,i=>C((-7.5+i*2.5).toFixed(1),(y+45+Math.sin(i/6*Math.PI)*4.6).toFixed(1),1.7,['#3cc6ee',nR,'#f4ead0'][i%3]))+[-1,1].map(z=>EL(z*10,y+44,4,5.6,nG,o2)+EL(z*10,y+44,1.4,2.6,'#8c5a14')).join(''))};
const norny=f=>{const w=n3(f),rek=(d,x,y)=>L(d,INK,18)+L(d,nR,13)+C(x,y,6.2,'#eec49c',`stroke="${INK}" stroke-width="2.2"`);
 return L('M34,322L42,196','#7a2f1c',7)+L('M34,322L42,196','#dc8c3a',3.4)+(w?C(43,196,36,'url(#glow)')+EL(43,192,13,22,'#fff0c0',`stroke="${INK}" stroke-width="2.4" transform="rotate(4 43 192)"`)+L('M36,182q8,6 15,1M34,191q9,6 18,1M35,200q8,5 16,1',nG,1.8):L('M31,189L53,185M31,204L53,200',INK,5)+L('M31,189L53,185M31,204L53,200','#dc8c3a',2.4))
 +norn(84,120,'#2a6ccc','#1c2f7e','#62a2f0','#f4d6b4',0)+(w?L('M44,213C48,250 76,262 113,241',nG,2.6):'')+C(40,262,5.6,'#f4d6b4',`stroke="${INK}" stroke-width="2"`)+norn(316,112,'#7e58be','#432880','#c2a6f2','#dfc8b0',2)+norn(200,150,nR,'#8c1c36','#f27e4c','#eec49c',1)
 +rek('M180,208C158,214 140,224 124,235',113,240)+rek('M220,208C242,214 262,226 279,239',290,244)+L('M126,227l6,12M276,231l-7,12',nG,3.4)
 +G('translate(346,268) rotate(12)',R(-8,-34,16,62,'#f2ac58',`stroke="${INK}" stroke-width="2.4" rx="2"`)+rune(3,0,-21,.66,INK,0,2.4)+rune(7,0,-3,.66,INK,0,2.4)+rune(9,0,15,.66,INK,0,2.4))+C(338,272,5.6,'#dfc8b0',`stroke="${INK}" stroke-width="2"`)};
const n3=f=>f.i1&&f.i2&&f.i3;
V.n_norns={name:'Norny',out:'n_tree',draw:f=>R(0,0,400,400,'#2c1036')+C(200,170,230,'url(#cave)')+L('M-10,60 C80,90 60,-20 150,10 M410,60 C320,90 340,-20 250,10 M-10,130 C40,150 40,60 110,50 M410,140 C360,160 360,60 290,50 M0,260 C30,240 20,200 50,150 M400,260 C370,240 380,200 350,150','#7a2f1c',22)+L('M-10,60 C80,90 60,-20 150,10 M410,60 C320,90 340,-20 250,10 M-10,130 C40,150 40,60 110,50 M410,140 C360,160 360,60 290,50','#a85a28',6)
 +ros('n',200,150,150,'#ffd98a',.55,2)+[[84,112],[200,74],[316,120]].map(([x,y],k)=>(f['i'+(k+1)]?C(x,y,60,'url(#glow)','opacity=".7"')+L(['M84,144 Q60,200 112,240','M200,106 V170','M316,152 Q346,210 290,244'][k],nG,3.5):'')+G(`translate(${x},${y})`,med(k,f['i'+(k+1)]))).join('')+norny(f)
 +(n3(f)?L('M112,238 Q150,262 200,226 T290,242',nG,4)+L('M200,226 V400',nG,4):'')+L('M200,248V311',INK,7)+L('M200,249V310','#f2ac58',3.4)+(n3(f)?P('M196,258C185,272 185,286 190,294H210C215,286 215,272 204,258Z',nG,`stroke="${INK}" stroke-width="2.2"`)+L('M191,271l18,-4M188,279l24,-5M188,287l24,-5',"#8c5a14",1.5):'')+EL(200,297,15,5.4,'#a8acf4',`stroke="${INK}" stroke-width="2.2"`)
 +P('M0,322 H400 V400 H0Z','#280c34')+(n3(f)?L('M200,322 V400',nG,4):'')+rep(11,i=>rune(i*2,i<5?22+i*36:228+(i-5)*30,360,1,'#a85a28'))};
/* Yggdrasil: konary zwijają się w spirale; w ośmiu oczkach i w rozwidleniu pnia jest dziewięć światów. Prawa połowa jest lustrem lewej */
const yLis=(x,y,a,s,c)=>G(`translate(${x.toFixed(1)},${y.toFixed(1)}) rotate(${a.toFixed(0)}) scale(${s.toFixed(2)})`,P('M0,0C-7,-6 -7,-17 0,-25C7,-17 7,-6 0,0Z',c,`stroke="${nN}" stroke-width="${(1.5/s).toFixed(1)}"`)+L('M0,-3V-16','#0c3a46',1.2,'opacity=".5"'));
const ySm=(q,m='M')=>{const f=p=>`${p[0].toFixed(1)},${p[1].toFixed(1)}`,h=(a,b)=>[(a[0]+b[0])/2,(a[1]+b[1])/2],N=q.length-1;let o=m+f(q[0])+'L'+f(h(q[0],q[1]));for(let i=1;i<N;i++)o+='Q'+f(q[i])+' '+f(h(q[i],q[i+1]));return o+'L'+f(q[N])};
const yGal=(p0,p1,k,cx,cy,r,a0,dir,n,w0,w1)=>{const m=44,at=t=>{const a=(a0+dir*t*n*360)*Math.PI/180,q=r*(1-t*.8);return[cx+q*Math.sin(a),cy-q*Math.cos(a)]},s=at(0),e=at(.004),l=Math.hypot(e[0]-s[0],e[1]-s[1]),B=bez(p0,p1,[s[0]-(e[0]-s[0])/l*k,s[1]-(e[1]-s[1])/l*k],s,16),pt=[...B,...Array.from({length:m},(_,i)=>at((i+1)/m))],N=pt.length-1;
 const nor=pt.map((p,i)=>{const a=pt[Math.max(0,i-1)],b=pt[Math.min(N,i+1)],d=Math.hypot(b[0]-a[0],b[1]-a[1]);return[-(b[1]-a[1])/d,(b[0]-a[0])/d]}),wd=i=>(w0+(w1-w0)*Math.pow(i/N,.8))/2,sd=z=>pt.map((p,i)=>[p[0]+z*nor[i][0]*wd(i),p[1]+z*nor[i][1]*wd(i)]),R0=sd(-1).reverse();
 return{pt,nor,wd,B:B.length,c:[cx,cy],d:ySm(sd(1))+ySm(R0,`A${(w1/2).toFixed(1)},${(w1/2).toFixed(1)} 0 0 0 `)+'Z',hi:ySm(pt.slice(2,-10).map((p,i)=>[p[0]-wd(i+2)*.35,p[1]-wd(i+2)*.45]))}};
const yLisc=(g,st,s,k,o)=>{let d=0,nx=o,i=0,r='';const{pt,nor,wd}=g,N=pt.length-1,co=['#148c6e','#4ecd78','#22aa78','#94e88a'];for(let j=1;j<=N;j++){const l=Math.hypot(pt[j][0]-pt[j-1][0],pt[j][1]-pt[j-1][1]);while(nx<=d+l&&j<N*.8){const out=j>g.B-3,z=out?(g.side):(i%2?1:-1),an=Math.atan2(nor[j][1]*z,nor[j][0]*z)*180/Math.PI+90,q=s*(out?1-.4*(j-g.B)/(N-g.B):1);r+=yLis(pt[j][0]+nor[j][0]*z*wd(j)*.6,pt[j][1]+nor[j][1]*z*wd(j)*.6,an-z*32,q,co[(i*3+k)%4]);nx+=st*(out?1.05:.8);i++}d+=l}return r};
const ySw=(x,y,c,r=8)=>C(x,y,r,c,`stroke="${nN}" stroke-width="2.4"`)+C(x,y,r*.56,'none',`stroke="#fff6df" stroke-width="1.3" stroke-dasharray="1.6 1.7"`)+C(x,y,r*.2,'#fff6df');
let YG0;const yKor=()=>{if(YG0)return YG0;const g=[[[212,196],[226,146],30,318,152,37,-62,1,1.5,20,5],[[207,186],[206,116],32,257,72,33,-86,1,1.5,17,4.5],[[210,140],[232,112],44,360,62,29,180,-1,1.42,11,4],[[222,206],[244,190],15,289,214,19,-8,1,1.2,11,4]].map(a=>{const q=yGal(...a);q.side=a[7]>0?-1:1;return q});
 const lis=g.map((q,i)=>yLisc(q,13,[1.1,1,.9,.8][i],i,[30,34,22,18][i])).join(''),mir=s=>s+G('translate(400,0) scale(-1,1)',s),ld=yGal([200,170],[198,130],10,200,60,.01,0,1,.1,11,4);
 const T='M46,392C90,372 130,366 148,338C168,304 162,240 168,170C170,152 230,152 232,170C238,240 232,304 252,338C270,366 310,372 354,392C312,384 276,390 250,378C244,392 238,398 232,404H168C162,398 156,392 150,378C124,390 88,384 46,392Z';
 const W=[['#f7b72c','#3cc6ee'],['#e8e2c8','#aa86f6'],['#f27e4c','#48ca84'],['#cdf6ee','#62a2f0']];
 return YG0=G('scale(1)',[[318,152,60],[257,70,56],[360,62,50],[289,214,38],[200,90,60],[226,150,46],[312,104,44],[372,108,26],[348,196,24],[200,30,34],[300,40,40]].map(([x,y,r])=>C(x,y,r,'#0d5a58')+C(400-x,y,r,'#0d5a58')).join(''),'opacity=".66"')
 +mir(lis)+rep(8,i=>yLis(200+(i%2?5:-5),142-i*9,i%2?48:-48,.85-.03*i,['#4ecd78','#148c6e','#94e88a','#22aa78'][i%4]))
 +mir(g.map(q=>P(q.d,nN,`stroke="${nN}" stroke-width="4.4" stroke-linejoin="round"`)).join(''))+P(ld.d,nN,`stroke="${nN}" stroke-width="4"`)+P(T,nN,`stroke="${nN}" stroke-width="4.4" stroke-linejoin="round"`)
 +P(ld.d,'#a85a28')+mir(g.map((q,i)=>P(q.d,'#a85a28')+L(q.hi,'#e29a48',[3.6,3.2,2.2,2.2][i])).join(''))+P(T,'#a85a28')
 +P('M168,190C164,250 170,304 150,340C138,360 112,370 92,378C120,378 148,372 162,350C182,312 172,250 174,196Z','#dc8c3a')
 +L('M200,168V184 M186,170C186,176 184,182 182,188 M214,170C214,176 216,182 218,188 M184,270C180,306 176,338 162,364 M200,272C200,310 202,340 198,394 M216,270C220,306 224,338 238,364 M172,296C168,322 160,344 146,362 M228,296C232,322 240,344 254,362','#7a2f1c',3)
 +g.map((q,i)=>ySw(q.c[0],q.c[1],W[i][0],[10,9,8,6.4][i])+ySw(400-q.c[0],q.c[1],W[i][1],[10,9,8,6.4][i])).join('')+ySw(200,168,'#1ec6be',11)};
/* orzeł na czubku i Ratatosk na pniu, tak jak w „Eddzie” */
const yOrz=()=>G('translate(200,60)',[1,-1].map(s=>G(`scale(${s},1)`,P('M5,-26C14,-40 24,-50 40,-56C40,-48 38,-44 35,-40L40,-39C37,-32 34,-30 30,-27L34,-24C28,-18 24,-17 19,-15L21,-11C15,-7 10,-7 5,-8Z','#ffc85a',`stroke="${nN}" stroke-width="2.2" stroke-linejoin="round"`)+L('M10,-24C18,-34 26,-42 35,-48 M11,-18C18,-24 24,-30 31,-35 M11,-13C16,-16 20,-20 25,-24','#a85a28',1.6))).join('')
 +P('M-8,-4L-11,9H11L8,-4Z','#dc8c3a',`stroke="${nN}" stroke-width="2"`)+P('M0,-42C-10,-38 -11,-14 -7,-2C-4,3 4,3 7,-2C11,-14 10,-38 0,-42Z','#f2ac58',`stroke="${nN}" stroke-width="2.2"`)+L('M-4,-22q4,4 8,0 M-5,-15q5,4 10,0 M-4,-8q4,4 8,0','#8a3c1c',1.5)
 +P('M-7,-36C-8,-46 0,-51 7,-47C13,-46 16,-43 15,-38C12,-41 9,-40 7,-37C4,-33 -4,-32 -7,-36Z','#f4ead0',`stroke="${nN}" stroke-width="2" stroke-linejoin="round"`)+P('M8,-46C14,-46 17,-42 15,-37C12,-40 10,-41 7,-41Z',nG)+C(3,-43,1.5,nN));
const yRat=()=>G('translate(161,292) rotate(5)',P('M-7,17C-14,30 -36,27 -37,9C-38,-7 -25,-14 -18,-7C-13,-1 -20,3 -23,1C-25,8 -17,14 -9,10Z','#c9553a',`stroke="${nN}" stroke-width="2" stroke-linejoin="round"`)+L('M-12,19C-20,24 -31,20 -31,8C-31,-1 -26,-6 -22,-6','#f0a070',1.6)
 +P('M0,19C-12,24 -20,12 -15,1C-14,-4 -13,-7 -13,-11C-16,-15 -17,-21 -13,-26L-9,-20C-6,-22 -3,-23 1,-25C3,-25 4,-23 3,-21C2,-16 0,-12 -2,-10C1,-2 4,10 0,19Z','#d8683f',`stroke="${nN}" stroke-width="2" stroke-linejoin="round"`)+P('M-2,-8C2,0 3,10 0,16C-4,10 -5,0 -2,-8Z','#f4dcb8')
 +L('M-7,-4L5,-8 M-5,15L5,19',nN,5)+L('M-7,-4L5,-8 M-5,15L5,19','#d8683f',2.4)+C(-5.5,-17,1.5,nN)+C(2.4,-23.6,1.3,nN));
const yKru=(x,y,s,on)=>G(`translate(${x},${y}) scale(${.135*s},.135) translate(-157,-388)`,ravArt(on).replace(/stroke-width="3"/g,'stroke-width="11"')+L('M128,366V398 M186,366V398','#8fa3c8',11));
V.n_tree={name:'Yggdrasil',draw:f=>R(0,0,400,400,'url(#nsky)')+stars(12,70,'#fff',300)+aurora()+ros('n',200,130,190,nY,.3)+P('M0,330 Q200,300 400,330 V400 H0Z','#dfeaff')
 +yKor()
 +(f.mask?`<clipPath id="ygd"><ellipse cx="200" cy="226" rx="27" ry="34"/></clipPath><g clip-path="url(#ygd)">${sub('n_norns',164,190,72,f)}</g>`+EL(200,226,27,34,'none',`stroke="${INK}" stroke-width="3"`):`<clipPath id="ygc"><ellipse cx="200" cy="225" rx="30" ry="38"/></clipPath><g clip-path="url(#ygc)"><svg x="168" y="190" width="64" height="72" viewBox="50 20 300 380">${R(200,120,110,100,'#ffb14d')}<g>${odin(f,'#a85a28')}</g></svg></g>`)
 +G('translate(312,300) scale(.23) translate(-200,-200)',runeStone(f))
 +yOrz()+yRat()+yKru(308,91,1,f.i3)+yKru(92,91,-1,1)
 +L('M30,392 Q90,370 150,390 M250,392 Q330,376 380,392','#a9cfd0',3),
 hs:[{r:[164,186,72,80],to:f=>f.mask?'n_norns':'n_face',n:'pień'},{r:[272,252,80,98],to:'n_rune',n:'kamień'},{r:[274,32,62,62],to:'n_rav',n:'kruk',if:f=>f.mask},{r:[136,330,116,66],to:'n_root',n:'korzenie',if:f=>f.mask}]};
V.n_wolf={name:'wilk Sköll',out:'n_mask',draw:f=>f.bound?R(0,0,400,400,'url(#ndawn)')+stars(44,30,'#fff',140)+ros('n',165,252,150,'#fff3c8',.6)+mount('M100,282 L210,170 L250,216 L300,150 L420,282Z',gv('#8a62d4','#4c80cc'),'M210,170 L190,192 L206,190 L214,202 L226,190Z M300,150 L278,180 L294,176 L304,192 L322,174Z')+waves(280,gv('#40c8b8','#1a7aa8','#1b3f90'),'#dcfcf4')
  +P('M110,300 Q130,268 200,270 H400 V400 H190 Q120,360 110,300Z',gv('#62cc6a','#1f8c6c'),`stroke="${nN}" stroke-width="3"`)+P('M110,300 Q120,350 190,400 H400 V372 Q220,360 110,300Z','#3d3a8e')+L('M150,290 l4,-9 M164,300 l3,-9 M330,310 l4,-9 M250,330 l4,-9',nY,2)
  +G('translate(290,278) scale(-.72,.72)',wolfLie())+(f.lit?'':nSun(165,252,15))+(f.at==='nw'?trav(140,298,.95,f.lit):'')
 :wolfSky()+ros('n',200,205,180,nY,.3)+ros('n',362,142,62,nG,.7)+K('lope',G('translate(178,215) scale(.98)',wolfRun()))+K('flee',nSun(362,142,22))};
