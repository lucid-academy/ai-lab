/* ================= WITRAŻ 1: Iris. Trzy farby na jednym kartonie, trzy szkła i trzy ukryte rysunki ================= */
const G19={r:'#ff1f3c',g:'#14c552',b:'#2450ff'},N19={r:'czerwone szkło',g:'zielone szkło',b:'niebieskie szkło'},Q19=['r','g','b'];
const TU={c:'#00dcff',m:'#ff2ee6',y:'#ffe800'};
/* ---- styl okna: grecka waza czarnofigurowa. Glina to szkło, czarne figury to ołów i farba, a rysy w czerni przepuszczają światło ---- */
const CZ19={g:'#e2521c',g2:'#a8300e',g3:'#571508',g4:'#1d0709',n:'#0a0507',n2:'#231216',r:'#ffa367',k:'#f3e3c4',k2:'#c8a878',p:'#96162c',p2:'#560b1b',z:'#f2ac30',z2:'#9c4f0c'};
/* rysa wydrapana w czarnej farbie */
const ry19=(d,w=1.7,c=CZ19.r,e='')=>L(d,c,w,e);
const czn19=()=>gv('#1d0f12',CZ19.n);
const pur19=()=>gv(CZ19.p,CZ19.p2),kos19=()=>gd('#fff3d8',CZ19.k,CZ19.k2);
const obw19=(w=1.5,c=CZ19.r)=>`stroke="${c}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`;
/* tło: skorupy rozbitej wazy sklejone ołowiem. Kwadrat pęka losowo, zawsze w poprzek największego kawałka */
const SKO19=new Map(),sko19=(z,n)=>{const k=z+'|'+n;let A=SKO19.get(k);if(A)return A;const r=rng(z*7919+17),pol=p=>Math.abs(p.reduce((s,[x,y],i)=>{const[u,v]=p[(i+1)%p.length];return s+x*v-u*y},0))/2;A=[[[-6,-6],[406,-6],[406,406],[-6,406]]];
 while(A.length<n){let q=0,m=0;A.forEach((p,i)=>{const s=pol(p)*(.75+r()*.5);if(s>m){m=s;q=i}});const p=A[q],N=p.length,c=p.reduce(([a,b],[x,y])=>[a+x/N,b+y/N],[0,0]);let xx=0,yy=0,xy=0;p.forEach(([x,y])=>{x-=c[0];y-=c[1];xx+=x*x;yy+=y*y;xy+=x*y});
  /* cięcie w poprzek dłuższej osi, trochę na ukos */
  const a=.5*Math.atan2(2*xy,xx-yy)+Math.PI/2+(r()-.5)*1.1,ux=Math.cos(a),uy=Math.sin(a),o=[c[0]+(r()-.5)*16,c[1]+(r()-.5)*16],s=p.map(([x,y])=>(x-o[0])*uy-(y-o[1])*ux),B=[[],[]],X=[];
  p.forEach((v,i)=>{const j=(i+1)%N,w=p[j];B[s[i]>0?0:1].push(v);if(s[i]>0!==s[j]>0){const t=s[i]/(s[i]-s[j]),x=[v[0]+(w[0]-v[0])*t,v[1]+(w[1]-v[1])*t];X.push(x);B[0].push(x);B[1].push(x)}});
  if(X.length!==2||B.some(b=>b.length<3)){A[q]=p;continue}
  /* pęknięcie jest lekko złamane */
  const l=Math.hypot(X[1][0]-X[0][0],X[1][1]-X[0][1]),t=.35+r()*.3,g=(r()-.5)*l*.12,M=[X[0][0]+(X[1][0]-X[0][0])*t+uy*g,X[0][1]+(X[1][1]-X[0][1])*t-ux*g];
  A.splice(q,1,...B.map(b=>{const i=b.findIndex((v,i)=>v===X[0]&&b[(i+1)%b.length]===X[1]||v===X[1]&&b[(i+1)%b.length]===X[0]),q=[...b];if(i>=0)q.splice(i+1,0,M);return q}))}
 SKO19.set(k,A);return A};
/* x,y,R skąd i jak daleko świeci światło, A barwy od światła do cienia; cf może podmienić barwę kawałka */
const tlo19=(z,n,x,y,R0,A,o={})=>{let s='',d='';sko19(z,n).forEach((p,i)=>{const c=p.reduce(([a,b],[u,v])=>[a+u/p.length,b+v/p.length],[0,0]),t=Math.min(.999,Math.hypot(c[0]-x,(c[1]-y)*(o.sy||1))/R0+(((i*7)%5)-2)*.022)*(A.length-1),j=Math.max(0,t|0),w='M'+p.map(q=>f2(q[0])+','+f2(q[1])).join('L')+'Z',h=nier(mix(A[j],A[Math.min(A.length-1,j+1)],Math.max(0,t-j)),i,1,.03);s+=P(w,sz(o.cf&&o.cf(c,i)||h));d+=w});return s+ol(d,o.w||3)};
const cie19=(x=200,y=200,r=330)=>R(0,0,400,400,'url(#szt)')+R(0,0,400,400,frb('c9'+[x,y,r],id=>`<radialGradient id="${id}" gradientUnits="userSpaceOnUse" cx="${x}" cy="${y}" r="${r}">${[[0,'#ffe9c8',.13],[.3,'#ffe9c8',.05],[.48,'#1a0608',0],[.74,'#0a0306',.4],[1,'#030103',.78]].map(([o,c,a])=>`<stop offset="${o}" stop-color="${c}" stop-opacity="${a}"/>`).join('')}</radialGradient>`));
/* ---- ornamenty i ramy ---- */
/* pas ornamentu na czarnym tle: m meander, j języki, f fala, p promienie */
const pas19=(y,h,k,c=CZ19.g,c2=CZ19.p)=>R(-6,y,412,h,CZ19.n)+(k==='m'?meander(-6,y+h*.14,412,h*.72,c,h*.105):k==='f'?rep(11,i=>{const x=i*38-10,m=y+h*.86,r=h*.3;return P(`M${x},${f2(m)} C${x+12},${f2(m)} ${x+13},${f2(m-h*.66)} ${x+25},${f2(m-h*.66)} C${x+36},${f2(m-h*.66)} ${x+36},${f2(m-h*.22)} ${x+26},${f2(m-h*.22)} C${x+20},${f2(m-h*.22)} ${x+20},${f2(m-h*.42)} ${x+27},${f2(m-h*.42)} C${x+17},${f2(m-h*.5)} ${x+17},${f2(m-h*.06)} ${x+38},${f2(m)}Z`,c)}):k==='p'?rep(17,i=>P(`M${i*25-12},${y+h} L${i*25},${f2(y+h*.12)} L${i*25+12},${y+h}Z`,c)):rep(21,i=>P(`M${i*20-9},${f2(y+h*.1)} V${f2(y+h*.56)} A9,${f2(h*.32)} 0 0 0 ${i*20+9},${f2(y+h*.56)} V${f2(y+h*.1)}Z`,i%2?c2:c)+P(`M${i*20-5},${f2(y+h*.1)} V${f2(y+h*.54)} A5,${f2(h*.2)} 0 0 0 ${i*20+5},${f2(y+h*.54)} V${f2(y+h*.1)}Z`,CZ19.n)))+L(`M-6,${y} H406 M-6,${y+h} H406`,c,2);
const ram19=(g='m',gh=32)=>pas19(7,gh-7,g)+`<path d="M0,0H400V400H0Z" fill="none" stroke="${CZ19.n}" stroke-width="16"/><path d="M8.500,${gh} V391.500 H391.500 V${gh}" fill="none" stroke="${CZ19.g}" stroke-width="1.600" opacity=".8"/>`;
/* rama z inną barwą pasa */
const rmf19=(g,c,gh=32)=>pas19(7,gh-7,g,c)+`<path d="M0,0H400V400H0Z" fill="none" stroke="${CZ19.n}" stroke-width="16"/><path d="M8.500,${gh} V391.500 H391.500 V${gh}" fill="none" stroke="${c}" stroke-width="1.600" opacity=".8"/>`;
const rmb19=(c=CZ19.g)=>`<path d="M0,0H400V400H0Z" fill="none" stroke="${CZ19.n}" stroke-width="16"/><path d="M8.500,8.500H391.500V391.500H8.500Z" fill="none" stroke="${c}" stroke-width="1.600" opacity=".8"/>`;
/* ---- głowy, oczy, skrzydła ---- */
/* głowy z profilu, twarzą w prawo; oko w okolicy (9,-4). Mężczyzna jest czarny i ma okrągłe oko, kobieta ma skórę jak kość i oko jak migdał */
const okm19=(c=CZ19.r)=>C(8.6,-3.6,5.3,CZ19.n,`stroke="${c}" stroke-width="1.7"`)+C(9.2,-3.6,2.1,c)+ry19('M1.4,-3.6 H3.2 M14,-3.6 l1.8,.6',1.7,c);
const glm19=(o={})=>{const c=o.c||CZ19.r,K=o.k||czn19(),b=o.b||gv(CZ19.p,CZ19.p2);return P('M-16,6 L-21,54 H16 L10,24Z',K)+P('M9,-27 L14.5,-15 L27,5.2 Q28,8.8 23,8.8 L20,9.2 Q23.8,11.2 22.2,13.2 L18,14.2 Q22.4,15.2 21,18.2 L17.5,20 L10,32 L-12,30 L-15,-10Z',K)
 +P('M-9,6 Q-5,15 3,13.4 Q10,9.6 20,9 Q24,11 22,13 Q16,13.4 15.6,14.8 Q21,15.4 21.6,18 Q25,24 28,34 Q32,47 27,60 Q13,55 5,44 Q-7,32 -10,14Z',b,`stroke="${CZ19.n}" stroke-width="1.6" stroke-linejoin="round"`)
 +ry19('M-7,9.500 Q-3,16.500 4,15 Q9,13 14,12 M-3,24 Q5,34 6,42 M4,20 Q14,34 15,50 M12,20 Q21,34 23,52 M-6,20 Q0,30 1,37 M8,19 Q18,34 19.500,51',1.3,c,'opacity=".8"')
 +P(o.h||'M10.5,-26 C6,-41 -22,-44 -32,-25 C-39,-8 -34,14 -31,30 C-33,44 -39,54 -48,62 C-33,63 -20,52 -17,38 C-14,24 -17,14 -13,4 C-12,-6 -6,-13 2,-16 C8,-18.500 12,-21 10.500,-26Z',K,`stroke="${CZ19.n}" stroke-width="1.2"`)
 +(o.w0?'':ry19('M10,-22 Q12,-18 6,-16.500 Q1,-15 2,-11.500 M3,-16 Q-4,-14 -5,-8 M-3,-12 Q-10,-9 -10.500,-2 M-20,-2 Q-27,18 -24,34 Q-26,46 -34,56 M-26,-4 Q-31,16 -28,32 Q-30,46 -40,57 M-15,4 Q-21,20 -20,36 Q-22,46 -28,54',1.35,c,'opacity=".85"'))
 +(o.z?ry19('M3,-3 Q9,1 15,-3.500 M5,-1 l-1,2.600 M9,0 v2.800 M13,-1 l1.200,2.400',1.6,c):(o.oko||okm19(c)))+ry19(o.g?'M2,-12.500 Q9,-13.500 15.500,-8':'M1,-11.500 Q8,-17 14.500,-11.500',2,c)+ry19('M-9.500,-3 C-15.500,-5 -16.500,6 -11.500,8.500 C-8.500,9.500 -8,5 -10.800,3.800',1.6,c)+ry19('M23,6.300 Q20.500,5.200 20.500,7.600',1.3,c)};
const glk19=(o={})=>{const s=o.s||gd('#fff3d8',CZ19.k,CZ19.k2),K=o.k||czn19(),c=o.c||CZ19.r,e=`stroke="${CZ19.n}" stroke-width="2" stroke-linejoin="round"`;return P('M-9,12 L-13,52 H12 L8,28Z',s,e)+P('M8,-26 L13.500,-14.500 L25,4.800 Q26,8.200 21.400,8.400 L19,9 Q22.600,11 21,12.800 L17.400,13.700 Q21,14.800 19.800,17.400 L17.200,19 Q19.500,23 15.500,27.500 Q8,32 0,26.500 L-10,16 L-12,-8Z',s,e)
 +(o.z?L('M2,-3.500 Q9,1.500 17,-4 M4,-1 l-1.200,3 M9.500,0 v3.200 M14,-1.500 l1.400,2.800',CZ19.n,1.9):P('M1,-3 Q8,-10 18,-4 Q10,2.600 1,-3Z','#fffaf0',`stroke="${CZ19.n}" stroke-width="1.7" stroke-linejoin="round"`)+C(10.4,-4.200,3,CZ19.n))
 +L(o.g?'M1,-11 Q9,-13 15.500,-8.500':'M0,-10.500 Q8,-16 15,-10',CZ19.n,2)+L('M14.500,13.800 L20.800,12.800',o.u||CZ19.p,2)+L('M21,6 Q18.800,5 18.800,7.200',CZ19.n,1.2)
 +P(o.h||'M9.500,-26 C5,-41 -24,-43 -33,-22 C-39,-4 -31,10 -31,26 C-31,46 -36,58 -44,70 C-27,70 -16,56 -14,42 C-12,28 -14,18 -10.500,10 C-12,0 -8,-9 0,-13 C6,-16 11,-20 9.500,-26Z',K,`stroke="${CZ19.n}" stroke-width="1.4"`)
 +ry19('M8,-21 Q0,-19 -5,-11 M3,-21 Q-8,-17 -11,-5 M-18,6 Q-24,24 -22,40 Q-24,54 -32,64 M-24,4 Q-30,24 -27,42 Q-29,56 -38,66',1.35,c,'opacity=".85"')+(o.o===0?'':L('M9.500,-20 Q-12,-24 -34,-12',CZ19.p,5.5)+L('M9.500,-20 Q-12,-24 -34,-12',CZ19.r,1.1,'opacity=".7"'))+C(-6.500,15.500,3.300,o.u||CZ19.z,`stroke="${CZ19.n}" stroke-width="1.300"`)};
