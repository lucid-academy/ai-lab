/* ================= PRACOWNIA: malowanie na wodzie ================= */
/* PR: n = ile razy powtarza się ruch, lu = z lustrem, M = woda, H = poprzednie stany, P = farby, c = wybrana farba (-1: po kolei), i = numer kropli */
const PR={n:12,lu:1,M:null,H:[],P:[],w:'#1a0f5c',c:-1,i:0,D:1,F:1};
/* krople w dowolnych miejscach naraz: C = środki [x,y,…]; pierwsze n/g obrotów każdego miejsca to jeden wycinek wody */
/* środki wszystkich kopii: n obrotów, a przy j = 2 także n odbić względem pionu */
const prKop=o=>{const C=[];for(let j=0;j<o.j;j++)for(let i=0;i<o.n;i++){const c=Math.cos(ebT*i/o.n),s=Math.sin(ebT*i/o.n),x=j?-o.x:o.x;C.push(x*c-o.y*s,x*s+o.y*c)}return C};
/* gęsty wianek rośnie w kilku krokach, żeby sąsiednie krople rozpychały się na boki, a nie nachodziły na siebie */
const prKro=(o,C,u)=>{let m=1e9;for(let i=2;i<C.length;i+=2)m=Math.min(m,Math.hypot(C[i]-C[0],C[i+1]-C[1]));return Math.max(1,Math.min(12,Math.ceil(o.r*o.r*u*6.5/(m*m))))},
 prPch=(C,q,N,b=-1)=>(x,y)=>{for(let k=0;k<N;k++){let c=0,d=0;for(let i=0;i<C.length;i+=2){if(i===b)continue;const e=x-C[i],f=y-C[i+1],s=Math.sqrt(1+q/(e*e+f*f+1e-9))-1;c+=e*s;d+=f*s}x+=c;y+=d}return[x,y]};
