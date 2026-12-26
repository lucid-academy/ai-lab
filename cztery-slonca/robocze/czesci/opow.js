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
 oRek=(d,c1,c2,x,y,sk)=>L(d,INK,37)+L(d,c1,28)+L(d,c2,4,'opacity=".6"')+EL(x,y,13.5,11.5,sk,`stroke="${INK}" stroke-width="4.4"`),
 /* klasy do ruchu: p0 najmłodsza, p1 średnia, p2 najstarsza (każda ze swoimi rzeczami), ni nić, kl kołyska, fl płomień, cp ciepłe światło i cienie, mx promień księżyca, nc noc, kr mrok dookoła świecy, dm dmuchnięcie, dy dym */
 oIzb=()=>oSci()+oOkn(640,206)+K('mx',oPro())+`<g class="cp" opacity="0">${oCie()+oCip()}</g>`+K('p0',oPrz(192,150,0))+K('p2',oPrz(626,138,2))+K('p1',oPrz(406,194,1))
  +K('p0',L('M92,640V300','#170e2e',13)+L('M92,640V300','#a8602a',7)+P('M92,232C62,250 58,312 84,344C104,350 122,334 128,310C134,276 122,244 92,232Z','#c8352b',`stroke="${INK}" stroke-width="5" stroke-linejoin="round"`)+L('M74,268q18,12 44,2M66,292q24,14 60,2M70,316q22,12 50,0','#ff7a5e',3.4))
  +K('ni',['#6e1616','#ee4634'].map((c,i)=>L('M124,300C170,330 220,372 296,384C340,420 470,420 516,384C528,470 580,546 672,550',c,i?4.6:8,'pathLength="100" stroke-dasharray="101"')).join(''))
  +K('p1',oRek('M372,344C340,352 318,366 300,380','#b8322e','#f0a070',294,386,'#e9bd94')+oRek('M440,344C472,352 494,366 512,380','#b8322e','#f0a070',518,386,'#e9bd94'))
  +K('p2',G('translate(34,52)',C(660,508,30,'#d93527',`stroke="${INK}" stroke-width="5"`)+L('M634,496q26,-18 52,2M632,510q28,-18 56,4M638,524q22,-16 44,2','#8f1f1a',3.4)+L('M646,484q-10,24 4,48M664,480q-10,26 8,54','#ff8468',2.8))+oRek('M690,470C726,506 738,556 722,582','#5a3c96','#cdbcf0',710,590,'#d9c3a8'))
  +K('p0',oSwi(404,540,1.25)+`<g class="fl" opacity="0">${oSwi(404,540,1.25,1)+oPlo(404,540,1.25)}</g>`+oRek('M236,430C270,470 320,520 376,540','#2c5fb8','#b8cdf2',384,544,'#f2d2ae'))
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
/* ---- trzysta lat: pięć pór w jednym pejzażu. Dom się starzeje, a jego jest coraz mniej ---- */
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
 /* chłopiec: jeszcze zupełnie zwyczajny, w za długim szaliku */
 oMal=()=>{const o=(q=4.4)=>`stroke="${INK}" stroke-width="${q}" stroke-linejoin="round"`;return P('M-18,-40L-22,-6H-4L-2,-34ZM4,-34L10,-6H28L20,-40Z','#3f4f9c',o())+P('M-26,-12H-3V0H-30Q-31,-9 -26,-12ZM8,-12H28Q36,-8 38,0H8Z','#6a3a20',o())
  +P('M-15,-92C-28,-86 -36,-66 -38,-52L-26,-46C-24,-56 -20,-66 -14,-72Z','#3f9c6a',o())+EL(-33,-46,6.4,6,'#f4cdb0',o(3))
  +P('M-22,-34C-26,-60 -22,-86 -8,-94H10C24,-86 28,-60 26,-34C10,-28 -8,-28 -22,-34Z',gv('#4fae78','#2f8060'),o())+P('M-23,-41C-8,-35 12,-35 27,-41L26,-33C10,-27 -8,-27 -22,-33Z','#f2b632',o(3))+R(-20,-62,44,7,'#6a3a20')
  +P('M12,-92C26,-88 38,-74 44,-62L34,-54C28,-64 20,-70 12,-74Z','#4fae78',o())+EL(41,-55,6.4,6,'#f4cdb0',o(3))
  +P('M-4,-146C-26,-148 -34,-128 -30,-112C-27,-98 -14,-92 4,-92C20,-92 30,-100 32,-114L37,-120L32,-124C32,-140 16,-147 -4,-146Z','#f4cdb0',o())+C(16,-119,2.7,INK)+C(28,-119,2.3,INK)+L('M11,-127q5,-3 9,-1M26,-128q3,-1 5,1','#8a4a2a',2.4)+L('M20,-104h6','#a8483c',3)+EL(9,-109,5,3.4,'#ee9a86','opacity=".7"')
  +P('M-32,-108C-42,-132 -24,-158 4,-156C24,-156 34,-142 33,-130C22,-136 14,-138 6,-134C-4,-130 -14,-128 -18,-116C-20,-110 -28,-104 -32,-108Z','#e0a24a',o())+L('M-24,-124C-18,-140 -4,-148 10,-146M-10,-134C-4,-142 8,-146 20,-142','#b8762c',2.6)
  +zjS([[-24,-104],[-8,-88],[14,-86],[30,-98]],[[-28,-88],[-10,-70],[18,-68],[33,-84]],.62,1,8,2)+zjS([[-22,-100],[-46,-104],[-58,-74],[-92,-80]],[[-26,-84],[-42,-86],[-56,-56],[-96,-62]],.62,1,9,2)+L('M-94,-72C-108,-78 -112,-60 -126,-66S-140,-52 -152,-58','#ee4634',3.4)},
 oOso=(x,y,s,k,tl,op,b,h=30)=>G(`translate(${x},${y}) scale(${s}) translate(-60,-300)`,(b?P('M10,284H40V304H2Q0,290 10,284ZM60,284H88Q100,292 104,304H60Z','#6a3a20',`stroke="${INK}" stroke-width="7" stroke-linejoin="round"`):'')+(tl?P(ZJD,tl[0],`opacity="${tl[1]}"`):'')+zjF(0,k,1,1,0,h),op<1?`opacity="${op}"`:''),
 /* pięć pór: każda następna nasuwa się z prawej i zostawia z poprzedniej tylko pas */
 oLat=()=>[0,1,2,3,4].map(i=>{const a=i?i*162.4:oW0,b=i*162.4+(i?0:162.4),q=oLT[i],m=i*162.4+81.2,r=rng(i+500),S=(n,f)=>rep(n,j=>f((i?a:0)+r()*(i>3?900:812),j));r();
  return`<g class="opl opl${i}"><clipPath id="lt${i}"><path d="M${a},-700H${oW9+1700}V1560H${a}Z"/></clipPath><g clip-path="url(#lt${i})">`+R(a,-700,oW9-a+1700,1440,gl(0,-60,0,560,...q.n))+(i===4?S(60,x=>C(x.toFixed(0),(-260+r()*680).toFixed(0),(1+r()*1.8).toFixed(1),'#fff','opacity=".85"')):'')
  +(i===4?C(m+30,150,84,'url(#moong)')+C(m+30,150,26,'#fff6d8')+C(m+20,142,23,'#141a5a'):i===3?C(m+20,160,24,'#eef4ff','opacity=".85"'):C(m+(i===2?20:10),i===1?120:i===2?240:190,74,'url(#glow)')+C(m+(i===2?20:10),i===1?120:i===2?240:190,i===1?27:24,'#fff3c0'))
  +P(`M${oW0},560C-300,470 -60,500 90,470S340,500 470,456S760,470 900,430S1300,450 ${oW9},420H${oW9+1700}V900H${oW0}Z`,q.b)+oCha(i,m+(i%2?46:-46),(i%2?482:488)-i*5,.78)
  +P(`M${oW0},640C-200,600 40,590 200,596S520,560 680,566S1100,540 ${oW9},530H${oW9+1700}V1560H${oW0}Z`,gl(0,540,0,820,...q.g))+oDrz(i,m+(i%2?-38:40),574-i*7,.86)
  +P(`M${oW0},736C-200,700 60,690 240,690S560,664 700,664S1160,640 ${oW9},636H${oW9+1700}V1560H${oW0}Z`,gl(0,640,0,960,ton(q.g[0],-.05),ton(q.g[1],-.06)))+(i<3?S(26,x=>L(`M${x.toFixed(0)},${(728+r()*300).toFixed(0)}l-4,-13m4,13l1,-16m-1,16l6,-12`,ton(q.g[1],-.1),3)):S(i===3?60:80,x=>C(x.toFixed(0),(-300+r()*1500).toFixed(0),(2+r()*3).toFixed(1),'#fff','opacity=".8"')))
  +(i?L(`M${a},-700V1560`,'#120e24',9):'')
  /* z każdą porą znika mu też cień */
  +(i<3?EL(m+(i?-30:-26),[720,716,710][i],58,9,ton(q.g[1],-.16),`opacity="${[.55,.45,.2][i]}" transform="rotate(-3 ${m} 716)"`):'')
  +K('os'+i,i===0?G('translate(92,716) scale(1.06)',oMal()):oOso(m-3,[0,712,706,698,692][i],.68,[4,4,3,1,0][i],[0,['#f1dcb4',.95],['#e9d2c4',.55],0,0][i],[1,1,1,.9,.62][i],i===1))+'</g></g>'}).join('');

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
const oPor=(ch,oo)=>{const c=CH[ch].pw;return R(oW0,-1100,oWW,3000,frb('opT'+ch,id=>`<radialGradient id="${id}" gradientUnits="userSpaceOnUse" cx="430" cy="330" r="1050"><stop offset="0" stop-color="${ton(c[0],-.1)}"/><stop offset=".42" stop-color="${ton(c[1],-.08)}"/><stop offset="1" stop-color="${ton(c[2],-.09)}"/></radialGradient>`))
 +G('translate(416,330)',`<g class="spinslow">${G('scale(6.2)',ROS['gnaj'[ch]]('#fff6df',.32))}</g>`,'opacity=".3"')
 +C(655,606,460,'url(#zjg)','opacity=".55"')+['ka','kb'].map((k,i)=>`<g class="${k}"${i?' opacity="0"':''}>${G('translate(70,96) scale(1.84)',zjP(1,ch+i,1,oo,1))}</g>`).join('')
 +R(oW0,690,oWW,1400,frb('opU'+ch,id=>`<linearGradient id="${id}" gradientUnits="userSpaceOnUse" x1="0" y1="700" x2="0" y2="836"><stop offset="0" stop-color="${mix(ton(c[2],-.13),'#0c0920',.5)}" stop-opacity="0"/><stop offset="1" stop-color="${mix(ton(c[2],-.13),'#0c0920',.5)}"/></linearGradient>`))};

