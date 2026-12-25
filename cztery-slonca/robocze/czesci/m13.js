/* ================= MANDALA 13: Zimowa karuzela. Krążek z figurkami ożywa, gdy ogląda się go przez wirujące łopatki ================= */
const Z13={n:'#141a78',b:'#1f3fc0',b2:'#2a7af0',i:'#a8f0ff',w:'#f8fbff',r:'#ff2f4a',r2:'#b80f4a',g:'#ffc92e',g2:'#e0801f',z:'#0a9a6a',z2:'#0a5f5a',d:'#e08a45',d2:'#9a4a3a',d3:'#ffc98a',k:'#0f1244'};
const k13=(w=2.4,c=Z13.k)=>`stroke="${c}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`;
/* noga z dwóch części: biodro, stopa, długości, kierunek zgięcia */
const ik13=(hx,hy,fx,fy,a,b,s)=>{let dx=fx-hx,dy=fy-hy,d=Math.hypot(dx,dy)||1;const m=a+b-.4;if(d>m){fx=hx+dx*m/d;fy=hy+dy*m/d;dx=fx-hx;dy=fy-hy;d=m}const q=(a*a-b*b+d*d)/(2*d),h=Math.sqrt(Math.max(0,a*a-q*q))*s;return[[hx,hy],[hx+dx*q/d-dy*h/d,hy+dy*q/d+dx*h/d],[fx,fy]]};
const fr13=x=>((x%1)+1)%1,f1=x=>+x.toFixed(1);
/* koń z karuzeli w galopie; p to faza ruchu 0..1, kopyta na wysokości 0, patrzy w prawo */
const HC13=[['#fff8e4','#ffce9a','#ff2f4a','#ffc92e'],['#c4562c','#7a2a3c','#0a9a6a','#ffe8b0'],['#4a40dc','#2a1f8c','#ffc92e','#fff8e4']];
function kon13(p,c=0,still){const[b,b2,m,t]=HC13[c],T=Math.PI*2,by=still?0:-4-4*Math.sin(T*(p+.62)),ro=still?0:4.5*Math.sin(T*(p+.32)),sw=still?0:Math.sin(T*(p+.2))*6;
 const leg=(hx,hy,ph,A,H,cx,s,far)=>{const f=fr13(p+ph),x=still?hx+cx+(s>0?-4:8):hx+cx+A*Math.cos(T*f),y=still?0:f<.5?0:-H*Math.sin(T*(f-.5)),q=ik13(hx,hy+by,x,y,21,25,s),d='M'+q.map(v=>v.map(f1).join(',')).join('L'),e=q[2],k=q[1],a=Math.atan2(e[1]-k[1],e[0]-k[0])*180/Math.PI-90;
  return L(d,Z13.k,12.5)+L(d,far?b2:b,8)+G(`translate(${f1(e[0])},${f1(e[1])}) rotate(${f1(a)})`,P('M-5,-5 H5 L8,4 H-6Z',far?Z13.k:c===2?'#0d1226':'#5a1f3a',k13(2)))};
 return leg(-20,-40,.12,25,17,-4,1,1)+leg(20,-40,.56,27,19,4,-1,1)
 +G(`translate(0,${f1(by)}) rotate(${f1(ro)},0,-46)`,P(`M-30,-55 C-44,${f1(-64+sw)} -58,${f1(-56+sw)} -70,${f1(-40+sw*1.6)} C-60,${f1(-44+sw)} -56,${f1(-38+sw)} -56,${f1(-30+sw)} C-48,-40 -42,-42 -30,-42Z`,m,k13())
  +P('M-34,-46 C-36,-60 -20,-65 -2,-60 C12,-57 20,-60 30,-68 L40,-50 C38,-38 28,-32 10,-32 C-4,-29 -20,-27 -29,-34 C-33,-37 -34,-41 -34,-46Z',b,k13(3))
  +P('M12,-55 C22,-64 28,-78 35,-91 L39,-101 L45,-92 C54,-88 63,-78 68,-71 C70,-64 63,-60 57,-62 C52,-62 49,-66 46,-66 C45,-58 41,-48 34,-42Z',b,k13(3))+P('M14,-52 C22,-60 30,-62 38,-50 C36,-44 30,-40 24,-42Z',b)
  +P('M38,-97 C28,-96 24,-88 27,-84 C18,-83 17,-74 20,-71 C11,-69 10,-60 13,-55 L24,-60 C31,-70 35,-82 41,-92Z',m,k13())
  +P('M-15,-62 C-8,-58 6,-57 13,-61 L12,-42 C4,-37 -8,-37 -14,-42Z',m,k13())+P('M-12,-59 C-7,-66 6,-66 10,-60 C4,-56 -6,-56 -12,-59Z',t,k13())+L('M-13,-44 C-6,-40 4,-40 11,-44',t,2.6)+C(-1,-48,3.2,t)
  +L('M47,-91 L51,-67 M50,-76 L62,-82 M15,-46 Q26,-38 37,-50',c===2?Z13.g:Z13.r,2.6)+C(48,-84,2.6,Z13.k)+C(62,-68,1.3,Z13.k)+C(26,-43,2.6,t))
 +leg(-22,-40,0,25,17,-4,1,0)+leg(22,-40,.44,27,19,4,-1,0)+EL(-21,f1(-45+by),7.6,7,b)+EL(20,f1(-46+by),7.6,7.4,b)}
/* gil w locie; p to faza ruchu skrzydeł */
function gil13(p){const T=Math.PI*2,a=Math.sin(T*p),s=.55+.45*Math.abs(Math.sin(T*p+.6)),y=-3*Math.cos(T*p),w=(c,dx,k)=>`<g transform="translate(${dx},-9) rotate(${f1(-6+a*14)}) scale(1,${(a>=0?1:-1)*f1(Math.max(.35,Math.abs(a))*k*10)/10})">${P('M11,1 C10,-20 -2,-38 -20,-48 C-20,-41 -24,-39 -30,-40 C-28,-34 -31,-31 -37,-30 C-33,-25 -35,-21 -40,-19 C-30,-8 -18,1 -6,4Z',c,k13(2.4))}${L('M4,-4 C-2,-16 -12,-25 -24,-30',Z13.w,4.4)}</g>`;
 return G(`translate(0,${f1(y)})`,w('#3a3abc',6,.92)+P('M-22,-1 L-48,-8 L-44,0 L-50,6 L-22,6Z',Z13.k,k13(2))+P('M-28,2 C-24,-14 -8,-21 8,-21 C22,-22 31,-13 29,-2 C27,12 12,18 -4,17 C-16,16 -24,11 -28,2Z','#7a9cf0',k13(2.8))+P('M-26,6 C-24,11 -16,16 -6,17 C0,8 -12,2 -26,6Z',Z13.w)+P('M27,-9 C32,4 18,18 -2,17 C-6,10 -2,0 8,-6 C14,-10 22,-12 27,-9Z',Z13.r)
 +P('M12,-21 C24,-23 32,-13 30,-7 C24,-8 18,-10 14,-14 C10,-16 9,-19 12,-21Z',Z13.k)+P('M28,-12 L39,-8 L29,-3Z','#22205c',k13(2))+C(20,-12,2.4,Z13.w)+C(20.6,-12,1.3,Z13.k)+w(Z13.k,-2,1))}
