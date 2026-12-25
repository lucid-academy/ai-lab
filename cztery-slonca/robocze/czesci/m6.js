/* ================= MANDALA 6: Koła zębate ================= */
const A6={p:'#ffe7b4',p2:'#ffc47e',p3:'#ff9f5c',b:'#ef8a26',b2:'#ffc540',b3:'#8c2a48',g:'#0a6a86',g2:'#12b5a8',g3:'#93f7d3',d:'#240a34',w:'#fff9e8',r:'#ea2450',r2:'#ff7d58',n:'#1a1c66',s:'#eef4ff',u:'#2079e6',u2:'#62dcf7'};
/* wieńce liczone od środka koła, więc zęby w szczelinie między kaflami mają ten sam kolor co na kaflu */
const F6={rg:gu(215,['#ffc93d',.84],['#f0801f',.93],['#c93a2a',1]),rm:gu(215,['#ff8a4a',.84],['#d63a4f',.93],['#8a1a5a',1]),rt:gu(215,['#5cf5d0',.84],['#10a8b0',.93],['#0a4f9c',1]),h1:gu(186,['#ffb23a',.6],['#ffe07a',1]),h2:gu(186,['#7a1f5a',.7],['#b8304f',1]),h3:gu(186,'#0a4f9c','#0a7f8f'),
 tk:gu(170,'#0a86a0','#1a2f9a'),bp:gv('#fff07a','#ffb52e','#ff7a2a'),mp:gv('#d8fff0','#4fe6c8','#0a8fb0'),pp:gv('#fffdf0','#ffe39a','#ffb35c'),rp:gv('#ff8aa8','#ea2450','#8c1458'),op:gv('#ffd27a','#ff7d58','#e8304f'),up:gv('#a8f4ff','#2f9bf0','#2a2fb0'),vp:gv('#d0a8ff','#7a3ff0','#2f1a9a'),
 pap:gd('#fff2c4','#ffcf8f','#ffa08f'),dr:gd('#e0663a','#a62c50','#5f1a5a'),noc:gd('#0a7f9a','#164fb0','#3a1f9a'),kn:gu(139,'#2a2a9a','#120f4a'),wd:gv('#2fa8f5','#1f5fd8','#2a2a9f')};