ebF.Z=(o,u)=>{const C=prKop(o),N=prKro(o,C,u);return prPch(C,o.r*o.r*u/N,N)};
/* dwa bliźniacze wiry naraz, po obu stronach pionowej osi */
ebF.V=(o,u)=>{const N=14,a=o.f*u/N,w=1/(2*o.l*o.l);return(x,y)=>{for(let i=0;i<N;i++){const b=y-o.y,p=x-o.x,q=x+o.x,s=a*Math.exp(-(p*p+b*b)*w),t=-a*Math.exp(-(q*q+b*b)*w);x+=-b*(s+t);y+=p*s+q*t}return[x,y]}};
/* ciągnięcie szydłem: farba obok niego płynie z nim, a dalej zawraca (przepływ wokół szydła, Jaffer 2017). T = położenia i kierunki [x,y,ex,ey,…], U = długość kroku */
const ebSz=(K,l=20)=>{const R=(l*5.8)**2;return(x,y)=>{for(const{T,U}of K){let dx=0,dy=0;for(let i=0;i<T.length;i+=4){const a=x-T[i],b=y-T[i+1],r2=a*a+b*b;if(r2>R)continue;const r=Math.sqrt(r2)+1e-6,e=T[i+2],f=T[i+3],s=a*e+b*f,t=b*e-a*f,g=U*Math.exp(-r/l),m=g*(1-t*t/(r*l)),w=g*s*t/(r*l);dx+=m*e-w*f;dy+=m*f+w*e}x+=dx;y+=dy}return[x,y]}};
const nwd=(a,b)=>b?nwd(b,a%b):a;
/* woda zapisana w n wycinkach przepisana na g wycinków (g dzieli n) */
const ebWyc=(M,g)=>{const k=M.n/g;if(k===1)return M;const ob=(p,i)=>{const c=Math.cos(ebT*i/M.n),s=Math.sin(ebT*i/M.n);return ebMap(p,(x,y)=>[x*c-y*s,x*s+y*c])};return{n:g,L:M.L.flatMap(q=>{const A=Array.from({length:k},(_,i)=>i?ob(q.p,i):q.p);return q.o?[{c:q.c,o:g>1?1:0,p:A.flat()}]:A.map(p=>({c:q.c,p}))})}};
/* gdzie spadnie kropla: przy samym środku na środek, a tuż obok osi lustra dokładnie na oś */
const prC=(x,y,r)=>{const{n,lu}=PR,R=Math.hypot(x,y);if(n>1&&R<Math.max(13,r*.5))return null;if(!lu)return{x,y,j:1};const h=ebT/n/2,a=Math.atan2(y,x),q=Math.round((a+ebT/4)/h)*h-ebT/4;return Math.abs(a-q)*R<Math.max(9,r*.55)?{x:R*Math.cos(q),y:R*Math.sin(q),j:1}:{x,y,j:2}};
ebN.Z=(o,g)=>{const C=prKop(o),N=prKro(o,C,1),q=o.r*o.r/N,R=ebK(0,0,o.r).map(v=>v/Math.sqrt(N)),z=prPch(C,q,N-1);return Array.from({length:o.j*o.n/g},(_,a)=>{const m=o.n/g,b=((a/m|0)*o.n+a%m)*2,f=prPch(C,q,1,b);return{c:o.c,p:ebMap(ebMap(R,(x,y)=>f(x+C[b],y+C[b+1])),z)}})};
/* farby z obejrzanego wzoru: najżywsze i najbardziej różne od siebie, a do tego jego najjaśniejsza barwa i najciemniejsza na wodę */
/* farby czterech mitologii są od początku, a każda ukończona mandala i każde okno dodaje swoje */
const prL=()=>[0,1,2,3,...GL()];
/* brąz, musztarda i ciemna zieleń, ładne w małym szczególe, na wodzie wyglądają brudno: dostają jaśniejszy, pełny kolor */
const zyw=c=>{const[L,C,H]=hx2(c),h=(H*180/Math.PI+360)%360,j=L<.43||C<.095?0:h>=30&&h<62?.66:h>=62&&h<108?.84:h>=108&&h<158?.7:h>=350||h<30?.55:0;return L<j?ok2([L+(j-L)*.9,Math.min(.3,C*1.3),j===.7?H+(152-h)*.6*Math.PI/180:H]):c};
const FID=new Map(),prF=i=>{const s=i<4?mandala(CH[i].e):FULL[i-4](),f=shf(hue(i)),W={},dod=(m,w)=>(m.match(/#[0-9a-f]{6}\b/gi)||[]).forEach(c=>{c=zyw(f(c).slice(0,7).toLowerCase());W[c]=(W[c]||0)+w}),U={};if(FID.size!==FDEF.size)FDEF.forEach(([id,m])=>FID.set(id,m));dod(s.replace(/url\([^)]*\)/g,''),1);(s.match(/url\(#f_\w+/g)||[]).forEach(u=>U[u.slice(5)]=(U[u.slice(5)]||0)+1);for(const id in U)FID.has(id)&&dod(FID.get(id),U[id]/3);
 const Q=Object.entries(W).map(([c,w])=>{const o=hx2(c);return{c,w:Math.log(2+w),o,v:[o[0]*1.1,o[1]*Math.cos(o[2]),o[1]*Math.sin(o[2])]}}),dis=(a,b)=>Math.hypot(...a.v.map((x,i)=>x-b.v[i])),dis2=(a,b)=>Math.hypot((a[0]-b[0])*1.1,a[1]*Math.cos(a[2])-b[1]*Math.cos(b[2]),a[1]*Math.sin(a[2])-b[1]*Math.sin(b[2])),Z=Q.filter(q=>q.o[0]>.43&&q.o[0]<.93&&q.o[1]>.106),A=[];
 while(A.length<7&&Z.length){let m=0,b=null;Z.forEach(q=>{const d=A.length?Math.min(...A.map(a=>dis(a,q))):q.o[1]*2,x=d*q.w**.35*(.5+q.o[1]*2);if(x>m&&(d>.07||A.length<4)&&!A.includes(q)){m=x;b=q}});if(!b)break;A.push(b)}
 /* gdy wszystkie są z jednej strony koła barw, dochodzi jedna z przeciwnej, żeby pozostałe miały od czego się odbić */
 const sr=Math.atan2(...['sin','cos'].map(f=>A.reduce((s,q)=>s+Math[f](q.o[2]),0)));if(A.length&&A.every(q=>Math.cos(q.o[2]-sr)>-.2)){if(A.length>6)A.pop();const c=ok2([.66,.2,sr+Math.PI]);A.push({c,o:hx2(c)})}
 /* zawsze siedem: gdy wzór ma mniej wyraźnych barw, dochodzą sąsiednie z koła barw */
 for(let i=0,N=A.length||A.push({c:'#ff2e7e',o:hx2('#ff2e7e')});A.length<7;i++){const q=A[i%N],c=zyw(ton(q.c,q.o[0]>.72?-.04:.04,1.15,(i<N?1:-1)*(26+9*(i/N|0))));if(i>40||A.every(a=>dis2(a.o,hx2(c))>.075))A.push({c,o:hx2(c)})}
 const j=Q.filter(q=>q.o[0]>.93).sort((a,b)=>b.w-a.w)[0],c=Q.filter(q=>q.o[0]<.36&&q.o[0]>.14&&q.o[1]>.05).sort((a,b)=>b.w*b.o[1]-a.w*a.o[1])[0],w=c?c.c:'#1a0f5c';
 return{P:[...A.sort((a,b)=>a.o[2]-b.o[2]).map(q=>q.c),j?j.c:'#fff6df'],w:hx2(w)[0]>.31?ton(w,.29-hx2(w)[0]):w}};
/* losowa mandala: tło z wianków, pierścienie, wianek kropel w kroplach i pociągnięcia, od których robią się serca i płatki */
const prLos=(n,P,w,lu=1)=>{const r=(a,b)=>a+Math.random()*(b-a),l=(a,b)=>Math.floor(r(a,b+1)),mies=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=l(0,i);[a[i],a[j]]=[a[j],a[i]]}return a},E=[],L=c=>hx2(c)[0];
 if(n<2&&lu){/* motyl: krople parami po obu stronach osi, pionowy grzebień i dwa bliźniacze wiry */
  mies([...P,...P]).forEach(c=>{for(let i=0;i<7;i++){const os=Math.random()<.14;E.push({k:'Z',n:1,j:os?1:2,x:os?0:r(24,430),y:r(-430,430),r:r(24,52),c})}});const s=r(90,130),wi=(x,y,f,l)=>[{k:'V',x,y,f,l}],g=z=>({k:'g',a:Math.PI/2,z,s,o:0,l:s*.2,h:420}),y=r(-190,-60);
  return[...E,...[[g(r(80,130)),...wi(r(190,250),y,r(4,6.5),r(80,110))],[...wi(r(180,230),-r(150,210),r(4,6),r(70,90)),...wi(r(180,230),r(150,210),-r(4,6),r(70,90))],[g(-r(80,130)),{...g(r(80,130)),o:s/2},...wi(r(180,240),y,-r(3,5),r(90,120))]][l(0,2)]]}
 if(n<2){const g=mies([...P,...P]);g.forEach(c=>{for(let i=0;i<12;i++)E.push({k:'k',x:r(-430,430),y:r(-430,430),r:r(24,54),c})});const s=r(70,120),a=l(0,1)*Math.PI/2,W=[{k:'g',a,z:r(90,140),s,o:0,l:s*.2,h:420},{k:'g',a,z:-r(90,140),s,o:s/2,l:s*.2,h:420}],X=[-1,0,1].flatMap(i=>[-1,0,1].map(j=>({k:'w',x:i*272,y:j*272,f:((i+j)%2?-1:1)*r(4,6.4),l:r(56,74)}))),V=[{k:'w',x:0,y:0,f:r(3,5)*(l(0,1)?1:-1),l:r(130,220)}],T=[{k:'g',a:a+Math.PI/2,z:r(40,70),s:s*.42,o:0,l:s*.09,h:420}];return[...E,...[[...W],[...W,...T],[...W,...V],[...X],[...V],[...W,...X]][l(0,5)]]}
 const K=n<8?2*n:n,C=[...P].sort((a,b)=>L(a)-L(b)),dn=C.slice(0,Math.ceil(C.length*.62)),wn=(m,R,o,...k)=>k.forEach(([c,q])=>E.push({k:'W',m,R,o,r:q,c})),ile=R=>K*Math.max(1,Math.round(2*Math.PI*R/K/80));let pop='';const inna=(A=P)=>{let c;do c=A[l(0,A.length-1)];while(c===pop&&A.length>1);return pop=c};
 [70,162,258,356,456,556].forEach((R,i)=>{const o=(i%2)/2,q=i?r(36,46):r(24,34);wn(ile(R),R,o,[inna(dn),q],...(i?[[inna(dn),q*r(.5,.68)]]:[]))});
 const kol=(q,a,b)=>{for(let i=0;i<q;i++)E.push({k:'k',x:0,y:0,r:Math.round((a+(b-a)*(i/(q-1||1)))*r(.82,1.18)),c:inna()})},gn=(m,R,o,q,z)=>{let s=z;for(let i=0;i<q;i++){wn(m,R,o,[i===q-1&&q>3?w:inna(),s]);s*=r(.55,.78)}};
 kol(l(5,8),r(112,136),r(56,72));const R1=r(172,236),o1=l(0,1)/2;gn(K,R1,o1,l(3,4),r(27,33)*Math.min(1.25,12/K+.15));kol(l(3,5),r(54,66),r(20,34));if(Math.random()<.45){gn(K,r(92,124),.5-o1,l(2,3),r(13,18)*Math.min(1.2,12/K+.1));kol(l(2,3),r(30,40),r(16,22))}
 const do_=(o,m=K)=>({k:'p',m,o,r0:r(100,130),r1:460,z:-r(56,86),l:r(8,11)*Math.min(1.2,14/m)}),na=(o,m=K)=>({k:'p',m,o,r0:r(16,34),r1:474,z:r(76,108),l:r(10,14)*Math.min(1.15,14/m)}),gw={k:'p',m:2*K,o:.5,r0:14,r1:r(150,230),z:r(24,40),l:5.5*Math.min(1,13/K)},f=(l(0,1)?1:-1)*r(.3,.75);
 E.push(...[[do_(o1),na(.5-o1)],[na(o1),do_(.5-o1)],[na(0,2*K),do_(o1)],[do_(o1),na(.5-o1),gw],[na(.5-o1),gw],...(lu?[]:[[{k:'o',r:r(130,260),f,l:r(40,80)},na(o1)],[do_(o1),{k:'o',r:r(90,200),f,l:r(50,90)}],[{k:'o',r:r(150,250),f,l:r(30,60)},do_(o1),na(.5-o1)]])][l(0,lu?4:7)]);return E};
