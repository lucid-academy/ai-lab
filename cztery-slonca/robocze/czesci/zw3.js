/* ================= ZWÓJ, MEZOAMERYKA: sceny z mitów na kartach składanej księgi ================= */
/* karty z jeleniej skóry pokryte białą zaprawą, jak w kodeksach Borgia i Nuttall: czarny kontur, płaskie kolory, postacie z profilu, duże głowy z wydatnym nosem i cofniętą brodą.
   Scena ma 300x200, ziemia leży na y=181, ludzie mają około 110 jednostek wysokości */
const KX={l:'#f5ecd4',k:'#1d1512',r:'#c8341f',z:'#efb431',t:'#2c9c90',n:'#3d7cb2',g:'#5b9b48',b:'#a2642f',s:'#aaa394',w:'#fffaec',c:'#cf935c',p:'#7a4a8c'};
const kxO=(q=2)=>`stroke="${KX.k}" stroke-width="${q}" stroke-linejoin="round"`,kxP=(d,c,q=2)=>P(d,c,kxO(q)),kxC=(x,y,r,c,q=1.600)=>C(x,y,r,c,kxO(q));
/* gwiezdne oko: tak kodeksy malują gwiazdy */
const kxOk=(x,y,r=5)=>G(`translate(${x},${y}) scale(${f2(r/5)})`,C(0,0,5,KX.w,kxO(1.500))+P('M-4.300,-2.400A5,5 0 0 1 4.300,-2.400C2,-.600 -2,-.600 -4.300,-2.400Z',KX.r)+C(0,.800,1.900,KX.k));
/* karta: u góry pas nieba, u dołu ziemia (z), woda (w) albo podziemie (x); b: barwa karty */
const kxTlo=(d='z',b=KX.l)=>{const x=d==='x';return R(0,0,300,200,b)+rep(9,i=>{const r=rng(i*7+(x?90:3));r();return EL(f2(r()*300),f2(20+r()*160),f2(12+r()*26),f2(6+r()*12),x?'#fff':'#b98d4e','opacity=".035"')})
 +R(0,0,300,15,KX.n)+rep(6,i=>R(i*50,0,50,15,[KX.r,KX.n][i%2],kxO(1.600))+(i%2?L(`M${i*50+7},11C${i*50+7},4 ${i*50+15},4 ${i*50+15},11M${i*50+35},11C${i*50+35},4 ${i*50+43},4 ${i*50+43},11`,KX.z,2.600):L(`M${i*50+6},4L${i*50+14},11M${i*50+14},4L${i*50+6},11M${i*50+36},4L${i*50+44},11M${i*50+44},4L${i*50+36},11`,KX.z,2.600))+kxOk(i*50+25,7.500,5.200))+L('M0,15.600H300',KX.k,2)
 +(d==='w'?R(0,182,300,18,KX.t)+`<path d="M-10,187${rep(16,()=>'q5,-4 10,0t10,0')}M-10,193${rep(16,()=>'q5,-4 10,0t10,0')}" fill="none" stroke="#bfe6dc" stroke-width="1.700"/>`+rep(6,i=>G(`translate(${i*50+25},190.500)`,kxC(0,0,4.600,KX.w)+L('M-2.500,.500a2.500,2.500 0 1 1 2.800,2.200',KX.k,1.200)))
  :x?R(0,182,300,18,KX.k)+rep(6,i=>G(`translate(${i*50+25},191.500)`,L('M-9,-4L9,4M-9,4L9,-4',KX.w,2.600)+[[-9,-4],[9,4],[-9,4],[9,-4]].map(([a,b])=>C(a,b,2.300,KX.w)).join(''))+kxOk(i*50+50,191.500,4.200))
  :R(0,182,300,18,KX.z)+rep(12,i=>P(`M${i*25},200V196H${i*25+4}V192H${i*25+8}V188H${i*25+12}V184H${i*25+25}V193H${i*25+17}V189H${i*25+21}V187.500H${i*25+15}V200Z`,[KX.r,KX.t][i%2],kxO(1.200))))+L('M0,182H300',KX.k,2)
 /* zgięcia kart po obu stronach sceny */
 +R(0,0,12,200,frb('kxa',id=>`<linearGradient id="${id}"><stop offset="0" stop-color="#5a3a1c" stop-opacity=".38"/><stop offset="1" stop-color="#5a3a1c" stop-opacity="0"/></linearGradient>`))+R(290,0,11,200,frb('kxb',id=>`<linearGradient id="${id}"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#fff" stop-opacity=".5"/></linearGradient>`),x?'opacity=".3"':'')};
/* noga od biodra H przez kolano K do kostki A; stopa zawsze z profilu, sandał z zapiętkiem */
/* punkt q jednostek za stawem S, żeby kończyna zaczynała się zaokrągleniem, a nie prostym cięciem */
const kxZa=(S,E,q)=>zwM(S,E,-q/(Math.hypot(E[0]-S[0],E[1]-S[1])||1));
const kxNo=(H,K,A,d=1,c=KX.c,r=0,q='')=>kxP(zwL([kxZa(H,K,7),kxZa(H,K,4.500),H,zwM(H,K,.5),K,zwM(K,A,.4),A],[3,7,9.200,9,6.800,6.600,4.600]),c)+q+G(`translate(${A}) rotate(${r}) scale(${d},1)`,P('M-5,-5C-7,-1 -7,2 -6,4H14C18,4 18.500,1 15.500,-.500C11,-1.600 7,-3 4.600,-6Z',c,kxO(1.700))+L('M12.500,3.400C12.500,1.400 13.500,.600 14.800,.600',KX.k,1)+P('M-8,3.600H18V6.600H-8Z',KX.w,kxO(1.400))+P('M-9,6.600V-7H-4.600V3.600H-2V6.600Z',KX.z,kxO(1.400))+L('M-5,-4L5.500,-1.600',KX.r,2.600));
/* ręka od barku S przez łokieć E do nadgarstka W; f: 0 pięść, 1 palec wskazuje, 2 bez dłoni, 3 otwarta dłoń */
const kxRe=(S,E,W,c=KX.c,f=0,q='')=>{const a=Math.atan2(W[1]-E[1],W[0]-E[0])*57.3;return(f===2?'':G(`translate(${W}) rotate(${f2(a)})`,P(['M-2,-4C3,-6.500 9,-6 10.500,-2C11.400,2.500 8,6 3,6C1,6 -1,5 -2,4Z','M-2,-4C3,-6.500 8,-6 10,-4.400L20,-5C22.400,-4.600 22.400,-1.800 20,-1.400L11.500,-.800C12.500,1.500 12,4 10,5.400C7,7 1,6 -2,4Z','','M-2,-4C4,-6 10,-5.400 18,-7C20.400,-6.600 20.200,-4 18,-3.600L12,-2L20.500,-1.800C22.500,-1 22,1.200 20,1.400L12,1.400L18.500,4C20,5.400 18.600,7 16.800,6.400L9,5C5,6.600 1,5.600 -2,4Z'][f],c,kxO(1.700))+(f===1?L('M18,-4.600C19.600,-4 19.600,-2.400 18.400,-1.800',KX.k,1):f?'':L('M4,-1.500H9.500M4,1.500H9.500',KX.k,1))))
 +kxP(zwL([kxZa(S,E,6.500),kxZa(S,E,4),S,zwM(S,E,.45),E,zwM(E,W,.4),W],[2.600,6,7.800,7,5.600,5.200,4.200]),c)+q+G(`translate(${W}) rotate(${f2(a)})`,R(-7,-5.200,6,10.400,KX.w,kxO(1.400))+L('M-4,-5V5',KX.r,1.600))};