const k6=(w=2)=>sk1(A6.d,w);
/* wieniec zębaty: n zębów, stopa r0, wierzchołek r1; ząb na godzinie dwunastej */
const cog=(n,r0,r1)=>{const p=360/n;let d='';for(let i=0;i<n;i++)[[r0,-.3],[r1,-.17],[r1,.17],[r0,.3]].forEach(([r,a],j)=>{const[x,y]=pm(r,(i+a)*p);d+=(i||j?'L':'M')+x.toFixed(1)+','+y.toFixed(1)});return d+'Z'};
const arrow6=(r,a0,a1,c,w=9)=>{const[x0,y0]=pm(r,a0),[x1,y1]=pm(r,a1),cw=a1>a0;return L(`M${x0.toFixed(1)},${y0.toFixed(1)} A${r},${r} 0 ${Math.abs(a1-a0)>180?1:0} ${cw?1:0} ${x1.toFixed(1)},${y1.toFixed(1)}`,A6.d,w+5)+L(`M${x0.toFixed(1)},${y0.toFixed(1)} A${r},${r} 0 ${Math.abs(a1-a0)>180?1:0} ${cw?1:0} ${x1.toFixed(1)},${y1.toFixed(1)}`,c,w)+G(`translate(${x1.toFixed(1)},${y1.toFixed(1)}) rotate(${a1+(cw?90:-90)})`,P('M-15,9 L0,-20 L15,9Z',c,k6(3)))};
const big6=(c,h)=>P(cog(24,196,215),c,k6(3))+C(0,0,186,h,k6(2.4));
/* rozeta z wieka: kwiat z cyrkla, który okazuje się kołem zębatym */
const rose6=()=>big6(F6.rg,F6.h1)+dots(48,178,3,A6.b3)+C(0,0,168,F6.tk,k6(3))+rot(24,i=>P(petal(70,166,30),i%2?F6.bp:F6.mp,k6(2.2)))+rot(12,()=>P(petal(30,122,40),F6.pp,k6(2.4))+L('M0,-46 V-98',A6.r,2.6))+rot(12,()=>C(0,-141,6,A6.r,k6(1.8)))+C(0,0,46,F6.tk,k6(3))+rot(8,()=>P(petal(8,42,16),F6.bp,k6(2)))+C(0,0,11,A6.p,k6(2.4));
/* koło młyńskie: przód obraca się w prawo, tył w lewo */
const mill6=()=>big6(F6.rm,F6.h2)+rot(24,()=>R(-3,-184,6,34,'#5f1450'),7.5)+C(0,0,150,A6.p2,k6(3))+C(0,0,138,F6.tk,k6(2.4))+rot(12,i=>P('M-19,-134 A136,136 0 0 1 19,-134 L12,-70 A72,72 0 0 0 -12,-70Z',i%2?F6.up:F6.mp,k6(2.2)))+rot(8,()=>R(-9,-140,18,120,A6.b2,k6(2.6))+C(0,-128,3.4,A6.b3)+C(0,-84,3.4,A6.b3))+C(0,0,54,A6.b,k6(3))+rot(12,()=>P(petal(14,50,14),F6.pp,k6(1.8)))+C(0,0,22,A6.b3,k6(2.6));
const wat6=(d,k=1)=>L(d,A6.u,22*k)+L(d,A6.u2,11*k)+L(d,A6.w,2.4*k);
const wheelV=(f,back)=>R(0,0,400,400,back?'#7a2f58':F6.pap)+(back?rep(10,j=>rep(6,i=>R(i*80-(j%2)*40,j*42,78,40,j%2?'#a8425f':'#93385f','rx="3"'))):rep(8,j=>L(`M0,${j*56+10} q50,-22 100,0 t100,0 t100,0 t100,0`,A6.p3,3)))
 +G(back?'translate(400,0) scale(-1,1)':'',R(-10,-6,150,30,A6.b3,k6(3))+wat6('M-10,2 H150')+wat6('M362,40 q34,60 34,160 M384,250 v160',.8)+rep(5,i=>C(300+i*22,392-((i*17)%20),5+i%3*3,A6.u2,k6(1.6))))+(back?R(170,0,60,400,A6.b3,k6(3))+R(0,176,400,48,A6.b3,k6(3)):'')
 +mid(`<g class="gr">${mill6()}</g>`+(f.fin?'':beadArt(12)));
