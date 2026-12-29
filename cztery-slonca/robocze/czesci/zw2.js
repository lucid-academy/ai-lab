/* ================= ZWÓJ, PÓŁNOC: sceny z mitów na jednym pasie haftowanej tkaniny ================= */
/* lniane tło i wełna farbowana marzanną, urzetem i rezedą, jak na wikińskich tkaninach z Överhogdal i Osebergu. Skóra to goły len, a kontur jest szyty ściegiem.
   Scena ma 300x200, ziemia leży na y=181, ludzie mają około 120 jednostek wysokości */
const TP={l:'#ecdcb8',k:'#23203c',r:'#b5382b',z:'#e0a22c',n:'#33629c',g:'#4d7f4c',s:'#7d8298',b:'#8d5a33',w:'#f8f1dd',m:'#8dbbd0',c:'#3a3350'};
/* wełna kładziona nitka przy nitce i przyszyta w poprzek; a: kierunek nitek */
const tpW=(c,a=0)=>frb('tpw'+c+a,id=>`<pattern id="${id}" width="2.5" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(${a})"><rect width="2.5" height="10" fill="${c}"/><path d="M.4,0V10" stroke="${ton(c,-.075)}" stroke-width=".8"/><path d="M0,5H2.500" stroke="${ton(c,.1)}" stroke-width="1" opacity=".75"/></pattern>`);
const tpO=(q=1.7,c=TP.k)=>`stroke="${c}" stroke-width="${q}" stroke-linejoin="round" stroke-dasharray="5 .8"`;
const tpP=(d,c,a=0,q=1.7)=>P(d,c===TP.l?c:tpW(c,a),tpO(q));
/* linia szyta ściegiem */
const tpL=(d,c=TP.k,q=1.7)=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${q}" stroke-linejoin="round" stroke-dasharray="5 .8"/>`;
/* noga od biodra H przez kolano K do kostki A, d: w którą stronę patrzy stopa, r: o ile jest zadarta; na łydce owijacze */
const tpNo=(H,K,A,d=1,c=TP.n,r=0)=>{const q=t=>zwM(K,A,t),u=[-(A[1]-K[1]),A[0]-K[0]],m=Math.hypot(...u)||1,b=(t,w)=>`M${[0,1].map(i=>f2(q(t)[i]-u[i]/m*w))}L${[0,1].map(i=>f2(q(t+.1)[i]+u[i]/m*w))}`;
 return tpP(zwL([H,zwM(H,K,.5),K,q(.35),A],[8.6,8.2,5.8,6,3.6]),c,Math.round(Math.atan2(K[0]-H[0],K[1]-H[1])*-57))+tpL([.22,.42,.62].map(t=>b(t,5)).join(''),TP.w,1.3)
 +G(`translate(${A}) rotate(${r}) scale(${d},1)`,P('M-4.4,-4.4C-6.4,0 -6.2,4 -5,5.4H11.500C17,5.4 19,2.6 16.5,1C11,.6 6.4,-1.4 4.2,-4.6Z',TP.b,tpO(1.4)))};
/* ręka w rękawie od barku S przez łokieć E do nadgarstka W; f: 0 pięść, 1 otwarta dłoń, 2 bez dłoni */
const tpRe=(S,E,W,c=TP.r,f=0)=>{const a=Math.atan2(W[1]-E[1],W[0]-E[0])*57.3;return(f===2?'':G(`translate(${W}) rotate(${f2(a)})`,P(f?'M-2,-3C3,-5 6,-5 9,-4.4L16.500,-4.6C17.6,-3.4 16.6,-2.4 11.4,-1.8L17.6,-.8C18.2,.6 17,1.2 11.4,1L16,2.8C16,4.2 14.4,4.2 9.4,3.2L6,6.4C4.4,6.4 4,5 4.8,3.6C2,3.8 0,3.6 -2,3Z':'M-2,-3.2C2,-5.6 8.4,-5.4 9.6,-1.8C10.4,2 8,5.2 3.4,5.2C1,5 -.8,4 -2,3Z',TP.l,tpO(1.4))))
 +tpP(zwL([S,zwM(S,E,.45),E,zwM(E,W,.4),W],[7.6,6.8,5.2,4.8,3.9]),c,Math.round(a/2))+G(`translate(${W}) rotate(${f2(a)})`,R(-5,-4.6,4.6,9.2,TP.z,tpO(1.1)))};
/* tunika do kolan z pasem i haftowanym brzegiem; peleryna spięta na ramieniu */
const tpTu=(c=TP.r,p=TP.z,k=1)=>tpP(`M-10,-93C-4,-98 7,-98 12,-92L14,-60L${20*k},-32C8,-26 -9,-26 ${-20*k},-32L-13,-60Z`,c,2)+tpP(`M${-18.6*k},-37L${-20*k},-32C-9,-26 8,-26 ${20*k},-32L${18.4*k},-37C8,-31 -8,-31 ${-18.6*k},-37Z`,p,0,1.2)+tpL('M-6,-54L-9,-38M1,-54V-36M8,-54L11,-38',TP.k,1.1)+P('M-13.600,-63.500C-5,-60 7,-60 14.4,-63.5L14.6,-57C6,-54 -6,-54 -13.8,-57Z',TP.b,tpO(1.3))+R(-2,-62,6,7,TP.z,tpO(1));
const tpPe=(c=TP.n,l=1)=>tpP(`M9,-94C-6,-100 -18,-92 -23,-70C-27,-50 -30,-30 ${-34*l},-12C-26,-6 -14,-6 -7,-10C-9,-40 -4,-68 11,-86Z`,c,6)+tpL(`M-14,-84C-20,-60 -22,-34 -25,-12M-4,-86C-12,-62 -14,-36 -15,-10`,ton(c,-.16),1.2);
/* głowa z profilu, patrzy w prawo, środek w (0,0). w: włosy, b: broda, o: 0 oko otwarte, 1 zamknięte, 2 blizna zamiast oka, dl: długie włosy */
const tpG=(o={})=>{const w=o.w||TP.z;return(o.dl?tpP('M-6,-14C-18,-12 -20,2 -20,14C-20,26 -24,32 -26,38C-16,42 -6,38 -3,28L-2,4Z',w,8):'')
 +P('M-7,-9C-3,-13 5,-13 8,-9L9.4,-5L14.8,2C15.4,3.8 13.6,4.6 11.2,4.6L12.4,7.2L10.4,8.4L11,11.200C10,14.8 5,15.600 1.4,14.4L2,23H-9L-9,6Z',TP.l,tpO(1.5))
 +(o.o?tpL(o.o===2?'M3.4,-2.6Q7,0 10.6,-2.8M6.4,-8L8,3.600':'M3.2,-2.8Q7,.4 10.8,-2.8',TP.k,1.5):P('M3,-2.4C5.4,-5.4 9,-5 10.8,-2.600C8.4,.2 5,.2 3,-2.4Z','#fff',`stroke="${TP.k}" stroke-width="1.2"`)+C(7.6,-2.6,1.7,TP.k))+(o.b||o.br?'':L('M11.4,8H7.4',TP.k,1.3))+L('M1.8,-6.8Q6.4,-9.6 11,-6.6',TP.k,1.5)
 +(o.b?tpP(o.bk?'M-6,5C-2,8.6 3,8 6.4,6.4C9.400,5.600 12.8,5.800 13,8.200C14,14 11,19 6.4,22C0,21 -6,15 -7,7Z':'M-6,5C-2,8.6 3,8 6.4,6.4C9.4,5.6 12.8,5.8 13,8.2C14,16 11,27 5,36C-2,30 -8,18 -7,7Z',o.b,4)+L('M11.8,9.4H7.400',TP.k,1.2):'')
 +tpP('M9.6,-8.6C7,-17.6 -6,-19 -12.4,-11.6C-17.4,-4.6 -16.4,5 -12.6,11C-9.6,13.600 -6.2,11.4 -6,7.600L-5,-1C-.6,-2.2 5.600,-4.8 9.600,-8.600Z',w,30)+(o.h||'')};
