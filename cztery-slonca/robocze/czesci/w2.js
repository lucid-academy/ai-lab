/* ================= WITRAŻ 2: Bifrost. Trzy puste łuki w ołowianej ramie i trzy zmysły Heimdalla ================= */
/* środek tęczy i promienie trzech łuków są takie same w ramie i we wszystkich obrazach, w których łuk się chowa */
const X20=200,Y20=262,R20={r:[150,184],g:[113,147],b:[76,110]},B20={r:['#e60f2a','#f23a10','#ff6a0a'],g:['#0fae4c','#4ccc2a','#08946a'],b:['#1c48e8','#1c86f4','#12b0e8']};
/* ---- styl okna: rzeźby z drewnianych kościołów Północy. Smołowane drewno i ołów są czarne, krawędzie nacięte dłutem łapią światło, a między splotami świeci szkło ---- */
const DR20={n:'#060304',j:'#e8ac5e',k:'#f6ead2',k2:'#b3966e',z:'#f6b93c',z2:'#8a4712',r:'#ff4a2a',l:'#a6dcff'};
const dre20=()=>gv('#3c2010','#100704'),dr20=(d,e='')=>P(d,dre20(),`stroke="${DR20.j}" stroke-width="1.5" stroke-linejoin="round" ${e}`),rz20=(d,w=1.5,c=DR20.j,e='')=>L(d,c,w,e);
const kos20=()=>gd('#fffaf0',DR20.k,DR20.k2),zlo20=()=>gd('#ffe9a0',DR20.z,DR20.z2);
/* gęste punkty gładkiej linii przez punkty p */
const lin20=(p,n)=>{const g=i=>p[Math.max(0,Math.min(p.length-1,i))],o=[];for(let i=0;i<p.length-1;i++){const[a,b,c,d]=[-1,0,1,2].map(k=>g(i+k));for(let j=0;j<n;j++){const t=j/n,f=k=>.5*(2*b[k]+(c[k]-a[k])*t+(2*a[k]-5*b[k]+4*c[k]-d[k])*t*t+(3*b[k]-a[k]-3*c[k]+d[k])*t*t*t);o.push([f(0),f(1)])}}o.push(p[p.length-1]);return o};
/* łeb węża jak w Urnes: szyja w (0,0), patrzy w prawo; prawie cały wypełnia go oko, a warga zawija się nad pyskiem */
const LEB20='M-10,-7 C-4,-13 6,-15 16,-12 C26,-9 34,-6 41,-8 C48,-10 50,-16 46,-19 C43,-21 39,-19 40,-16 C36,-21 41,-28 49,-25 C58,-21 58,-9 50,-3 C44,1 36,2 28,1 L13,3 C22,6 30,9 34,15 C37,21 34,27 28,26 C31,22 29,18 24,16 C16,12 4,11 -10,7';
const leb20=(c,o={})=>{const l=o.l||DR20.j,g='M-2,-8 C-8,-20 -22,-22 -26,-14 C-28,-7 -20,-5 -19,-11';return(o.g===0?'':L(g,DR20.n,6)+L(g,l,2.2))+L(LEB20,DR20.n,5)+P(LEB20+'Z',c)+L(LEB20,l,1.3)+L('M-6,2 C2,-2 6,4 12,3 M34,-3 C42,-4 50,-6 51,-14',l,1.1,'opacity=".7"')
 +P('M3,-4 C8,-12 20,-11 27,-4 C19,0 9,1 3,-4Z',o.o||'#fff2c8',`stroke="${DR20.n}" stroke-width="1.8" stroke-linejoin="round"`)+C(16,-5.4,2.7,DR20.n)};
/* wąż: p punkty, w(t) pół grubości, c barwa; o.g kawałki idące wierzchem (w numerach punktów), o.l barwa nacięć, o.k skala łba, o.z żebra tej szerokości od o.zs do o.ze długości, o.t rysuje same kawałki z o.g */
const waz20=(p,w,c,o={})=>{const n=o.n||7,q=lin20(p,n),m=q.length-1,l=o.l||DR20.j,bok=(i,h)=>{const u=q[Math.max(0,i-1)],v=q[Math.min(m,i+1)],s=Math.hypot(v[0]-u[0],v[1]-u[1])||1;return f2(q[i][0]-(v[1]-u[1])/s*h)+','+f2(q[i][1]+(v[0]-u[0])/s*h)},cg=(a,b,f)=>{const A=[];for(let i=a;i<=b;i++)A.push(f(i));return A},
 ks=(a,b,e)=>'M'+cg(a,b,i=>bok(i,w(i/m)+e)).join('L')+'L'+cg(a,b,i=>bok(i,-w(i/m)-e)).reverse().join('L')+'Z',li=(a,b,k)=>'M'+cg(a,b,i=>bok(i,w(i/m)*k)).join('L'),
 kw=(a,b)=>P(ks(a,b,o.h||2.6),DR20.n)+P(ks(a,b,0),c)+L(li(a,b,1)+li(a,b,-1)+(o.s===0?'':li(a,b,o.s||.3)),l,o.lw||1.1)+(o.z&&a<m*(o.ze||1)?`<path d="${li(Math.max(a,Math.round(m*(o.zs||0))),Math.min(b,Math.round(m*(o.ze||1))),0)}" fill="none" stroke="${l}" stroke-width="${o.z}" stroke-dasharray="1.2 ${f2(Math.max(5,o.z*.42))}" opacity=".55"/>`:'');
 const[x,y]=q[m],[u,v]=q[m-2],a=Math.atan2(y-v,x-u)*180/Math.PI;
 return (o.t?'':kw(0,m))+(o.g||[]).map(([a,b])=>kw(Math.round(a*n),Math.round(b*n))).join('')+(o.k?G(`translate(${f2(x)},${f2(y)}) rotate(${f2(a)}) scale(${o.k},${o.od?-o.k:o.k})`,leb20(o.kl||c,{l,o:o.o,g:o.gr})):'')};
/* splot dwóch wstęg w pasie: n skrzyżowań, na przemian raz jedna, raz druga na wierzchu */
const spl20=(x,y,d,n,h,w,c1,c2,l=DR20.j)=>{const f=(s,i)=>`C${f2(x+(i+.37)*d)},${f2(y+s*(i%2?-1:1)*h*1.33)} ${f2(x+(i+.63)*d)},${f2(y+s*(i%2?-1:1)*h*1.33)} ${f2(x+(i+1)*d)},${y}`,A=s=>`M${x},${y}`+rep(n,i=>f(s,i)),S=(p,c)=>L(p,DR20.n,w+3.4)+L(p,c,w)+L(p,l,w*.2),k=.2,X=rep(n-1,i=>{const u=x+(i+1)*d,s=i%2?1:-1;return i%2?'':`M${f2(u-d*k)},${f2(y+s*h*k*-2.9)} L${f2(u+d*k)},${f2(y+s*h*k*2.9)} `}),B=(p,c,q)=>`<path d="${p}" fill="none" stroke="${c}" stroke-width="${f2(q)}"/>`;
 return S(A(1),c1)+S(A(-1),c2)+B(X,DR20.n,w+3.4)+B(X,c1,w)+B(X,l,w*.2)};
/* runy młodszego futharku; słowo sł idzie w prawo od (0,0), litera ma 18 wysokości */
const RU20={f:'M-3,9 V-9 M-3,0 L5,-8 M-3,5 L7,-4',u:'M-5,9 V-9 C3,-7 5,-1 5,9',r:'M-4,9 V-9 C6,-9 6,-1 -4,0 L5,9',k:'M-3,9 V-9 M-3,1 L5,-7',h:'M0,9 V-9 M-5,-4 L5,4 M5,-4 L-5,4',n:'M0,9 V-9 M-5,-3 L5,3',i:'M0,9 V-9',a:'M0,9 V-9 M-5,3 L5,-3',s:'M-3,-9 V1 L3,-2 V9',t:'M0,9 V-9 M-6,-3 L0,-9 L6,-3',b:'M-4,9 V-9 C5,-9 5,-1 -4,0 C6,1 6,9 -4,9',m:'M0,9 V-9 M-6,-8 C-6,-2 -3,0 0,1 C3,0 6,-2 6,-8',l:'M0,9 V-9 M0,-9 L5,-4',R:'M0,9 V-9 M-6,8 C-6,2 -3,0 0,-1 C3,0 6,2 6,8',o:'M0,9 V-9 M-5,-5 L5,-1 M-5,0 L5,4',th:'M-3,9 V-9 M-3,-4 L4,0 L-3,4'};
const run20=(s,x,y,k,c,w=2.6,d=15)=>G(`translate(${f2(x)},${f2(y)}) scale(${k})`,[...s].map((z,i)=>!RU20[z]?'':`<path d="${RU20[z]}" transform="translate(${f2((i-(s.length-1)/2)*d)},0)" fill="none" stroke="${c}" stroke-width="${w}" stroke-linejoin="round"/>`).join(''));
/* runy po okręgu w jednej ścieżce: a0 kąt pierwszej, q odstęp w stopniach; ujemny promień odwraca je stopami na zewnątrz */
const ruo20=(s,x,y,r,a0,q,k,c,w=2.6)=>{let d='';[...s].forEach((z,i)=>{if(!RU20[z])return;const a=(a0+i*q)*Math.PI/180,o=Math.cos(a),n=Math.sin(a),T=(u,v)=>{const e=u*k,f=v*k-r;return f2(x+e*o-f*n)+','+f2(y+e*n+f*o)};let X=0;d+=RU20[z].replace(/([MLC])([^MLCV]+)|V(-?[\d.]+)/g,(m,t,p,v)=>{if(t){const P=p.trim().split(/[ ,]+/).map(Number);X=P[P.length-2];return t+P.reduce((A,b,j)=>j%2?A:[...A,T(b,P[j+1])],[]).join(' ')}return'L'+T(X,+v)})+' '});return`<path d="${d}" fill="none" stroke="${c}" stroke-width="${f2(w*k)}" stroke-linejoin="round"/>`};
/* rama kafla: dwa węże schodzą się łbami na środku u góry, a ich ciała biegną bokami aż do dołu */
const RMK20=new Map(),rmk20=(c='#8a5626',l=DR20.j)=>{const k=c+l;if(!RMK20.has(k)){const p=waz20([[8.5,404],[8.5,340],[8.5,250],[8.5,160],[8.5,70],[8.5,17]],t=>1.6+t*2.4,c,{n:2,l,s:0,lw:1})+G('translate(0,17)',spl20(9,0,22.2,7,6.5,4.4,ton(c,-.16),ton(c,-.07),l))+C(10,17,6.5,'none',`stroke="${DR20.n}" stroke-width="7"`)+C(10,17,6.5,'none',`stroke="${c}" stroke-width="3.6"`)+C(10,17,6.5,'none',`stroke="${l}" stroke-width="1"`)+waz20([[164,17],[172,20],[178,18]],t=>4.6,c,{n:3,l,k:.36,s:0,od:0});
 RMK20.set(k,`<path d="M0,0H400V400H0Z" fill="none" stroke="${DR20.n}" stroke-width="15"/>`+R(0,0,400,31,DR20.n)+p+G('translate(400,0) scale(-1,1)',p)+L('M8,391.5 H392',DR20.n,7)+L('M8,391.5 H392',c,3)+L('M8,391.5 H392',l,.9)+G('translate(200,17)',P('M0,-11 L8,0 L0,11 L-8,0Z',sz('#ff2a1c'),`stroke="${DR20.n}" stroke-width="2.4"`)))}return RMK20.get(k)};
/* rama prosta, dla obrazków, na których trzeba widzieć brzeg */
const rmc20=(l=DR20.j)=>`<path d="M0,0H400V400H0Z" fill="none" stroke="${DR20.n}" stroke-width="16"/><path d="M9,9H391V391H9Z" fill="none" stroke="${l}" stroke-width="1.6" opacity=".8"/>`;
/* poświata z punktu x,y i ciemne brzegi; c barwa światła */
const cie20=(x=200,y=200,r=330,c='#cfe6ff')=>R(0,0,400,400,'url(#szt)')+R(0,0,400,400,frb('c20'+[x,y,r,c],id=>`<radialGradient id="${id}" gradientUnits="userSpaceOnUse" cx="${x}" cy="${y}" r="${r}">${[[0,c,.14],[.3,c,.05],[.48,'#04060f',0],[.74,'#030409',.42],[1,'#010103',.8]].map(([o,c,a])=>`<stop offset="${o}" stop-color="${c}" stop-opacity="${a}"/>`).join('')}</radialGradient>`));
/* blask: miękkie koło światła */
const bla20=(x,y,r,c,a=.8,e='')=>C(x,y,r,frb('bl20'+c+a,id=>`<radialGradient id="${id}"><stop offset="0" stop-color="${ton(c,.18,.6)}" stop-opacity="${a}"/><stop offset=".38" stop-color="${c}" stop-opacity="${f2(a*.45*10)/10}"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></radialGradient>`),e);
const luk20=(k,o={})=>{const[r0,r1]=R20[k],n=o.n||9;let s='',d='';for(let i=0;i<n;i++){const w=wyc(X20,Y20,r0,r1,-90+i*180/n,-90+(i+1)*180/n);s+=P(w,sz(nier(B20[k][i%3],i,1)));d+=w}return`<g class="l20${k}">${s}</g>`+(o.w===0?'':ol(d,o.w||5))};
/* rama: cztery ołowiane węże zgięte w łuki, a między nimi trzy otwory; zapełnione łuki mają szkło */
const RA20=['#a8702e','#c98f3e','#a8702e','#c98f3e'],ram20=f=>['r','g','b'].map(k=>f['c'+k]?luk20(k):'').join('')
 +[-60,-30,0,30,60].map((a,j)=>['r','g','b'].filter(k=>!f['c'+k]).map((k,i)=>{const p=(r,q)=>pm(r,a+q).map((v,z)=>f2(v+(z?Y20:X20))).join(','),[r0,r1]=R20[k],s=(i+j)%2?3.2:-3.2,d=`M${p(r0,0)} C${p(r0+12,s)} ${p(r1-12,-s)} ${p(r1,0)}`;return L(d,DR20.n,5.4)+L(d,'#c98f3e',2.6)}).join('')).join('')
 +[186.5,148.5,111.5,74.5].map((r,i)=>{const d=`M${X20-r},${Y20} A${r},${r} 0 0 1 ${X20+r},${Y20}`;return`<path d="${d}" fill="none" stroke="${DR20.n}" stroke-width="10.5"/><path d="${d}" fill="none" stroke="${RA20[i]}" stroke-width="6.4"/><path d="${d}" fill="none" stroke="#ffe0a0" stroke-width="1.2"/>`}).join('')
 +[-1,1].map(d=>G(`translate(${X20},${Y20}) scale(${d},1)`,waz20([[62,-1],[76,2],[104,-1.5],[130,2],[160,-1],[178,0],[188,0]],t=>2.6+t*2.8,'#b87f35',{n:5,l:'#ffe0a0',s:0,k:.46,od:0}))).join('');