/* ---------- okno pracowni ---------- */
const prKol=c=>c<0?PR.w:PR.P[c&7],PORZ=[5,1,7,3,0,6,2,4];
/* w = 1: klatka ruchu. Gdy klatki przychodzą za wolno, w ruchu płótno ma mniej punktów, a gotowy obraz wraca w pełnej ostrości */
function prRys(M=PR.M,w=0,v=$('#pk')){if(PR.W&&v.id){const q=Math.round(PR.W*(w?PR.r:1)/2)*2;if(v.width!==q)v.width=v.height=q}const g=ebPl(v),k=v.width/812;g.setTransform(1,0,0,1,0,0);if(w&&M.n>3&&prIle(M)*M.n>5e3)ebKli(g,M,PR.w,prKol);else{g.fillStyle=PR.w;g.fillRect(0,0,v.width,v.height);g.setTransform(k,0,0,k,v.width/2,v.height/2);ebRys(g,M,prKol)}
 /* zaokrąglone rogi wycinam z obrazu, bo przycinanie ruchomego płótna stylem spowalnia Firefoksa i Safari */
 if(v.id){const w=v.width,r=22*w/(v.clientWidth||w);g.setTransform(1,0,0,1,0,0);g.globalCompositeOperation='destination-out';g.beginPath();[[0,0,1,1],[w,0,-1,1],[w,w,-1,-1],[0,w,1,-1]].forEach(([x,y,a,b])=>{g.moveTo(x-a,y-b);g.lineTo(x+a*r,y-b);g.lineTo(x+a*r,y);g.arcTo(x,y,x,y+b*r,r);g.lineTo(x-a,y+b*r);g.closePath()});g.fill();g.globalCompositeOperation='source-over'}}
