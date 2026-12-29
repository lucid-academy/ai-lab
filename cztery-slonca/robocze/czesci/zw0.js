/* ================= ZWÓJ, GRECJA: siedem scen z mitów na jednym pasie wazy ================= */
/* scena ma 300x200, ziemia leży na y=182. Czarne figury mają około 135 jednostek wysokości, a linie wydrapane w czerni barwę gliny */
const zwB=gB,zwT=gT,zwK='#fbe6b4',zwR='#a8321f',zwZ='#f7b72c',zwO=(q=1.3,c=zwT)=>`stroke="${c}" stroke-width="${q}" stroke-linejoin="round" stroke-linecap="round"`;
/* wydrapana linia */
const zwI=(d,q=1.1,c=zwK)=>L(d,c,q);
/* kończyna: gładki kształt wzdłuż punktów p; w to pół szerokości w każdym z nich */
const zwL=(p,w)=>{const n=p.length,N=p.map((_,i)=>{const a=p[Math.max(0,i-1)],b=p[Math.min(n-1,i+1)],l=Math.hypot(b[0]-a[0],b[1]-a[1])||1;return[(a[1]-b[1])/l,(b[0]-a[0])/l]}),q=s=>p.map((c,i)=>[c[0]+s*N[i][0]*w[i],c[1]+s*N[i][1]*w[i]]);return gla19(q(1))+gla19(q(-1).reverse(),'L')+'Z'};
const zwM=(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t];
/* noga od biodra H przez kolano K do kostki A; d: w którą stronę patrzy stopa (1 w prawo), r: o ile stopa jest zadarta, t: grubość */
const zwN=(H,K,A,d=1,r=0,t=1,c=zwB,e=zwT)=>{const s=Math.sign((K[0]-H[0])*(A[1]-K[1])-(K[1]-H[1])*(A[0]-K[0]))||d,l=zwM(K,A,.3),u=[-(A[1]-K[1]),A[0]-K[0]],m=Math.hypot(...u)||1;
 return P(zwL([H,zwM(H,K,.4),K,[l[0]+u[0]/m*1.6*d,l[1]+u[1]/m*1.6*d],zwM(K,A,.72),A],[10.4*t,10.6*t,6.4*t,7.6*t,4.6*t,3.3*t]),c,zwO(1.3,e))
 +G(`translate(${A}) rotate(${r}) scale(${d*t},${t})`,P('M-3.6,-3C-6.4,1 -6,5.6 -4,6.6H14.4C16.6,6.2 16.2,3.4 12.8,2.6C8,1.6 5,-1 3.6,-3.6Z',c,zwO(1.3/t,e)))
 +zwI(`M${zwM(H,K,.92).map(f2)}q${f2(2.4*d)},2.6 0,5.4`,1.1,c===zwB?zwK:zwB)+zwI(`M${f2(l[0]+u[0]/m*3*d)},${f2(l[1]+u[1]/m*3*d)}L${zwM(K,A,.7).map(f2)}`,1,c===zwB?zwK:zwB)};
/* ręka od barku S przez łokieć E do nadgarstka W; f: 0 pięść, 1 otwarta dłoń */
const zwE=(S,E,W,f=0,t=1,c=zwB,e=zwT)=>{const a=Math.atan2(W[1]-E[1],W[0]-E[0])*180/Math.PI;return P(zwL([S,zwM(S,E,.45),E,zwM(E,W,.35),W],[6.6*t,5.8*t,4.3*t,4.8*t,2.8*t]),c,zwO(1.3,e))
 +G(`translate(${W}) rotate(${f2(a)}) scale(${t})`,f?P('M-1.6,-2.8C3,-4.6 6,-4.6 9,-4L15.4,-4.4C16.6,-3.4 16,-2.6 10.6,-1.8L16.6,-1C17.2,.4 16,.8 10.4,.6L15.2,2.2C15.4,3.6 14,3.6 8.6,2.8L5.6,5.8C4,6 3.6,4.8 4.4,3.4C1.6,3.6 0,3.2 -1.6,2.6Z',c,zwO(1.2/t,e)):P('M-1.8,-2.8C2,-5 7.4,-5 8.6,-1.8C9.4,1.4 7.4,4.8 3,4.8C1,4.6 -.6,3.6 -1.8,2.6Z',c,zwO(1.2/t,e)))};