/* pierścień figurek: faza cofa się z każdą kolejną, więc przy obrocie o jedną działkę ruch idzie naprzód */
const ring13=(n,r,s,fn,c=1)=>rot(n,i=>G(`translate(0,${-r}) scale(${s})`,fn(fr13((n-i)*c/n),i)));
/*VIEWS*/
const mid13=s=>G('translate(200,200)',s);
/* ---- krążki o promieniu 176: podest karuzeli z końmi, trzy talerze z gilami, daszek, wiatraczek ---- */
const drew13=(r,c=Z13.d,l=Z13.d2)=>C(0,0,r,c,k13(4))+rep(5,i=>C(0,0,r-14-i*28,'none',`stroke="${l}" stroke-width="1.6" opacity=".45"`));
const dis13=h=>drew13(176,'#ffb05a')+C(0,0,168,Z13.r,k13(3))+rot(36,i=>P('M-7,-162 L0,-175 L7,-162Z',i%3?Z13.g:Z13.w))+C(0,0,159,ga(89,159,'#ffd07a','#fff0c4'),k13(3))+(h===1?ring13(12,95,.6,p=>kon13(p)):'')+C(0,0,89,ga(30,89,'#12c08a','#0a6a8a'),k13(3))+rot(12,()=>P(petal(30,85,24),gv('#ff7a6a','#ff1f5a'),k13(2.4))+P(petal(40,76,11),gv('#fff27a','#ffb01f')))+rot(12,()=>C(0,-78,4.4,Z13.w,k13(1.6)),15)+C(0,0,30,Z13.g,k13(3))+rot(12,()=>P('M-4,-20 L0,-28 L4,-20Z',Z13.r2))+C(0,0,11,Z13.w,k13(3));
const NB13=[10,12,14];
const tal13=(k,e)=>{const n=NB13[k],c=[Z13.b2,'#0ab09a','#9a4ff0'][k];return C(0,0,176,'#fffaf0',k13(4))+C(0,0,168,'none',`stroke="${c}" stroke-width="7"`)+rot(n*3,i=>i%3?C(0,-157,2.6,c):P('M0,-163 C6,-157 6,-153 0,-148 C-6,-153 -6,-157 0,-163Z',c))+C(0,0,146,'none',`stroke="${c}" stroke-width="2"`)+(e?'':ring13(n,106,.66,p=>gil13(p),2))+C(0,0,70,'none',`stroke="${c}" stroke-width="2"`)+rot(n,()=>P(petal(16,64,[19,16,14][k]),gv(ton(c,.1,1.05,-20),ton(c,-.06,1.1,20)),k13(1.8))+P(petal(24,56,6),'#fffaf0'))+rot(n,()=>C(0,-60,2.6,Z13.r),180/n)+C(0,0,15,Z13.g,k13(2.4))};
const can13=()=>rot(12,i=>P('M0,0 L-42,-157 Q-36,-178 -21,-170 Q-13,-181 0,-172 Q13,-181 21,-170 Q36,-178 42,-157Z',i%2?gu(180,'#ff8a3a','#ff2f4a','#d00f6a'):gu(180,'#ffe9a0','#fffdf4','#ffd8ea'))+P('M0,0 L42,-157 Q36,-178 21,-170 Q13,-181 8,-174Z',i%2?Z13.r2:'#ffce9a','opacity=".45"')+P('M0,0 L-42,-157 Q-36,-178 -21,-170 Q-13,-181 0,-172 Q13,-181 21,-170 Q36,-178 42,-157Z','none',k13(3.4))+L('M-41,-153 Q0,-138 41,-153',i%2?Z13.g:Z13.r,3))+rot(12,()=>C(0,-152,5.6,Z13.g,k13(2)),15)+C(0,0,44,Z13.g,k13(3))+rot(12,i=>P(petal(12,40,11),i%2?gv('#ff7a6a','#ff1f5a'):Z13.w,k13(1.6)))+C(0,0,11,Z13.g2,k13(3));
const fan13=(o=1)=>rot(12,()=>P('M-5,-40 L-8,-70 L-20,-163 Q-2,-181 19,-167 L8,-70 L5,-40Z',Z13.d3,k13(3))+P('M0,-44 L1,-173 Q11,-172 19,-167 L8,-70 L5,-44Z',Z13.d,'opacity=".95"')+L('M-10,-116 L-14,-156','#fbeed0',2.6))+C(0,0,46,Z13.d,k13(3.4))+rot(12,i=>P(petal(16,42,10),i%2?Z13.r:Z13.z,k13(1.6)))+C(0,0,15,Z13.g,k13(3))+C(0,0,5,Z13.d2);
/* krążek w ruchu: to, co widać gołym okiem, zlewa się w kręgi */
const bl13=(r,w,c,o)=>C(0,0,r,'none',`stroke="${c}" stroke-width="${w}" opacity="${o}"`);
const roz13=k=>(k==='h'?drew13(176,'#ffb05a')+C(0,0,168,Z13.r,k13(3))+bl13(166,8,Z13.g,.5)+C(0,0,159,'#ffe6b0',k13(3))+bl13(99,8,'#5a1f3a',.5)+bl13(110,16,'#fff8e4',.7)+bl13(110,16,Z13.k,.16)+bl13(126,18,'#fff8e4',.95)+bl13(125,9,Z13.r,.5)+bl13(141,14,'#fff8e4',.6)+bl13(141,10,Z13.r,.28)+bl13(151,6,Z13.k,.14)+C(0,0,89,Z13.z,k13(3))+bl13(58,48,Z13.r,.7)+bl13(58,20,Z13.g,.5)+C(0,0,30,Z13.g,k13(3))+C(0,0,11,Z13.w,k13(3))
 :C(0,0,176,'#fffaf0',k13(4))+bl13(168,7,[Z13.b2,'#0ab09a','#9a4ff0'][k],1)+bl13(156,9,[Z13.b2,'#0ab09a','#9a4ff0'][k],.4)+bl13(96,12,Z13.r,.5)+bl13(106,16,'#7a9cf0',.6)+bl13(110,40,Z13.k,.2)+bl13(130,10,Z13.k,.2)+bl13(40,46,[Z13.b2,'#0ab09a','#9a4ff0'][k],.6)+C(0,0,15,Z13.g,k13(2.4)))
 +`<g class="wir">${rot(5,i=>P('M0,-92 L-13,-158 A158,158 0 0 1 13,-158Z',i%2?'#fff':Z13.k,`opacity="${i%2?.13:.07}"`))}</g>`;
/* to samo oglądane przez łopatki: krążek przeskakuje o jedną dwunastą obrotu, więc figurki stoją i się ruszają */
const zyw13=(k,e)=>`<g class="stb">${k==='h'?dis13(1):tal13(k,e)}</g>`+bl13(108,136,Z13.d3,.13)+`<g class="wir2">${rot(12,()=>P('M-5,-40 L-20,-163 Q-2,-181 19,-167 L5,-40Z',Z13.d3,'opacity=".1"'))}</g>`+C(0,0,24,Z13.d,k13(3))+C(0,0,10,Z13.g,k13(2.4));
/* ---- piramidka z góry: talerz na osi, cztery świeczki ---- */
const swi13=(x,y,s)=>G(`translate(${x},${y}) scale(${s})`,C(0,0,84,'url(#glow)','class="puls"')+C(0,0,34,Z13.g,k13(3.4))+C(0,0,26,Z13.g2,k13(2))+C(0,0,19,'#fff8e4',k13(3))+P('M0,-15 C9,-5 8,6 0,9 C-8,6 -9,-5 0,-15Z','#ff9a2e')+P('M0,-8 C5,-2 4,4 0,6 C-4,4 -5,-2 0,-8Z','#fffac0'));
const gal13=(x,y,a,s=1)=>G(`translate(${x},${y}) rotate(${a}) scale(${s})`,L('M0,0 C20,-6 50,-4 78,4',Z13.d2,5)+rep(11,i=>L(`M${6+i*6.6},${-1.4-Math.sin(i/3.4)*2} l${9+i%2*2},${-15+i*.6} M${6+i*6.6},${-1.4-Math.sin(i/3.4)*2} l${9+i%2*2},${15-i*.6}`,i%2?Z13.z:'#2fc07a',4.4))+C(20,10,6.4,Z13.r,k13(2))+C(32,13,6.4,Z13.r,k13(2))+C(18,8,1.8,'#fff')+C(30,11,1.8,'#fff'));
const stol13=()=>R(0,0,400,400,gr('#ff4f6a','#b80f4a','#7a0a4a'))+rep(9,i=>R(i*50-5,0,10,400,'#d81f55','opacity=".55"')+R(0,i*50-5,400,10,'#d81f55','opacity=".55"'))+rep(8,i=>rep(8,j=>(i+j)%2?'':G(`translate(${i*50+25},${j*50+25})`,L('M-7,0 H7 M0,-7 V7 M-5,-5 L5,5 M-5,5 L5,-5','#ffb0c4',1.8))))+gal13(150,16,0,1.05)+gal13(250,386,180,1.05)+gal13(14,250,-90,1.05)+gal13(386,150,90,1.05)+C(200,200,188,'#8a0a4a','opacity=".6"')+EL(204,208,184,182,'#000','opacity=".22"')+swi13(44,44,1)+swi13(356,44,1)+swi13(44,356,1)+swi13(356,356,1);
const pl13=()=>C(0,0,176,Z13.z,k13(4))+C(0,0,164,gu(164,'#12b08a','#0a4a7a'),k13(2.4))+rot(24,i=>C(0,-170,2.6,i%2?Z13.g:Z13.w))+rot(8,()=>L('M0,-50 V-150 M-12,-140 L0,-126 L12,-140 M-16,-118 L0,-100 L16,-118 M-10,-86 L0,-76 L10,-86','#3fcca4',4))+C(0,0,40,Z13.d3,k13(3))+rot(8,()=>L('M0,-16 V-34',Z13.d2,2.4))+C(0,0,9,Z13.g,k13(3));
/* ---- pejzaż ---- */
const fl13=(n,s,k=1)=>rep(n,i=>{const r=rng(i*7+s);r();return C(f1(r()*400),f1(r()*400),f1((1+r()*2)*k),Z13.w,`opacity="${(.55+r()*.45).toFixed(2)}"`)});
/* padający śnieg: dwie kopie jedna nad drugą, żeby pętla nie miała szwu */
const snow13=(n,s,k=1)=>{const f=fl13(n,s,k);return K('snw',f+G('translate(0,-400)',f))};
const sky13=(s=5)=>R(0,0,400,400,'url(#z13s)')+P('M-10,58 C50,14 110,100 186,52 S330,8 410,62 V400 H-10Z',gl(0,30,0,190,'#ff5fd2','#9a3ff5','#3a30d8'))+P('M-10,112 C60,72 130,150 210,104 S340,72 410,124 V400 H-10Z',gl(0,84,0,300,'#8affa8','#1fe0c0','#1f90f2','#2f48e0'))+stars(s,34,'#fff',170);
const jod13=(x,y,s,sn=1)=>G(`translate(${x},${y}) scale(${s})`,R(-6,-14,12,18,Z13.d2,k13(2.4))+[0,1,2,3].map(i=>{const w=46-i*9,b=-10-i*24,t=b-44;return P(`M${-w},${b} Q${-w*.55},${b-16} ${-w*.32},${b-24} L0,${t} L${w*.32},${b-24} Q${w*.55},${b-16} ${w},${b} Q${w*.5},${b+8} 0,${b+5} Q${-w*.5},${b+8} ${-w},${b}Z`,i%2?'#0f8c6c':'#0a6c60',k13(2.6))+(sn?P(`M0,${t} L${w*.32},${b-24} Q${w*.1},${b-26} 2,${b-30} Q${-w*.14},${b-25} ${-w*.32},${b-24}Z`,Z13.w)+L(`M${w*.62},${b-11} Q${w*.8},${b-4} ${w-3},${b-1} M${-w*.62},${b-11} Q${-w*.8},${b-4} ${-w+3},${b-1}`,Z13.w,3):'')}).join(''));
const gw13=(r,o='')=>P(starPoly2(5,r,r*.46),Z13.g,k13(Math.max(1.4,r*.1))+o)+P(starPoly2(5,r*.6,r*.28),'#fffac0')+C(-r*.16,-r*.2,r*.1,'#fff');
function starPoly2(n,a,b){let d='';for(let i=0;i<n*2;i++){const q=pm(i%2?b:a,i*180/n);d+=(i?'L':'M')+f1(q[0])+','+f1(q[1])}return d+'Z'}
/* sanie: przód w prawo, płozy na wysokości 0; st to gwiazda w środku */
const san13=st=>L('M-50,-6 V-20 M-14,-6 V-16 M22,-6 V-18',Z13.d2,5)+(st?G('translate(-14,-64) rotate(-12)',C(0,0,50,'url(#glow)','class="puls"')+gw13(32)):'')
 +P('M-62,-24 C-70,-58 -58,-72 -46,-70 C-40,-66 -42,-52 -34,-44 C-18,-34 8,-34 22,-42 C32,-48 34,-62 46,-64 C54,-60 52,-34 34,-20 C22,-14 -40,-12 -54,-16 C-60,-18 -61,-20 -62,-24Z',Z13.r,k13(3.4))+P('M-58,-28 C-40,-20 14,-20 38,-32 C36,-24 30,-18 24,-17 C6,-13 -40,-13 -53,-17 C-57,-19 -58,-23 -58,-28Z',Z13.r2)+L('M-55,-62 C-54,-44 -44,-34 -30,-32 C-10,-30 14,-32 28,-40',Z13.g,3)+[[-40,-24],[-16,-24],[8,-25]].map(([x,y])=>C(x,y,3.4,Z13.g,k13(1.4))).join('')
 +L('M-72,-4 H40 C58,-4 66,-16 60,-28 C56,-34 48,-30 50,-24',Z13.k,8)+L('M-72,-4 H40 C58,-4 66,-16 60,-28 C56,-34 48,-30 50,-24',Z13.g,4);