/* ---- róg Gjallarhorn: cienki koniec w (62,300), otwór w (200,262), tak samo na każdym obrazku ---- */
const bez20=(p,t)=>{const u=1-t,b=[u*u*u,3*u*u*t,3*u*t*t,t*t*t],d=[-3*u*u,3*u*u-6*u*t,6*u*t-3*t*t,3*t*t];return[0,1].map(k=>p.reduce((s,q,i)=>s+q[k]*b[i],0)).concat([0,1].map(k=>p.reduce((s,q,i)=>s+q[k]*d[i],0)))};
const ROGP=[[62,300],[78,398],[196,410],[200,262]];
const rog20=()=>{const pt=(t,s)=>{const[x,y,a,b]=bez20(ROGP,t),l=Math.hypot(a,b),w=5+33*t**1.25;return[f2(x-s*b/l*w),f2(y+s*a/l*w)]},pas=(a,b,e=1)=>{const T=[0,.2,.4,.6,.8,1].map(u=>a+(b-a)*u);return'M'+T.map(t=>pt(t,-e).join(',')).join('L')+'L'+[...T].reverse().map(t=>pt(t,e).join(',')).join('L')+'Z'},w=(t,e=1)=>`M${pt(t,-e)} L${pt(t,e)}`,
 S=[[0,.2,'#ffe7b0'],[.2,.4,'#e58a24'],[.4,.62,'#ffcf6a'],[.62,1,'#c25a16']];
 return szyb(S.map(([a,b,c])=>[pas(a,b),c]),5.5)
 /* złote okucia z runami */
 +[[.05,.11],[.3,.4],[.56,.62],[.8,1]].map(([a,b])=>P(pas(a,b,1.06),zlo20(),`stroke="${DR20.n}" stroke-width="3.2" stroke-linejoin="round"`)).join('')
 +L([.83,.965].map(t=>w(t,.98)).join(''),DR20.n,1.8)+[-.63,-.21,.21,.63].map((e,i)=>{const[x,y]=pt(.898,e),q=bez20(ROGP,.898);return G(`translate(${x},${y}) rotate(${f2(Math.atan2(q[3],q[2])*180/Math.PI+90)}) scale(.78)`,L(RU20['hurn'[i]],'#7a1408',3.2))}).join('')
 +L([.315,.385].map(t=>w(t,.98)).join('')+[-.6,-.2,.2,.6].map(e=>`M${pt(.32,e-.2)} L${pt(.38,e)} L${pt(.32,e+.2)} `).join(''),DR20.n,1.5)
 +L([.24,.45,.5,.67,.735].map(t=>w(t,.9)).join(''),DR20.n,1.3,'opacity=".55"')+L('M'+[.42,.5,.58,.66,.74,.79].map(t=>pt(t,-.62).join(',')).join('L'),'#fff6d8',2.4,'opacity=".7"')
 +EL(200,262,43,17.5,DR20.n)+EL(200,262,40,15.5,zlo20())+EL(200,262,34,11.5,gv('#1a0803','#5a2408'),`stroke="${DR20.n}" stroke-width="2.4"`)+L('M168,264 Q200,277 232,264','#fff2c0',1.6,'opacity=".8"')
 +C(62,300,8,zlo20(),`stroke="${DR20.n}" stroke-width="3"`)+C(62,300,2.6,DR20.n)};
/* ---- światy: zorza, świerki, dwór bogów, strażnik ---- */
/* zorza: zasłona z wąskich szyb, u dołu jasna, ku górze gaśnie; y dolny brzeg, h wysokość, k przesunięcie fali */
const zor20=(y,h,k,A,n=20)=>{const w=420/n,b=x=>y+Math.sin(x/47+k)*17+Math.sin(x/19+k*2.3)*6;let s='',d='';for(let i=0;i<n;i++){const x=-10+i*w,g=h*(.72+.42*Math.sin(i*1.9+k*3)),c=A[Math.min(A.length-1,(i/n*A.length+.5*Math.sin(i*1.3))|0)]||A[0],p=`M${f2(x)},${f2(b(x))} L${f2(x+w)},${f2(b(x+w))} L${f2(x+w+4)},${f2(b(x+w)-g)} L${f2(x+4)},${f2(b(x)-g)}Z`;s+=P(p,frb('zo20'+c,id=>`<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7a2af0" stop-opacity="0"/><stop offset=".5" stop-color="${mix(c,'#5a3af0',.45)}" stop-opacity=".5"/><stop offset=".93" stop-color="${c}" stop-opacity=".95"/><stop offset="1" stop-color="#eafff4"/></linearGradient>`));d+=`M${f2(x+w)},${f2(b(x+w))} L${f2(x+w+4)},${f2(b(x+w)-g*.86)} `}
 return s+L(d,DR20.n,2.2,'opacity=".75"')+L('M'+Array.from({length:43},(_,i)=>`${i*10-10},${f2(b(i*10-10)+1)}`).join('L'),DR20.n,3.4)};
const gwi20=A=>A.map(([x,y,r])=>star(x,y,r,'#e8f4ff')).join('');
const swi20=(x,y,h)=>G(`translate(${x},${y})`,dr20(`M-4,0 V-${f2(h*.14)} L-${f2(h*.3)},-${f2(h*.1)} L-${f2(h*.13)},-${f2(h*.36)} L-${f2(h*.24)},-${f2(h*.36)} L-${f2(h*.09)},-${f2(h*.62)} L-${f2(h*.17)},-${f2(h*.62)} L0,-${h} L${f2(h*.17)},-${f2(h*.62)} L${f2(h*.09)},-${f2(h*.62)} L${f2(h*.24)},-${f2(h*.36)} L${f2(h*.13)},-${f2(h*.36)} L${f2(h*.3)},-${f2(h*.1)} L4,-${f2(h*.14)} V0Z`)+rz20(`M0,-${f2(h*.8)} V-${f2(h*.2)} M0,-${f2(h*.6)} L-${f2(h*.08)},-${f2(h*.5)} M0,-${f2(h*.6)} L${f2(h*.08)},-${f2(h*.5)} M0,-${f2(h*.36)} L-${f2(h*.13)},-${f2(h*.24)} M0,-${f2(h*.36)} L${f2(h*.13)},-${f2(h*.24)}`,1.1,'#5fd0a0','opacity=".7"'));
/* smoczy łeb na szczycie dachu, w lewo i w górę */
const smo20=(x,y,k,d=1)=>G(`translate(${x},${y}) scale(${d*k},${k})`,dr20('M6,4 C-2,-2 -6,-12 -4,-22 C-3,-28 -10,-30 -18,-26 L-26,-28 C-24,-34 -18,-38 -12,-38 L-10,-46 L-4,-39 C4,-38 8,-30 7,-20 C6,-12 8,-6 14,-2Z')+C(-7,-32,2,DR20.z)+rz20('M-18,-31 h7',1.4));
/* dwór w Asgardzie jak drewniany kościół: dach nad dachem i smoki na szczytach; stoi na (0,0) */
const hala=(x,y,k)=>G(`translate(${x},${y}) scale(${k})`,bla20(0,-44,92,'#ffb42a',.7)+[[-42,-50],[42,-50]].map(([a,b])=>smo20(a,b,.62,a<0?1:-1)).join('')+dr20('M-44,0 V-28 H44 V0Z')+dr20('M-58,-22 L-36,-52 H36 L58,-22Z')+dr20('M-27,-50 V-66 H27 V-50Z')+[[-31,-72],[31,-72]].map(([a,b])=>smo20(a,b,.5,a<0?1:-1)).join('')+dr20('M-40,-62 L0,-112 L40,-62Z')+dr20('M-9,-98 V-116 H9 V-98Z')+dr20('M-16,-112 L0,-142 L16,-112Z')+smo20(-4,-138,.36)+smo20(4,-138,.36,-1)
 +P('M-10,0 V-14 Q0,-28 10,-14 V0Z',gv('#fff0a0','#ffa81c'),`stroke="${DR20.n}" stroke-width="2.4"`)+[-30,-20,20,30].map(a=>P(`M${a-3},-8 V-16 Q${a},-21 ${a+3},-16 V-8Z`,'#ffc23a')).join('')+[-14,0,14].map(a=>C(a,-58,3,'#ffc23a')).join('')+C(0,-107,2.6,'#ffe08a')
 +rz20('M-50,-28 L-34,-46 M-40,-26 L-26,-48 M-28,-26 L-16,-50 M50,-28 L34,-46 M40,-26 L26,-48 M28,-26 L16,-50 M-28,-68 L0,-104 L28,-68 M-16,-66 L0,-88 L16,-66',1.2,DR20.j,'opacity=".7"'));
/* głowa z profilu, twarzą w prawo: szpiczasty hełm albo włosy i broda; h kolor hełmu, s skóra, b broda */
const glp20=(o={})=>{const e=`stroke="${DR20.n}" stroke-width="2" stroke-linejoin="round"`,l=o.l||DR20.j;return P('M-6,-4 C-14,4 -16,14 -14,24 L-4,20 L0,4Z',o.b||'#e8c67a',e)+P('M-5,-6 H9.500 L14.500,3 Q15,5 11.500,5 L12.500,8 L10,10 L10,14 L-4,14 L-7,4Z',o.s||kos20(),e)+P('M-7,2 C-4,9 2,7 9,7.500 Q14,8 13,10 L9,11 C12,18 15,24 22,30 C8,31 -4,22 -7,10Z',o.b||'#e8c67a',e)+rz20('M-2,12 C2,20 8,25 14,28 M4,11 C7,18 11,22 16,26',1,DR20.n,'opacity=".7"')
 +P('M-10,-3 C-11,-14 -4,-22 3,-29 C8,-21 13,-14 12,-3 Q1,-7 -10,-3Z',o.h||zlo20(),e)+rz20('M3,-27 V-7 M-8,-9 Q2,-13 11,-9',1.100,o.hl||DR20.n)+C(8,-.500,1.700,o.o||DR20.n)};
/* Heimdall w całości, mały i jasny, bo Edda nazywa go białym bogiem: stopy w (0,0), wysokość ok. 124, twarzą w lewo */
const heimM=()=>bla20(0,-66,80,'#bfe4ff',.75)+G('scale(-1,1)',dr20('M-12,-92 C-32,-76 -38,-34 -32,0 H4 L8,-84Z')+rz20('M-20,-74 C-28,-50 -28,-24 -24,-3 M-12,-74 C-20,-50 -19,-24 -15,-3',1.2,DR20.j,'opacity=".8"')+P('M-8,-4 L-6,-30 H14 L16,-4 L24,0 H6 L5,-24 L2,0 H-12Z',kos20(),`stroke="${DR20.n}" stroke-width="2.4" stroke-linejoin="round"`)+P('M-12,-90 Q2,-98 14,-88 L20,-26 H-12Z',kos20(),`stroke="${DR20.n}" stroke-width="2.6" stroke-linejoin="round"`)+P('M-12,-52 H17 L17.500,-44 H-12Z',zlo20(),`stroke="${DR20.n}" stroke-width="2"`)+rz20('M-6,-40 L-7,-29 M2,-40 V-29 M10,-40 L12,-29 M-6,-84 Q2,-78 10,-84',1.3,'#7a6a58')
 +L('M34,4 V-118',DR20.n,6.5)+L('M34,4 V-118',DR20.z,2.6)+P('M34,-146 L41,-122 L34,-114 L27,-122Z','#eaf8ff',`stroke="${DR20.n}" stroke-width="2.4" stroke-linejoin="round"`)+P('M6,-86 C16,-84 24,-74 28,-66 L38,-68 L38,-58 L24,-56 C14,-60 8,-68 4,-74Z',kos20(),`stroke="${DR20.n}" stroke-width="2.4" stroke-linejoin="round"`)
 +G('translate(4,-104) scale(1.02)',glp20({b:'#fff0b8',h:kos20()})+P('M-2,-13 C-14,-26 -30,-14 -24,0 C-19,10 -6,7 -8,-2 C-9,-8 -17,-7 -16,-2 C-22,-6 -18,-15 -10,-13 C-4,-11 -2,-6 1,-4Z',zlo20(),`stroke="${DR20.n}" stroke-width="2" stroke-linejoin="round"`)));
/* ---- łąka nocą: kurhan z łodzią, a na nim owca; po wsłuchaniu się na kurhanie wyrasta łuk trawy ---- */
/* wełna to ślimacznice; k mówi, ile jej przybyło */
const owc=(k=0)=>{const r=24+k*22,n=9;let d='';for(let i=0;i<n;i++){const[x,y]=pm(r,i*40),[u,v]=pm(r,i*40+40),[p,q]=pm(r*1.5,i*40+20);d+=(i?'':`M${f2(x)},${f2(y)}`)+` Q${f2(p)},${f2(q)} ${f2(u)},${f2(v)}`}const z=r/24,sl=(x,y,s)=>`M${f2(x+6*s)},${f2(y)} C${f2(x+6*s)},${f2(y-7*s)} ${f2(x-6*s)},${f2(y-7*s)} ${f2(x-6*s)},${f2(y)} C${f2(x-6*s)},${f2(y+5*s)} ${f2(x+2*s)},${f2(y+5*s)} ${f2(x+2*s)},${f2(y)} C${f2(x+2*s)},${f2(y-2*s)} ${f2(x-2*s)},${f2(y-2*s)} ${f2(x-2*s)},${f2(y)} `;
 return G(`translate(0,${f2(-14-r)})`,L(`M${f2(-r*.5)},${f2(r*.6)} V${f2(r+13)} M${f2(-r*.2)},${f2(r*.7)} V${f2(r+13)} M${f2(r*.25)},${f2(r*.7)} V${f2(r+13)} M${f2(r*.55)},${f2(r*.6)} V${f2(r+13)}`,DR20.n,6.5)+L(`M${f2(-r*.5)},${f2(r*.6)} V${f2(r+11)} M${f2(-r*.2)},${f2(r*.7)} V${f2(r+11)} M${f2(r*.25)},${f2(r*.7)} V${f2(r+11)} M${f2(r*.55)},${f2(r*.6)} V${f2(r+11)}`,DR20.j,1.3)
 +P(d+'Z',gd('#ffffff','#dfe8fb','#8d9cc8'),`stroke="${DR20.n}" stroke-width="3.6" stroke-linejoin="round"`)+L([[-10,-13],[9,-14],[-1,1],[-15,5],[15,3],[4,15]].map(([x,y])=>sl(x*z,y*z,z)).join(''),'#4a5688',1.9)
 +G(`translate(${f2(-r-6)},${f2(-r*.12)})`,dr20('M-15,-9 Q-4,-20 11,-11 L10,10 Q1,24 -11,14 Q-20,2 -15,-9Z')+P('M10,-10 C20,-20 28,-14 25,-7 C22,-1 16,-1 13,-3Z',dre20(),`stroke="${DR20.j}" stroke-width="1.4"`)+P('M-8,-3 Q-3,-8 3,-4 Q-2,0 -8,-3Z',DR20.z,`stroke="${DR20.n}" stroke-width="1"`)+C(-2.6,-3.800,1.400,DR20.n)+rz20('M-13,8 Q-8,8 -6,11',1.2)))};