/* oko z greckiego kubka: białko jak kość, tęczówka ze szkła; px,py dokąd patrzy */
const oka19=(w,c,px=0,py=0,o={})=>P(`M${f2(-w)},0 Q0,${f2(-w*1.12)} ${f2(w)},0 Q0,${f2(w*1.02)} ${f2(-w)},0Z`,o.b||gv('#fff8e6',CZ19.k,'#b08c60'),`stroke="${CZ19.n}" stroke-width="${f2(Math.max(1.4,w*.13))}" stroke-linejoin="round"`)+C(f2(px*w*.24),f2(py*w*.12),f2(w*.43),gx(px*w*.24-w*.1,py*w*.12-w*.14,w*.55,ton(c,.14),c,ton(c,-.2)),`stroke="${CZ19.n}" stroke-width="${f2(w*.1)}"`)+C(f2(px*w*.3),f2(py*w*.16),f2(w*.19),CZ19.n)+(w>12?C(f2(px*w*.3-w*.13),f2(py*w*.16-w*.15),f2(w*.07),'#fff'):'');
/* gładka linia przez punkty */
const gla19=(p,z='M')=>{const n=p.length,g=i=>p[Math.max(0,Math.min(n-1,i))];let s=z+f2(p[0][0])+','+f2(p[0][1]);for(let i=0;i<n-1;i++){const a=g(i-1),b=g(i),c=g(i+1),d=g(i+2);s+=`C${f2(b[0]+(c[0]-a[0])/6)},${f2(b[1]+(c[1]-a[1])/6)} ${f2(c[0]-(d[0]-b[0])/6)},${f2(c[1]-(d[1]-b[1])/6)} ${f2(c[0])},${f2(c[1])}`}return s};
/* skrzydło z wazy: sierp zawinięty ku głowie. Siedem piór biegnie po łuku jak siedem pasów tęczy; cf(k) to barwa pióra, m = miniatura */
const skr19=(cf,o={})=>{const q=(a,s)=>{const r=62-(a-40)*.085,w=14+30*Math.sin(Math.min(1,(a-40)/150)*Math.PI/2)-Math.max(0,a-200)*.1,z=a*Math.PI/180,R0=r+s*w;return[-54+R0*Math.cos(z),-84+R0*Math.sin(z)]},ab=(a,b,n)=>Array.from({length:n+1},(_,i)=>a+(b-a)*i/n),c=o.c||CZ19.r;let d='';
 const N=o.m?3:7;return rep(N,k=>{const s=.5-k/N,t=.5-(k+1)/N,e=330-k*147/N,n=Math.max(4,Math.round((e-108)/(o.m?40:26))),w=gla19([...ab(108,e,n).map(a=>q(a,s)),q(e+9,(s+t)/2)])+gla19([q(e+9,(s+t)/2),...ab(e,108,n).map(a=>q(a,t))],'L')+'Z';d+=w;return P(w,cf(k))})+P(d,'none',`stroke="${CZ19.n}" stroke-width="${o.w||3}" stroke-linejoin="round"`)
 +P(gla19(ab(40,112,4).map(a=>q(a,.56)))+gla19(ab(112,40,4).map(a=>q(a,-.56)),'L')+'Z',o.k||czn19(),`stroke="${CZ19.n}" stroke-width="2"`)
 +(o.m?'':rep(3,i=>ry19(gla19([-.46,0,.46].map(s=>q(54+i*15+(s?0:5),s))),1.3,c,'opacity=".6"'))+P(gla19([q(103,.62),q(105,0),q(103,-.62)])+gla19([q(116,-.6),q(118,0),q(116,.6)],'L')+'Z',o.p||CZ19.p,`stroke="${CZ19.n}" stroke-width="2"`)+[-.36,-.12,.12,.36].map(s=>{const[x,y]=q(109.5,s);return C(f2(x),f2(y),1.7,CZ19.k)}).join(''))};
/* laska herolda */
const las19=()=>L('M0,40 V-30','#0a0507',7)+L('M0,40 V-30',CZ19.z,3.4)+L('M0,-30 C-15,-36 -15,-56 0,-61 C13,-66 13,-80 4,-86 M0,-30 C15,-36 15,-56 0,-61 C-13,-66 -13,-80 -4,-86',CZ19.n,7.5)+L('M0,-30 C-15,-36 -15,-56 0,-61 C13,-66 13,-80 4,-86 M0,-30 C15,-36 15,-56 0,-61 C-13,-66 -13,-80 -4,-86',CZ19.z,3.8);
/* bieg w powietrzu, jak na starych wazach: tułów na wprost, nogi i głowa z boku. h = Harpia, q = barwa szkła, przez które ją widać, m = miniatura */
const usk19=(o={})=>{const h=o.h,q=o.q,m=o.m,s=q?gd(ton(q,.26,.7),ton(q,.16,.9),ton(q,-.1)):h?gd('#c9bfe6','#a094c8','#4a3f74'):kos19(),e=`stroke="${CZ19.n}" stroke-width="2.4" stroke-linejoin="round"`,c=q?ton(q,.2,.8):h?'#b9a8ff':CZ19.r,cf=q?k=>k%2?ton(q,-.36,.8):ton(q,-.24,.9):h?k=>sz(['#4a2c8c','#241648','#3a2272','#1a1036','#4a2c8c','#241648','#3a2272'][k]):k=>sz(TCZ[k]),b=q?ton(q,-.3,.9):h?'#3a2a5e':CZ19.p,w=skr19(cf,{c,m,p:q?b:h?'#5a1c4a':CZ19.p});
 return w+G('scale(-1,1)',w)
 /* noga z tyłu: klęczy w powietrzu */
 +P('M-14,40 L12,38 C18,54 16,72 4,76 L-38,73 L-46,90 L-62,92 C-64,86 -58,78 -57,70 C-56,60 -50,57 -42,57 L-14,56Z',s,e)+P('M-38,73 L-46,90 L-62,92 C-64,86 -58,78 -57,70 C-56,62 -52,58 -46,57Z',b,e)
 /* noga z przodu */
 +P('M24,2 L52,-2 C62,-1 66,8 64,18 L58,48 L78,60 C78,65 72,66 66,65 L44,62 C42,54 44,46 43,38 L38,26 L22,30Z',s,e)+P('M58,46 L78,60 C78,65 72,66 66,65 L44,62 C42,56 43,50 43,44Z',b,e)
 +(m?'':[[-52,64,-38],[48,50,-64]].map(([x,y,a])=>G(`translate(${x},${y}) rotate(${a})`,rep(3,i=>P(`M0,0 C-6,${-6-i*2} -14,${-9-i*3} -24,${-6-i*5} C-18,${-1-i*2} -10,3 0,4Z`,q?b:h?'#2a1a50':[TCZ[2],TCZ[3],TCZ[5]][i],`stroke="${CZ19.n}" stroke-width="1.4" stroke-linejoin="round" transform="rotate(${i*17-10})"`)))).join(''))
 /* ręka z tyłu */
 +(h||o.d===0?'':G('translate(-46,-2) scale(-.34,.34) translate(-151,-226)',dzb19(1)))+(h?P('M-16,-46 C-30,-48 -46,-40 -52,-28 L-60,-6 L-70,2 L-64,3 L-68,10 L-60,7 L-58,14 L-52,4 L-42,-20 L-16,-32Z',s,e):P('M-16,-46 C-30,-48 -48,-42 -52,-34 C-54,-26 -52,-12 -51,-6 C-52,2 -42,3 -41,-4 L-42,-26 L-16,-30Z',s,e))
 /* chiton */
 +P('M-19,-48 Q0,-38 19,-48 L25,-34 L13,-1 L54,-3 C52,12 44,28 36,34 L10,44 L-22,54 L-30,36 L-13,-1 L-25,-34Z',h?czn19():czn19(),`stroke="${c}" stroke-width="1.5" stroke-linejoin="round"`)
 +P('M-7,-43 Q0,-40 7,-43 L6,-2 H-6Z',b,`stroke="${c}" stroke-width="1.3"`)+P('M-6,4 L6,4 L18,41 L-10,50Z',b,`stroke="${c}" stroke-width="1.3" stroke-linejoin="round"`)+(m?'':[-34,-22,-10].map(y=>C(0,y,2,q?c:CZ19.k)).join('')+[[1,14],[2,26],[3,38]].map(([x,y])=>C(x,y,2,q?c:CZ19.k)).join('')+ry19('M-13,8 L-22,40 M14,6 Q26,16 28,36 M22,3 Q36,10 38,28 M-27,36 l5,-4 l3,8 l5,-5 M-21,-34 l4,-3 M21,-34 l-4,-3',1.3,c))+R(-13,-3,26,7,q?ton(q,-.06):h?'#6a5a9a':CZ19.z,`rx="2" stroke="${CZ19.n}" stroke-width="1.8"`)
 +G('translate(2,-80) scale(.7)',glk19(h?{s,g:1,o:0,c,u:q?ton(q,-.3):0,h:'M9.500,-26 C5,-41 -24,-43 -33,-22 C-46,-20 -60,-30 -74,-22 C-64,-18 -62,-8 -78,-2 C-60,2 -50,-2 -38,4 C-46,12 -56,14 -66,24 C-48,24 -34,20 -24,12 C-18,8 -13,6 -10.500,2 C-12,-4 -8,-9 0,-13 C6,-16 11,-20 9.500,-26Z'}:{h:'M9.500,-26 C5,-41 -24,-43 -33,-22 C-38,-6 -34,4 -38,16 C-44,28 -58,30 -72,26 C-62,38 -44,42 -30,34 C-18,28 -14,18 -10.500,10 C-12,0 -8,-9 0,-13 C6,-16 11,-20 9.500,-26Z'}))
 /* ręka z przodu */
 +(h?P('M16,-46 C34,-50 54,-46 66,-40 L84,-46 L96,-54 L93,-46 L103,-46 L95,-40 L102,-34 L92,-35 L86,-28 L66,-26 L18,-31Z',s,e):G('translate(66,-62) rotate(14)',las19())+P('M16,-46 C30,-50 46,-46 52,-42 L56,-62 C56,-70 70,-71 70,-62 L68,-36 C66,-28 58,-26 50,-27 L18,-31Z',s,e)+L('M57,-60 H69 M57,-55 H68',CZ19.n,1.3))};