V.w_whl={name:'koło młyńskie',out:'w_mill',right:'w_whb',draw:f=>wheelV(f,0)};
V.w_whb={name:'koło młyńskie z drugiej strony',out:'w_mill',left:'w_whl',draw:f=>wheelV(f,1)};
const oliv6=(x,y,k)=>G(`translate(${x},${y}) scale(${k})`,P('M-6,0 C-2,-16 -8,-26 -4,-40 H6 C4,-26 10,-14 8,0Z',A6.b3,k6(2))+C(-16,-46,18,gj('#0f9a8a'),k6(2.4))+C(18,-48,19,gj('#0f8a9a'),k6(2.4))+C(0,-64,24,gj('#1fc49a'),k6(2.4))+[[-18,-48],[4,-66],[20,-50],[-6,-56],[10,-78]].map(([a,b])=>C(a,b,3,A6.g3)).join(''));
V.w_mill={name:'młyn wodny',draw:f=>R(0,0,400,400,gl(0,0,0,300,'#7a2fd0','#ff4a8f','#ff9a4a','#ffe27a'))+G('translate(96,84)',rot(24,i=>L(`M0,-46 V-${i%2?400:78}`,'#ffd27a',i%2?3:6,'opacity=".6"'))+C(0,0,38,gr('#fff6a8','#ffb52e','#ff5a3d'),k6(3))+rot(12,()=>P(petal(8,34,12),F6.bp,k6(1.6))))+P('M0,250 C60,190 120,196 180,226 C250,180 330,176 400,214 V400 H0Z',gv('#ff8fb0','#c03fb8','#6a2fc0'),k6(2.6))+P('M0,290 C80,250 180,262 400,256 V400 H0Z',gv('#6af0a0','#0fa89a'),k6(2.6))
 +R(-6,128,206,22,A6.b2,k6(2.6))+rep(4,i=>P(`M${i*48},300 V176 a19,19 0 0 1 38,0 V300Z`,A6.p,k6(2.4))+R(i*48-10,150,10,150,A6.b2,k6(2))+L(`M${i*48-8},196 h6 M${i*48-8},238 h6 M${i*48-8},276 h6`,A6.b3,1.8))+wat6('M-10,132 H206',.6)
 +P('M288,300 V150 H400 V300Z',gv('#fffbe8','#ffd9a8'),k6(3))+P('M276,154 L344,96 L412,154Z',gv('#ff6a5a','#d8164f'),k6(3))+rep(5,i=>L(`M${290+i*26},150 q8,-8 18,0`,A6.d,2))+R(338,206,34,94,A6.b3,k6(2.6))+C(356,176,11,A6.g,k6(2.4))
 +G('translate(248,232)',C(0,0,75,A6.d)+`<g class="spin" style="animation-duration:15s">${G('scale(.345)',mill6())}</g>`+C(0,0,16,'url(#glow)')+C(0,0,4,A6.w))+wat6('M206,132 C270,120 322,170 322,240 V320',.6)
 +P('M0,318 C100,300 220,330 400,308 V400 H0Z',F6.wd,k6(2.6))+rep(4,j=>rep(7,i=>L(`M${i*64-(j%2)*32},${336+j*18} q9,-8 18,0 t18,0`,A6.u2,2.6)))+oliv6(40,320,.9)+oliv6(376,322,.7),
 hs:[{r:[168,152,160,160],to:'w_whl',n:'koło młyńskie'}]};
/* deska skrzyni z wycięciem, w którym po lewej widać zęby */
const slotR='M0,96 C52,124 60,166 60,200 C60,234 52,276 0,304Z',back6=(c,c2)=>R(0,0,400,400,A6.n)+mid(`<g class="gr">${P(cog(24,196,215),c,k6(3))+C(0,0,186,c2,k6(2.4))+rot(24,()=>C(0,-178,4,A6.d),7.5)}</g>`)+'',front6=(c)=>`<path d="M0,0H400V400H0V304C52,276 60,234 60,200 C60,166 52,124 0,96Z" fill="${c}" ${k6(4)}/>`;
const corner6=fn=>[[52,52],[348,52],[348,348],[52,348]].map(([x,y],i)=>G(`translate(${x},${y}) rotate(${i*90})`,fn(i))).join('');
V.w_box={name:'zamknięta skrzynia',draw:f=>back6(F6.rg,F6.h2)+front6(F6.dr)+rep(5,i=>L(`M${i<1?64:0},${80*i+(i?0:4)} H400`,'#5f1a50',3)).replace('M64,4 H400','')+rep(10,i=>L(`M${70+(i*83)%260},${20+i*38} q30,8 60,0`,'#c8483f',2.6))+R(330,0,38,400,A6.b2,k6(3))+R(76,0,38,96,A6.b2,k6(3))+R(76,304,38,96,A6.b2,k6(3))+rep(9,i=>C(349,20+i*45,6,A6.b,k6(2)))+[20,60,340,380].map(y=>C(95,y,6,A6.b,k6(2))).join('')
 +mid(C(4,6,132,'#0004')+C(0,0,130,A6.b,k6(4))+rot(24,i=>P(pie(-7.5,7.5,104,127),i%2?A6.b2:A6.g2,k6(2)))+C(0,0,103,F6.tk,k6(3))+`<g class="ptr">${rot(8,i=>P(petal(28,98,36),i%2?F6.mp:F6.pp,k6(2.6)))}${C(0,0,38,A6.b2,k6(3))}${P('M-9,-6 A13,13 0 1 1 9,-6 L14,24 H-14Z',A6.d)}</g>`+`<g class="arr6">${arrow6(116,-64,64,A6.w,10)}</g>`)};