/* wilk Hati goni po niebie księżyc: łeb w (0,0), rozwarta paszcza w prawo, ciało rozwiewa się w chmurę */
const wil20=()=>dr20('M52,-22 C38,-30 24,-34 10,-32 L-4,-48 L-10,-32 C-34,-34 -52,-46 -80,-44 C-104,-42 -120,-30 -142,-36 C-134,-24 -118,-22 -108,-24 C-124,-14 -140,-14 -158,-20 C-146,-2 -122,-2 -106,-8 C-112,4 -124,8 -134,8 C-116,18 -96,10 -84,0 C-66,10 -44,12 -30,8 C-34,18 -42,24 -50,26 C-32,32 -14,22 -6,10 C4,14 14,18 22,26 C32,30 42,30 50,24 L38,18 L34,22 L30,15 L24,16 L20,8 C14,4 12,-2 14,-6 L26,-10 L30,-4 L34,-11 L42,-13 L46,-7 L50,-14 C56,-16 56,-20 52,-22Z')
 +P('M8,-20 Q16,-28 25,-21 Q16,-15 8,-20Z',DR20.r,`stroke="${DR20.n}" stroke-width="1.6"`)+C(17,-21,2,DR20.n)+rz20('M-2,-34 L-4,-42 M-14,-24 C-34,-26 -52,-36 -78,-35 M-20,-14 C-44,-14 -66,-24 -92,-22 M-30,-4 C-52,-2 -70,-12 -94,-8 M-8,-2 C-16,4 -22,6 -28,2',1.5,DR20.j,'opacity=".8"');
/* kamień runiczny: wąż z czerwonym napisem */
const kam20=(x,y,k)=>G(`translate(${x},${y}) scale(${k})`,P('M-26,0 C-30,-34 -28,-62 -14,-76 C-2,-86 16,-80 22,-64 C30,-42 28,-20 26,0Z',gd('#8c93b4','#4a5078','#1c2042'),`stroke="${DR20.n}" stroke-width="3.6" stroke-linejoin="round"`)+L('M-15,-6 C-22,-34 -18,-58 -6,-66 C10,-74 18,-54 17,-34 C16,-20 14,-10 13,-6',DR20.n,12)+L('M-15,-6 C-22,-34 -18,-58 -6,-66 C10,-74 18,-54 17,-34 C16,-20 14,-10 13,-6','#767ea6',9)+L('M-17,-14 l4,-2 M-19,-26 l5,1 M-18,-37 l5,0 M-15,-48 l5,2 M-9,-58 l3,4 M2,-62 l0,5 M11,-54 l-4,4 M14,-42 l-5,1 M15,-30 l-5,-1 M13,-18 l-4,-2',DR20.r,2.200)+P('M-2.6,-12 V-34 H-11 V-44 L-4,-48 H4 L11,-44 V-34 H2.6 V-12Z','#c8d0f0',`stroke="${DR20.n}" stroke-width="1.4" stroke-linejoin="round"`));
/* długi dom pod darnią */
const dom20=(x,y,k)=>G(`translate(${x},${y}) scale(${k})`,bla20(0,-10,62,'#ff9a2a',.55)+dr20('M-50,0 V-22 H50 V0Z')+dr20('M-66,-14 Q-50,-54 0,-58 Q50,-54 66,-14 Q0,-30 -66,-14Z')+P('M-9,0 V-15 Q0,-24 9,-15 V0Z',gv('#ffe890','#ff9a1c'),`stroke="${DR20.n}" stroke-width="2.4"`)+rz20('M-54,-20 Q-40,-46 0,-50 Q40,-46 54,-20 M-34,-24 Q-26,-40 0,-42 Q26,-40 34,-24',1.3,'#62c89a','opacity=".8"')+[-1,1].map(d=>smo20(d*63,-15,.42,-d*-1)).join('')+L('M22,-54 C18,-70 32,-78 26,-94 C22,-106 34,-114 32,-126','#8a96c8',4,'opacity=".45"'));
/* łódź w kurhanie */
const lod20=()=>P('M-62,-20 C-66,-34 -58,-42 -50,-36 C-46,-32 -52,-26 -56,-30 C-54,-16 -40,-4 0,-3 C40,-4 54,-16 56,-30 C52,-26 46,-32 50,-36 C58,-42 66,-34 62,-20 C56,2 34,10 0,10 C-34,10 -56,2 -62,-20Z',gv('#c07a34','#5a2c10'),`stroke="${DR20.n}" stroke-width="3" stroke-linejoin="round"`)+rz20('M-54,-12 C-40,2 -20,3 0,3 C20,3 40,2 54,-12',1.3,'#ffd9a0')+[-34,-17,0,17,34].map((x,i)=>C(x,-7+Math.abs(x)*-.1,8,sz(['#c81a2c','#e8a01c','#1c5ae0','#e8a01c','#c81a2c'][i]),`stroke="${DR20.n}" stroke-width="2.6"`)+C(x,-7+Math.abs(x)*-.1,2.200,DR20.k)).join('');
const lak20=(f,m)=>{const T=f.tr;return R(0,0,400,400,'#060a1c')+siatk(X20,Y20,[0,76,112,148,190,246,320,420],i=>i>4?18:24,(i,j)=>i<2?0:sz(nier(['','','#3a78c4','#1d5aa8','#123f8a','#0c2a66','#081a44'][i],i,j)),{w:3.4,b:[0,0,400,264]})
 +(m?'':gwi20([[36,44,5],[92,24,4],[150,84,4],[58,112,4],[26,170,3.5],[262,112,3.5],[382,150,4]]))
 +bla20(330,72,104,'#dfeaff',.75)+C(330,72,31,gx(320,62,46,'#ffffff','#dfe8f6','#8f9ec6'),`stroke="${DR20.n}" stroke-width="4"`)+(m?'':C(322,64,5,'#a8b4d6','opacity=".7"')+C(338,82,7,'#a8b4d6','opacity=".7"')+C(341,62,3.4,'#a8b4d6','opacity=".7"'))
 +G('translate(247,80) scale(.8)',m?wil20():K('bobb',wil20()))
 /* kurhan: komora z łodzią, pierścień kamieni, darń */
 +P(`M${X20-76},${Y20} A76,76 0 0 1 ${X20+76},${Y20}Z`,gx(200,262,78,'#8a4216','#4a1c0c','#160806'),`stroke="${DR20.n}" stroke-width="3"`)+bla20(200,238,74,'#ff9a3a',.5)+G('translate(200,246) scale(.96)',lod20())
 +siatk(X20,Y20,[76,110],15,(i,j)=>sz(nier(['#5a4a5c','#6e5a58','#473a50'][j%3],i,j,.05)),{w:4,b:[0,0,400,264]})
 +(T?luk20('g')+K('kos',rep(27,i=>{const a=-87+i*174/26,h=15+(i*7%5)*3.200;return G(`translate(${X20},${Y20}) rotate(${f2(a)})`,P(`M-4,-146 Q${i%2?-7:7},${f2(-150-h*.6)} ${i%2?6:-6},${f2(-147-h)} Q0,${f2(-150-h*.4)} 4,-146Z`,sz(i%3?'#12a04a':'#7ad82a'),`stroke="${DR20.n}" stroke-width="2" stroke-linejoin="round"`))})):siatk(X20,Y20,[110,121],28,(i,j)=>sz(nier('#4a7a2c',i,j)),{w:3,b:[0,0,400,264]}))
 +szyb([['M-10,262 H410 V318 Q300,300 200,314 T-10,310Z','#0c6a48'],['M-10,310 Q100,330 200,314 T410,318 V362 Q290,346 190,360 T-10,356Z','#0a5244'],['M-10,356 Q90,374 190,360 T410,362 V410 H-10Z','#083c3a']],4.6)
 +(m?'':rz20(rep(26,i=>{const x=14+i*37%380,y=284+i*47%104;return`M${x},${y} l-3,-9 M${x},${y} l1,-11 M${x},${y} l5,-8 `}),1.5,'#5fd0a0','opacity=".55"')+[[150,296],[118,340],[190,384],[262,336],[306,378],[230,292],[34,378]].map(([x,y])=>G(`translate(${x},${y})`,rot(5,()=>P('M0,-2 Q-4,-7 0,-10 Q4,-7 0,-2Z','#dff4ff'))+C(0,0,2.400,DR20.z))).join(''))
 +kam20(100,346,.92)+swi20(22,310,92)+swi20(54,326,60)+dom20(340,316,.8)+(T?'':G(`translate(${X20},${Y20-120})`,K('owc',owc())))+(m?'':cie20(240,150,340)+rmk20())};
/* ---- przepaść między ziemią a niebem: portal, w którym słupami są dwa światy, a łukiem most ---- */
/* belka, na której staje most; ta sama biegnie na obrazku z drogą jeźdźców */
const bel20=(x0,x1,y=262)=>R(x0,y,x1-x0,11,gv('#ffd68a','#b8742c','#5a2c10'),`stroke="${DR20.n}" stroke-width="3"`)+rep(Math.floor((x1-x0)/16),i=>P(`M${x0+6+i*16},${y+9} l5,-6 l5,6Z`,DR20.n,'opacity=".7"'));
const wor20=f=>waz20([[118,430],[168,396],[232,386],[262,350],[236,322],[180,326],[142,300],[156,262],[196,250],[222,232]],t=>19-t*8,'#0e3f46',{n:7,g:[[0,2.7]],k:1.06,l:'#6fe6cf',z:15,o:'#ffd23a'});
const sze20=f=>R(0,0,400,400,'#04060f')+siatk(X20,Y20,[0,74,112,148,186,236,300,400],i=>i?24:12,(i,j)=>sz(nier(['#2a6ab0','#1b4f9c','#143c86','#102d6c','#0c2050','#091638','#060e26'][i],i,j)),{z:1,w:3.2,b:[0,0,400,264]})
 +gwi20([[34,150,4],[62,96,5],[356,120,5],[374,190,4],[24,216,3.5],[330,70,3.5],[200,58,4]])+K('aur',zor20(74,84,.6,['#12e88a','#12d8a0','#1ac8d0','#5a6af8']))
 /* przepaść */
 +pasy([262,300,338,374,410],{n:5,a:6,l:120,x0:120,x1:280,w:3.2},(i,j)=>sz(nier(['#0f5a78','#0b4060','#082a48','#051a30'][i],i,j)))+bla20(200,268,92,'#3ac8d8',.5)
 +wor20(f)+rz20('M136,344 q12,-10 24,0 M236,352 q12,-10 24,0 M142,382 q12,-10 24,0 M214,390 q12,-10 24,0 M182,306 q10,-8 20,0',2,'#8af0e8','opacity=".8"')
 /* lewy słup: ziemia ludzi, prawy: Asgard */
 +R(4,268,134,132,DR20.n)+`<svg x="6" y="270" width="128" height="128" viewBox="0 0 400 400">${lak20(f,1)}</svg>`
 +R(262,268,134,132,DR20.n)+R(266,270,126,128,gx(352,372,130,'#8a5a2a','#2c2a6a','#0c1238'))+gwi20([[278,284,3],[300,296,2.600],[384,290,3]])+hala(355,394,.68)+P('M264,392 Q300,384 330,392 T394,390 V402 H264Z',dre20(),`stroke="${DR20.j}" stroke-width="1.4"`)+G('translate(299,394) scale(.74)',heimM())
 +[[4,138],[262,396]].map(([a])=>R(a,268,134,132,'none',`stroke="${DR20.n}" stroke-width="7"`)+R(a+1,268,132,132,'none',`stroke="${DR20.j}" stroke-width="1.5"`)).join('');
const wid20=f=>sze20(f)+cie20(200,240,360)+rmk20()+bel20(-6,138)+bel20(262,406)+(f.nf&&!f.zr||f.mo?'':ram20(f));
/* ---- twarz Heimdalla jak maska z kamienia runicznego: jasna, bo to biały bóg, z zaplecioną brodą, rogami barana i złotymi zębami ---- */
/* ślimacznica: sp20(x,y,r,obroty,kierunek) */
const sli20=(x,y,r,n=1.6,d=1,a0=0)=>'M'+Array.from({length:Math.ceil(n*14)+1},(_,i)=>{const t=i/Math.ceil(n*14),a=a0+d*t*n*Math.PI*2,q=r*(1-t*.86);return f2(x+q*Math.cos(a))+','+f2(y+q*Math.sin(a))}).join('L');
const rogw20=d=>G(`translate(200,0) scale(${d},1)`,waz20([[66,116],[84,84],[116,58],[152,58],[178,86],[176,124],[148,146],[118,132],[116,104],[136,96]],t=>17.5-t*13,zlo20(),{n:8,l:DR20.z2,s:0,z:26,h:3.4,lw:1.6}));
/* pasmo brody: g numery skrzyżowań, w których idzie wierzchem */
const pas20=(p,w,c,g,l='#7a4a14')=>waz20(p,t=>w*(1-t*.35),c,{n:6,l,s:0,g,h:3,lw:1.3})+L(gla19(p),l,1.3,'opacity=".8"');
const brod20=()=>{const A='#ffeebc',B='#f0bd55',q=(p,s)=>p.map(([x,y])=>[200+s*x,y]),b1=[[-62,268],[-44,304],[-6,330],[26,356],[10,392],[-8,420]],b2=[[-34,284],[-6,304],[30,324],[34,352],[-4,374],[-30,402],[-34,424]];
 return pas20(q([[-78,232],[-74,276],[-52,318],[-50,356],[-62,392],[-60,420]],1),9.500,B)+pas20(q([[-78,232],[-74,276],[-52,318],[-50,356],[-62,392],[-60,420]],-1),9.500,B)
 +pas20(q(b2,1),9,A)+pas20(q(b2,-1),9,B,[[2.4,3.4]])+pas20(q(b1,1),9.500,B,[[1.500,2.500]])+pas20(q(b1,-1),9.500,A,[[2.500,3.500]])};