const cho13k=()=>EL(114,-14,8,16,'none',`stroke="${Z13.k}" stroke-width="7.6" transform="rotate(60 114 -14)"`)+EL(114,-14,8,16,'none',`stroke="${Z13.g}" stroke-width="4" transform="rotate(60 114 -14)"`);
/* droga: wysokość śniegu w punkcie x, liczona z krzywych Béziera */
const by13=(S0,x)=>{const s=S0.find(q=>x<=q[6])||S0.at(-1);let a=0,b=1;for(let i=0;i<22;i++){const t=(a+b)/2,u=1-t,X=u*u*u*s[0]+3*u*u*t*s[2]+3*u*t*t*s[4]+t*t*t*s[6];X<x?a=t:b=t}const t=a,u=1-t;return u*u*u*s[1]+3*u*u*t*s[3]+3*u*t*t*s[5]+t*t*t*s[7]};
const RW13=[[-6,105,30,104,50,102,90,103],[90,103,130,104,170,108,220,128],[220,128,270,148,330,186,408,262]],RT13=[[-6,260,34,298,66,322,120,334],[120,334,174,346,230,350,410,348]];
const rd13=S0=>'M'+S0[0].slice(0,2)+S0.map(q=>` C${q.slice(2,4)} ${q.slice(4,6)} ${q.slice(6)}`).join('');
/* droga przez dwa kafle: wzgórze, przerwa, plac z choinką */
const ry13=x=>x<=400?by13(RW13,x):x<412?by13(RW13,400)+(by13(RT13,0)-by13(RW13,400))*(x-400)/12:by13(RT13,x-412);
/* zaprzęg na drodze Y w punkcie x: sanie i koń mają każde swój kąt nachylenia */
const zap13=(Y,x,st,p)=>{const S1=.82,ag=(a,b)=>Math.atan2(Y(b)-Y(a),b-a)*180/Math.PI,xh=x+122,a=ag(x-46,x+34),b=ag(xh-22,xh+22),y=(Y(x-46)+Y(x+34))/2+2,yh=(Y(xh-22)+Y(xh+22))/2+2,w=(X,Y0,q,u,v)=>{const c=Math.cos(q*Math.PI/180),s=Math.sin(q*Math.PI/180);return f1(X+(u*c-v*s)*S1)+','+f1(Y0+(u*s+v*c)*S1)};
 return L('M'+w(x,y,a,36,-24)+'L'+w(xh,yh,b,14,-48),Z13.k,7)+G(`translate(${f1(x)},${f1(y)}) rotate(${f1(a)}) scale(${S1})`,san13(st))+G(`translate(${f1(xh)},${f1(yh)}) rotate(${f1(b)}) scale(${S1})`,(p==null?kon13(0,0,1):kon13(p))+EL(20,-52,8,17,'none',`stroke="${Z13.g}" stroke-width="5" transform="rotate(16 20 -52)"`)+[-62,-48,-36].map((q,i)=>C(28+i*2,q+2,3.4,Z13.g,k13(1.4))).join(''))+L('M'+w(x,y,a,30,-26)+'L'+w(xh,yh,b,12,-46),Z13.g2,3)};
/* wzgórze: droga na lewym brzegu na wysokości 105, na prawym około 254; h: 0 sanie czekają, 1 zaprzęg stoi, 2 pusta droga */
const wzg13=f=>sky13(5)+C(330,62,60,'url(#moong)','opacity=".6"')+C(330,62,30,'#fffbe0')+C(320,54,5,'#ffe0a0')+C(338,70,7,'#ffe0a0')+mount('M-20,330 L60,150 L120,220 L190,110 L260,210 L320,150 L430,300 V340 H-20Z',gv('#9a7cff','#4a4af0','#1fa8e8'),'M190,110 L164,150 L178,146 L190,160 L204,144 L222,156Z M60,150 L42,190 L56,184 L66,196 L80,176Z M320,150 L302,170 L318,168 L328,178 L340,164Z')
 +jod13(330,206,.9)+jod13(372,238,.72)
 +P(rd13(RW13)+' V405 H-6Z',Z13.w,k13(4))+P('M-6,128 C60,124 150,132 210,158 S330,226 405,310 V405 H-6Z','#d6e4ff')+P('M-6,214 C80,190 170,226 230,264 S330,350 380,405 H-6Z','#b8ceff')+L('M-6,113 C40,111 60,110 100,112 S170,118 216,138 S318,192 406,276','#8fb0ff',2.6,'stroke-dasharray="16 7"')
 +(f.wz?'':f.hor?zap13(ry13,92,1):G('translate(92,105) scale(.82)',san13(1)+G('translate(-26,2)',L('M60,-24 C84,-26 104,-20 124,-6',Z13.d2,5)+G('translate(22,2)',cho13k()))))
 +jod13(64,300,1.06)+jod13(140,372,1.3)+jod13(20,378,1.1)+L('M208,252 q16,10 22,24 M238,300 q14,12 18,24 M170,170 q20,2 34,12','#8fb0ff',3)+snow13(26,40);
/* choinka: wierzchołek (200,64), podstawa na wysokości 330; on = zapalona */
const cho13=(on,s=1)=>{const T=[[150,86,322],[128,84,264],[104,78,210],[80,70,160],[54,56,116]],bb=['#ffc92e','#ff2f4a','#a8f0ff','#ff6ac8'];return R(-15,318,30,34,Z13.d2,k13(3.4))+T.map(([w,h,y],i)=>{const n=5+((T.length-i)>>1),q=2*w/n;let d=`M0,${y-h-22} C${-w*.2},${y-h+20} ${-w*.55},${y-26} ${-w},${y-6}`;for(let j=0;j<n;j++)d+=` q${f1(q/2)},${f1(17-Math.abs(j-(n-1)/2)*1.6)} ${f1(q)},0`;d+=` C${w*.55},${y-26} ${w*.2},${y-h+20} 0,${y-h-22}Z`;return P(d,i%2?'#12a474':'#0a7c64',k13(3.4))+P(`M0,${y-h-18} C${w*.2},${y-h+20} ${w*.55},${y-26} ${w-6},${y-6} q${f1(-q/2)},14 ${f1(-q)},0 C${w*.4},${y-30} ${w*.1},${y-h+30} 0,${y-h-18}Z`,Z13.z2,'opacity=".55"')
   +L(`M${-w*.86},${y-14} Q0,${y+16} ${w*.72},${y-24}`,on?'#fff0a0':Z13.g,on?5:3.4)+rep(4+(T.length-i>>1),j=>{const u=(j+.5)/(4+(T.length-i>>1)),x=-w*.86*(1-u)*(1-u)+2*(1-u)*u*0+u*u*w*.72,yy=(1-u)*(1-u)*(y-14)+2*(1-u)*u*(y+16)+u*u*(y-24);return(on?C(f1(x),f1(yy+7),20,'url(#glow)',`class="puls" style="animation-delay:${-(i*3+j)*.37}s"`):'')+C(f1(x),f1(yy+7),6.6,bb[(i+j)%4],k13(2))+C(f1(x-2),f1(yy+5),1.8,'#fff')})
   +L(`M${-w+4},${y-8} q${f1(q*.4)},8 ${f1(q*.8)},2 M${w-4},${y-8} q${f1(-q*.4)},8 ${f1(-q*.8)},2`,Z13.w,5)}).join('')};