const holeR=(r)=>C(0,0,r,A6.n,k6(3))+rot(12,()=>P(petal(r*.16,r*.92,r*.24),'none',sk1(A6.g,2.4)))+C(0,0,r*.9,'none',`stroke="${A6.g}" stroke-width="2.4" stroke-dasharray="7 7"`);
const g6gone=f=>f.g2||f.g3,wood6=(k=1)=>R(0,0,400,400,F6.dr)+rep(6,i=>L(`M0,${i*80*k} H400`,'#5f1a50',3)+L(`M${(i*97)%240},${i*80*k+34} q50,10 110,0`,'#c8483f',2.6));
/* otwarta skrzynia */
V.w_open={name:'otwarta skrzynia',draw:f=>R(0,0,400,400,F6.pap)+rep(9,j=>L(`M0,${j*48+20} q50,-18 100,0 t100,0 t100,0 t100,0`,A6.p3,3,'opacity=".5"'))+P('M40,176 L64,14 H336 L360,176Z',F6.dr,k6(4))+P('M62,162 L80,30 H320 L338,162Z',gv('#7a1f58','#b8384a'),k6(2.6))+C(200,96,60,A6.b2,k6(2.6))+G('translate(200,96)',g6gone(f)?holeR(50):G('scale(.25)',rose6()))+[[92,48],[308,48],[78,144],[322,144]].map(([x,y])=>G(`translate(${x},${y})`,rot(6,()=>P(petal(2,17,8),A6.b2,k6(1.4))))).join('')
 +P('M22,176 H378 V372 H22Z',F6.dr,k6(4))+R(36,188,328,150,A6.n,k6(3))+R(22,344,356,30,A6.b2,k6(3))+rep(12,i=>C(40+i*29,359,5,A6.b,k6(1.8)))+R(10,372,380,18,A6.b3,k6(3))
 +`<svg x="124" y="186" width="152" height="152" viewBox="0 0 400 400">${f.pl?plateM(f):plateS(f)}</svg>`+R(124,186,152,152,'none',k6(3))+[[70,226],[330,226],[70,300],[330,300]].map(([x,y],i)=>G(`translate(${x},${y}) scale(.15)`,P(cog(12,196,232),i%2?A6.g2:A6.b,k6(9))+C(0,0,90,A6.n)+rot(4,()=>R(-14,-190,28,180,i%2?A6.g2:A6.b)))).join(''),
 hs:[{r:[136,32,128,128],to:'w_lid',n:'rozeta na wieku'},{r:[116,180,168,164],to:f=>f.pl?'w_M':'w_pl',n:'mechanizm w skrzyni',sq:1}].map(h=>({...h,to:h.to}))};
