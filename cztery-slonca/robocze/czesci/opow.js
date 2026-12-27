/* ================= OPOWIEŚĆ W SCENACH =================
   Prolog przed pierwszym rozdziałem i krótkie sceny na końcu rozdziałów: rysunek na całe okno, a pod nim jedno albo dwa zdania.
   Świeca, która odmierza życie, pochodzi z islandzkiej opowieści o Norna-Geście (notatka w kodeksie); znikanie, szalik i reszta są wymyślone na potrzeby gry.
   Rysunek sceny mieści się w kwadracie 812×812, a tło sięga daleko poza niego (oW0..oW9), bo okno gry bywa szerokie albo wysokie. */

/* ---- izba ---- */
const oW0=-1300,oW9=2112,oWW=oW9-oW0,
 oSwi=(x,y,s,l,h=34)=>G(`translate(${x},${y}) scale(${s})`,(l?C(0,-h-26,120,'url(#zjg)'):'')+EL(0,2,29,8,'#d8a03a',`stroke="${INK}" stroke-width="4"`)+EL(0,-1,18,4.4,'#f3c65a')+P(`M-13,0V${-h+3}C-13,${-h-3} -8,${-h-1} -5,${-h-3}C-2,${-h-6} 6,${-h-5} 8,${-h-2}C11,${-h-1} 13,${-h+1} 13,${-h+5}V0Q0,6 -13,0Z`,l?'#fff0c4':'#efe6d2',`stroke="${INK}" stroke-width="4" stroke-linejoin="round"`)+L(`M-7,${-h+5}V${-h*.36}M7,${-h+7}V${-h*.55}`,'#d2bb8a',3)+L(`M0,${-h-5}V${-h-13}`,INK,3.4)),
 oPlo=(x,y,s,h=34)=>G(`translate(${x},${y}) scale(${s}) translate(0,${-h-8})`,K('flick',P('M0,1C-18,-5 -13,-25 0,-52C13,-25 18,-5 0,1Z','#f79a2a')+P('M0,0C-9,-5 -7,-17 0,-31C7,-17 9,-5 0,0Z','#fff4c2'))),
 oOkn=(x,y)=>G(`translate(${x},${y})`,P('M-70,78V-20Q-70,-78 0,-92Q70,-78 70,-20V78Z','#4a2c62',`stroke="#150c2a" stroke-width="7" stroke-linejoin="round"`)+`<clipPath id="okp"><path d="M-54,64V-16Q-54,-64 0,-76Q54,-64 54,-16V64Z"/></clipPath><g clip-path="url(#okp)">${R(-60,-90,120,170,'url(#nsky)')}${C(14,-20,46,'url(#moong)')}${C(14,-20,21,'#fff6d8')}${C(8,-26,4,'#e6d9b8')}${C(20,-13,3,'#e6d9b8')}${P('M-60,40Q-30,22 0,34T60,28V80H-60Z','#dfe8ff')}${rep(26,i=>{const r=rng(i+71);r();return C((-56+r()*112).toFixed(0),(-74+r()*136).toFixed(0),(1.4+r()*1.8).toFixed(1),'#fff','opacity=".85"')})}</g>`+L('M0,-78V66M-56,0H56','#4a2c62',9)+L('M-54,64V-16Q-54,-64 0,-76Q54,-64 54,-16V64Z','#150c2a',4)+P('M-78,66H78L72,84H-72Z','#6a4080',`stroke="#150c2a" stroke-width="5" stroke-linejoin="round"`)+P('M-70,66Q-40,54 -8,62T66,58L70,67H-72Z','#e8eeff')),
 oSci=()=>rep(58,i=>R(oW0+i*60,-640,60,1282,['#2e1f52','#281a48','#33235c','#2a1c4c'][i%4])+L(`M${oW0+i*60},-640V640`,'#170e2e',4)+L(`M${oW0+i*60+18+(i*7)%22},${-600+(i*97)%300}v${160+(i*53)%200}M${oW0+i*60+34-(i*5)%16},${120+(i*61)%200}v${120+(i*31)%150}`,'#1e1338',2.4))
  +R(oW0,640,oWW,900,gv('#4a2c5e','#1c1234'))+rep(9,i=>L(`M${406+(i-4)*150},640L${406+(i-4)*420},1540`,'#20143a',5))+R(oW0,632,oWW,12,'#170e2e')
  +R(oW0,40,oWW,58,'#4c2d66','stroke="#170e2e" stroke-width="5"')+spl20(oW0,69,44,78,13,9,'#7a4c94','#64407e','#c79ad6')
  +[40,772].map(x=>R(x-26,98,52,546,'#45285e','stroke="#170e2e" stroke-width="5"')+G(`translate(${x},104) rotate(90)`,spl20(0,0,44,12,12,8,'#7a4c94','#64407e','#c79ad6'))).join(''),
 oDzi=()=>P('M-26,6C-30,-18 -14,-34 6,-32C28,-30 34,-10 26,10C18,22 -18,22 -26,6Z','#f4f1ff',`stroke="${INK}" stroke-width="4" stroke-linejoin="round"`)+EL(4,-4,18,19,'#f4cdb0')+L('M-7,-3q5,4 9,0M9,-3q4,4 8,0',INK,2.6)+L('M4,8h5','#a8483c',2.6)+EL(-8,5,4.4,3,'#ee9a86','opacity=".6"')+EL(16,5,4,3,'#ee9a86','opacity=".6"')+L('M4,-24q-6,-1 -5,6','#c98a4a',3),
 oKol=()=>G('translate(406,640)',P('M-150,60Q0,104 150,60L156,74Q0,122 -156,74Z','#7a4020',`stroke="${INK}" stroke-width="5" stroke-linejoin="round"`)
  /* pościel i dziecko */
  +P('M-128,-44C-110,-70 -60,-66 -40,-50C0,-66 80,-64 122,-44L126,-20H-130Z','#e9e6ff',`stroke="${INK}" stroke-width="4.4" stroke-linejoin="round"`)+P('M-40,-46C-10,-82 70,-84 122,-40L126,-18H-44Z',gv('#8c6ad8','#5a3ea6'),`stroke="${INK}" stroke-width="4.4" stroke-linejoin="round"`)+rep(5,i=>star(-14+i*28,-40-(i%2)*14+Math.abs(i-2)*5,7,'#f3d27a'))+G('translate(-76,-58) rotate(-14)',oDzi())
  +P('M-140,-30H140L118,64H-118Z',gv('#c9803a','#8a4a1e'),`stroke="${INK}" stroke-width="5" stroke-linejoin="round"`)+P('M-136,-12H136L131,8H-131Z','#5a2c12')+rep(13,i=>rune((i*3+1)%11,-120+i*20,-2,.72,'#f2b632',0,3))+L('M-104,58L-122,22M104,58L122,22','#5a2c12',4,'opacity=".7"')+spl20(-88,36,22,8,8,6,'#e29a48','#b8692a','#5a2c12')
  +[-1,1].map(z=>P(`M${z*130},64L${z*150},-62C${z*152},-84 ${z*168},-92 ${z*176},-80C${z*182},-70 ${z*172},-62 ${z*166},-68L${z*150},64Z`,'#a8602a',`stroke="${INK}" stroke-width="5" stroke-linejoin="round"`)+C(z*166,-79,3,INK)).join('')),
 /* trzy prządki: stopy na y=640 */
 oPrz=(X,H,k,w,s=2.2)=>G(`translate(${X},${640-322*s}) scale(${s})`,norn(0,H,k,w?{i1:1,i2:1,i3:1}:{})),
 /* klasy do ruchu: p0 najmłodsza, p1 średnia, p2 najstarsza (każda ze swoimi rzeczami), ni nić, kl kołyska, fl płomień, cp ciepłe światło i cienie, mx promień księżyca, nc noc, kr mrok dookoła świecy, dm dmuchnięcie, dy dym */
 oIzb=()=>oSci()+oOkn(640,206)+K('mx',oPro())+`<g class="cp" opacity="0">${oCie()+oCip()}</g>`+K('p0',oPrz(192,150,0))+K('p2',oPrz(626,138,2))+K('p1',oPrz(406,194,1))
  +K('p0',L('M70,640V300','#170e2e',13)+L('M70,640V300','#a8602a',7)+P('M70,232C40,250 36,312 62,344C82,350 100,334 106,310C112,276 100,244 70,232Z','#c8352b',`stroke="${INK}" stroke-width="5" stroke-linejoin="round"`)+L('M52,268q18,12 44,2M44,292q24,14 60,2M48,316q22,12 50,0','#ff7a5e',3.4)+nRek([118,604],[86,548],2.2,0,1))
  +K('ni',['#6e1616','#ee4634'].map((c,i)=>L('M102,300C150,334 206,404 278,426C340,470 472,470 534,426C552,486 596,546 664,548',c,i?4.6:8,'pathLength="100" stroke-dasharray="101"')).join(''))
  +K('p1',nRek([322,492],[294,446],2.2,1,0)+nRek([490,492],[518,446],2.2,1,0,-1))
  +K('p2',C(680,574,30,'#d93527',`stroke="${INK}" stroke-width="5"`)+L('M654,562q26,-18 52,2M652,576q28,-18 56,4M658,590q22,-16 44,2','#8f1f1a',3.4)+L('M666,550q-10,24 4,48M684,546q-10,26 8,54','#ff8468',2.8)+nRek([736,628],[712,614],2.2,2,2,-1))
  +K('p0',oSwi(404,540,1.25)+`<g class="fl" opacity="0">${oSwi(404,540,1.25,1)+oPlo(404,540,1.25)}</g>`+nRek([262,566],[344,548],2.2,0,2,-1))
  +K('kl',oKol())+K('nc',oNoc())+`<g class="kr" opacity="0">${oKra()}</g>`
  +`<g class="dm" opacity="0">${['M618,486C560,462 500,458 440,452','M614,498C560,484 510,474 452,466','M610,508C570,502 520,494 470,482'].map((d,i)=>L(d,'#eef2ff',5-i,'pathLength="100" stroke-dasharray="46 200"')).join('')}</g>`
  +`<g class="dy" opacity="0">${L('M404,482c-20,-22 14,-40 0,-68s-16,-40 2,-66s2,-40 -8,-60','#e6ecff',6,'opacity=".75"')}</g>`;