/* ---- karton: trzy rysunki trzema farbami ---- */
/* szkło, przez które patrzymy, i farba, którą wtedy widać */
const INK19={r:'c',g:'m',b:'y'};
const TD19={c:'#003a4c',m:'#4c0040',y:'#33280a'};
const RY19={
 c:c=>C(0,0,133,'none',`stroke="${c}" stroke-width="4"`)+rot(32,()=>P('M-9,-137 L0,-152 L9,-137Z',c))
  /* góra ze ścieżką w zygzak */
  +P('M-122,46 L-104,30 L-90,42 L-74,26 L-62,34 H62 L74,26 L90,42 L104,30 L122,46 A130,130 0 0 1 -122,46Z',c)+L('M-34,48 L30,62 L-40,80 L44,98 L-20,116 M-96,56 L-80,66 M88,58 L74,70 M-74,88 L-62,96 M78,92 L62,102','#fff',4)
  +P('M-66,-38 L0,-80 L66,-38Z',c)+C(0,-52,7,'#fff')+R(-60,-34,120,9,c)+[-50,-22,14,42].map(x=>P(`M${x-2},-22 h12 v4 h-2 v34 h2 v4 h-12 v-4 h2 v-34 h-2Z`,c)).join('')+R(-64,22,128,9,c)
  /* orzeł i dwa pioruny */
  +P('M0,-92 C-7,-93 -12,-98 -14,-103 C-26,-108 -40,-106 -54,-97 C-46,-119 -26,-125 -9,-114 C-6,-120 6,-120 9,-114 C26,-125 46,-119 54,-97 C40,-106 26,-108 14,-103 C12,-98 7,-93 0,-92Z',c)
  +[-1,1].map(d=>P(`M${d*92},-78 L${d*76},-40 L${d*90},-42 L${d*76},8 L${d*112},-54 L${d*97},-52 L${d*110},-74Z`,c)).join(''),
 m:c=>rot(18,()=>L('M-24,-131 C-8,-131 -10,-150 4,-150 C14,-150 14,-138 6,-138',c,6.5))+C(0,0,125,'none',`stroke="${c}" stroke-width="4"`)
  +rep(9,i=>{const p=(r,a)=>{const[x,y]=pm(r,a);return f2(x)+','+f2(y+40)},a=-81+i*18,d=`M0,46 L${p(78,a)} Q${p(97,a+9)} ${p(78,a+18)}Z`;return i%2?P(d,'none',`stroke="${c}" stroke-width="5" stroke-linejoin="round"`):P(d,c)})+P('M-34,40 H34 L22,62 H-22Z',c)
  +[-1,1].map(d=>G(`scale(${d},1)`,P('M-120,-12 C-116,-58 -80,-84 -44,-72 C-54,-69 -60,-65 -62,-58 C-84,-56 -98,-38 -99,-18 L-88,-2 L-107,-9 L-126,0Z M-92,-62 C-94,-74 -90,-82 -82,-88 C-80,-80 -78,-76 -72,-74Z',c)+C(-60,-67,2.600,'#fff'))).join('')
  +[80,102].map((y,k)=>rep(k?5:7,i=>L(`M${(i-(k?2:3))*24-14},${y} c8,0 8,-13 16,-13 c7,0 7,8 1,8`,c,5.500))).join(''),
 y:c=>P('M-147,0 A147,147 0 1 1 147,0 A147,147 0 1 1 -147,0Z M-78,96 L-66,46 L-88,18 L-64,-14 L-82,-50 L-60,-58 L-52,-98 L-40,-60 L-28,-110 L-16,-70 H16 L28,-110 L40,-60 L52,-98 L60,-58 L82,-50 L64,-14 L88,18 L66,46 L78,96 Q0,124 -78,96Z',c,'fill-rule="evenodd"')+L('M-128,-30 L-104,-14 L-112,20 M128,-30 L104,-14 L112,20 M-96,-86 L-88,-66 M96,-86 L88,-66 M-104,64 L-92,84 M104,64 L92,84','#fff',4)
  +[-26,-13,0,13,26].map((x,i)=>L(`M${x},-66 q${i%2?7:-7},16 0,32 t0,32 t0,32 t0,32`,c,6.500)).join('')+[[0,76,54],[0,92,60]].map(([x,y,w])=>L(`M${x-w},${y} q${w/4},-9 ${w/2},0 t${w/2},0 t${w/2},0 t${w/2},0`,c,6)).join('')};
/* k = szkło, przez które patrzymy */
const kar19=k=>R(0,0,400,400,gx(200,190,310,'#fffbea','#fbeecb',['#d8b478',.82],'#8a5a2c'))+Object.keys(TU).map((q,i)=>`<g style="mix-blend-mode:multiply">${`<path d="M${14+i*4},${20-i*4}H${386+i*2-4}V${382-i*3}H${14+i*4}Z" fill="none" stroke="${TU[q]}" stroke-width="5"/>`}${[[36,36],[364,36],[36,364],[364,364]].map(([x,y],j)=>G(`translate(${x+[0,6,-6][i]},${y+[-6,4,4][i]})`,C(0,0,11,TU[q])+rot(4,()=>P('M-3,-15 L0,-24 L3,-15Z',TU[q]),i*30))).join('')}</g>`).join('')
 +Object.keys(TU).map(q=>`<g transform="translate(200,200)" style="mix-blend-mode:multiply"${k&&INK19[k]!==q?' opacity=".13"':''}>${RY19[q](k&&INK19[k]===q?TD19[q]:TU[q])}</g>`).join('');
/* szkic rozety na pobielonej desce: czerwona kreda, cyrkiel i linijka */
const szk19=(k=1,c='#9a3a22')=>G(`scale(${k})`,[152,116,64].map(r=>C(0,0,r,'none',`stroke="${c}" stroke-width="3"`)).join('')+C(0,0,134,'none',`stroke="${c}" stroke-width="1.6" stroke-dasharray="7 6"`)+rot(12,()=>P('M0,-68 C-15,-78 -16,-100 0,-112 C16,-100 15,-78 0,-68Z','none',`stroke="${c}" stroke-width="2.600"`)+C(0,-91,5,'none',`stroke="${c}" stroke-width="2.200"`)+C(0,-134,13,'none',`stroke="${c}" stroke-width="2.200"`))+L('M-166,0 H-154 M154,0 H166 M0,-166 V-154 M0,154 V166',c,2.4)+L('M-44,8 C-50,-26 -24,-46 -6,-30 M44,8 C50,-26 24,-46 6,-30 M-10,-4 H10 L16,26 L-12,34Z M0,-12 a8,8 0 1 1 .1,0 M-8,34 L-28,40 M12,28 L20,46 L32,48',c,3));
const des19=()=>tlo19(52,30,200,200,330,['#c8521c','#8a2c10','#4a140a','#1c0808','#0a0506'])+R(24,24,352,352,CZ19.n)+R(32,32,336,336,gx(190,180,290,'#f2e2c0','#e2cda2',['#a87c48',.86],'#5c3a1c'),`stroke="${CZ19.r}" stroke-width="1.600"`)+G('translate(200,192)',szk19(.94))+L('M66,352 H334 M66,352 v-10 M104,352 v-6 M142,352 v-10 M180,352 v-6 M218,352 v-10 M256,352 v-6 M294,352 v-10 M334,352 v-10','#9a3a22',2.2)+cie19(190,180,330)+rmb19();
/* ---- za oknem: Harpie w burzy, a po zgodzie słońce i tęcza ---- */
/* pochylona oliwka na wzgórzu */
const oli19=(k,c=CZ19.r)=>G(`scale(${k})`,P('M-5,0 C-2,-14 -10,-22 -4,-38 L4,-38 C0,-24 8,-14 6,0Z',CZ19.n)+[[-20,-46,17],[2,-58,21],[24,-44,16],[-4,-40,15]].map(([x,y,r])=>EL(x,y,r,r*.72,CZ19.n)).join('')+rep(9,i=>L(`M${-26+i*7},${-46+(i*5%3-1)*9} l5,-5`,c,1.6,'opacity=".7"')));
const wzg19=(c=CZ19.r)=>P('M-190,92 C-140,66 -92,64 -50,86 C-10,106 40,62 92,58 C132,56 160,70 190,84 V200 H-190Z',CZ19.n,`stroke="${c}" stroke-width="2.4"`)+ry19('M-150,108 Q-96,82 -40,112 M30,102 Q92,70 160,100 M-120,132 Q-50,112 20,136 T150,132',1.8,c,'opacity=".45"')+G('translate(-122,80)',oli19(.66,c));
/* grom: łamana wstęga ognia */
const gro19=(d,w=1,c)=>L(d,c?ton(c,.12):'#d8b8ff',18*w,'opacity=".28"')+L(d,CZ19.n,11*w)+L(d,c?ton(c,.24,.8):'#ffe27a',6*w)+L(d,c?ton(c,.36,.4):'#fffdf0',2.4*w);
/* sl = już świeci słońce, c = kolor szkła w otworze, m = miniatura w oknie pracowni. Przez szkło widać wszystko w jednej barwie, a figury zostają czarne */
const kraj19=(sl,c,m)=>{const A=c?sl?[ton(c,.24,.62),ton(c,.12),ton(c,-.02),ton(c,-.14),ton(c,-.26)]:[ton(c,.08,.95),ton(c,-.03),ton(c,-.14),ton(c,-.25),ton(c,-.36,.9)]:sl?['#fff2b0','#ffc648','#f4822e','#b8345a','#4a1c5e']:['#8e6ae2','#5c3cb8','#2f1d78','#180f44','#090618'],r=c?ton(c,.18,.85):sl?'#ffd08a':'#b9a8ff';
 return sl?G('translate(-200,-200)',tlo19(33,m?16:34,200,250,250,A))+C(0,46,96,frb('sl19'+(c||''),id=>`<radialGradient id="${id}"><stop offset=".3" stop-color="${c?ton(c,.36,.3):'#fff6c8'}"/><stop offset="1" stop-color="${c?ton(c,.2,.7):'#ffd84a'}" stop-opacity="0"/></radialGradient>`))
   +siatk(0,96,rep7(i=>104+i*8),m?14:30,(i,j)=>c?ton(c,[.26,.14,.02,.2,.08,-.06,-.18][i],.9):sz(ton(tcz(1-i/6),(j%2)*.03,1.02)),{w:2.6,b:[-180,-180,180,96]})+G('translate(0,46)',rot(16,()=>P('M-5,-31 L0,-47 L5,-31Z',c?ton(c,.3,.5):CZ19.z,`stroke="${CZ19.n}" stroke-width="2"`)))+C(0,46,28,c?gx(-8,38,40,ton(c,.4,.2),ton(c,.2,.8)):gj('#ffd01c'),`stroke="${CZ19.n}" stroke-width="4"`)+wzg19(r)
  :G('translate(-200,-200)',tlo19(33,m?16:44,216,130,230,A))+C(18,-58,150,frb('bl19'+(c||''),id=>`<radialGradient id="${id}">${[[0,c?ton(c,.36,.35):'#fbf4ff',.95],[.35,c?ton(c,.26,.7):'#c4a8ff',.6],[1,c?ton(c,.1):'#7a54d8',0]].map(([o,k,a])=>`<stop offset="${o}" stop-color="${k}" stop-opacity="${a}"/>`).join('')}</radialGradient>`),'class="bly" opacity="0"')+G('translate(-62,-26) rotate(-8) scale(.86)',usk19({h:1,q:c,m}))+(m?'':G('translate(98,14) scale(-.56,.56) rotate(-14)',usk19({h:1,q:c})))+gro19('M24,-150 L4,-96 L34,-100 L2,-34 L30,-42 L0,58',1,c)+gro19('M34,-100 L74,-84 L70,-70 L112,-44',.5,c)+wzg19(r)
   +ry19(rep(20,i=>{const x=-172+(i*67)%340,y=-150+(i*101)%230;return`M${x},${y} l-13,42 `}),1.9,c?ton(c,.26,.6):'#d8d0ff','opacity=".5"')};
/* złoty dzban: stoi środkiem na x=200, od y=196 do y=316; w = jest w nim woda ze Styksu */
const dzb19=w=>P('M176,212 C142,206 140,262 170,268','none',`stroke="${CZ19.n}" stroke-width="13" stroke-linecap="round"`)+P('M176,212 C142,206 140,262 170,268','none',`stroke="${CZ19.z}" stroke-width="6.500" stroke-linecap="round"`)
 +P('M180,196 C186,200 214,200 220,196 L213,214 C212,224 214,228 220,232 C240,242 246,258 240,276 C236,294 222,302 214,304 L224,317 H176 L186,304 C178,302 164,294 160,276 C154,258 160,242 180,232 C186,228 188,224 187,214Z',gd('#ffe68a','#f2ac30','#a8560e','#5a2408'),`stroke="${CZ19.n}" stroke-width="4.400" stroke-linejoin="round"`)
 +P('M158,250 H242 C243,260 243,268 240,276 L238,282 H162 C158,272 157,260 158,250Z',CZ19.n)+rep(5,i=>L(`M${166+i*15},277 V256 H${176+i*15} V270 H${171+i*15} V263`,CZ19.z,2.300))+L('M160,250 H240 M163,283 H237',CZ19.r,1.600)+rep(7,i=>P(`M${176+i*7},247 l3.500,-11 l3.500,11Z`,CZ19.p,`stroke="${CZ19.n}" stroke-width="1"`))+L('M186,304 H214',CZ19.n,2.200)
 +EL(200,196.500,19,4.600,w?'#5ae8ff':'#2a1008',`stroke="${CZ19.n}" stroke-width="2.600"`)+(w?C(200,190,38,frb('dw',id=>`<radialGradient id="${id}"><stop offset="0" stop-color="#e8fdff" stop-opacity=".95"/><stop offset=".35" stop-color="#6ae0ff" stop-opacity=".5"/><stop offset="1" stop-color="#1a9af0" stop-opacity="0"/></radialGradient>`))+rep(3,i=>C(190+i*10,190-i%2*4,2.600,'#fff')):'')+L('M177,238 Q168,244 166,252','#fff6d0',3);