const tpHat=(c=TP.n)=>tpP('M-11,-9C-10,-22 -3,-29 2,-28C7,-26 9,-17 10,-9Z',c,0)+tpP('M-24,-4C-12,-12 10,-14 24,-7C16,-3.600 -8,-3 -24,-4Z',c,90);
/* splot lnu */
const tpLn=()=>frb('tpl',id=>`<pattern id="${id}" width="3" height="3" patternUnits="userSpaceOnUse"><path d="M0,.75H3M.75,0V3" stroke="#b99a62" stroke-width=".5" opacity=".3"/><path d="M0,2.250H3M2.250,0V3" stroke="#fff6dc" stroke-width=".6" opacity=".4"/></pattern>`);
/* pasy u góry i u dołu: k trójkąty, f fale, w warkocz */
const tpTlo=(d='k')=>R(0,0,300,200,TP.l)+R(0,0,300,200,tpLn())
 +R(0,0,300,16,tpW(TP.r,90))+rep(15,i=>P(`M${i*20},15.500L${i*20+10},1.500L${i*20+20},15.500Z`,tpW([TP.z,TP.w,TP.n][i%3],0)))+L('M0,16.600H300',TP.k,1.6)
 +R(0,182,300,18,tpW(d==='f'?TP.n:TP.r,90))+(d==='f'?[186.5,191.5,196.5].map((y,j)=>`<path d="M-10,${y}${rep(16,()=>'q5,-4 10,0t10,0')}" fill="none" stroke="${[TP.m,TP.w,TP.m][j]}" stroke-width="1.8"/>`).join(''):d==='w'?rep(13,i=>`<path d="M${i*24-6},196C${i*24+4},196 ${i*24+8},186 ${i*24+18},186" fill="none" stroke="${TP.w}" stroke-width="4"/>`)+rep(13,i=>`<path d="M${i*24-6},186C${i*24+4},186 ${i*24+8},196 ${i*24+18},196" fill="none" stroke="${TP.r}" stroke-width="6.500"/><path d="M${i*24-6},186C${i*24+4},186 ${i*24+8},196 ${i*24+18},196" fill="none" stroke="${TP.z}" stroke-width="4"/>`):rep(15,i=>P(`M${i*20},183.500L${i*20+10},198.500L${i*20+20},183.500Z`,tpW([TP.n,TP.z,TP.g][i%3],0))))+L('M0,182H300',TP.k,1.6);
/* okręt z żaglem w pasy: stoi na (0,0), dziób z prawej; zał: głowy na pokładzie */
const tpOkr=(zal='')=>L('M0,-22V-131',TP.k,6.4)+L('M0,-22V-131',TP.b,4)+zal
 +rep(7,i=>{const x=i*13-46,f=t=>x+(t?Math.sin((i-3)/3*1.2)*3:0);return P(`M${x},-126L${x+13},-126C${x+17},-104 ${x+17},-82 ${x+12},-64L${x-1},-64C${x+4},-82 ${x+4},-104 ${x},-126Z`,tpW(i%2?TP.w:TP.r,0))})+tpL('M-46,-126C-42,-104 -42,-82 -47,-64C-16,-70 16,-70 44,-64C49,-82 49,-104 45,-126Z')+L('M-52,-127H51',TP.k,5)+L('M-52,-127H51',TP.b,2.8)
 +L('M-50,-127L-74,-44M50,-127L74,-46M-47,-64L-62,-34M44,-64L62,-36',TP.k,1.1)
 /* rufa zwinięta w ślimaka i smocza głowa na dziobie */
 +tpP('M-84,-54C-94,-62 -96,-78 -84,-82C-74,-84 -68,-74 -74,-68C-78,-64 -84,-68 -82,-72C-88,-68 -84,-60 -77,-60L-74,-42L-88,-38Z',TP.z,0)
 +tpP('M76,-42C70,-60 72,-78 86,-84C92,-87 98,-85 102,-82L114,-80C117,-77 115,-74 111,-74L99,-73L112,-67C112,-63 108,-62 104,-63L94,-64C90,-60 90,-50 92,-38Z',TP.z,0)+C(92,-77,2.3,TP.w,tpO(1.2))+tpL('M80,-84C74,-90 72,-96 76,-100C80,-96 84,-92 88,-86',TP.r,2.6)
 +tpP('M-88,-42C-82,-26 -70,-18 -54,-16H58C74,-18 86,-28 92,-42C92,-14 78,3 54,6H-52C-76,3 -90,-14 -88,-42Z',TP.b,88)+tpL('M-85,-24C-76,-10 -64,-6 -52,-5H54C68,-7 80,-14 88,-26',TP.k,1.2)
 +rep(7,i=>G(`translate(${i*17-51},-16)`,C(0,0,8.4,tpW([TP.z,TP.n,TP.w,TP.r,TP.g,TP.z,TP.n][i],i*40),tpO(1.4))+(i%2?L('M-7.4,0H7.4M0,-7.4V7.4',TP.k,1.2):C(0,0,4.6,'none',`stroke="${TP.k}" stroke-width="1.1"`))+C(0,0,2.2,TP.w,`stroke="${TP.k}" stroke-width="1"`)));
const tpWi=(x,y,s=1)=>G(`translate(${x},${y}) scale(${s})`,tpL('M-26,2C-10,-6 4,4 16,-2C26,-8 22,-20 13,-18C7,-16 8,-8 14,-8M-22,12C-8,6 8,14 22,8',TP.n,2.2));
const TPS=[];
/* okręt Frejra: na wodzie mieszczą się w nim wszyscy bogowie, a na brzegu daje się złożyć jak chusta */
TPS[0]=()=>{const g=(x,o,y=-34)=>G(`translate(${x},${y}) scale(.66)`,P('M-17,34C-16,18 -8,14 2,14C12,14 18,20 18,34Z',tpW(o.c),tpO(1.8))+tpG(o));
 return tpTlo('f')+tpWi(26,64)+tpWi(20,104,.8)
 +G('translate(98,167) scale(.9)',tpOkr(g(-50,{c:TP.g,w:TP.z,dl:1})+g(-26,{c:TP.s,w:TP.w,b:TP.w,o:2,h:tpHat()})+g(20,{c:TP.z,w:TP.r,b:TP.r})+g(44,{c:TP.r,w:TP.b,b:TP.b,bk:1})))+P(`M7,182C1,176 2,166 10,163${rep(11,()=>'q5,-5 10,0t10,0')}V182Z`,tpW(TP.n,90))+rep(3,j=>`<path d="M${[10,6,8][j]},${163+j*6}${rep(11,()=>'q5,-5 10,0t10,0')}" fill="none" stroke="${j%2?TP.w:TP.m}" stroke-width="1.800" stroke-linecap="round"/>`)
 +tpP('M212,183C214,172 222,168 238,167.500C258,166 278,166 287,171C293,174.500 296,179 297,183Z',TP.g,90)
 +G('translate(266,170) scale(-.98,.98)',tpPe(TP.g)+tpNo([-4,-40],[-10,-22],[-13,-6])+tpNo([5,-40],[11,-22],[12,-6])+tpRe([-6,-88],[12,-66],[36,-66],TP.z,1)+tpTu(TP.z,TP.r)+G('translate(4,-108)',tpG({w:TP.z,b:TP.z,bk:1,h:P('M-13,-11C-6,-17 4,-16 10,-9L9,-6C2,-12 -6,-12 -13,-7Z',TP.r,tpO(1.2))}))
  /* złożony okręt: kostka z żagla w pasy, z której wystaje smocza głowa */
  +G('translate(43,-74)',tpP('M-13,-3H15V11H-13Z',TP.w,0)+[-9,-1,7].map(x=>R(x,-2.4,4,12.800,TP.r)).join('')+tpL('M-13,-3H15V11H-13ZM-13,4H15')+G('translate(6,-3) scale(.34) translate(-84,46)',tpP('M76,-42C70,-60 72,-78 86,-84C92,-87 98,-85 102,-82L114,-80C117,-77 115,-74 111,-74L99,-73L112,-67C112,-63 108,-62 104,-63L94,-64C90,-60 90,-50 92,-38Z',TP.z,0,4)+C(92,-77,3,TP.k)))
  +tpRe([10,-88],[24,-64],[46,-60],TP.z,1))
 +zwS('Skidbladnir',98,37)+zwS('Frejr',262,37)};