/* tułów od szyi N do bioder H, na wprost jak na wazach */
const zwU=(N,H,t=1,c=zwB,e=zwT)=>{const l=Math.hypot(H[0]-N[0],H[1]-N[1]),u=[(H[0]-N[0])/l,(H[1]-N[1])/l],v=[u[1],-u[0]],q=(a,b)=>[N[0]+u[0]*l*a+v[0]*b*t,N[1]+u[1]*l*a+v[1]*b*t],s=[[-.04,5],[.1,13],[.2,17],[.42,14.6],[.7,10],[1,11.6]],z=[...s.map(([a,b])=>q(a,b)),q(1.12,0),...s.map(([a,b])=>q(a,-b)).reverse()];
 return P(gla19(z)+'Z',c,zwO(1.3,e))+zwI(`M${q(.3,11).map(f2)}Q${q(.5,8).map(f2)} ${q(.46,.8).map(f2)}Q${q(.5,-8).map(f2)} ${q(.3,-11).map(f2)}M${q(.46,0).map(f2)}L${q(.86,0).map(f2)}`,1.1)};
/* krótka tunika: od piersi do połowy ud; p: brzegi od lewego ramienia dookoła, w: pas */
const zwH=(d,w,g='',k=zwR)=>P(d,k,zwO(1.6,zwB))+(w?L(w,zwZ,3.4)+L(w,zwB,.9,'stroke-dasharray="1.6 2.6"'):'')+g;
/* głowa mężczyzny: k wielkość, a pochylenie, wl barwa włosów, bd broda */
const zwG=(x,y,k=.6,a=0,o={})=>G(`translate(${x},${y}) rotate(${a}) scale(${(o.z||1)*k},${k})`,(o.bd?P('M10,8L16,12C18,17 17,25 13,33L8,42C3,36 -3,28 -5,18Z',o.bd,zwO(1.6,zwB))+zwI('M10,16L9,31M5,15L5,28M14,16L12,27',1.4):'')+glowa(1,o.wl||'#7a2c18')+(o.bd?P('M12,8.4L17.6,8.6C15,11.4 12,14 6,15C2,13 0,9 1,6Z',o.bd,zwO(1.2,zwB))+L('M13,10.6H9',zwK,1.3):'')
 +(o.dl?P('M-9,13C-14,24 -13,34 -17,42C-22,40 -25,36 -26,30C-22,18 -23,6 -19,-6Z',o.wl||'#7a2c18',zwO(1.4,zwB))+zwI('M-14,10C-18,20 -18,28 -21,35M-10,14C-14,24 -14,32 -17,38',1.3):'')+(o.op===0?'':L('M-19.4,-9Q-6,-20 9.4,-13.4',zwZ,3)));
/* głowa byka z profilu, patrzy w prawo; (0,0) to środek czoła */
const zwByk=()=>P('M-24,34C-27,14 -22,-6 -8,-13C2,-17 10,-12 14,-4L27,10C32,15 31,23 24,24L14,25C8,29 2,34 -3,42Z',zwB,zwO())+P('M-6,-12C-8,-28 2,-40 18,-40C9,-33 5,-24 7,-12Z',zwK,zwO(1.8,zwB))+P('M2,-13C4,-27 13,-35 27,-32C18,-28 13,-21 13,-9Z','#ffb35a',zwO(1.8,zwB))+P('M-11,-9C-22,-17 -31,-14 -33,-8C-26,-3 -17,-2 -10,-3Z',zwB,zwO())+zwI('M-27,-9Q-20,-8 -13,-6',1.2)
 +C(8,2,4.4,zwB,`stroke="${zwK}" stroke-width="1.5"`)+C(8.8,2,1.7,zwK)+C(25,15,1.7,zwK)+zwI('M29,20Q22,19 17,20M-4,-3Q3,-8 11,-6M-18,8q3,5 0,10M-11,14q3,5 0,10M-19,20q3,5 0,9M-8,26q3,4 0,8',1.4)+C(28,23.6,3.6,'none',`stroke="${zwZ}" stroke-width="1.7"`);