/* tułów z przepaską; stopy na (0,0); o.s: siedzi, więc końce przepaski nie zwisają */
const kxTu=(c=KX.c,o={})=>(o.s?'':P('M-11,-38L-22,-15L-13,-12L-4,-36Z',o.p||KX.w,kxO(1.700))+L('M-19.500,-20L-10.500,-17',o.o||KX.r,2.400))+kxP('M-13,-69C-7,-74 8,-74 14,-68L11.500,-51L13,-35H-13L-11,-51Z',c)+(o.q||'')+(o.s?'':P('M1,-37H13.500L16,-13L3,-11Z',o.p||KX.w,kxO(1.700))+L('M3,-17L15,-19M2.600,-22L14.600,-24',o.o||KX.r,2.400))+R(-14,-43,28.500,8,o.p||KX.w,kxO(1.700)+' rx="2"')+L('M-13,-39H14',o.o||KX.r,2.200)
 +(o.n===0?'':L('M-9,-70C-6,-60 8,-60 12,-69',KX.k,7)+L('M-9,-70C-6,-60 8,-60 12,-69',KX.t,4.400)+kxC(2,-60.500,4.200,KX.z));
/* głowa z profilu, w prawo, środek w (0,0). c: skóra, w: włosy, m: malunek na twarzy (rysowany przed konturem oka), h: nakrycie głowy rysowane na wierzchu, t: nakrycie za głową */
const kxTw='M-11,-13C-5,-18.500 5,-18.500 9.500,-13L12,-6L21,3C22,6 19,7.500 15.400,7L16.400,9.600L13.600,11L15,13.600C13.600,17.400 8,18 3,17L4,25H-9L-10,10C-15,4 -15.500,-7 -11,-13Z';
const kxG=(o={})=>{const c=o.c||KX.c;return(o.t||'')+(o.w===0?'':kxP('M-9,-15C-17,-15 -20,-4 -19,8C-19,16 -21,21 -23,25L-8,24L-6,2Z',o.w||KX.k,1.600))+P(kxTw,c)+(o.m||'')+P(kxTw,'none',kxO(2))
 +P('M1,-4C3.500,-9 10,-9.500 13,-5C10,-1.400 4,-.800 1,-4Z',KX.w,kxO(1.500))+P('M1.400,-4.600C4,-8.600 9.500,-9 12.600,-5.400L9.500,-6.200C6.500,-7 3.500,-6 1.400,-4.600Z',KX.r)+C(8,-4.200,2,KX.k)+(o.u===0?'':P('M15.600,8.800C12,8 9,8.400 7,10C9,12 12,12 14.400,11.600Z',KX.r,kxO(1))+R(10.500,8.600,3.600,1.900,KX.w))+L('M16.500,4.500C15.500,5.400 14.200,5.300 13.400,4.400',KX.k,1.200)
 +(o.w===0?'':kxP('M-13,-10C-13,-19 -5,-23 2,-22C8,-21 11.500,-17 11.500,-12C6,-13.500 0,-12.500 -4,-9L-6,2C-10,1 -13,-4 -13,-10Z',o.w||KX.k,1.600))+kxC(-5,7,5.600,o.k||KX.t)+C(-5,7,2.200,KX.r,kxO(1))+(o.h||'')};
/* pióra w wachlarzu: od nasady (0,0) w górę i do tyłu; A: [kąt,długość,barwa] */
const kxPi=(x,y,A,w=4.600)=>G(`translate(${x},${y})`,A.map(([a,h,c])=>G(`rotate(${a})`,P(`M${-w*.4},0C${-w},${-h*.4} ${-w},${-h*.8} 0,${-h}C${w},${-h*.8} ${w},${-h*.4} ${w*.4},0Z`,c,kxO(1.500))+L(`M0,-2V${-h*.8}`,KX.k,1))).join(''));
/* opaska z węzłem i pióropuszem */
const kxOp=(c=KX.r,A=[[-64,30,KX.g],[-44,36,KX.t],[-24,38,KX.g],[-4,34,KX.t]])=>[kxPi(-4,-17,A),R(-14,-20,27,7.500,c,kxO(1.700)+' rx="2.500"')+[-9,-1,7].map(x=>C(x,-16.200,2.100,KX.w,kxO(1))).join('')];
/* mowa: zwinięty dymek przed ustami */
const kxMo=(x,y,s=1,c=KX.t)=>G(`translate(${x},${y}) scale(${s})`,L('M0,0C5,1 9,0 11,-4C13,-9 8,-13 4,-10C2,-8 4,-5 7,-6',KX.k,5.600)+L('M0,0C5,1 9,0 11,-4C13,-9 8,-13 4,-10C2,-8 4,-5 7,-6',c,2.800));
const KXS=[];
/* czarne plamy Hunahpu i łaty z jaguara Xbalanque */
const kxCe=A=>A.map(([x,y,r])=>C(x,y,r||2.600,KX.k)).join(''),kxJa=(x,y,a,b,r=0)=>G(`translate(${x},${y}) rotate(${r})`,EL(0,0,a,b,KX.z,kxO(1.300))+[[-.45,-.3],[.35,-.35],[0,.35],[-.6,.45],[.6,.35]].map(([u,v])=>C(f2(a*u),f2(b*v),1.150,KX.k)).join(''));
/* bliźniacy z Popol Vuh: j=0 Hunahpu, j=1 Xbalanque; N nogi [[H,K,A],[H,K,A]], R ręce [dalsza,bliższa] */
const kxBg=(j,x=0,y=0,r=0)=>G(`translate(${x},${y}) rotate(${r})`,(([t,h])=>kxG({t,h,m:j?kxJa(8,11,7.500,5,-14):kxCe([[-2,10,2.400],[4,13,1.800]])}))(kxOp(KX.w,j?[[-52,24,KX.z],[-30,28,KX.r],[-8,26,KX.z]]:[[-52,24,KX.g],[-30,28,KX.t],[-8,26,KX.g]])));
const kxBl=(j,o={})=>{const[A,B]=o.N||[[[-5,-38],[-12,-20],[-18,-4]],[[6,-38],[16,-22],[13,-4]]],pl=([H,K,Z])=>j?kxJa(...zwM(H,K,.6),5.500,4.200,70)+kxJa(...zwM(K,Z,.45),3.600,3.200):kxCe([zwM(H,K,.55),zwM(K,Z,.4)]);
 return (o.t||'')+kxNo(...A,1,KX.c,0,pl(A))+kxNo(...B,1,KX.c,0,pl(B))+(o.R&&o.R[0]?o.R[0]:'')+kxTu(KX.c,{p:j?KX.t:KX.w,o:j?KX.z:KX.r,q:j?kxJa(-4,-55,4.600,5.600):kxCe([[-5,-56,2.800],[4,-50,2.200]])})+(o.p?R(-17,-49,35,14,j?KX.r:KX.n,kxO(1.800)+' rx="6"')+L('M-12,-42H13',KX.z,2.600):'')+kxBg(j,3,-88,o.g||0)+(o.R&&o.R[1]?o.R[1]:'')};