/* kruk: stoi na (0,0), patrzy w prawo */
const tpKr=()=>L('M-3,-2V3M3,-2V3',TP.k,1.6)+tpP('M-25,5C-18,-3 -12,-12 -6,-19C-1,-27 8,-30 13.500,-24.500L25,-20L13.6,-17C13,-7 6,-1 -4,-1L-14,1Z',TP.c,20)+tpL('M-17,0C-10,-6 -4,-10 4,-13M-12,1C-6,-3 0,-6 6,-9',TP.m,1.2)+C(9.6,-22,1.7,TP.z);
/* gałąź albo korzeń wzdłuż punktów p; w to pół szerokości */
const tpGa=(p,w,c=TP.b)=>tpP(zwL(p,w),c,Math.round(Math.atan2(p[p.length-1][0]-p[0][0],p[p.length-1][1]-p[0][1])*-57.3));
const tpLi=(x,y,r,s=1,c=TP.g)=>G(`translate(${x},${y}) rotate(${r}) scale(${s})`,tpP('M0,0C-6,-5 -6,-14 0,-20C6,-14 6,-5 0,0Z',c,0,1.3)+tpL('M0,-1V-14',TP.k,1));
/* runa nr i jak haftowany znak */
const tpRu=(i,x,y,s=1,c=TP.r)=>G(`translate(${x},${y}) scale(${s})`,L(['M-3,8V-8M-3,-7L4,-2M-3,-1L4,4','M-4,8V-8L4,-1V8','M-3,8V-8M-3,-4L4,0L-3,4','M-3,8V-8L4,-4L-3,0L4,8','M3,-8L-3,0L3,8','M-4,8V-8M4,8V-8M-4,-2L4,2','M0,8V-8M-4,-4L0,-8L4,-4','M0,8V-8M-4,-3L4,3','M-4,-8L4,8M4,-8L-4,8'][i%9],c,2.6));
/* Odyn dziewięć nocy wisi na jesionie i sięga po runy */
TPS[1]=()=>tpTlo('k')+rep(9,i=>G(`translate(${88+i*15.500},30) scale(.8)`,P('M3,-6.500A7,7 0 1 0 3,6.500A5.600,5.600 0 1 1 3,-6.500Z',tpW(TP.z,0),tpO(1.2))))
 +tpGa([[84,104],[62,88],[36,81],[2,84]],[8,6,4.500,2.500])+tpGa([[104,100],[130,80],[176,71],[232,74],[298,72]],[10,8,6.6,5,2.800])+tpGa([[92,98],[88,74],[76,58],[72,50]],[8,6,4,2])+tpGa([[98,98],[104,74],[116,60],[124,50]],[8,6,4,2])
 +tpP('M78,184C70,184 52,184 36,190L30,182C46,176 64,170 72,154C78,136 76,118 78,96C86,90 104,90 112,98C112,118 112,140 120,154C130,168 148,174 166,180L160,190C142,184 128,184 116,184Z',TP.b,2)+tpL('M88,104C86,124 88,146 84,168M99,102C99,126 99,148 101,176M107,112C106,130 108,144 113,158',TP.k,1.2)
 +[[58,85,-30],[42,80,-12],[20,81,-20],[76,56,-34],[70,52,-70],[90,76,-58],[118,58,24],[126,52,56],[106,70,40],[140,76,-8],[156,73,14],[208,73,-10],[226,74,16],[250,74,-6],[30,85,190],[52,87,206],[150,77,168],[238,77,176]].map(([x,y,r])=>tpLi(x,y,r,.74)).join('')
 +G('translate(33,77)',tpKr())+G('translate(272,70) scale(-1,1)',tpKr())
 /* lina, włócznia i Odyn zgięty w pół; pas jest w (0,0) */
 +G('translate(182,108)',L('M0,-2V-36',TP.k,4.400)+`<path d="M0,-2V-36" stroke="${TP.w}" stroke-width="2.400" fill="none" stroke-dasharray="3 1.400"/>`
  +L('M38,-30L10,40',TP.k,4.200)+L('M38,-30L10,40',TP.b,2.4)+tpP('M7,34L15.500,37.4L6,53L2,45Z',TP.w,0,1.300)
  +tpNo([-4,2],[-30,8],[-45,28],-1,TP.n,-24)+tpNo([-4,8],[-20,26],[-29,48],-1,TP.n,-20)
  +tpRe([42,8],[64,30],[74,54],TP.s,1)+tpP('M-3,-9C-16,-10 -26,-5 -34,3C-30,16 -21,27 -9,33C-3,25 3,17 6,9Z',TP.s,60)+tpP('M-31.400,.6L-34,3C-30,16 -21,27 -9,33L-5.600,28.400C-16,22 -24,13 -28,-1.600Z',TP.w,60,1.200)
  +tpP('M-3,-9L30,-6C42,-5 49,4 46,14C42,21 33,22 26,20L6,9Z',TP.s,-66)+L('M-3,-9L6,9',TP.k,7)+L('M-3,-9L6,9',TP.b,4.600)
  +tpP('M50,20C50,32 50,44 57,56C65,46 68,34 66,24Z',TP.w,4)+G('translate(62,7) rotate(36)',tpG({w:TP.w,o:2,br:1}))+tpRe([33,8],[28,34],[34,56],TP.s,1))
 +[[0,201,172],[4,184,172],[2,236,173],[5,277,169],[7,291,173]].map(([i,x,y])=>tpRu(i,x,y,.8)).join('')
 +zwS('Hugin',30,38)+zwS('Munin',268,33)+zwS('Odyn',274,96)+zwS('runy',276,152,{m:1});
/* wilk: stoi na (0,0), patrzy w prawo; o.m: paszcza otwarta, o.c: barwa, o.s: siedzi */
const tpVi=(o={})=>{const c=o.c||TP.s,d=ton(c,-.13),e=tpO(1.7);return tpP(zwL([[-44,-52],[-62,-52],[-74,-36],[-72,-18],[-78,-8]],[5,7,8,6,1.500]),d,30)
 +tpP(zwL([[-30,-40],[-22,-22],[-30,-14],[-26,-3]],[11,6,4,3.600]),d,0)+tpP('M-30,-5H-18C-15,-4 -14,0 -16,0H-31Z',d)+tpP(zwL([[34,-42],[36,-22],[33,-4]],[8,5,4]),d,0)+tpP('M29,-5H41C44,-4 45,0 43,0H28Z',d)
 +tpP('M-48,-50C-46,-64 -30,-68 -12,-65C6,-64 14,-66 26,-74L44,-62C44,-46 38,-34 26,-28C8,-22 -10,-26 -24,-28C-38,-28 -50,-36 -48,-50Z',c,82)
 +tpP(zwL([[-38,-44],[-30,-26],[-42,-15],[-38,-3]],[13,7,4.500,3.800]),c,8)+tpP('M-43,-5H-30C-27,-4 -26,0 -28,0H-44Z',c)+tpP(zwL([[24,-42],[22,-22],[21,-4]],[9,5.400,4.200]),c,0)+tpP('M16,-5H29C32,-4 33,0 31,0H15Z',c)
 /* szyja z kryzą i głowa */
 +tpP('M14,-66C20,-82 32,-92 46,-96L58,-74C56,-58 46,-46 34,-40C22,-44 14,-54 14,-66Z',c,40)+tpL('M20,-60l8,8M24,-70l10,10M31,-80l11,11M28,-50l7,4',TP.k,1.2)
 +(o.m?P('M48,-80L92,-86C90,-80 89,-76 89,-71L60,-60C52,-62 48,-70 48,-80Z',TP.r,tpO(1.2))+P('M56,-68C64,-75 78,-76 86,-80C89,-76 84,-71 78,-70C70,-68 62,-66 56,-68Z','#e78a72',tpO(.9))+tpP('M46,-72C54,-66 62,-64 70,-66L88,-70C92,-70 93,-66 90,-64L62,-56C54,-54 46,-58 42,-64Z',c,86)+P('M66,-65l2.500,-6l3,5.400ZM75,-67l2.500,-6l3,5.400ZM83,-69l2,-5l2.400,4.200Z',TP.w,tpO(.9))
   +tpP('M36,-92C42,-101 54,-105 64,-102L96,-94C100,-92 100,-87 97,-86L64,-82C54,-80 44,-78 38,-82Z',c,80)+P('M68,-83l3,7l3,-7.600ZM77,-84l3,7l3,-7.600ZM86,-85.400l3,7.400l3,-8Z',TP.w,tpO(.9)):tpP('M36,-92C42,-101 54,-105 64,-102L94,-92C99,-90 99,-83 94,-82L64,-74C54,-72 42,-74 38,-82Z',c,80)+tpL('M94,-86L70,-83',TP.k,1.4)+P('M76,-84l2.500,5l2.500,-6ZM85,-85l2.400,5l2.400,-6Z',TP.w,tpO(.8)))
 +C(o.m?95:93.500,o.m?-92:-90,3,TP.k)+tpP('M42,-96L36,-116L52,-103Z',c,0,1.500)+tpP('M50,-100L50,-119L62,-102Z',c,0,1.500)+P('M59,-96C63,-99 68,-98 70,-95C66,-92.600 62,-93 59,-96Z',TP.z,tpO(1.1))+C(65.500,-95.600,1.6,TP.k)};