const uch20=d=>G(`translate(200,0) scale(${d},1)`,P('M96,186 C110,158 138,170 136,204 C134,228 116,254 96,248Z',kos20(),`stroke="${DR20.n}" stroke-width="5" stroke-linejoin="round"`)+rz20('M103,190 C114,172 129,182 127,204 C125,222 114,236 104,238 M106,206 C112,196 120,202 117,212 C114,222 107,222 107,216',2.6,'#8a5a3a'));
/* oczy, brwi i nos to jeden rzeźbiony wzór */
const oczp20=d=>G(`translate(200,0) scale(${d},1)`,K('mrg',P('M12,190 C22,164 74,160 84,190 C70,212 30,214 12,190Z','#ffffff',`stroke="${DR20.n}" stroke-width="5" stroke-linejoin="round"`)+C(48,187,17,gx(43,181,22,'#dcfbff','#28b4f6','#1238c0'),`stroke="${DR20.n}" stroke-width="3.4"`)+C(48,187,6.5,DR20.n)+C(42.500,181,3.4,'#fff'))
 +dr20('M8,176 C18,142 76,128 98,168 C100,176 94,182 88,176 C72,152 34,156 20,186Z')+rz20('M14,176 C28,150 68,142 90,168',1.4)+rz20('M18,204 C36,222 66,220 84,200 M26,214 C42,228 62,226 76,216',2,'#a07a50','opacity=".8"')+L(sli20(74,236,14,1.700,-1,.4),'#a07a50',2.4,'opacity=".75"'));
/* głowa bez uszu i tła; wspólna dla portretu i środka rozety */
const mask20=(o={})=>[1,-1].map(d=>rogw20(d)).join('')
 +P('M98,132 C104,58 296,58 302,132 L300,152 Q200,96 100,152Z',gd('#fff3c8','#e8bf66','#9a6420'),`stroke="${DR20.n}" stroke-width="5" stroke-linejoin="round"`)+rz20('M200,72 V100 M172,76 L176,104 M228,76 L224,104 M146,86 L154,112 M254,86 L246,112 M124,102 L132,124 M276,102 L268,124',2,'#7a4a14')
 +P('M102,150 C96,206 104,246 130,272 L158,318 H242 L270,272 C296,246 304,206 298,150 Q200,92 102,150Z',gx(186,190,160,'#ffffff','#fbf2e0',['#d9c19a',.8],'#9a7a52'),`stroke="${DR20.n}" stroke-width="5.500" stroke-linejoin="round"`)
 +oczp20(1)+oczp20(-1)
 +P('M188,172 C190,204 186,224 175,238 C168,250 180,258 190,252 C196,258 204,258 210,252 C220,258 232,250 225,238 C214,224 210,204 212,172 Q200,164 188,172Z',gd('#ffffff','#ecd9b8','#a8835a'),`stroke="${DR20.n}" stroke-width="3.6" stroke-linejoin="round"`)+L(sli20(182,245,6,1.2,1,2)+sli20(218,245,6,1.2,-1,1.1),'#6a4224',2)+rz20('M200,180 V226',2,'#c8a880')
 /* usta ze złotymi zębami */
 +P('M166,274 Q200,262 234,274 C234,296 218,302 200,302 C182,302 166,296 166,274Z','#3a0610',`stroke="${DR20.n}" stroke-width="3.4" stroke-linejoin="round"`)+rep(6,i=>R(174.500+i*8.700,272.500,7.700,12+(i>0&&i<5?1.500:0),zlo20(),`rx="2" stroke="${DR20.n}" stroke-width="1.4"`))
 +(o.b===0?'':brod20())
 +[1,-1].map(d=>G(`translate(200,0) scale(${d},1)`,waz20([[2,262],[22,257],[46,264],[70,276],[92,268],[96,246],[80,238],[72,250]],t=>9*(1-t*.62),'#ffeebc',{n:7,l:'#7a4a14',s:0,h:3,lw:1.4})+rz20('M10,262 C30,260 50,270 68,277',1.400,'#7a4a14'))).join('')
 /* złota opaska z imieniem */
 +P('M99,156 Q200,98 301,156 L304,126 Q200,66 96,126Z',zlo20(),`stroke="${DR20.n}" stroke-width="5" stroke-linejoin="round"`)+rz20('M103,148 Q200,91 297,148 M101,131 Q200,75 299,131',1.2,'#6a2c08')+[...'haimtalr'].map((z,i)=>{const t=.14+i*.1028,u=1-t,x=u*u*100+2*u*t*200+t*t*300,y=u*u*141+2*u*t*83+t*t*141;return`<path d="${RU20[z]}" transform="translate(${f2(x)},${f2(y)}) rotate(${f2(Math.atan2(2*u*(83-141)+2*t*(141-83),200)*180/Math.PI)}) scale(.72)" fill="none" stroke="#7a0c10" stroke-width="3.6" stroke-linejoin="round"/>`}).join('');
const wlo20=d=>G(`translate(200,0) scale(${d},1)`,P('M98,140 C128,190 122,300 160,410 H64 C84,330 86,250 92,190Z',gv('#ffeebc','#d9a648','#6a3a10'),`stroke="${DR20.n}" stroke-width="5" stroke-linejoin="round"`)+rz20('M106,176 C122,240 122,320 142,404 M102,220 C112,280 110,340 122,404 M98,262 C102,310 98,350 102,404',2,'#7a4a14')+P('M108,150 C152,190 158,290 222,380 V410 H160 C134,310 132,210 108,150Z',gv('#f0c468','#a86a20','#3c1c08'),`stroke="${DR20.n}" stroke-width="5" stroke-linejoin="round"`)+rz20('M124,190 C142,260 160,330 196,402 M120,182 C130,250 146,330 172,404',1.800,'#5a3010'));
const por20=f=>R(0,0,400,400,DR20.n)+siatk(200,170,[0,120,170,220,280,360],i=>i?24:12,(i,j)=>sz(nier(['#1a5aa8','#1d64c0','#15489c','#0d2c6e','#081a44'][i],i,j)),{z:1,w:4})+bla20(200,150,210,'#5ac0ff',.5)
 +G('translate(200,170)',splot(176,11,18,8,'#8a5626','#b87f35'))
 +wlo20(1)+wlo20(-1)+uch20(1)+uch20(-1)+mask20()
 +(f.nm?'':G('translate(200,284) scale(.42) translate(-62,-300)',(f.dz&&!f.cb?luk20('b',{w:0}):'')+rog20()))+(f.nu?'':G('translate(304,214) scale(.42) translate(-62,-300)',rog20()))
 +cie20(200,190,330)+rmk20();
/* ---- oko z bliska: powiekami są dwa węże, które gryzą się w ogony ---- */
const oko20=f=>R(0,0,400,400,gx(200,200,290,'#e9d8ba',['#b08c5e',.62],['#4a2a14',.88],'#160a05'))
 +rz20([20,40,62,86].map(q=>`M-10,${186-q*.9} C70,${72-q*1.1} 130,${46-q} 200,${46-q} C270,${46-q} 330,${72-q*1.1} 410,${186-q*.9} M-10,${214+q*.9} C70,${328+q*1.1} 130,${354+q} 200,${354+q} C270,${354+q} 330,${328+q*1.1} 410,${214+q*.9} `).join(''),2.4,'#4a2a14','opacity=".75"')
 +P('M20,200 C74,98 130,60 200,60 C270,60 326,98 380,200 C326,302 270,340 200,340 C130,340 74,302 20,200Z',gx(200,200,200,'#ffffff',['#eef4ff',.6],['#9ab4dc',.84],'#22345e'),`stroke="${DR20.n}" stroke-width="6"`)
 +rz20('M34,196 q12,-6 22,0 q6,4 12,1 M38,208 q10,5 20,1 M366,196 q-12,-6 -22,0 q-6,4 -12,1 M362,208 q-10,5 -20,1',1.8,'#c03a4a','opacity=".7"')
 +C(200,200,134,DR20.n)+siatk(200,200,[74,98],24,(i,j)=>sz(nier(['#9af0ff','#38c4ff'][j%2],i,j)),{z:1,w:3.6})+C(200,200,113,'none',`stroke="${gx(200,200,130,'#1c6af0',['#1450c8',.8],'#0a1c5c')}" stroke-width="29"`)+C(200,200,129,'none','stroke="#6ad8ff" stroke-width="1.6" opacity=".8"')
 +G('translate(200,200)',K('wsl',ruo20('haimtalr:haimtalr:',0,0,113,0,20,.86,'#bff4ff',2.6)+[160,340].map(a=>{const[x,y]=pm(113,a);return C(f2(x),f2(y),3,'#bff4ff')}).join('')))
 +`<clipPath id="k20o"><circle cx="200" cy="200" r="73"/></clipPath><g clip-path="url(#k20o)"><g transform="translate(127,127) scale(.365)">${dal20(f,1)}</g></g>`+C(200,200,75,'none',`stroke="${DR20.n}" stroke-width="8"`)+C(200,200,79,'none',`stroke="${DR20.z}" stroke-width="1.6"`)+EL(164,146,15,8,'#fff','opacity=".85" transform="rotate(-38 164 146)"')
 +waz20([[374,150],[380,190],[362,244],[316,304],[256,342],[192,354],[126,342],[72,306],[40,262],[30,232]],t=>5+Math.sin(Math.min(1,t*1.7)*Math.PI/2)*10,'#6a3c18',{n:7,z:19})+waz20([[26,250],[20,210],[38,156],[84,96],[144,58],[208,46],[274,58],[328,94],[360,138],[370,168]],t=>5+Math.sin(Math.min(1,t*1.7)*Math.PI/2)*10,'#6a3c18',{n:7,z:19})
 +G('translate(370,166) rotate(84) scale(1.02,-1.02)',leb20('#8a5426'))+G('translate(30,234) rotate(264) scale(1.02,-1.02)',leb20('#8a5426'))
 +cie20(200,200,310)+rmc20();
/* ---- dal: jesion Yggdrasil i zwierzęta z „Grímnismál”: orzeł z jastrzębiem, jelenie, wiewiórka i Nidhogg przy korzeniu ---- */
let JES20=0;
/* jeleń z zadartą głową, kopyta w (0,0), patrzy w prawo */
const jel20=()=>dr20('M-24,0 L-22,-22 C-28,-30 -28,-42 -20,-46 C-8,-50 4,-48 12,-50 C14,-60 18,-70 26,-78 L22,-84 L30,-82 L42,-88 L40,-80 L34,-74 C32,-64 30,-52 24,-42 C22,-34 20,-28 21,-22 L24,0 H18 L14,-22 L10,-28 C0,-26 -8,-26 -14,-28 L-15,-20 L-18,0Z')+rz20('M-22,-34 C-14,-42 -4,-34 -12,-30 M12,-40 C20,-44 22,-34 15,-32',1.3)+[['M24,-82 C12,-92 6,-104 10,-118 M14,-96 C4,-98 -2,-104 -4,-112 M10,-106 C16,-110 18,-116 18,-122 M27,-83 C24,-96 28,-108 38,-114 M26,-96 C34,-96 40,-100 44,-106']].map(([d])=>L(d,DR20.n,5)+L(d,DR20.j,2.2)).join('')+C(31,-80,1.400,DR20.z);
const orl20=()=>dr20('M0,12 L-8,26 L-2,22 L0,30 L2,22 L8,26Z')+[1,-1].map(d=>G(`scale(${d},1)`,dr20('M3,-8 C16,-26 36,-30 58,-22 C54,-18 54,-14 56,-10 C48,-11 46,-7 47,-3 C40,-4 38,0 38,4 C32,2 29,5 29,9 C20,8 10,12 3,10Z')+rz20('M8,-6 C20,-18 34,-20 48,-17 M8,0 C18,-9 30,-11 42,-8 M8,5 C16,-1 24,-2 33,1',1.2))).join('')+dr20('M-6,12 C-9,0 -8,-12 -5,-18 C-4,-26 5,-28 9,-22 L18,-18 L9,-15 C8,-8 9,2 6,12Z')+C(3,-21,1.700,DR20.z)+P('M-3,-26 L2,-34 L8,-30 L6,-25Z',DR20.k,`stroke="${DR20.n}" stroke-width="1"`)+rz20('M-3,-8 q3,3 6,0 M-4,-2 q4,3 8,0 M-4,4 q4,3 8,0',1.1);
const wie20=(x,y,k)=>G(`translate(${x},${y}) scale(${k})`,P('M0,0 C-10,-4 -18,-14 -16,-26 C-15,-36 -4,-38 -3,-30 C-3,-24 -10,-24 -9,-18 C-8,-12 -2,-12 2,-16 C2,-22 6,-26 10,-28 L10,-34 L14,-29 C20,-28 23,-22 19,-20 C16,-18 14,-18 14,-14 C16,-8 14,0 8,2Z',gv('#ff7a2a','#a82a0c'),`stroke="${DR20.n}" stroke-width="2" stroke-linejoin="round"`)+C(14.500,-25,1.300,DR20.n));
/* korona: cztery barwy liści, każda w jednej ścieżce */
const kor20=()=>{if(JES20)return JES20;const r=rng(41),A=[[],[],[],[]],Z=[];for(let i=0;i<112;i++){const t=Math.sqrt((i+.5)/112),a=i*2.39996,x=204+t*112*Math.cos(a)+(r()-.5)*8,y=128+t*78*Math.sin(a)+(r()-.5)*7,q=Math.atan2(y-190,x-204)+(r()-.5)*.9,l=13+r()*5,w=5.5+r()*1.500,c=Math.cos(q),s=Math.sin(q),p=(u,v)=>f2(x+u*c-v*s)+','+f2(y+u*s+v*c);A[(i*5+(r()*2|0))%4].push(`M${p(-l,0)} Q${p(0,-w*1.700)} ${p(l,0)} Q${p(0,w*1.700)} ${p(-l,0)}Z`);Z.push(`M${p(-l*.7,0)} L${p(l*.7,0)} `)}
 return JES20=EL(204,130,126,90,gx(204,130,126,'#0c4a34','#06281e','#041410'),`stroke="${DR20.n}" stroke-width="3"`)+[['#1fbf62','#0a6a3c'],['#0f9a6a','#075046'],['#5ac83a','#1c7a2c'],['#0c7a5c','#053c34']].map(([a,b],i)=>P(A[i].join(' '),gx(204,110,130,a,b),`stroke="${DR20.n}" stroke-width="2.2" stroke-linejoin="round"`)).join('')+L(Z.join(''),'#b8ffb0',.9,'opacity=".6"')};
