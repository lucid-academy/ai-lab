/* ================= FARBY NA WODZIE =================
   Marmurkowanie: nowa kropla rozpycha to, co już pływa, a grzebień, wir i promienie ciągną farbę za sobą.
   Przesunięcia liczę wzorami z pracy „Mathematical Marbling” (Lu, Jaffer i inni, 2012). Środek obrazu to 0,0.
   Woda = {n: ile razy wzór powtarza się w koło, L: plamy od najstarszej}. Plama: c = barwa, p = brzeg [x,y,x,y…], o = 1, gdy to pierścień
   dookoła środka, zapisany jako jeden wycinek. Przy n > 1 liczy się tylko wycinek, a reszta to jego obroty. */
const ebE=u=>u<=0?0:u>=1?1:u*u*(3-2*u),ebT=2*Math.PI;
/* ruch jednego punktu: o = czynność, u = jaka jej część już się odbyła */
const ebF={
 k:(o,u)=>{const q=o.r*o.r*u;return(x,y)=>{const a=x-o.x,b=y-o.y,s=Math.sqrt(1+q/(a*a+b*b+1e-9));return[o.x+a*s,o.y+b*s]}},
 /* wianek: m jednakowych kropli naraz, w odległości R od środka */
 W:(o,u,b)=>{const q=o.r*o.r*u,X=[],Y=[];for(let i=0;i<o.m;i++){const a=ebT*(i+(o.o||0))/o.m;X.push(o.R*Math.cos(a));Y.push(o.R*Math.sin(a))}return(x,y)=>{let c=0,d=0;for(let i=0;i<o.m;i++){if(i===b)continue;const e=x-X[i],f=y-Y[i],s=Math.sqrt(1+q/(e*e+f*f+1e-9))-1;c+=e*s;d+=f*s}return[x+c,y+d]}},
 g:(o,u)=>{const c=Math.cos(o.a||0),s=Math.sin(o.a||0),H=o.h||320,B=o.b||110,m=o.z<0?-1:1,w=(2*H+B)*u-H;return(x,y)=>{const f=ebE((w-m*(x*c+y*s))/B);if(!f)return[x,y];const q=y*c-x*s-(o.o||0),e=o.z*f*Math.exp(-Math.abs(o.s?q-o.s*Math.round(q/o.s):q)/o.l);return[x+c*e,y+s*e]}},
 w:(o,u)=>(x,y)=>{const a=x-(o.x||0),b=y-(o.y||0),t=o.f*u*Math.exp(-(a*a+b*b)/(2*o.l*o.l)),c=Math.cos(t),s=Math.sin(t);return[(o.x||0)+a*c-b*s,(o.y||0)+a*s+b*c]},
 o:(o,u)=>(x,y)=>{const t=o.f*u*Math.exp(-Math.abs(Math.hypot(x,y)-o.r)/o.l),c=Math.cos(t),s=Math.sin(t);return[x*c-y*s,x*s+y*c]},
 p:(o,u)=>{const N=20,k=ebT/o.m,A=o.q||(o.r1-o.r0)*.4+8;return(x,y)=>{let r=Math.hypot(x,y);if(r<1e-6)return[x,y];const t=Math.atan2(y,x),d=t-(o.o||0)*k,j=Math.abs(Math.sin(d-k*Math.round(d/k))),r9=r;for(let i=0;i<N;i++){const f=Math.min(1,u*N-i);if(f<=0)break;r+=o.z/N*f*ebE((r-o.r0)/A)*(1-ebE((r-o.r1)/A))*Math.exp(-r*j/o.l)}return[x*r/r9,y*r/r9]}}};