/* łańcuch wzdłuż punktów */
const tpLa=(p,r=0)=>p.map(([x,y,a],i)=>G(`translate(${x},${y}) rotate(${a})`,i%2?L('M-5,0H5',TP.k,4.6)+L('M-4.600,0H4.600',TP.w,2.2):EL(0,0,6,3.9,'none',`stroke="${TP.k}" stroke-width="4.200"`)+EL(0,0,6,3.9,'none',`stroke="${TP.w}" stroke-width="2"`))).join('');
/* studnia Mimira w przekroju: na dnie leży oko */
TPS[2]=()=>tpTlo('k')
 +tpGa([[146,24],[128,54],[118,74],[122,92]],[9,6,3.800,1.500])+tpGa([[154,28],[178,58],[186,78],[180,94]],[9,6,3.800,1.500])+tpGa([[150,10],[148,40],[156,66],[150,92],[156,124]],[17,12,9,5.500,2])+tpL('M146,18C142,36 150,56 150,74M156,20C156,40 162,54 160,70',TP.k,1.2)
 +R(110,117,80,65,tpW(TP.n,90))+[121,130,170,178].map((y,j)=>`<path d="M110,${y}q5,-4 10,0t10,0t10,0t10,0t10,0t10,0t10,0t10,0" fill="none" stroke="${j%2?TP.m:TP.w}" stroke-width="1.8"/>`).join('')
 +C(150,151,19,frb('tpo',id=>`<radialGradient id="${id}"><stop offset=".3" stop-color="#ffe9a0" stop-opacity=".9"/><stop offset="1" stop-color="#ffe9a0" stop-opacity="0"/></radialGradient>`))+P('M132,151C140,140 160,140 168,151C160,162 140,162 132,151Z',TP.w,tpO(1.8))+C(150,151,7.4,TP.n,tpO(1.3))+C(150,151,3.2,TP.k)+C(152.600,148.600,1.6,'#fff')
 +[0,1,2,3].map(j=>[0,1].map(k=>[0,1].map(i=>{const x=(k?186:94)+(j%2?(i?9:0):(i?5:-1)),w=j%2?(i?7:9):(i?11:6);return R(f2(x),118+j*16,w,16,tpW(['#a9a4b2','#8f8b9c','#bdb7c2'][(i+j+k)%3],0),tpO(1.2)+' rx="2"')}).join('')).join('')).join('')
 +tpP('M88,110H114V119H88ZM186,110H212V119H186Z',TP.s,90)
 +G('translate(50,181)',tpP('M-13,-90C-6,-98 8,-98 14,-90L18,-60L27,-3C14,2 -14,2 -27,-3L-18,-60Z',TP.g,2)+tpP('M-26,-9L-27,-3C-14,2 14,2 27,-3L26,-9C14,-4 -14,-4 -26,-9Z',TP.z,90,1.2)+tpL('M-8,-54L-13,-12M2,-54V-9M11,-54L15,-12',TP.k,1.1)+tpP('M-17,-62C-6,-58 8,-58 18,-62L19,-55C8,-51 -7,-51 -18,-55Z',TP.b,90,1.300)
  +tpRe([10,-88],[30,-74],[52,-66],TP.g,1)+G('translate(4,-108)',tpG({w:TP.w,b:TP.w})))
 +G('translate(248,181) scale(-1,1)',tpPe(TP.n)+tpNo([-4,-40],[-10,-22],[-14,-6])+tpNo([5,-40],[12,-22],[14,-6])+tpTu(TP.r,TP.z)
  +G('translate(3,-106) rotate(-16)',tpG({b:TP.w,w:TP.w,o:2,h:tpHat()}))+tpP('M17,-107C24,-104 34,-108 41,-118C44,-124 45,-130 44,-136C40,-126 34,-120 26,-118L12,-117Z',TP.z,20)+tpL('M17,-107L12,-117M27,-107L22,-118',TP.k,2)+tpRe([10,-88],[30,-84],[30,-104],TP.r,0))
 +zwS('Mimir',46,37)+zwS('Odyn',250,37)+zwS('oko',150,178.500,{m:'j'});
/* wstęga Gleipnir: jedwabna, w ukośne paski */
const tpWs=(d,w=4.4)=>`<path d="${d}" fill="none" stroke="${TP.k}" stroke-width="${w+2.2}" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="#fff0c0" stroke-width="${w}" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="${TP.r}" stroke-width="${w}" stroke-dasharray="3.600 4.400" stroke-linejoin="round"/>`;
/* krasnolud: ta sama postać, ale niska i z dużą głową */
const tpKs=(c,o,r='')=>G('scale(.62)',tpNo([-5,-40],[-10,-22],[-12,-6],1,TP.b)+tpNo([6,-40],[11,-22],[12,-6],1,TP.b)+(r[0]||'')+G('scale(1.2,1)',tpTu(c,TP.w)+tpP('M-4,-57H13L14,-36C8,-33 0,-33 -5,-36Z',TP.b,0,1.300))+G('translate(4,-106) scale(1.42)',tpG(o))+(r[1]||''));
const tpKap=c=>tpP('M-15,-6C-14,-20 -9,-29 -4,-36C5,-28 11,-18 11,-6Z',c,0)+tpP('M-16,-10C-7,-15 4,-15 12,-10L12,-4C4,-9 -7,-9 -16,-4Z',TP.b,90,1.300);
/* sześć składników wstęgi, każdy na łatce o promieniu 17 */
const TPK=[
 ()=>EL(0,5.500,7,5.500,TP.k)+[[-8.500,-1.500],[-3.200,-7],[3.200,-7],[8.500,-1.500]].map(([x,y])=>EL(x,y,2.600,3.500,TP.k)).join(''),
 ()=>tpP('M-8,-5C-9,-15 9,-15 8,-5L10,10L5,8L-5,8L-10,10Z',TP.z,0,1.2)+P('M-6,-5C-6,-10 6,-10 6,-5V1C5,6 -5,6 -6,1Z',TP.l,tpO(1.1))+tpP('M-6,0C-3,2 3,2 6,0C7,7 4,13 0,16C-4,13 -7,7 -6,0Z',TP.b,0,1.2)+C(-2.600,-3.500,1,TP.k)+C(2.600,-3.500,1,TP.k)+L('M-2,2.500H2',TP.w,1.2),
 ()=>tpL('M-6,3C-8,8 -5,10 -8,14M0,3C2,8 -2,10 1,15M6,3C5,8 9,9 7,14',TP.b,2.4)+tpP('M-14,4L-4,-12L1,-5L5,-9L14,4Z',TP.s,0,1.300)+P('M-4,-12L-8,-5.500L-4.500,-7L-2,-4.500L0,-6.500Z',TP.w),
 ()=>tpP('M-9,-6A4.500,4.500 0 1 1 -3,-10C-1,-11 1,-11 3,-10A4.500,4.500 0 1 1 9,-6C12,2 9,10 0,11C-9,10 -12,2 -9,-6Z',TP.b,0,1.300)+EL(0,4,5,4,TP.l,tpO(1))+C(0,2,1.900,TP.k)+C(-4.500,-3,1.300,TP.k)+C(4.500,-3,1.300,TP.k)+L('M0,3.500V6',TP.k,1),
 ()=>tpP('M-14,2C-8,-7 2,-6 7,1L13,-4V9L7,4C2,10 -8,10 -14,2Z',TP.n,90,1.300)+C(-8.500,.5,1.400,TP.w)+[[-11,-6,1.800],[-6,-10,2.400],[-12,-12,1.600]].map(([x,y,r])=>C(x,y,r,'none',`stroke="${TP.n}" stroke-width="1.4"`)).join(''),
 ()=>tpP('M-13,10C-13,-2 -7,-10 1,-10C5,-10 7,-7 8,-4L15,-2L8,1C7,6 4,9 0,12Z',TP.r,0,1.300)+C(3.500,-5,1.500,TP.w)+P('M12,3C15,7 15.500,8 15,10A2.600,2.600 0 0 1 10,10C9.500,8 10.500,6 12,3Z',TP.m,tpO(1))];