/* co wypłynęło poza obraz, znika, a plama, która zakryła już całą wodę, zostaje samym tłem */
const prSp=M=>{const L=[];for(let i=M.L.length-1;i>=0;i--){const q=M.L[i],p=q.p;let m=1e9,w=0;for(let j=0;j<p.length;j+=2)m=Math.min(m,p[j]*p[j]+p[j+1]*p[j+1]);if(m<36e4){L.push(q);continue}
  if(!q.o&&M.n<2)for(let j=0,k=p.length-2;j<p.length;k=j,j+=2)w+=Math.atan2(p[k]*p[j+1]-p[k+1]*p[j],p[k]*p[j]+p[k+1]*p[j+1]);if(q.o||Math.abs(w)>3){L.push({c:q.c,o:q.o,p:ebK(0,0,640,0,ebT/(q.o?M.n:1))});break}}return{n:M.n,L:L.reverse()}};
const prIle=M=>M.L.reduce((s,q)=>s+q.p.length/2,0);
/* im więcej farby na wodzie (i im wolniejsze urządzenie), tym oszczędniej zapisane są brzegi plam, żeby ruch był płynny */
const prD=()=>PR.D=Math.max(1,Math.min(8,prIle(PR.M)*Math.min(PR.M.n,4)/3e4*PR.F));
/* odnogi cienkie jak włos cofają się od końca: punkt na czubku znika, gdy brzegi po obu jego stronach biegną bliżej siebie niż w */
const prWl=(q,w)=>{const p=q.p,z=[],ww=w*w,ci=(a,b,t,u,c,d)=>{const e=a-t,f=b-u,g=c-t,h=d-u;if(e*g+f*h<=0)return 0;const x=e*h-f*g;return x*x<ww*Math.max(e*e+f*f,g*g+h*h)};
 for(let i=0;i<p.length;i+=2){z.push(p[i],p[i+1]);for(;;){const n=z.length;if(n<6||!ci(z[n-6],z[n-5],z[n-4],z[n-3],z[n-2],z[n-1]))break;z[n-4]=z[n-2];z[n-3]=z[n-1];z.length=n-2}}
 let a=0;if(!q.o)for(;;){const n=z.length;if(n-a<8)break;if(ci(z[n-4],z[n-3],z[n-2],z[n-1],z[a],z[a+1]))z.length=n-2;else if(ci(z[n-2],z[n-1],z[a],z[a+1],z[a+2],z[a+3]))a+=2;else break}return{...q,p:a?z.slice(a):z}};