const ebK=(x,y,r,a=0,b=ebT)=>{const n=Math.max(8,Math.ceil(Math.max(24,Math.min(260,r*2.2))*(b-a)/ebT)),p=[];for(let i=0;i<n;i++){const t=a+(b-a)*i/n;p.push(x+r*Math.cos(t),y+r*Math.sin(t))}return p};
/* co przybywa po tej czynności: jedna kropla albo wianek (tylko w pierwszym wycinku) */
const ebN=(o,n,u=1)=>{if(o.k==='Z')return ebN.Z(o,n);const r=o.r*Math.sqrt(u);if(o.k==='k')return[n>1&&!o.x&&!o.y?{c:o.c,o:1,p:ebK(0,0,r,0,ebT/n)}:{c:o.c,p:ebK(o.x,o.y,r)}];if(o.k!=='W')return[];
 return Array.from({length:o.m/n},(_,i)=>{const a=ebT*(i+(o.o||0))/o.m,f=ebF.W(o,u,i),p=ebK(o.R*Math.cos(a),o.R*Math.sin(a),r),z=[];for(let j=0;j<p.length;j+=2)z.push(...f(p[j],p[j+1]));return{c:o.c,p:z}})};
/* brzeg z punktami dołożonymi tam, gdzie ruch f go rozciągnie; w wycinku ostatni odcinek łączy się z następnym wycinkiem */
const ebG=(q,f,L,n)=>{const p=q.p,z=[],N=p.length,k=q.o?ebT/n:0,c=Math.cos(k),s=Math.sin(k);let x=p[0],y=p[1],[u,v]=f(x,y),lu=1e9,lv=1e9;for(let i=2;i<=N;i+=2){if(Math.hypot(u-lu,v-lv)>L*.16||i===2){z.push(x,y);lu=u;lv=v}const e=i<N,X=e?p[i]:p[0]*c-p[1]*s,Y=e?p[i+1]:p[0]*s+p[1]*c,[U,V]=f(X,Y),m=Math.min(24,Math.ceil(Math.hypot(U-u,V-v)/L));for(let j=1;j<m;j++)z.push(x+(X-x)*j/m,y+(Y-y)*j/m);if(m>1){lu=lv=1e9}x=X;y=Y;u=U;v=V}return z};
/* przesuń brzeg: punkty zostają gęste tam, gdzie linia po ruchu się wygina, a na prostych odcinkach znikają (h = ile razy grubiej niż zwykle) */
const ebX=(q,f,n,h=1)=>{const p=q.p,N=p.length,k=q.o?ebT/n:0,c=Math.cos(k),s=Math.sin(k),z=[],[u0,v0]=f(p[0],p[1]),t=.4*h,d=.18*h;z.push(u0,v0);let x=p[0],y=p[1],u=u0,v=v0,b=null;
 const daj=(U,V)=>{if(b){const X=z[z.length-2],Y=z[z.length-1],e=U-X,g=V-Y,l=Math.hypot(e,g);if(l>26||Math.abs((b[0]-X)*g-(b[1]-Y)*e)>d*(l||1e-9)||(b[0]-X)*e+(b[1]-Y)*g<0||(b[0]-U)*e+(b[1]-V)*g>0)z.push(b[0],b[1])}b=[U,V]},
  dz=(x,y,u,v,X,Y,U,V,g)=>{const L=Math.hypot(U-u,V-v);if(L>1.2&&g<7){const a=(x+X)/2,b=(y+Y)/2,[m,w]=f(a,b);if(L>30||Math.hypot(m-(u+U)/2,w-(v+V)/2)>t){dz(x,y,u,v,a,b,m,w,g+1);dz(a,b,m,w,X,Y,U,V,g+1);return}}daj(U,V)};
 for(let i=2;i<=N;i+=2){const e=i<N,X=e?p[i]:p[0]*c-p[1]*s,Y=e?p[i+1]:p[0]*s+p[1]*c,[U,V]=e?f(X,Y):[u0*c-v0*s,u0*s+v0*c];dz(x,y,u,v,X,Y,U,V,0);x=X;y=Y;u=U;v=V}return z};