/* ---- odtwarzanie ----
   L: sceny po kolei {p: podpis, g: rysunek (bez niego scena dzieje się dalej na poprzednim), r: ruch}. Stuknięcie albo klawisz przechodzi do następnej, Pomiń i Esc kończą wszystkie.
   kon: jedna scena na koniec rozdziału, która czeka na przycisk. Wynik to okno sceny; zdejmuje je ten, kto wywołał */
async function sceny(L,kon){
 const rm=galRm(),e=document.createElement('div');let n=-1,stop=0,t0=0,dalej=()=>{},sv=null;
 e.id='pro';e.tabIndex=-1;if(kon)e.className='kon';
 e.innerHTML=`<div class="sce" aria-hidden="true"></div><div class="opp"><p aria-live="polite"></p>${kon?`<button class="cta">${tr('Dalej')}</button>`:''}</div>${kon?'':`<button class="sec">${tr('Pomiń')}</button>`}`;
 document.body.append(e);anim(e,[{opacity:0},{opacity:1}],600);const p=e.querySelector('p'),ram=e.firstChild;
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
 n=-1;removeEventListener('keydown',kl,true);oMuz(500);return e}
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
 {p:'Nikt jej nie palił przez trzysta lat. On żył, tylko z każdym rokiem było go trochę mniej widać.',g:oLat,r:async({A,Z,w})=>{Z('.opl1,.opl2,.opl3,.opl4',{transform:'translateX(1700px)'});await w(1600);
   for(const i of[1,2,3,4]){oNu([7,5,3,-2][i-1],0);noise(.7,300,900,.05);A('.opl'+i,[{transform:'translateX(1700px)'},{transform:'none'}],1100,'cubic-bezier(.1,.75,.25,1)');await w(1150)}
   await w(400);await A('.os4',[{opacity:1},{opacity:.42}],1500)}},
 {p:'Potem słońce pękło na cztery części i wszędzie zrobiła się noc.',g:oPek,r:async({q,A,w,e})=>{const ps=q('.ps'),gs=q('.pg'),ds=q('.opd'),O=oSlo,Q=oSloQ,B=oSloR,D=oSloT;sfx('lit');
   ps.forEach((p,i)=>A(p.firstChild,[{transform:'rotate(0deg)'},{transform:`rotate(${i%2?-130:130}deg)`}],2400,'cubic-bezier(.3,0,.3,1)'));await w(2300);
   clearTimeout(mt);if(ac)musOff();sfx('rumble');await Promise.all(ps.map((p,j)=>A(p,[0,1,2,3,4,5].map(n=>({transform:D(406+(n%2?5:-5)*(n%5?1:0),406+(n%3-1)*3*(n%5?1:0),B[j])})),520,'linear')));
   sfx('wind');A('.pw',[{opacity:1},{opacity:0}],900);A(gs,[{opacity:0},{opacity:1}],1200);await Promise.all(ps.map((p,i)=>A(p,[{transform:D(406,406,B[i])},{transform:D(Q[O[i]][0]+200,Q[O[i]][1]+200,sunR(O[i],0))}],1500)));await w(700);
   for(const i of[3,2,1,0]){oNu([0,3,7,12][i],0);const[x,y]=Q[O[i]],r=sunR(O[i],0);A(ds[i],[{opacity:0},{opacity:1}],800);await A(ps[i],[{transform:D(x+200,y+200,r),opacity:1},{transform:D(x+200,y+200,r,1.12),opacity:1,offset:.25},{transform:D(x+200,y+200,r,.2),opacity:0}],800);await w(90)}
   sfx('in');A(ps,[{opacity:0},{opacity:0}],1);await A(gs[0].ownerSVGElement,[{transform:'none'},{transform:'scale(2.03)'}],1200)}},
 {p:'Została jedna świeca. Jeśli ją zapali, zacznie jej ubywać.',g:()=>K('ob',oTem()),r:async({A,w})=>{A('.ob',[{transform:'none'},{transform:'scale(1.32)'}],9000,'cubic-bezier(.3,0,.5,1)');await w(900);oNu(12,0,.1);oNu(7,1.1,.1)}}];