/* kość między dwoma punktami */
const kxKs=(a,b,w=4.400)=>{const g=(c,q)=>[a,b].map(([x,y],i)=>{const u=i?a:b,l=Math.hypot(u[0]-x,u[1]-y)||1,nx=(u[1]-y)/l*w*.62,ny=-(u[0]-x)/l*w*.62;return C(f2(x+nx),f2(y+ny),f2(w*.72+q),c)+C(f2(x-nx),f2(y-ny),f2(w*.72+q),c)}).join('')+L(`M${a}L${b}`,c,w+q*2);return g(KX.k,1.700)+g(KX.w,0)};
/* czaszka z profilu, w prawo */
const kxCz=(x=0,y=0,k=1)=>G(`translate(${x},${y}) scale(${k})`,P('M-6,8L8,9L13,8L14,16C9,21 0,20 -7,14Z',KX.w,kxO(2))+P('M-15,-8C-15,-22 9,-24 14,-11C16,-6 14,-2 12,0L15,7L-5,9L-7,4C-13,3 -15,-2 -15,-8Z',KX.w,kxO(2))+L('M-2,9V4.500M2.500,9V4M7,8.500V3.800M11.300,8V3.500M-1,13.500V9.500M3.500,14V10M8,14V9.800M12,13V9',KX.k,1.200)+C(4.500,-8,6,KX.r,kxO(1.700))+C(4.500,-8,3.600,KX.w,kxO(1))+C(5.200,-8,1.700,KX.k)+P('M12.500,-4L16,1L11.500,1Z',KX.k)+kxCe([[-9,-12,1.500],[-5,-17,1.300],[-9,-4,1.200]]).split(KX.k).join(KX.r));
/* pan podziemi: kości na czarnym ciele, kołnierz z oczu */
const kxPp=(o={})=>{const N=o.N||[[[-5,-38],[-12,-21],[-17,-4]],[[6,-38],[15,-22],[12,-4]]];return (o.t||'')+N.map(([H,K,A])=>kxKs(H,K)+kxKs(K,A,3.800)+G(`translate(${A})`,P('M-5,-2C-7,3 -5,6 -2,6H15C17,5 16,2 13,1.500L4,-2Z',KX.w,kxO(1.600))+L('M7,1V5.500M11,2V5.500',KX.k,1.100))).join('')+(o.R&&o.R[0]?o.R[0]:'')
 +P('M-11,-38L-20,-16L-11,-14L-4,-36Z',KX.r,kxO(1.600))+P('M-12,-69C-6,-74 8,-74 13,-68L11,-51L12,-35H-12L-11,-51Z',KX.k,kxO(2))+L('M0,-68V-40',KX.w,3)+L('M-8,-63Q0,-58 9,-63M-8,-56Q0,-51 9,-56M-7.500,-49Q0,-44 8.500,-49',KX.w,2.600)+P('M1,-37H12.500L15,-14L3,-12Z',KX.r,kxO(1.600))+R(-13,-42,27,7,KX.w,kxO(1.600)+' rx="2"')+kxCe([[-7,-38.500,1.600],[0,-38.500,1.600],[7,-38.500,1.600]])
 +[[-10,-68],[-4,-65],[3,-64.500],[9.500,-67]].map(([x,y])=>kxOk(x,y,4)).join('')+kxPi(0,-104,o.P||[[-58,20,KX.w],[-34,25,KX.k],[-10,26,KX.w],[14,22,KX.k]])+kxCz(2,-89)+(o.R&&o.R[1]?o.R[1]:'')};
const kxRk=(S,E,W,f=1)=>{const a=Math.atan2(W[1]-E[1],W[0]-E[0])*57.3;return kxKs(S,E,3.800)+kxKs(E,W,3.300)+G(`translate(${W}) rotate(${f2(a)})`,L('M2,0L12,-5M3,0L15,-1M2,1L13,4M1,2L8,7',KX.k,4.600)+L('M2,0L12,-5M3,0L15,-1M2,1L13,4M1,2L8,7',KX.w,2))};
/* kauczukowa piłka */
const kxPl=(x,y,r=9)=>C(x,y,r,KX.k)+L(`M${x-r*.6},${y-r*.3}Q${x},${y+r*.3} ${x+r*.6},${y-r*.3}M${x-r*.5},${y+r*.4}Q${x},${y-r*.2} ${x+r*.5},${y+r*.4}`,KX.s,1.300);
/* mecz: bliźniacy, obręcz w murze i pan podziemi */
KXS[0]=()=>kxTlo('z')
 +R(156,88,32,94,KX.s,kxO(2))+rep(6,i=>L(`M156,${103+i*16}H188M${i%2?167:177},${88+i*15.500}V${103+i*16}`,KX.k,1.300))+kxP('M148,88H196L191,78H153Z',KX.r)
 +kxC(172,58,20,KX.t,2.200)+rep(8,i=>G(`rotate(${i*45+22} 172 58)`,kxC(172,42.500,2.700,KX.w,1.200)))+kxC(172,58,10.500,KX.l,2)
 +L('M130,128Q136,92 200,82',KX.k,1.800,'stroke-dasharray="5 5"')+kxPl(209,80,9.500)+[[222,66,-28],[226,82,10]].map(([x,y,a])=>G(`translate(${x},${y}) rotate(${a})`,L('M0,0H8',KX.r,2.600))).join('')
 +G('translate(32,178.500) scale(.92)',kxBl(0,{R:[kxRe([-8,-66],[-21,-52],[-12,-38],KX.c,0,kxCe([[-16,-58]])),kxRe([10,-66],[26,-60],[35,-78],KX.c,3,kxCe([[18,-63]]))]}))
 +G('translate(108,177) rotate(-7) scale(.92)',kxBl(1,{p:1,N:[[[-5,-38],[-10,-20],[-18,-4]],[[6,-38],[21,-26],[22,-5]]],R:[kxRe([-8,-66],[-25,-60],[-34,-46],KX.c,3,kxJa(-17,-62,4,3.400)),kxRe([10,-66],[24,-54],[14,-40],KX.c,0,kxJa(18,-60,4,3.400))]}))
 +kxMo(62,86,.8,KX.r)+kxMo(68,71,.6,KX.r)
 +G('translate(258,179) scale(-.94,.94)',kxPp({R:[kxRk([-8,-66],[-20,-52],[-10,-40]),kxRk([10,-66],[24,-60],[28,-76])]}))
 +zwS('Hunahpu',36,34,{m:1})+zwS('Xbalanque',112,34,{m:1})+zwS('pan podziemi',239,34,{m:1});
/* czerwona linia, która w kodeksach oddziela sceny */
const kxLi=(x,y0=16,y1=182)=>L(`M${x},${y0}V${y1}`,KX.k,4.400)+L(`M${x},${y0}V${y1}`,KX.r,2.200);
/* trzy próby: ludzie z błota, z drewna i z kukurydzy */
KXS[1]=()=>kxTlo('z')+kxLi(100)+kxLi(200)
 /* błoto rozpływa się w deszczu */
 +kxP('M26,58C20,48 30,40 38,45C44,36 58,38 60,47C70,44 76,54 70,60Z',KX.n)+[[30,68],[44,66],[58,68],[70,66],[24,82],[78,80],[82,98],[18,100]].map(([x,y])=>P(`M${x},${y}c3,5 3.500,6.500 3.500,8a3.500,3.500 0 0 1 -7,0c0,-1.500 .500,-3 3.500,-8Z`,KX.n,kxO(1.200))).join('')
 +P('M12,182C14,170 24,168 28,162C32,150 30,138 30,128C22,132 18,144 14,148C10,148 10,140 14,132C18,120 28,114 36,112C32,104 32,90 48,88C64,88 66,102 62,110C74,114 82,122 86,136C88,144 84,148 80,144C76,138 74,132 68,128C68,140 66,152 72,162C78,168 86,170 90,182Z',KX.b,kxO(2.200))
 +L('M40,98q3,3 6,0M52,97q3,3 6,0M44,107q5,-4 10,0',KX.k,1.800)+[[36,126,8],[58,140,9],[44,158,7],[64,170,6],[30,172,6]].map(([x,y,h])=>L(`M${x},${y}v${h}`,ton(KX.b,-.16),4)).join('')
 /* drewniany nie ma serca ani pamięci */
 +G('translate(150,176)',[[-16,-42,9,42],[7,-42,9,42]].map(([x,y,w,h])=>R(x,y,w,h,KX.b,kxO(2))).join('')+R(-21,-3,17,8,KX.b,kxO(1.800))+R(4,-3,17,8,KX.b,kxO(1.800))+R(-34,-84,10,44,KX.b,kxO(2))+R(24,-84,10,44,KX.b,kxO(2))+R(-21,-86,42,46,'#b87a44',kxO(2.200))+L('M-13,-84V-42M-4,-84V-42M6,-84V-42M14,-84V-42',ton(KX.b,-.14),1.400)+R(-6,-95,12,12,KX.b,kxO(1.800))+R(-15,-122,30,32,'#b87a44',kxO(2.200)+' rx="4"')+L('M-9,-120V-92M10,-120V-92',ton(KX.b,-.14),1.300)+R(-10,-110,7,2.600,KX.k)+R(3,-110,7,2.600,KX.k)+R(-6,-98,12,2.600,KX.k)+[[-18,-82],[18,-82],[-18,-44],[18,-44]].map(([x,y])=>kxC(x,y,2.200,KX.z,1.100)).join('')+C(0,-64,7,KX.l,kxO(1.600)))
 /* kukurydziany rośnie z kolby i od razu dziękuje */
 +G('translate(241,182)',L('M0,0C-2,-14 2,-24 0,-34',KX.k,9)+L('M0,0C-2,-14 2,-24 0,-34',KX.g,5.400)+kxP('M-13,-32C-17,-46 -14,-60 -12,-74C-5,-80 8,-80 14,-74C16,-60 17,-46 13,-32C6,-26 -6,-26 -13,-32Z',KX.z)
  +rep(4,j=>rep(4,i=>EL(-9+i*6+(j%2?1:0),-35-j*7.600,2.900,3.300,'#ffd86a',kxO(1))))+kxP('M-2,-20C-22,-20 -36,-36 -38,-56C-24,-54 -8,-42 0,-26Z',KX.g)+kxP('M2,-22C20,-22 34,-38 36,-58C22,-56 6,-44 0,-28Z',KX.g)
  +kxRe([-10,-70],[-24,-80],[-26,-98],KX.z,3)+G('translate(2,-93)',kxG({c:KX.z,w:0,k:KX.r,t:kxPi(-3,-12,[[-62,24,KX.g],[-36,30,'#7fb25c'],[-10,32,KX.g],[16,28,'#7fb25c'],[36,20,KX.g]],5.600)+kxP('M-13,-8C-15,-22 -4,-28 0,-28C8,-26 13,-18 11,-11Z',KX.z)+[[-8,-14],[-2,-13],[4,-14],[-7,-20],[-1,-20],[5,-20]].map(([x,y])=>EL(x,y,2.400,2.800,'#ffd86a',kxO(.9))).join('')}))+kxRe([11,-70],[24,-56],[35,-62],KX.z,3))
 +kxMo(267,94,1,KX.t)+kxMo(278,76,.8,KX.r)
 +zwS('błoto',52,34,{m:1})+zwS('drewno',150,34,{m:1})+zwS('kukurydza',250,34,{m:1});