TPS[3]=()=>tpTlo('w')+TPK.map((f,i)=>G(`translate(${27+i*49.200},41)`,C(0,0,18.500,tpW(TP.w,90),tpO(1.5))+f())).join('')
 /* Fenrir i zerwany łańcuch */
 +G('translate(70,181) scale(.8)',tpVi({m:1})+tpLa([[22,-70,-38],[29,-62,60],[34,-53,48],[41,-46,30]]))+tpLa([[118,149,24],[127,156,60],[139,143,-30]])+tpLa([[116,174,0],[125,173,10],[134,174,0]])+tpLa([[18,122,-40],[25,114,10]])
 +tpWs('M197,142C212,152 230,152 247,142')+tpWs('M197,142C189,160 203,166 193,176M247,142C257,158 247,168 259,176',4)
 +G('translate(178,181)',tpKs(TP.g,{w:TP.r,b:TP.r,h:tpKap(TP.n)},[tpRe([10,-86],[18,-68],[30,-62],TP.g,0),tpRe([-6,-86],[8,-62],[28,-64],TP.g,0)]))+G('translate(266,181) scale(-1,1)',tpKs(TP.r,{w:TP.w,b:TP.w,h:tpKap(TP.g)},[tpRe([10,-86],[18,-68],[30,-62],TP.r,0),tpRe([-6,-86],[8,-62],[28,-64],TP.r,0)]))
 +zwS('Fenrir',44,88)+zwS('karły',222,92);
/* orzeł siedzi na (0,0), patrzy w prawo */
const tpOs=()=>L('M-3,-2V3M3,-2V3',TP.z,2.4)+tpP('M-10,-6L-22,15L-12,13L-6,19L2,-2Z',TP.b,20)+tpP('M-12,-2C-20,-16 -18,-32 -8,-41L0,-52C5,-59 15,-59 20,-52L21,-42C21,-34 18,-24 12,-14C8,-6 2,0 -4,0Z',TP.b,10)+tpP('M2,-54C6,-60 15,-59 20,-52L20,-44C14,-40 4,-40 -2,-47Z',TP.w,0,1.400)+P('M19,-52C27,-52 31,-47 30,-41C27,-45 23,-45 19.500,-45Z',TP.z,tpO(1.400))+C(13,-51,1.700,TP.k)+L('M8,-55L17,-54',TP.k,1.300)
 +tpP('M-12,-38C-26,-32 -34,-12 -31,8C-20,4 -4,-8 0,-24C1,-34 -4,-40 -12,-38Z',ton(TP.b,-.1),14)+tpL('M-24,-8L-28,2M-17,-10L-20,-1M-10,-14L-12,-6M-16,-28L-22,-16M-8,-28L-13,-18',TP.z,1.400);
/* wiewiórka biegnie w prawo, łapy na (0,0) */
const tpRt=()=>tpP('M-11,-5C-31,-3 -43,-18 -39,-35C-36,-50 -17,-53 -11,-42C-7,-33 -14,-26 -21,-29C-23,-20 -13,-16 -3,-14Z',TP.r,30)+tpL('M-14,-8C-27,-9 -35,-21 -32,-34C-30,-41 -23,-44 -18,-41',TP.z,1.600)+tpP(zwL([[14,-8],[24,-4],[30,0]],[3.600,2.600,1.800]),ton(TP.r,-.1))+tpP(zwL([[-6,-7],[4,-2],[-3,0]],[6,3.400,1.800]),ton(TP.r,-.1))
 +tpP('M16,-19C12,-26 12,-32 15,-37C19,-33 22,-28 23,-22Z',TP.r,0,1.300)+tpP('M22,-21C20,-28 22,-34 26,-38C28,-33 29,-27 28,-20Z',TP.r,0,1.300)
 +tpP('M-15,-7C-13,-20 0,-24 10,-18C13,-25 25,-27 30,-19C33,-17 35.500,-14 35,-11C34.500,-8 30,-6 26,-6C22,-3 17,-3 12,-4C4,-1 -10,1 -15,-7Z',TP.r,86)+P('M34.500,-10C31,-6.500 25,-6 19,-7C22,-11 29,-12.500 34.500,-10Z',TP.w)+C(26,-16.500,2.300,TP.w,tpO(1))+C(26.600,-16.500,1.300,TP.k)+C(35,-12.500,1.700,TP.k)
 +tpP(zwL([[9,-7],[16,1],[23,1]],[4,2.800,1.800]),TP.r)+tpP(zwL([[-10,-8],[-2,0],[-12,2]],[7,3.800,2]),TP.r);
/* łeb smoka: szyja w (0,0), patrzy w prawo */
const tpSm=(c=TP.g)=>P('M-2,-4L36,-9L32,12L2,8Z',TP.r)+tpP('M-12,2L12,5L33,11C36,14 33,19 28,18L2,16C-8,16 -14,11 -16,4Z',c,86)+P('M14,6l2.500,-6l3,7ZM23,8.500l2.400,-6l2.800,7Z',TP.w,tpO(.9))+tpP('M-18,-6C-12,-20 6,-23 17,-17L38,-14C43,-12 43,-5 38,-4L14,-3L-6,5Z',c,86)+P('M22,-4l2.500,7l2.600,-7ZM31,-4.500l2.500,7l2.600,-7Z',TP.w,tpO(.9))+tpP('M-3,-17C-12,-27 -24,-29 -31,-23C-22,-20 -15,-14 -11,-8Z',c,0,1.400)+P('M4,-13C8,-17 14,-16 16,-12C12,-9 7,-9 4,-13Z',TP.z,tpO(1.1))+C(11.500,-12.600,1.600,TP.k)+C(37,-10,1.400,TP.k);
const tpZz=(d,w=2.200)=>L(d,TP.k,w+2.600)+L(d,'#f6c648',w);
TPS[4]=()=>tpTlo('k')
 +tpGa([[140,104],[112,86],[78,82],[34,90]],[8,6,4.500,2])+tpGa([[158,100],[184,74],[222,62],[272,66]],[8,6,4.500,2])+tpGa([[146,94],[128,70],[104,58]],[6,4,1.600])
 +[[60,85,-6],[78,82,10],[96,83,-8],[68,85,172],[88,84,190],[110,85,176],[198,69,-14],[216,64,4],[234,63,-10],[252,65,20],[226,64,176],[248,65,190],[106,59,-60],[116,63,-20],[112,63,170],[272,66,96]].map(([x,y,r])=>tpLi(x,y,r,.86)).join('')
 /* smok wije się za korzeniami */
 +tpGa([[290,170],[268,146],[240,164],[214,177],[184,162],[150,171],[112,173],[74,154],[52,141],[54,125],[70,121]],[1.500,5,7,8,9,9.500,9.500,9.500,9,8.500,8],TP.g)+tpL('M264,148C250,154 242,166 224,176M176,163C160,166 152,171 134,172M104,171C88,167 80,156 62,149',TP.z,1.600)
 +tpGa([[142,146],[126,166],[98,177],[84,192]],[11,8,5.500,3])+tpGa([[158,146],[174,166],[204,177],[218,192]],[11,8,5.500,3])+tpGa([[150,144],[148,170],[154,192]],[10,7,4])
 +tpP('M135,158C139,132 137,100 137,70C143,64 159,64 164,70C164,100 161,132 167,158C158,150 144,150 135,158Z',TP.b,2)+tpL('M145,76C144,100 147,126 143,150M155,78C155,100 152,126 156,150',TP.k,1.200)
 +G('translate(76,124) rotate(38)',tpSm())
 +G('translate(150,66) scale(.86)',tpOs())+tpZz('M178,30l9,5l-7,6l10,5l-7,6l10,5l-6,6l7,5')+tpZz('M158,161l-9,-5l-3,8l-9,-6l-3,8l-10,-5l-3,7')
 +G('translate(166,117) rotate(90) scale(1.08)',tpRt())
 +zwS('orzeł',226,42,{m:1})+zwS('Ratatosk',248,122,{m:1})+zwS('Nidhogg',33,106,{m:1});