/* Minotaur zwrócony w prawo; (0,0) to ziemia pod nim. Klęczy na jednym kolanie i podnosi kamień */
const zwMin=()=>{const s=q=>rep(q.length,i=>zwI(`M${q[i]}l2.2,3.4`,1));return L('M-14,-54C-34,-52 -40,-34 -32,-24C-26,-17 -34,-8 -44,-12',zwT,7)+L('M-14,-54C-34,-52 -40,-34 -32,-24C-26,-17 -34,-8 -44,-12',zwB,4.4)+P('M-44,-12C-52,-20 -58,-14 -62,-8C-56,-6 -54,-2 -56,3C-49,2 -44,-4 -44,-12Z',zwB,zwO())
 +zwE([-6,-98],[-30,-104],[-36,-126],0,1.12)+P('M-52,-130C-54,-142 -42,-150 -30,-146C-20,-143 -18,-132 -26,-127C-34,-123 -46,-123 -52,-130Z',zwK,zwO(1.8,zwB))+L('M-46,-136q6,-5 12,-3M-40,-129l8,-2','#b99a63',1.4)
 +zwN([-8,-54],[-24,-10],[-56,-5],-1,-8,1.14)+zwN([4,-54],[32,-40],[26,-6],1,0,1.14)+zwU([2,-104],[-2,-52],1.14)+s(['-10,-92','2,-94','11,-90','-8,-80','7,-78','-6,-68','4,-66','14,-46','22,-42','-14,-40','-18,-28'])
 +P('M-13,-62C-6,-56 6,-56 12,-62L17,-44C8,-39 -8,-38 -16,-43Z',zwR,zwO(1.6,zwB))+L('M-13.4,-61C-6,-55 6,-55 12,-61',zwZ,3)
 +G('translate(9,-122) scale(.9)',zwByk())};
/* Tezeusz z tyłu za barkiem trzyma miecz i chwyta byka za róg; (0,0) to ziemia pod nim, patrzy w prawo */
const zwTez=()=>zwE([14,-96],[42,-106],[66,-120],1)+zwN([-2,-58],[-22,-32],[-46,-6],1,14)+zwN([4,-58],[32,-42],[32,-6],1)+zwU([12,-104],[0,-58])
 +zwH('M0,-103C-4,-90 -7,-76 -10,-62L-17,-38C-6,-32 14,-32 24,-40L16,-62C18,-78 22,-90 26,-99C20,-106 6,-108 0,-103Z','M-10,-62Q3,-56 16,-62',zwI('M-4,-54L-8,-37M4,-53L4,-34M11,-55L16,-37M2,-98Q12,-92 23,-96',1.1)+rep(5,i=>C(-13+i*8.4,-39.4+[0,2.6,3.6,2.6,-.4][i],1.4,zwZ)))
 +zwG(18,-122,.6,0,{dl:1})+L('M-8,-92Q4,-76 14,-66',zwZ,2.2)
 +zwE([2,-96],[-16,-80],[8,-74])+G('translate(14,-74) rotate(2)',P('M-5,-1.8H2V-6H5V-2.4H46L53,0L46,2.4H5V6H2V1.8H-5Z',zwK,zwO(1.5,zwB))+L('M8,0H46','#b99a63',1));
/* Prometeusz: (0,0) ziemia, patrzy w prawo i niesie łodygę kopru, w której środku tli się ogień */
const zwPro=(k=zwR,l=zwK,wl='#3a1a14',bd=zwR,rk=zwE([15,-96],[34,-86],[50,-100]))=>zwN([-4,-58],[-22,-30],[-34,-6],1,12)+zwN([4,-58],[20,-34],[22,-6],1)+rk+zwU([6,-104],[0,-58])
 +zwH('M-6,-104C-12,-88 -14,-70 -18,-54L-34,-18C-20,-12 6,-14 20,-22L18,-54C20,-66 18,-80 12,-92L-2,-106Z','',zwI('M-10,-90C-14,-66 -20,-44 -28,-22M-3,-86C-6,-60 -10,-42 -14,-18M4,-80C4,-58 4,-40 4,-18M11,-74C13,-56 13,-40 13,-22',1.1,l)+L('M-33,-21C-20,-15 6,-17 19,-25',zwZ,2.6)+rep(7,i=>C(-27+i*7.4,-22.4+Math.sin(i/6*Math.PI)*2.4-i*.5,1.2,zwB)),k)
 +zwG(12,-122,.6,0,{bd,wl});