/* Quetzalcoatl jako Ehecatl, bóg wiatru: czerwona maska z dziobem i spiczasta czapka z jaguara */
const kxQg=(x=0,y=0,r=0)=>G(`translate(${x},${y}) rotate(${r})`,kxPi(-10,-16,[[-88,24,KX.k],[-68,30,KX.r],[-48,32,KX.k]])+kxG({w:KX.k,u:0,c:'#4a3a34',h:P('M8,1L21,1C28,2 34,6 36,11C28,10 22,12 16,11L12,15L6,12L4,5Z',KX.r,kxO(1.800))+L('M16,6C22,5 28,7 33,10',KX.k,1.200)+kxP('M-14,-11C-12,-24 -4,-38 4,-42C8,-32 12,-20 12,-10C4,-15 -6,-15 -14,-11Z',KX.z)+kxCe([[-7,-18,1.900],[1,-20,1.900],[7,-16,1.700],[-2,-27,1.700],[4,-29,1.500],[2,-36,1.300]])+R(-14,-13.500,27,5.500,KX.t,kxO(1.600)+' rx="2"')+kxC(3,-11,2.200,KX.w,1.100)}));
/* przecięta muszla: znak wiatru */
const kxMu=(x,y,s=1)=>G(`translate(${x},${y}) scale(${s})`,P('M0,-9L3,-4L9,-4L5.500,1L8,7L1.500,5.500L-3,9.500L-4,3L-9,0L-3.500,-3Z',KX.w,kxO(1.700))+L('M-1,3C-3,0 0,-3 2,-1C3.500,1 1,2.500 .500,1',KX.k,1.200));
/* połamana kość */
const kxKl=(x,y,a,s=1)=>G(`translate(${x},${y}) rotate(${a}) scale(${s})`,P('M-2,-3L12,-3C13,-8 20,-7 19,-2C23,1 19,7 15,5C13,7 11,4 11,3L0,3L3,.500Z',KX.w,kxO(1.600)));
/* przepiórka */
const kxPt=(x,y,s=1)=>G(`translate(${x},${y}) scale(${s})`,L('M-6,10L-16,14M-2,11L-12,18',KX.z,2)+kxP('M2,-6C8,-18 18,-26 26,-28C24,-18 18,-8 10,0Z',ton(KX.b,-.1),1.700)+kxP('M-20,4C-14,-6 -4,-10 4,-9C6,-17 16,-18 19,-11L25,-8L19,-6C19,2 12,11 0,12C-10,12 -14,8 -20,4Z',KX.b,1.700)+kxP('M-9,1C-14,-12 -12,-24 -4,-30C0,-20 7,-10 8,0C2,5 -5,5 -9,1Z',KX.w,1.500)+L('M-7,-18L1,-14M-9,-10L4,-7',KX.k,1.100)+kxCe([[-4,-2,1.200],[2,-1,1.200],[2,6,1.300],[8,5,1.200],[-12,5,1.100],[-4,8,1.200]])+C(14,-11,2,KX.w,kxO(1))+C(14.400,-11,.9,KX.k));
KXS[2]=()=>kxTlo('x')
 +G('translate(52,179) scale(.94)',kxPp({R:[kxRk([-8,-66],[-22,-54],[-14,-40]),kxRk([10,-66],[28,-66],[42,-82])]}))
 +kxPt(124,79,.9)+kxPt(153,110,.78)+kxPt(116,128,.68)
 +G('translate(222,177) rotate(9)',kxNo([-5,-38],[-24,-28],[-40,-12],1,'#4a3a34',30)+kxNo([6,-38],[24,-32],[22,-10],1,'#4a3a34',-6)+kxRe([-8,-66],[-26,-60],[-24,-44],'#4a3a34',0)+kxTu('#4a3a34',{p:KX.w,o:KX.r,n:0})+kxMu(2,-56,1.150)+kxQg(3,-88)
  /* wiązka kości na plecach */
  +kxRe([10,-66],[30,-58],[42,-70],'#4a3a34',3))
 +G('translate(188,112) rotate(-32)',kxKs([-20,-6],[20,-8])+kxKs([-22,1],[18,0])+kxKs([-20,8],[20,9])+R(-5,-13,8,27,KX.r,kxO(1.600)))
 +kxKl(152,142,24)+kxKl(128,175,-14,.9)+kxKl(172,170,196,.8)+kxKl(98,164,-40,.8)
 +zwS('pan umarłych',57,34,{m:1})+zwS('Quetzalcoatl',238,34,{m:1})+zwS('przepiórki',146,34,{m:1});