V.w_lid={name:'wieko z rozetą',out:'w_open',draw:f=>wood6()+corner6(()=>rot(8,()=>P(petal(4,40,16),A6.b2,k6(2)))+C(0,0,9,A6.g,k6(2)))+mid(C(0,0,136,A6.b2,k6(4))+dots(24,127,4,A6.b3)+(g6gone(f)?holeR(114):G('scale(.53)',rose6()))),hs:[{r:[86,86,228,228],to:'w_ros',n:'rozeta'}],peel:{top:'w_g2',under:'w_lid',set:'g2',if:f=>!g6gone(f)}};
V.w_ros={name:'rozeta z bliska',out:'w_lid',draw:f=>R(0,0,400,400,gd('#ffe27a','#ffb02e','#ff7a3a'))+corner6(()=>C(0,0,18,A6.b,k6(3))+L('M-8,-8 L8,8',A6.d,4))+mid(g6gone(f)?holeR(214):rose6()),peel:{top:'w_g3',under:'w_ros',set:'g3',if:f=>!g6gone(f)}};
V.w_g2={cut:1,name:'mała rozeta',draw:()=>mid(G('scale(.53)',rose6()))};
V.w_g3={cut:1,name:'rozeta z zębami',draw:()=>mid(`<g class="gr">${rose6()}</g>`)};
/* tarcza słońca (przód) i tarcza księżyca (tył) */
const ZOD=[[[-9,6],[0,-8],[9,6]],[[-8,-6],[8,-6],[0,8]],[[-7,-8],[-7,8],[7,-8],[7,8]],[[-9,0],[0,-7],[9,0],[0,7]],[[-8,8],[0,-9],[8,2]],[[-9,-4],[-2,6],[4,-6],[9,5]]];
const plateS=f=>back6(F6.rg,F6.h2)+front6(F6.pap)+corner6(()=>rot(12,i=>P(petal(6,42,13),i%2?F6.op:F6.bp,k6(1.8)))+C(0,0,8,A6.r,k6(2)))+R(66,10,324,380,'none',`stroke="${A6.b}" stroke-width="3" stroke-dasharray="2 9" stroke-linecap="round"`)
 +mid(C(0,0,139,A6.b,k6(4))+rot(12,i=>P(pie(-15,15,98,134),i%2?A6.g2:A6.w,k6(2.2))+G('translate(0,-116)',L(ZOD[i%6].map((p,j)=>(j?'L':'M')+p).join(''),i%2?A6.w:A6.g,2)+ZOD[i%6].map(([x,y])=>C(x,y,2.6,i%2?A6.w:A6.r)).join('')))+rot(60,()=>L('M0,-91 V-97',A6.d,1.6))+C(0,0,90,gu(90,'#fff07a','#ffa52e'),k6(3))+rot(24,i=>P(petal(30,84,14),i%2?F6.rp:F6.op,k6(1.8)))+`<g class="arr6">${arrow6(74,-150,-30,A6.w,8)}</g>`+C(0,0,38,A6.w,k6(3))
 +`<g class="ptr">${P('M-7,0 L-4,-104 H4 L7,0Z',A6.d)}${rot(8,()=>P('M-5,-13 L0,-24 L5,-13Z',A6.b2,k6(1.4))).replace(/^/,'<g transform="translate(0,-116)">')+C(0,0,14,A6.b2,k6(2.6))+'</g>'}</g>`+C(0,0,17,A6.b,k6(3))+C(0,0,6,A6.d));
const phase=(q,r)=>C(0,0,r,A6.n,k6(2))+(q===0?'':q===4?C(0,0,r-1,A6.s):P(`M0,${-r+1} A${r-1},${r-1} 0 0 ${q<4?1:0} 0,${r-1} A${Math.abs(Math.cos(q*Math.PI/4))*(r-1)+.01},${r-1} 0 0 ${(q<4)===(q<2)?0:1} 0,${-r+1}Z`,A6.s));
const plateM=f=>back6(F6.rt,F6.h3)+front6(F6.noc)+corner6(()=>rot(8,i=>P(petal(6,40,14),i%2?F6.vp:F6.mp,k6(1.8)))+phase(2,11))+R(66,10,324,380,'none',`stroke="${A6.g3}" stroke-width="3" stroke-dasharray="2 9" stroke-linecap="round"`)
 +mid(C(0,0,139,F6.kn,k6(4))+rot(8,i=>G('translate(0,-114) scale(1.1)',G(`rotate(${-i*45})`,phase(i,16))))+rot(8,()=>C(0,-114,3,A6.g3),22.5)+C(0,0,90,gu(90,'#7a5cff','#1fb0d8'),k6(3))+L(pth(spi(0,0,84,46,0,-1080,200)),A6.n,3)+rot(48,()=>L('M0,-84 V-46',A6.n,1.1))+`<g class="arr6">${arrow6(66,150,30,A6.w,8)}</g>`+C(0,0,38,A6.g3,k6(3))
 +`<g class="ptr">${P('M-7,0 L-4,-104 H4 L7,0Z',A6.d)}${C(0,-114,15,A6.s,k6(2.6))}${P('M0,-129 A15,15 0 0 0 0,-99Z',A6.d)}</g>`+C(0,0,17,A6.b,k6(3))+C(0,0,6,A6.d));