/* to samo przed ruchem: brzeg z punktami dołożonymi tylko tam, gdzie ruch f go wygnie */
const ebGa=(q,f,n,h=1)=>{const p=q.p,z=[],N=p.length,k=q.o?ebT/n:0,c=Math.cos(k),s=Math.sin(k),t=.45*h,dz=(x,y,u,v,X,Y,U,V,g)=>{const L=Math.hypot(U-u,V-v);if(L<2||g>6)return;const a=(x+X)/2,b=(y+Y)/2,[m,w]=f(a,b);if(L>30||Math.hypot(m-(u+U)/2,w-(v+V)/2)>t){dz(x,y,u,v,a,b,m,w,g+1);z.push(a,b);dz(a,b,m,w,X,Y,U,V,g+1)}};
 let x=p[0],y=p[1],[u,v]=f(x,y);const u0=u,v0=v;for(let i=2;i<=N;i+=2){z.push(x,y);const e=i<N,X=e?p[i]:p[0]*c-p[1]*s,Y=e?p[i+1]:p[0]*s+p[1]*c,[U,V]=e?f(X,Y):[u0*c-v0*s,u0*s+v0*c];dz(x,y,u,v,X,Y,U,V,0);x=X;y=Y;u=U;v=V}return z};
/* cała woda bez zbędnych punktów */
const ebCz=(M,h=1)=>({n:M.n,L:M.L.map(q=>({...q,p:ebX(q,(x,y)=>[x,y],M.n,h)}))});
const ebMap=(p,f)=>{const z=new Array(p.length);for(let i=0;i<p.length;i+=2){const[u,v]=f(p[i],p[i+1]);z[i]=u;z[i+1]=v}return z};
/* L = co ile punkt na brzegu; L < 0: punkty tylko tam, gdzie są potrzebne, z dokładnością -L */
const ebRob=(O,M={n:1,L:[]},L=5)=>O.reduce((M,o)=>{const f=ebF[o.k](o,1);return{n:M.n,L:[...M.L.map(q=>({...q,p:L<0?ebX(q,f,M.n,-L):ebMap(ebG(q,f,L,M.n),f)})),...ebN(o,M.n)]}},M);
/* mniej punktów tam, gdzie brzeg jest prawie prosty (Ramer, Douglas, Peucker) */
const ebU=(p,e)=>{const n=p.length/2;if(n<4)return p;const k=new Uint8Array(n);k[0]=k[n-1]=1;const T=[[0,n-1]];if(Math.hypot(p[0]-p[2*n-2],p[1]-p[2*n-1])<e*4){const m=n>>1;k[m]=1;T[0]=[0,m];T.push([m,n-1])}while(T.length){const[a,b]=T.pop(),x=p[2*a],y=p[2*a+1],c=p[2*b]-x,d=p[2*b+1]-y,l=Math.hypot(c,d)||1e-9;let w=0,j=0;for(let i=a+1;i<b;i++){const h=Math.abs((p[2*i]-x)*d-(p[2*i+1]-y)*c)/l;if(h>w){w=h;j=i}}if(w>e){k[j]=1;T.push([a,j],[j,b])}}const z=[];for(let i=0;i<n;i++)if(k[i])z.push(p[2*i],p[2*i+1]);return z};
/* cały brzeg pierścienia z obróconych wycinków */
const ebP=(q,n)=>{if(!q.o||n<2)return q.p;const z=[];for(let i=0;i<n;i++){const c=Math.cos(ebT*i/n),s=Math.sin(ebT*i/n);for(let j=0;j<q.p.length;j+=2)z.push(q.p[j]*c-q.p[j+1]*s,q.p[j]*s+q.p[j+1]*c)}return z};
const ebD=p=>{let a=Math.round(p[0]*10),b=Math.round(p[1]*10),s='M'+a/10+','+b/10+'l';for(let i=2;i<p.length;i+=2){const x=Math.round(p[i]*10),y=Math.round(p[i+1]*10);if(x===a&&y===b)continue;s+=(i>2?' ':'')+(x-a)/10+','+(y-b)/10;a=x;b=y}return s+'z'};
const ebSvg=(M,e=.18)=>M.L.map(q=>{const u={...q,p:ebU(q.p,e)};if(M.n<2||q.o)return`<path d="${ebD(ebP(u,M.n))}" fill="${q.c}"/>`;return`<path d="${Array.from({length:M.n},(_,i)=>{const c=Math.cos(ebT*i/M.n),s=Math.sin(ebT*i/M.n);return ebD(ebMap(u.p,(x,y)=>[x*c-y*s,x*s+y*c]))}).join('')}" fill="${q.c}"/>`}).join('');
/* Firefox i Safari szybciej wypełniają tak złożone kształty na zwykłym płótnie niż na przyspieszanym */
const ebPl=v=>v.getContext('2d',{willReadFrequently:WKT||CSS.supports('-moz-appearance','none')});
/* to samo na płótnie, klatka po klatce */
const ebRys=(g,M,k)=>M.L.forEach(q=>{const n=q.o?1:M.n,p=ebP(q,M.n);if(p.length<6)return;g.fillStyle=k?k(q.c):q.c;g.beginPath();for(let k=0;k<n;k++){const c=Math.cos(ebT*k/n),s=Math.sin(ebT*k/n);g.moveTo(p[0]*c-p[1]*s,p[0]*s+p[1]*c);for(let i=2;i<p.length;i+=2)g.lineTo(p[i]*c-p[i+1]*s,p[i]*s+p[i+1]*c);g.closePath()}g.fill()});
/* szybki obraz wody w ruchu: przy n powtórzeniach maluje się jeden klin, a całość to jego odbitki obrócone wokół środka.
   Do klina trafiają tylko te kopie plam, które w niego wchodzą. Płótno g ma pokazywać kwadrat 812 na 812 */