const pie20=()=>{const c=['#8a5424','#6a3a16','#a8682c'],a=[[178,350],[186,318],[214,284],[216,250],[190,216],[166,186],[138,160]],b=[[232,350],[222,318],[194,284],[192,250],[218,216],[242,186],[270,160]],d=[[205,352],[205,310],[204,260],[204,210],[204,150]],w=t=>11-t*6;
 return waz20([[190,330],[168,344],[142,346],[120,342]],t=>8-t*5,c[1],{n:6,s:0,z:8})+waz20([[220,330],[246,342],[282,338],[312,346],[340,342]],t=>8-t*5.500,c[1],{n:6,s:0,z:8})+waz20(d,w,c[2],{n:6,s:0,z:12})+waz20(a,w,c[0],{n:6,s:0,z:12})+waz20(b,w,c[1],{n:6,s:0,z:12})+waz20(a,w,c[0],{n:6,s:0,z:12,t:1,g:[[2.8,4.3]]})+waz20([[204,340],[208,362],[196,384],[170,396],[150,410]],t=>9-t*5,c[0],{n:6,s:0,z:9})};
const dal20=(f,m)=>R(0,0,400,400,'#04060f')+siatk(200,120,[0,40,86,140,200,270,360],i=>i?24:12,(i,j)=>sz(nier(['#2a8aa0','#1c6a98','#154a8c','#103672','#0a2454','#081638'][i],i,j)),{z:1,w:3.4,b:[0,0,400,300]})+zor20(64,74,2.1,['#12e88a','#12d8a0','#3a9af0','#8a5af8'],16)+gwi20([[40,120,4],[70,170,3.5],[344,130,4],[376,180,3.5],[318,196,3]])
 /* góry i łuna na południu */
 +dr20('M-10,300 L30,206 L56,236 L92,182 L126,250 L150,226 L190,300Z')+P('M30,206 L44,222 L36,240 L28,228 L20,234Z M92,182 L108,214 L96,224 L90,212 L78,220Z',gv('#ffffff','#8fb4e8'),`stroke="${DR20.n}" stroke-width="1.6" stroke-linejoin="round"`)
 +bla20(352,262,86,'#ff4a12',.95,m===1?'':'class="puls"')+P('M256,300 C286,262 318,240 352,240 C384,240 400,250 412,262 V300Z',gx(352,268,96,'#ffd23a',['#ff6a1c',.35],['#a8161e',.7],'#3a0816'),`stroke="${DR20.n}" stroke-width="3.4"`)+dr20('M262,304 L290,262 L306,280 L322,266 L330,304Z M374,304 L386,262 L398,276 L412,256 V304Z')+(f.cr?'':G('translate(354,278) scale(.17) translate(-200,-262)',luk20('r',{w:0})))
 +szyb([['M-10,296 Q80,286 200,300 T410,294 V410 H-10Z','#0a4a44'],['M-10,332 Q120,306 250,338 T410,332 V410 H-10Z','#0b5a3e'],['M-10,384 Q120,364 260,384 T410,380 V410 H-10Z','#073a34']],4.4)
 +G('translate(138,322) scale(.94)',jel20())+G('translate(276,322) scale(-.94,.94)',jel20())
 +pie20()+kor20()+G('translate(204,74) scale(1.02)',orl20())+wie20(222,266,.86)
 /* Nidhogg */
 +waz20([[330,410],[352,392],[344,368],[312,362],[286,376],[262,392],[238,392],[222,380],[214,368]],t=>2.5+Math.sin(Math.min(1,t*1.500)*Math.PI/2)*7,'#5a1a2c',{n:7,k:.62,l:'#ff8a5a',z:9,o:'#ffd23a',g:[]})
 /* studnia */
 +bla20(118,364,72,'#3ad8ff',.7)+EL(118,366,57,23,DR20.n)+stuE(118,364,53,20)+EL(118,363,35,12,gr('#e8ffff','#22c8f0','#1236b0'),`stroke="${DR20.n}" stroke-width="4"`)+(f.hw?'':G('translate(100,360) scale(.13) translate(-130,-330)',rog20()))
 +cie20(200,170,330)+rmk20();
const stuE=(x,y,a,b)=>rep(14,i=>{const p=(k,u)=>{const[s,t]=pm(1,u*360/14);return f2(x+s*a*k)+','+f2(y+t*b*k)};return P(`M${p(.66,i)} L${p(1,i)} L${p(1,i+1)} L${p(.66,i+1)}Z`,sz(['#8a90b8','#5c6290'][i%2]),`stroke="${DR20.n}" stroke-width="2.4"`)});
/* ---- studnia Mimira: na kamieniach napis „mimis brunr”, czyli studnia Mimira, w wodzie jego głowa i oko Odyna ---- */
const mim20=()=>{const c='#c8fff0',d='#6ad8c8',l='#0a5a5a',b=(p,w,g)=>waz20(p,t=>w*(1-t*.6),g?c:d,{n:6,l,s:0,h:2.6,lw:1.2});return bla20(0,6,120,'#5affd8',.75)
 +[1,-1].map(s=>G(`scale(${s},1)`,b([[26,-26],[44,-4],[40,28],[56,54],[50,84],[70,104],[96,100]],9)+b([[20,-34],[34,-12],[30,20],[40,50],[32,80],[44,108]],8,1))).join('')
 +P('M-30,-8 C-34,-52 34,-52 30,-8 C32,16 22,34 12,44 H-12 C-22,34 -32,16 -30,-8Z',gx(-6,-10,60,'#f4fffa','#a8f0dc','#2a8a86'),`stroke="${DR20.n}" stroke-width="3.6"`)
 +rz20('M-23,-7 Q-13,3 -4,-7 M4,-7 Q13,3 23,-7 M-20,-2 l-2,4 M-13,0 v5 M-7,-3 l2,4 M20,-2 l2,4 M13,0 v5 M7,-3 l-2,4',2.200,l)+rz20('M-26,-17 Q-14,-27 -3,-15 M26,-17 Q14,-27 3,-15 M-3,-15 L-7,12 Q0,18 7,12 L3,-15 M-20,8 q5,5 10,2 M20,8 q-5,5 -10,2',2.200,l)
 +[1,-1].map(s=>G(`scale(${s},1)`,b([[2,20],[14,18],[28,26],[40,22],[42,10],[33,8]],6,1)+b([[4,34],[18,52],[6,74],[24,94],[14,120]],8.500,s>0)+b([[14,30],[28,56],[20,84],[34,112]],6.500,1))).join('')+P('M-10,27 Q0,22 10,27 Q0,34 -10,27Z','#0a4a4a')};
const stu20=f=>R(0,0,400,400,'#050a14')+siatk(200,200,[192,250,320],20,(i,j)=>sz(nier(['#0c5a44','#083c34'][i],i,j)),{z:1,w:4.400})
 +C(200,200,194,DR20.n)+siatk(200,200,[144,190],12,(i,j)=>sz(nier(['#767ca8','#5a608c','#686e9a'][j%3],i,j)),{w:6,a:-15})+ruo20('mimis brunr ',200,200,167,0,30,1.2,'#1a0a08',5.2)+ruo20('mimis brunr ',200,200,167,0,30,1.2,DR20.r,2.8)+[150,330].map(a=>{const[x,y]=pm(167,a);return[-7,7].map(d=>C(f2(200+x),f2(200+y+d),3.600,DR20.r,`stroke="${DR20.n}" stroke-width="1.4"`)).join('')}).join('')
 +C(200,200,145,DR20.n)+siatk(200,200,[0,54,100,141],i=>i?20:10,(i,j)=>sz(nier(['#1c8aa8','#125a92','#0b3470'][i],i,j)),{z:1,w:3.6})
 +G('translate(228,146) scale(1.12)',K('bobb',mim20()))+rz20('M92,170 q16,-10 32,0 M80,214 q14,-9 28,0 M284,232 q14,-9 28,0 M302,196 q12,-8 24,0 M120,118 q14,-9 28,0',2,'#9af0ff','opacity=".6"')
 +G('translate(304,286)',bla20(0,0,46,'#7ad8ff',.95).replace('/>',' class="drift"/>')+P('M-24,0 Q0,-24 24,0 Q0,24 -24,0Z','#ffffff',`stroke="${DR20.n}" stroke-width="4" stroke-linejoin="round"`)+C(0,0,10.500,gx(-3,-4,15,'#c8f6ff','#1c8af0','#0c2a9a'),`stroke="${DR20.n}" stroke-width="2.400"`)+C(0,0,4,DR20.n)+C(-3.6,-4,2.200,'#fff'))
 /* korzeń jesionu */
 +waz20([[-20,-10],[30,34],[92,40],[136,74],[128,116]],t=>27-t*22,'#7a4a20',{n:9,s:0,z:34,ze:.62,lw:1.6})+waz20([[-20,40],[30,74],[62,72],[96,104]],t=>16-t*13,'#5c3414',{n:8,s:0,z:18,ze:.6})+waz20([[120,-20],[150,24],[196,34],[222,62]],t=>18-t*15,'#8a5424',{n:8,s:0,z:20,ze:.6})
 +(f.hw?'':bla20(150,330,120,'#ffb23a',.4)+rog20())+cie20(200,190,320)+rmc20();
/* ---- Muspelheim: czarne góry, ściana ognia i Surt ---- */
/* płomień rzeźbiony jak liść na portalu: trzy języki, środkowy najwyższy */
const plom=(x,y,h,c='#ff5a14',c2='#ffd23a')=>G(`translate(${f2(x)},${f2(y)}) scale(${f2(h/100)})`,P('M0,0 C-30,-2 -44,-20 -36,-42 C-32,-54 -40,-60 -46,-58 C-40,-68 -24,-64 -22,-50 C-20,-66 -20,-82 0,-100 C-2,-86 8,-80 12,-68 C16,-60 16,-54 16,-48 C20,-56 30,-60 40,-52 C32,-50 34,-44 36,-34 C40,-14 26,0 0,0Z',c,`stroke="${DR20.n}" stroke-width="${f2(Math.min(9,300/h))}" stroke-linejoin="round"`)+P('M0,-6 C-18,-8 -24,-20 -18,-34 C-14,-28 -10,-28 -8,-34 C-6,-48 -6,-60 0,-74 C4,-60 10,-54 8,-40 C12,-36 16,-38 20,-40 C24,-20 18,-8 0,-6Z',c2)+P('M0,-8 C-8,-10 -10,-20 -4,-30 C-2,-22 4,-26 4,-34 C10,-24 10,-10 0,-8Z','#fffbe0'));
/* ten sam płomień, ale migocze */
const plm=(x,y,h,c)=>G(`translate(${f2(x)},${f2(y)})`,K('flick',plom(0,0,h,c)));
/* miecz jaśniejszy od słońca: rękojeść w (0,0), ostrze w górę */
const mie20=()=>bla20(0,-120,96,'#ffc22a',.9)+P('M-8,-22 H8 L6,18 H-6Z',dre20(),`stroke="${DR20.j}" stroke-width="1.6"`)+C(0,24,9,zlo20(),`stroke="${DR20.n}" stroke-width="3"`)+rz20('M-6,-12 L6,-6 M-6,-3 L6,3 M-6,6 L6,12',1.500)+P('M-30,-24 C-24,-34 24,-34 30,-24 C24,-20 14,-22 0,-21 C-14,-22 -24,-20 -30,-24Z',zlo20(),`stroke="${DR20.n}" stroke-width="3.400" stroke-linejoin="round"`)+P('M-12,-32 L-13,-172 L0,-204 L13,-172 L12,-32Z',gh('#ff9a1c','#fffbe0','#fffbe0','#ffb52a'),`stroke="${DR20.n}" stroke-width="4" stroke-linejoin="round"`)+L('M0,-38 V-182','#e86a0c',2);
const surt=f=>{const w=!f.cr,m=w||f.bl,l='#ff8a2a';return bla20(200,240,190,'#ffb01c',.85)
 /* tors i ramiona: czarna skała, w pęknięciach lawa */
 +P('M106,410 C104,352 116,312 146,294 C164,284 178,280 184,268 H216 C222,280 236,284 254,294 C284,312 296,352 294,410Z',gv('#2c0c0a','#0a0303'),`stroke="${l}" stroke-width="2.4" stroke-linejoin="round"`)
 +L('M146,320 L160,340 L150,362 L164,392 M200,300 L190,326 L206,350 L194,380 L204,408 M254,320 L240,338 L252,364 L238,392 M160,340 L190,326 M240,338 L206,350',DR20.n,8)+L('M146,320 L160,340 L150,362 L164,392 M200,300 L190,326 L206,350 L194,380 L204,408 M254,320 L240,338 L252,364 L238,392 M160,340 L190,326 M240,338 L206,350','#ff7a1c',4.4)+L('M146,320 L160,340 L150,362 L164,392 M200,300 L190,326 L206,350 L194,380 L204,408 M254,320 L240,338 L252,364 L238,392','#ffe88a',1.6)
 /* włosy z ognia */
 +[[-52,204,48,-52],[-40,186,60,-34],[-22,176,72,-16],[0,172,82,0],[22,176,72,16],[40,186,60,34],[52,204,48,52]].map(([x,y,h,a],i)=>G(`translate(${200+x},${y}) rotate(${a})`,plom(0,6,h,i%2?'#ff7a14':'#f03a10'))).join('')
 /* maska */
 +P('M150,196 C150,150 250,150 250,196 C254,226 240,250 226,264 L200,284 L174,264 C160,250 146,226 150,196Z',gx(200,200,80,'#4a120c','#1c0605','#080202'),`stroke="${l}" stroke-width="2.6" stroke-linejoin="round"`)
 +[1,-1].map(d=>G(`translate(200,0) scale(${d},1)`,P('M9,212 C14,200 30,188 46,188 C44,204 28,216 9,212Z','#ffe65a',`stroke="${DR20.n}" stroke-width="2.6" stroke-linejoin="round"`)+C(28,201,5,'#ff3a0a')+C(28,201,2,DR20.n)+P('M2,206 C10,190 28,174 52,172 C50,180 46,184 42,184 C28,186 16,196 10,208Z',l,`stroke="${DR20.n}" stroke-width="3" stroke-linejoin="round"`)+L(sli20(38,226,9,1.5,-1,.5)+'M14,222 C20,226 24,232 24,240',l,1.700,'opacity=".8"'))).join('')
 +rz20('M194,196 C196,210 192,220 184,227 Q200,238 216,227 C208,220 204,210 206,196 M196,172 L200,184 L204,172',2.400,l)
 +P('M164,258 C172,238 228,238 236,258 L228,274 C214,266 186,266 172,274Z','#ffb01c',`stroke="${DR20.n}" stroke-width="3.4" stroke-linejoin="round"`)+P('M184,252 C194,248 206,248 216,252 L212,262 C204,259 196,259 188,262Z','#fff6c0')
 +P('M170,248 L177,260 L184,244 L192,257 L200,242 L208,257 L216,244 L223,260 L230,248 C222,238 178,238 170,248Z M176,271 L183,260 L190,267 L200,258 L210,267 L217,260 L224,271 C212,265 188,265 176,271Z','#14040a')
 /* broda z ognia */
 +[[-26,262,40,-162],[-9,274,48,-174],[9,274,48,174],[26,262,40,162]].map(([x,y,h,a],i)=>G(`translate(${200+x},${y}) rotate(${a})`,plom(0,4,h,i%3?'#f03a10':'#ff7a14'))).join('')
 +(w?'<g>'+luk20('r')+[-78,-52,-26,0,26,52,78].map((a,i)=>G(`translate(${X20},${Y20}) rotate(${a}) translate(0,-184)`,plom(0,4,[26,32,36,40,36,32,26][i],i%2?'#e01e14':'#ff6a14'))).join('')+'</g>':'')
 +(m?P('M246,306 C262,304 272,310 282,322 L300,336 C296,356 280,366 262,362Z',gv('#2c0c0a','#0a0303'),`stroke="${l}" stroke-width="2.2" stroke-linejoin="round"`)+G('translate(290,338) rotate(5) scale(.9)',mie20())+dlo20(290,340):G('translate(200,336) scale(1,-1)',mie20())+[-1,1].map(d=>G(`translate(200,0) scale(${d},1)`,P('M74,316 C62,330 40,336 16,330 L10,346 C36,360 66,352 84,336Z',gv('#2c0c0a','#0a0303'),`stroke="${l}" stroke-width="2.2" stroke-linejoin="round"`))).join('')+dlo20(200,342)+dlo20(200,324))};