/* przesunięcie całej wody ruchem f */
const prPrz=(M,f)=>({n:M.n,L:M.L.map(q=>prWl({...q,p:ebX(q,f,M.n,PR.D)},.4*PR.D)).filter(q=>q.o||q.p.length>6)});
const prZap=M=>{PR.H.push(PR.M);if(PR.H.length>60)PR.H.shift();PR.M=prSp(M);prD();prGuz();prStan()};
/* zapis wody: kolejne punkty jako różnice w dziesiątych częściach jednostki, każda w jednym do trzech znaków */
const prKod=M=>M.L.map(q=>{let a=0,b=0,s='';const z=v=>{let u=v<0?-2*v-1:2*v;while(u>44){s+=String.fromCharCode(80+u%45);u=u/45|0}s+=String.fromCharCode(35+u)};for(let i=0;i<q.p.length;i+=2){const x=Math.round(q.p[i]*10),y=Math.round(q.p[i+1]*10);z(x-a);z(y-b);a=x;b=y}return[q.c,q.o?1:0,s]}),
 prOdk=(L,n)=>({n,L:L.map(([c,o,s])=>{const p=[],P=[0,0];let u=0,m=1,k=0;for(let i=0;i<s.length;i++){const d=s.charCodeAt(i)-35;if(d>44){u+=(d-45)*m;m*=45}else{u+=d*m;P[k]+=u&1?-(u+1)/2:u/2;p.push(P[k]/10);k^=1;u=0;m=1}}return{c,o,p}}).filter(q=>q.p.length>1&&q.p.every(isFinite))});
const prStan=()=>{try{localStorage.setItem('cztery-slonca.woda',JSON.stringify({n:PR.n,lu:PR.lu,p:PR.p,m:PR.M.n,L:prKod(PR.M)}))}catch(e){}};
/* przed ruchem o innej symetrii woda dzieli się na większe wycinki */
const prW=(M=PR.M,n=PR.n)=>M.L.length?ebWyc(M,nwd(M.n,n)):{n,L:[]};
const prOp=(M,o)=>{const W=prPrz(M,ebF[o.k](o,1));W.L.push(...ebN(o,M.n));return W};
/* odcinki, którymi szydło (i wszystkie jego kopie) przeszło z a do b; kopie tuż obok siebie nie ciągną farby podwójnie */
const prKr=(a,b,n,lu)=>{const U=Math.hypot(b[0]-a[0],b[1]-a[1]);if(U<.01)return null;const x=(a[0]+b[0])/2,y=(a[1]+b[1])/2,e=(b[0]-a[0])/U,f=(b[1]-a[1])/U,T=[];
 for(let j=0;j<(lu?2:1);j++)for(let i=0;i<n;i++){const t=ebT*i/n,c=Math.cos(t),s=Math.sin(t),z=j?-1:1;/* odbicie względem pionu */T.push(z*x*c-y*s,z*x*s+y*c,z*e*c-f*s,z*e*s+f*c)}
 let P=0;const l=PR.l;for(let i=0;i<T.length;i+=4){const u=x-T[i],v=y-T[i+1],r=Math.hypot(u,v)+1e-6,s=u*T[i+2]+v*T[i+3],t=u*T[i+3]-v*T[i+2],g=Math.exp(-r/l),m=g*(1-t*t/(r*l)),w=g*s*t/(r*l);P+=(m*T[i+2]-w*T[i+3])*e+(m*T[i+3]+w*T[i+2])*f}
 return{T,U:U/Math.max(1,P)}};