V.w_pl={name:'tarcza słońca w skrzyni',out:'w_open',draw:plateS,peel:{top:'w_S',under:'w_M',set:'pl',join:0}};
V.w_S={name:'tarcza słońca',draw:plateS};
V.w_M={name:'tarcza księżyca',out:'w_open',draw:plateM};
/* przekładnia: kto styka się z kim, w którą stronę się kręci (1 = zgodnie z zegarem) */
const G6={w_whl:{s:1,p:'lrtb'},w_whb:{s:-1,p:'lrtb'},w_g3:{p:'lrtb'},w_box:{n:1,p:'l'},w_S:{n:1,p:'l'},w_pl:{n:1,p:'l'},w_M:{n:-1,p:'l'}};
let N6={on:[],jam:0},th6=0,spin6=0,jt6=0;
const nb6=s=>[s%2?[s-1,'l','r']:[s+1,'r','l'],s>1?[s-2,'t','b']:[s+2,'b','t']];
function net6(){const on=[],D=S.t.find(t=>G6[t.view]&&G6[t.view].s&&t.slot!=null);if(D){on.push({t:D,s:G6[D.view].s,q:0});for(let i=0;i<on.length;i++){const a=on[i];for(const[s,o,e]of nb6(a.t.slot)){const b=at(s);if(b&&G6[b.view]&&!on.some(x=>x.t===b)&&G6[a.t.view].p.includes(o)&&G6[b.view].p.includes(e))on.push({t:b,s:-a.s,q:a.q+1,from:a})}}}
 on.forEach(x=>x.bad=G6[x.t.view].n&&G6[x.t.view].n!==x.s);return{on,jam:on.some(x=>x.bad),good:v=>on.some(x=>x.t.view===v&&!x.bad)}}
const rim6={w_whl:[F6.rm],w_whb:[F6.rm],w_g3:[F6.rg],w_box:[F6.rg],w_S:[F6.rg],w_pl:[F6.rg],w_M:[F6.rt]};
/* zęby zazębiają się także w szczelinie między kaflami */
function link6(){const was=N6.jam;N6=net6();jt6=0;if(N6.jam&&!was)sfx('thud');S.t.forEach(t=>t.el.querySelectorAll('.arr6').forEach(e=>{const x=N6.on.find(x=>x.t===t);e.style.filter='';e.setAttribute('class','arr6'+(x&&x.bad?' puls':''));e.querySelectorAll('path').forEach((p,i)=>{if(i%3&&x)p.setAttribute(i%3===1?'stroke':'fill',x.bad?A6.r:'#ffe08a')})}));
 N6.on.forEach(b=>{const a=b.from;if(!a)return;const s0=Math.min(a.t.slot,b.t.slot),h=s0+1===Math.max(a.t.slot,b.t.slot),[X,Y]=bp(Math.max(a.t.slot,b.t.slot),0,0),g=nsG(),id='gp'+s0+(h?'h':'v');g.setAttribute('class','kl');
  g.innerHTML=`<clipPath id="${id}">${h?`<rect x="${X-GAP-1}" y="${Y+148}" width="${GAP+2}" height="104"/>`:`<rect x="${X+148}" y="${Y-GAP-1}" width="104" height="${GAP+2}"/>`}</clipPath><g clip-path="url(#${id})">${[a,b].map((x,i)=>{const[u,w]=bp(x.t.slot,200,200);return G(`translate(${u},${w})`,`<g data-g="${N6.on.indexOf(x)}">${P(cog(24,196,215),rim6[x.t.view][0],k6(3))}</g>`)}).join('')}</g>`});
 turn6()}