const ebKR=new Map(),ebKw=n=>{let q=ebKR.get(n);if(!q){const h=ebT/n/2;let X=0,Y=0;for(let i=0;i<n;i++)for(let j=-24;j<=24;j++){const d=j/24*h,a=2*h*i+d,R=406/Math.max(Math.abs(Math.cos(a)),Math.abs(Math.sin(a)));X=Math.max(X,R*Math.cos(d));Y=Math.max(Y,R*Math.abs(Math.sin(d)))}ebKR.set(n,q=[X+3,Y+3])}return q};
let ebKc=null;
const ebKli=(g,M,tlo,kol)=>{const n=M.n,k=ebT/n,h=k/2,W=g.canvas.width,s=W/812,[X,Y]=ebKw(n),x0=9,w=Math.ceil(X*s)+x0,H=Math.ceil(Y*s),c=ebKc||(ebKc=document.createElement('canvas'));if(c.width<w||c.height<2*H){c.width=Math.max(w,c.width);c.height=Math.max(2*H,c.height)}
 const q=ebPl(c),e=2.5/s,ck=Math.cos(k),sk=Math.sin(k);q.setTransform(1,0,0,1,0,0);q.fillStyle=tlo;q.fillRect(0,0,w,2*H);q.setTransform(s,0,0,s,x0,H);
 for(const m of M.L){const p=m.p,N=p.length;let b=Math.atan2(p[1],p[0]),a0=b,a1=b,r=1e9;for(let i=2;i<N+(m.o?2:0);i+=2){const x=i<N?p[i]:p[0]*ck-p[1]*sk,y=i<N?p[i+1]:p[0]*sk+p[1]*ck;let d=Math.atan2(y,x)-b;d-=ebT*Math.round(d/ebT);b+=d;if(b<a0)a0=b;else if(b>a1)a1=b;const R=x*x+y*y;if(R<r)r=R}
  r=Math.sqrt(r);const u=r>e?Math.asin(e/r):9;let i0=Math.ceil((-h-u-a1)/k),i1=Math.floor((h+u-a0)/k);const cala=i1-i0+1>=n||m.o&&r<12/s;if(cala){i0=0;i1=n-1}if(i1<i0)continue;
  q.fillStyle=kol?kol(m.c):m.c;q.beginPath();for(let i=i0;i<=i1;i++){const C=Math.cos(k*i),S=Math.sin(k*i);if(!m.o||i===i0)q.moveTo(p[0]*C-p[1]*S,p[0]*S+p[1]*C);else q.lineTo(p[0]*C-p[1]*S,p[0]*S+p[1]*C);for(let j=2;j<N;j+=2)q.lineTo(p[j]*C-p[j+1]*S,p[j]*S+p[j+1]*C);if(!m.o)q.closePath()}
  if(m.o){if(!cala){const C=Math.cos(k*(i1+1)),S=Math.sin(k*(i1+1));q.lineTo(p[0]*C-p[1]*S,p[0]*S+p[1]*C);q.lineTo(-11/s,0)}q.closePath()}q.fill()}
 const P=g.createPattern(c,'no-repeat'),x1=x0-.8/Math.sin(h),L=(w-x1)*Math.tan(h);for(let i=0;i<n;i++){const C=Math.cos(k*i),S=Math.sin(k*i);g.setTransform(C,S,-S,C,W/2,W/2);g.translate(-x0,-H);g.fillStyle=P;g.beginPath();g.moveTo(x1,H);g.lineTo(w,H-L);g.lineTo(w,H+L);g.closePath();g.fill()}g.setTransform(1,0,0,1,0,0)};