/* łodyga kopru: węzły, baldach i żar w środku; (0,0) dłoń, idzie w górę */
const zwKop=()=>L('M-2,40C-2,16 0,-8 4,-34',zwB,7.8)+L('M-2,40C-2,16 0,-8 4,-34',zwK,5)+L('M-4.6,24h5M-4,6h5M-2.4,-12h5',zwB,1.5)+C(6,-44,24,'url(#glow)')+G('translate(4,-32) scale(.46)',P('M0,6C-18,4 -17,-14 -6,-24C-7,-14 0,-16 0,-40C14,-26 20,-8 13,1C10,5 5,6 0,6Z',zwZ,zwO(3,zwB))+P('M0,5C-9,3 -8,-8 0,-18C8,-8 9,2 0,5Z','#fff3c0'));
/* człowiek na kolanach z wyciągniętą pochodnią; patrzy w lewo */
const zwLud=()=>G('scale(-1,1)',zwN([-4,-44],[-14,-8],[-40,-5],-1,-6,.86)+zwN([4,-44],[26,-34],[24,-5],1,0,.86)+zwU([6,-86],[0,-44],.86)+zwE([13,-79],[30,-84],[44,-96],0,.86)+P('M-9,-56C-3,-51 6,-51 11,-56L16,-34C6,-29 -8,-29 -14,-34Z',zwK,zwO(1.6,zwB))+L('M-8,-46L-10,-34M0,-44V-32M7,-46L9,-34',zwB,1)+zwE([-2,-78],[14,-66],[36,-74],1,.86)+zwG(12,-100,.52,-8,{wl:'#3a1a14',op:0}));
/* Faeton spada głową w dół; (0,0) to jego pas */
const zwFae=()=>P('M-8,8C-34,2 -44,-22 -72,-24C-62,-14 -64,-4 -56,4C-46,16 -24,26 -6,22Z',zwR,zwO(1.6,zwB))+zwI('M-60,-18C-44,-8 -34,8 -12,14M-56,-4C-44,6 -30,18 -10,19',1.1)+G('rotate(152)',zwE([13,-37],[36,-46],[50,-34],1)+zwN([-4,2],[-26,20],[-20,50],-1,30)+zwN([4,2],[18,28],[42,38],1,-30)+zwU([2,-44],[0,2])
 +P('M-9,-6C-3,-1 6,-1 11,-6L18,16C6,22 -8,22 -15,16Z',zwZ,zwO(1.6,zwB))+L('M-8,4L-10,17M0,6V19M7,4L10,17',zwB,1)+zwE([-10,-37],[-32,-52],[-46,-40],1)+zwG(6,-62,.6,-14,{wl:'#7a2c18',op:0}));
/* piorun: łamany pęk płomieni od (x,y) do (u,v) */
const zwPio=(p)=>L(p,'#ffd968',17,'opacity=".28"')+L(p,zwB,9)+L(p,zwZ,5.4)+L(p,'#fffdf0',2);
/* płomienie na ziemi */
const zwOg=(x,y,s)=>G(`translate(${x},${y}) scale(${s})`,P('M0,6C-18,4 -17,-14 -6,-24C-7,-14 0,-16 0,-40C14,-26 20,-8 13,1C10,5 5,6 0,6Z','#ffb02e',zwO(2.6,zwB))+P('M0,5C-9,3 -8,-8 0,-18C8,-8 9,2 0,5Z','#fff3c0'));
/* słup z meandrem: tak malarze waz zaznaczali labirynt */
const zwSlu=(x,y,w,h)=>{const q=w-5,n=Math.floor((h-6)/q);return R(x,y,w,h,zwB,zwO())+rep(n,i=>meander(x+2.5,y+(h-n*q)/2+i*q,q,q,zwT,2))+R(x-4,y-6,w+8,7,zwB,zwO())+R(x-4,y+h-1,w+8,6,zwB,zwO())};
/* imię albo podpis namalowany obok postaci; ks to linia od podpisu do rzeczy */
const zwS=(s,x,y,o={})=>(o.l?L(o.l,zwB,1.5):'')+`<text x="${x}" y="${y}" text-anchor="${o.a||'middle'}"${o.m?` class="m${o.m===1?'':' '+o.m}"`:''}>${tr(s)}</text>`;
/* tło: glina, u góry meander, u dołu pas zależny od sceny, a między nimi rozety jak na wazach */
const zwTlo=(d,r=[])=>R(0,0,300,200,zwT)+R(0,0,300,200,frb('zwt',id=>`<radialGradient id="${id}" cx=".5" cy=".45" r=".75"><stop offset="0" stop-color="#ffb06a" stop-opacity=".5"/><stop offset=".6" stop-color="#e4682c" stop-opacity="0"/><stop offset="1" stop-color="#8a2a10" stop-opacity=".45"/></radialGradient>`))+R(0,0,300,14,zwB)+meander(0,1.6,300,12,zwT,1.5)+R(0,16.4,300,1.8,zwB)
 +r.map(([x,y,k=1])=>rep(6,i=>G(`translate(${x},${y}) rotate(${i*60}) scale(${k})`,EL(0,-5,1.8,4.2,gD)))).join('')+R(0,182,300,18,zwB)+(d==='f'?rep(13,i=>L(`M${i*25-6},197c6,0 8,-5 9,-9c1,-6 7,-8 11,-6c5,3 5,9 0,10c-3,1 -6,-2 -4,-4`,zwT,2.4)):d==='t'?rep(25,i=>P(`M${i*12},198L${i*12+6},185L${i*12+12},198Z`,zwT)):meander(0,184,300,15,zwT,1.7));