/* ---- Olimp: Zeus, dwoje skłóconych bogów i stół ze złotym dzbanem ---- */
/* piorun Zeusa: pęk płomieni z obu stron uchwytu */
const pio19=()=>{const h=P('M-4,-7 C-18,-13 -23,-30 -15,-46 C-13,-35 -10,-29 -6,-26 C-10,-42 -5,-56 0,-70 C5,-56 10,-42 6,-26 C10,-29 13,-35 15,-46 C23,-30 18,-13 4,-7Z',gv('#ffffff','#fff0a0','#ffb52a'),`stroke="${CZ19.n}" stroke-width="2.4" stroke-linejoin="round"`)+L('M0,-58 V-14 M-9,-34 Q-10,-20 -3,-12 M9,-34 Q10,-20 3,-12','#b4570a',1.6);return h+G('rotate(180)',h)+R(-6,-8,12,16,CZ19.z,`rx="3" stroke="${CZ19.n}" stroke-width="2.2"`)};
/* orzeł na berle */
const orz19=()=>P('M-17,15 L-31,33 L-21,29 L-17,36 L-9,20 L-4,20 L-4,27 L1,27 L1,19 C11,14 14,4 14,-4 C14,-9 18,-11 24,-8 C24,-16 17,-20 10,-18 C4,-16 2,-11 -1,-7 C-8,-26 -22,-38 -42,-42 C-37,-36 -37,-33 -39,-29 C-33,-28 -33,-24 -35,-20 C-29,-19 -29,-15 -30,-11 C-25,-10 -24,-6 -24,-2 C-20,2 -18,8 -17,15Z',czn19(),obw19(1.3))+ry19('M-1,-7 C-8,4 -16,6 -24,-2 M-33,-31 Q-18,-20 -10,-3 M-30,-21 Q-19,-13 -13,1 M10,8 q-4,2 -7,0 M8,2 q-4,2 -8,0',1.3)+C(14.500,-12.500,1.500,CZ19.r);
/* wieniec: listki na opasce */
const wie19=(c=CZ19.k)=>L('M11,-21 Q-10,-28 -33,-12',c,2)+rep(7,i=>{const t=i/6,x=10-t*41,y=-21.500-Math.sin(t*Math.PI)*5+t*8;return G(`translate(${f2(x)},${f2(y)}) rotate(${f2(-62-t*34)})`,P('M0,0 C-5,-4 -4,-11 0,-15 C4,-11 5,-4 0,0Z',c,`stroke="${CZ19.n}" stroke-width="1"`))+G(`translate(${f2(x)},${f2(y)}) rotate(${f2(-150-t*20)})`,P('M0,0 C-4,-3 -3,-8 0,-11 C3,-8 4,-3 0,0Z',c,`stroke="${CZ19.n}" stroke-width="1"`))});
const zeu19=q=>L('M120,86 V318',CZ19.n,7)+L('M120,90 V318',CZ19.z,2)+G('translate(125,64) scale(.78)',orz19())
 +P('M174,140 C150,150 136,164 131,194 C126,236 122,280 122,320 H266 C267,276 262,232 250,196 C246,178 236,160 214,150Z',czn19(),obw19(1.4))
 +P('M148,153 C156,204 196,256 263,286 L266,320 H226 C176,288 136,236 133,186 C136,170 141,160 148,153Z',pur19(),obw19(1.6))
 +ry19('M146,170 C154,214 196,268 262,304 M139,178 C146,226 188,280 240,318',1.3,CZ19.r,'opacity=".75"')+rep(6,i=>{const t=(i+.5)/6,x=150+t*104,y=181+t*110-Math.sin(t*Math.PI)*6;return rot(5,()=>C(0,-3.500,1.500,CZ19.k)).replace(/<g /g,`<g `).replace(/^/,`<g transform="translate(${f2(x)},${f2(y)})">`)+'</g>'})
 +ry19('M236,186 Q226,226 236,264 M222,172 Q210,204 218,244 M204,160 Q196,184 202,222 M190,152 Q182,168 186,196',1.4)
 +G('translate(194,96) scale(1.12)',glm19({g:q?0:1})+wie19())
 +P('M150,226 C140,228 134,232 130,234 L114,233 C108,236 108,249 114,252 L132,252 C140,250 148,246 154,244Z',czn19(),obw19(1.4))+ry19('M112,239 h14 M112,245 h14',1.1)
 /* ręka z piorunem */
 +(q?'':C(268,122,92,frb('pi19',id=>`<radialGradient id="${id}"><stop offset="0" stop-color="#fff6cc" stop-opacity=".95"/><stop offset=".35" stop-color="#ffc04a" stop-opacity=".55"/><stop offset="1" stop-color="#ff7a1c" stop-opacity="0"/></radialGradient>`),'class="drift"'))
 +(q?P('M212,158 C228,160 246,178 252,206 C256,224 250,240 238,246 L228,234 C234,226 230,212 224,204 L206,188Z',czn19(),obw19(1.5)):P('M212,156 C228,156 242,170 254,176 L258,130 C259,120 277,121 277,132 L276,188 C275,202 262,207 249,201 C233,194 220,190 208,182Z',czn19(),obw19(1.5))+ry19('M258,150 h17 M257,157 h18',1.5,CZ19.z)+G('translate(268,122) rotate(14)',pio19())+P('M256,114 C258,108 279,108 281,115 L280,132 C276,138 260,138 257,131Z',czn19(),obw19(1.3))+ry19('M258,120 H280 M258,126 H280',1.1));
/* bogini po lewej: oskarża, a po przysiędze opuszcza rękę */
const bgL19=q=>P('M54,158 C36,164 24,178 19,204 C13,244 8,290 6,320 H120 C120,282 114,240 102,206 C98,184 92,168 80,160Z',czn19(),obw19(1.4))+P('M60,164 C52,210 50,270 52,320 H82 C82,270 80,212 76,164Z',pur19(),obw19(1.5))+rep(5,i=>G(`translate(67,${190+i*27})`,rot(6,()=>C(0,-4.600,1.700,CZ19.k))+C(0,0,1.700,CZ19.z)))
 +ry19('M40,176 Q30,230 26,318 M48,170 Q40,226 38,318 M88,176 Q98,226 102,318 M95,196 Q108,250 112,318',1.4)+P('M14,262 L20,254 L27,262 L34,254 L41,262 L48,254 L52,259 M84,259 L90,254 L97,262 L104,254 L111,262 L116,256','none',obw19(1.5))
 +G('translate(64,112) scale(1.03)',glk19({g:q?0:1})+P('M10,-24 L12,-37 L4,-32 L-1,-43 L-9,-35 L-17,-43 L-22,-33 L-32,-36 L-33,-15 Q-12,-27 10,-24Z',CZ19.z,`stroke="${CZ19.n}" stroke-width="1.600" stroke-linejoin="round"`)+C(-1,-29,1.600,CZ19.p)+C(-13,-30,1.600,CZ19.p)+C(-25,-26,1.600,CZ19.p));
/* jej ręka leży na wierzchu, na tle szaty Zeusa */
const rkL19=q=>(q?P('M86,170 C100,178 108,206 104,226 C100,236 84,238 58,232 L40,228 C34,226 36,217 42,217 L78,216 C84,214 84,206 80,196Z',kos19(),`stroke="${CZ19.n}" stroke-width="2" stroke-linejoin="round"`):P('M84,168 C100,170 110,186 119,194 L140,166 C144,160 150,158 156,157 L172,152 C176,151 177,156 173,158 L160,164 C164,166 162,171 157,171 L152,173 L128,210 C122,217 112,215 106,209 C96,200 84,194 78,186Z',kos19(),`stroke="${CZ19.n}" stroke-width="2" stroke-linejoin="round"`)+L('M122,189 l10,8 M118,195 l9,8',CZ19.z,2.4));
/* bóg po prawej: krzyczy, a gdy przysięgnie fałszywie, leży bez tchu */
const SZ19=['#6b647e','#3b3549','#c4bdd8'],bgP19=q=>q?P('M292,320 C296,280 318,244 352,232 C380,224 402,234 412,250 V320Z',gv(SZ19[0],SZ19[1]),obw19(1.5,SZ19[2]))+ry19('M306,318 C312,284 330,256 356,244 M326,318 C330,292 346,268 372,256 M350,318 C354,298 368,280 396,270 M376,318 C380,304 390,294 410,288',1.3,SZ19[2],'opacity=".7"')
  +G('translate(292,290) scale(-1,1) rotate(58) scale(.98)',glm19({z:1,k:gv(SZ19[0],SZ19[1]),c:SZ19[2],b:gv('#4a4358','#2b2636')}))
 :P('M346,160 C364,166 378,180 382,206 C388,246 392,290 394,320 H282 C284,282 290,240 300,208 C304,186 312,168 322,162Z',czn19(),obw19(1.4))+P('M352,166 C356,214 330,268 283,300 L282,320 H322 C362,290 384,240 380,198 C374,178 364,170 352,166Z',pur19(),obw19(1.5))+ry19('M360,178 C362,224 336,276 290,310 M368,186 C372,232 348,284 306,318',1.3,CZ19.r,'opacity=".75"')
  +ry19('M312,186 Q318,220 310,254 M326,176 Q334,206 328,236 M340,168 Q346,190 344,212',1.4)+G('translate(336,112) scale(-1.03,1.03)',glm19({g:1,b:czn19(),h:'M10.500,-26 C6,-41 -22,-44 -32,-25 C-39,-10 -36,4 -30,14 C-28,22 -20,24 -15,18 C-10,12 -11,6 -12,2 C-12,-6 -6,-13 2,-16 C8,-18.500 12,-21 10.500,-26Z',w0:1})+ry19('M10,-22 Q12,-18 6,-16.500 Q1,-15 2,-11.500 M3,-17 Q-4,-15 -5,-9 M-4,-14 Q-10,-11 -10.500,-4 M-19,-28 Q-26,-12 -24,4 M-12,-32 Q-20,-16 -19,8',1.35,CZ19.r,'opacity=".85"')+L('M9.500,-21 Q-12,-26 -34,-12',CZ19.p,5)+L('M9.500,-21 Q-12,-26 -34,-12',CZ19.r,1.1,'opacity=".7"'))
  +P('M318,170 C302,172 294,188 287,202 L262,210 C254,206 248,208 243,210 L230,213 C226,214 227,219 231,219 L243,218 C238,221 241,226 246,225 L262,226 L292,222 C300,220 304,214 308,206 L322,188Z',czn19(),obw19(1.5))+ry19('M276,207 l3,15 M270,209 l3,14',1.500,CZ19.z);