/* świetlik na końcu cygara */
const kxSw=(x,y)=>C(x,y,13,frb('kxs',id=>`<radialGradient id="${id}"><stop offset="0" stop-color="#fff2a0"/><stop offset=".45" stop-color="#ffc53a" stop-opacity=".55"/><stop offset="1" stop-color="#ffc53a" stop-opacity="0"/></radialGradient>`))+G(`translate(${x},${y})`,P('M-1,-2C-6,-9 -11,-9 -12,-6C-11,-2 -5,0 -1,0Z M1,-2C6,-9 11,-9 12,-6C11,-2 5,0 1,0Z','#cfe8e2',kxO(1.100))+EL(0,2,3,5.600,KX.k,kxO(1))+EL(0,4,2.400,3.200,'#fff2a0'));
/* bliźniak siedzi na (0,0) z cygarem */
const kxSi=j=>{const pl=j?kxJa(8,-22,4.600,3.600,40):kxCe([[6,-20],[16,-14]]);return G('translate(0,31)',kxNo([-3,-40],[17,-56],[20,-36],1,KX.c)+kxRe([-8,-66],[-23,-56],[-15,-44],KX.c,0)+kxTu(KX.c,{s:1,p:j?KX.t:KX.w,o:j?KX.z:KX.r,q:j?kxJa(-4,-55,4.600,5.600):kxCe([[-5,-56,2.800],[4,-50,2.200]])})+kxNo([4,-37],[27,-54],[30,-36],1,KX.c,0,j?kxJa(17,-46,5,4,-30):kxCe([[14,-45],[22,-50]]))+kxBg(j,3,-88)+G('translate(18.500,-77) rotate(-12)',P('M0,-2.600L26,-3.400V3.400L0,2.600Z',KX.b,kxO(1.700))+L('M6,-2.600V2.600M12,-3V3',KX.z,1.600)+kxSw(28,-1))+kxRe([10,-66],[26,-54],[29,-70],KX.c,0,j?kxJa(18,-60,4,3.400):kxCe([[18,-59]])))};
/* Dom Ciemności: przekrój przez dom z kodeksu, w środku noc */
KXS[3]=()=>kxTlo('x')
 +kxP('M14,48H238V35H222V24H30V35H14Z',KX.r)+rep(7,i=>kxC(40+i*28.500,36,5.200,KX.w,1.500)+C(40+i*28.500,36,1.800,KX.k))+R(8,48,236,9,KX.t,kxO(1.800))
 +R(14,57,224,118,'#231c28',kxO(2))+R(14,57,14,118,KX.z,kxO(2))+R(224,57,14,118,KX.z,kxO(2))+rep(6,i=>L(`M14,${72+i*17}H28M224,${72+i*17}H238`,KX.k,1.600))+R(4,173,244,9,KX.s,kxO(2))
 +G('translate(72,175)',kxSi(0))+G('translate(181,175) scale(-1,1)',kxSi(1))
 /* sowa, posłaniec podziemi, pilnuje na zewnątrz */
 +G('translate(274,181)',L('M-6,-3V2M6,-3V2',KX.z,3)+kxP('M-16,-6C-22,-26 -18,-46 -12,-54L12,-54C18,-46 22,-26 16,-6C8,2 -8,2 -16,-6Z',KX.b)+[[-8,-24],[0,-22],[8,-24],[-8,-14],[0,-12],[8,-14]].map(([x,y])=>L(`M${x-3},${y-2}Q${x},${y+3} ${x+3},${y-2}`,KX.k,1.300)).join('')+kxP('M-15,-50L-17,-72L-7,-64H7L17,-72L15,-50C10,-40 -10,-40 -15,-50Z',KX.b)+[-7,7].map(x=>kxC(x,-55,5.600,KX.z,1.700)+C(x,-55,2.500,KX.k)).join('')+kxP('M-3,-50H3L0,-42Z',KX.r,1.400))
 +zwS('Hunahpu',62,74,{m:'j'})+zwS('Xbalanque',186,74,{m:'j'})+zwS('świetlik',127,96,{m:'j'})+zwS('strażnik',266,98,{m:1});
/* jaguar idzie w prawo, łapy na (0,0) */
const kxRo=A=>A.map(([x,y,r])=>C(x,y,r||3.400,'none',`stroke="${KX.k}" stroke-width="2.200" stroke-dasharray="${f2((r||3.400)*1.500)} ${f2((r||3.400)*.600)}"`)).join('');
const kxJl=(P1,c,L0)=>kxP(zwL(P1,L0),c)+G(`translate(${P1[2]})`,P('M-6,-3H7C12,-3 13,1 12,4H-7Z',c,kxO(1.700))+P('M6,1L8,6L9.500,1ZM10,1L12.500,5.500L13,.500Z',KX.w,kxO(.9)));
const kxJg=()=>{const c=KX.z,d='#d8921f';return kxP(zwL([[-44,-40],[-62,-46],[-70,-62],[-58,-74],[-50,-66]],[4.500,4.800,5,4.600,2.400]),c)+L('M-66,-52l6,-3M-70,-63l6,1M-62,-73l2,5',KX.k,2.600)
 +kxJl([[26,-28],[42,-18],[50,-4]],d,[7,5,4])+kxJl([[-24,-28],[-14,-16],[-18,-4]],d,[9,5.500,4.500])
 +kxP('M-47,-34C-46,-52 -26,-54 -4,-51C12,-50 20,-54 30,-60L46,-42C42,-26 30,-18 16,-18C0,-18 -14,-16 -26,-18C-40,-20 -48,-24 -47,-34Z',c)+kxP('M-36,-20C-18,-15 4,-17 22,-19C12,-13 -20,-11 -36,-20Z',KX.w,1.500)
 +kxJl([[18,-26],[24,-14],[18,-4]],c,[8,5.400,4.600])+kxJl([[-36,-30],[-30,-16],[-42,-4]],c,[11,6,4.600])
 +kxRo([[-34,-40],[-22,-44],[-10,-42],[2,-42],[14,-43],[-16,-32],[-4,-32],[8,-32],[-28,-30,3],[24,-36],[30,-48,3]])+kxCe([[-38,-26,1.700],[20,-24,1.700],[-12,-24,1.600],[16,-34,1.500]])
 +G('translate(46,-56)',P('M2,2L26,-1L24,9L6,10Z',KX.r,kxO(1.400))+kxP('M-14,8C-18,-6 -12,-20 2,-21C14,-22 20,-16 21,-10L32,-8C36,-6 36,1 31,2L12,3L4,4L10,10L28,11C31,13 30,18 26,18L8,20C-4,21 -12,17 -14,8Z',c)+P('M16,2.500l2.200,6l2.400,-6.400ZM25,2l2.200,6l2.400,-6.400ZM15,11l2,-5l2.200,5ZM22,11.500l2,-5l2.200,5Z',KX.w,kxO(.9))+kxP('M-10,-15C-16,-25 -8,-32 0,-28C4,-25 4,-20 2,-18Z',c)+C(-4,-23,2.600,KX.r,kxO(1))+kxOk(11,-10,5)+C(33,-6,2.600,KX.k)+kxCe([[-7,2,1.700],[-2,-6,1.700],[-1,8,1.700],[-6,-10,1.600],[4,14,1.500]])+L('M24,-3l6,-1M23,-5.500l6,-2',KX.k,1))};
/* tarcza słońca: na przemian ostre promienie i krążki; w: co w środku */
const kxSl=(r,w='',c=KX.r)=>rep(8,i=>G(`rotate(${i*45})`,P(i%2?`M${-r*.18},${-r*.92}L0,${-r*1.360}L${r*.18},${-r*.92}Z`:`M${-r*.26},${-r*.9}L0,${-r*1.620}L${r*.26},${-r*.9}Z`,i%2?KX.t:KX.z,kxO(1.600))))+C(0,0,r,KX.z,kxO(2))+C(0,0,r*.84,c,kxO(1.500))+rep(16,i=>G(`rotate(${i*22.500})`,C(0,f2(-r*.72),f2(r*.075),KX.w,kxO(.9))))+C(0,0,r*.6,KX.l,kxO(1.700))+w;
/* Tezcatlipoca: czarne pasy na żółtej twarzy i dymiące lustro */
const kxTg=(x=0,y=0,r=0,k=1)=>G(`translate(${x},${y}) rotate(${r}) scale(${k})`,kxPi(-6,-17,[[-70,26,KX.k],[-48,32,KX.w],[-26,34,KX.k],[-4,30,KX.w]])+kxG({c:KX.z,m:P('M-14,-10H12L15,-3H-15Z M-14,4H20L15,9.500H-12Z',KX.k),h:R(-14,-20,27,7,KX.k,kxO(1.600)+' rx="2.500"')+C(6,-20,6.400,KX.s,kxO(1.700))+C(6,-20,3.400,KX.k)+L('M8,-26C6,-30 11,-31 9,-35M11,-24C14,-27 12,-30 15,-33',KX.s,1.800)}));
/* pierwszy świat: Tezcatlipoca strącony z nieba, jaguary i olbrzymi */
KXS[4]=()=>kxTlo('z')
 +G('translate(126,80) rotate(24)',kxSl(25))+kxTg(125,83,24,.56)
 +G('translate(40,179) scale(.84)',kxNo([-5,-38],[-13,-20],[-20,-4],1,'#4a3a34')+kxNo([6,-38],[17,-22],[15,-4],1,'#4a3a34')+kxTu('#4a3a34',{n:0})+kxMu(2,-56,1.150)+kxQg(3,-88,-8)+L('M18,-44L64,-104',KX.k,8)+L('M18,-44L64,-104',KX.b,4.600)+kxC(66,-106,6,KX.t)+L('M60,-122l7,3M71,-124l1,8M82,-117l-6,5',KX.r,2.600)+kxRe([-8,-66],[14,-50],[31,-62],'#4a3a34',0)+kxRe([10,-66],[29,-64],[45,-79],'#4a3a34',0))
 /* z olbrzyma widać tylko nogi, resztę zasłania brzeg karty */
 +G('translate(250,177)',kxP('M-34,-164L-30,-120C-34,-100 -28,-84 -26,-70C-32,-52 -26,-30 -24,-10L-2,-10C2,-34 0,-52 -4,-70C2,-90 4,-104 4,-122L6,-164Z',KX.c)+kxP('M6,-164L8,-122C6,-104 12,-88 14,-70C8,-50 14,-30 16,-10H38C42,-34 40,-54 36,-70C42,-92 44,-108 42,-126L46,-164Z',KX.c)
  +kxP('M-40,-182C-39,-150 -35,-139 -30,-134C-10,-128 24,-128 44,-134C49,-140 52,-150 53,-182Z',KX.w)+L('M-34,-142C-10,-135 24,-135 47,-142',KX.r,3.600)+kxP('M-6,-132H16L18,-104H-8Z',KX.w)+L('M-7,-112H17',KX.r,3)+L('M-26,-68C-20,-62 -12,-62 -6,-68M15,-68C20,-62 30,-62 35,-68',KX.k,2)
  +[[-40,0],[0,0]].map(([x,y])=>G(`translate(${x},${y})`,P('M16,-14C14,-4 14,0 10,1H-14C-20,1 -20,-6 -14,-8C-4,-9 4,-12 12,-20L38,-14V1H10Z',KX.c,kxO(2))+L('M-14,1C-14,-2 -12,-4 -10,-4M-7,1C-7,-3 -5,-4 -3,-4',KX.k,1.300)+P('M-19,1H39V5H-19Z',KX.w,kxO(1.500))+L('M14,-10L38,-6',KX.r,3.600))).join(''))
 +G('translate(150,181) scale(.98)',kxJg())
 +zwS('Tezcatlipoca',158,34,{m:1})+zwS('Quetzalcoatl',54,34,{m:1})+zwS('olbrzym',256,32,{m:1});