/* ---- jarmark ---- */
/* domki z oświetlonymi oknami: x, szerokość, wysokość ściany, kolor */
const dom13=(x,w,h,c,k=0)=>G(`translate(${x},300)`,R(0,-h,w,h+4,c,k13(3))+P(`M-7,${-h+3} L${w/2},${-h-w*.62} L${w+7},${-h+3}Z`,Z13.w,k13(3))+P(`M4,${-h+1} L${w/2},${-h-w*.48} L${w-4},${-h+1}Z`,c)+L(`M4,${-h+1} H${w-4}`,Z13.k,2.4)+C(w/2,-h-w*.16,w*.1,'#ffe060',k13(2))
 +rep(2,i=>rep(Math.floor(w/26),j=>{const n=Math.floor(w/26),q=w/n;return -h+12+i*30>-16?'':R(j*q+q/2-7,-h+12+i*30,14,17,(i*3+j+k)%4?'#ffe060':'#2a2a9a',k13(2))+L(`M${f1(j*q+q/2)},${-h+12+i*30} v17`,Z13.k,1.6)})));
/* girlanda z żarówkami między dwoma punktami */
const gir13=(x0,y0,x1,y1,d,n,s=1)=>L(`M${x0},${y0} Q${(x0+x1)/2},${(y0+y1)/2+d*2} ${x1},${y1}`,Z13.k,2)+rep(n,i=>{const t=(i+.5)/n,u=1-t,x=u*u*x0+2*u*t*(x0+x1)/2+t*t*x1,y=u*u*y0+2*u*t*((y0+y1)/2+d*2)+t*t*y1;return C(f1(x),f1(y+4*s),11*s,'url(#glow)',`class="puls" style="animation-delay:${-i*.43}s"`)+C(f1(x),f1(y+4*s),3.6*s,['#ffe04a','#ff6a8a','#8ff0ff','#ffe04a'][i%4],k13(1.4))});
/* karuzela z boku; środek podestu w (0,0), czubek daszka (0,-196) */
const kar13=f=>EL(0,10,116,20,'#0b1430','opacity=".25"')+P('M-104,0 V16 A104,17 0 0 0 104,16 V0Z',Z13.r2,k13(3))+rep(13,i=>{const a=(i+.5)*Math.PI/13,x=-Math.cos(a)*104,y=Math.sin(a)*17+9;return C(f1(x),f1(y),3.2,'#ffe04a',k13(1.2))})+EL(0,0,104,17,'#ffb867',k13(3))
 +[-34,34].map((x,i)=>L(`M${x},-8 V-122`,Z13.g2,3.4)+G(`translate(${x},-22) scale(.36)`,kon13(0,2,1))).join('')+R(-13,-124,26,124,Z13.r,k13(2.6))+rep(6,i=>L(`M-13,${-8-i*20} L13,${-22-i*20}`,Z13.g,4))
 +[[-72,0],[0,1],[72,0]].map(([x,c],i)=>L(`M${x},${i===1?8:4} V-124`,Z13.g,4)+(f.hor&&i===2?'':G(`translate(${x},${i===1?-4:-12}) scale(.44)`,kon13(0,c,1)))).join('')
 +(f.kc?EL(0,-126,104,15,'none',`stroke="${Z13.g}" stroke-width="6"`)+L('M-104,-126 H104 M-52,-139 L52,-113 M52,-139 L-52,-113',Z13.g2,3)+C(0,-126,7,Z13.g,k13(2.4))+(f.fk?'':G('translate(0,-134)',wia13()))
  :P('M-108,-124 A108,15 0 0 0 108,-124 Q50,-150 0,-196 Q-50,-150 -108,-124Z','#fff8e4',k13(3))+[-3,-1,1].map(i=>{const x=i*36,x2=(i+1)*36,e=v=>f1(-124+15*Math.sqrt(1-(v/108)**2));return P(`M${x},${e(x)} L${x2},${e(x2)} Q${f1(x2*.46)},-150 0,-196 Q${f1(x*.46)},-150 ${x},${e(x)}Z`,Z13.r,k13(2))}).join('')+rep(9,i=>{const x=-96+i*24,y=-124+15*Math.sqrt(1-(x/108)**2);return P(`M${x-12},${f1(y-2)} Q${x},${f1(y+20)} ${x+12},${f1(y-2)}Z`,i%2?Z13.r:'#fff8e4',k13(2))+C(x,f1(y+9),2.4,Z13.g,k13(1.2))})+P('M-7,-190 Q0,-204 7,-190Z',Z13.g,k13(2)))
 +(f.kc?'':L('M0,-196 V-222',Z13.k,3)+P('M0,-222 Q14,-226 26,-217 Q14,-212 0,-210Z',Z13.g,k13(2))+C(0,-198,6,Z13.g,k13(2)));
/* wiatraczek z boku: dwanaście pochylonych łopatek */
function wia13(rx=74,ry=13){return rep(12,j=>{const i=[0,11,1,10,2,9,3,8,4,7,5,6][j],a=(i*30-90)*Math.PI/180,x=Math.cos(a)*rx,y=Math.sin(a)*ry,d=-Math.sin(a)*rx*.12+1,e=Math.cos(a)*3;return P(`M${f1(x*.2-d*.3)},${f1(y*.2-3)} L${f1(x-d)},${f1(y-6-e)} L${f1(x+d)},${f1(y+6-e)} L${f1(x*.2+d*.3)},${f1(y*.2+3)}Z`,i>6?Z13.d:Z13.d3,k13(1.8))})+EL(0,0,rx*.24,ry*.62,Z13.d,k13(2))+C(0,-3,5,Z13.g,k13(1.8))}
/* kram z talerzami; punkt (0,0) na ziemi pośrodku */
const mt13=(k,r)=>{const c=[Z13.b2,'#0ab09a','#9a4ff0'][k],n=NB13[k];return C(0,0,r,'#fffaf0',k13(2.2))+C(0,0,r*.86,'none',`stroke="${c}" stroke-width="${r*.13}"`)+rot(n,()=>EL(0,-r*.56,r*.1,r*.075,Z13.r)+EL(r*.05,-r*.62,r*.09,r*.05,Z13.k))+rot(n>12?7:n/2,()=>P(petal(r*.02,r*.34,r*.12),c))+C(0,0,r*.08,Z13.g)};
const krm13=f=>EL(0,6,64,9,'#0b1430','opacity=".22"')+R(-56,-112,112,72,'#5a1f3a',k13(2.6))+rep(6,i=>L(`M${-47+i*19},-110 V-42`,'#8a3048',2))+[0,1,2].map(k=>G(`translate(${-37+k*37},-62)`,f['t'+k]?L('M-8,14 L0,-6 L8,14',Z13.d2,3):mt13(k,16.5))).join('')
 +R(-62,-44,124,46,Z13.d,k13(3))+rep(5,i=>L(`M${-38+i*19},-42 V0`,Z13.d2,2.2))+R(-66,-50,132,10,Z13.d3,k13(2.6))+[[-44,Z13.r],[-30,'#ffc92e'],[34,Z13.r]].map(([x,c])=>P(`M${x},-54 c-6,-9 -15,-1 0,11 c15,-12 6,-20 0,-11Z`,c,k13(1.6))).join('')
 +R(-60,-116,5,72,Z13.d2,k13(2))+R(55,-116,5,72,Z13.d2,k13(2))+rep(6,i=>P(`M${-66+i*22},-110 L${-54+i*18},-140 H${-36+i*18} L${-44+i*22},-110 q-11,14 -22,0Z`,i%2?'#fff8e4':Z13.r,k13(2.2)))+P('M-60,-138 C-50,-156 -30,-146 -18,-151 C0,-160 22,-146 36,-151 C52,-154 62,-146 60,-138Z',Z13.w,k13(2.4));