/* zaciśnięta dłoń na rękojeści */
const dlo20=(x,y)=>G(`translate(${x},${y})`,P('M-14,-7 C-13,-14 13,-14 14,-7 L13,7 C9,13 -9,13 -13,7Z',gv('#3a100c','#120404'),`stroke="#ff8a2a" stroke-width="2"`)+rz20('M-7,-10 V9 M0,-11 V10 M7,-10 V9',1.4,'#ff8a2a'));
const gor20=(d,l='#ff7a2a')=>P(d,gv('#2a0c12','#080306'),`stroke="${l}" stroke-width="1.7" stroke-linejoin="round"`);
const mus20=f=>R(0,0,400,400,'#0a0204')+siatk(200,262,[0,64,106,147,190,246,310,400],i=>i>3?18:24,(i,j)=>sz(nier(['#ffd84a','#ffa21c','#f4601a','#8a1420','#5a0c1c','#360814','#1a040c'][i],i,j)),{z:1,w:3.6})
 +gor20('M-10,410 V286 L24,232 L50,268 L70,250 L104,312 L130,410Z')+gor20('M410,410 V286 L376,232 L350,268 L330,250 L296,312 L270,410Z')+L('M24,240 L30,270 L20,300 L36,340 M376,240 L370,270 L380,300 L364,340 M70,262 L76,296 L66,330 M330,262 L324,296 L334,330','#ff6a14',3)
 +surt(f)+[[52,410,50],[348,410,50]].map(([x,y,h])=>plom(x,y,h,'#ff6a14')).join('')+[[16,408,70],[88,412,62],[312,412,62],[384,408,70]].map(([x,y,h])=>plm(x,y,h,'#e01e14')).join('')+cie20(200,240,350,'#ffd9a0')+rmk20('#8a2e16','#ffa04a');
/* droga jeźdźców: kończy się przy prawym brzegu dokładnie na wysokości belki z obrazka z przepaścią */
const DRO20='M196,340 C262,338 312,318 344,290 C360,276 376,267.500 400,267.500 H412';
const mdal20=f=>R(0,0,400,400,'#0a0204')+siatk(200,236,[0,50,96,150,210,280,380],i=>i>3?18:22,(i,j)=>sz(nier(['#ffd84a','#ff9a1c','#e8441a','#9a1626','#5a0c24','#2c0818'][i],i,j)),{z:1,w:3.4,b:[0,0,400,320]})
 +gor20('M-10,330 V250 L26,196 L52,232 L74,206 L112,262 L140,300 L150,330Z')+gor20('M410,330 V236 L372,178 L346,222 L326,200 L292,258 L262,300 L250,330Z')+L('M26,204 L32,236 L22,262 L38,296 M372,186 L366,220 L378,250 L362,280 M74,216 L80,246 L70,276','#ff6a14',2.600)
 +G('translate(200,262) scale(.4) translate(-200,-262)',surt(f))
 +P('M-10,312 C60,304 110,318 160,324 H240 C300,318 350,306 410,312 V410 H-10Z',gv('#2a0c14','#0a0306'),`stroke="#ff7a2a" stroke-width="1.700"`)
 /* rzeka lawy */
 +P('M176,324 Q200,330 224,324 C230,348 176,352 188,374 Q200,392 250,412 H116 C150,392 158,352 176,324Z',gv('#ffe06a','#ff7a14','#c81e0c'),`stroke="${DR20.n}" stroke-width="4" stroke-linejoin="round"`)+L('M196,332 C204,346 168,356 178,378 Q188,394 214,410 M186,340 C180,352 164,362 160,382','#fff6b0',2.600,'opacity=".9"')
 +plm(34,400,84)+plom(84,404,56,'#e01e14')+plom(322,404,56,'#e01e14')+plm(368,400,80)+cie20(200,230,330,'#ffd9a0')+rmk20('#8a2e16','#ffa04a')
 /* droga */
 +`<path d="${DRO20}" fill="none" stroke="${DR20.n}" stroke-width="17"/><path d="${DRO20}" fill="none" stroke="#b8742c" stroke-width="11"/><path d="${DRO20}" fill="none" stroke="${DR20.n}" stroke-width="7" stroke-dasharray="2.500 13.500" opacity=".75"/><path d="${DRO20}" fill="none" stroke="#ffd68a" stroke-width="1.600" transform="translate(0,-4.600)"/>`
 +(f.bl&&!f.mo?[[232,333,.5,-6],[296,314,.62,-24],[362,266,.74,-16]].map(([x,y,k,a])=>G(`translate(${x},${y}) rotate(${a}) scale(${k})`,jez20(1))).join(''):'')

/* jeździec w galopie, kopyta w (0,0), patrzy w prawo; z=1 to wojsko Muspella */
const jez20=(z,c='#2a5af8')=>{const l=z?'#ff9a3a':DR20.n,b=z?gv('#3a100c','#120404'):kos20(),g=z?'#ff8a1c':zlo20(),e=`stroke="${l}" stroke-width="${z?2:2.6}" stroke-linejoin="round"`,E=`stroke="${DR20.n}" stroke-width="2.4" stroke-linejoin="round"`;
 return (z?bla20(4,-46,66,'#ff7a1c',.7):'')
 /* ogon i grzywa */
 +P('M-24,-38 C-38,-50 -48,-36 -66,-46 C-58,-34 -62,-30 -72,-28 C-54,-18 -36,-20 -24,-28Z',g,E)
 +P('M-22,-26 L-34,-16 L-46,-16 L-47,-10 L-32,-9 L-14,-20Z M14,-26 L34,-20 L44,-26 L48,-21 L36,-12 L14,-18Z',b,e)
 +P('M-26,-34 C-26,-46 -10,-46 4,-44 C14,-44 18,-52 22,-62 C24,-70 28,-76 34,-78 L35,-84 L39,-78 C46,-72 52,-64 56,-56 L50,-51 L38,-56 C36,-46 32,-34 24,-26 C10,-20 -8,-22 -20,-24 C-26,-26 -26,-30 -26,-34Z',b,e)
 +P('M-16,-26 L-24,-12 L-38,-6 L-36,0 L-20,-4 L-4,-22Z M10,-24 L22,-12 L36,-8 L38,-2 L20,-4 L2,-20Z',b,e)
 +P('M34,-80 C22,-78 14,-66 10,-54 L4,-44 C14,-44 18,-52 22,-62 C24,-70 28,-76 34,-78Z',g,E)+C(43,-67,1.800,z?'#ffe65a':DR20.n)+L('M-20,-34 C-12,-42 -4,-34 -12,-30 M18,-40 C26,-44 28,-34 20,-34',z?'#ff9a3a':'#8a6a4a',1.400)+L('M50,-60 L20,-56',z?'#ff9a3a':'#8a4712',1.800)
 /* płaszcz i jeździec */
 +P('M-4,-74 C-18,-72 -26,-60 -42,-62 C-34,-46 -18,-42 -6,-46Z',z?'#c81e14':sz(c),E)+P('M-8,-42 L-6,-74 H8 L11,-42 L16,-28 L8,-26 L2,-40Z',z?gv('#3a100c','#120404'):gd('#f6e6c0','#b08a52'),z?e:E)
 +P('M4,-70 L22,-62 L24,-68 L30,-66 L27,-56 L4,-60Z',z?gv('#3a100c','#120404'):gd('#f6e6c0','#b08a52'),z?e:E)
 +(z?G('translate(27,-62) rotate(16) scale(.34)',mie20()):L('M27,-50 V-118',DR20.n,5)+L('M27,-50 V-118',DR20.z,2)+P('M27,-134 L32,-119 L27,-112 L22,-119Z','#fff',E))
 +G('translate(2,-84) scale(.62)',glp20(z?{h:gv('#3a100c','#120404'),hl:l,s:'#1c0605',b:'#ff6a14',o:'#ffe65a'}:{}))};
/* ---- ucho i usta: te same kręgi, do których przykłada się róg ---- */
/* pasmo włosów w zbliżeniu: rzeźbione drewno z jasną krawędzią */
const pwl20=(p,w,c='#4a2610',o={})=>waz20(p,t=>w*(1-t*(o.t??.3)),c,{n:7,h:3.2,lw:1.7,s:0,...o})+L(gla19(p),DR20.j,1.2,'opacity=".7"');
/* ucho: strażnik słyszy, jak rośnie trawa i wełna na owcach; na kręgu stoi „kras : ul”, czyli „trawa, wełna” */
const ucho20=f=>R(0,0,400,400,'#04060f')+siatk(430,130,[0,90,160,230,300,370,470,600],26,(i,j)=>sz(nier(['#8af0c8','#3ab89a','#167a86','#124f7a','#0e3464','#0a2248','#071632'][i],i,j)),{z:1,w:4.4})
 +bla20(430,130,250,'#6affd0',.5)+ruo20('kras:ul',430,130,-195,72,-9,1.15,DR20.n,5.4)+ruo20('kras:ul',430,130,-195,72,-9,1.15,'#d8ffe0',2.6)+[0,8].map(d=>{const[x,y]=pm(-195,36);return C(f2(430+x),f2(130+y-4+d),2.6,'#d8ffe0')}).join('')
 /* włosy za uchem */
 +pwl20([[-20,40],[60,40],[130,72],[172,140],[166,216],[150,290],[164,350],[150,424]],15,'#3c1e0c')+pwl20([[-20,70],[50,74],[112,100],[146,160],[140,230],[122,300],[132,360],[112,424]],16,'#5a3014')+pwl20([[-20,300],[30,330],[64,372],[70,424]],17,'#3c1e0c')+pwl20([[-20,336],[14,366],[26,424]],15,'#5a3014')
 /* skroń i koniec złotej opaski */
 +P('M-10,40 C12,60 22,90 22,140 C24,220 22,320 6,410 H-10Z',gh('#c8a878','#fbf2e0'),`stroke="${DR20.n}" stroke-width="5.5" stroke-linejoin="round"`)
 +P('M-10,-10 H84 C78,30 54,62 26,84 L-10,96Z',zlo20(),`stroke="${DR20.n}" stroke-width="6" stroke-linejoin="round"`)+rz20('M72,-10 C66,22 46,50 22,70 L-10,82',1.6,'#6a2c08')+run20('lr',24,28,1.700,'#7a0c10',3.4,15)
 /* małżowina: rzeźbiony ślimak */
 +P('M12,214 C8,128 64,82 120,104 C170,126 170,200 142,252 C122,290 120,336 88,366 C58,388 22,376 12,336 C8,318 10,300 16,286 C8,262 12,240 12,214Z',gx(70,190,190,'#ffffff','#f6e8d0',['#cfa878',.7],'#8a5a34'),`stroke="${DR20.n}" stroke-width="6.500" stroke-linejoin="round"`)
 +P('M44,262 C34,216 54,172 90,172 C122,174 122,212 106,244 C94,268 100,292 88,316 C76,338 50,338 42,320 C52,312 36,296 44,262Z',gx(64,296,80,'#2a0c06','#6a3418','#b87c4c'),`stroke="${DR20.n}" stroke-width="4" stroke-linejoin="round"`)
 +waz20([[58,238],[34,232],[30,196],[48,150],[88,122],[126,132],[142,172],[132,218],[114,254],[106,290],[100,322],[80,344],[58,346]],t=>4+Math.sin(Math.min(1,t*1.25)*Math.PI)*8.500+(t>.8?3:0),kos20(),{n:7,l:'#7a4a2a',s:0,h:3,lw:1.7})
 +rz20('M60,250 C56,214 70,192 90,196 C104,200 102,220 94,238 C86,256 88,270 82,282 M66,206 C74,184 100,180 108,200 M50,226 C46,240 48,252 54,262',2.4,'#5a2c14')
 +rz20(sli20(56,360,12,1.300,-1,1.2),2.2,'#7a4a2a')+C(62,300,18,'#120402',`stroke="${DR20.n}" stroke-width="3"`)
 /* złoty kolczyk */
 +C(44,384,13,'none',`stroke="${DR20.n}" stroke-width="10"`)+C(44,384,13,'none',`stroke="${DR20.z}" stroke-width="5"`)
 +(f.nu?'':bla20(130,330,110,'#ffb23a',.35)+rog20())+cie20(210,170,350,'#c8ffe8')+rmc20();