/* liczba kropkami i kreskami, środek dołu w (x,y); 0 to muszla */
const kxNm=(n,x,y,s=1)=>G(`translate(${x},${y}) scale(${s})`,n?rep(n/5|0,i=>R(-17,-7-i*10,34,7,KX.r,kxO(1.700)+' rx="2.500"'))+rep(n%5,i=>kxC((i-(n%5-1)/2)*10,-5-(n/5|0)*10,3.800,KX.t,1.600)):P('M-17,-6C-14,-16 12,-17 17,-6C12,3 -14,3 -17,-6Z',KX.w,kxO(1.800))+L('M-9,-11C-5,-7 -5,-4 -9,0M-1,-13C3,-8 3,-3 -1,1M8,-12C12,-8 12,-3 8,0',KX.k,1.500));
/* królik pisarz, jak na wazach Majów: maluje liczby w rozłożonej księdze */
KXS[5]=()=>kxTlo('z')
 /* księga: pięć kart złożonych w harmonijkę */
 +[0,1,2,3,4].map(i=>{const x=112+i*36,u=i%2?6:0;return P(`M${x},${70+u}L${x+36},${76-u}V${166-u}L${x},${160+u}Z`,i%2?'#e9dcb8':KX.w,kxO(2))+L(`M${x+4},${76+u*.7}L${x+32},${80.500-u*.7}`,KX.r,1.500)}).join('')
 +[[1,1],[5,5],[7,7],[0,0],[20,20]].map(([n,v],i)=>{const x=130+i*36;return(n===20?kxNm(1,x,100,.86)+kxNm(0,x,124,.80):kxNm(n,x,n===7?122:n===0?118:116,.86))+`<text x="${x}" y="153" text-anchor="middle" style="font-size:19px">${v}</text>`}).join('')
 +G('translate(50,181)',kxP('M-30,-2C-40,-10 -40,-22 -30,-24C-28,-14 -24,-8 -18,-4Z',KX.w)+kxP('M-24,0C-34,-16 -28,-44 -8,-58L16,-56C26,-44 22,-24 14,-12L10,0Z',KX.w)+kxP('M-14,0C-24,-10 -18,-30 -2,-32C14,-32 18,-16 10,-6L26,-5C32,-4 32,2 26,2H-10Z',KX.w)
  +R(-24,-40,44,8,KX.r,kxO(1.700)+' rx="2.500"')+L('M-20,-36H16',KX.z,2.200)
  +kxP('M-10,-78C-24,-92 -30,-112 -22,-126C-10,-118 -4,-102 -2,-84Z',KX.w)+L('M-12,-86C-20,-98 -22,-110 -20,-118','#e58d74',4)+kxP('M0,-82C-6,-100 -4,-118 6,-130C16,-116 16,-98 10,-80Z',KX.w)+L('M4,-88C1,-100 2,-112 6,-120','#e58d74',4)
  +kxP('M-14,-62C-20,-78 -8,-90 6,-88C18,-88 26,-80 28,-72C30,-66 28,-62 24,-60C18,-52 4,-50 -6,-54Z',KX.w)+kxOk(12,-74,5.600)+P('M25,-71L31,-69L27,-65Z',KX.r,kxO(1.200))+L('M22,-60C19,-59 16,-60 15,-62M18,-66l10,2M18,-63l9,4',KX.k,1.300)
  +kxRe([4,-50],[26,-34],[44,-48],KX.w,0)+L('M52,-44L64,-60',KX.k,5)+L('M52,-44L64,-60',KX.b,2.600)+P('M61,-62L70,-68L67,-57Z',KX.k))
 +zwS('muszla',236,60,{m:1,l:'M237,64.500L238,99'})+zwS('kropka',124,60,{m:1,l:'M127,64.500L130,104'})+zwS('kreska',178,60,{m:1,l:'M174,64.500L167,104'});
/* ognisko bogów: płomienie z kodeksu */
const kxOg=(x,y,s=1)=>G(`translate(${x},${y}) scale(${s})`,kxP('M0,2C-24,2 -34,-12 -28,-26C-26,-34 -32,-40 -30,-48C-22,-46 -18,-40 -18,-34C-14,-44 -20,-54 -14,-64C-6,-58 -4,-50 -5,-44C-1,-54 -4,-68 4,-78C12,-68 11,-54 8,-44C13,-50 14,-58 20,-62C25,-52 20,-42 18,-34C22,-38 27,-42 31,-40C31,-34 26,-28 29,-20C31,-8 22,2 0,2Z',KX.r,2/s)+kxP('M0,0C-14,0 -21,-9 -16,-20C-13,-25 -13,-30 -13,-34C-7,-32 -5,-27 -5,-23C-2,-31 -1,-39 3,-45C8,-36 8,-29 6,-22C9,-25 12,-29 15,-29C15,-23 18,-19 17,-12C16,-4 10,0 0,0Z',KX.z,1.700/s)+kxP('M0,-1C-7,-1 -10,-6 -7,-12C-4,-15 -3,-19 -2,-23C4,-18 9,-14 7,-7C6,-3 4,-1 0,-1Z',KX.w,1.400/s));
/* wrzody Nanahuatzina */
const kxWr=A=>A.map(([x,y,r])=>C(x,y,r||2.300,'#f3b8a0',kxO(1.300))).join('');
/* bogaty Tecuciztecatl cofa się, a ubogi Nanahuatzin skacze */
KXS[6]=()=>kxTlo('z')
 +G('translate(150,47)',kxSl(17,G('translate(-1,2) scale(.42)',kxG({c:KX.r,w:0}))))
 +kxP('M104,182L112,166H188L196,182Z',KX.s)+kxP('M112,166L118,154H182L188,166Z',KX.t)+rep(5,i=>kxC(126+i*12,160,3,KX.w,1.200))+kxOg(150,154,.95)
 +G('translate(62,177.500) rotate(-8) scale(.92)',kxNo([-5,-38],[-15,-22],[-14,-4])+kxNo([6,-38],[14,-22],[22,-5])+kxRe([-8,-66],[-24,-64],[-34,-78],KX.c,3)+kxTu(KX.c,{p:KX.t,o:KX.z})+L('M-10,-66C-8,-50 10,-50 13,-66',KX.k,9)+L('M-10,-66C-8,-50 10,-50 13,-66',KX.z,6)+kxC(2,-52,6,KX.t)
  +G('translate(3,-88) rotate(-6)',kxG({k:KX.z,t:kxPi(-4,-16,[[-86,36,KX.g],[-68,42,KX.t],[-50,47,KX.g],[-32,50,KX.t],[-14,49,KX.g],[4,45,KX.t],[22,38,KX.g]],5.400),h:R(-14,-21,28,9,KX.z,kxO(1.700)+' rx="2.500"')+[-8,0,8].map(x=>C(x,-16.500,2.600,KX.t,kxO(1))).join('')+P('M17,3L24,6L17,8Z',KX.t,kxO(1.100))}))+kxRe([10,-66],[28,-64],[38,-80],KX.c,3))
 +G('translate(240,142) rotate(-58) scale(-.92,.92)',kxNo([-5,-38],[-18,-24],[-30,-12],1,KX.c,40,kxWr([[-12,-31],[-24,-18]]))+kxNo([6,-38],[2,-18],[-10,-6],1,KX.c,40,kxWr([[4,-28],[-3,-13]]))+kxRe([-6,-66],[20,-60],[42,-72],KX.c,3)+kxTu(KX.c,{n:0,q:kxWr([[-5,-60],[4,-54],[-3,-48],[7,-63]])})+G('translate(3,-88) rotate(-14)',kxG({m:kxWr([[-2,12],[3,-11],[10,5,1.700]]),h:R(-14,-19,27,6.500,KX.w,kxO(1.600)+' rx="2"')+P('M-12,-19L-22,-30L-15,-31L-6,-19Z',KX.w,kxO(1.500))}))+kxRe([10,-66],[34,-58],[54,-70],KX.c,3,kxWr([[20,-62],[46,-64]])))
 +zwS('Tecuciztecatl',56,34,{m:1})+zwS('Nanahuatzin',240,34,{m:1});