/* blat i czarny pas pod nim */
const stol19=()=>pas19(330,58,'j')+P('M-6,312 H406 V330 H-6Z',gv('#ffb871','#e2662a','#8a2c0c'),`stroke="${CZ19.n}" stroke-width="3"`)+rep(8,i=>L(`M${26+i*50},314 l${(i%3-1)*3},14`,CZ19.n,2))+R(-6,386,412,20,CZ19.n);
const tet19=(x,y,r0,w)=>siatk(x,y,rep7(i=>r0+i*w),30,(i,j)=>sz(ton(tcz(1-i/6),(j%2)*.03-.03,1.05,(j%3-1)*3)),{w:2.6,b:[-10,-10,410,Math.min(410,y)]});
const oly19=f=>{const q=f.prz;return tlo19(5,44,q?200:262,q?150:120,320,q?['#ffb35a','#e2601c',CZ19.g2,CZ19.g3,CZ19.g4]:['#ffc06a','#ef6a22',CZ19.g2,CZ19.g3,CZ19.g4])+(q?tet19(200,318,196,9.500):'')+bgL19(q)+zeu19(q)+rkL19(q)+(q?'':bgP19(0))+stol19()+(q?bgP19(1):'')+(f.dw&&!q?EL(200,318,28,5,'#3a1006','opacity=".6"'):dzb19(q))+cie19(q?200:255,q?150:140,q?330:310)+ram19()};
/* ---- paw Hery: sto oczu Argusa, a jedno oko jest szkłem ---- */
const OKO=[200,70];
const PA19=['#0a6a5c','#0b4a7a','#123a8c','#0a5a4a'];
/* pióro z okiem na końcu; a kąt w wachlarzu, r odległość od środka, k wielkość */
const prr19=(a,r,k,c,q)=>{const[x,y]=pm(r,a),X=200+x,Y=300+y,d=Math.hypot(200-X,70-Y)||1;return G(`translate(${f2(X)},${f2(Y)})`,P(`M0,${f2(-33*k)} C${f2(21*k)},${f2(-23*k)} ${f2(31*k)},${f2(-4*k)} ${f2(25*k)},${f2(13*k)} C${f2(17*k)},${f2(29*k)} ${f2(5*k)},${f2(35*k)} 0,${f2(46*k)} C${f2(-5*k)},${f2(35*k)} ${f2(-17*k)},${f2(29*k)} ${f2(-25*k)},${f2(13*k)} C${f2(-31*k)},${f2(-4*k)} ${f2(-21*k)},${f2(-23*k)} 0,${f2(-33*k)}Z`,sz(c),`transform="rotate(${f2(a)})" stroke="${CZ19.n}" stroke-width="${f2(4.6*k)}"`)+(k>.45?P(`M0,${f2(-27*k)} C${f2(17*k)},${f2(-18*k)} ${f2(25*k)},${f2(-3*k)} ${f2(20*k)},${f2(10*k)} C${f2(13*k)},${f2(24*k)} ${f2(4*k)},${f2(29*k)} 0,${f2(37*k)} C${f2(-4*k)},${f2(29*k)} ${f2(-13*k)},${f2(24*k)} ${f2(-20*k)},${f2(10*k)} C${f2(-25*k)},${f2(-3*k)} ${f2(-17*k)},${f2(-18*k)} 0,${f2(-27*k)}Z`,'none',`transform="rotate(${f2(a)})" stroke="${CZ19.r}" stroke-width="1.2" opacity=".55"`):'')+(q?`<g class="mrg" style="animation-delay:${q}s">`:'')+oka19(19*k,['#ffb21c','#17c27a','#22a8ff'][Math.abs(Math.round(a/7))%3],(200-X)/d,(70-Y)/d)+(q?'</g>':''))};
const paw19=f=>tlo19(11,40,200,250,300,['#ff7a2a',CZ19.g2,'#7a1a10','#36090c',CZ19.g4])
 +P(`M200,300 L${f2(200+pm(262,-94)[0])},${f2(300+pm(262,-94)[1])} A262,262 0 0 1 ${f2(200+pm(262,94)[0])},${f2(300+pm(262,94)[1])}Z`,gx(200,300,262,'#2a5a3a',['#0e2a30',.4],['#0a141c',.8],CZ19.n),`stroke="${CZ19.n}" stroke-width="5"`)
 +ry19(rep(27,i=>{const a=-91+i*7,[x,y]=pm(56,a),[u,v]=pm(i%2?250:196,a);return`M${f2(200+x)},${f2(300+y)} L${f2(200+u)},${f2(300+v)} `}),1.3,CZ19.r,'opacity=".42"')
 +rep(13,i=>i===6?'':prr19(-84+i*14,230,.98,PA19[i%2],[0,0,2.1,0,0,0,0,0,5.3,0,0,0,0][i]))+rep(12,i=>prr19(-77+i*14,176,.76,PA19[2+i%2],[0,3.7,0,0,0,0,7.9,0,0,0,0,0][i]))+rep(13,i=>i===6?'':prr19(-84+i*14,130,.55,PA19[i%2],[0,0,0,0,0,0,0,0,0,6.4,0,0,0][i]))+rep(12,i=>prr19(-77+i*14,92,.38,PA19[2+i%2]))
 +G(`translate(${OKO[0]},${OKO[1]})`,f.gz?C(0,0,36,CZ19.n,`stroke="${CZ19.r}" stroke-width="1.6"`)+C(0,0,30,gu(30,'#000000','#0a0507','#2a1420'))+olk(0,0,31,5):C(0,0,54,frb('pz',id=>`<radialGradient id="${id}"><stop offset=".45" stop-color="#3affa0" stop-opacity=".7"/><stop offset="1" stop-color="#14c552" stop-opacity="0"/></radialGradient>`))+C(0,0,36,CZ19.n,`stroke="${CZ19.z}" stroke-width="2.4"`)+tarcz(G19.g,31)+C(-2,-3,46,'url(#pol)','class="drift" opacity=".5"'))
 /* tułów i szyja */
 +pas19(346,46,'p',CZ19.g,CZ19.p)
 +L('M184,344 L180,372 l-16,8 M180,372 l-3,10 M180,372 l12,8 M218,344 L222,372 l16,8 M222,372 l3,10 M222,372 l-12,8',CZ19.n,8.5)+L('M184,344 L180,372 l-16,8 M180,372 l-3,10 M180,372 l12,8 M218,344 L222,372 l16,8 M222,372 l3,10 M222,372 l-12,8',CZ19.z,3)
 +[-2,-1,0,1,2].map(i=>G(`translate(197,206) rotate(${i*19-6})`,L('M0,-4 V-34',CZ19.n,5)+L('M0,-4 V-34',CZ19.r,1.7)+C(0,-37,5.6,sz([CZ19.z,'#17c27a','#22a8ff'][Math.abs(i)]),`stroke="${CZ19.n}" stroke-width="2.4"`))).join('')
 +P('M200,364 C164,364 146,338 148,308 C150,282 170,268 176,250 C181,234 173,222 177,208 C182,192 202,186 214,196 C220,201 226,206 238,212 L219,217 C214,228 219,240 228,254 C240,272 253,286 252,310 C252,340 234,364 200,364Z',gv('#3a78ff','#1c40d8',['#0f1c70',.55],'#070a1e'),`stroke="${CZ19.n}" stroke-width="5" stroke-linejoin="round"`)
 +P('M200,364 C164,364 146,338 148,308 C150,282 170,268 176,250 C181,234 173,222 177,208 C182,192 202,186 214,196 C220,201 226,206 238,212 L219,217 C214,228 219,240 228,254 C240,272 253,286 252,310 C252,340 234,364 200,364Z','none',`stroke="#8fb8ff" stroke-width="1.4" opacity=".8"`)
 +ry19('M186,240 q7,7 14,0 q7,7 14,0 M180,254 q8,8 16,0 q8,8 16,0 q5,6 10,2 M172,270 q9,9 18,0 q9,9 18,0 q9,9 18,0 M166,287 q9,9 18,0 q9,9 18,0 q9,9 18,0 q8,7 14,0 M176,304 q8,8 16,0 q8,8 16,0 q8,8 16,0 M184,320 q8,8 16,0 q8,8 16,0 M192,335 q8,7 16,0',1.6,'#8fb8ff','opacity=".85"')
 +ry19('M154,300 C156,326 166,344 184,354 M162,306 C164,326 172,340 188,350 M246,300 C244,326 234,344 216,354 M238,306 C236,326 228,340 212,350',1.5,CZ19.r,'opacity=".8"')
 +C(203,207,6,CZ19.n,`stroke="${CZ19.k}" stroke-width="1.8"`)+C(204,207,2.300,CZ19.k)+P('M216,199 L238,212 L217,216 Q221,207 216,199Z',CZ19.z,`stroke="${CZ19.n}" stroke-width="2" stroke-linejoin="round"`)
 +cie19(200,150,320)+ram19('j');
/* oko z bliska: tęczówką jest zielone szkło */
const oko19=f=>R(0,0,400,400,CZ19.n)+rep(28,i=>{const a=i*360/28;return P(wyc(200,200,196,330,a,a+360/28),sz([PA19[0],PA19[2],PA19[1]][i%3]),`stroke="${CZ19.n}" stroke-width="4"`)+ry19(`M${pm(206,a+6.4).map(v=>f2(200+v))} L${pm(300,a+6.4).map(v=>f2(200+v))} M${pm(222,a+2.500).map(v=>f2(200+v))} L${pm(300,a+4).map(v=>f2(200+v))} M${pm(222,a+10.400).map(v=>f2(200+v))} L${pm(300,a+9).map(v=>f2(200+v))}`,1.6,CZ19.r,'opacity=".55"')})
 +P('M-40,206 C40,60 130,14 200,14 C270,14 360,60 440,206 C360,340 270,386 200,386 C130,386 40,340 -40,206Z',CZ19.n)+P('M-26,206 C50,76 134,25 200,25 C266,25 350,76 426,206 C350,328 266,375 200,375 C134,375 50,328 -26,206Z',gx(200,200,240,'#fff8e6',['#f3e3c4',.72],['#b98a52',.86],'#4a2412'),`stroke="${CZ19.r}" stroke-width="2"`)
 +ry19('M8,200 Q24,192 38,200 M4,212 Q20,214 36,222 M14,188 Q26,178 40,178 M392,200 Q376,192 362,200 M396,212 Q380,214 364,222 M386,188 Q374,178 360,178',1.8,'#8a3a1c','opacity=".8"')
 +(f.gz?C(200,200,164,CZ19.n)+C(200,200,156,gx(200,214,156,'#000000',['#0a0507',.6],['#2a0f12',.86],'#6a2412'))+rot(40,i=>L(`M0,-151 V${i%2?-128:-138}`,CZ19.r,1.6,'opacity=".5"')).replace(/^/,'<g transform="translate(200,200)">')+'</g>'+olk(200,200,160,12):C(200,200,172,CZ19.n)+G('translate(200,200)',tarcz(G19.g)))+cie19(200,200,320)+rama();
/* ---- morze: Taumas, ojciec Iris, i muszla ze szkłem ---- */
/* pasmo brody, które na końcu zwija się w falę */
const pbr19=(d,c,w=15)=>L(d,CZ19.n,w)+L(d,ton(c,-.13),w-5)+L(d,c,w-8.500)+L(d,'#b8fff2',1.300,'opacity=".75"');
const del19=()=>P('M-58,18 C-50,-16 -14,-38 24,-24 C34,-22 40,-17 48,-14 C54,-13 60,-10 58,-6 C52,-3 44,-4 36,-1 C10,2 -14,14 -32,34 C-34,42 -28,50 -22,56 C-34,58 -44,52 -46,44 C-54,44 -64,46 -72,40 C-66,34 -58,30 -58,18Z',gv('#1c2a30',CZ19.n),`stroke="${CZ19.r}" stroke-width="1.500" stroke-linejoin="round"`)+P('M-6,-31 C0,-44 10,-50 20,-50 C14,-42 16,-34 20,-26Z M4,2 C2,14 -4,22 -14,26 C-10,16 -12,10 -14,8Z',gv('#1c2a30',CZ19.n),`stroke="${CZ19.r}" stroke-width="1.500" stroke-linejoin="round"`)+ry19('M44,-9 C22,-4 -6,2 -40,28 M-30,-8 Q-10,-24 14,-20',1.4,CZ19.r,'opacity=".8"')+C(33,-14,2.700,CZ19.r);
const musz19=(x,y,R0,cf,n=9)=>{let s='',d='';const p=(r,a)=>{const[u,v]=pm(r,a);return f2(x+u)+','+f2(y+v*.94)};rep(n,i=>{const a=-78+i*156/n,b=a+156/n,w=`M${x},${y} L${p(R0,a)} Q${p(R0*1.16,(a+b)/2)} ${p(R0,b)}Z`;s+=P(w,cf(i));d+=w;return''});return s+ol(d,4.6)};
const mor19=f=>tlo19(4,34,200,110,250,['#ff7436','#d63a18','#8e1a14','#4a0c12','#1a060a'])
 +pasy([176,214,250,292,338,420],{n:5,a:9,l:150,w:3.6},(i,j)=>sz(nier(['#0f6a6c','#0c5160','#0a3c50','#082a3e','#061c2c'][i],i,j)))
 +ry19(rep(4,k=>rep(5,i=>`M${-20+i*96+k*37%60},${206+k*46} q12,-14 24,0 q12,14 24,0 `)),1.6,'#6ae0d8','opacity=".4"')
 +G('translate(64,146) rotate(-16) scale(.98)',del19())+G('translate(336,146) scale(-.98,.98) rotate(-16)',del19())
 /* szczypce kraba, włosy, broda */
 +G('translate(200,117) scale(1.1)',[-1,1].map(d=>G(`scale(${d},1)`,P('M16,-36 C20,-47 27,-52 34,-54 C27,-61 30,-71 41,-73 C39,-67 40,-63 44,-61 C47,-68 55,-70 60,-64 C62,-53 53,-45 42,-45 C36,-41 31,-36 28,-29Z',sz('#c81e22'),`stroke="${CZ19.n}" stroke-width="3" stroke-linejoin="round"`)+ry19('M34,-54 Q39,-52 42,-46 M22,-37 Q26,-45 33,-48',1.4))).join('')
  +[-1,1].map(d=>G(`scale(${d},1)`,pbr19('M24,0 C54,2 60,40 86,48 C108,54 122,38 113,25 C106,16 95,21 98,30','#0f8a86')+pbr19('M20,14 C44,28 48,66 76,80 C98,90 114,78 107,65 C101,56 92,61 95,68','#12a08c')+pbr19('M12,26 C28,50 30,86 54,104 C74,116 91,106 85,93 C80,86 73,89 75,96','#0f7a90'))).join('')
  +pbr19('M-5,34 C-10,66 -20,86 -32,104 C-42,116 -56,112 -53,101 C-51,95 -45,97 -46,102','#12a08c')+pbr19('M5,34 C10,66 20,86 32,104 C42,116 56,112 53,101 C51,95 45,97 46,102','#12a08c')
  +P('M-34,-28 C-42,2 -32,26 -16,36 Q0,60 16,36 C32,26 42,2 34,-28 C26,-46 -26,-46 -34,-28Z',czn19(),`stroke="${CZ19.r}" stroke-width="1.700"`)
  +rep(9,i=>{const[x,y]=pm(38,-84+i*21);return G(`translate(${f2(x)},${f2(y-4)})`,C(0,0,9.500,gd('#17a094','#0a4a54'),`stroke="${CZ19.n}" stroke-width="2.600"`)+L('M4,2 C3,-5 -5,-4 -4,1 C-3,4 1,3 0,0','#b8fff2',1.400,'opacity=".8"'))})
  +[-1,1].map(d=>G(`translate(${d*15.500},-3)`,oka19(14.500,'#ff5a1c',0,.2))).join('')+ry19('M-33,-17 Q-20,-27 -4,-10 Q-1,-6 -5,5 Q-12,12 -7,16 Q0,20 7,16 Q12,12 5,5 Q1,-6 4,-10 Q20,-27 33,-17 M-31,-23 Q-18,-32 -2,-16 M31,-23 Q18,-32 2,-16 M-8,-30 L0,-22 L8,-30 M-27,9 Q-20,13 -15,10 M27,9 Q20,13 15,10',1.900)
  +P('M-10,29 Q0,20 10,29 Q0,31 -10,29Z',CZ19.p,`stroke="${CZ19.r}" stroke-width="1.300"`)+pbr19('M-3,22 C-12,18 -24,22 -28,32 C-30,40 -20,42 -20,35','#17b098',11)+pbr19('M3,22 C12,18 24,22 28,32 C30,40 20,42 20,35','#17b098',11))
 /* muszla */
 +musz19(200,356,138,i=>sz(i%2?'#b8683e':'#ead2ac'))+ry19(rep(9,i=>{const a=-78+(i+.5)*156/9,[x,y]=pm(56,a),[u,v]=pm(122,a);return`M${f2(200+x)},${f2(356+y*.94)} L${f2(200+u)},${f2(356+v*.94)} `}),1.500,CZ19.n,'opacity=".6"')
 +EL(200,352,112,17,gv('#120408','#4a1c24'),`stroke="${CZ19.n}" stroke-width="4"`)+G('translate(200,350) scale(1,-.36) translate(-200,-356)',musz19(200,356,146,i=>sz(i%2?'#d9b88c':'#9c5230')))+L('M76,340 Q200,374 324,340',CZ19.r,1.600,'opacity=".7"')
 +(f.bz?EL(200,350,34,9,'#000','opacity=".7"'):C(200,318,66,frb('pn',id=>`<radialGradient id="${id}"><stop offset=".45" stop-color="#5a8aff" stop-opacity=".75"/><stop offset="1" stop-color="#2450ff" stop-opacity="0"/></radialGradient>`))+G('translate(200,318)',tarcz(G19.b,37)+C(-4,-6,54,'url(#pol)','class="drift" opacity=".45"')))
 +cie19(200,190,330)+rmf19('f','#17a094');