/* oglądany raz, przed pierwszym rozdziałem. Pomijany w szybkich testach, chyba że w adresie jest wstep */
const prolog=async()=>FAST>1&&!/wstep/.test(location.search)?null:sceny(PROL());

/* ---- rozdziały: OPT to zdania na karcie tytułowej, OPK na końcu, gdy wędrowiec zapala świecę, za każdym razem krótszą ---- */
const OPT=['W świątyni zgasł ogień. Wędrowiec stoi na schodach ze świecą, której nie ma od czego zapalić.',
 'Na morzu wiatr zdmuchnął mu świecę. Pod jesionem siedzą trzy prządki, ale nie mają z czego prząść.',
 'Bliźniacy Majów całą noc udawali, że palą cygara: na końcach siedziały świetliki i nic nie ubyło. Ze świecą tak się nie da.',
 'Amaterasu schowała się w grocie i zabrała światło ze sobą. Dobrze ją rozumiał.',
 'Cztery słońca mieszczą się jedno w drugim. W samym środku jest lustro i brakuje w nim już tylko ognia.'],
 OPK=['Pierwszy raz od trzystu lat świeca się pali. I od razu jej ubywa.',
 'Norny znowu przędą. Zapalił świecę drugi raz i na mrozie widać już jego oddech.',
 'Tutaj jeden z bogów skoczył w ogień, żeby było słońce. Po czymś takim zapalić świecę trzeci raz to drobiazg.',
 'W lustrze zobaczył siebie, pierwszy raz od trzystu lat. Ze świecy został już tylko ogarek.'];