const prXY=e=>{const q=$('#pk').getBoundingClientRect();return[(e.clientX-q.left)/q.width*812-406,(e.clientY-q.top)/q.height*812-406]};
const prNast=()=>PR.c<0?PORZ[PR.i%8]:PR.c;
PR.l=21;PR.O=[];
/* nowa kropla w miejscu x,y: rośnie, dopóki trzymasz */
const prR0=()=>PR.n<3?52:PR.n<7?42:PR.n<13?35:29;
function prDol(x,y){prKon();const r=prR0(),q=prC(x,y,r),c=prNast(),n=PR.n;PR.a={o:q?{k:'Z',n,c,j:q.j,x:+q.x.toFixed(1),y:+q.y.toFixed(1)}:{k:'k',n,x:0,y:0,c},M:prW(),t:performance.now(),A:0,h:1,x,y};prPt()}
const prGora=()=>{const a=PR.a,s=PR.s;if(a&&a.h){a.h=0;a.A0=a.A;a.A1=Math.max(a.A,prR0()**2);a.t=performance.now()}if(s)s.h=0;if(a||s)prPt()};
/* dokończ od razu to, co jeszcze trwa */
function prKon(){const a=PR.a,s=PR.s;if(PR.E){PR.E=0;PR.g++;PR.M=prSp(ebRob(PR.O,{n:PR.O[0].n,L:[]},-1));prD();prGuz();prStan();prRys()}if(a){PR.a=null;PR.i++;prZap(prOp(a.M,{...a.o,r:Math.sqrt(a.h?Math.max(a.A,prR0()**2):a.A1)}));prOst()}if(s){PR.s=null;prSk(s)}}
const prSk=s=>{if(s.u){const M=PR.M;PR.M=s.M0;prZap(M)}else PR.M=s.M0;prOst()};
/* po ruchu od razu szybki obraz, a gdy przez chwilę nic się nie dzieje, dokładny */
const prOst=()=>{prRys(PR.M,1);clearTimeout(PR.o);PR.o=setTimeout(()=>{if(!PR.a&&!PR.s&&!PR.E)prRys()},160)};
function prRuch(x,y){const a=PR.a;if(a&&a.h){if(Math.hypot(x-a.x,y-a.y)<a.pr)return;const r=prR0();if(a.A>r*r*.4){PR.a=null;PR.i++;prZap(prOp(a.M,{...a.o,r:Math.sqrt(a.A)}))}else PR.a=null;
  const n=PR.n,s={x:a.x,y:a.y,X:x,Y:y,n,lu:PR.lu,h:1,u:0,M0:PR.M,d:0};PR.M=prW();
  /* zaczęte tuż przy osi lustra, prowadzi się po niej samo: stąd równe serca i płatki */
  if(PR.lu){const t=Math.atan2(a.y,a.x),h=ebT/n/2,b=Math.round((t+ebT/4)/h)*h-ebT/4,R=Math.hypot(a.x,a.y);if(Math.abs(Math.sin(t-b))*R<15||R<24&&n>1){s.b=R<24&&n>1?Math.round((Math.atan2(y,x)+ebT/4)/h)*h-ebT/4:b;const m=a.x*Math.cos(s.b)+a.y*Math.sin(s.b);s.x=m*Math.cos(s.b);s.y=m*Math.sin(s.b)}}PR.s=s}
 const s=PR.s;if(s&&s.h){if(s.b!=null){const c=Math.cos(s.b),d=Math.sin(s.b);if(Math.abs(y*c-x*d)<34){const m=x*c+y*d;s.X=m*c;s.Y=m*d}else s.b=null}if(s.b==null){s.X=x;s.Y=y}prPt()}}