/* wnętrze muszli z bliska */
const per19=f=>R(0,0,400,400,CZ19.n)+siatk(200,470,[0,90,190,300,420,520],i=>[24,24,36,36,36][i],(i,j)=>sz(nier(j%2?['#8a4a3a','#a85a3c','#b8683e','#8a3f2a','#3a1418'][i]:['#c8a078','#e0c090','#ead2ac','#b08a62','#4a2a24'][i],i,j)),{w:4,a:0})+(f.bz?C(200,200,164,CZ19.n)+C(200,200,157,gx(200,240,157,'#4a2430',['#1c0a12',.6],'#000000'))+olk(200,200,160,12):C(200,200,172,CZ19.n)+G('translate(200,200)',tarcz(G19.b)))+cie19(200,230,320)+rama();
/* ---- Styks: skalna kopuła na srebrnych słupach, bogini i zimna woda ---- */
const ZI19='#9adcf6',zin19=()=>gv('#141a34','#05060f');
const slu19=(x,y0,y1,k=1)=>P(`M${x-13*k},${y0+22*k} L${x-15*k},${y1} H${x+15*k} L${x+13*k},${y0+22*k}Z`,frb('sl'+x,id=>`<linearGradient id="${id}" x1="0" x2="1" y1="0" y2="0"><stop offset="0" stop-color="#f4f8ff"/><stop offset=".35" stop-color="#a8b8e4"/><stop offset="1" stop-color="#28305e"/></linearGradient>`),`stroke="${CZ19.n}" stroke-width="3"`)+ry19([-7,0,7].map(d=>`M${x+d*k*.9},${y0+26*k} L${x+d*k},${y1-3} `).join(''),1.8*k,'#1a2048','opacity=".8"')+P(`M${x-14*k},${y0+22*k} C${x-20*k},${y0+18*k} ${x-24*k},${y0+13*k} ${x-24*k},${y0+10*k} H${x+24*k} C${x+24*k},${y0+13*k} ${x+20*k},${y0+18*k} ${x+14*k},${y0+22*k}Z`,gd('#f4f8ff','#7f8fc8'),`stroke="${CZ19.n}" stroke-width="2.6"`)+R(x-26*k,y0,52*k,11*k,gd('#ffffff','#98a6da'),`stroke="${CZ19.n}" stroke-width="2.600"`)+R(x-22*k,y1-2,44*k,9*k,gd('#dfe8ff','#5a68a4'),`stroke="${CZ19.n}" stroke-width="2.600"`);
/* dusza: mały, blady, skrzydlaty cień, taki jak na białych lekytach */
const dus19=()=>P('M0,-3 C-10,-16 -24,-20 -36,-14 C-30,-12 -28,-9 -30,-6 C-24,-6 -22,-3 -23,0 C-17,-1 -14,1 -14,4 C-8,2 -3,1 0,1Z M2,-3 C8,-18 20,-25 33,-22 C28,-19 27,-16 29,-13 C23,-12 22,-9 23,-6 C17,-6 15,-3 15,0 C9,-1 5,0 2,1Z','#bfe6ff','opacity=".75"')+C(4,-13,4.6,'#dff4ff')+L('M1,-8 L-3,10 M-3,10 L-12,24 L-10,31 M-3,10 L3,23 L-2,31 M1,-5 L12,-1 L18,-6 M0,-4 L-8,5 L-15,2','#dff4ff',3);
const sty19=f=>tlo19(21,46,212,250,290,['#39b6e6','#1b5aa6','#152d6e','#0c1438','#05060f'])
 +C(200,262,120,frb('zs',id=>`<radialGradient id="${id}"><stop offset="0" stop-color="#c8f6ff" stop-opacity=".8"/><stop offset=".45" stop-color="#4ac8f4" stop-opacity=".34"/><stop offset="1" stop-color="#1a7ad0" stop-opacity="0"/></radialGradient>`),f.woda?'opacity=".6"':'')
 +slu19(296,78,322,.74)+slu19(352,58,336,1.02)
 +G('translate(262,168) scale(.92)',K('bobb',dus19()))+G('translate(322,226) scale(-.7,.7)',dus19())+G('translate(250,102) scale(-.6,.6)',dus19(),'opacity=".6"')+G('translate(376,140) scale(.6)',dus19(),'opacity=".6"')
 /* skała i sople */
 +P('M-10,-10 H410 V72 L396,62 L388,88 L374,58 L360,54 L346,64 L332,50 L322,92 L308,52 L290,74 L276,46 L264,98 L250,48 L236,70 L224,44 L212,84 L198,44 L184,60 L170,46 L160,72 L146,48 L120,42 L60,46 L36,72 L30,120 L18,150 L22,196 L10,230 L14,290 L-10,320Z',zin19(),`stroke="${ZI19}" stroke-width="1.6" stroke-linejoin="round"`)+ry19('M322,84 V60 M264,90 V58 M212,76 V54 M388,80 V66 M22,140 L30,100 M16,220 L20,180',1.4,ZI19,'opacity=".6"')
 /* jezioro */
 +[[230,'#0d1c4a'],[180,'#123a7c'],[134,'#1a68b4'],[90,'#2ea6dc'],[48,'#a8f0ff']].map(([r,c])=>EL(200,354,r,f2(r*.27),sz(c),`stroke="${CZ19.n}" stroke-width="3.4"`)).join('')
 /* bogini: włosy spływają po plecach prosto do rzeki */
 +P('M106,86 C84,50 30,64 29,122 C30,170 22,226 14,274 C10,308 4,330 -10,344 L-10,392 C40,398 96,392 150,386 C196,380 238,378 268,366 C228,370 180,364 146,352 C114,340 104,300 102,250Z',czn19(),`stroke="${ZI19}" stroke-width="1.6" stroke-linejoin="round"`)
 +P('M94,178 C76,186 66,208 64,240 C62,290 62,330 58,372 C92,384 128,380 156,366 C146,330 140,292 138,252 C146,238 150,218 142,200 C134,186 116,178 94,178Z',gv('#241a52','#0a0a1e'),`stroke="${ZI19}" stroke-width="1.6" stroke-linejoin="round"`)
 +P('M88,200 C82,250 84,320 82,378 C92,381 102,381 112,380 C110,320 106,250 108,196Z',gv('#5a2a8c','#1c1040'),`stroke="${ZI19}" stroke-width="1.4"`)+[226,254,282,310,338,362].map((y,i)=>G(`translate(${f2(96.500+i*.2)},${y})`,rot(5,()=>C(0,-4.4,1.700,'#dff4ff')))).join('')
 +ry19('M74,216 C70,270 72,330 68,374 M120,206 Q124,226 118,250 C122,300 130,340 140,370 M132,206 Q136,226 128,252 C130,290 138,326 148,358',1.5,ZI19,'opacity=".85"')+R(76,246,60,8,'#c8d4ff',`rx="2" stroke="${CZ19.n}" stroke-width="2"`)
 /* ręce i dłonie złożone w czarkę */
 +G('translate(98,120) scale(1.2)',glk19({z:1,c:ZI19,s:gd('#f8fbff','#cdd8f6','#7486c0'),o:0,h:'M9.500,-26 C5,-43 -24,-46 -36,-24 C-46,-4 -46,24 -48,48 C-50,72 -56,96 -66,122 C-44,104 -22,78 -15,42 C-14,28 -14,18 -10.500,10 C-12,0 -8,-9 0,-13 C6,-16 11,-20 9.500,-26Z'})+ry19('M-20,-26 C-34,-8 -34,24 -36,56 C-38,76 -42,92 -46,108 M-12,-30 C-28,-12 -28,22 -30,56 C-32,78 -36,94 -38,108 M-22,40 C-24,60 -28,76 -32,88',1.3,ZI19,'opacity=".8"')+L('M9.500,-20 Q-12,-26 -37,-14','#c8d4ff',5)+L('M9.500,-20 Q-12,-26 -37,-14','#5a68b4',1.2))
 +ry19('M20,300 C14,340 40,372 120,374 S220,368 252,367 M4,352 C40,384 100,388 160,378 M30,240 C26,290 26,340 74,360',1.500,ZI19,'opacity=".7"')
 /* woda, a nad nią dłonie złożone w czarkę */
 +(f.woda?R(191.500,186,17,14,'#d8fbff'):R(188,190,24,160,CZ19.n)+R(191.500,190,17,160,gv('#ffffff','#8aeaff','#3ab4f0'))+K('sty',L('M195,192 V342 M205,192 V342 M200,192 V342','#ffffff',2.8,'stroke-dasharray="16 22"'))+EL(200,351,36,10,'#d8fbff')+EL(200,351,26,6,'#ffffff','class="drift"'))
 +P('M118,190 C136,190 150,202 159,207 L176,183 C179,175 187,173 191,179 C195,186 202,187 208,182 C212,178 214,171 219,167 C227,168 228,180 223,188 C216,198 203,200 191,198 L171,226 C163,235 150,231 142,223 C132,214 120,210 112,204Z',gd('#f4f8ff','#c4d2f4','#7486c0'),`stroke="${CZ19.n}" stroke-width="2.600" stroke-linejoin="round"`)+L('M213,195 Q219,187 220,175 M204,198 Q212,192 214,182 M176,196 l8,7 M172,201 l8,7',CZ19.n,1.700)
 +cie19(206,230,300)+rmf19('f','#5ab4e0');