async function opKon(ch){if(!OPK[ch])return;const e=await sceny([{p:OPK[ch],g:()=>oPor(ch,ch===3),r:async({q,A,w})=>{await w(1100);oNu(12,0,.1);oNu(19,.5,.07);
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
 +K('p1',N(578,194,1)+oRek('M536,436C524,486 540,520 562,528','#b8322e','#f0a070',568,530,'#e9bd94')+oRek('M620,436C632,486 616,520 594,528','#b8322e','#f0a070',588,530,'#e9bd94'))
 +K('p2',N(704,138,2)+C(764,566,29,'#d93527',`stroke="${INK}" stroke-width="5"`)+L('M740,555q24,-17 48,2M737,569q27,-18 54,3M744,582q20,-15 41,2','#8f1f1a',3.4)+L('M750,542q-9,23 4,46M768,538q-9,25 8,52','#ff8468',2.8)+oRek('M762,478C796,512 806,560 792,584','#5a3c96','#cdbcf0',781,592,'#d9c3a8'))
 +L('M516,640V318','#170e2e',13)+L('M516,640V318','#a8602a',7)+P('M516,240C487,257 484,316 508,347C528,353 545,338 551,315C557,282 545,251 516,240Z','#c8352b',`stroke="${INK}" stroke-width="5" stroke-linejoin="round"`)+L('M499,275q17,11 41,2M491,298q23,13 56,2M495,321q21,11 47,0','#ff7a5e',3.4)
 +N(446,150,0)+oRek('M480,462C500,500 514,508 516,486','#2c5fb8','#b8cdf2',516,476,'#f2d2ae')
 +K('r0',oRek('M410,462C398,508 396,540 404,560','#2c5fb8','#b8cdf2',406,570,'#f2d2ae'))+`<g class="r1" opacity="0">${oRek('M412,464C400,504 376,506 346,484','#2c5fb8','#b8cdf2',337,477,'#f2d2ae')}</g>`
 +K('he',`<g class="ni" opacity="0">${['#6e1616','#ee4634'].map((c,i)=>L('M250,452C270,476 304,486 336,476',c,i?4.6:8,'pathLength="100" stroke-dasharray="101"')).join('')}</g>`+oOso(186,646,1.05,1,['#8f9ae6',.5],1,0,26))};
/* zdania i ruch: PLN */
const PLN=()=>[
 {p:'Najmłodsza prządka od razu poznała szalik.',g:oSpo,r:async({A,Z,w})=>{oNu(3,.2,.1);oNu(7,.7,.1);await A('.he',[{opacity:0,transform:'translate(-190px,-10px)'},{opacity:1,transform:'none'}],2300,'cubic-bezier(.2,.6,.3,1)');await w(250);
   A('.r0',[{opacity:1},{opacity:0}],350);await A('.r1',[{opacity:0},{opacity:1}],350);Z('.ni',{opacity:1});oNu(12,0,.1);await A('.ni path',[{strokeDashoffset:100},{strokeDashoffset:0}],900,'ease-in-out')}},
 {p:'Zapytała, czemu nie zapalił świecy. Przecież po to mu ją dała.',r:async({Z,w})=>{Z('.he,.r1,.ni',oJest);Z('.r0',{opacity:0});Z('.ni path',{strokeDashoffset:0});await w(700);oNu(7,0,.1);oNu(3,.6,.1)}},
 {p:'Najstarsza udawała, że nie słyszy.',r:async({A,Z,w})=>{Z('.he,.r1,.ni',oJest);Z('.r0',{opacity:0});Z('.ni path',{strokeDashoffset:0});await w(500);oNu(-5,.2,.12);await A('.p2',[{transform:'none'},{transform:'translate(16px,0) rotate(5deg)'}],1500,'ease-in-out')}}];
async function opNor(){const e=await sceny(PLN());await anim(e,[{opacity:1},{opacity:0}],500);e.remove()}

/* ---- ostatnia scena: to samo miejsce, w którym dorastał, a w górze cztery słońca w jednym. Nie ma już świecy, za to ma cień ---- */
const oFin=()=>{const q=oLT[0];return R(oW0,-1100,oWW,1700,gl(0,-420,0,560,'#3f98d4','#8fd4e6','#ffeab8'))+C(520,236,560,'url(#glow)')+G('translate(520,236) scale(.4)',`<g class="fs">${ringSun()}<g class="spinslow">${quad()}</g></g>`)
 +P(`M${oW0},560C-300,470 -60,500 90,470S340,500 470,456S760,470 900,430S1300,450 ${oW9},420V900H${oW0}Z`,q.b)+oCha(0,96,484,1)
 +P(`M${oW0},640C-200,600 40,590 200,596S520,560 680,566S1100,540 ${oW9},530V1560H${oW0}Z`,gl(0,540,0,820,...q.g))+oDrz(0,692,612,1.35)
 +P(`M${oW0},736C-200,700 60,690 240,690S560,664 700,664S1160,640 ${oW9},636V1560H${oW0}Z`,gl(0,640,0,960,ton(q.g[0],-.05),ton(q.g[1],-.06)))+rep(34,i=>{const r=rng(i*11+7);r();const x=-420+r()*1700,y=742+r()*300;return i%3?L(`M${x.toFixed(0)},${y.toFixed(0)}l-4,-13m4,13l1,-16m-1,16l6,-12`,ton(q.g[1],-.1),3):C(x.toFixed(0),y.toFixed(0),4.4,['#fff','#ffd7e6','#ffe28a'][i%9/3|0],`stroke="${INK}" stroke-width="1.6"`)})
 +`<g class="cie" opacity="0">${G('translate(290,722) skewX(-46) scale(.94,-.56) translate(-60,-300)',P(ZJD,'#123f3a','opacity=".5"'))}</g>`+oOso(296,726,.94,4,['#f6dfb2',.98],1,1,0)};
const oKoF='Prządka powiedziała, że będzie żył, dopóki świeca się nie wypali. Teraz jego świecą jest słońce.';
async function opFin(){const e=await sceny([{p:oKoF,g:oFin,r:async({A,w})=>{await w(900);oNu(12,0,.1);oNu(16,.4,.08);oNu(19,.8,.08);await A('.cie',[{opacity:0},{opacity:1}],2200,'ease-out')}}],1);await anim(e,[{opacity:1},{opacity:0}],600);e.remove()}