/* ---- światło w izbie ---- */
const oSwC=[404,486],
 oCie=()=>[[192,150,0],[626,138,2],[406,194,1]].map(([X,H,k])=>{const d=/<path d="([^"]+)"/.exec(norn(0,H,k,{}))[1],s=2.2,q=1.5;return G(`translate(${oSwC}) scale(${q}) translate(${-oSwC[0]},${-oSwC[1]}) translate(${X+(X-406)*.12},640) scale(${s})`,P(d,'#0b0524','opacity=".5"'))}).join(''),
 oPro=()=>P('M586,284L694,284L640,1200L190,1200Z',frb('opM',id=>`<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b9c8ff" stop-opacity=".34"/><stop offset=".45" stop-color="#9fb2ff" stop-opacity=".1"/><stop offset="1" stop-color="#9fb2ff" stop-opacity="0"/></linearGradient>`)),
 oNoc=(o=.46)=>R(oW0,-640,oWW,2200,'#0a0a34',`opacity="${o}"`),
 oKra=(x=404,y=486,r=640,a=.84)=>R(oW0,-640,oWW,2200,frb('opK'+[x,y,r,a],id=>`<radialGradient id="${id}" gradientUnits="userSpaceOnUse" cx="${x}" cy="${y}" r="${r}"><stop offset=".12" stop-color="#0a0628" stop-opacity="0"/><stop offset=".42" stop-color="#0a0628" stop-opacity="${a*.34}"/><stop offset=".72" stop-color="#0a0628" stop-opacity="${a*.8}"/><stop offset="1" stop-color="#0a0628" stop-opacity="${a}"/></radialGradient>`)),
 oCip=(x=404,y=486,r=430)=>C(x,y,r,frb('opC',id=>`<radialGradient id="${id}"><stop offset="0" stop-color="#ffd27a" stop-opacity=".5"/><stop offset=".4" stop-color="#ffb04a" stop-opacity=".2"/><stop offset="1" stop-color="#ff9a30" stop-opacity="0"/></radialGradient>`));
/* ---- mama chowa świecę ---- */
const oTob=()=>P('M-62,-20C-40,-34 30,-34 56,-24C74,-16 74,16 56,24C28,34 -40,34 -62,20C-74,10 -74,-10 -62,-20Z','#d93527',`stroke="#6e1616" stroke-width="5" stroke-linejoin="round"`)
  +L('M-44,-27C-34,-10 -34,10 -46,27M-18,-31C-6,-12 -6,12 -18,31M10,-31C22,-12 22,12 10,31M36,-28C46,-12 46,12 36,28','#8f1f1a',4)+rep(4,i=>rep(5,j=>L(`M${-34+i*26+Math.abs(j-2)*-3},${-20+j*10}l7,4l-7,4`,'#ff8468',2.4)))
  +R(56,-12,22,24,'#efe6d2',`rx="5" stroke="${INK}" stroke-width="4"`)+L('M78,0h12',INK,4)+L('M-60,12C-84,30 -72,58 -96,74S-88,110 -112,120','#ee4634',4),
 /* tył skrzyni z wiekiem i jej przód osobno, żeby tobołek mógł wpaść do środka */
 oSkr=o=>(o?P('M-124,-104L-136,-190Q0,-222 136,-190L124,-104Z',gv('#6a3a1c','#8a5226'),`stroke="${INK}" stroke-width="5" stroke-linejoin="round"`)+P('M-112,-112L-122,-178Q0,-206 122,-178L112,-112Z','#3a1c10')+P('M-124,-104H124L116,-84H-116Z','#2a120c'):P('M-134,-104Q-128,-158 0,-160Q128,-158 134,-104Z',gv('#b8743a','#8a5226'),`stroke="${INK}" stroke-width="5" stroke-linejoin="round"`)+L('M-118,-116Q-108,-144 0,-146Q108,-144 118,-116','#e29a48',3.4)),
 oSkP=()=>P('M-130,-104H130L120,0H-120Z',gv('#b06a32','#7a4020'),`stroke="${INK}" stroke-width="5" stroke-linejoin="round"`)+[-92,92].map(x=>R(x-10,-104,20,104,'#4c4a66',`stroke="${INK}" stroke-width="3.4"`)+[-88,-52,-16].map(y=>C(x,y,3.4,'#aeb4d8')).join('')).join('')+spl20(-66,-34,22,6,9,6,'#e29a48','#c27a34','#5a2c12')+R(-16,-112,32,34,'#f2b632',`rx="4" stroke="${INK}" stroke-width="4"`)+C(0,-98,4,INK)+L('M0,-96v9',INK,4),
 oMam=f=>{const o=(q=5)=>`stroke="${INK}" stroke-width="${q}" stroke-linejoin="round"`;return G('translate(330,700)',
  /* suknia rozłożona na podłodze */
  P('M-150,0C-150,-60 -110,-130 -52,-160L44,-150C70,-110 96,-60 150,-34C166,-24 168,-6 160,0Z',gv('#2f8f8a','#1b5a6e'),o())+P('M40,-118C62,-84 90,-52 148,-34C164,-26 168,-8 160,0H54C70,-34 58,-80 40,-118Z','#e9dcc0',o(4.4))+L('M-120,-8C-112,-56 -86,-102 -50,-130M-70,-4C-64,-46 -46,-88 -22,-116M-16,-4C-10,-40 -4,-70 6,-98M92,-6C90,-30 80,-52 66,-70','#123f54',4,'opacity=".7"')
  +P('M-148,-10H160L160,0H-150Z','#f2b632',o(4))
  /* tułów pochylony do przodu */
  +P('M-62,-150C-64,-200 -36,-246 6,-262C36,-268 58,-252 62,-228C66,-196 58,-166 48,-142C10,-130 -34,-134 -62,-150Z',gv('#38a29a','#257880'),o())+P('M-62,-158C-28,-140 14,-138 52,-150L48,-136C12,-122 -34,-124 -62,-142Z','#f2b632',o(3.6))
  /* głowa w chuście, spuszczona */
  +P('M22,-262L20,-282H60L56,-252Z','#e2b48c',o(4))+P('M34,-340C62,-342 80,-326 84,-304L96,-284C97,-279 92,-277 88,-277C90,-270 88,-266 84,-264C84,-254 78,-248 66,-250C44,-252 28,-268 26,-296Z','#f2cdb0',o(4.4))+L('M66,-292q8,6 16,2',INK,4)+L('M62,-304q9,-6 18,-2','#8a4a2a',3.4,'opacity=".8"')+L('M80,-262l-9,1','#a8483c',3.6)+EL(62,-276,8,5.4,'#ee9a86','opacity=".6"')
  +P('M78,-326C66,-360 20,-366 -2,-336C-18,-312 -10,-276 -30,-250C-8,-240 22,-246 36,-258C46,-274 40,-296 48,-310C56,-320 68,-324 78,-326Z','#f4ead8',o())+L('M60,-342C36,-346 14,-334 8,-312M34,-318C20,-304 24,-278 6,-258','#b9a58c',4)+P('M-30,-250C-46,-236 -52,-214 -46,-196C-34,-206 -20,-222 -8,-246Z','#f4ead8',o(4.4))+L('M78,-326C70,-318 64,-316 56,-312','#c98a4a',6))
  /* ręce */
  +(f.z?L('M362,478C408,502 470,522 530,532',INK,41)+L('M362,478C408,502 470,522 530,532','#38a29a',31)+EL(542,535,17,14,'#f2cdb0',`stroke="${INK}" stroke-width="5"`):L('M352,484C376,528 416,546 452,540',INK,41)+L('M352,484C376,528 416,546 452,540','#38a29a',31))},
 /* sa: skrzynia otwarta, tb: tobołek z szalika, sb: skrzynia zamknięta */
 oScho=()=>oSci()+oOkn(640,206)+oPro()+G('translate(120,70) scale(.62)',oKol().replace('translate(406,640)','translate(60,914)'))
  +K('sa',G('translate(628,700)',oSkr(1))+K('tb',G('translate(500,520) rotate(-8)',oTob()))+G('translate(628,700)',oSkP())+oMam({})+EL(470,540,17,14,'#f2cdb0',`stroke="${INK}" stroke-width="5"`)+L('M388,466C428,482 468,492 502,497',INK,39)+L('M388,466C428,482 468,492 502,497','#38a29a',29)+EL(516,500,16,13,'#f2cdb0',`stroke="${INK}" stroke-width="5"`))
  +`<g class="sb" opacity="0">${G('translate(628,700)',oSkr(0)+oSkP())+oMam({z:1})}</g>`+oNoc(.24);