/* ---- pracownia nocą ---- */
const PW19={r:[284,92],g:[237,176],b:[331,176]};
const lukW='M186,300 V128 C186,70 238,30 284,14 C330,30 382,70 382,128 V300Z';
/* naczynia na półce */
const NAC19={a:'M-7,0 L-9,-4 C-16,-12 -17,-24 -8,-31 L-7,-39 L-10,-42 H10 L7,-39 L8,-31 C17,-24 16,-12 9,-4 L7,0Z',k:'M-8,0 L-3,-3 L-3,-9 C-16,-11 -21,-17 -22,-24 H22 C21,-17 16,-11 3,-9 L3,-3 L8,0Z',l:'M-6,0 L-7,-3 L-8,-24 C-8,-29 -3,-30 -3,-36 L-6,-43 H6 L3,-36 C3,-30 8,-29 8,-24 L7,-3 L6,0Z'};
const nac19=(q,x,y,k=1)=>G(`translate(${x},${y}) scale(${k})`,P(NAC19[q],czn19(),`stroke="${CZ19.r}" stroke-width="1.5" stroke-linejoin="round"`)+(q==='a'?L('M-8,-38 C-17,-37 -17,-27 -13,-23 M8,-38 C17,-37 17,-27 13,-23',CZ19.r,3.6)+L('M-8,-38 C-17,-37 -17,-27 -13,-23 M8,-38 C17,-37 17,-27 13,-23',CZ19.n,1.2)+P('M-14,-21 H14 L12,-11 H-12Z',CZ19.g):q==='k'?L('M-22,-22 C-31,-22 -29,-12 -16,-14 M22,-22 C31,-22 29,-12 16,-14',CZ19.r,3)+R(-19,-21,38,4,CZ19.g):P('M-8,-22 H8 L7.4,-8 H-7.4Z',CZ19.k)));
/* rzemieślnik: broda, filcowa czapka i kawałek szkła pod światło */
const rze19=q=>P('M66,302 C44,308 32,322 26,346 L24,372 H158 C160,344 152,322 132,308 L110,298Z',czn19(),`stroke="${CZ19.r}" stroke-width="1.6"`)+P('M66,304 C56,324 56,346 60,372 H104 C96,344 92,322 96,304Z',pur19(),`stroke="${CZ19.r}" stroke-width="1.5"`)+ry19('M50,308 Q38,334 36,370 M74,302 Q68,336 72,370 M86,304 Q82,336 88,370 M124,308 Q138,332 142,370',1.4)
 +G('translate(92,272) scale(.93)',glm19({h:'M12,-22 C8,-34 -4,-50 -14,-58 C-26,-46 -32,-30 -30,-12 C-32,-2 -28,14 -24,22 C-18,26 -12,18 -11,8 C-12,-2 -10,-8 -2,-13 C4,-16 10,-18 12,-22Z',w0:1,b:czn19()})+P('M14,-20 C10,-34 -4,-52 -14,-60 C-26,-48 -34,-30 -33,-10 Q-10,-24 14,-20Z',pur19(),`stroke="${CZ19.n}" stroke-width="1.8"`)+ry19('M12,-22 Q-10,-26 -32,-13 M-14,-56 Q-20,-38 -20,-21 M-12,-54 Q0,-38 2,-23',1.4))
 +P('M118,302 C132,302 146,314 156,322 L170,292 C172,284 186,284 187,293 L176,332 C172,342 160,344 150,338 C138,332 124,328 114,322Z',czn19(),obw19(1.5))+ry19('M167,302 l16,5 M165,308 l15,5',1.5,CZ19.z)
 +C(190,268,34,frb('od'+(q?1:0),id=>`<radialGradient id="${id}"><stop offset="0" stop-color="#ffe08a" stop-opacity=".95"/><stop offset=".4" stop-color="#ffb01c" stop-opacity=".45"/><stop offset="1" stop-color="#ff8a1c" stop-opacity="0"/></radialGradient>`))+P('M172,290 L175,262 L195,252 L205,268 L192,292Z',sz('#ffbf2a'),`stroke="${CZ19.n}" stroke-width="3" stroke-linejoin="round"`)+P('M166,296 C164,284 168,278 174,280 L178,286 C182,280 188,280 190,287 L189,296 C184,303 170,303 166,296Z',czn19(),obw19(1.4))+ry19('M178,286 L177,294 M184,284 L183,294',1.1);
const luk19=(c,w)=>P('M186,300 V128 C186,70 238,30 284,14 C330,30 382,70 382,128 V300','none',`stroke="${c}" stroke-width="${w}" stroke-linejoin="round"`);
/* płomień lampki */
const lam19=()=>C(0,-22,44,frb('lp',id=>`<radialGradient id="${id}"><stop offset="0" stop-color="#ffe6a0" stop-opacity=".9"/><stop offset=".35" stop-color="#ff9a2a" stop-opacity=".45"/><stop offset="1" stop-color="#ff6a1c" stop-opacity="0"/></radialGradient>`))+K('flick',P('M0,-6 C-8,-14 -5,-24 1,-36 C6,-26 10,-16 0,-6Z','#ffd24a')+P('M0,-7 C-4,-12 -2,-19 1,-25 C4,-19 5,-12 0,-7Z','#fffbe0'))+P('M-26,-4 C-20,6 14,6 18,-4 L6,-6 C2,-8 -2,-8 -4,-6 L-18,-8 C-30,-14 -34,0 -25,0Z',czn19(),`stroke="${CZ19.r}" stroke-width="1.5"`);
const war19=f=>{const d=!f.prz;return tlo19(31,48,d?120:284,d?270:140,d?300:380,d?['#ff9a3a','#d84a18','#8c260e','#3e0f0a','#140508']:['#ffd27a','#f48a34','#d0501e','#8a2a12','#3a0f0a'])
 +R(14,70,150,7,czn19(),`stroke="${CZ19.r}" stroke-width="1.5"`)+nac19('a',38,70,1.02)+nac19('k',84,70,.98)+nac19('l',118,70,.98)+nac19('a',146,70,.8)
 +P(lukW,CZ19.n)+`<g clip-path="url(#k19w)">`+siatk(284,150,[0,62,104,150,206],i=>i?18:6,(i,j)=>sz(nier((d?['#5a3ac8','#33209a','#221470','#160c4a']:['#ffe08a','#ffb45a','#e8705a','#9a3a7a'])[i],i,j,.05)),{z:1,w:3,b:[180,10,390,306]})+'</g>'
 +Q19.map(c=>{const[x,y]=PW19[c];return G(`translate(${x},${y})`,`<g clip-path="url(#k19o)">${G('scale(.26)',kraj19(f.prz,f['n'+c]?0:G19[c],1))}</g>`+(f['n'+c]?'':tarcz(G19[c],42,{e:'fill-opacity="0"'}))+C(0,0,45,'none',`stroke="${CZ19.n}" stroke-width="9"`)+C(0,0,45.500,'none',`stroke="${CZ19.z}" stroke-width="1.8"`)+rot(8,()=>P('M-5,-52 L0,-47 L5,-52 L0,-57Z',G19[c],`stroke="${CZ19.n}" stroke-width="1.6"`)))}).join('')
 +luk19(CZ19.n,16)+luk19(CZ19.g,5.500)+luk19(CZ19.n,1.6)+R(172,298,224,17,czn19(),`stroke="${CZ19.r}" stroke-width="1.5"`)+rep(14,i=>P(`M${180+i*15.6},313 l5.200,-11 l5.200,11Z`,CZ19.g))
 /* sztaluga */
 +L('M40,330 L56,140 M106,330 L90,140 M20,232 H126',CZ19.n,13)+ry19('M40,328 L56,140 M106,328 L90,140',1.6)
 +(f.ks?R(12,98,120,120,'#e6d2ac',`stroke="${CZ19.n}" stroke-width="6"`)+G('translate(72,158)',szk19(.34)):`<g transform="translate(12,98) scale(.3)">${kar19()}</g>`+P('M12,98 h120 v120 h-120Z','none',`stroke="${CZ19.n}" stroke-width="6"`))+P('M9,95 h126 v126 h-126Z','none',`stroke="${CZ19.r}" stroke-width="1.5"`)+R(16,220,112,8,czn19(),`stroke="${CZ19.r}" stroke-width="1.4"`)
 +rze19(f.prz)
 /* stół, lampka i odłamki szkła */
 +P('M-6,340 H406 V358 H-6Z',gv('#ffb871','#d85a22','#6a1c0a'),`stroke="${CZ19.n}" stroke-width="3"`)+pas19(358,44,'m',CZ19.g)
 +G('translate(40,338)',lam19())
 +[['M222,342 l4,-18 l20,-7 l12,14 l-8,14Z','#f0163a'],['M262,344 l10,-24 l20,6 l4,14 l-14,8Z','#12b850'],['M300,342 l-2,-16 l18,-10 l14,12 l-6,16Z','#2450ff'],['M336,344 l8,-20 l18,2 l8,14 l-12,8Z','#ffb21c'],['M372,342 l2,-14 l16,-4 l6,12 l-8,10Z','#8a20e0']].map(([p,c])=>P(p,sz(c),`stroke="${CZ19.n}" stroke-width="3" stroke-linejoin="round"`)).join('')+ry19('M228,326 L246,332 M274,322 L286,334 M302,328 L320,332 M346,326 L358,338',1.4,'#ffffff','opacity=".5"')
 +cie19(d?130:270,d?240:150,d?330:400)+rmb19()};
/* otwór w oknie z bliska */
const otw19=(c,f)=>{const d=!f.prz;return siatk(200,200,[150,214,262,330],i=>[24,24,36][i],(i,j)=>sz(nier((d?['#33209a','#221470','#150b46']:['#f09a4a','#c8506a','#6a2a6a'])[i],i,j,.05)),{z:1,w:4})+rot(24,()=>P('M-9,-196 L0,-178 L9,-196 L0,-206Z',sz(G19[c]),`stroke="${CZ19.n}" stroke-width="3" stroke-linejoin="round"`)).replace(/^/,'<g transform="translate(200,200)">')+'</g>'
 +`<g clip-path="url(#k19k)">${G('translate(200,200)',kraj19(f.prz,f['n'+c]?0:G19[c]))}</g>`+(f['n'+c]?'':G('translate(200,200)',tarcz(G19[c],160,{e:'fill-opacity="0"'})))+olk(200,200,167,15)+C(200,200,175,'none',`stroke="${CZ19.z}" stroke-width="2"`)+cie19(200,190,340)+rmb19(d?'#8a6ae0':CZ19.g)};
/* to, co jest pod szkłem i na nim: plama światła i odblask */
const pod19=c=>`<i class="pod" style="--c:${G19[c]}8c"></i><svg class="art pol" viewBox="0 0 400 400" aria-hidden="true">${m19(P('M-99,-54 A114,114 0 0 1 -32,-109 A144,144 0 0 0 -99,-54Z','#fff','opacity=".5"')+P('M104,62 A121,121 0 0 1 52,109 A150,150 0 0 0 104,62Z','#fff','opacity=".16"')+C(0,0,160,'none',`stroke="${ton(G19[c],.1,.5)}" stroke-width="2" opacity=".55"`))}</svg>`;
/* ---- widoki: d_w… pracownia, d_k… karton i to, co za nim ---- */
const m19=s=>G('translate(200,200)',s);
V.d_w={name:'pracownia szklarza',hs:f=>[...Q19.map(c=>({r:[PW19[c][0]-43,PW19[c][1]-43,86,86],to:'d_w'+c,n:'okrągły otwór w oknie'})),{r:[8,94,128,134],sq:1,to:f.ks?'d_w0':'d_ws',n:'sztaluga'}],po:f=>f.prz?'#c8622a':'#a83a12',draw:war19};
Q19.forEach((c,i)=>{V['d_w'+c]={name:'otwór w oknie',out:'d_w',left:i?'d_w'+Q19[i-1]:undefined,right:i<2?'d_w'+Q19[i+1]:undefined,peel:{top:'d_s'+c,under:'d_w'+c,set:'n'+c,if:f=>!f['n'+c],wr:'d_w'},po:f=>f['n'+c]?f.prz?'#c8622a':'#4a34b8':G19[c],draw:f=>otw19(c,f)};
 V['d_s'+c]={cut:1,mul:1,name:N19[c],po:0,draw:()=>m19(tarcz(G19[c])),pod:()=>pod19(c)};
 V['d_k'+c]={name:'karton pod szkłem',hs:[[{r:[118,104,164,136],to:'d_k1',n:'świątynia na górze'}],[{r:[108,132,184,136],to:'d_km',n:'muszla'}],[{r:[146,86,108,176],to:'d_kx',n:'wodospad'}]][i],peel:{top:'d_s'+c,under:'d_k'},po:G19[c],draw:()=>kar19(c)+mnoz(m19(tarcz(G19[c])))+rmb19()}});