/* usta: złote zęby zaciśnięte na ustniku, a na kręgu nazwa rogu, „kialarhurn” */
const usta20=f=>R(0,0,400,400,'#070205')+siatk(200,262,[0,76,112,148,186,250,320,420],24,(i,j)=>sz(nier(['#e08a2a','#7a2c14','#6a1a22','#54142e','#3a1032','#240c2c','#12081c'][i],i,j)),{z:1,w:4.200})
 +bla20(200,250,150,'#ffb23a',.6)+ruo20('kialarhurn',200,262,167,-26,12.600,1.1,DR20.n,5.4)+ruo20('kialarhurn',200,262,167,-26,12.600,1.1,'#ffc46a',2.6)
 /* broda: ciemne pasma splecione pod rogiem */
 +pwl20([[-20,350],[30,352],[74,372],[104,424]],17,'#4a2610')+pwl20([[70,322],[96,352],[86,386],[52,424]],15,'#6a3a18')+pwl20([[-20,384],[16,388],[40,424]],15,'#6a3a18')
 /* twarz */
 +P('M-10,-10 H52 C58,40 70,70 82,98 C84,112 78,122 80,134 C88,164 118,190 124,212 C126,232 104,238 86,234 C80,246 78,262 74,276 L20,290 L20,316 L72,318 C80,332 80,348 66,356 C40,366 10,362 -10,362Z',gx(20,170,190,'#ffffff','#fbf2e0',['#d9c19a',.7],'#9a7a52'),`stroke="${DR20.n}" stroke-width="6" stroke-linejoin="round"`)
 +P('M-10,-10 H56 C58,10 60,24 64,38 L-10,60Z',zlo20(),`stroke="${DR20.n}" stroke-width="6" stroke-linejoin="round"`)+rz20('M58,28 L-10,48 M-10,-2 L54,-10',1.6,'#6a2c08')+run20('haim',20,18,1.150,'#7a0c10',3.200,14)
 /* oko */
 +P('M-10,146 C10,122 44,122 66,146 C46,166 14,170 -10,158Z','#ffffff',`stroke="${DR20.n}" stroke-width="4.500" stroke-linejoin="round"`)+C(44,144,17,gx(40,139,22,'#dcfbff','#28b4f6','#1238c0'),`stroke="${DR20.n}" stroke-width="3"`)+C(47,144,6.500,DR20.n)+C(39,138,3.4,'#fff')
 +dr20('M-10,96 C24,80 62,86 88,112 C94,120 88,130 80,126 C56,104 24,102 -10,122Z')+rz20('M-10,110 C22,92 58,96 82,118',1.4)+rz20('M-10,172 C14,182 42,178 62,162 M-10,186 C16,196 44,192 64,176',2,'#a07a50','opacity=".8"')
 +L('M80,232 C72,214 88,200 104,208 C116,214 112,230 100,228 C94,226 94,218 100,217','#6a4224',2.6)+rz20('M88,150 C96,170 108,184 116,198',2,'#c8a880')+rz20(sli20(20,226,16,1.700,-1,.4),2.4,'#a07a50','opacity=".75"')
 /* usta i zęby */
 +P('M-10,282 L30,280 L74,276 C82,286 82,296 78,302 C82,310 80,318 72,320 L20,324 L-10,322Z','#3a0610',`stroke="${DR20.n}" stroke-width="4" stroke-linejoin="round"`)+[-6,8,22,36,50].map((x,i)=>R(x,282-i*.8,12.500,15,zlo20(),`rx="3" stroke="${DR20.n}" stroke-width="2"`)+R(x,304,12.500,14,zlo20(),`rx="3" stroke="${DR20.n}" stroke-width="2"`)).join('')
 /* wąsy */
 +waz20([[84,238],[66,250],[44,262],[16,262],[-4,246],[-16,226]],t=>11*(1-t*.3),'#ffeebc',{n:7,l:'#7a4a14',s:0,h:3.2,lw:1.6})+waz20([[88,240],[78,262],[56,274],[28,278],[4,270],[-16,256]],t=>10*(1-t*.3),'#f0bd55',{n:7,l:'#7a4a14',s:0,h:3.2,lw:1.6})
 +waz20([[74,322],[50,334],[24,332],[-16,344]],t=>10*(1-t*.2),'#ffeebc',{n:7,l:'#7a4a14',s:0,h:3.2,lw:1.6})
 +(!f.nm&&f.dz&&!f.cb?luk20('b')+K('fala',[190,214,238].map((r,i)=>`<path d="M${200-r},262 A${r},${r} 0 0 1 ${200+r},262" fill="none" stroke="#dff6ff" stroke-width="${5-i*1.3}" stroke-dasharray="${r*.5} ${r*.2}" opacity="${.75-i*.2}"/>`).join('')):'')+(f.nm?'':rog20())+cie20(200,240,340,'#ffe0b0')+rmc20();
/* ---- rozeta: okruchy mostu zamknięte w koło, dookoła Wąż Świata gryzący własny ogon, w środku strażnik ---- */
/* splot: dwie wstęgi na zmianę raz pod, raz nad */
const splot=(r,a,n,w,c1,c2,l=DR20.j)=>{const pt=(t,s)=>pm(r+s*a*Math.cos(t*n*Math.PI),t*360).map(f2).join(','),dr=(s,t0,t1)=>{const m=Math.ceil((t1-t0)*n*10);return'M'+Array.from({length:m+1},(_,i)=>pt(t0+(t1-t0)*i/m,s)).join('L')},st=(d,c)=>L(d,DR20.n,w+5)+L(d,c,w)+L(d,l,w*.2);
 return st(dr(-1,0,1)+'Z',c2)+st(dr(1,0,1)+'Z',c1)+st(rep(n,i=>i%2?dr(-1,(i+.5)/n-.32/n,(i+.5)/n+.32/n)+' ':''),c2).replaceAll('stroke-linecap="round"','stroke-linecap="butt"')};
const mot20=[()=>P('M-36,0 Q0,-34 36,0 Q0,34 -36,0Z','#fff',`stroke="${DR20.n}" stroke-width="4.500" stroke-linejoin="round"`)+C(0,0,15.500,gx(-4,-5,21,'#dcfbff','#28b4f6','#1238c0'),`stroke="${DR20.n}" stroke-width="3"`)+C(0,0,6,DR20.n)+C(-5,-5,3.200,'#fff'),
 ()=>G('translate(6,3) scale(.39) translate(-150,-330)',rog20()),()=>G('translate(9,40) scale(.9)',owc()),()=>P('M-13,30 C-22,14 -28,-8 -17,-24 C-4,-42 27,-34 27,-8 C27,10 12,16 7,29 C2,40 -9,38 -13,30Z',kos20(),`stroke="${DR20.n}" stroke-width="4.5" stroke-linejoin="round"`)+rz20('M-13,-4 C-16,-22 2,-32 13,-20 C22,-8 8,4 4,14 C2,20 -2,24 -6,22 M-6,2 C-8,-12 4,-18 9,-10 C12,-2 2,2 0,8',3,'#8a5a3a'),
 ()=>G('translate(0,20) scale(.56)',L('M0,-6 V-88',DR20.n,7)+L('M0,-6 V-88',DR20.j,2.600)+P('M-38,-84 Q0,-76 38,-84 L33,-34 Q0,-26 -33,-34Z',gv('#f6ead2','#c8a878'),`stroke="${DR20.n}" stroke-width="4" stroke-linejoin="round"`)+P('M-24,-81.500 L-12,-80 L-10,-30 L-21,-32Z M12,-80 L24,-81.500 L21,-32 L10,-30Z','#c81a2c')+lod20()),
 ()=>plom(0,35,72),
 ()=>G('translate(0,38)',dr20('M-22,0 C-10,-6 -7,-18 -7,-34 H7 C7,-18 10,-6 22,0 L8,-3 L0,2 L-8,-3Z')+[[-22,-34,-62],[22,-34,62],[-25,-50,-34],[25,-50,34],[-13,-62,-14],[13,-62,14],[0,-44,0]].map(([x,y,a],i)=>G(`translate(${x},${y}) rotate(${a})`,P('M0,16 C-13,4 -12,-10 0,-20 C12,-10 13,4 0,16Z',sz(['#12a04a','#0c8a5a','#4ac83a','#0c7a5c','#1fbf62','#5ac83a','#7ad82a'][i]),`stroke="${DR20.n}" stroke-width="3" stroke-linejoin="round"`)+rz20('M0,14 V-12',1,'#c8ffb0'))).join('')),
 ()=>G('translate(0,36) scale(.5)',hala(0,0,1)),()=>G('translate(4,37) scale(.56)',jez20(0))];
/* kiełki trawy ze ślimacznicą, jak na portalu z Urnes */
const kie20=()=>[[-1,'#0f9a4c'],[1,'#12b850']].map(([d,c])=>G(`scale(${d},1)`,waz20([[2,-226],[10,-246],[26,-258],[36,-248],[29,-238],[21,-243]],t=>6*(1-t*.7),c,{n:6,l:'#c8ffb0',s:0,h:3}))).join('')+P('M-6,-226 C-12,-256 -6,-280 0,-299 C6,-280 12,-256 6,-226Z',sz('#7ad82a'),`stroke="${DR20.n}" stroke-width="4" stroke-linejoin="round"`)+rz20('M0,-230 V-284',1.500,'#eaffd0');
const fal20=()=>waz20([[-60,-158],[-42,-162],[-24,-176],[-6,-194],[16,-200],[31,-187],[26,-170],[11,-168],[7,-180],[15,-184]],t=>2+7.500*Math.sin(Math.min(1,t*1.150+.05)*Math.PI),'#c8f0ff',{n:6,l:'#1a5a9a',s:0,h:3.4,lw:1.4});
const roz20=()=>{const S0=(rs,n,cf,o)=>siatk(0,0,rs,n,cf,{b:[-420,-420,420,420],...o}),K=[3.500,12,24,40,58,76,94,112,130,148,166,184,202,220,238,256,274,292,310,326,338,347,353];
 return `<g>${C(0,0,403,DR20.n)}</g>`
 +`<g class="hal">${S0([306,382],27,(i,j)=>sz(nier(['#c80f28','#e0360f','#8a0f2a'][j%3],i,j)),{w:6})}${rot(27,i=>G('translate(0,-311)',plom(0,0,i%3?48:62,i%3?'#e0360f':'#ff6a14')))}</g>`
 +`<g class="hal">${S0([222,300],27,(i,j)=>sz(nier(['#0a6a48','#0c7a3c','#0a5a50'][j%3],i,j)),{w:6})}${rot(9,kie20,20)}</g>`
 +`<g class="hal">${S0([140,216],27,(i,j)=>sz(nier(['#1638b8','#1a64d0','#0f2a8a'][j%3],i,j)),{w:6})}${rot(9,fal20)}</g>`
 +splot(219,8,18,7,'#8a5626','#c98f3e')+splot(303,8,36,6.500,'#8a5626','#c98f3e')
 /* wąż dookoła świata */
 +`<g>${waz20(K.map((a,i)=>pm(i<18?393:393-[0,3,8,14,18][i-18],a)),t=>t<.06?2.500+t*108:9,'#0f4a4c',{n:5,l:'#6fe6cf',s:0,h:3.4,lw:1.5,k:1.160,o:'#ffd23a',od:0})}${ruo20('hat:blas:haimtalr:hurn:ir:a:lufti:hat:blas:haimtalr:hurn:ir:a:lufti:hat:blas:haimtalr:hurn:ir:a:lufti',0,0,393,22,3.150,.6,'#d8fff2',3)}</g>`
 +`<g class="hal">${rot(9,i=>G('translate(0,-261)',G(`rotate(${-i*40})`,C(0,0,49,DR20.n)+C(0,0,46,'none',`stroke="${DR20.j}" stroke-width="2"`)+tarcz(['#1a4a9a','#0c5a5a','#1c3a8a','#5a1c4a','#12507a','#2a0a18','#123a6a','#3a1a5a','#0f5a8a'][i],42)+mot20[i]())))}</g>`
 +`<g>${C(0,0,143,DR20.n)}${S0([0,60,104,136],i=>i?27:9,(i,j)=>sz(nier(['#ffc83a','#e0701a','#9a2418'][i],i,j)),{z:1,w:4})}<clipPath id="k20r"><circle r="136"/></clipPath><g clip-path="url(#k20r)">${G('scale(.7) translate(-200,-206)',mask20())}</g>${olk(0,0,138,8)}${C(0,0,138,'none',`stroke="${DR20.j}" stroke-width="2"`)}</g>`};