const turn6=()=>{N6.on.forEach((x,i)=>{const a=x.s*th6+(x.q%2?7.5:0);x.t.el.querySelectorAll('.gr').forEach(e=>spun(e,a));x.t.el.querySelectorAll('.ptr').forEach(e=>spun(e,x.s*th6*.8));ov.querySelectorAll(`[data-g="${i}"]`).forEach(e=>e.setAttribute('transform',`rotate(${a.toFixed(2)})`))})};
function live6(dt,last){if(busy&&!spin6||!N6.on.length)return;if(N6.jam&&!spin6){jt6+=dt;const u=jt6%1.3;th6+=u<.18?dt*14:u<.4?-dt*11.4545:0}else th6+=dt*(spin6||14);if(last)turn6()}
const D6=()=>S.t.find(t=>route(t.view,'w_mill')),C6=()=>S.t.find(t=>t!==D6()&&(t.view==='w_box'||route(t.view,'w_open')));
const chest6=v=>{const t=C6();return t&&(nav(t,v)||{t})};
const peel6=v=>{const p=chest6(v);return p&&p.e?p:p&&free().length?{t:p.t,slot:free()[0],peel:1}:null};
function plan6(){if(has('w_g2')){const c=chest6('w_lid');return c.e?c:{t:has('w_g2'),slot:c.t.slot,x:'Ta rozeta jest za mała, nie sięga do sąsiednich pól.'}}
 const c=chest6('w_M');if(c.e)return c;const D=D6(),v=D.view==='w_whb'?'w_whb':'w_whl',n=nav(D,v);if(n)return n;const M=c.t,Z=has('w_S'),W=has('w_g3');let best;
 for(const r of [0,2]){const m=v==='w_whl'?[[D,r],[M,r+1],[W,2-r],[Z,3-r]]:[[D,r],[Z,r+1],[W,2-r],[M,3-r]];const k=m.filter(([t,s])=>t.slot!==s);if(!best||k.length<best.length)best=k}
 return{t:best[0][0],slot:best[0][1]}}
FULL[6]=ln=>`<rect x="-406" y="-406" width="812" height="812" fill="${ln?'none':gu(560,'#ffe27a','#ff8a4a','#e02f7a','#5f1a9a')}"/>`+(ln?'':rot(48,i=>L('M0,-300 V-600','#ffe08a',i%2?3:9,'opacity=".45"')))+K('hal',P(cog(48,372,396),gu(396,['#ffc93d',.9],['#d83a2a',1]),k6(5))+C(0,0,360,gu(360,['#7a1f8f',.8],['#d8306a',1]),k6(4))+rot(24,i=>P(petal(284,356,40),i%2?F6.mp:F6.bp,k6(3)))+dots(24,346,5,A6.b3,7.5))
 +K('hal',C(0,0,286,A6.n,k6(4))+rot(12,i=>P(pie(-15,15,226,280),i%2?ga(226,280,'#2a3fd0','#0a9ad8'):ga(226,280,'#ffe9a8','#fffdf0'),k6(3))+G('translate(0,-253) scale(1.5)',L(ZOD[i%6].map((p,j)=>(j?'L':'M')+p).join(''),i%2?A6.w:A6.g,2)+ZOD[i%6].map(([x,y])=>C(x,y,2.8,i%2?A6.w:A6.r)).join(''))))
 +K('hal',P(cog(36,202,218),gu(218,['#ffc93d',.9],['#e8502a',1]),k6(4))+C(0,0,194,gu(194,'#0a5f9a','#3a1fa8'),k6(3))+rot(16,i=>P(petal(112,190,44),i%2?F6.op:F6.up,k6(3)))+rot(16,i=>G('translate(0,-164)',G(`rotate(${-i*22.5})`,phase(i%8,12))),11.25))
 +K('hal',P(cog(24,108,120),gu(120,['#ff5a6a',.85],['#b8145a',1]),k6(4))+C(0,0,102,gu(102,'#fff6c8','#ffc27a'),k6(3))+rot(12,()=>P(petal(38,98,34),F6.bp,k6(3))+L('M0,-52 V-80',A6.r,3)))+K('hal',P(cog(12,42,52),gu(52,'#5cf5d0','#0a8fb0'),k6(3))+C(0,0,34,A6.b2,k6(3))+rot(6,()=>P(petal(4,32,14),A6.w,k6(2))))+C(0,0,10,A6.r,k6(2))+C(0,0,60,'url(#glow)');