/* stary bóg ognia z paleniskiem na głowie */
KXS[7]=()=>kxTlo('z')+C(150,84,84,frb('kxg',id=>`<radialGradient id="${id}"><stop offset=".1" stop-color="#ffcf5a" stop-opacity=".8"/><stop offset="1" stop-color="#ffcf5a" stop-opacity="0"/></radialGradient>`))
 +kxOg(150,80,.8)+kxP('M100,76H200L190,102H110Z',KX.t)+rep(5,i=>kxOk(118+i*16,88,5))+kxP('M116,102H184L178,110H122Z',KX.r)
 +kxP('M126,110H174C180,120 180,136 172,146H128C120,136 120,120 126,110Z',KX.c)+L('M130,117C136,113 142,114 146,118M154,118C158,114 164,113 170,117M128,128C130,132 134,134 138,134M172,128C170,132 166,134 162,134M130,122h6M164,122h6',KX.k,1.700)+[139,161].map(x=>P(`M${x-7},123C${x-3},118 ${x+3},118 ${x+7},123C${x+3},128 ${x-3},128 ${x-7},123Z`,KX.w,kxO(1.400))+C(x,123,2.200,KX.k)).join('')+P('M147,120L144,132C146,135 154,135 156,132L153,120',KX.c,kxO(1.600))+P('M136,138C142,135 158,135 164,138C158,143 142,143 136,138Z',KX.r,kxO(1.500))+R(141,136.500,4,3,KX.w)+R(156,136.500,4,3,KX.w)+[118,182].map(x=>kxC(x,130,6.500,KX.z)+C(x,130,2.600,KX.r,kxO(1))).join('')
 +kxP('M112,150C122,142 178,142 188,150L192,170H108Z',KX.r)+L('M118,160H182',KX.z,3)+kxP('M92,181C86,170 96,160 112,164C132,168 150,172 158,176L156,182H94Z',KX.c)+kxP('M208,181C214,170 204,160 188,164C168,168 150,172 142,176L144,182H206Z',KX.c)+[[104,162,96],[196,162,-96]].map(([x,y])=>R(x-7,y-6,14,14,KX.c,kxO(1.700)+' rx="6"')).join('')
 +[[36,1],[264,-1]].map(([x,s])=>G(`translate(${x},181) scale(${s},1)`,kxP('M-14,0L-10,-26H12L16,0Z',KX.s)+kxP('M-20,-26H22L18,-40H-16Z',KX.r)+rep(3,i=>kxC(-9+i*10,-33,2.600,KX.w,1.100))+kxOg(1,-40,.52))).join('');
/* łuk pierścienia od r0 do r1, od kąta a do b (stopnie, 0 u góry) */
const kxWy=(r0,r1,a,b)=>{const p=(r,t)=>[f2(r*Math.sin(t*Math.PI/180)),f2(-r*Math.cos(t*Math.PI/180))].join(','),d=b-a>180?1:0;return`M${p(r1,a)}A${r1},${r1} 0 ${d} 1 ${p(r1,b)}L${p(r0,b)}A${r0},${r0} 0 ${d} 0 ${p(r0,a)}Z`};
/* pięć prostych znaków dni, które wracają wokół kamienia */
const KXD=[()=>L('M-2.800,-2.800L2.800,2.800M-2.800,2.800L2.800,-2.800',KX.k,1.300),()=>C(0,0,2.600,KX.r,kxO(1)),()=>L('M-3,1.500Q-1.500,-3 0,0T3,-1.500',KX.k,1.300),()=>P('M0,-3.200L3,2.600H-3Z',KX.t,kxO(1)),()=>L('M-2.600,-2.500H2.600M-2.600,0H2.600M-2.600,2.500H2.600',KX.k,1.100)];
/* Kamień Słońca: twarz, cztery dawne światy, dwadzieścia dni i dwa ogniste węże */
const kxKa=()=>C(0,0,77,KX.k)+C(0,0,75.500,KX.s)
 +[1,-1].map(s=>G(`scale(${s},1)`,rep(11,i=>P(kxWy(63,75,6+i*13.600,19.600+i*13.600),i%2?KX.r:KX.z,kxO(1.300))+G(`rotate(${12.800+i*13.600}) translate(0,-69)`,C(0,0,2.300,KX.w,kxO(1))))+P('M2,-76L8,-86L13,-75Z',KX.t,kxO(1.300))
  +G('translate(21,70) rotate(17)',P('M10,-9C-2,-10 -12,-8 -18,-2C-16,2 -12,3 -8,2L-17,7C-13,12 0,10 10,6Z',KX.r,kxO(1.500))+kxOk(0,-3.500,3.600)+P('M-13,1.500l1.500,4l2,-4Z',KX.w)))).join('')
 +C(0,0,62,KX.z,kxO(1.600))+rep(8,i=>G(`rotate(${i*45})`,P('M-6.500,-49L0,-62L6.500,-49Z',i%2?KX.t:KX.r,kxO(1.400))))+rep(8,i=>G(`rotate(${i*45+22.500})`,C(0,-55,3.300,KX.w,kxO(1.200))+C(0,-55,1.300,KX.r)))
 +C(0,0,49,KX.l,kxO(1.600))+rep(20,i=>P(kxWy(36.500,49,i*18-9,i*18+9),i%2?'#ecd9a6':KX.w,kxO(1.100))+G(`rotate(${i*18}) translate(0,-42.700)`,KXD[i%5]()))
 +C(0,0,36.500,KX.r,kxO(1.600))+[45,135,225,315].map((a,i)=>G(`rotate(${a}) translate(0,-23)`,R(-9,-9,18,18,KX.z,kxO(1.500)+' rx="2.500"')+G(`rotate(${-a})`,[()=>kxCe([[-3,-3,1.400],[3,-3,1.400],[0,2,2],[-4,3,1.200],[4,3,1.200]]),()=>L('M-4,2C-4,-4 3,-5 4,-1C4,2 0,2 0,0',KX.k,1.700),()=>P('M0,-5C3,-1 4,1 4,3A4,4 0 0 1 -4,3C-4,1 -3,-1 0,-5Z',KX.r,kxO(1.100)),()=>L('M-5,-2q2.500,-3 5,0t5,0M-5,3q2.500,-3 5,0t5,0',KX.n,2)][i]()))).join('')
 +[-1,1].map(s=>G(`translate(${s*24},0) scale(${s},1)`,C(0,0,6.500,KX.t,kxO(1.400))+L('M3,-3L8,-5M4,0H9.500M3,3L8,5',KX.w,1.700))).join('')
 +C(0,0,15,KX.z,kxO(1.700))+P('M-14.500,-5C-9,-13 9,-13 14.500,-5C9,-8 -9,-8 -14.500,-5Z',KX.t,kxO(1.100))+[-5.500,5.500].map(x=>C(x,-1.500,2.800,KX.w,kxO(1.100))+C(x,-1.500,1.100,KX.k)).join('')+L('M0,-3V2.500H-2M-5,5.500H5',KX.k,1.300)+P('M-2.500,5.500H2.500L1.800,13L0,16L-1.800,13Z',KX.w,kxO(1.200));