const bal13=(x,y,s)=>G(`translate(${x},${y}) scale(${s})`,EL(2,4,40,7,'#0b1430','opacity=".18"')+C(0,-22,27,Z13.w,k13(3))+C(0,-60,19,Z13.w,k13(3))+C(0,-88,13,Z13.w,k13(3))+L('M-17,-64 L-40,-82 M-40,-82 l-9,-2 m9,2 l-3,-9 M17,-64 L38,-76 M38,-76 l9,0 m-9,0 l5,-8',Z13.d2,3.4)+P('M-14,-75 Q0,-67 14,-75 L15,-70 Q0,-61 -14,-69Z',Z13.r,k13(2))+P('M6,-70 L14,-52 L5,-50 L0,-66Z',Z13.r,k13(2))+C(-5,-91,1.8,Z13.k)+C(5,-91,1.8,Z13.k)+P('M0,-88 L13,-85 L0,-83Z','#ff8a2a',k13(1.4))+C(0,-58,2.2,Z13.k)+C(0,-48,2.2,Z13.k)+R(-15,-101,30,5,Z13.k)+R(-10,-117,20,18,Z13.k,k13(2))+R(-10,-104,20,4,Z13.r));
const jar13=f=>sky13(9)+dom13(-14,64,104,'#a02fb8')+dom13(54,54,82,'#2f4fd8',1)+dom13(196,56,92,'#d8305c',2)+dom13(346,62,112,'#0a8fcc',1)+dom13(296,50,76,'#a02fb8',2)+jod13(118,306,.8)
 +P('M-6,296 C70,282 140,290 206,286 S330,282 406,292 V406 H-6Z',Z13.w,k13(3.4))+P('M-6,336 C80,316 200,330 260,342 S360,336 406,330 V406 H-6Z','#d6e4ff')+P('M-6,384 C100,362 240,386 406,366 V406 H-6Z','#b8ceff')
 +G('translate(262,132) scale(.5)',cho13(f.gw)+(f.gw?C(0,62,60,'url(#glow)')+G('translate(0,60)',gw13(26)):''))
 +(f.gw?G('translate(182,316) scale(.46)',san13(0)+G('translate(142,2)',kon13(0,0,1))):'')
 +G('translate(112,318)',kar13(f))+G('translate(332,372)',krm13(f))+bal13(228,384,.56)+gir13(-4,34,206,20,20,9)+gir13(206,20,404,40,20,8)+L('M206,20 V-4',Z13.k,2)+L('M20,356 q14,-4 22,2 M52,364 q14,-4 22,2 M246,352 q12,-4 20,2 M178,372 q12,-4 20,2','#8fb0ff',3)+snow13(24,71);
/* kram z bliska: trzy talerze na stojakach */
const pol13=(x,y,k,on)=>EL(x,y+58,40,7,'#000','opacity=".25"')+L(`M${x-22},${y+56} L${x-6},${y-10} M${x+22},${y+56} L${x+6},${y-10} M${x-30},${y+46} H${x+30}`,Z13.d2,6)+(on?G(`translate(${x},${y}) scale(.324)`,tal13(k)):L(`M${x-22},${y+56} L${x},${y-30} L${x+22},${y+56}`,Z13.d,3));
const piz13=(x,y,s,c,t)=>G(`translate(${x},${y}) scale(${s})`,P('M0,-10 C-12,-28 -34,-10 0,22 C34,-10 12,-28 0,-10Z',c,k13(2.6))+P('M0,-4 C-9,-17 -24,-6 0,14 C24,-6 9,-17 0,-4Z','none',`stroke="${t}" stroke-width="2.6" stroke-dasharray="1 5" stroke-linecap="round"`)+C(0,2,3,t));
const kra13=f=>R(0,0,400,400,'#5a1f3a')+rep(9,i=>L(`M${i*46+16},0 V300`,'#8a3048',4)+L(`M${i*46+19},${40+i*37%90} v40`,'#42143a',2.4))+R(-6,150,412,8,'#a83c4a')+C(200,120,190,'url(#glow)','opacity=".55"')
 +rep(8,i=>P(`M${i*50},-6 V56 q25,34 50,0 V-6Z`,i%2?'#fff8e4':Z13.r,k13(3.4))+L(`M${i*50+5},54 q20,24 40,0`,i%2?Z13.r:Z13.g,2.6))+[[50,70],[100,82],[150,70],[250,70],[300,82],[350,70]].map(([x,l],i)=>L(`M${x},56 V${56+l-22}`,Z13.g,2)+(i%2?piz13(x,56+l,.92,'#d8602a','#fff6dc'):G(`translate(${x},${56+l})`,C(0,0,15,[Z13.r,0,Z13.b2,0,Z13.z][i]||Z13.g,k13(2.4))+R(-4,-20,8,7,Z13.g,k13(1.6))+L('M-13,-3 Q0,6 13,-3 M-11,5 Q0,13 11,5','#fff',2)+C(-5,-7,3,'#fff')))).join('')
 +[0,1,2].map(k=>pol13([76,200,324][k],232,k,!f['t'+k])).join('')
 +R(-6,292,412,20,Z13.d3,k13(3.4))+R(-6,312,412,94,Z13.d,k13(3.4))+rep(8,i=>L(`M${i*52+18},314 V404`,Z13.d2,3))+P('M40,292 H360 V346 L340,366 L320,346 L300,366 L280,346 L260,366 L240,346 L220,366 L200,346 L180,366 L160,346 L140,366 L120,346 L100,366 L80,346 L60,366 L40,346Z',Z13.r2,k13(3))+rep(8,i=>C(60+i*40,330,9,'none','stroke="#ffb8c8" stroke-width="2.4"')+L(`M${60+i*40},318 v24 M${48+i*40},330 h24`,'#ffb8c8',2.4))
 +[[24,290,1],[136,290,.9],[262,290,.94],[380,290,1]].map(([x,y,s],i)=>G(`translate(${x},${y}) scale(${s})`,i%2?R(-13,-18,26,18,'#d8602a',k13(2))+L('M-9,-13 h18 M-9,-6 h18','#fff6dc',1.8):C(0,-11,11,Z13.r,k13(2.2))+P('M0,-22 q8,-9 13,-3 q-5,7 -13,3Z',Z13.z,k13(1.6)))).join('');
/* talerz z bliska na stojaku */
const tlo13=()=>R(0,0,400,400,'#5a1f3a')+rep(6,i=>L(`M${i*76+10},0 V330`,'#8a3048',6)+L(`M${i*76+18},${30+i*61%130} v70`,'#42143a',3))+C(200,170,240,'url(#glow)','opacity=".6"')+R(-6,346,412,60,Z13.d3,k13(4))+L('M0,362 H400',Z13.d,3)+EL(200,372,150,11,'#000','opacity=".22"');
const sto13=()=>L('M130,374 L188,96 M270,374 L212,96',Z13.k,17)+L('M130,374 L188,96 M270,374 L212,96',Z13.d2,11)+L('M104,336 H296',Z13.k,19)+L('M104,336 H296',Z13.d,13)+C(200,92,13,Z13.g,k13(3));
/* plac z choinką: droga ze wzgórza wchodzi z lewej na wysokości około 266 */
const YP13=x=>by13(RT13,x);
const pla13=f=>sky13(3)+C(200,190,200,'url(#moong)','opacity=".35"')+G('translate(0,-34)',dom13(300,58,64,'#2f4fd8',1)+dom13(352,60,88,'#a02fb8'))+jod13(30,262,.66)+jod13(272,270,.7)
 +P('M-6,254 C40,262 90,262 140,262 S300,256 406,262 V406 H-6Z',Z13.w,k13(3.4))+EL(210,322,150,20,'#b8ceff')
 +G('translate(210,24) scale(.86)',cho13(f.gw)+(f.gw?C(0,62,110,'url(#glow)','class="puls"')+G('translate(0,56)',gw13(34)):L('M0,60 V40',Z13.d2,5)))
 +P(rd13(RT13)+' V406 H-6Z','#f4f8ff')+L('M-6,268 C34,306 66,330 120,342 S230,358 410,356','#8fb0ff',2.6,'stroke-dasharray="16 7"')+P('M-6,330 C60,372 180,392 300,384 S380,380 406,384 V406 H-6Z','#d6e4ff')
 +(f.gw?zap13(YP13,104,0):'')+bal13(366,392,.7)+L('M60,384 q14,-4 24,2 M170,392 q14,-4 24,2','#8fb0ff',3)+snow13(26,17);
/* ---- z góry ---- */
/* choinka z góry, promień 128 */
const gal13t=(r0,r1,w,c,c2)=>P(petal(r0,r1,w),c,k13(2))+L(`M0,${-r0-6} V${-r1+9}`,c2,1.8)+rep(4,i=>{const y=r0+(r1-r0)*(.3+i*.15);return L(`M0,${f1(-y)} l${f1(-w*.34)},${f1(-w*.34)} M0,${f1(-y)} l${f1(w*.34)},${f1(-w*.34)}`,c2,1.8)})+P(`M${f1(-w*.24)},${f1(-r1+w*.62)} Q0,${f1(-r1+w*.4)} ${f1(w*.24)},${f1(-r1+w*.62)} L0,${-r1-1}Z`,Z13.w,k13(1.2));
const gor13=(o={})=>rot(24,()=>gal13t(70,128,22,'#0a625c','#2fc07a'),7.5)+rot(24,()=>gal13t(56,115,21,'#0f8c6c','#3fd494'))+(o.p?rot(12,i=>C(0,-88,5,['#ffc92e','#ff2f4a'][i%2],k13(1.6)),15):C(0,0,93,'none',`stroke="${Z13.g}" stroke-width="3"`)+rot(24,i=>C(0,-93,5,['#ffc92e','#ff2f4a','#a8f0ff'][i%3],k13(1.6))))
 +rot(12,()=>gal13t(30,84,22,'#0a625c','#2fc07a'),15)+rot(12,()=>gal13t(22,72,19,'#12a474','#5fe4a4'))+C(0,0,55,'none',`stroke="${Z13.g}" stroke-width="2.6"`)+rot(12,i=>C(0,-55,9,'url(#glow)')+C(0,-55,4.4,i%2?'#ff6a8a':'#ffe04a',k13(1.4)),15)+rot(12,()=>gal13t(10,44,13,'#0a7c64','#5fe4a4'),15)
 +C(0,0,62,'url(#glow)','class="puls"')+P(starPoly2(5,36,17),Z13.g,k13(2.6))+rot(5,()=>P('M0,-36 L0,0 L10,-13.800Z','#fffac0','opacity=".85"'))+C(0,0,6,'#fff',k13(1.6));