const prTe=t=>{if(PR.t&&t-PR.t<400){PR.dt=PR.dt*.85+(t-PR.t)*.15;if(PR.dt>27){if(PR.r>.6)PR.r-=.15;else if(PR.F<4)PR.F*=1.3;PR.dt=17}}PR.t=t},prPt=()=>{if(!PR.q)PR.q=requestAnimationFrame(prKl)};PR.r=1;PR.dt=17;
function prKl(t){PR.q=0;prTe(t);const a=PR.a,s=PR.s;if(a){const d=performance.now()-a.t;
  if(a.h){if(d>150)a.A=Math.min(14400,(d-150)*prR0()**2/330)}else{const u=Math.min(1,d/230*FAST);a.A=a.A0+(a.A1-a.A0)*(1-(1-u)**2);if(u>=1){prKon();prDz(1);return}}
  if(a.A>.5)prRys(prOp(a.M,{...a.o,r:Math.sqrt(a.A)}),1);return prPt()}
 if(s){const K=[];let x=s.x,y=s.y;for(let i=0;i<PR.k;i++){const u=s.X-x,v=s.Y-y,d=Math.hypot(u,v);if(d<.6)break;const m=Math.min(1,8/d),q=[Math.round((x+u*m)*10)/10,Math.round((y+v*m)*10)/10],k=prKr([x,y],q,s.n,s.lu);if(!k)break;K.push(k);s.u=1;s.d+=Math.min(8,d);[x,y]=q}
  if(K.length){const T0=performance.now();prD();PR.M=prPrz(PR.M,ebSz(K,PR.l));s.x=x;s.y=y;prRys(PR.M,1);const T=performance.now()-T0;PR.k=T>13?Math.max(2,PR.k-1):T<7?Math.min(7,PR.k+1):PR.k;if(s.d>64){s.d=0;prDz(0)}return prPt()}
  PR.t=0;if(!s.h){PR.s=null;prSk(s);return}
  /* szydło dogoniło palec: następna klatka dopiero po jego ruchu */if(PR.r<1)prRys()}}