/* tło rozety: noc, a w rogach smoki z dachów kościołów */
const tlr20=()=>R(-406,-406,812,812,gu(580,'#12356a',['#0a1836',.62],'#03050c'))+[[-1,-1],[1,-1],[-1,1],[1,1]].map(([x,y])=>G(`translate(${x*350},${y*350})`,C(0,0,46,DR20.n,`stroke="${DR20.j}" stroke-width="2"`)+tarcz(y<0?'#0c5a5a':'#5a1c2a',38)+smo20(x*5,27,1.080,x<0?1:-1))).join('');
V.v_a={po:f=>f.zr&&!f.mo?'#7a5ad8':'#145a9c',name:'przepaść między ziemią a niebem',hs:f=>f.mo?[]:[{r:[6,262,128,128],to:'v_b',n:'ziemia nad przepaścią'}],peel:{top:'v_f',under:'v_a',set:'nf',if:f=>!f.nf},draw:wid20};
V.v_b={po:f=>f.tr?'#1a8a4a':'#1d5aa8',name:'łąka',out:'v_a',draw:f=>lak20(f)};
V.v_p={po:'#2a5ab0',name:'Heimdall, strażnik bogów',hs:[{r:[205,144,86,86],to:'v_e',n:'oko'},{r:[284,166,62,88],to:'v_u',n:'ucho'},{r:[158,254,84,56],to:'v_m',n:'usta'}],draw:por20};
V.v_e={po:'#1c5ac8',name:'oko Heimdalla',out:'v_p',hs:[{r:[127,127,146,146],to:'v_1',n:'źrenica'}],draw:oko20};
V.v_1={po:'#146a78',name:'dal',out:'v_e',hs:[{r:[60,326,116,74],to:'v_w',n:'studnia pod jesionem'},{r:[304,216,96,84],to:'v_2',n:'łuna na horyzoncie'}],draw:dal20};
V.v_w={po:'#1a7a9a',name:'studnia Mimira',out:'v_1',peel:{top:'v_h',under:'v_w',set:'hw',if:f=>!f.hw,wr:'v_p'},draw:stu20};
V.v_2={po:'#c8301a',name:'Muspelheim z daleka',out:'v_1',hs:[{r:[120,157,160,160],to:'v_3',n:'olbrzym w płomieniach'}],draw:mdal20};
V.v_3={po:'#e0501a',name:'Surt',out:'v_2',draw:mus20};
V.v_u={po:'#148a86',name:'ucho Heimdalla',out:'v_p',peel:{top:'v_h',under:'v_u',set:'nu',if:f=>!f.nu,wr:'v_p'},draw:ucho20};
V.v_m={po:f=>f.dz&&!f.cb?'#2a7ae8':'#9a3a2a',name:'usta Heimdalla',out:'v_p',hs:[{r:[150,214,100,96],act:t=>dmie20(t),n:'róg',if:f=>!f.nm&&!f.dz&&!f.cb}],peel:{top:'v_h',under:'v_m',set:'nm',if:f=>!f.nm},draw:usta20};
V.v_f={cut:1,name:'ołowiana rama tęczy',draw:ram20};
V.v_h={cut:1,name:'róg',draw:()=>rog20()};
/* ---- ruch ---- */
/* łuk zapala się szyba po szybie; kolejność od środka na boki */
const zap20=(t,k,ms=80)=>Promise.all([...t.el.querySelectorAll('.l20'+k+'>path')].map((p,i)=>{const d=Math.abs(i-4)*ms;setTimeout(()=>note(deg(4-Math.abs(i-4)+(k==='g'?1:k==='r'?0:2),2),0,1.1,.05,'sine'),d/FAST);return p.animate([{opacity:0},{opacity:0,offset:d/(d+420)},{opacity:1}],{duration:(d+420)/FAST,fill:'backwards'}).finished.catch(()=>{})}));
/* rama leży na łuku tej samej wielkości: szkło wchodzi w ołów, a z obrazu pod spodem znika */
const lap20=k=>async(a,b)=>{const g=nsG(),[x,y]=bp(b.slot,0,0);g.innerHTML=G(`translate(${x},${y})`,rep(9,i=>P(wyc(X20,Y20,...R20[k],-90+i*20,-70+i*20),'#fff','opacity="0"')));sfx('lit');[...g.querySelectorAll('path')].forEach((p,i)=>setTimeout(()=>{note(deg(i,2),0,1.2,.09,'sine');anim(p,[{opacity:0},{opacity:.95,offset:.3},{opacity:0}],640,'linear')},i*90/FAST));S.f['c'+k]=1;await sleep(420);paint(a);await fade(b);busy=true;await sleep(650);g.remove()};
/* Heimdall słucha: fale biegną z łąki do rogu, owcy rośnie wełna, a gdy odleci jak chmura, rośnie trawa */
async function slu20(){const a=has('v_b'),b=has('v_u'),q=S,[x0,y0]=bp(a.slot,200,150),[x1,y1]=bp(b.slot,200,250),fala=(n,c)=>{for(let i=0;i<n;i++)setTimeout(()=>{if(S!==q)return;const g=nsG(),t=Math.atan2(y1-y0,x1-x0)*180/Math.PI;g.innerHTML=L('M0,-34 Q15,0 0,34',OL,9)+L('M0,-34 Q15,0 0,34',c,5);note(deg([0,2,4,5,7][i%5],2),0,.9,.05,'sine');tween(900,u=>g.setAttribute('transform',`translate(${f2(x0+(x1-x0)*u)},${f2(y0+(y1-y0)*u)}) rotate(${f2(t)}) scale(${f2(1.5-u)})`)).then(()=>g.remove())},i*230/FAST)};
 fala(7,'#ffffff');const o=a.el.querySelector('.owc');await sleep(700);
 if(o){await tween(1700,u=>{const e=u*u*(3-2*u),j=Math.sin(u*34)*.05*(1-u);o.innerHTML=owc(e*1.5+j)});sfx('tick');await tween(1300,u=>{const e=u*u;o.innerHTML=G(`translate(${f2(Math.sin(u*7)*9)},${f2(-190*e)})`,owc(1.5))});if(S!==q)return}
 fala(6,'#8ae02a');S.f.tr=1;paint(a);a.el.querySelectorAll('.kos path').forEach((p,i)=>{const d=500+Math.abs(i-13)*70;p.style.transformOrigin='0 -146px';p.animate([{transform:'scale(1,0)'},{transform:'scale(1,0)',offset:d/(d+500)},{transform:'scale(1,1.25)',offset:(d+350)/(d+500)},{transform:'none'}],{duration:(d+500)/FAST,fill:'backwards'})});await zap20(a,'g',110);await sleep(700)}
/* dęcie: niski ton i trzy kręgi, a po nich zostaje łuk */
async function dmie20(t){const [x,y]=bp(t.slot,X20,Y20),g=nsG();[0,1.35].forEach(d=>{note(98,d,1.5,.17,'sawtooth');note(98.7,d,1.5,.12,'triangle');note(196,d+.05,1.4,.05,'sawtooth')});if(ac)swell(98,3.4,.09);
 g.innerHTML=G(`translate(${x},${y})`,rep(6,i=>`<path d="M-60,0 A60,60 0 0 1 60,0" fill="none" stroke="${['#fff','#8af0ff','#2aa0ff'][i%3]}" stroke-width="9" opacity="0"/>`));[...g.querySelectorAll('path')].forEach((p,i)=>setTimeout(()=>anim(p,[{opacity:.95,transform:'scale(.7)'},{opacity:0,transform:'scale(4.6)'}],1500,'ease-out'),i*330/FAST));
 const r=t.el.animate([{translate:'0'},{translate:'1.5px'},{translate:'-1.5px'},{translate:'0'}],{duration:90,iterations:Math.ceil(24/FAST)});await sleep(1500);S.f.dz=1;S.f.bl=1;rr();await zap20(t,'b',90);await r.finished.catch(()=>{});g.remove()}
/* most staje; bogowie jadą nim co dzień na sąd do studni Urd */
async function most20(a,b){const[x,y]=bp(b.slot,0,0),g=nsG();S.f.zr=1;paint(b);kill(a);sfx('lit');g.innerHTML=G(`translate(${x},${y})`,`<path d="M${X20-130},${Y20} A130,130 0 0 1 ${X20+130},${Y20}" fill="none" stroke="#fff" stroke-width="112" opacity="0"/>`);await anim(g.querySelector('path'),[{opacity:0},{opacity:.8},{opacity:0}],900);g.remove();
 await Promise.all([0,1,2].map(i=>sleep(i*420).then(()=>jazda([jez20(0,['#2a5af8','#c81ed0','#12b850'][i])],`M${x+380},${y+Y20} A${X20-14},${X20-14} 0 0 0 ${x+14},${y+Y20}`,2500))))}
/* jeździec trzyma się ścieżki i przechyla razem z nią; on(u) mówi, jak daleko zajechał */
async function jazda([art],d,ms,o={}){const g=nsG();g.innerHTML=`<path d="${d}" fill="none"/><g>${art}</g>`;const[p,b]=g.children,T=p.getTotalLength();let h=0;await tween(ms,u=>{const s=u*T,q=p.getPointAtLength(s),w=p.getPointAtLength(Math.min(T,s+2)),v=p.getPointAtLength(Math.max(0,s-2)),l=w.x<v.x?-1:1,a=Math.atan2((w.y-v.y)*l,(w.x-v.x)*l)*180/Math.PI,k=o.k||.5;b.setAttribute('transform',`translate(${f2(q.x)},${f2(q.y)}) rotate(${f2(a)}) translate(0,${f2(-Math.abs(Math.sin(u*ms/95))*5)}) scale(${l*k},${k})`);b.setAttribute('opacity',f2(Math.min(1,u*8,(1-u)*8)));const n=u*ms/190|0;if(n!==h){h=n;noise(.05,240,120,.05)}if(o.on)o.on(u)});g.remove()}
/* synowie Muspella wjeżdżają na most: pęka szyba po szybie, a potem z okruchów składa się pełne koło */
async function fin20(a,b){const[bx,by]=bp(b.slot,0,0),[ax,ay]=bp(a.slot,0,0),q=S,g=nsG(),D=[];for(const k of['r','g','b'])for(let i=0;i<9;i++)D.push({k,i,r:R20[k],c:B20[k][i%3],u:0,w:[(i-4)*13+((i*7+k.charCodeAt(0))%7-3)*9,46+((i*5+k.charCodeAt(0))%6)*17],z:((i*11+k.charCodeAt(0))%9-4)*21});
 g.innerHTML=D.map(p=>`<path fill="${sz(nier(p.c,p.i,1))}" stroke="${OL}" stroke-width="7" stroke-linejoin="round"/>`).join('');const E=[...g.children];
 /* e: 0 most, 1 pełne koło; u: jak daleko szyba odleciała od swojego miejsca */
 const rys=e=>E.forEach((el,n)=>{const p=D[n],a0=(-90+p.i*20)*(1-e)+(p.i*40)*e,a1=(-70+p.i*20)*(1-e)+(p.i*40+40)*e,cx=X20,cy=Y20+(200-Y20)*e,[mx,my]=pm((p.r[0]+p.r[1])/2,(a0+a1)/2),x=bx+cx+mx,y=by+cy+my;el.setAttribute('d',wyc(cx-X20-mx,cy-cy-my,p.r[0],p.r[1],a0,a1));el.setAttribute('transform',`translate(${f2(x+p.w[0]*p.u)},${f2(y+p.w[1]*p.u)}) rotate(${f2(p.z*p.u)}) scale(${f2(1-.3*p.u)})`)});
 rys(0);S.f.mo=1;paint(b);paint(a);const tr=`M${ax+212},${ay+333} C${ax+266},${ay+330} ${ax+312},${ay+312} ${ax+344},${ay+284} C${ax+360},${ay+270} ${ax+376},${ay+261} ${ax+400},${ay+261} L${bx+14},${by+Y20} A${X20-14},${X20-14} 0 0 1 ${bx+386},${by+Y20}`,P0=D.map(p=>.36+(p.i*.062)+(p.k==='g'?.02:p.k==='b'?.04:0));let pk=-1;sfx('lit');
 await Promise.all([0,1,2,3].map(i=>sleep(i*330).then(()=>jazda([jez20(1)],tr,3000,{k:.56,on:i?0:u=>{D.forEach((p,n)=>{const e=Math.max(0,Math.min(1,(u-P0[n])/.32));p.u=1-(1-e)**2.2});const n=D.filter(p=>p.u>0).length;if(n!==pk){if(pk>=0){noise(.12,2600,900,.12);note(deg(9-(n%8),2),0,.7,.05,'sine')}pk=n}rys(0)}}))));if(S!==q)return;
 await sleep(350);sfx('chime');await tween(2300,u=>{const e=u*u*(3-2*u);D.forEach(p=>p.u=(1-e)**1.4);rys(Math.max(0,(e-.25)/.75))});sfx('match');await sleep(500);setTimeout(()=>g.remove(),1500/FAST)}
/* ---- podpowiedzi ---- */
/* róg: gdziekolwiek jest, zdejmij go i przyłóż do v */
const rog2=v=>has('v_h')?toPair('v_h',v):toPeel(!S.f.nm?'v_m':!S.f.nu?'v_u':'v_w');
/* łąka staje przy uchu; kafla z rogiem nie da się przesunąć bez zdjęcia rogu, więc rusza się łąka */
function obok20(){const A=pick('v_b')[0],B=pick('v_u')[0],n=nav(B,'v_u')||nav(A,'v_b');if(n)return n;const s=B.slot,z=[s-2,s%2?-1:s+1,s+2,s%2?s-1:-1].find(q=>q>=0&&q<4);return{t:A,slot:z}}
FULL[16]=ln=>(ln?'':tlr20())+roz20();
CH[20]={n:'Bifrost',w:1,e:'n',bg:'#1c5ae8',pb:['#10233f','#0a1226','#04060c','#3d6a96','#7fb0d6'],kt:['#123a6c','#0a1836','#04060e'],lk:['#ff3a1c','#12c850','#1c7af0'],sc:[0,2,3,5,7,10],base:146.83,t:[['v_a',0],['v_p',3]],f:{nu:1,nm:1},card:()=>mandCard(20),
 rules:[
 {stack:1,mute:1,a:'v_f',b:'v_3',wr:'v_1',if:f=>!f.cr,run:lap20('r')},{stack:1,mute:1,a:'v_f',b:'v_b',wr:'v_a',if:f=>f.tr&&!f.cg,run:lap20('g')},{stack:1,mute:1,a:'v_f',b:'v_m',wr:'v_p',if:f=>f.dz&&!f.nm&&!f.cb,run:lap20('b')},
 {stack:1,mute:1,eat:1,a:'v_f',b:'v_a',if:f=>f.cr&&f.cg&&f.cb,run:most20},
 ...[['v_b','v_u','v'],['v_u','v_b','v'],['v_u','v_b','h'],['v_b','v_u','h']].map(([a,b,dir])=>({a,b,dir,mute:1,if:f=>!f.nu&&!f.tr,run:slu20})),
 {a:'v_2',b:'v_a',dir:'h',mute:1,if:f=>f.zr,run:async(a,b)=>{const q=S;await fin20(a,b);if(S===q)await finishM(b.slot)}}],
 steps:[
 {done:f=>f.nf,peel:'v_a',h:'Nad przepaścią wisi ołowiana rama, a w niej trzy puste łuki. Zdejmij ją.'},
 {done:f=>f.cr,plan:()=>toPair('v_f','v_3'),h:'Heimdall widzi na sto mil. Zajrzyj mu w oko, a potem idź w stronę łuny, aż ognisty łuk będzie tak duży jak łuk w ramie.'},
 {done:f=>f.hw,plan:()=>toPeel('v_w'),h:'W oku strażnika widać jesion, a pod nim studnię. Coś w niej leży.'},
 {done:f=>!f.nu||f.tr,plan:()=>rog2('v_u'),h:'Heimdall słyszy, jak rośnie trawa. Przyłóż mu róg do ucha.'},
 {done:f=>f.tr,plan:obok20,h:'Teraz strażnik potrzebuje czegoś, czego warto posłuchać. Na ziemi jest łąka. Postaw ją tuż obok ucha.'},
 {done:f=>f.cg,plan:()=>toPair('v_f','v_b'),h:'Trawa urosła i zrobiła łuk. Połóż na nim ramę.'},
 {done:f=>!f.nm||f.cb,plan:()=>rog2('v_m'),h:'Z rogu można też zatrąbić. Zdejmij go z ucha i podaj Heimdallowi do ust.'},
 {done:f=>f.dz||f.cb,tap:['v_m',()=>0],h:'Róg jest przy ustach. Stuknij go.'},
 {done:f=>f.cb,plan:()=>toPair('v_f','v_m'),h:'Dźwięk rozchodzi się łukiem. Złap go w ramę.'},
 {done:f=>f.zr,plan:()=>toPair('v_f','v_a'),h:'Wszystkie trzy łuki mają już szkło. Zawieś ramę z powrotem nad przepaścią, między ziemią a Asgardem.'},
 {done:f=>f.fin,plan:()=>toPair('v_2','v_a','h'),h:'Róg zbudził też wojsko Surta. Jeźdźcy czekają na drodze, która skręca w prawo. Postaw po tej stronie most.'}]};
V.v_m.peel.joined=V.v_u.peel.joined=async()=>{delete S.f.dz};