/* czynność w toku: rysunek dla kolejnych u od 0 do 1 */
const ebRuch=(M,o,L=5)=>{const f=ebF[o.k](o,1),Q=M.L.map(q=>({...q,p:L<0?ebGa(q,f,M.n,-L):ebG(q,f,L,M.n)}));
 if(o.k==='p'){/* promienie: punkt jedzie tylko wzdłuż swojego promienia, więc zapisuję, jak daleko jest po każdym z 12 etapów */
  const K=12,H=Array.from({length:K+1},(_,i)=>ebF.p(o,i/K)),T=Q.map(q=>{const p=q.p,t=new Float32Array(p.length/2*(K+1));for(let i=0,j=0;i<p.length;i+=2)for(let k=0;k<=K;k++){const v=H[k](p[i],p[i+1]),a=Math.hypot(p[i],p[i+1])||1;t[j++]=Math.hypot(v[0],v[1])/a}return t});
  return u=>{const w=Math.min(K-1e-6,Math.max(0,u*K)),k=w|0,m=w-k;return{n:M.n,L:Q.map((q,a)=>{const p=q.p,t=T[a],z=new Array(p.length);for(let i=0,j=k;i<p.length;i+=2,j+=K+1){const s=t[j]+(t[j+1]-t[j])*m;z[i]=p[i]*s;z[i+1]=p[i+1]*s}return{...q,p:z}})}}}
 return u=>{const h=ebF[o.k](o,u);return{n:M.n,L:[...Q.map(q=>({...q,p:ebMap(q.p,h)})),...(u>0?ebN(o,M.n,u):[])]}}};
/* pokaz: czynności E=[{o, t: kiedy, d: jak długo}] jedna po drugiej na wodzie M; rys(woda,ms) rysuje klatkę, on(i) = początek czynności i */
const ebGraj=(M,E,L,rys,on,ok)=>new Promise(res=>{let i=0,R=null,b=0;const t0=performance.now(),f=()=>{if(ok&&!ok())return res(null);const t=(performance.now()-t0)*FAST;
 while(i<E.length&&t>=E[i].t+E[i].d){if(b<=i){on&&on(i);b=i+1}M=R?R(1):ebRob([E[i].o],M,L);if(R&&L<0)M=ebCz(M,-L);R=null;i++}
 let N=M;for(let j=i;j<E.length&&t>E[j].t;j++){const o=E[j].o,u=(t-E[j].t)/E[j].d;if(b<=j){on&&on(j);b=j+1}
  if('kWZ'.includes(o.k)){const h=ebF[o.k](o,u);N={n:N.n,L:[...N.L.map(q=>({...q,p:ebMap(q.p,h)})),...ebN(o,N.n,u)]}}else{if(j>i)break;R=R||ebRuch(M,o,L);N=R(ebE(u))}}
 rys(N,t);i<E.length?requestAnimationFrame(f):res(M)};requestAnimationFrame(f)});