/* ptaki, które usiadły na gałęziach */
const sit13=(r=106,s=.66)=>rot(12,()=>G(`translate(0,${-r}) scale(${s})`,gil13(0)));
/* śnieg wokół karuzeli widziany z góry; ścieżka odchodzi w prawo na wysokości 105..128 */
const lat13=(x,y)=>G(`translate(${x},${y})`,C(0,0,58,'url(#glow)','class="puls"')+EL(4,5,20,19,'#0b1430','opacity=".18"')+C(0,0,18,'#2a1f5c',k13(2.6))+rot(8,()=>P('M-5,-4 L0,-16 L5,-4Z','#ffe04a',k13(1.6)))+C(0,0,5,'#fffac0',k13(1.6)));
const pre13=(x,y,a,c,c2,s=22)=>G(`translate(${x},${y}) rotate(${a})`,R(-s+4,-s+5,s*2,s*2,'#0b1430','opacity=".18"')+R(-s,-s,s*2,s*2,c,k13(2.6))+R(-4,-s,8,s*2,c2)+R(-s,-4,s*2,8,c2)+R(-s,-s,s*2,s*2,'none',k13(2.6))+P('M0,0 C-14,-16 -20,0 0,0 C14,-16 20,0 0,0Z',c2,k13(2))+C(0,0,4,c2,k13(1.6)));
const slad13=(x,y,a,n)=>G(`translate(${x},${y}) rotate(${a})`,rep(n,i=>EL(i*15,i%2?4:-4,4.4,2.6,'#9ab8ff')));
const gnd13=()=>R(0,0,400,400,'#d6e4ff')+P('M-6,-6 H180 C120,30 40,60 -6,150Z','#f0f6ff')+P('M-6,300 C80,330 120,380 130,406 H-6Z','#bcd2ff')+P('M406,240 C370,300 330,360 260,406 H406Z','#bcd2ff')
 +P('M190,103 H406 V130 H190Z',Z13.w)+L('M200,105 H406','#7a9cf0',2.6)+L('M200,113 H406','#8fb0ff',2.6,'stroke-dasharray="16 7"')+L('M330,131 H406','#b8ceff',3)
 +slad13(6,330,28,5)+slad13(20,60,-38,4)+slad13(300,392,-40,5)+lat13(36,36)+lat13(364,364)+lat13(36,364)+pre13(356,46,14,Z13.b2,Z13.g,19)+EL(206,210,186,184,'#0b1430','opacity=".2"');
/* konie bez jednego: karuzela stoi, a miejsce na górze jest puste */
const dis13x=()=>dis13(0)+rot(12,i=>i?G('translate(0,-95) scale(.6)',kon13(fr13((12-i)/12),0,0)):'');
/* ---- chata ---- */
const izbW='M0,0H400V400H0Z M34,24V206H226V24Z';
/* podłaźniczka: czubek świerka zawieszony pod sufitem, wierzchołkiem w dół */
const pod13=(x,y,s)=>G(`translate(${x},${y}) scale(${s})`,L('M0,-60 V0 M-30,8 L0,-26 L30,8',Z13.g,2.6)+[[46,6,34],[38,30,34],[28,54,32],[17,76,30]].map(([w,b,h],i)=>P(`M${-w},${b-4} Q${-w*.5},${b-14} 0,${b-10} Q${w*.5},${b-14} ${w},${b-4} Q${w*.5},${b+8} ${w*.3},${b+h*.6} L0,${b+h} L${-w*.3},${b+h*.6} Q${-w*.5},${b+8} ${-w},${b-4}Z`,i%2?'#12a474':'#0a7c64',k13(2.6))+L(`M${-w*.7},${b} Q0,${b+16} ${w*.7},${b}`,'#ffe6b0',2.6,'stroke-dasharray="4 3"')).join('')
 +[[-40,12,Z13.r],[40,12,Z13.r],[-24,40,'#ffc92e'],[25,42,'#ffc92e'],[0,26,Z13.r],[-12,68,Z13.r],[13,70,'#ffc92e']].map(([x,y,c])=>L(`M${x},${y-12} V${y-5}`,Z13.k,1.4)+C(x,y,7,c,k13(2))+C(x-2,y-2,1.8,'#fff')).join('')+G('translate(0,118)',L('M0,-14 V-8',Z13.g,2)+rot(8,i=>P(petal(1,13,6),i%2?Z13.r:Z13.w,k13(1.4)))+C(0,0,3,Z13.g)));
/* piramidka z boku; środek podstawy w (0,0) */
const pir13=f=>EL(0,8,96,13,'#000','opacity=".25"')+P('M-86,-4 L-94,10 H94 L86,-4Z',Z13.z,k13(3))+EL(0,-4,86,9,'#2fc07a',k13(2.6))+R(-5,-150,10,146,Z13.d,k13(2.4))
 +(f.np?'':EL(0,-46,58,9,'#fffaf0',k13(2.6))+EL(0,-46,47,6.6,'none',`stroke="${[Z13.b2,'#0ab09a','#9a4ff0'][f.pl]}" stroke-width="3"`)+rep(5,i=>G(`translate(${-40+i*20},${-56-(i%2)*5}) scale(.2)`,gil13(i/5))))
 +(f.np?EL(0,-46,40,6,Z13.d3,k13(2.4)):'')+[[-66,2],[-30,8],[30,8],[66,2]].map(([x,y])=>G(`translate(${x},${y})`,C(0,-52,44,'url(#glow)','class="puls"')+EL(0,-8,11,4,Z13.g,k13(2))+R(-5,-38,10,30,'#fff8e4',k13(2))+K('flick',P('M0,-60 C7,-50 6,-42 0,-39 C-6,-42 -7,-50 0,-60Z','#ff9a2e')+P('M0,-53 C4,-47 3,-42 0,-41 C-3,-42 -4,-47 0,-53Z','#fffac0')))).join('')
 +(f.fp?C(0,-153,6,Z13.g,k13(2.2)):G('translate(0,-154)',wia13(76,14)));
/* izba bez okna (wycięte) */
const izb13=f=>`<defs><clipPath id="c13w"><path clip-rule="evenodd" d="${izbW}"/></clipPath></defs><g clip-path="url(#c13w)">${R(0,0,400,400,'#d8603a')+rep(9,i=>R(-4,i*46-14,408,46,i%2?'#d8603a':'#ea763f',k13(2.6))+L(`M${(i*97)%300+20},${i*46+2} h${60+i*31%70} M${(i*151)%320},${i*46+16} h44`,'#a83a3c',2.4))+rep(8,i=>L(`M0,${i*46+32} H400`,'#ffe0a8',3,'stroke-dasharray="14 5" opacity=".55"'))+C(300,236,190,'url(#glow)','opacity=".8"')}</g>`
 +P('M22,12H238V218H22Z M34,24V206H226V24Z','#ffc98a',k13(3)+' fill-rule="evenodd"')+R(126,24,8,182,'#ffc98a',k13(2.2))+R(34,112,192,7,'#ffc98a',k13(2.2))
 +[[34,24,1,1],[226,24,-1,1],[34,206,1,-1],[226,206,-1,-1]].map(([x,y,a,b])=>G(`translate(${x},${y}) scale(${a},${b})`,P('M0,0 H30 Q12,7 9,16 Q7,24 0,30Z','#f0f8ff','opacity=".85"')+L('M4,4 L20,20 M11,11 V22 M11,11 H22','#9ad0ff',1.8))).join('')
 +[1,-1].map(d=>G(`translate(${d>0?14:246},12) scale(${d},1)`,P('M0,0 H46 C44,60 30,96 14,122 L16,132 C24,160 22,186 20,206 H-4 C-6,170 -6,60 0,0Z',Z13.r,k13(2.6))+L('M12,4 C12,50 8,90 6,120 M26,4 C24,50 16,90 10,120 M38,4 C36,44 24,84 13,116 M6,136 C10,160 10,184 8,204',Z13.r2,2.4)+rep(4,i=>C(20-i*3,24+i*26,3,'#fff8e4'))+P('M-3,118 Q8,112 18,120 L18,130 Q8,124 -3,130Z',Z13.g,k13(2)))).join('')
 +R(6,5,248,9,Z13.d2,k13(2.4))+C(6,9.500,7,Z13.g,k13(2))+C(254,9.500,7,Z13.g,k13(2))+R(12,214,236,13,'#ffb060',k13(3))
 +G('translate(66,214)',L('M0,0 C10,-10 30,-12 54,-6',Z13.d2,3)+rep(7,i=>L(`M${4+i*7},${-4-i%3} l5,-11 M${4+i*7},${-4-i%3} l8,-3`,i%2?Z13.z:'#2fc07a',3))+C(12,-4,4.4,Z13.r,k13(1.4))+C(20,-2,4.4,Z13.r,k13(1.4)))+G('translate(188,214)',R(-9,-16,18,16,'#fff8e4',k13(2))+P('M9,-13 q9,3 0,10','none',k13(2))+L('M-9,-9 h18',Z13.r,2.6)+K('puffy',L('M-3,-20 q-4,-6 0,-11 q4,-5 0,-10 M4,-21 q-4,-5 0,-9','#fff',2)))
 +pod13(316,44,.94)
 +P('M-6,318 L30,292 H370 L406,318 V406 H-6Z',Z13.r2,k13(3.4))+`<g opacity=".5">${rep(9,i=>L(`M${40+i*40},294 L${10+i*47.500},404`,'#ff6a80',4))+[300,316,338,366].map((y,i)=>L(`M${30-i*10},${y} H${370+i*10}`,'#ff6a80',3+i)).join('')}</g>`
 +G('translate(44,338)',EL(4,8,44,9,'#000','opacity=".22"')+EL(0,2,42,11,'#fffaf0',k13(2.6))+[[-18,-7],[0,-10],[17,-7],[-8,-18],[10,-19]].map(([x,y],i)=>C(x,y,10,i%2?Z13.r:'#ff7a2a',k13(2))+C(x-3,y-3,2.4,'#fff','opacity=".7"')).join('')+EL(0,4,34,6,'none',`stroke="${Z13.b2}" stroke-width="2.4"`))
 +G('translate(282,344)',pir13(f));