KXS[8]=()=>kxTlo('z')+G('translate(150,101)',kxKa())+zwS('węże',44,42,{m:1,l:'M58,47L88,65'})+zwS('20 dni',32,166,{m:1,l:'M52,151L108,121'})+zwS('światy',262,42,{m:1,l:'M246,47L176,80'});
/* okrągłe obrazki do pytań (200x200): mozaika z turkusu */
const kxTn=(id,s)=>C(100,100,98,KX.k)+G('translate(100,100)',rep(36,i=>P(kxWy(84,96,i*10,i*10+10),['#2c9c90','#48b3a4','#238277'][(i*7)%3],kxO(1.400)))+[0,90,180,270].map(a=>G(`rotate(${a}) translate(0,-90)`,C(0,0,8,KX.r,kxO(2))+C(0,0,3,KX.w,kxO(1.200)))).join(''))+`<clipPath id="kx${id}"><circle cx="100" cy="100" r="82"/></clipPath><g clip-path="url(#kx${id})">${R(0,0,200,200,KX.l)}${s}</g>`+C(100,100,82,'none',kxO(2.600));
const KXT={
 bl:()=>kxTn('a',R(0,0,200,200,'#231c28')+C(100,84,52,frb('kxt',id=>`<radialGradient id="${id}"><stop offset="0" stop-color="#ffc53a" stop-opacity=".75"/><stop offset="1" stop-color="#ffc53a" stop-opacity="0"/></radialGradient>`))+[0,1].map(j=>G(`translate(${j?146:54},122) scale(${j?-1.600:1.600},1.600)`,kxP('M-34,60C-30,34 -16,22 0,22C16,22 26,34 28,60Z',KX.c)+(j?kxJa(-14,40,7,5.500,-20):kxCe([[-14,38,3],[6,40,2.600]]))+kxBg(j)+L('M-9,25C-4,33 7,33 11,26',KX.t,4))).join('')+G('translate(100,66) scale(1.900)',kxSw(0,0))),
 qu:()=>kxTn('b',G('translate(88,122) scale(2.150)',kxP('M-34,60C-30,34 -16,22 0,22C16,22 26,34 28,60Z','#4a3a34')+kxMu(0,34,1.100)+kxQg())),
 te:()=>kxTn('c',G('translate(92,112) scale(2.250)',kxP('M-34,60C-30,34 -16,22 0,22C16,22 26,34 28,60Z','#3a2f33')+L('M-9,25C-4,33 7,33 11,26',KX.t,4)+kxTg())),
 na:()=>kxTn('d',rep(16,i=>G(`rotate(${i*22.500} 100 100)`,P(i%2?'M91,28L100,14L109,28Z':'M86,32L100,2L114,32Z',i%2?KX.t:KX.r,kxO(2))))+C(100,100,70,KX.z,kxO(2.600))+`<clipPath id="kxe"><circle cx="100" cy="100" r="68.500"/></clipPath><g clip-path="url(#kxe)">`+G('translate(92,108) scale(1.950)',kxP('M-34,60C-30,34 -16,22 0,22C16,22 26,34 28,60Z',KX.c)+kxWr([[-14,34],[-4,31]])+kxG({m:kxWr([[-2,12],[3,-11],[10,5,1.700],[-6,-6]]),h:R(-14,-19,27,6.500,KX.w,kxO(1.600)+' rx="2"')+P('M-12,-19L-22,-30L-15,-31L-6,-19Z',KX.w,kxO(1.500))}))+'</g>')};
/* zwój Mezoameryki: teksty idą razem z ruchami planszy (kolejność jak kroki rozdziału), potem pytania ognia i Kamień Słońca */
CH[2].zw={ci:.32,pas:i=>kxTlo('zzxxzzzzz'[i]),n:[12,13,14,164,43,16,17,null,27],o:i=>KXS[i](),
 i:()=>{if(S.m)return 8;const k=lv().steps.findIndex(s=>!s.done(S.f));return k<0?6:k},
 t:[
 ['Za głośny mecz','Bliźniacy Hunahpu i Xbalanque grali w piłkę tak głośno, że panowie podziemi wezwali ich do siebie. Ciężką kauczukową piłkę odbijano głównie biodrami.','W murze jest pół obręczy, a na tkaninie druga połowa. Złóż z nich koło.'],
 ['Ludzie z kukurydzy','Bogowie próbowali trzy razy. Ludzie z błota się rozpadali, a ci z drewna nie mieli serca ani pamięci. Udali się dopiero ludzie z kukurydzy.','Ścieżka z pola kukurydzy prowadzi na schody. Znajdziesz je na tkaninie.'],
 ['Kości z krainy zmarłych','Quetzalcoatl zszedł po kości dawnych ludzi, żeby zrobić z nich nowych. Spłoszyły go przepiórki, upadł i kości pękły. Dlatego ludzie są różnego wzrostu.','Schody na tkaninie urywają się u góry. Postaw nad nimi szczyt piramidy.'],
 ['Dom Ciemności','Panowie podziemi kazali bliźniakom palić cygara całą noc i oddać je rano w całości. Chłopcy przyczepili do nich świetliki i strażnicy dali się nabrać.','Drugi jaguar leży na ołtarzu na szczycie piramidy. Zdejmij jego maskę.'],
 ['Cztery Jaguar','Słońcem pierwszego świata był Tezcatlipoca, a na ziemi żyli olbrzymi. Quetzalcoatl strącił go z nieba maczugą i wtedy jaguary pożarły olbrzymów.','Maska nie ma oczu. Przyłóż ją do dwóch jasnych gwiazd nad polem kukurydzy.'],
 ['Cyfry Majów','Majowie zapisywali liczby trzema znakami: kropka to jeden, kreska to pięć, a muszla to zero. Liczyli dwudziestkami, a nie dziesiątkami.','Policz czerwone kwiaty, kolby i kropki na czole jaguara. Wpisz je na steli.'],
 ['Dwaj bogowie i ogień','Ktoś musiał skoczyć w ogień, żeby zostać nowym słońcem. Bogaty Tecuciztecatl cofnął się cztery razy, a biedny i chory Nanahuatzin skoczył od razu.','Pierzasty Wąż wychodzi ze steli w prawo. Nad piramidą czeka na niego pusty kształt.'],
 ['Ogień pyta','Ogień wraca do tego, kto zna jego opowieści. Wskaż na planszy, o kim mowa. Jeśli nie pamiętasz, cofnij się do wcześniejszych obrazków.',''],
 ['Kamień Słońca','Aztecka tarcza ma ponad trzy i pół metra średnicy i waży ponad 20 ton. W środku jest twarz boga, a wokół niej cztery dawne światy i dwadzieścia znaków dni.','']],
 pyt:{i:7,n:3,s:[3,2,4,6],k:'Ogień daje się zabrać.',o:[
  ['Bliźniacy',KXT.bl,'To Hunahpu i Xbalanque. Na końcach cygar siedziały świetliki.'],
  ['Quetzalcoatl',KXT.qu,'To Quetzalcoatl. Tutaj jest bogiem wiatru i nosi maskę z dziobem.'],
  ['Tezcatlipoca',KXT.te,'To Tezcatlipoca. Na czole ma dymiące lustro.'],
  ['Nanahuatzin',KXT.na,'To Nanahuatzin. Teraz świeci na niebie.']],
  q:[['Kto udawał, że pali cygara?',0],['Kto zszedł po kości do krainy zmarłych?',1],['Kto był słońcem pierwszego świata?',2],['Kto skoczył w ogień i został słońcem?',3]]}};