/* ---- sceny ---- */
const ZWG=[
/* dom boga: posąg w środku, a człowiek i ołtarz przed wejściem */
()=>zwTlo('t',[[130,52],[16,58]])+G('translate(218,182) scale(.88) translate(0,-182)',P('M-78,64L0,28L78,64Z',zwB,zwO())+P('M-60,60L0,33L60,60Z',zwK)+C(0,51,8,zwZ,zwO(1.4,zwB))+rep(12,i=>G(`rotate(${i*30} 0 51)`,P('M-1.6,41.6L0,37.6L1.6,41.6Z',zwB)))+P('M-14,58c-8,-10 -22,-4 -30,1M14,58c8,-10 22,-4 30,1','none',zwO(2,zwB))+R(-76,64,152,10,zwB,zwO())+rep(12,i=>R(-71+i*12.4,66,5,6,zwT))
  +R(-66,74,132,98,'#6b1f12')+R(-30,74,60,98,frb('zws',id=>`<radialGradient id="${id}" cx=".5" cy=".45" r=".7"><stop offset="0" stop-color="#ffd27a"/><stop offset=".6" stop-color="#c8501e"/><stop offset="1" stop-color="#5a180e"/></radialGradient>`))
  /* posąg stoi na wprost, sztywno, w szacie do ziemi */
  +R(-17,160,34,12,zwB,zwO())+P('M-12,160L-10,112C-14,106 -12,100 -6,99H6C12,100 14,106 10,112L12,160Z',zwZ,zwO(1.8,zwB))+L('M-5,118V159M0,116V159M5,118V159M-10,113H10',zwB,1.1)+C(0,90,8,zwZ,zwO(1.8,zwB))+P('M-9,90C-10,78 10,78 9,90L7,84H-7Z',zwB)+P('M-7,82H7L9,76L4.6,79L0,74L-4.6,79L-9,76Z',zwZ,zwO(1.3,zwB))+L('M-4,89.4h2M2,89.4h2M-1.6,94h3.2',zwB,1.3)+L('M-10,104L-16,120L-10,132M10,104L19,116L22,110',zwB,6.4)+L('M-10,104L-16,120L-10,132M10,104L19,116L22,110',zwZ,3.8)+L('M22,84V160',zwB,2.6)
  +[-60,-36,28,52].map(x=>R(x-3,74,14,6,zwB)+R(x,80,8,86,zwK,zwO(1.8,zwB))+L(`M${x+2.8},82V164M${x+5.4},82V164`,'#c9a35c',1)+R(x-3,166,14,6,zwB)).join('')+R(-74,172,148,5,zwK,zwO(1.6,zwB))+R(-82,177,164,6,zwK,zwO(1.6,zwB)))
 /* ołtarz z ogniem, a do ognia płynie wino z czarki */
 +R(79,148,34,34,zwK,zwO(1.8,zwB))+R(74,141,44,8,zwB,zwO())+R(76,176,40,6,zwB)+meander(82,155,28,14,zwB,1.8)+zwOg(96,140,.86)
 +G('translate(38,182)',zwPro(zwK,zwB,zwB,'#c9b48a',zwE([15,-96],[38,-100],[46,-122],1))+zwE([-4,-96],[14,-78],[42,-90]))+L('M91,96C94,102 96,108 96,118',zwR,2.6)+G('translate(87,91) rotate(22)',P('M-9,-3H9C8,3 4,5 0,5S-8,3 -9,-3Z',zwZ,zwO(1.5,zwB)))
 +zwS('ołtarz',114,136,{m:1,a:'start'})+zwS('posąg boga',218,38,{m:1}),
/* Ariadna podaje kłębek, a wejście do labiryntu czeka po prawej */
()=>zwTlo('t',[[24,44],[136,56],[20,150,.9]])+R(246,52,54,130,zwB)+P('M256,182V84C256,70 266,62 280,62H300V182Z','#2a0c10')+zwSlu(238,58,16,118)+C(274,112,2.6,zwZ)+C(286,112,2.6,zwZ)+L('M268,105q4,-5 8,0M284,105q4,-5 8,0','#6a2c1c',2)
 +L('M134,109C150,124 156,176 178,177S214,170 240,178S284,170 300,174',zwR,2.6)+G('translate(-20,-16.8) scale(.6)',ariad())+C(119,101,12.6,zwR,zwO(1.8,zwB))+L('M108,96q11,-7 21,-1M107,102q12,-7 24,0M109,108q11,-7 20,0',"#6e1a14",1.4)+L('M112,92q-3,9 4,20M118,90q-3,11 4,22M125,92q-4,9 2,18','#e8705a',1.1)
 +G('translate(196,182) scale(-1,1)',zwE([-7,-96],[-26,-82],[-46,-88],1)+zwN([-4,-58],[-10,-32],[-14,-6],1)+zwN([5,-58],[12,-32],[8,-6],1)+zwU([2,-104],[0,-58])+zwH('M-10,-103C-12,-88 -12,-76 -13,-62L-18,-38C-8,-32 10,-32 19,-38L13,-62C14,-78 14,-90 14,-101C8,-107 -4,-107 -10,-103Z','M-13,-62Q0,-56 13,-62',zwI('M-7,-54L-10,-37M0,-53V-34M7,-54L10,-37M-8,-98Q2,-91 12,-97',1.1))+L('M12,-94Q0,-78 -11,-68',zwZ,2.2)+G('translate(-12,-64) rotate(112)',P('M-6,-1.8H0V-5H3V-2.4H38L44,0L38,2.4H3V5H0V1.8H-6Z',zwK,zwO(1.5,zwB)))+zwG(8,-122,.6,4,{dl:1})+zwE([9,-96],[28,-84],[48,-78],1))
 +zwS('Ariadna',64,36)+zwS('Tezeusz',188,36)+zwS('labirynt',266,48,{m:1}),
/* Tezeusz i Minotaur w labiryncie */
()=>zwTlo('m',[[52,66,.9]])+zwSlu(272,52,18,126)+zwSlu(8,52,18,126)+L('M0,172C20,166 30,181 46,172S62,136 96,120',zwR,2.6)+G('translate(105,182)',zwTez())+G('translate(212,182) scale(-.88,.88)',zwMin())+zwS('Tezeusz',96,38)+zwS('Minotaur',226,38),
/* Helios: dniem jedzie po niebie, nocą płynie w złotej czaszy */
()=>zwTlo('f',[[16,36],[190,44]])+G('translate(-24,-8.500) scale(.575)',chariot(1,0))
 +R(216,18.2,84,164,'#26122a')+L('M216,18.2V182',zwB,3)+rep(16,i=>{const r=rng(i*31+7);r();return C(f2(224+r()*72),f2(44+r()*78),f2(.7+r()*1.1),zwK)})+C(280,58,9,zwK)+C(276.6,55.6,8.6,'#26122a')
 +L('M222,158q9,-8 18,0t18,0t18,0t24,-1M216,170q9,-8 18,0t18,0t18,0t30,0','#5f7fae',2.2)
 +P('M226,132H290C288,152 276,162 258,162S228,152 226,132Z',zwZ,zwO(2,zwB))+L('M228,137H288',zwB,1.5)+rep(6,i=>P(`M${236+i*9},159l-4,-17h8Z`,'#c97a12'))
 +G('translate(248,122) rotate(-12)',C(0,-5,11.5,zwZ,zwO(1.4,zwB))+rep(12,i=>G(`translate(0,-5) rotate(${i*30})`,P('M-1.8,-12.6L0,-18L1.8,-12.6Z',zwZ,zwO(.8,zwB))))+G('scale(.42)',glowa(1,'#7a2c18')))+P('M239,136C242,126 252,125 262,127L284,133L284,137H238Z',zwK,zwO(1.6,zwB))
 +zwS('Helios',118,36)+zwS('złota czasza',254,33,{m:'j'}),
/* Faeton nie utrzymał koni */
()=>zwTlo('f',[[20,110,.9]])+P('M0,164C60,154 90,174 150,168S250,154 300,166V182H0Z',zwB)+[[20,163,.6],[52,164,.8],[132,170,.62],[168,166,.86],[236,160,.7],[274,164,.84]].map(q=>zwOg(...q)).join('')
 +L('M188,110Q206,94 238,84M190,114Q212,106 240,90',zwB,1.6)+G('translate(238,104) rotate(-20) scale(.56)',[3,2,1,0].map(i=>G(`translate(${i*9},${-i*7}) rotate(${-i*4})`,horse(zwB,zwT))).join(''))
 +G('translate(176,118) rotate(38) scale(.56)',P('M-46,-34Q-50,13 -24,19H44L56,-35Q60,-45 48,-43L34,-9Q-6,1 -24,-9L-32,-37Z',zwB,zwO(2))+L('M-20,1Q8,9 34,1',zwZ,3))+G('translate(208,148) rotate(18) scale(.115) translate(-200,-200)',wheel())
 +zwPio('M4,18L38,46L28,58L72,82')+G('translate(98,96) scale(.8)',zwFae())+zwS('Faeton',128,62,{a:'start'})+zwS('piorun Zeusa',44,37,{m:1,a:'start'}),
/* Prometeusz niesie ludziom ogień ukryty w łodydze */
()=>zwTlo('m',[[24,60],[284,44,.9],[150,150,.9]])+G('translate(92,182)',zwPro())+G('translate(142,82)',zwKop())+G('translate(92,182)',zwE([-4,-96],[14,-78],[44,-88]))+G('translate(232,182)',zwLud())
 +G('translate(178,84) rotate(-28)',L('M0,0V22',zwB,6)+L('M0,0V22',zwK,3)+zwOg(0,-2,.42))+zwS('Prometeusz',74,36)+zwS('łodyga kopru',170,36,{m:1,a:'start',l:'M178,40L153,66'})+zwS('ludzie',250,68,{m:1}),
/* palenisko w świątyni: ogień pyta */
()=>zwTlo('m',[[40,60],[260,60],[40,140],[260,140]])+C(150,96,120,'url(#glow)')+G('translate(150,182)',P('M-34,0L-26,-22H26L34,0Z',zwB,zwO())+meander(-24,-18,48,14,zwT,1.6)+P('M-52,-22H52C48,-34 34,-38 26,-38H-26C-34,-38 -48,-34 -52,-22Z',zwB,zwO())+L('M-40,-28H40',zwZ,2.4))+zwOg(126,140,1.5)+zwOg(176,140,1.5)+zwOg(150,142,2.5),
/* rzeka Meander zmienia się w ornament, a ornament trafia na wazę */
()=>zwTlo('m',[[150,40],[20,40]])+P('M2,96C12,72 22,54 34,44C44,54 50,66 60,78C68,64 76,56 84,52C96,64 106,82 118,96Z',zwB,zwO())+P('M25,57L34,44L43,55L37,61L31,56Z M77,60L84,52L93,62L86,66Z',zwK)
 +[[zwB,13],[zwK,8.6]].map(([c,w])=>L('M50,94C50,107 28,109 28,126C28,146 56,145 57,127C58,113 62,106 74,106C90,106 86,124 89,136C92,148 102,152 114,152H136',c,w)+`<path d="M130,152H302M144,152V104H180V136H162V119M192,152V104H228V136H210V119M240,152V104H276V136H258V119" fill="none" stroke="${c}" stroke-width="${w}"${c===zwB?' stroke-linecap="square"':''}/>`).join('')
 +G('translate(200,14) scale(.235)',P('M168,92 C110,82 92,132 118,158 M232,92 C290,82 308,132 282,158','none',`stroke="${zwB}" stroke-width="13"`)+P(vaseShape,zwB)+`<clipPath id="zwv"><path d="${vaseShape}"/></clipPath><g clip-path="url(#zwv)">${R(80,176,240,74,zwT)}${meander(84,180,240,62,zwB,8)}${R(80,280,240,7,zwT)}</g>`)
 +zwS('rzeka Meander',62,172,{m:1})+zwS('meander',160,94,{m:1,a:'start'})];