/* ---- całe życie i trzysta lat po nim: pięć pór w jednym pejzażu. Ten dom i to drzewo wracają potem pod jego kapturem (zjDom w postacie.js) i w ostatniej scenie ---- */
const oLT=[
 {n:['#7ec8d8','#f7d9c0','#ffd9a8'],g:['#6fbf62','#3f8f58'],b:'#8fcf9a'},
 {n:['#3f9fd8','#8fd6e0','#ffe9a6'],g:['#4fae4a','#25784a'],b:'#5fb878'},
 {n:['#6a4a9c','#d8687a','#ffb45e'],g:['#c9803a','#8a4a34'],b:'#b8705a'},
 {n:['#3a4a8c','#7f98cc','#d3e0f4'],g:['#dfe8ff','#93a8dc'],b:'#a9bce6'},
 {n:['#0b0d3e','#1d2a80','#3f58a8'],g:['#8fa4e0','#4a58a4'],b:'#5a6cb8'}],
 oCha=(i,x,y,s)=>G(`translate(${x},${y}) scale(${s})`,(o=>i<3?P('M-30,0V-26H30V0Z',['#c98a52','#c08048','#8f6a5c'][i],o)+P('M-40,-24L-26,-58H26L40,-24Z',['#e8b84a','#d8a23e','#7a7a48'][i],o)+R(-8,-20,14,20,'#4a2a1c')+(i<2?R(14,-19,10,9,'#ffe08a',`stroke="${INK}" stroke-width="2"`)+L('M16,-58q-6,-12 2,-20t0,-22','#fff',4,'opacity=".7"'):L('M-34,-32L-20,-44M4,-28L22,-46','#4f5a30',5))
  :i===3?P('M-30,0V-26H-12V-14H4V-26H30V0Z','#7a6a86',o)+P('M-40,-24L-26,-58H-6L-14,-24Z','#6a5a78',o)+L('M10,-26L22,-52M30,-26L24,-52','#4a3a5c',5)+P('M-42,-24Q-34,-34 -26,-60L-6,-62L-12,-52Q-24,-44 -30,-26ZM-32,0q14,-9 28,-3t34,-3v8h-62Z','#f4f8ff')
  :P('M-32,2V-14H-22V2ZM20,2V-22H30V2Z','#3f4680',o)+P('M-40,4Q-30,-8 -14,-5T18,-6T42,4Z','#cdd8ff'))(`stroke="${INK}" stroke-width="2.6" stroke-linejoin="round"`)),
 oDrz=(i,x,y,s)=>{const r=rng(i*31+9);r();const pien=c=>L('M0,4C-4,-40 6,-70 0,-128M0,-70C-14,-92 -34,-100 -44,-122M0,-86C16,-104 32,-110 40,-134M-20,-98C-26,-112 -24,-126 -28,-142M20,-107C22,-122 16,-138 20,-152',INK,17)+L('M0,4C-4,-40 6,-70 0,-128M0,-70C-14,-92 -34,-100 -44,-122M0,-86C16,-104 32,-110 40,-134M-20,-98C-26,-112 -24,-126 -28,-142M20,-107C22,-122 16,-138 20,-152',c,10),
  kor=C=>[[0,-150,38],[-36,-132,30],[36,-138,31],[-18,-172,28],[20,-176,29]].map(([a,b,q],j)=>C[0]&&EL(a,b,q,q*.9,C[j%C.length],`stroke="${INK}" stroke-width="4"`)).join('')+[[0,-150,34],[-34,-134,25],[34,-140,26],[-16,-170,24],[18,-174,24]].map(([a,b,q],j)=>EL(a,b,q,q*.9,C[j%C.length])).join('')+rep(26,()=>EL((-58+r()*116).toFixed(0),(-198+r()*92).toFixed(0),(3+r()*3).toFixed(1),(3+r()*2.4).toFixed(1),C[3],'opacity=".9"'));
  return G(`translate(${x},${y}) scale(${s})`,pien(['#8a5a3a','#7a4a2c','#6a3a34','#5a4a78','#3a3a7c'][i])+(i===0?kor(['#ffc2d4','#ffb0c8','#ffd6e0','#fff4f6']):i===1?kor(['#3f9c4a','#2f8a4c','#57b052','#a4dc6a']):i===2?kor(['#f08a2e','#e0622a','#f7a83a','#ffd76a'])+rep(9,j=>EL((-90+r()*170).toFixed(0),(-90+r()*96).toFixed(0),5,3.4,['#f08a2e','#e0622a','#f7c04a'][j%3],`stroke="${INK}" stroke-width="1.4"`)):L('M-5,-128q5,-7 10,0M-52,-122q8,-8 14,1M32,-136q8,-8 15,1M-34,-143q6,-6 11,0M14,-153q6,-6 12,0M-10,-74q-14,-14 -28,-24M12,-90q14,-10 26,-26','#f4f8ff',6)))},
 /* póki żyje, widać go tylko od tyłu, bo jego twarzy nie widać w całej grze. Stopy w (0,0): chłopiec z mamą, mężczyzna z kosą, staruszek z laską */
 oZy=[...'cms'].map(c=>()=>{const o=(q=4.4)=>`stroke="${INK}" stroke-width="${q}" stroke-linejoin="round"`,sk='#f0c4a0',rek=(d,q,w=13)=>L(d,INK,w+8)+L(d,q,w),wl=(d,f,k)=>P(d,f,o())+L(k,mix(f,'#5a2c12',.4),2.6),z=gv('#3f9c6a','#25684e');
  return c==='c'?rek('M-44,-148C-58,-130 -62,-112 -57,-94','#38a29a')+EL(-56,-88,6.4,6.8,sk,o(3))+rek('M-10,-148C6,-130 18,-110 24,-94','#38a29a')
   +P('M-54,-102C-64,-70 -76,-30 -80,0H24C20,-34 12,-74 2,-102Z',gv('#2f8f8a','#1b5a6e'),o())+P('M-78,-13H22L24,0H-80Z','#f2b632',o(3.4))+L('M-56,-20C-52,-50 -46,-74 -40,-94M-27,-18V-92M2,-20C0,-50 -6,-74 -13,-94','#123f54',3,'opacity=".7"')
   +P('M-54,-100C-60,-124 -58,-148 -46,-158H-8C4,-148 8,-124 2,-100C-14,-94 -38,-94 -54,-100Z',gv('#38a29a','#257880'),o())+P('M-55,-108C-38,-100 -14,-100 3,-108L2,-97C-14,-91 -38,-91 -54,-97Z','#f2b632',o(3))
   +P('M-27,-208C-46,-208 -54,-194 -53,-179C-52,-167 -46,-160 -43,-150L-27,-120L-11,-150C-8,-160 -2,-167 -1,-179C0,-194 -8,-208 -27,-208Z','#f4ead8',o())+L('M-42,-150C-34,-144 -20,-144 -12,-150M-40,-196C-36,-182 -38,-168 -42,-158M-14,-196C-18,-182 -16,-168 -12,-158','#b9a58c',2.8)
   +P('M40,-36L38,-6H51L53,-32ZM55,-32L57,-6H70L66,-36Z','#3f4f9c',o())+P('M33,-12H52V0H30Q30,-9 33,-12ZM56,-12H72Q77,-7 77,0H56Z','#6a3a20',o())+rek('M66,-74C76,-64 78,-54 76,-44','#4fae78',7)+EL(76,-40,4.8,5,sk,o(2.6))+rek('M42,-74C36,-82 32,-86 29,-88','#4fae78',7)
   +P('M35,-30C33,-54 36,-76 45,-82H61C71,-76 75,-54 72,-30C60,-25 47,-25 35,-30Z',gv('#4fae78','#2f8060'),o())+P('M35,-37C47,-32 60,-32 72,-37L72,-30C60,-25 47,-25 35,-30Z','#f2b632',o(2.6))+L('M36,-52H71','#6a3a20',5)+EL(27,-90,6.6,6.4,sk,o(3))
   +wl('M53,-126C36,-126 30,-112 32,-99C33,-88 41,-79 53,-79C65,-79 73,-88 74,-99C76,-112 70,-126 53,-126Z','#e0a24a','M41,-113C45,-101 43,-92 41,-86M53,-119V-84M65,-113C61,-101 63,-92 65,-86')
  :c==='m'?P('M-25,-70L-27,-8H-5L-2,-66ZM2,-66L5,-8H27L25,-70Z','#3f4f9c',o())+P('M-31,-18H-3V0H-36Q-36,-12 -31,-18ZM3,-18H31Q37,-9 37,0H3Z','#6a3a20',o())
   /* kosa na ramieniu, bo to lato i sianokosy */
   +L('M46,-78L4,-232',INK,12)+L('M46,-78L4,-232','#a8602a',6)+P('M4,-234C34,-246 74,-234 92,-200C68,-220 36,-222 8,-216Z','#dfe6f4',o())
   +rek('M-30,-138C-46,-120 -50,-102 -46,-84','#3f9c6a')+EL(-45,-78,6.8,7,sk,o(3))+P('M-36,-58C-40,-96 -42,-130 -30,-146C-18,-155 18,-155 30,-146C42,-130 40,-96 36,-58C14,-50 -14,-50 -36,-58Z',z,o())+P('M-37,-68C-14,-60 14,-60 37,-68L36,-58C14,-50 -14,-50 -36,-58Z','#f2b632',o(3))+L('M-37,-94C-14,-88 14,-88 37,-94','#6a3a20',7)+L('M-14,-140C-18,-122 -18,-108 -16,-98M14,-140C18,-122 18,-108 16,-98','#1c5440',3,'opacity=".7"')
   +rek('M30,-138C48,-128 52,-112 42,-98','#3f9c6a')+EL(40,-96,7,7,sk,o(3))+wl('M0,-206C-19,-206 -27,-191 -25,-175C-23,-160 -14,-149 0,-149C14,-149 23,-160 25,-175C27,-191 19,-206 0,-206Z','#c98a3a','M-14,-192C-10,-178 -12,-166 -15,-157M0,-199V-155M14,-192C10,-178 12,-166 15,-157')
  :L('M66,2L58,-88q-2,-14 9,-13',INK,12)+L('M66,2L58,-88q-2,-14 9,-13','#a8602a',6)+P('M-24,-14H4V0H-28Q-29,-10 -24,-14ZM10,-14H36Q42,-7 42,0H10Z','#6a3a20',o())
   +P('M-36,-8C-40,-50 -36,-94 -18,-112C-2,-126 28,-124 38,-108C48,-88 46,-44 48,-8C20,2 -10,2 -36,-8Z',gv('#8a5a7c','#523458'),o())+L('M-16,-10C-18,-46 -14,-78 -4,-100M10,-6C10,-44 12,-76 18,-100M32,-10C34,-44 34,-74 32,-96','#3a2444',3,'opacity=".7"')+P('M-37,-18C-10,-9 20,-9 48,-18V-8C20,2 -10,2 -36,-8Z','#b98a9a',o(3))
   +rek('M34,-102C48,-102 58,-96 60,-86','#8a5a7c')+EL(60,-84,7,7,sk,o(3))+wl('M26,-158C9,-158 1,-145 3,-131C5,-118 14,-109 28,-109C42,-109 51,-119 51,-133C51,-148 43,-158 26,-158Z','#f1eef4','M14,-146C18,-134 16,-124 13,-117M27,-152V-114M39,-146C36,-134 38,-124 41,-117')}),
 /* grób: w zimie leży przy nim to, co mama schowała do skrzyni (g=1); po trzystu latach kamień się pochylił */
 oGro=g=>{const o=(q=4)=>`stroke="${INK}" stroke-width="${q}" stroke-linejoin="round"`;return G(`rotate(${g?0:-11})`,P('M-26,-2L-31,-90C-29,-118 -8,-132 7,-128C27,-123 34,-104 32,-82L29,-2Z',g?gv('#a7acd6','#6f73aa'):gv('#6a74bc','#3f478c'),o())+G('translate(1,-88) scale(.17)',ringN(8,()=>P('M-16,-62L0,-112L16,-62Z',g?'#5a5e98':'#2f3778'))+C(0,0,44,'none',`stroke="${g?'#5a5e98':'#2f3778'}" stroke-width="18"`))
   +(g?P('M-32,-92C-30,-122 -8,-138 8,-133C28,-128 36,-108 33,-86C24,-98 12,-94 0,-100S-20,-96 -32,-92Z','#f8faff',o(3.4)):''))
  +(g?zjW(.62,[[[-22,-52],[-44,-58],[-52,-26],[-78,-34]],[[-78,-34],[-104,-42],[-112,-14],[-138,-24]]],7,'M-137,-27C-146,-32 -152,-24 -162,-30M-136,-23C-146,-22 -150,-14 -160,-17')+zjS([[-31,-66],[-14,-52],[16,-50],[34,-62]],[[-31,-46],[-12,-32],[16,-30],[34,-42]],.66,1,8,2):'')
  +P(g?'M-88,30C-70,-8 -32,-20 6,-18C44,-16 74,-4 90,30Z':'M-74,26C-56,-2 -26,-8 4,-7C36,-6 60,2 76,26Z',frb('opGr'+g,id=>`<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset=".5" stop-color="${g?'#f4f7ff':'#7c90d8'}"/><stop offset="1" stop-color="${g?'#dbe5fd':'#7488cf'}" stop-opacity="0"/></linearGradient>`))+(g?oSwi(52,4,.66,0,30):'')},
 oOso=(x,y,s,k,h=30,sz=1)=>G(`translate(${x},${y}) scale(${s}) translate(-50,-300)`,zjF(0,k,1,1,0,h,sz)),
 /* pięć pór: każda następna nasuwa się z prawej i zostawia z poprzedniej tylko pas */
 oLat=()=>[0,1,2,3,4].map(i=>{const a=i?i*162.4:oW0,b=i*162.4+(i?0:162.4),q=oLT[i],m=i*162.4+81.2,r=rng(i+500),S=(n,f)=>rep(n,j=>f((i?a:0)+r()*(i>3?900:812),j));r();
  return`<g class="opl opl${i}"><clipPath id="lt${i}"><path d="M${a},-700H${oW9+1700}V1560H${a}Z"/></clipPath><g clip-path="url(#lt${i})">`+R(a,-700,oW9-a+1700,1440,gl(0,-60,0,560,...q.n))+(i===4?S(60,x=>C(x.toFixed(0),(-260+r()*680).toFixed(0),(1+r()*1.8).toFixed(1),'#fff','opacity=".85"')):'')
  +(i===4?C(m+30,150,84,'url(#moong)')+C(m+30,150,26,'#fff6d8')+C(m+20,142,23,'#141a5a'):i===3?C(m+20,160,24,'#eef4ff','opacity=".85"'):C(m+(i===2?20:10),i===1?120:i===2?240:190,74,'url(#glow)')+C(m+(i===2?20:10),i===1?120:i===2?240:190,i===1?27:24,'#fff3c0'))
  +P(`M${oW0},560C-300,470 -60,500 90,470S340,500 470,456S760,470 900,430S1300,450 ${oW9},420H${oW9+1700}V900H${oW0}Z`,q.b)+oCha(i,m+(i%2?46:-46),(i%2?482:488)-i*5,.78)
  +P(`M${oW0},640C-200,600 40,590 200,596S520,560 680,566S1100,540 ${oW9},530H${oW9+1700}V1560H${oW0}Z`,gl(0,540,0,820,...q.g))+oDrz(i,m+(i%2?-38:40),574-i*7,.86)
  +P(`M${oW0},736C-200,700 60,690 240,690S560,664 700,664S1160,640 ${oW9},636H${oW9+1700}V1560H${oW0}Z`,gl(0,640,0,960,ton(q.g[0],-.05),ton(q.g[1],-.06)))+(i<3?S(26,x=>L(`M${x.toFixed(0)},${(728+r()*300).toFixed(0)}l-4,-13m4,13l1,-16m-1,16l6,-12`,ton(q.g[1],-.1),3)):S(i===3?60:80,x=>C(x.toFixed(0),(-300+r()*1500).toFixed(0),(2+r()*3).toFixed(1),'#fff','opacity=".8"')))
  +(i?L(`M${a},-700V1560`,'#120e24',9):'')
  +(i<3?EL(m-8,[718,714,708][i],[66,50,48][i],8,ton(q.g[1],-.16),`opacity=".5" transform="rotate(-3 ${m} 716)"`)+G(`translate(${m},${[716,712,706][i]}) scale(${[.98,1.02,1.04][i]})`,oZy[i]()):G(`translate(${m+(i>3?-30:4)},${i>3?690:704}) scale(${i>3?.92:1.1})`,oGro(i===3)))
  +(i>3?K('os4',oOso(m+10,698,.54,0)):'')+'</g></g>'}).join('');