V.d_ws={name:'karton na sztaludze',out:'d_w',peel:{top:'d_k',under:'d_w0',set:'ks',wr:'d_w'},po:'#b8864a',draw:()=>kar19()+rmb19()};
V.d_w0={name:'pobielona deska ze szkicem',out:'d_w',po:'#8a5a2c',draw:des19};
V.d_k={name:'karton z trzema rysunkami',po:'#b8864a',draw:()=>kar19()+rmb19()};
V.d_k1={name:'Olimp: Zeus i dwoje skłóconych bogów',out:'d_kr',right:'d_kp',peel:{top:'d_d',under:'d_k1',set:'dw',if:f=>!f.dw},po:'#d8481a',draw:oly19};
V.d_kp={name:'paw Hery',out:'d_kr',left:'d_k1',hs:[{r:[OKO[0]-40,OKO[1]-40,80,80],to:'d_ke',n:'oko w pawim ogonie'}],po:'#0c6a5a',draw:paw19};
V.d_ke={name:'oko w pawim ogonie',out:'d_kp',peel:{top:'d_sg',under:'d_ke',set:'gz',if:f=>!f.gz,wr:'d_kr'},po:f=>f.gz?'#0c4a5a':G19.g,draw:oko19};
V.d_km={name:'bóg mórz i muszla',out:'d_kg',hs:[{r:[156,274,88,88],to:'d_kq',n:'perła w muszli'}],po:'#0c6a72',draw:mor19};
V.d_kq={name:'perła w muszli',out:'d_km',peel:{top:'d_sb',under:'d_kq',set:'bz',if:f=>!f.bz,wr:'d_kg'},po:f=>f.bz?'#7a4a34':G19.b,draw:per19};
V.d_kx={name:'Styks, bogini podziemnej rzeki',out:'d_kb',po:'#1c6ac8',draw:sty19};
V.d_d={cut:1,name:'pusty złoty dzban',draw:()=>dzb19(0)};
V.d_dp={cut:1,name:'dzban pełen wody ze Styksu',draw:()=>dzb19(1)};
/* ---- ruch ---- */
const W19=()=>S.t.find(t=>/^d_w/.test(t.view)),K19=()=>S.t.find(t=>/^d_k/.test(t.view)),kr19=v=>/^d_k[rgb]?$/.test(v),okw19=v=>/^d_w[rgb]?$/.test(v);
/* Iris w locie, twarzą w prawo */
const iri19=()=>G('translate(0,6) scale(.6)',usk19());
/* ślad tęczy: siedem równoległych nitek */
async function lot19(d,ms){const g=nsG();g.innerHTML=TCZ.map((c,i)=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="5" stroke-linecap="round" transform="translate(0,${(i-3)*4.6})"/>`).join('')+`<g>${iri19()}</g>`;const ps=[...g.querySelectorAll(':scope>path')],b=g.lastChild,T=ps[0].getTotalLength();ps.forEach(p=>p.style.strokeDasharray=`${T} ${T}`);
 await tween(ms,u=>{const e=u*u*(3-2*u)*T,q=ps[0].getPointAtLength(e),w=ps[0].getPointAtLength(Math.min(T,e+3)),l=q.x>w.x+.4?-1:1;ps.forEach(p=>p.style.strokeDashoffset=T-e);b.setAttribute('transform',`translate(${f2(q.x)},${f2(q.y)}) scale(${l},1)`)});return g}
/* szkło w locie to ta sama trójwarstwowa szyba co w kaflu: pod nią światło, na niej odblask */
async function lec19(c,[s,x,y,k],[t,u,v,l],ms){const e=document.createElement('div'),[ax,ay]=bp(s,x,y),[bx,by]=bp(t,u,v),p=(n,q)=>e.style[n]=q/UN*100+'%';e.className='tile cut mul drag';e.style.pointerEvents='none';e.innerHTML=`<div class="win"><svg class="art" viewBox="0 0 400 400">${m19(tarcz(G19[c]))}</svg></div>`+pod19(c);board.append(e);
 await tween(ms,w=>{const q=w*w*(3-2*w),r=400*(k+(l-k)*q);p('left',ax+(bx-ax)*q-r/2);p('top',ay+(by-ay)*q-60*Math.sin(q*Math.PI)-r/2);p('width',r);p('height',r)});e.remove()}
/* szkło wraca do swojego otworu w oknie */
const cel19=(W,c)=>W.view==='d_w'?[W.slot,PW19[c][0],PW19[c][1],.26]:[W.slot,200,200,1];
async function wraca19(c,z){const W=W19();/* z bliska innego otworu nie widać, dokąd wraca szkło, więc najpierw widać całe okno */if(W.view!=='d_w'&&W.view!=='d_w'+c){await wyjdz(W,'d_w');busy=true}sfx('move');await lec19(c,z,cel19(W,c),850);delete S.f['n'+c];paint(W);note(deg(4,2),0,1.4,.1,'sine')}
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
 const g=has('d_s'+c);return g?{t:g,slot:K.slot}:nav(W,'d_w'+c)||{t:W,slot:K.slot,peel:1}}
function kon19(){const K=K19(),W=W19(),g=gl19();if(g)return odl19();if(!kr19(K.view))return dok19('d_kr','r');if(K.view!=='d_k')return okw19(W.view)?{t:K,slot:W.slot,peel:1}:nav(W,'d_w');return toPair('d_w','d_k','h')}
/* ---- rozeta ---- */
const mot19=[()=>P('M-26,-7 L0,-26 L26,-7Z',CZ19.n)+R(-24,-5,48,4,CZ19.n)+[-20,-7,5,16].map(x=>R(x,1,5,17,CZ19.n)).join('')+R(-26,20,52,5,CZ19.n),
 ()=>rep(5,i=>{const p=(r,a)=>pm(r,a).map(f2);return P(`M0,21 L${p(37,-66+i*28).map((v,k)=>k?f2(v+15):v)} L${p(37,-49+i*28).map((v,k)=>k?f2(v+15):v)}Z`,CZ19.n)})+L('M-32,2 Q-25,22 0,24 Q25,22 32,2',CZ19.n,3.600),
 ()=>[-15,-5,5,15].map((x,i)=>L(`M${x},-28 q${i%2?6:-6},12 0,23 t0,23`,CZ19.n,4.400)).join('')+L('M-26,26 q13,-8 26,0 t26,0',CZ19.n,4)];
const roz19=()=>{const S0=(rs,n,cf,o)=>siatk(0,0,rs,n,cf,{b:[-420,-420,420,420],...o}),g=(d,c,w)=>L(d,c,w);return `<g>${C(0,0,403,CZ19.n)}${C(0,0,398,'none',`stroke="${CZ19.g}" stroke-width="3"`)}${rot(36,()=>g('M-34.500,-361 H-27 V-388 H18 V-371 H-8 V-379 M-27,-361 H34.500',CZ19.g,4.600))}${C(0,0,353,'none',`stroke="${CZ19.g}" stroke-width="3"`)}</g>`
 +`<g class="hal">${S0([252,348],36,(i,j)=>sz(nier(['#2a1478','#1a1c86','#3a1470'][j%3],i,j)),{w:5})}${rot(12,()=>P('M-13,-348 L0,-316 L13,-348Z M-13,-252 L0,-284 L13,-252Z',CZ19.g2,`stroke="${CZ19.n}" stroke-width="4" stroke-linejoin="round"`),15)}${rot(12,i=>G('translate(0,-300)',C(0,0,48,CZ19.n,`stroke="${CZ19.z}" stroke-width="2.400"`)+G(`rotate(${-i*30})`,tarcz([G19.r,'#ffb21c',G19.g,'#12c8e0',G19.b,'#c81ed0'][i%6],42)+(i%2?rot(8,j=>P(j%2?'M-4,-14 L0,-26 L4,-14Z':'M-6,-13 L0,-33 L6,-13Z',CZ19.n))+C(0,0,8,CZ19.n):mot19[i/2%3]()))),0)}</g>`
 +`<g class="hal">${C(0,0,254,CZ19.n)}${S0([160,250],24,(i,j)=>sz(nier(['#0c3a44','#0a2a4a'][j%2],i,j)),{w:4})}${rot(12,i=>P('M0,-250 C30,-238 40,-218 34,-198 C26,-178 8,-172 0,-160 C-8,-172 -26,-178 -34,-198 C-40,-218 -30,-238 0,-250Z',gl(0,-250,0,-160,kbr(i/12,.04),kbr(i/12,-.06),kbr(i/12+.04,-.26)),`stroke="${CZ19.n}" stroke-width="7" stroke-linejoin="round"`)+P('M0,-241 C23,-231 31,-215 26,-200 C20,-185 7,-181 0,-171 C-7,-181 -20,-185 -26,-200 C-31,-215 -23,-231 0,-241Z','none',`stroke="${CZ19.k}" stroke-width="2" opacity=".6"`)+G(`translate(0,-208) rotate(${-i*30})`,oka19(23,kbr(i/12+.5),0,0)))}</g>`
 +`<g>${C(0,0,164,CZ19.n)}${C(0,0,157,'none',`stroke="${CZ19.z}" stroke-width="2.600"`)}<g transform="translate(-200,-200)"><g clip-path="url(#k19r)">${tlo19(8,34,200,196,190,['#ffb45a','#f0641e',CZ19.g2,CZ19.g3,CZ19.g4])}</g></g>${G('translate(-2,24) scale(1.02)',usk19())}${olk(0,0,151,8)}</g>`};
const tlr19=()=>R(-406,-406,812,812,gu(580,'#3a0f10',['#1c070e',.62],'#070306'))+[[-1,-1],[1,-1],[-1,1],[1,1]].map(([x,y],i)=>G(`translate(${x*354},${y*354})`,C(0,0,40,CZ19.n,`stroke="${CZ19.z}" stroke-width="2"`)+tarcz([G19.r,G19.g,G19.b,'#ffb21c'][i],32)+rot(8,()=>P('M-5,-42 L0,-54 L5,-42Z',CZ19.g)))).join('');
FULL[15]=ln=>(ln?'':tlr19())+roz19();
CH[19]={n:'Iris',w:1,e:'g',bg:'#c2411a',pb:['#331512','#1b0b0d','#080406','#7a4636','#a8705a'],kt:['#6a1c10','#2a090c','#0a0306'],lk:['#ff1f3c','#14c552','#2450ff'],sc:[0,1,3,5,7,10],base:164.81,t:[['d_w',0]],f:{ng:1,nb:1},card:()=>mandCard(19),
 rules:[
 /* szkło na karton; poprzednie samo wraca do okna */
 {stack:1,mute:1,eat:1,a:v=>/^d_s[rgb]$/.test(v),b:v=>kr19(v),run:async(a,b)=>{const c=a.view[3],o=b.view[3],n=!S.f.s1;b.view='d_k'+c;S.f.s1=1;paint(b);kill(a);sfx(n?'lit':'chime');if(o)await wraca19(o,[b.slot,200,200,1]);else await sleep(500)}},
 /* szkło do okna */
 {stack:1,mute:1,eat:1,a:v=>/^d_s[rgb]$/.test(v),b:v=>okw19(v),run:async(a,b)=>{const c=a.view[3];a.el.style.opacity=0;kill(a);await wraca19(c,[b.slot,200,200,1])}},
 /* dzban pod strumień */
 {stack:1,mute:1,a:'d_d',b:'d_kx',wr:'d_kb',run:async(a,b)=>{S.f.woda=1;paint(b);const[x,y]=bp(b.slot,0,0),g=await lot19(`M${x-60},${y+40} C${x+40},${y-30} ${x+330},${y+10} ${x+330},${y+120} C${x+330},${y+230} ${x+110},${y+250} ${x+104},${y+176} C${x+110},${y+130} ${x+150},${y+130} ${x+176},${y+156}`,2100);noise(1.4,1200,2600,.1);a.view='d_dp';paint(a);S.f.dz=1;[0,1,2,3,4].forEach(i=>note(deg(i,2),i*.12,1.2,.1,'sine'));await sleep(700);await anim(g,[{opacity:1},{opacity:0}],500);g.remove();delete S.f.woda;paint(b)}},
 /* dzban z wodą na stół: przysięga */
 {stack:1,mute:1,eat:1,a:'d_dp',b:'d_k1',wr:'d_kr',run:async(a,b)=>{const g=nsG(),[x,y]=bp(b.slot,200,196);g.innerHTML=G(`translate(${x},${y})`,rep(3,()=>C(0,0,30,'none','stroke="#8af0ff" stroke-width="7"')));sfx('match');[...g.querySelectorAll('circle')].forEach((c,i)=>{c.style.opacity=0;setTimeout(()=>anim(c,[{opacity:1,transform:'scale(.4)'},{opacity:0,transform:'scale(6)'}],1500,'ease-out'),i*320/FAST)});await sleep(1500);g.remove();S.f.prz=1;const W=W19();sfx('lit');kill(a);await Promise.all([fade(b),fade(W)]);busy=true;await sleep(500)}},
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
/* ---- pomocnicy, z których korzystają też następne okna ---- */
const rep7=fn=>Array.from({length:8},(_,i)=>fn(i));
const nieb19=(x,y,rs,A,n=20)=>siatk(x,y,rs,i=>i?n:n/2,(i,j)=>sz(nier(A[i],i,j)),{z:1,w:4});
const tecz=(x,y,r0,w,n=36)=>siatk(x,y,rep7(i=>r0+i*w),n,(i,j)=>sz(ton(tcz(1-i/6),(j%2)*.03,1,(j%3-1)*3)),{w:3,b:[-10,-10,410,Math.min(410,y)]});
/* ramiona i szata: od lewej do prawej cztery szyby */
const szat=(a,b,c,d)=>szyb([['M-66,150 V104 C-64,66 -40,50 -16,42 L-30,150Z',a],['M-30,150 L-16,42 L0,84 L-6,150Z',b],['M-6,150 L0,84 L16,42 L30,150Z',c],['M30,150 L16,42 C40,50 64,66 66,104 V150Z',d]],5);
const szyj=(s,k)=>P('M-9,28 L-13,50 L0,64 L13,50 L9,28Z',gv(ton(s,-.1,1.2,-8),s),`stroke="${OL}" stroke-width="3.4" stroke-linejoin="round"`);
const loki=(n,r,a0,a1,k,cf,w=3.4)=>rep(n,i=>{const a=a0+(a1-a0)*i/(n-1),[x,y]=pm(r,a);return C(f2(x),f2(y-6),k,sz(cf(i)),`stroke="${OL}" stroke-width="${w}"`)});
const tloR=(a,b,c)=>R(-406,-406,812,812,gu(580,a,b,c))+[[-1,-1],[1,-1],[-1,1],[1,1]].map(([x,y])=>G(`translate(${x*352},${y*352})`,tarcz(kbr((x+y*2+3)/7+.1),34)+rot(8,()=>P('M-5,-40 L0,-50 L5,-40Z','#ffd01c')))).join('');