/* okrągłe obrazki jak na dnie greckiej czarki: do pytań na końcu rozdziału (200x200) */
const zwTon=(id,s)=>C(100,100,98,zwB)+rep(40,i=>G(`rotate(${i*9} 100 100)`,P('M96.6,3.4L100,13L103.4,3.4Z',zwT)))+C(100,100,84,zwT,`stroke="${zwT}" stroke-width="1.6"`)+`<clipPath id="zw${id}"><circle cx="100" cy="100" r="81"/></clipPath><g clip-path="url(#zw${id})">${R(0,0,200,200,zwT)}${C(100,96,90,frb('zwo',i=>`<radialGradient id="${i}"><stop offset="0" stop-color="#ffb06a" stop-opacity=".6"/><stop offset="1" stop-color="#e4682c" stop-opacity="0"/></radialGradient>`))}${s}</g>`+C(100,100,81,'none',`stroke="${zwB}" stroke-width="2"`);
const ZWT={
 minotaur:()=>zwTon('a',G('translate(96,226) scale(1.14)',zwMin())),
 helios:()=>zwTon('b',G('translate(76,194) scale(1.34)',helios())),
 faeton:()=>zwTon('c',P('M0,164C50,156 90,170 200,160V200H0Z',zwB)+[[40,162,.7],[96,166,.6],[150,162,.8]].map(q=>zwOg(...q)).join('')+zwPio('M26,24L62,48L54,58L92,78')+G('translate(112,92)',zwFae())),
 prometeusz:()=>zwTon('d',G('translate(66,216) scale(1.12)',zwPro()+G('translate(50,-100)',zwKop())+zwE([-4,-96],[14,-78],[44,-88])))};