/* ---- widoki ---- */
/* gdzie jest wiatraczek, daszek i talerz: fp zdjęty z piramidki, fk nie ma go na karuzeli, kc daszek zdjęty, np piramidka bez talerza, pl numer talerza, t0..t2 zdjęte z kramu */
const pv13=f=>f.pt?(f.fp?'p_ple':'p_pfe'):f.np?(f.fp?'p_pi0':'p_pir'):(f.fp?'p_pl':'p_pf')+f.pl,kv13=f=>f.kc?(f.fk?'p_kr1':'p_kw'):f.fk?'p_kar':'p_ka2',iz13=f=>f.od?'p_izb':'p_dom';
V.p_jar={name:'jarmark',hs:f=>[{r:[46,84,132,132],to:kv13,n:'czubek karuzeli'},{r:[204,146,112,112],to:'p_cho',n:'choinka'},{r:[272,226,120,120],to:'p_kra',n:'kram z talerzami'}],draw:f=>jar13(f)};
V.p_kr1={name:'karuzela widziana z góry',out:'p_jar',draw:f=>gnd13()+mid13(f.hor?dis13x()+C(0,0,9,Z13.g,k13(2.4)):roz13('h'))};
V.p_kw={name:'karuzela pod wiatraczkiem',out:'p_jar',peel:{top:'p_fan',under:'p_kr1',set:'fk',if:f=>f.hor},draw:f=>gnd13()+mid13(f.hor?dis13x()+fan13():zyw13('h'))};
V.p_can={cut:1,name:'daszek karuzeli',draw:f=>mid13(can13()+(f.cg?gor13({p:f.pg})+(f.pg?K('sit',sit13()):''):''))};
V.p_kar={name:'daszek karuzeli widziany z góry',out:'p_jar',peel:{top:'p_can',under:'p_kr1',set:'kc'},draw:()=>gnd13()+mid13(can13())};
V.p_ka2={name:'daszek karuzeli widziany z góry',out:'p_jar',peel:{top:'p_can',under:'p_kw',set:'kc'},draw:()=>gnd13()+mid13(can13())};
V.p_cho={name:'choinka',out:'p_jar',hs:f=>f.gw?[{r:[150,12,120,120],to:'p_gor',n:'gwiazda'}]:[],draw:f=>pla13(f)};
V.p_gor={cut:1,name:'choinka widziana z góry',out:'p_cho',draw:f=>mid13(gor13({p:f.pg})+(f.pg?K('sit',sit13()):''))};
V.p_kra={name:'kram z talerzami',out:'p_jar',hs:f=>[0,1,2].map(k=>({r:[[17,141,265][k],173,118,118],to:f['t'+k]?'p_tb'+k:'p_ta'+k,n:f['t'+k]?'pusty stojak':'talerz z gilami'})),draw:f=>kra13(f)};
[0,1,2].forEach(k=>{const to=i=>i<0||i>2?undefined:f=>(f['t'+i]?'p_tb':'p_ta')+i,L0={out:'p_kra',left:to(k-1),right:to(k+1)};
 V['p_ta'+k]={name:'talerz z gilami na stojaku',...L0,peel:{top:'p_tl'+k,under:'p_tb'+k,set:'t'+k},draw:()=>tlo13()+sto13()+mid13(tal13(k))};
 V['p_tb'+k]={name:'pusty stojak',...L0,draw:()=>tlo13()+sto13()};
 V['p_tl'+k]={cut:1,name:'talerz z gilami',draw:()=>mid13(tal13(k))};
 V['p_pl'+k]={name:'piramidka z talerzem',out:iz13,peel:{top:'p_tl'+k,under:'p_pi0',set:'np'},draw:()=>stol13()+mid13(tal13(k))};
 V['p_pf'+k]={name:'talerz pod wiatraczkiem',out:iz13,peel:{top:'p_fan',under:'p_pl'+k,set:'fp'},draw:()=>stol13()+mid13(zyw13(k))}});
/* gdy świeci gwiazda, żywe ptaki dają się zdjąć z talerza */
V.p_pf1.peel={get top(){return S&&S.f.gw?'p_ptk':'p_fan'},get under(){return S&&S.f.gw?'p_pfe':'p_pl1'},get set(){return S&&S.f.gw?'pt':'fp'}};
V.p_pfe={name:'talerz bez ptaków pod wiatraczkiem',out:iz13,peel:{top:'p_fan',under:'p_ple',set:'fp'},draw:()=>stol13()+mid13(zyw13(1,1))};
V.p_ple={name:'talerz bez ptaków',out:iz13,draw:()=>stol13()+mid13(tal13(1,1))};
V.p_pir={name:'piramidka na świeczki widziana z góry',out:iz13,peel:{top:'p_fan',under:'p_pi0',set:'fp'},draw:()=>stol13()+mid13(pl13()+K('wsl',fan13()))};
V.p_pi0={name:'piramidka bez wiatraczka',out:iz13,draw:()=>stol13()+mid13(pl13())};
V.p_fan={cut:1,name:'wiatraczek z dwunastoma łopatkami',draw:()=>mid13(fan13())};
V.p_ptk={cut:1,name:'żywe gile',draw:()=>mid13(C(0,0,106,'none','stroke="#d6e4ff" stroke-width="66" opacity=".5"')+K('stb',ring13(12,106,.66,p=>gil13(p),2)))};
const HI13=()=>[{r:[222,130,120,120],to:pv13,n:'piramidka na świeczki'}];
V.p_izb={cut:1,name:'chata',hs:HI13,draw:f=>izb13(f)};
V.p_wzg={name:'wzgórze z saniami',draw:f=>wzg13(f)};
V.p_dom={name:'chata z widokiem na wzgórze',hs:HI13,peel:{top:'p_izb',under:'p_wzg',set:'od'},draw:f=>wzg13(f)+izb13(f)};
/* ---- ruch ---- */
const jin13=(n,st=170)=>{for(let i=0;i<n;i++)setTimeout(()=>[3136,3951,5274].forEach((q,j)=>note(q*(1+(i%2)*.06),j*.012,.16,.022,'sine')),i*st/FAST)};
/* koń z najwyższego miejsca biegnie dalej prosto, po ścieżce za szwem; pozostałe galopują w miejscu */
async function gon13(a,b){const F=Array.from({length:12},(_,i)=>kon13(i/12)),r=a.el.querySelector('.stb'),[ax,ay]=bp(a.slot,0,0),[bx,by]=bp(b.slot,0,0),g=nsG(),t0=performance.now();let last=-1;
 r.classList.remove('stb');r.style.animation='none';r.closest('.art').style.animation='none';r.innerHTML=dis13(0)+rot(12,i=>i?G('translate(0,-95) scale(.6)','<g class="kf"></g>'):'');const H=[...r.querySelectorAll('.kf')];sfx('gallop');jin13(12,210);
 await tween(2700,u=>{const t=((performance.now()-t0)*FAST/67|0),e=u<.75?u*1.12:.84+(1-(1-(u-.75)*4)**2)*.16,X=200+e*(12+200+214),h=X-ax*0,k=.6+.22*Math.min(Math.max((X-260)/160,0),1),y=X<=406?105:by13(RW13,X-412)+2,q=X<=412?0:Math.atan2(by13(RW13,X-412+18)-by13(RW13,X-412-18),36)*180/Math.PI;
  if(t!==last){last=t;H.forEach((el,j)=>el.innerHTML=F[(12-(j+1)+t)%12]);g.innerHTML=F[t%12]}
  g.setAttribute('transform',`translate(${f1(ax+X)},${f1(ay+y)}) rotate(${f1(q)}) scale(${k.toFixed(3)})`)});
 S.f.hor=1;paint(a);paint(b);g.remove();jin13(3,120);sfx('chime')}