/* orzeł w locie, w prawo, środek w (0,0); o.b: broda i ślepe oko Odyna */
const tpLo=(o={})=>{const c=o.c||TP.b,d=ton(c,-.12);return tpP('M8,-6C16,-20 34,-32 54,-34C50,-28 46,-24 42,-22L48,-20C42,-14 36,-12 32,-11L36,-8C28,-3 20,-1 12,0Z',d,40)
 +tpP('M-20,-3L-48,-10L-52,-1L-47,9L-20,7Z',d,90)+tpL('M-48,-4H-28M-47,4H-28',TP.z,1.200)
 +tpP('M-24,1C-16,-12 8,-15 22,-10C28,-15 40,-14 42,-5L41,3C34,11 12,15 -6,13C-16,12 -22,8 -24,1Z',c,82)
 +(o.b?tpP('M27,2C32,5 38,4 41,1C44,9 42,18 35,25C29,20 26,11 27,2Z',TP.w,4,1.300):'')
 +tpP('M23,-10C28,-16 40,-15 42,-6L41,2C35,5 27,4 22,-1Z',o.b?TP.w:d,0,1.400)+P('M41,-7C50,-7 54,-2 52,5C49,1 46,1 41,2Z',TP.z,tpO(1.400))+(o.b?L('M31,-6L38,-4.500M36,-10L33,-1',TP.k,1.400):C(35,-6,1.700,o.b?TP.k:TP.z))
 +tpP('M10,-6C4,-24 -12,-42 -40,-50C-38,-44 -37,-41 -34,-37L-43,-37C-40,-31 -36,-28 -32,-25L-40,-24C-34,-16 -28,-12 -22,-10L-28,-7C-20,-1 -8,5 4,5Z',c,-40)+tpL('M-34,-46C-20,-38 -8,-24 0,-10M-34,-33C-22,-28 -14,-18 -8,-6M-30,-20C-24,-16 -18,-10 -12,-2',TP.z,1.400)}
/* kadź z miodem */
const tpKa=(x,y,c)=>G(`translate(${x},${y})`,tpP('M-12,-32H12L10,0H-10Z',c,0)+L('M-12.500,-25H12.500M-11,-8H11',TP.k,3.200)+L('M-12.500,-25H12.500M-11,-8H11',TP.s,1.600)+EL(0,-32,12.500,3.600,tpW(TP.z,90),tpO(1.300)));
/* kroplę miodu widać tylko z obwódką */
const tpKl=(x,y,s=1)=>G(`translate(${x},${y}) scale(${s})`,P('M0,-7C3,-2 4.500,0 4.500,3A4.500,4.500 0 0 1 -4.500,3C-4.500,0 -3,-2 0,-7Z',TP.z,tpO(1.200)));
TPS[5]=()=>tpTlo('k')
 /* mur, a za nim trzy kadzie */
 +tpP('M206,183V112H216V120H226V112H236V120H246V112H256V120H266V112H276V120H286V112H304V183Z',TP.s,90)+tpL('M206,134H300M206,150H300M206,166H300M222,120V134M246,120V134M270,120V134M232,134V150M258,134V150M284,134V150',TP.k,1.100)
 +R(212,140,92,42,TP.l,tpO(1.300))+R(212,140,92,42,'#d9b674')+[226,253,280].map((x,i)=>tpKa(x,180,[TP.b,TP.b,TP.b][i])).join('')
 +G('translate(58,72) scale(.94)',tpLo({c:TP.c}))
 +G('translate(186,68) scale(1.02)',tpLo({b:1}))
 /* miód leci z dzioba do kadzi, a jedna struga spada za mur */
 +L('M239,75C244,92 228,112 227,146',TP.k,6.600)+L('M239,75C244,92 228,112 227,146',TP.z,4)+tpKl(253,130)+tpKl(280,133)+tpKl(249,92,.8)
 +[[143,83,.9],[138,95,1],[134,108,1.100]].map(q=>tpKl(...q)).join('')
 /* kiepski poeta z harfą łapie krople */
 +G('translate(112,181) scale(.62)',tpNo([-4,-40],[-10,-22],[-14,-6],1,TP.g)+tpNo([5,-40],[12,-22],[14,-6],1,TP.g)+tpTu(TP.z,TP.r)+G('translate(2,-106) rotate(-34)',P('M-7,-9C-3,-13 5,-13 8,-9L9.400,-5L14.800,2C15.400,3.800 13.600,4.600 11.200,4.600L6,7.500L12,12C9,15.600 5,15.600 1.400,14.400L2,23H-9L-9,6Z',TP.l,tpO(1.700))+tpG({w:TP.r,br:1}).split('stroke-width="1.5"').join('stroke-width="1.5"'))
   +tpP('M20,-50C14,-74 24,-88 44,-92L48,-84C36,-80 30,-70 34,-52L42,-46L22,-42Z',TP.b,20)+[0,1,2,3].map(i=>L(`M${27+i*2.500},${-52+i*1.500}L${31+i*4.500},${-78-i*2.500}`,TP.k,1.200)).join('')+tpRe([10,-88],[16,-66],[30,-62],TP.z,0)+tpRe([-6,-88],[-20,-104],[-22,-124],TP.z,1))
 +zwS('Suttung',46,122)+zwS('Odyn',274,40)+zwS('Asgard',270,107,{m:1})+zwS('kiepski poeta',14,158,{m:1,a:'start'});
/* kobieta w sukni na szelkach spiętych owalnymi broszami; c suknia, f fartuch */
const tpKo=(c,f,k=1)=>tpP(`M-10,-93C-4,-98 7,-98 12,-92L14,-62L${27*k},-3C14,2 -14,2 ${-26*k},-3L-13,-62Z`,c,2)+tpP(`M-9,-82H10L13,-60L${21*k},-12C8,-8 -8,-8 ${-20*k},-12L-12,-60Z`,f,90)+tpP(`M${-18.600*k},-18L${-20*k},-12C-8,-8 8,-8 ${21*k},-12L${19.600*k},-18C8,-14 -8,-14 ${-18.600*k},-18Z`,TP.w,0,1.100)+tpL('M-8,-82L-7,-94M9,-82L8,-94',TP.k,2.200)+L('M-5,-80C-2,-74 4,-74 7,-80',TP.k,1.200)+[[-3,-77],[1,-75.500],[5,-77]].map(([x,y],i)=>C(x,y,1.700,[TP.r,TP.m,TP.z][i],`stroke="${TP.k}" stroke-width=".7"`)).join('')+EL(-6,-81,3.200,4.200,TP.z,tpO(1.100))+EL(8,-81,3.200,4.200,TP.z,tpO(1.100))
 +P(`M${8*k},-2C${12*k},-5 ${20*k},-4 ${26*k},0L${24*k},2H${8*k}Z`,TP.b,tpO(1.200));
/* węzeł włosów z długim końcem, jak na kamieniach obrazkowych */
const tpWe=c=>tpP('M-14,-10C-22,-16 -31,-11 -28,-4C-26,2 -18,1 -13,-3Z',c,40)+tpP('M-25,-1C-33,8 -34,24 -29,38C-25,26 -21,14 -18,1Z',c,8);
const tpNit=d=>L(d,TP.k,3.600)+L(d,'#f6c648',2);
TPS[6]=()=>tpTlo('w')+C(200,62,26,frb('tpk',id=>`<radialGradient id="${id}"><stop offset=".3" stop-color="#fff6cc"/><stop offset="1" stop-color="#fff6cc" stop-opacity="0"/></radialGradient>`))+G('translate(200,60) rotate(-20)',P('M5,-13A14,14 0 1 0 5,13A11.500,11.500 0 1 1 5,-13Z',tpW(TP.z,0),tpO(1.500)))+[[102,52],[176,84],[226,84],[118,74]].map(([x,y])=>star(x,y,5,TP.z,tpO(.9))).join('')
 /* Urd przędzie, Werdandi trzyma nić, Skuld rozpina ją po niebie */
 +G('translate(44,181)',tpKo(TP.c,TP.s)+tpRe([-6,-86],[12,-64],[32,-70],TP.c,0)+L('M36,-104L33,-52',TP.k,4)+L('M36,-104L33,-52',TP.b,2.200)+tpP('M28,-104C28,-116 32,-124 37,-128C42,-122 45,-114 43,-104C40,-98 32,-98 28,-104Z',TP.w,60)+tpL('M29,-110L43,-106M30,-118L42,-113M29,-103L42,-100',TP.k,1)+G('translate(4,-108)',tpG({w:TP.w,h:tpP('M12,-9C9,-18 -4,-21 -13,-14C-20,-6 -20,8 -18,22L-8,24C-10,12 -9,2 -5,-3C0,-3 7,-5 12,-9Z',TP.s,20)}))+tpRe([10,-88],[26,-72],[44,-82],TP.c,0))
 +G('translate(146,181)',tpKo(TP.g,TP.r)+tpRe([-6,-86],[-22,-66],[-38,-74],TP.g,0)+G('translate(4,-108)',tpG({w:TP.r,h:tpWe(TP.r)}))+tpRe([10,-88],[28,-72],[46,-78],TP.g,1))
 +G('translate(246,181) scale(-1,1)',tpKo(TP.n,TP.z)+G('translate(4,-108) rotate(-10)',tpG({w:TP.z,dl:1}))+tpRe([10,-88],[32,-84],[38,-106],TP.n,1))
 +tpNit('M82,78C90,86 92,92 93,99C98,108 102,110 108,107C124,112 134,102 150,98C168,94 180,104 196,102C204,96 209,84 208,74C208,64 204,54 200,49')
 +zwS('Urd',42,37)+zwS('Werdandi',140,37)+zwS('Skuld',252,37);