PR.k=5;PR.g=0;PR.l2=1;
const prDz=k=>{if(!ac)return;const s=PR.s,n=k?PORZ[(PR.i+7)%8]:Math.hypot(s.x,s.y)/70|0;note(dgG(n,k?2:4),0,k?1.5:.5,k?.11:.022)};
/* przyciski: farby, liczba powtórzeń, lustro */
function prGuz(){const n=prNast();$('#pF').innerHTML=`<button data-c="-1" aria-pressed="${PR.c<0}" aria-label="${tr('Farby po kolei')}" style="--k:conic-gradient(${[...PR.P,PR.P[0]].join()})"></button>`+PR.P.map((k,i)=>`<button data-c="${i}" aria-pressed="${PR.c===i}" aria-label="${tr('Farba')} ${i+1}" style="--k:${k}"${i===n?' class="n"':''}></button>`).join('');
 document.querySelectorAll('#pS [data-n]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.n===PR.n));$('#pM').setAttribute('aria-pressed',!!PR.lu);$('#pU').disabled=!PR.H.length;$('#pO').disabled=$('#pZ').disabled=!(PR.M.L.length||PR.E);$('#pH').hidden=!!(PR.M.L.length||PR.E)}
function prPal(i,z){const v=$('#pk');if(z&&PR.M.L.length&&!galRm()){const o=document.createElement('canvas');o.width=v.width;o.height=v.height;o.getContext('2d').drawImage(v,0,0);o.className='pd';v.after(o);o.animate([{opacity:1},{opacity:0}],{duration:520,easing:'ease'}).onfinish=()=>o.remove()}
 PR.p=i;const f=prF(i);PR.P=f.P;PR.w=f.w;$('#pN').textContent=tr('Farby')+': '+tr(CH[i].n);$('#pra').style.background=cardT(CH[i]);prGuz();prRys()}
async function prLosuj(){prKon();const n=PR.n,g=++PR.g,W=new Map(PR.P.map((c,i)=>[c,i])),O=prLos(n,PR.P,PR.w,PR.lu).map(o=>({...o,n,...(o.c?{c:W.has(o.c)?W.get(o.c):-1}:{})})),M0={n,L:[]};
 PR.H.push(PR.M);PR.O=O;PR.E=1;if(galRm())return prKon();prGuz();
 let t=0,kr=0;const E=O.map(o=>{const d='kWZ'.includes(o.k)?300:620,e={o,t,d};kr=Math.max(kr,t+d);t+=d===300?(n<2?16:62):d;return e}),j=E.findIndex(e=>e.d>300);if(j>0){const x=E[j-1].t+300-E[j].t;for(let k=j;k<E.length;k++)E[k].t+=x}
 const Z=await ebGraj(M0,E,-1,(M,t)=>{prTe(performance.now());prRys(M,1)},i=>{if(ac){const o=O[i];'kWZ'.includes(o.k)?i%(n<2?7:2)||note(dgG(o.c+1),0,1.1,.06):noise(.6,300,1500,.02)}},()=>PR.g===g&&$('#pra').open);if(!Z||PR.g!==g||!PR.E)return;PR.E=0;PR.M=prSp(Z);prD();prGuz();prStan();prRys()}
function prWym(){const w=Math.round($('#pk').clientWidth*Math.min(devicePixelRatio||1,2));if(w&&PR.W!==w){PR.W=w;prRys()}}
/* i = z którego obrazu wziąć farby; bez i (z menu) zostają ostatnio używane */
function prac(i){const d=$('#pra'),s=store.get('woda');PR.z=i==null?'#mMal':'#gM';i=[i,PR.p,s&&s.p,24].find(v=>prL().includes(v))??0;
 if(!PR.M){PR.M={n:12,L:[]};if(s&&s.m>0&&[1,4,6,8,12,16].includes(s.n))try{const M=prOdk(s.L,s.m);PR.M=M;PR.n=s.n;PR.lu=s.lu?1:0}catch(e){}prD()}
 d.showModal();$('#gal').style.visibility='hidden';PR.r=PR.F=1;PR.dt=17;PR.t=0;prWym();prPal(i)}
function prBoot(){const v=$('#pk'),d=$('#pra');let id=null;
 $('#gM').onclick=()=>{audioOn();prac(gAl.i)};$('#mMal').onclick=()=>{audioOn();prac()};
 const go=k=>{const L=prL();prKon();prPal(L[(L.indexOf(PR.p)+k+L.length)%L.length],1);prStan();sfx('in')};$('#pL').onclick=()=>go(-1);$('#pR').onclick=()=>go(1);
 $('#pF').onclick=e=>{const b=e.target.closest('button');if(b){PR.c=+b.dataset.c;prGuz();$(`#pF [data-c="${PR.c}"]`).focus()}};
 $('#pS').onclick=e=>{const b=e.target.closest('button');if(!b)return;prKon();if(b.id==='pM')PR.lu=PR.lu?0:1;else{/* bez powtórzeń maluje się zwykle bez lustra; można je włączyć i malować motyle */const n=+b.dataset.n;if(n<2&&PR.n>1){PR.l2=PR.lu;PR.lu=0}else if(n>1&&PR.n<2)PR.lu=PR.l2;PR.n=n}prGuz();prStan()};
 $('#pU').onclick=()=>{prKon();const h=PR.H.pop();if(h){PR.M=h;prD();prGuz();prStan();prRys()}};
 $('#pO').onclick=()=>{prKon();PR.H.push(PR.M);PR.M={n:PR.n,L:[]};PR.i=0;PR.r=PR.F=1;prD();prGuz();prStan();prRys()};
 $('#pX').onclick=()=>{audioOn();prLosuj()};
 $('#pZ').onclick=()=>{prKon();const b=$('#pZ'),o=document.createElement('canvas');o.width=o.height=2400;prRys(PR.M,0,o);galZap(o,tr('moj obraz'),b,tr('Zapisz obraz'))};
 v.onpointerdown=e=>{if(e.button||id!==null)return;e.preventDefault();v.focus({preventScroll:true});audioOn();id=e.pointerId;v.setPointerCapture(id);const[x,y]=prXY(e);prDol(x,y);PR.a.pr=(e.pointerType==='mouse'?4:8)*812/v.clientWidth};
 v.onpointermove=e=>{if(e.pointerId===id)prRuch(...prXY(e))};
 v.onpointerup=v.onpointercancel=v.onlostpointercapture=e=>{if(e.pointerId!==id)return;id=null;prGora()};
 const C=$('#pC'),kr=()=>{C.style.left=(PR.x+406)/8.12+'%';C.style.top=(PR.y+406)/8.12+'%'};PR.x=0;PR.y=-150;let kl=0;
 v.onkeydown=e=>{const D={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[e.key],sp=e.key===' '||e.key==='Enter';if(!D&&!sp)return;e.preventDefault();e.stopPropagation();audioOn();C.hidden=false;
  if(sp){if(!kl&&!e.repeat){kl=1;prDol(PR.x,PR.y);PR.a.pr=1}}else{const x=Math.max(-396,Math.min(396,PR.x+D[0]*15)),y=Math.max(-396,Math.min(396,PR.y+D[1]*15));if(e.shiftKey){if(!PR.s||!PR.s.h){prDol(PR.x,PR.y);PR.a.pr=0}prRuch(x,y)}else if(PR.s)prGora();PR.x=x;PR.y=y}kr()};
 v.onkeyup=e=>{if(kl&&(e.key===' '||e.key==='Enter')){kl=0;prGora()}else if(e.key==='Shift'&&PR.s)prGora()};v.onblur=()=>{C.hidden=true;if(kl||PR.s&&id===null){kl=0;prGora()}};v.addEventListener('pointerdown',()=>C.hidden=true);
 d.addEventListener('close',()=>{prKon();id=null;$('#gal').style.visibility='';$(PR.z).focus()});addEventListener('resize',()=>d.open&&prWym());addEventListener('pagehide',()=>d.open&&prKon())}