/* ---- świątynia w nocy: ta sama, od której zaczyna się pierwszy rozdział ---- */
const oNo=(s,o)=>s.replace(/#[0-9a-f]{6}\b/gi,c=>mix(c,'#10154c',o)),
 oTem=()=>G('scale(2.03)',
 R(-760,-360,1920,460,'#0a0d34')+R(-760,0,1920,400,gv('#0d1240','#25348e','#6a4aa0'))
 +rep(150,i=>{const r=rng(i*7+5);r();return C((-560+r()*1520).toFixed(0),(-320+r()*560).toFixed(0),(.6+r()*1.3).toFixed(1),'#fff',`opacity="${(.4+r()*.6).toFixed(2)}"`)})
 +rep(5,i=>P(`M${-660+i*396},296 V262 Q${-626+i*396},246 ${-596+i*396},266 T${-530+i*396},296Z`,'#2a1c5c')+P(`M${-390+i*396},296 V254 Q${-434+i*396},242 ${-464+i*396},268 T${-528+i*396},296Z`,'#22184e'))
 +R(-760,292,1920,80,gv('#22206a','#141448'))+rep(4,i=>L(`M-760,${304+i*15}`+rep(48,()=>'q10,-7 20,0t20,0'),'#4a48a8',2))+[[104,60,26,300],[270,60,26,300]].map(a=>oNo(column(...a),.74)).join('')
 +rep(18,i=>oNo(column(i%2?328+(i>>1)*84:20-(i>>1)*84,40,52,324),.6))
 /* dach: belkowanie i przyczółek z wygasłym słońcem */
 +oNo(P('M-150,-2L200,-124L550,-2Z',gC,`stroke="${gB}" stroke-width="5" stroke-linejoin="round"`)+P('M-104,-10L200,-114L504,-10Z',gO,`stroke="${gB}" stroke-width="2.4" stroke-linejoin="round"`)+G('translate(200,-46) scale(.38)',SUN.g()+C(0,0,60,gB)+C(0,0,60,'none',`stroke="${gC}" stroke-width="3"`))+R(-764,-4,1928,34,gC,`stroke="${gB}" stroke-width="3"`)+meander(-760,4,1920,20,gB,2.4)+R(-764,30,1928,11,gO,`stroke="${gB}" stroke-width="2.4"`)+rep(96,i=>R(-756+i*20,32,8,7,gB)),.6)
 /* podłoga i schody */
 +oNo(rep(9,i=>R(-764,356+i*48,1928,50,'#ffdc9a',`stroke="${gB}" stroke-width="3"`)+L(`M-760,${372+i*48}H1160`+rep(24,j=>`M${-740+j*80+(i%2)*40},${356+i*48}v16m-40,0v28`),'#e8a85e',2)),.64)
 /* wygasły trójnóg, z którego idzie resztka dymu */
 +G('translate(140,358)',oNo(L('M-22,0L-10,-40M22,0L10,-40M0,2V-40',gB,6)+L('M-22,0L-10,-40M22,0L10,-40M0,2V-40','#c8862e',2.6)+P('M-28,-50H28C26,-36 14,-32 0,-32S-26,-36 -28,-50Z','#c8862e',`stroke="${gB}" stroke-width="3" stroke-linejoin="round"`)+EL(0,-50,28,6,'#3a1c1a',`stroke="${gB}" stroke-width="2.6"`),.4)+rep(5,i=>C(-14+i*7,-51+(i%2),2.6,i%2?'#a8401e':'#5a2620'))+K('dyT',L('M-2,-56c-12,-16 10,-26 0,-46s-10,-26 2,-44','#cfd8ff',3,'opacity=".5"')))
 +G('translate(236,352) scale(1.5)',C(0,-34,58,frb('opZ',id=>`<radialGradient id="${id}"><stop offset="0" stop-color="#c9d4ff" stop-opacity=".36"/><stop offset="1" stop-color="#c9d4ff" stop-opacity="0"/></radialGradient>`)))+trav(236,364,.92));

/* ---- portret na koniec rozdziału: z tyłu ornament świata, z przodu wędrowiec z bliska. ka: tuż po zapaleniu, kb: świeca już krótsza, a on wyraźniejszy ---- */
const oPor=ch=>{const c=CH[ch].pw;return R(oW0,-1100,oWW,3000,frb('opT'+ch,id=>`<radialGradient id="${id}" gradientUnits="userSpaceOnUse" cx="430" cy="330" r="1050"><stop offset="0" stop-color="${ton(c[0],-.1)}"/><stop offset=".42" stop-color="${ton(c[1],-.08)}"/><stop offset="1" stop-color="${ton(c[2],-.09)}"/></radialGradient>`))
 +G('translate(416,330)',`<g class="spinslow">${G('scale(6.2)',ROS['gnaj'[ch]]('#fff6df',.32))}</g>`,'opacity=".3"')
 +C(655,606,460,'url(#zjg)','opacity=".55"')+['ka','kb'].map((k,i)=>`<g class="${k}"${i?' opacity="0"':''}>${G('translate(70,96) scale(1.84)',zjP(1,ch+i,1,1))}</g>`).join('')
 +R(oW0,690,oWW,1400,frb('opU'+ch,id=>`<linearGradient id="${id}" gradientUnits="userSpaceOnUse" x1="0" y1="690" x2="0" y2="1040"><stop offset="0" stop-color="${mix(ton(c[2],-.13),'#0c0920',.5)}" stop-opacity="0"/><stop offset=".4" stop-color="${mix(ton(c[2],-.13),'#0c0920',.6)}"/><stop offset="1" stop-color="#0c0920"/></linearGradient>`))};

/* ---- odtwarzanie ----
   L: sceny po kolei {p: podpis, g: rysunek (bez niego scena dzieje się dalej na poprzednim), r: ruch}. Stuknięcie albo klawisz przechodzi do następnej, Pomiń i Esc kończą wszystkie.
   kon: jedna scena na koniec rozdziału, która czeka na przycisk. Wynik to okno sceny; zdejmuje je ten, kto wywołał */
async function sceny(L,kon){
 const rm=galRm(),e=document.createElement('div');let n=-1,stop=0,t0=0,dalej=()=>{},sv=null;
 e.id='pro';e.tabIndex=-1;if(kon)e.className='kon';
 e.innerHTML=`<div class="sce" aria-hidden="true"></div><div class="opp"><p aria-live="polite"></p>${kon?`<button class="cta">${tr('Dalej')}</button>`:''}</div>${kon?'':`<button class="sec">${tr('Pomiń')}</button>`}`;
 document.body.append(e);anim(e,[{opacity:0},{opacity:1}],600);/* gdy scena zasłoni planszę, kamera wraca pod nią na miejsce */sleep(640).then(()=>e.isConnected&&kaU());const p=e.querySelector('p'),ram=e.firstChild;
 /* stuknięcie tuż po zmianie sceny to zwykle drugie stuknięcie w poprzednią */
 const nast=()=>{if(performance.now()-t0>350/FAST)dalej()},
  kl=v=>{if(!e.isConnected)return removeEventListener('keydown',kl,true);if(v.key==='Tab'||v.ctrlKey||v.metaKey||v.altKey)return;v.stopPropagation();if(v.key==='Escape'){v.preventDefault();stop=1;dalej()}else if([' ','Enter','ArrowRight'].includes(v.key)&&v.target.tagName!=='BUTTON'){v.preventDefault();if(!v.repeat)nast()}};
 addEventListener('keydown',kl,true);e.onclick=v=>{audioOn();if(v.target.closest('.sec')){stop=1;dalej()}else nast()};
 (kon?e.querySelector('.cta'):e).focus({preventScroll:true});oMuz(300);
 for(const[i,s]of L.entries()){n=i;t0=performance.now();
  /* ruch przerwanej sceny zatrzymuje się na najbliższym czekaniu */
  const tu=z=>new Promise(r=>z.then(v=>{if(n===i&&!stop&&e.isConnected)r(v)})),q=s=>[...sv.querySelectorAll(s)],
   T={q,e,w:ms=>tu(sleep(ms)),Z:(s,k)=>q(s).forEach(x=>anim(x,[k,k],1)),
    A:(s,k,ms,ez)=>{if(rm&&k.some(f=>f.transform||f.strokeDashoffset!=null)){k=[k.at(-1),k.at(-1)];ms=1}return tu(Promise.all((typeof s==='string'?q(s):[s].flat()).map(x=>anim(x,k,ms,ez))))}};
  if(s.g){const o=sv;sv=document.createElementNS('http://www.w3.org/2000/svg','svg');sv.setAttribute('viewBox','0 0 812 812');sv.innerHTML=s.g();ram.append(sv);anim(sv,[{opacity:0},{opacity:1}],i?900:700);if(o)setTimeout(()=>o.remove(),1000/FAST)}
  p.textContent=nbs(tr(s.p));anim(p,[{opacity:0},{opacity:1}],600);
  const czas=sleep(1300+p.textContent.length*50),kr=(async()=>{await s.r(T);await tu(czas);if(kon&&FAST===1)return new Promise(()=>{});while(document.hidden)await tu(sleep(300))})();
  await Promise.race([kr,new Promise(r=>dalej=r)]);if(stop||!e.isConnected)break}
 n=-1;kaU();removeEventListener('keydown',kl,true);oMuz(500);return e}
/* pod scenami gra kołysanka; po nich muzyka wraca do poziomu */
const oMuz=ms=>{clearTimeout(mt);if(ac)musOff();mt=setTimeout(tick,ms)};

/* ---- prolog ---- */
const oNu=(n,o,g=.15)=>note(110*2**(n/12),o,2.6,g,'sine'),oJest={opacity:1,transform:'none'},
 oSlo=[...'gnaj'],oSloQ={g:[0,0],n:[412,0],a:[0,412],j:[412,412]},oSloR=oSlo.map((c,i)=>oSlo.slice(0,i).reduce((r,q)=>r*SRAT[q],330)),oSloT=(x,y,r,k=1)=>`translate(${x}px,${y}px) scale(${(r/100*k).toFixed(4)})`,
 /* jedno słońce z czterech pierścieni, a pod nim cztery światy */
 oPek=()=>R(oW0,-1100,oWW,3000,'#120e24')+rep(170,i=>{const r=rng(i*13+3);r();return C((-700+r()*2200).toFixed(0),(-650+r()*2100).toFixed(0),(.8+r()*1.7).toFixed(1),'#cfd8ff',`opacity="${(.25+r()*.5).toFixed(2)}"`)})
  +oSlo.map(c=>`<g class="pg" opacity="0"><svg x="${oSloQ[c][0]}" y="${oSloQ[c][1]}" width="400" height="400" viewBox="0 0 400 400">${GATE[c](0)}<g class="opd" opacity="0">${R(0,0,400,400,'#0a1030','opacity=".8"')+stars(90+oSloQ[c][0]+oSloQ[c][1],46,'#fff',220)}</g>${c==='g'?trav(236,364,.92):''}</svg></g>`).join('')
  +C(406,406,620,'url(#glow)','class="pw"')+oSlo.map(c=>`<g class="ps" style="transform:${oSloT(406,406,oSloR[oSlo.indexOf(c)])}"><g>${SUN[c]()}</g></g>`).join(''),
 PROL=()=>[
 {p:'Kiedy się urodził, do kołyski przyszły trzy prządki.',g:oIzb,r:async({A,Z,w})=>{Z('.p0,.p1,.p2,.ni',{opacity:0});await w(900);
   for(const i of[0,1,2]){oNu([0,3,7][i],0);A('.p'+i,[{opacity:0,transform:'translate(0,16px)'},oJest],1100);await w(650)}
   Z('.ni',{opacity:1});await A('.ni path',[{strokeDashoffset:100},{strokeDashoffset:0}],1500,'ease-in-out')}},
 {p:'Najmłodsza zapaliła świecę i powiedziała: będzie żył, dopóki się nie wypali.',r:async({A,Z,w})=>{Z('.p0,.p1,.p2,.ni',oJest);Z('.ni path',{strokeDashoffset:0});await w(350);sfx('lit');
   A('.fl',[{opacity:0},{opacity:1}],500);A('.cp,.kr',[{opacity:0},{opacity:1}],1500);await A('.nc,.mx',[{opacity:1},{opacity:0}],1500)}},
 {p:'Najstarsza od razu ją zdmuchnęła.',r:async({A,Z,w})=>{Z('.p0,.p1,.p2,.ni,.fl,.cp,.kr',oJest);Z('.nc,.mx',{opacity:0});await w(500);A('.p2',[oJest,{opacity:1,transform:'rotate(-4.5deg)'}],800);await w(550);
   noise(.8,1700,500,.2);A('.dm',[{opacity:0},{opacity:.9,offset:.3},{opacity:0}],750,'linear');A('.dm path',[{strokeDashoffset:46},{strokeDashoffset:-100}],750,'linear');await w(260);
   A('.fl',[oJest,{opacity:1,transform:'skewX(24deg) scale(1,.8)',offset:.45},{opacity:0,transform:'skewX(38deg) scale(.8,.3)'}],420,'linear');await w(200);A('.cp,.kr',[{opacity:1},{opacity:0}],450);A('.nc,.mx',[{opacity:0},{opacity:1}],650);oNu(-5,.1,.2);
   Z('.dy',{opacity:1});A('.dy path',[{strokeDasharray:'0 400',opacity:.9},{strokeDasharray:'230 400',opacity:.8,offset:.6},{strokeDasharray:'230 400',opacity:0}],3000,'ease-out');await w(700);await A('.p2',[{opacity:1,transform:'rotate(-4.5deg)'},oJest],900)}},
 {p:'Mama zawinęła świecę w czerwony szalik i schowała.',g:oScho,r:async({A,w})=>{await w(1700);A('.tb',[{transform:'none'},{transform:'translate(112px,96px)'}],1000);await w(620);await A('.sb',[{opacity:0},{opacity:1}],350);sfx('thud');await A('.sa',[{opacity:1},{opacity:0}],200)}},
 {p:'Dorósł, zestarzał się i umarł.',g:oLat,r:async({A,Z,w})=>{Z('.opl1,.opl2,.opl3,.opl4',{transform:'translateX(1700px)'});await w(1500);
   for(const i of[1,2,3]){oNu([7,5,0][i-1],0);noise(.7,300,900,.05);await A('.opl'+i,[{transform:'translateX(1700px)'},{transform:'none'}],1100,'cubic-bezier(.1,.75,.25,1)');await w(i<3?350:900)}}},
 {p:'Ale świeca się nie wypaliła, więc nie mógł odejść. Tak minęło trzysta lat.',r:async({A,Z,w})=>{Z('.opl1,.opl2,.opl3',{transform:'none'});Z('.os4',{opacity:0});await w(300);oNu(-5,0);noise(.7,300,900,.05);
   await A('.opl4',[{transform:'translateX(1700px)'},{transform:'none'}],1100,'cubic-bezier(.1,.75,.25,1)');await w(400);oNu(-12,.2,.1);oNu(3,1.1,.07);await A('.os4',[{opacity:0},{opacity:1}],2600,'ease-in-out')}},
 {p:'Potem słońce pękło na cztery części i wszędzie zrobiła się noc.',g:oPek,r:async({q,A,w,e})=>{const ps=q('.ps'),gs=q('.pg'),ds=q('.opd'),O=oSlo,Q=oSloQ,B=oSloR,D=oSloT;sfx('lit');
   ps.forEach((p,i)=>A(p.firstChild,[{transform:'rotate(0deg)'},{transform:`rotate(${i%2?-130:130}deg)`}],2400,'cubic-bezier(.3,0,.3,1)'));await w(2300);
   clearTimeout(mt);if(ac)musOff();sfx('rumble');await Promise.all(ps.map((p,j)=>A(p,[0,1,2,3,4,5].map(n=>({transform:D(406+(n%2?5:-5)*(n%5?1:0),406+(n%3-1)*3*(n%5?1:0),B[j])})),520,'linear')));
   sfx('wind');A('.pw',[{opacity:1},{opacity:0}],900);A(gs,[{opacity:0},{opacity:1}],1200);await Promise.all(ps.map((p,i)=>A(p,[{transform:D(406,406,B[i])},{transform:D(Q[O[i]][0]+200,Q[O[i]][1]+200,sunR(O[i],0))}],1500)));await w(700);
   for(const i of[3,2,1,0]){oNu([0,3,7,12][i],0);const[x,y]=Q[O[i]],r=sunR(O[i],0);A(ds[i],[{opacity:0},{opacity:1}],800);await A(ps[i],[{transform:D(x+200,y+200,r),opacity:1},{transform:D(x+200,y+200,r,1.12),opacity:1,offset:.25},{transform:D(x+200,y+200,r,.2),opacity:0}],800);await w(90)}
   sfx('in');A(ps,[{opacity:0},{opacity:0}],1);await A(gs[0].ownerSVGElement,[{transform:'none'},{transform:'scale(2.03)'}],1200)}},
 {p:'Ma tylko tę świecę i szuka do niej ognia. Kiedy się wypali, będzie mógł odejść.',g:()=>K('ob',oTem()),r:async({A,w})=>{A('.ob',[{transform:'none'},{transform:'scale(1.32)'}],9000,'cubic-bezier(.3,0,.5,1)');await w(900);oNu(12,0,.1);oNu(7,1.1,.1)}}];
/* oglądany raz, przed pierwszym rozdziałem. Pomijany w szybkich testach, chyba że w adresie jest wstep */
const prolog=async()=>FAST>1&&!/wstep/.test(location.search)?null:sceny(PROL());

/* ---- rozdziały: OPT to zdania na karcie tytułowej, OPK na końcu, gdy wędrowiec zapala świecę, za każdym razem krótszą ---- */
const OPT=['W świątyni zgasł ogień. Wędrowiec stoi na schodach ze świecą, której nie ma od czego zapalić.',
 'Na morzu wiatr zdmuchnął mu świecę. Pod jesionem siedzą trzy prządki, ale nie mają z czego prząść.',
 'Bliźniacy Majów całą noc udawali, że palą cygara: na końcach siedziały świetliki i nic nie ubyło. Ze świecą tak się nie da.',
 'Amaterasu schowała się w grocie i zabrała światło ze sobą. Dobrze ją rozumiał.',
 'Cztery słońca mieszczą się jedno w drugim. W samym środku jest lustro i brakuje w nim już tylko ognia.'],
 OPK=['Pierwszy raz od trzystu lat świeca się pali. I od razu jej ubywa.',
 'Norny znowu przędą. Zapalił świecę drugi raz i zaczyna mu świtać.',
 'Tutaj jeden z bogów skoczył w ogień, żeby było słońce. Po czymś takim zapalić świecę trzeci raz to drobiazg.',
 'W lustrze zamiast twarzy zobaczył dom, w którym się urodził. Ze świecy został już tylko ogarek.'];
async function opKon(ch){if(!OPK[ch])return;const e=await sceny([{p:OPK[ch],g:()=>oPor(ch),r:async({q,A,w})=>{await w(1100);oNu(12,0,.1);oNu(19,.5,.07);
  /* świeca dopala się na oczach o tyle, o ile będzie krótsza w następnym rozdziale */
  const H=[62,52,42,32,20],sw=q('.sw'),t=performance.now(),D=3200/FAST,f=now=>{const u=Math.min(1,Math.max(0,(now-t)/D)),h=H[ch]+(H[ch+1]-H[ch])*(1-(1-u)**2);sw.forEach(e=>e.innerHTML=zjSw(1,+h.toFixed(1),1));if(u<1&&sw[0].isConnected)requestAnimationFrame(f)};requestAnimationFrame(f);
  A('.kb',[{opacity:0},{opacity:1}],2200,'ease-in-out');await w(1900);await A('.ka',[{opacity:1},{opacity:0}],1200,'ease-in-out')}}],1);await anim(e,[{opacity:1},{opacity:0}],500);e.remove()}

/* ---- rozdział II, gdy Norny dostają trzy runy: najmłodsza poznaje szalik, w który mama zawinęła świecę.
   he wędrowiec, r0 i r1 ręka najmłodszej przed i po, ni nitka z szalika, p2 najstarsza ze swoimi rzeczami ---- */
const oSpo=()=>{const N=(X,H,k)=>oPrz(X,H,k,1,2.05),kor=['M-10,60C80,90 60,-20 150,10M410,60C320,90 340,-20 250,10M-10,130C40,150 40,60 110,50M410,140C360,160 360,60 290,50','M-10,60C80,90 60,-20 150,10M410,60C320,90 340,-20 250,10'];
 return R(oW0,-1100,oWW,3000,frb('opN',id=>`<radialGradient id="${id}" gradientUnits="userSpaceOnUse" cx="570" cy="380" r="1050"><stop offset="0" stop-color="#b8582e"/><stop offset=".24" stop-color="#7a2c44"/><stop offset=".55" stop-color="#43184a"/><stop offset="1" stop-color="#1c0a2e"/></radialGradient>`))+ros('n',574,330,330,'#ffd98a',.5,3)
 /* wyjście na mróz, którym przyszedł */
 +P('M-560,660V200C-520,-60 -120,-80 30,150C96,260 112,430 104,660Z',gl(0,-40,0,640,'#0d1450','#1c3a8c','#4a7ad0'),'stroke="#4a1a16" stroke-width="40" stroke-linejoin="round"')+L('M-560,660V200C-520,-60 -120,-80 30,150C96,260 112,430 104,660','#a85a28',9)
 +L('M-540,250C-420,150 -330,290 -210,210S-60,190 40,290','#3fd6a8',26,'opacity=".32"')+L('M-540,300C-400,220 -330,340 -200,270S-50,260 60,350','#7fe0ff',16,'opacity=".28"')+rep(26,i=>{const r=rng(i*17+5);r();return C((-520+r()*540).toFixed(0),(60+r()*400).toFixed(0),(1.4+r()*2).toFixed(1),'#fff',`opacity="${(.4+r()*.5).toFixed(2)}"`)})
 +P('M-560,660V560C-430,520 -300,570 -180,556S20,540 96,590L106,660Z','#dfe8ff')+P('M-560,660V610C-400,586 -260,622 -120,604S60,600 104,626V660Z','#a9bcf2')
 +G('scale(2.03)',L(kor[0],'#7a2f1c',22)+L(kor[0],'#a85a28',6))+[-812,812].map(x=>G(`translate(${x},0) scale(2.03)`,L(kor[1],'#7a2f1c',22)+L(kor[1],'#a85a28',6))).join('')
 +R(oW0,640,oWW,1400,gl(0,640,0,900,'#3a1240','#1a0828'))+L(`M${oW0},640H${oW9}`,'#5a2050',5)+P('M-560,640C-300,652 40,640 150,644C120,664 20,672 -80,668S-420,680 -560,672Z','#a9bcf2','opacity=".8"')
 +[[430,196],[580,122],[730,196]].map(([x,y],k)=>C(x,y,104,'url(#glow)','opacity=".75"')+G(`translate(${x},${y}) scale(1.5)`,med(k,1))).join('')
 +K('p1',N(578,194,1)+nRek([528,520],[556,527],2.05,1,1,-1)+nRek([632,520],[602,528],2.05,1,1))
 +K('p2',N(704,138,2)+C(752,582,29,'#d93527',`stroke="${INK}" stroke-width="5"`)+L('M728,571q24,-17 48,2M725,585q27,-18 54,3M732,598q20,-15 41,2','#8f1f1a',3.4)+L('M738,558q-9,23 4,46M756,554q-9,25 8,52','#ff8468',2.8)+nRek([806,632],[784,619],2.05,2,2,-1))
 +N(446,150,0)+L('M516,640V318','#170e2e',13)+L('M516,640V318','#a8602a',7)+P('M516,240C487,257 484,316 508,347C528,353 545,338 551,315C557,282 545,251 516,240Z','#c8352b',`stroke="${INK}" stroke-width="5" stroke-linejoin="round"`)+L('M499,275q17,11 41,2M491,298q23,13 56,2M495,321q21,11 47,0','#ff7a5e',3.4)+nRek([530,598],[521,548],2.05,0,1)
 +K('r0',nRek([372,588],[408,606],2.05,0,2))+`<g class="r1" opacity="0">${nRek([384,592],[352,524],2.05,0,0)}</g>`
 +K('he',`<g class="ni" opacity="0">${['#6e1616','#ee4634'].map((c,i)=>L('M250,452C270,476 304,486 336,476',c,i?4.6:8,'pathLength="100" stroke-dasharray="101"')).join('')}</g>`+oOso(176,646,1.05,1,26))};
/* zdania i ruch: PLN */
const PLN=()=>[
 {p:'Najmłodsza prządka od razu poznała szalik.',g:oSpo,r:async({A,Z,w})=>{oNu(3,.2,.1);oNu(7,.7,.1);await A('.he',[{opacity:0,transform:'translate(-190px,-10px)'},{opacity:1,transform:'none'}],2300,'cubic-bezier(.2,.6,.3,1)');await w(250);
   A('.r0',[{opacity:1},{opacity:0}],350);await A('.r1',[{opacity:0},{opacity:1}],350);Z('.ni',{opacity:1});oNu(12,0,.1);await A('.ni path',[{strokeDashoffset:100},{strokeDashoffset:0}],900,'ease-in-out')}},
 {p:'Zapytała, czemu jeszcze tu jest. Świeca dawno powinna się wypalić.',r:async({Z,w})=>{Z('.he,.r1,.ni',oJest);Z('.r0',{opacity:0});Z('.ni path',{strokeDashoffset:0});await w(700);oNu(7,0,.1);oNu(3,.6,.1)}},
 {p:'Najstarsza udawała, że nie słyszy.',r:async({A,Z,w})=>{Z('.he,.r1,.ni',oJest);Z('.r0',{opacity:0});Z('.ni path',{strokeDashoffset:0});await w(500);oNu(-5,.2,.12);await A('.p2',[{transform:'none'},{transform:'translate(16px,0) rotate(5deg)'}],1500,'ease-in-out')}}];
/* scena w środku rozdziału: gra czeka, aż się skończy albo ktoś ją pominie */
const opSc=async L=>{const e=await sceny(L());await anim(e,[{opacity:1},{opacity:0}],500);e.remove()};

/* ---- rozdział III, gdy wędrowiec jest już na szczycie, a jaguar ma oczy: próbuje sztuczki bliźniaków z karty tego rozdziału.
   he wędrowiec, ks Księżyc, sd świt, zg zimne światło na świecy, sk świetliki na knocie, sx wszystkie inne, jo oczy jaguara ---- */
const /* świetlik: świeci odwłokiem, i to na zimno; si: siedzi ze złożonymi skrzydłami */
 oSwk=(s=1,si)=>G(`scale(${s})`,C(-7,2,si?46:38,frb('opF',id=>`<radialGradient id="${id}"><stop offset="0" stop-color="#fbffd8" stop-opacity="1"/><stop offset=".14" stop-color="#e6ff8c" stop-opacity=".85"/><stop offset=".45" stop-color="#b9f26a" stop-opacity=".24"/><stop offset="1" stop-color="#a0e860" stop-opacity="0"/></radialGradient>`))
  +(si?'':P('M3,-3C-3,-13 -11,-18 -17,-15C-19,-10 -11,-4 0,-1ZM4,-3C5,-12 1,-20 -6,-21C-10,-17 -7,-8 1,-2Z','#cfd8ff','opacity=".5"'))
  +EL(-7,1.6,8,5.4,'#fbffcf')+P('M-2,-4C4,-7 13,-5 14,0C13,5 4,7 -2,4.4C0,2 0,-2 -2,-4Z','#33203c')+P('M10,-3.4C14,-2.6 14,2.6 10,3.6Z','#e0603a')),
/* miejsca na knocie: razem układają się w płomień */
 oSwM=[[-13,6],[1,11],[14,4],[-10,-13],[7,-15],[-2,-33],[4,-51]],
 oSwt=()=>{const nc=s=>oNo(s,.42),r=rng(77);r();const mur=(a,b,y,h,n)=>{const q=rng(n);q();let o=R(a,y,b-a,h,'#3a1438'),i=0;for(let yy=y;yy<y+h-4;yy+=44,i++){let x=a-q()*40;while(x<b){const w=70+q()*60,u=Math.max(x,a),v=Math.min(x+w,b);if(v-u>12)o+=R((u+2.5).toFixed(0),yy+2.5,(v-u-5).toFixed(0),39,['#e58d5c','#d47452','#c96a4e'][q()*3|0],`rx="9" stroke="${aB}" stroke-width="3"`);x+=w}}return nc(o)},
  taras=(a,b,y,h,n)=>mur(a,b,y+34,h-34,n)+nc(R(a-16,y,b-a+32,34,aR,`stroke="${aB}" stroke-width="5"`)+rep(Math.floor((b-a)/58),i=>jade(a+(b-a)/2+(i-(Math.floor((b-a)/58)-1)/2)*58,y+17,10)));
  return R(oW0,-1100,oWW,3000,frb('opS',id=>`<linearGradient id="${id}" gradientUnits="userSpaceOnUse" x1="0" y1="-420" x2="0" y2="620"><stop offset="0" stop-color="#070a30"/><stop offset=".42" stop-color="#1c1a66"/><stop offset=".74" stop-color="#4a2284"/><stop offset="1" stop-color="#8c2c7c"/></linearGradient>`))
  +rep(190,()=>C((-1200+r()*3200).toFixed(0),(-820+r()*1330).toFixed(0),(.9+r()*2).toFixed(1),'#fff',`opacity="${(.35+r()*.65).toFixed(2)}"`))
  +K('ks',C(640,132,190,'url(#moong)')+C(640,132,62,'#fff6d8')+C(640,132,62,'none','stroke="#f0d9a0" stroke-width="4"')
   /* w Mezoameryce na Księżycu siedzi królik */
   +G('translate(640,136) scale(.92)',P('M-34,26C-40,10 -28,-6 -10,-8C-4,-14 2,-18 8,-18C0,-34 -2,-46 6,-48C14,-46 16,-32 17,-20C22,-32 30,-42 36,-38C40,-32 32,-20 25,-12C34,-8 36,2 28,6C24,10 18,10 14,10C18,18 18,26 14,30H-26C-32,32 -36,30 -34,26Z','#d9b98a','opacity=".75"')))
  +`<g class="sd" opacity="0">${R(oW0,-1100,oWW,3000,frb('opSd',id=>`<linearGradient id="${id}" gradientUnits="userSpaceOnUse" x1="0" y1="-420" x2="0" y2="620"><stop offset="0" stop-color="#3a3a9c"/><stop offset=".45" stop-color="#8a4aa8"/><stop offset=".78" stop-color="#ee7a6e"/><stop offset="1" stop-color="#ffc06a"/></linearGradient>`))}</g>`
  /* piramidy wystają z lasu, dalsze są jaśniejsze od mgły */
  +pyr(-760,600,8,34,38,'#33206e')+pyr(1190,600,9,34,38,'#33206e')+pyr(118,600,9,30,34,'#3a2478')+pyr(706,606,6,28,34,'#2e1c68')+pyr(-330,620,6,30,34,'#291a5e')+pyr(1560,620,6,30,34,'#291a5e')
  +R(oW0,470,oWW,190,frb('opM2',id=>`<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a878e0" stop-opacity="0"/><stop offset=".6" stop-color="#a878e0" stop-opacity=".3"/><stop offset="1" stop-color="#a878e0" stop-opacity=".1"/></linearGradient>`))
  +rep(62,i=>{const x=oW0+i*56+r()*20,q=44+r()*30;return EL(x.toFixed(0),(640+r()*26).toFixed(0),q.toFixed(0),(q*.8).toFixed(0),'#17265e')})+rep(52,i=>{const x=oW0+i*68+r()*24,q=50+r()*30;return EL(x.toFixed(0),(712+r()*30).toFixed(0),q.toFixed(0),(q*.8).toFixed(0),'#101a48')+(i%3?'':L(`M${x.toFixed(0)},${(700).toFixed(0)}q-8,-60 4,-96m0,0q-26,-6 -38,14m38,-14q26,-10 40,8m-40,-8q-8,-22 -30,-22m30,22q10,-22 32,-20`,'#0d1540',7))})+R(oW0,740,oWW,1200,'#101a48')
  /* w ciemności patrzą dwie gwiazdy, które przed chwilą zostały oczami jaguara */
  +C(-20,566,14,'#0d1540')+C(42,566,14,'#0d1540')+EL(11,596,50,40,'#0d1540')+K('jo',[[-18,0],[18,0]].map(([x,y])=>G(`translate(${10+x*1.2},${590+y})`,C(0,0,26,'url(#glow)','opacity=".9"')+star(0,0,12,'#8af5d8'))).join(''))
  +taras(-420,1232,1140,900,5)+taras(-250,1062,940,200,4)+taras(-90,902,776,164,3)+taras(70,742,640,136,2)
  +`<g class="zg" opacity="0">${C(516,392,330,frb('opG',id=>`<radialGradient id="${id}"><stop offset="0" stop-color="#e8ffa0" stop-opacity=".62"/><stop offset=".35" stop-color="#c4f27a" stop-opacity=".2"/><stop offset="1" stop-color="#a8e86a" stop-opacity="0"/></radialGradient>`))}</g>`
  +K('he',G('translate(210,640) scale(1.7) translate(0,-300)',zjU(0,2,20,7)))
  +rep(26,i=>{let x=-420+r()*1700,y=330+r()*330;if(Math.abs(x-20)<90&&y>520)y-=190;return K('sx',G(`translate(${x.toFixed(0)},${y.toFixed(0)}) rotate(${(-40+r()*80).toFixed(0)})`,oSwk(.5+r()*.34)))})
  +oSwM.map(([x,y],i)=>`<g class="sk sk${i}">${G(`translate(${516+x*1.25},${394+y*1.25}) scale(${i%2?-1:1},1) rotate(${[-20,0,-20,-50,-50,-70,-84][i]})`,oSwk(1,1))}</g>`).join('')};
const PLA=()=>[
 {p:'Wędrowiec spróbował sztuczki bliźniaków. Świetliki usiadły mu na knocie.',g:oSwt,r:async({q,A,Z,w})=>{Z('.sk',{opacity:0});await w(1200);A('.zg',[{opacity:0},{opacity:1}],3400,'ease-in');
   await Promise.all(q('.sk').map(async(e,i)=>{await w(i*330);oNu([12,16,19,24,28,31,36][i],.9,.045);const x=[-210,150,230,-120,190,-60,90][i],y=[-90,-170,40,-200,-120,-230,-190][i];
    await A(e,[{opacity:0,transform:`translate(${x}px,${y}px)`},{opacity:1,transform:`translate(${x*.5+40}px,${y*.6}px)`,offset:.45},{opacity:1,transform:'translate(0px,0px)'}],1500,'ease-in-out')}))}},
 {p:'Świeciły całą noc, ale ani trochę nie grzały.',r:async({A,Z,w})=>{Z('.sk,.zg',oJest);A('.ks',[{transform:'none'},{transform:'translate(150px,470px)'}],4600,'ease-in-out');A('.zg',[{opacity:1},{opacity:.7},{opacity:1}],2300,'ease-in-out');
   /* trzęsie się z zimna */
   for(const o of[900,1300]){await w(o);A('.he',[0,2.6,-2.6,2.6,-2.6,2,-2,0].map(x=>({transform:`translate(${x}px,0px)`})),620,'linear')}await w(900)}},
 {p:'Nad ranem odleciały, a świecy nie ubyło ani trochę.',r:async({q,A,Z,w})=>{Z('.sk,.zg',oJest);Z('.ks',{opacity:0});A('.sd',[{opacity:0},{opacity:1}],3000,'ease-in-out');A('.jo',[{opacity:1},{opacity:0}],1800);await w(700);A('.zg',[{opacity:1},{opacity:0}],2300);A('.sx',[{opacity:1},{opacity:0}],2000);
   await Promise.all(q('.sk').reverse().map(async(e,i)=>{await w(i*230);oNu([31,28,24,19,16,12,7][i],0,.035);await A(e,[{opacity:1,transform:'none'},{opacity:1,offset:.6},{opacity:0,transform:`translate(${[130,-90,210,-160,60,260,-40][i]}px,${-250-i%3*50}px)`}],1500,'ease-in')}))}}];
const opSwt=async()=>{const f=S.f;if(f.sw||!f.jag||f.at!=='ap')return;f.sw=1;await sleep(500);await opSc(PLA)};

/* ---- rozdział IV, gdy wędrowiec siada pod grotą: on na zewnątrz, Amaterasu w środku, między nimi głaz.
   he wędrowiec, am ona, wn wnętrze groty, sz szpara nad głazem, g1 i g2 jej głos i jego głos, gl głowy ---- */
const oGla=()=>{const r=rng(41);r();const fal=(y,c,w=4)=>L(`M${oW0},${y}`+rep(43,()=>'q20,-15 40,0t40,0'),c,w);
  return R(oW0,-1100,oWW,3000,frb('opJ',id=>`<linearGradient id="${id}" gradientUnits="userSpaceOnUse" x1="0" y1="-420" x2="0" y2="560"><stop offset="0" stop-color="#070b30"/><stop offset=".5" stop-color="#142465"/><stop offset="1" stop-color="#2f62a4"/></linearGradient>`))
  +rep(120,()=>C((-1280+r()*1700).toFixed(0),(-800+r()*1180).toFixed(0),(1+r()*2).toFixed(1),'#fff',`opacity="${(.35+r()*.6).toFixed(2)}"`))
  +[[-560,-160,2.2],[-1120,40,2],[-190,-330,1.8],[-60,96,1.3],[-900,-420,2.2]].map(([x,y,s])=>cloudJ(x,y,s,'#8c96e8',.4)).join('')
  /* morze, brama, którą przyszedł, i brzeg */
  +R(oW0,520,1800,140,'#1b3f8c')+[540,562,584,606].map((y,i)=>fal(y,['#6f9ad8','#5a86c8','#4a76ba','#3f6aae'][i],3.4)).join('')
  +G('translate(-330,640) scale(1.05)',L('M-70,0L-60,-210M70,0L60,-210',jK,26)+L('M-70,0L-60,-210M70,0L60,-210','#9c2438',16)+P('M-120,-232Q0,-206 120,-232L116,-206Q0,-184 -116,-206Z','#7e1c34',`stroke="${jK}" stroke-width="5" stroke-linejoin="round"`)+R(-88,-172,176,16,'#9c2438',`stroke="${jK}" stroke-width="5"`))
  /* góra w przekroju */
  +P(`M404,640V318C396,300 380,290 352,292C312,296 262,300 236,262C214,226 250,190 232,150C214,110 168,78 184,20C196,-34 258,-60 262,-124C268,-196 330,-214 388,-290C470,-396 640,-430 780,-520C980,-640 1300,-600 ${oW9+60},-700V1960H${oW0-60}V700Z`,'#262a66')
  +L('M330,60C480,20 600,80 780,30S1200,-20 1700,60M380,-150C520,-190 640,-120 860,-190S1300,-230 1800,-160M1120,240C1300,200 1500,280 2100,230M1130,460C1360,430 1500,500 2100,450M-1300,860C-700,830 -200,900 300,860S1300,830 2112,880M-1300,1010C-600,980 100,1050 700,1000S1700,980 2112,1030M200,1180C600,1140 1100,1200 2112,1160M420,190C500,160 560,190 620,168','#343984',7)
  +[[470,-40],[860,120],[1190,110],[1420,340],[620,770],[180,930],[1000,930],[-420,960],[1300,700],[720,-300],[1650,-60]].map(([x,y],i)=>P(`M${x},${y}l${30+i%3*8},-14l26,10l-6,20l-34,10l-22,-8Z`,i%2?'#30357c':'#2c3074',`stroke="#1b1e50" stroke-width="5" stroke-linejoin="round"`)).join('')
  /* trawa rośnie na brzegu i na zboczu, a pod głazem się kończy */
  +P(`M${oW0-60},640C-900,626 -500,650 -120,638S300,640 500,640C512,680 420,722 320,734C100,752 -500,740 ${oW0-60},752Z`,'#2f6b62',`stroke="${jK}" stroke-width="7" stroke-linejoin="round"`)+rep(44,i=>{const x=-1260+r()*1480,y=664+r()*52;return L(`M${x.toFixed(0)},${y.toFixed(0)}l-5,-14m5,14l1,-18m-1,18l7,-13`,'#1e4a4e',3.4)})
  +(d=>L(d,jK,34)+L(d,'#2f8a74',21))(`M356,294C312,298 262,300 236,262C214,226 250,190 232,150C214,110 168,78 184,20C196,-34 258,-60 262,-124C268,-196 330,-214 388,-290C470,-396 640,-430 780,-520C980,-640 1300,-600 ${oW9+60},-700`)
  +`<g class="wn">`+P('M470,640C520,560 500,440 452,352C520,250 640,206 760,214C900,222 1010,300 1040,430C1056,510 1052,590 1040,640Z','#140c34',`stroke="${jK}" stroke-width="7" stroke-linejoin="round"`)
  +C(640,470,380,frb('opA',id=>`<radialGradient id="${id}"><stop offset="0" stop-color="#ffcf6a" stop-opacity=".55"/><stop offset=".45" stop-color="#f59a3a" stop-opacity=".2"/><stop offset="1" stop-color="#e8702a" stop-opacity="0"/></radialGradient>`),'clip-path="url(#opAc)"')+`<clipPath id="opAc"><path d="M470,640C520,560 500,440 452,352C520,250 640,206 760,214C900,222 1010,300 1040,430C1056,510 1052,590 1040,640Z"/></clipPath>`
  +L('M560,300l24,20l-6,26M700,246l18,24M860,262l-14,30l20,18M968,380l-24,20M1000,500l-26,10l-4,26M620,262l8,18','#4a3a86',5)
  +R(470,632,574,14,'#3a2c70',`stroke="${jK}" stroke-width="5"`)
  +K('am',G('translate(500,640) scale(1.32) translate(0,-300)',amaU()))+'</g>'
  /* głaz */
  +P('M280,644C252,572 262,452 306,372C334,322 392,300 436,318C492,340 530,420 532,506C534,560 526,610 512,644Z',frb('opB',id=>`<radialGradient id="${id}" gradientUnits="userSpaceOnUse" cx="360" cy="400" r="330"><stop offset="0" stop-color="#b9b0f0"/><stop offset=".5" stop-color="#7d76c4"/><stop offset="1" stop-color="#4a4590"/></radialGradient>`),`stroke="${jK}" stroke-width="8" stroke-linejoin="round"`)
  +L('M330,372Q376,338 426,352M300,480L340,510L326,566M470,398L450,456L490,500M392,560L446,590M368,430l20,30',"#413b86",6)+P('M282,632C300,618 330,628 352,620S400,634 430,622S490,634 516,622L513,646H281Z','#2f8a6c',`stroke="${jK}" stroke-width="5" stroke-linejoin="round"`)
  /* przez szparę nad głazem wychodzi odrobina światła */
  +K('sz',P('M350,318C376,296 432,298 456,328L446,336C424,314 386,310 358,328Z','#ffe08a')+P('M366,310L120,250L112,330Z',frb('opZ2',id=>`<linearGradient id="${id}" x1="1" y1="0" x2="0" y2="0"><stop offset="0" stop-color="#ffe08a" stop-opacity=".7"/><stop offset="1" stop-color="#ffe08a" stop-opacity="0"/></linearGradient>`)))
  +K('he',G('translate(310,640) scale(-1.32,1.32) translate(0,-300)',zjU(0,3)))
  /* głosy: najpierw jej, przez szparę, potem jego */
  +oGlo('g1',336,322,152,'#ffd98a')+oGlo('g2',236,344,-32,'#cfd8ff')},
 oGlo=(k,x,y,a,c)=>`<g class="${k}" opacity="0">${G(`translate(${x},${y}) rotate(${a})`,[22,40,58].map(q=>L(`M${(q*.77).toFixed(1)},${(-q*.64).toFixed(1)}A${q},${q} 0 0 1 ${(q*.77).toFixed(1)},${(q*.64).toFixed(1)}`,jK,11)+L(`M${(q*.77).toFixed(1)},${(-q*.64).toFixed(1)}A${q},${q} 0 0 1 ${(q*.77).toFixed(1)},${(q*.64).toFixed(1)}`,c,6)).join(''))}</g>`;
const PLJ=()=>{const slo=async({q,w,A},k,n)=>{const L=q(k+' path');n.forEach((d,i)=>oNu(d,i*.17,.09));for(let i=0;i<3;i++){A([L[2*i],L[2*i+1]],[{opacity:0},{opacity:1,offset:.25},{opacity:1,offset:.6},{opacity:0}],1500,'linear');await w(210)}};return[
 {p:'Wędrowiec usiadł pod głazem. Z drugiej strony siedziała Amaterasu.',g:oGla,r:async({A,Z,w})=>{Z('.wn,.sz',{opacity:0});await w(1900);oNu(-5,0,.12);oNu(2,.5,.09);A('.sz',[{opacity:0},{opacity:1}],2200);await A('.wn',[{opacity:0},{opacity:1}],2200,'ease-in-out')}},
 {p:'Zapytała, kto tam jest. Odpowiedział, że prawie nikt.',r:async T=>{const{q,A,Z,w}=T;Z('.wn,.sz',oJest);q('.g1 path,.g2 path').forEach(e=>e.setAttribute('opacity',0));Z('.g1,.g2',{opacity:1});await w(500);A('.sz',[{opacity:1},{opacity:.45},{opacity:1}],900);await slo(T,'.g1',[12,14,19]);await w(1500);await slo(T,'.g2',[7,5,0]);await w(900)}},
 {p:'Więc siedzieli dalej, każde po swojej stronie.',r:async({A,Z,w})=>{Z('.wn,.sz',oJest);Z('.g1,.g2',{opacity:0});await w(500);oNu(0,.3,.1);oNu(7,1.2,.07);await A('.gl',[{transform:'none'},{transform:'translate(80px,196px) rotate(-9deg) translate(-80px,-196px)'}],1700,'ease-in-out')}}]};

/* ---- ostatnia scena: miejsce, w którym dorastał, a w górze cztery słońca w jednym. Świeca się wypaliła, szalik został na drzewie, a on odchodzi w światło.
   du on, dr drobinki, które po nim zostają ---- */
const oFin=()=>{const q=oLT[0];return R(oW0,-1100,oWW,1700,gl(0,-420,0,560,'#3f98d4','#8fd4e6','#ffeab8'))+C(520,236,560,'url(#glow)')+G('translate(520,236) scale(.4)',`<g class="fs">${ringSun()}<g class="spinslow">${quad()}</g></g>`)
 +P(`M${oW0},560C-300,470 -60,500 90,470S340,500 470,456S760,470 900,430S1300,450 ${oW9},420V900H${oW0}Z`,q.b)+oCha(0,96,484,1)
 +P(`M${oW0},640C-200,600 40,590 200,596S520,560 680,566S1100,540 ${oW9},530V1560H${oW0}Z`,gl(0,540,0,820,...q.g))+oDrz(0,692,612,1.35)
 +P(`M${oW0},736C-200,700 60,690 240,690S560,664 700,664S1160,640 ${oW9},636V1560H${oW0}Z`,gl(0,640,0,960,ton(q.g[0],-.05),ton(q.g[1],-.06)))+rep(34,i=>{const r=rng(i*11+7);r();const x=-420+r()*1700,y=742+r()*300;return i%3?L(`M${x.toFixed(0)},${y.toFixed(0)}l-4,-13m4,13l1,-16m-1,16l6,-12`,ton(q.g[1],-.1),3):C(x.toFixed(0),y.toFixed(0),4.4,['#fff','#ffd7e6','#ffe28a'][i%9/3|0],`stroke="${INK}" stroke-width="1.6"`)})
 +G('translate(692,612)',zjW(.86,[[[-6,-46],[-34,-58],[-46,-6],[-84,-22]],[[-84,-22],[-122,-36],[-136,14],[-176,-6]]],10,'M-174,-10C-188,-18 -198,-4 -214,-14M-173,-5C-188,-3 -192,9 -210,5M-170,0C-180,7 -182,17 -198,18')+zjS([[-13,-58],[-5,-51],[7,-51],[14,-57]],[[-13,-38],[-5,-30],[7,-30],[14,-37]],.7,1,3,2))
 +EL(296,722,210,44,'url(#glow)','class="du"')+K('du',oOso(292,716,.94,4,0,0))
 +K('dr',rep(26,i=>{const r=rng(i*5+3);r();const t=i/25;return C((300+t*170+(r()-.5)*110).toFixed(0),(640-t*330+(r()-.5)*70).toFixed(0),(2.2+r()*3.4).toFixed(1),'#fffbe0','opacity="0"')}))};
const oKoF='Prządka powiedziała, że będzie żył, dopóki świeca się nie wypali. Teraz jego świecą jest słońce.';
async function opFin(){const e=await sceny([{p:oKoF,g:oFin,r:async({q,A,w})=>{await w(900);oNu(12,0,.1);oNu(16,.4,.08);oNu(19,.8,.08);await w(500);
  A('.du',[{transform:'none'},{transform:'translate(96px,-190px)'}],6400,'ease-in');A('.du',[{opacity:1},{opacity:.94,offset:.4},{opacity:0}],6400,'ease-in-out');await w(1500);
  await Promise.all([...q('.dr circle')].map(async(e,i)=>{await w(i*130);await A(e,[{opacity:0},{opacity:.95,offset:.3},{opacity:.35+i%3*.2}],1900,'ease-out')}))}}],1);await anim(e,[{opacity:1},{opacity:0}],600);e.remove()}