/* Tyr trzyma rękę w paszczy związanego wilka, a bogowie zaciągają wstęgę */
TPS[7]=()=>tpTlo('w')
 +tpP('M262,183C258,166 262,150 274,146C288,142 304,148 304,160V183Z',TP.s,90)+tpL('M270,166L284,160M278,176L296,170',TP.k,1.200)
 +G('translate(204,181) scale(-1,1)',tpVi({m:1}))
 +tpWs('M190,150C182,138 172,128 160,122C152,118 146,124 152,130C160,138 178,138 184,130')+tpWs('M160,142C168,150 186,152 192,144')+tpWs('M180,164C172,170 186,176 196,170C214,160 228,158 240,160M232,166C240,172 252,170 250,162',4.400)+tpWs('M246,160C262,162 262,154 276,154')
 +C(278,154,6,TP.s,tpO(1.600))+C(278,154,2.600,TP.k)
 +G('translate(58,181)',tpPe(TP.g)+tpNo([-4,-40],[-14,-22],[-20,-6])+tpNo([5,-40],[16,-24],[16,-6])+tpTu(TP.r,TP.z)+tpP('M-12,-56L-24,-20L-19,-18L-7,-54Z',TP.b,20,1.400)+L('M-14,-60L-6,-56M-10,-58L-8,-66',TP.z,3.400)+tpRe([-6,-88],[-20,-72],[-10,-60],TP.r,0)+G('translate(4,-108)',tpG({w:TP.b,b:TP.b,bk:1})))
 /* prawa ręka aż po nadgarstek w paszczy; zęby rysują się na wierzchu */
 +G('translate(58,181)',tpRe([10,-88],[32,-80],[58,-78],TP.r,2))
 +G('translate(204,181) scale(-1,1)',P('M68,-83l3,7l3,-7.600ZM77,-84l3,7l3,-7.600ZM86,-85.400l3,7.400l3,-8Z',TP.w,tpO(.9))+P('M66,-65l2.500,-6l3,5.400ZM75,-67l2.500,-6l3,5.400ZM83,-69l2,-5l2.400,4.200Z',TP.w,tpO(.9)))
 +zwS('Tyr',58,37)+zwS('Fenrir',196,54)+zwS('wstęga',122,162,{m:1,l:'M136,149L151,136'});
/* płomień z wełny: dół w (0,0), wysokość 60 */
const tpOg=(x,y,s=1)=>G(`translate(${x},${y}) scale(${s})`,tpP('M0,0C-20,0 -28,-14 -21,-29C-18,-35 -15,-36 -15,-43C-9,-40 -7,-36 -7,-32C-2,-40 -3,-52 -9,-62C8,-56 15,-44 13,-34C17,-36 18,-40 17,-45C27,-34 29,-22 25,-13C20,-4 12,0 0,0Z',TP.r,0,1.700/s)+tpP('M0,-3C-13,-3 -18,-13 -12,-23C-9,-27 -5,-29 -4,-36C6,-31 9,-26 8,-20C11,-21 13,-23 13,-26C20,-15 13,-3 0,-3Z',TP.z,0,1.300/s)+tpP('M0,-5C-8,-5 -10,-12 -5,-17C-2,-20 0,-22 1,-26C8,-19 9,-5 0,-5Z',TP.w,0,1.100/s));
/* palenisko w długim domu: ogień pyta */
TPS[8]=()=>tpTlo('k')+C(150,100,96,frb('tpg',id=>`<radialGradient id="${id}"><stop offset=".2" stop-color="#ffd35c" stop-opacity=".75"/><stop offset="1" stop-color="#ffd35c" stop-opacity="0"/></radialGradient>`))
 +[[40,1],[260,-1]].map(([x,d])=>G(`translate(${x},181) scale(${d},1)`,tpP('M-9,0V-84C-11,-104 -4,-124 14,-127C24,-129 30,-124 34,-121L48,-117C52,-113 49,-108 45,-108L30,-108L43,-100C44,-95 40,-93 36,-94L22,-98C13,-96 9,-88 9,-78V0Z',TP.b,0)+C(24,-116,2.600,TP.w,tpO(1.200))+tpL('M6,-125C-2,-134 -4,-142 1,-148C6,-141 12,-134 18,-129',TP.r,2.800)+[0,1,2,3].map(i=>tpL(`M-9,${-14-i*20}L0,${-24-i*20}L9,${-14-i*20}`,i%2?TP.z:TP.w,2)).join(''))).join('')
 +tpOg(150,166,1.900)
 +[[96,171,13,9],[118,175,14,10],[141,177,13,9],[164,177,13,9],[186,175,13,10],[206,171,12,9]].map(([x,y,a,b],i)=>EL(x,y,a,b,tpW(['#8f8b9c','#a9a4b2','#bdb7c2'][i%3],20*i),tpO(1.500))).join('');
/* koń biegnie w prawo, kopyta na (0,0) */
const tpHo=(c=TP.r)=>{const d=ton(c,-.13),kp=(x,y,r=0)=>G(`translate(${x},${y}) rotate(${r})`,P('M-3,-2H3L5.500,3H-3.500Z',TP.k));return tpP(zwL([[24,-36],[44,-34],[46,-18]],[7,4,2.800]),d)+kp(46.500,-17,14)+tpP(zwL([[-28,-36],[-14,-22],[-24,-6]],[9,4.600,2.800]),d)+kp(-24.500,-5,24)
 +tpP(zwL([[-38,-48],[-56,-52],[-66,-36],[-62,-18]],[4,6,6,1.800]),TP.z,20)
 +tpP('M-42,-40C-42,-54 -28,-58 -8,-54C6,-52 14,-55 24,-64L36,-84C40,-93 48,-98 57,-94L75,-80C78,-77 76,-72 72,-72L57,-74C51,-66 47,-56 43,-47C38,-35 28,-29 14,-29L-22,-28C-34,-28 -42,-31 -42,-40Z',c,84)
 +tpP('M46,-97C38,-98 30,-88 25,-76C21,-69 14,-62 4,-58L16,-57C28,-61 36,-74 41,-84Z',TP.z,40,1.400)+tpP('M50,-94L49,-107L58,-94Z',c,0,1.400)+C(58,-86,1.800,TP.w,tpO(1))+L('M68,-73L72,-84M57,-75L68,-73L64,-90',TP.k,1.400)
 +tpP(zwL([[28,-38],[38,-20],[28,-6]],[8,4.600,3]),c)+kp(27.500,-5,20)+tpP(zwL([[-32,-38],[-44,-22],[-54,-8]],[11,5.400,3]),c)+kp(-55,-7,34)};