/* zaprzęg zjeżdża do choinki, a gwiazda wędruje na jej czubek */
async function zja13(a,b){const[ax,ay]=bp(a.slot,0,0);S.f.wz=1;paint(a);const g=nsG();g.setAttribute('transform',`translate(${ax},${ay})`);sfx('gallop');jin13(26);
 await tween(4300,u=>{const e=u*u*(3-2*u);g.innerHTML=zap13(ry13,92+e*(412+104-92),1,u<.98?fr13(u*7.5):null)});g.innerHTML=zap13(ry13,516,0);await sleep(200);sfx('in');
 await fly(C(0,0,62,'url(#glow)')+gw13(32),[[b.slot,99,276,.82,16],[b.slot,60,170,.9,-60],[b.slot,120,60,1,-200],[b.slot,210,40,1.05,-340],[b.slot,210,72,.86,-360]],2100);S.f.gw=1;paint(b);g.remove();sfx('lit');
 const w=nsG(),[x,y]=bp(b.slot,210,72);w.innerHTML=G(`translate(${x},${y})`,C(0,0,240,'url(#glow)'));await anim(w,[{opacity:0},{opacity:1,offset:.25},{opacity:0}],1500);w.remove();await anim(a.el,[{opacity:1},{opacity:0}],700);kill(a);delete S.f.wz}
/* gile siadają na gałęziach */
async function sia13(a,b){const s=a.slot;kill(a);const g=nsG(),[x,y]=bp(b.slot,200,200);let last=-1;const F=Array.from({length:12},(_,i)=>gil13(i/12));g.innerHTML=G(`translate(${x},${y})`,rot(12,()=>'<g class="pt"></g>'));const H=[...g.querySelectorAll('.pt')];sfx('chime');
 await tween(2300,u=>{const e=1-(1-u)**3,t=u*26|0;H.forEach((el,i)=>{el.setAttribute('transform',`rotate(${f1((1-e)*150)}) translate(0,${f1(-106-Math.sin(u*Math.PI)*22)}) scale(${(.66+Math.sin(u*Math.PI)*.1).toFixed(3)})`);if(t!==last)el.innerHTML=F[u>.95?0:(t+i*2)%12]});last=t});
 S.f.pg=1;rr();g.remove();[0,2,4,7].forEach((d,i)=>note(deg(d,2),i*.09,1.6,.09,'sine'))}
/* ---- podpowiedzi ---- */
const T13=()=>pick('p_jar')[0],I13=()=>pick(iz13(S.f))[0];
/* brak wolnego pola: odłóż na miejsce coś, co teraz nie jest potrzebne */
function luz13(){const f=S.f,T=T13(),I=I13();for(const k of[0,2,1]){const p=has('p_tl'+k);if(p)return nav(T,'p_tb'+k)||{t:p,slot:T.slot}}
 const w=has('p_fan');if(w)return nav(I,pv13(f))||{t:w,slot:I.slot};const c=has('p_can');if(c&&!f.cg)return nav(T,kv13(f))||{t:c,slot:T.slot};const h=has('p_wzg');return h?nav(I,'p_izb')||{t:I,slot:h.slot}:null}
const zd13=(v,o)=>{const t=pick(v)[0];return t&&(!o&&!free().length?luz13():nav(t,v)||{t,slot:o?o.slot:free()[0],peel:1})};
const cn13=()=>zd13(kv13(S.f));
/* wiatraczek na karuzelę (k) albo na piramidkę */
function wi13(k){const f=S.f,T=T13(),I=I13(),w=has('p_fan');if(!f.kc&&(k||!f.fk))return cn13();const o=k?T:I,v=k?'p_kr1':pv13(f);return nav(o,v)||(w?{t:w,slot:o.slot}:zd13(k?pv13(f):'p_kw',o))}
const st13=v=>S.f.od?toPair(v,v==='p_kw'?'p_wzg':'p_cho','h'):zd13('p_dom');
FULL[13]=ln=>`<rect x="-406" y="-406" width="812" height="812" fill="${ln?'none':gu(560,'#2ff0c0','#1f8ae8','#3a2ac8','#180a66')}"/>`
 +K('hal',rot(24,i=>G('translate(0,-383)',i%2?C(0,0,5,Z13.g)+C(0,0,11,'none',`stroke="${Z13.g}" stroke-width="2"`):rot(6,()=>L('M0,0 V-19 M-5,-17 L0,-11 L5,-17 M-4,-9 L0,-5 L4,-9',Z13.i,2.6)))))
 +K('hal',G('scale(2.03)',can13())+rot(12,i=>G('translate(0,-277) scale(.62)',kon13(.1,i%2?0:1))))
 +K('hal',G('scale(2.03)',gor13({p:1})+sit13()));
CH[17]={n:'Zimowa karuzela',m:1,e:'n',bg:'#1f3fc8',sc:[0,2,4,5,7,9,11],base:196,t:[['p_dom',0],['p_jar',3]],f:{fk:1,np:1},card:()=>mandCard(17),
 rules:[
 {a:'p_kw',b:'p_wzg',dir:'h',if:f=>!f.hor,st:2,run:gon13},
 {a:'p_wzg',b:'p_cho',dir:'h',if:f=>f.hor&&!f.gw,st:3,run:zja13},
 {stack:1,mute:1,a:'p_fan',b:v=>/^p_(kr1|pi0|pl\d|ple)$/.test(v),eat:1,run:async(a,b)=>{const f=S.f,v=b.view;kill(a);if(v==='p_kr1'){delete f.fk;b.view='p_kw'}else{delete f.fp;b.view=pv13(f)}rr();const ok=v==='p_kr1'&&!f.hor||v==='p_pl1';if(ok){sfx('lit');await sleep(600)}else sfx('tick')}},
 /* nowy talerz wsuwa się pod wiatraczek, a poprzedni wraca na kram */
 {stack:1,mute:1,a:v=>/^p_tl\d$/.test(v),b:v=>/^p_(pi0|pir|pl\d|pf\d)$/.test(v),eat:1,run:async(a,b)=>{const f=S.f,k=+a.view[4],o=f.np?null:f.pl;kill(a);if(o!=null){delete f['t'+o];S.t.forEach(t=>{if(t.view==='p_tb'+o)t.view='p_ta'+o})}delete f.np;f.pl=k;b.view=pv13(f);rr();if(!f.fp&&k===1){sfx('lit');await sleep(600)}else sfx('tick')}},
 {stack:1,mute:1,a:'p_ptk',b:(v,f)=>v==='p_gor'||v==='p_can'&&f.cg,eat:1,run:sia13},
 {stack:1,a:v=>v==='p_gor'||v==='p_can',b:v=>v==='p_can'||v==='p_gor',if:f=>f.pt&&!f.cg,run:async(a,b)=>{kill(a);S.f.cg=1;b.view='p_can';rr();await sleep(500)}},
 {check:()=>S.f.pg&&S.f.cg&&!S.f.fin,run:()=>finishM(has('p_can').slot)}],
 steps:[
 {done:f=>f.kc||f.hor,plan:cn13,h:'Pod daszkiem karuzeli coś się kręci. Przybliż jego czubek i zajrzyj pod spód.'},
 {done:f=>!f.fk||f.hor,plan:()=>wi13(1),h:'Konie kręcą się tak szybko, że zlewają się w smugi. Trzeba na nie popatrzeć przez szczeliny. Koło z dwunastoma szczelinami obraca się w chacie, nad świeczkami.'},
 {done:f=>f.hor,plan:()=>st13('p_kw'),h:'Konie galopują. Od karuzeli odchodzi w prawo ścieżka, a sanie za oknem chaty czekają na konia.'},
 {done:f=>f.gw,plan:()=>st13('p_wzg'),h:'Droga ze wzgórza opada w prawo. Na jarmarku stoi choinka, której czegoś brakuje.'},
 {done:f=>f.gw&&!f.fp,plan:()=>wi13(0),h:'Karuzela już stoi. Wiatraczek przyda się teraz z powrotem nad świeczkami.'},
 {done:f=>f.gw&&!f.np&&f.pl===1&&!f.fp||f.pt,plan:()=>{const I=I13(),p=has('p_tl1');return nav(I,pv13(S.f))||(p?{t:p,slot:I.slot}:zd13('p_ta1',I))},h:'Pod wiatraczkiem zmieści się talerz z kramu. Gile mają machać skrzydłami w miejscu, a nie krążyć. Policz łopatki i policz ptaki.'},
 {done:f=>f.pg,plan:()=>{const f=S.f,p=has('p_ptk'),T=f.cg?has('p_can'):T13(),n=f.cg?null:nav(T,'p_gor');return n||(p?{t:p,slot:T.slot}:zd13('p_pf1',T))},h:'Gile ożyły i dają się zdjąć z talerza. Szukają gałęzi, na których mogą usiąść. Przybliż gwiazdę na choince.'},
 {done:f=>f.pg&&f.cg,plan:()=>{const c=has('p_can');return c?nav(T13(),'p_gor')||{t:T13(),slot:c.slot}:cn13()},h:'Choinka z góry też jest okrągła. Pasuje pod nią coś, co leżało na karuzeli.'}]};