CH.push({n:'Koła zębate',m:1,num:'6',e:'g',bg:'#a62c50',sc:[0,3,5,7,8,10,12],base:155.6,t:[['w_mill',0],['w_box',3]],f:{},card:()=>mandCard(10),settled:link6,live:live6,lq:'.gr,.ptr,.arr6',lr:'.gr,.ptr',
 rules:[
 {st:0,check:()=>!S.f.open&&N6.good('w_box'),run:async()=>{const b=has('w_box');spin6=60;sfx('ring');await sleep(700);sfx('ring');await sleep(700);sfx('thud');S.f.open=1;await go(b,'w_open','fade');sfx('chime');busy=true;await sleep(200);spin6=0}},
 {st:3,check:()=>S.f.open&&N6.good('w_S')&&N6.good('w_M'),run:async()=>{spin6=40;sfx('lit');for(let i=0;i<5;i++)setTimeout(()=>sfx('ring'),i*520/FAST);await sleep(2600);spin6=70;S.f.fin=1;const D=D6(),Z=N6.on.find(x=>x.t.view==='w_S'),W=Z.from;paint(D);turn6();
  const seg=[[D.slot,W.t===D?lin(200,200,404,200,10):[[200,200],W.t.slot>D.slot?[200,404]:[200,-4]]]];if(W.t!==D){const a0=W.t.slot>D.slot?0:180;let a1=90;if(W.s>0)while(a1<=a0)a1+=360;else while(a1>=a0)a1-=360;seg.push([W.t.slot,spi(200,200,200,200,a0,a1,60)])}seg.push([Z.t.slot,lin(-2,200,200,200,8)]);
  const g=await roll(seg,3600,{keep:1,r:13,w:6,trail:'#ffe08a'});spin6=30;await finishM(Z.t.slot);spin6=0;g.remove()}}],
 steps:[
 {done:f=>f.open,plan:()=>toPair('w_whb','w_box','h'),h:'Z lewego boku skrzyni wystają zęby. Koło młyńskie też je ma, a strzałka na zamku pokazuje, w którą stronę trzeba go obrócić.'},
 {done:f=>f.g3,plan:()=>has('w_g2')?plan6():peel6('w_ros'),h:'Rozeta na wieku ma zęby. Zdejmij ją w takiej wielkości, żeby sięgała do sąsiednich pól.'},
 {done:f=>f.pl,plan:()=>peel6('w_pl'),h:'Mechanizm w skrzyni ma dwie tarcze, jedna leży na drugiej.'},
 {done:f=>f.fin,plan:plan6,h:'Słońce ma iść w prawo, a księżyc w lewo. Każde następne koło kręci się odwrotnie niż poprzednie.'}]});