CH[0].zw={pas:i=>zwTlo('mttmffmm'[i]),n:[0,1,2,3,4,5,null,NOTES.findIndex(n=>n.ch===0&&n.st===6)],od:{1:2,3:4,4:5,5:5},o:i=>ZWG[i](),
 i:()=>{if(S.m)return 7;const k=lv().steps.findIndex(s=>!s.done(S.f));return k<0?5:k},
 t:[
 ['Dom boga','Grecka świątynia była domem boga, nie salą dla wiernych. W środku stał jego posąg, a ofiary składano na dworze, przed wejściem.','Odsuń fasadę i zajrzyj do środka. Zapamiętuj, co widzisz, bo na końcu ogień o to zapyta.'],
 ['Nić Ariadny','Król Krety trzymał w labiryncie Minotaura. Tezeusz szedł go zabić, więc córka króla, Ariadna, dała mu kłębek nici, żeby trafił z powrotem.','Ariadna jest na amforze, po drugiej stronie. Labirynt to mozaika w środku świątyni.'],
 ['Minotaur','Pół człowiek, pół byk, na imię miał Asterios. Labirynt zbudował dla niego Dedal, ojciec Ikara. Tezeusz zabił potwora i po nici wyszedł na zewnątrz.','W tej grze Minotaur tylko śpi, a labirynt zwinął się w koło. Da się je zdjąć.'],
 ['Rydwan Heliosa','Helios co dzień przejeżdża niebo rydwanem w cztery konie, ze wschodu na zachód. Nocą wraca po oceanie w złotej czaszy.','Rydwan na amforze stoi, bo nie ma koła. Obejrzyj z bliska jego oś.'],
 ['Faeton','Syn Heliosa uprosił ojca o jeden dzień za lejcami. Nie utrzymał koni i palił ziemię, aż Zeus strącił go piorunem. Łzy jego sióstr zamieniły się w bursztyn.','Dziś jedzie sam Helios. Konie biegną w prawo, a niebo widać przez otwór w dachu świątyni.'],
 ['Ogień dla ludzi','Zeus odebrał ludziom ogień. Wykradł go dla nich Prometeusz i przyniósł ukryty w łodydze kopru. Za karę orzeł co dzień wyjadał mu wątrobę.','Ogień płonie w środku, a wędrowiec czeka na schodach. Złóż świątynię z powrotem.'],
 ['Ogień pyta','Ogień wraca do tego, kto zna jego opowieści. Wskaż na planszy, o kim mowa. Jeśli nie pamiętasz, cofnij się do wcześniejszych obrazków.',''],
 ['Meander','Ten łamany wzór ma nazwę po rzece Meander w Azji Mniejszej, znanej z zakoli. Greccy garncarze malowali go, zanim zaczęli malować mity.','']],
 pyt:{i:6,n:3,s:[2,3,4,5],k:'Ogień daje się zabrać.',o:[
  ['Minotaur',ZWT.minotaur,'To Minotaur, pół człowiek, pół byk.'],
  ['Helios',ZWT.helios,'To Helios. Co dzień przejeżdża niebo rydwanem.'],
  ['Faeton',ZWT.faeton,'To Faeton. Nie utrzymał koni ojca.'],
  ['Prometeusz',ZWT.prometeusz,'To Prometeusz. Zabrał ogień Zeusowi.']],
  q:[['Kto miał na imię Asterios?',0],['Kto wraca nocą w złotej czaszy?',1],['Po kim siostry płakały bursztynem?',2],['Kto ukrył ogień w łodydze kopru?',3]]}};