/* tarcza słońca, taka jak na wozie z Trundholm */
const tpSl=(r,c=TP.z,n=12)=>rep(n,i=>G(`rotate(${i*360/n})`,P(`M${-r*.16},${-r*1.060}L0,${-r*1.420}L${r*.16},${-r*1.060}Z`,c,tpO(1.100))))+C(0,0,r,tpW(c,30),tpO(1.700))+C(0,0,r*.68,'none',`stroke="${TP.r}" stroke-width="1.800" stroke-dasharray="4 1.600"`)+C(0,0,r*.36,tpW(TP.r,0),tpO(1.200));
/* wilk połyka słońce, a jego córka jedzie dalej tą samą drogą */
TPS[9]=()=>{const w=G('translate(68,181) scale(.8)','@');return tpTlo('f')
 +`<path d="M150,132C186,108 246,108 304,122" fill="none" stroke="${TP.z}" stroke-width="2.400" stroke-dasharray="7 5"/>`
 +w.replace('@',tpVi({m:1}))+G('translate(147,117)',tpSl(13.500,'#b8792a'))+w.replace('@',P('M77,-84l3,7l3,-7.600ZM86,-85.400l3,7.400l3,-8Z',TP.w,tpO(.9))+P('M75,-67l2.500,-6l3,5.400ZM83,-69l2,-5l2.400,4.200Z',TP.w,tpO(.9)))
 +G('translate(188,99)',tpSl(23))
 +G('translate(184,122) scale(.56)',tpKo(TP.w,TP.r,.8)+G('translate(4,-108)',tpG({w:TP.z,dl:1}))+tpRe([10,-88],[30,-78],[54,-76],TP.w,0))
 +L('M214,79L252,87',TP.k,1.600)+tpP('M160,108H206L202,123H168Z',TP.b,90)+tpL('M163,114H204',TP.z,1.600)
 +[172,196].map(x=>G(`translate(${x},128)`,C(0,0,10.500,TP.l,tpO(1.700))+L('M-10,0H10M0,-10V10',TP.k,1.800)+C(0,0,2.600,TP.r))).join('')+L('M206,116L238,108',TP.k,3.800)+L('M206,116L238,108',TP.b,2)
 +G('translate(250,128) scale(.55)',tpHo(TP.r))
 +zwS('stare słońce',116,165,{m:1,a:'start'})+zwS('córka Słońca',207,37)+zwS('wilk',40,106,{m:1})};
/* okrągłe hafty do pytań (200x200) */
const tpTon=(id,s)=>C(100,100,98,tpW(TP.r,0),tpO(2))+rep(24,i=>G(`rotate(${i*15} 100 100)`,P('M89.500,17L100,3.500L110.500,17Z',tpW([TP.z,TP.w,TP.n][i%3],0))))+C(100,100,83,TP.l,tpO(2.200))+`<clipPath id="tp${id}"><circle cx="100" cy="100" r="81.500"/></clipPath><g clip-path="url(#tp${id})">${R(0,0,200,200,tpLn())}${s}</g>`+C(100,100,83,'none',tpO(2.200));
const TPT={
 odyn:()=>tpTon('a',tpP('M18,206C22,160 46,142 84,140C124,140 160,152 172,206Z',TP.n,6)+tpL('M44,204C46,180 52,166 62,154M150,204C148,184 142,168 130,156',ton(TP.n,-.16),2.400)+G('translate(90,102) scale(2.150)',tpG({b:TP.w,w:TP.w,o:2,h:tpHat()}))+G('translate(38,144) scale(1.150)',tpKr())),
 tyr:()=>tpTon('b',G('translate(92,222) scale(1.420)',tpPe(TP.g)+tpNo([-4,-40],[-10,-22],[-14,-6])+tpNo([5,-40],[10,-22],[12,-6])+tpTu()+G('translate(4,-108)',tpG({w:TP.b,b:TP.b,bk:1}))
  +tpRe([-6,-88],[-28,-78],[-34,-100],TP.r,2)+tpP('M-39,-102C-41,-112 -37,-118 -32,-117C-27,-116 -26,-108 -28,-100Z',TP.w,20,1.400)+tpL('M-39.500,-108L-28,-104M-38,-114L-27.500,-110',TP.k,1.100)
  +G('translate(43,-80) rotate(12)',P('M-2.600,-6V-58L0,-66L2.600,-58V-6Z',TP.w,tpO(1.400))+R(-9,-7,18,4.500,TP.z,tpO(1.300))+R(-2,-3,4,11,TP.b,tpO(1.200)))+tpRe([10,-88],[30,-70],[42,-80],TP.r,0))),
 rat:()=>tpTon('c',tpGa([[8,146],[70,150],[140,144],[196,132]],[9,9,8,6])+[[44,144,-20],[150,138,16],[172,136,-8],[30,152,170],[124,152,190],[160,146,170]].map(([x,y,r])=>tpLi(x,y,r,1.500)).join('')+G('translate(100,140) scale(2.050)',tpRt())),
 fen:()=>tpTon('d',G('translate(8,236) scale(1.720)',tpVi({m:1})+tpLa([[24,-72,-38],[31,-64,60],[36,-55,48]]))+tpLa([[40,62,30],[48,69,70]])+tpLa([[150,152,-20],[160,146,30]]))};
CH[1].zw={pas:i=>tpTlo('fkkwkkwwkf'[i]),n:[6,7,8,41,40,42,9,10,null,11],od:{6:7,7:7},o:i=>TPS[i](),
 i:()=>{if(S.m)return 9;const k=lv().steps.findIndex(s=>!s.done(S.f));return k<0?7:k},
 t:[
 ['Okręt Frejra','Skidbladnir miał zawsze pomyślny wiatr i mieścił wszystkich bogów. Po rejsie Frejr składał go jak chustę i chował do sakiewki.','Okręt jest wyryty w kamieniu. Wypuść go do fiordu: fale leżą na tej samej wysokości.'],
 ['Dziewięć nocy na drzewie','Jesion Yggdrasil łączy wszystkie światy. Odyn wisiał na nim dziewięć nocy, przebity włócznią, żeby poznać runy. Kruki Hugin i Munin przynoszą mu wieści.','Jesion rośnie za kamieniem. Twarz w jego pniu da się zdjąć.'],
 ['Oko za łyk wody','Studni mądrości pod jesionem pilnował Mimir. Odyn oddał jedno oko za łyk tej wody. Ono wciąż leży na dnie.','Przyłóż maskę Odyna do studni przy pomoście.'],
 ['Wstęga z niczego','Wilk Fenrir zerwał dwa łańcuchy. Karły zrobiły więc wstęgę z kociego kroku, brody kobiety, korzeni góry, ścięgien niedźwiedzia, oddechu ryby i śliny ptaka.','Norny przędą taką samą. Najpierw korzenie góry: ustaw górę nad korzeniami jesionu.'],
 ['Obelgi po pniu','Na czubku jesionu siedzi orzeł, a korzenie gryzie smok Nidhogg. Wiewiórka Ratatosk biega po pniu i nosi między nimi obelgi.','Drugi składnik to oddech ryby. Wędrowcowi leci para spod kaptura.'],
 ['Miód poezji','Kto się go napił, układał wiersze. Odyn wykradł go olbrzymowi i uciekł jako orzeł. Trochę uronił po drodze i stąd są na świecie kiepscy poeci.','Trzeci składnik to ślina ptaka. Kruk zadziera dziób, a broda Odyna jest mokra.'],
 ['Trzy prządki','Norny Urd, Werdandi i Skuld ustalają, co się komu przydarzy. Gdy rodził się bohater, splatały nić jego losu i rozpinały ją po niebie.','Wstęga gotowa. Wilk siedzi w oku Odyna. Postaw prządki nad nim.'],
 ['Ręka w paszczy wilka','Fenrir pozwolił się związać, jeśli ktoś włoży mu rękę do paszczy. Zgodził się tylko Tyr. Wstęga wytrzymała, a Tyr stracił dłoń.','Wilk leży na wyspie, a okręt czeka we fiordzie. To jest jedno morze.'],
 ['Ogień pyta','Ogień wraca do tego, kto zna jego opowieści. Wskaż na planszy, o kim mowa. Jeśli nie pamiętasz, cofnij się do wcześniejszych obrazków.',''],
 ['Córka Słońca','Na końcu świata wilk połknie Słońce. Zanim to się stanie, ono urodzi córkę, a ona pojedzie po niebie tą samą drogą.','']],
 pyt:{i:8,n:3,s:[2,7,4,3],k:'Ogień daje się zabrać.',o:[
  ['Odyn',TPT.odyn,'To Odyn. Ma jedno oko, bo drugie zostawił w studni.'],
  ['Tyr',TPT.tyr,'To Tyr. Walczy jedną ręką.'],
  ['Ratatosk',TPT.rat,'To Ratatosk, wiewiórka z jesionu.'],
  ['Fenrir',TPT.fen,'To Fenrir, wilk związany wstęgą karłów.']],
  q:[['Kto oddał oko za łyk wody?',0],['Kto włożył rękę do paszczy wilka?',1],['Kto nosi obelgi po pniu jesionu?',2],['Kto zerwał dwa łańcuchy?',3]]}};
