/* ================= INTRO: krótki film z prawdziwych obrazków gry ================= */
/* Kamera wlatuje w kolejne słońca, a potem widać po jednym ruchu z każdego trybu. Obrazki są raz zamieniane na bitmapy i rysowane na płótnie,
   więc film idzie płynnie także na telefonie. Każda klatka zależy tylko od czasu, dzięki temu obraz nie rozjeżdża się z muzyką. */
const IN={n:0,b:{}};
const inC=w=>{const c=document.createElement('canvas');c.width=c.height=w;return c};
/* rysunek SVG zamieniony na bitmapę */
async function inB(s,vb,w){const[d,b]=solo(s,'i'+ ++IN.n+'-'),q=document.createElement('template'),m=new Image(),c=inC(w);q.innerHTML=`<svg viewBox="${vb}" width="${w}" height="${w}"><defs>${d}</defs>${b}</svg>`;
 await new Promise((ok,er)=>{m.onload=ok;m.onerror=er;m.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(new XMLSerializer().serializeToString(q.content.firstChild))});c.getContext('2d').drawImage(m,0,0,w,w);return c}
const inR=(x,a,b,w,h,r)=>{x.beginPath();x.moveTo(a+r,b);x.arcTo(a+w,b,a+w,b+h,r);x.arcTo(a+w,b+h,a,b+h,r);x.arcTo(a,b+h,a,b,r);x.arcTo(a,b,a+w,b,r);x.closePath()};
/* kafel z gotowym cieniem: margines dookoła ma .1 boku */
const inK=(m,cut)=>{const n=m.width,p=n*.1,c=inC(n*1.2),x=c.getContext('2d');x.shadowColor=cut?'#000a':'#0009';x.shadowBlur=n*.045;x.shadowOffsetY=n*.02;if(cut)x.drawImage(m,p,p);else{x.fillStyle='#000';inR(x,p,p,n,n,n*.01);x.fill();x.shadowColor='#0000';x.clip();x.drawImage(m,p,p)}return c};
const inE=(u,a=0,b=1)=>{u=Math.min(1,Math.max(0,(u-a)/(b-a)));return u*u*(3-2*u)},inM=(a,b,u)=>a+(b-a)*u,inA=(t,a,b,z=.3)=>Math.min(inE(t,a,a+z),1-inE(t,b-z,b));
/* rozkład filmu w sekundach. Loty: [chwila, który obraz wypełnia ekran, prędkość]; między lotami kamera prawie stoi. Sceny: a, b, c, d to początki, a za–zd mówią,
   ile razy wolniej biegnie w nich czas; s to skok do studni, k koniec. Podpisy: [od, do, tekst, klasa]; „du” to nagłówek przed wyliczeniem, „ci” ciemne litery */
const IT={nur:[[0,0,.02],[4,.08,.05],[7.800,.95,.05],[9.400,1.030,.05],[13.200,1.950,.05],[14.800,2.030,.05],[19.200,2.950,.05],[20.800,3.030,.05],[25,3.950,.05],[26.600,4.030,.05],[31.400,5,0]],
 a:33.900,za:1.95,s:42.100,b:48.500,zb:1.9,tun:[[53.500,0,.03],[54.100,.03,.05],[57.300,.96,.05],[58.300,1.010,.05],[61.500,2,0]],c:61.500,zc:1.9,d:68.800,zd:1.600,k:74.700,
 pod:[[.9,4.7,'Cztery mitologie','du'],[6.800,10.600,'Grecka'],[12.200,16,'Nordycka'],[18.100,22,'Majów i Azteków'],[23.900,28,'Japońska'],[31,33.900,'Trzy tryby gry','du'],[34.500,42.500,'Opowieść'],[49.200,60.300,'Mandale'],[62.200,66.600,'Witraże']],
 /* chwile, które przy wyłączonych animacjach zastępują film nieruchomymi obrazami */
 sta:[2.500,8.600,14,20,25.800,32.300,38.300,41.900,50.400,53.900,57.900,62.600,65.800,68.600,73.700]};
/* każdy lot rozpędza się i zwalnia łagodnie, a po drodze leci równo: dzięki temu nigdzie nie przyspiesza ponad miarę */
const inLot=K=>K.flatMap((k,i)=>{if(!i)return[k];const[a,p,v]=K[i-1],[b,q,w]=k,T=b-a,V=(q-p-.1*T*(v+w))/(.8*T);return q-p<.2?[k]:[[a+.2*T,p+(v+V)*.1*T,V],[b-.2*T,q-(V+w)*.1*T,V],k]}),
 inRow=(t,a,b,r=.2)=>{const u=Math.min(1,Math.max(0,(t-a)/(b-a))),g=y=>r*(y**3-y**4/2);return(u<r?g(u/r):u>1-r?1-r-g((1-u)/r):u-r/2)/(1-r)};
IT.nuL=inLot(IT.nur);IT.tuL=inLot(IT.tun);
/* położenie między kluczami: krzywa, która zwalnia przy każdym obrazie */
const inP=(K,t)=>{if(t<=K[0][0])return K[0][1];for(let i=1;i<K.length;i++){const[a,p,v]=K[i-1],[b,q,w]=K[i];if(t<b){const h=b-a,u=(t-a)/h,U=u*u,Q=U*u;return p*(2*Q-3*U+1)+v*h*(Q-2*U+u)+q*(3*U-2*Q)+w*h*(Q-U)}}return K.at(-1)[1]};

/* ---------- obrazki ---------- */
const inNoc=()=>R(0,0,400,400,gr('#7a2ad0','#4a1ba6','#26107a','#120a4a'))+ros('g',200,200,260,'#ffd98a',.13,1.2)+ros('j',200,200,150,'#ff9ad0',.16,1.1)+C(200,200,150,'url(#glow)')+stars(77,170,'#fff')+rep(9,i=>{const[x,y]=pm(118+i%3*26,i*40+14);return star(200+x,200+y,5+i%3*2,'#ffe9b0')});
const inKol=()=>ringSun()+C(0,0,336,'none',`stroke="${INK}" stroke-width="22"`)+C(0,0,336,'none','stroke="#ffd23a" stroke-width="13"')+rot(48,()=>C(0,-336,3.6,'#a8145a'));
const inPola=c=>[0,1,2,3].map(s=>G(`translate(${bp(s,0,0)})`,`<rect x="1" y="1" width="398" height="398" rx="5" fill="none" stroke="${c.k[3]}" stroke-width="2.400" stroke-dasharray="9 7" opacity=".8"/>`+ros(c.e,200,200,172,c.k[4],.38,1.6)+ros(c.e,200,200,70,c.k[4],.3,1.6))).join('');
/* [rysunek, wycinek, rozmiar 0–3, kafel z cieniem] */
const inSpis=()=>{const f={at:'n'},T=(v,g={},cut)=>[V[v].draw(g,{}),'0 0 400 400',1,cut?2:1],M=k=>[FULL[k](0,undefined,1),'-406 -406 812 812',3],B='0 0 400 400',Q='-104 -104 208 208';
 return{noc:[inNoc(),B,3],ks:[inKol(),'-500 -500 1000 1000',2],g:[GATE.g(),B,3],sg:[SUN.g(),Q,2],n:[GATE.n(),B,3],sn:[SUN.n(),Q,2],a:[GATE.a(),B,3],sa:[SUN.a(),Q,2],j:[GATE.j(),B,3],sj:[SUN.j(),Q,2],
 p1:[inPola(IN.c1),'0 0 812 812',2],k0:T('n_rune',f),k1:T('n_ship',f),k2:T('n_ship',{...f,ship:1,sail:1}),f0:T('n_fjord',f),f1:T('n_fjord',{...f,ship:1}),ok:[ship('#8a5a30',nN,nBo),'-130 -150 260 260',0],stu:[wellArt(f),B,2],
 p2:[inPola(IN.c2),'0 0 812 812',2],kw:T('s_core',{open:1,seed:1}),wi:T('s_wr',{open:1,seed:1},1),m1:M(1),m2:M(20),
 p3:[inPola(IN.c3),'0 0 812 812',2],ka:T('d_k'),sz:T('d_sr',{},1),kr:T('d_kr'),m5:M(15),
 fin:[`<circle r="620" fill="url(#glow)"/>${ringSun()}${quad()}`,'-500 -500 1000 1000',2]}};

/* ---------- klocki filmu; środek układu jest na środku ekranu ---------- */
const inD=(x,k,s)=>IN.b[k]&&x.drawImage(IN.b[k],-s/2,-s/2,s,s);
/* obrazy siedzące jeden w drugim: h to promień otworu względem połowy boku, s i r to pierścień dookoła niego */
function inT(x,L,p,t,z){const D=IN.D,i=Math.min(Math.floor(p),L.length-1),q=(j,s,n)=>{const l=L[j];if(l.f){x.save();x.scale(s/D,s/D);l.f(x,t);return x.restore()}
  x.save();if(l.z)x.rotate(l.z*z);inD(x,l.b,s);x.restore();const r=s/2*l.h;
  if(r>1.2&&n<3&&j+1<L.length){x.save();x.beginPath();x.arc(0,0,r,0,7);x.clip();q(j+1,2*r,n+1);const g=x.createRadialGradient(0,0,r*.72,0,0,r);g.addColorStop(0,'#0a043000');g.addColorStop(1,'#0a0430b0');x.fillStyle=g;x.fillRect(-r,-r,2*r,2*r);x.restore();if(!l.s){x.beginPath();x.arc(0,0,r,0,7);x.lineWidth=r*.05;x.strokeStyle='#ffd23a';x.stroke()}}
  /* pierścień, przez który kamera właśnie przelatuje, blednie: na wąskim ekranie jego drobne wzory migałyby przy brzegach */
  if(l.s){const m=Math.min(IN.W,IN.H);x.save();x.globalAlpha*=1-.72*inE(r,.4*m,.66*m);x.rotate((l.o||.25)*z);inD(x,l.s,s*l.r);x.restore()}};
 q(i,D*(L[i].h||1)**-(p-i),0)}
/* plansza w barwach poziomu, a na niej kafle we współrzędnych gry (0–812) */
function inPl(x,c,fn){const D=IN.D,m=Math.min(IN.W,IN.H),g=x.createRadialGradient(0,IN.O,0,0,IN.O,1.2*m);[0,.517,1].forEach((o,i)=>g.addColorStop(o,c.k[i]));x.fillStyle=g;x.fillRect(-D/2-2,-D/2-2,D+4,D+4);x.save();x.translate(0,IN.O);x.scale(IN.B/812,IN.B/812);x.translate(-406,-406);x.drawImage(IN.b[c.p],0,0,812,812);fn();x.restore()}
const inF=(x,k,X,Y,s=1)=>{x.save();x.translate(X+200,Y+200);x.scale(s,s);x.drawImage(IN.b[k],-240,-240,480,480);x.restore()};
/* wejście w szczegół r obrazka a, pod którym jest obrazek b */
function inZ(x,a,b,r,e,X,Y){const k=400/Math.max(r[2],r[3]),q=k**e,w=(q-1)/(k-1),cx=r[0]+r[2]/2,cy=r[1]+r[3]/2;x.save();x.translate(X,Y);inR(x,0,0,400,400,4);x.clip();x.save();x.translate((200-cx*k)*w,(200-cy*k)*w);x.scale(q,q);x.drawImage(IN.b[a],-40,-40,480,480);x.globalAlpha=inE(e,.25,.8);x.translate(cx,cy);x.scale(1/k,1/k);x.drawImage(IN.b[b],-240,-240,480,480);x.restore();x.restore()}
/* dłoń: czubek palca w punkcie (X,Y); n to nacisk */
const DLON='M-7,4 C-7,-6 7,-6 7,4 V30 C9,26 19,27 19,35 C22,31 31,32 31,41 C34,38 42,40 42,48 V66 C42,84 32,94 14,94 C0,94 -8,88 -15,77 L-31,52 C-36,44 -27,37 -20,43 L-7,55Z';
const inH=(x,X,Y,n,a)=>{if(a<=0)return;x.save();x.globalAlpha=a;x.translate(X,Y);if(n>0&&n<1){x.strokeStyle='#fff6d0';x.lineWidth=6*(1-n*.4);x.globalAlpha=a*(1-n)*.9;x.beginPath();x.arc(0,0,14+46*n,0,7);x.stroke();x.globalAlpha=a}x.scale(1.2,1.2);x.lineJoin='round';const p=IN.dl||(IN.dl=new Path2D(DLON));x.shadowColor='#0007';x.shadowBlur=14;x.shadowOffsetY=6;x.fillStyle='#fffaf0';x.fill(p);x.shadowColor='#0000';x.lineWidth=4.5;x.strokeStyle='#2a1458';x.stroke(p);x.restore()};
/* kamera wpada w studnię leżącą na planszy w (X,Y); z ukosa widać ją jako elipsę, więc po drodze robi się okrągła. W wodzie jest już scena b */
function inW(x,a,b,X,Y,e,t){const D=IN.D,k=IN.B/812,X0=(X-406)*k,Y0=(Y-406)*k+IN.O,r0=32*k,Q=D/2/r0,q=Q**e,w=(q-1)/(Q-1),cx=X0*(1-w),cy=Y0*(1-w),m=inM(.68,1,inE(e,.1,.75)),g=inE(e,.02,.16);x.save();x.translate(cx,cy);x.scale(q,q);x.translate(-X0,-Y0);a();x.restore();
 x.save();x.translate(cx,cy);x.scale(1,m);x.globalAlpha=g;inD(x,'stu',r0*q*400/130);x.beginPath();x.arc(0,0,r0*q,0,7);x.clip();x.scale(1,1/m);x.globalAlpha=inE(e,.08,.34);x.scale(r0*q/D*2,r0*q/D*2);b(x,t);x.restore()}
/* obraz k wyrasta z kafla (X,Y) na cały ekran: okrągły, bo wzory są okrągłe */
function inBl(x,k,X,Y,e){if(e<=0)return;const q=IN.B/812,s0=400*q,s=s0*(IN.D/s0)**e,w=(s-s0)/(IN.D-s0);x.save();x.translate((X+200-406)*q*(1-w),((Y+200-406)*q+IN.O)*(1-w));x.beginPath();x.arc(0,0,s*.5,0,7);x.clip();x.globalAlpha=inE(e,0,.2);inD(x,k,s);const g=x.createRadialGradient(0,0,0,0,0,s/2);g.addColorStop(0,`rgba(255,240,190,${(.4*inA(e,0,.8,.3)).toFixed(3)})`);g.addColorStop(1,'rgba(255,236,160,0)');x.fillStyle=g;x.fillRect(-s/2,-s/2,s,s);x.restore()}

/* ---------- sceny ---------- */
const inS=(x,k,X,Y,s,a)=>{x.save();x.translate(X,Y);x.rotate(a);x.scale(s,s);x.drawImage(IN.b[k],-130,-150,260,260);x.restore()};
/* Opowieść: wejście w kamień, fiord dosunięty do okrętu, okręt odpływa z kamienia */
function in1(x,t){const u=(t-IT.a)/IT.za,c=IN.c1,z=inE(u,.72,1.35),d=inE(u,1.8,2.5),o=inE(u,2.75,4.15),lf=inA(u,1.7,2.6,.12);
 inPl(x,c,()=>{z<=0?inF(x,'k0',412,0):z<1?inZ(x,'k0','k1',[118,180,165,125],z,412,0):inF(x,u>2.7?'k2':'k1',412,0);
  if(u>2.45&&u<3.25){x.fillStyle='#ffd968';x.globalAlpha=inA(u,2.45,3.25,.3);x.fillRect(400,0,12,400);x.globalAlpha=1}
  inF(x,o>=1?'f1':'f0',0,412*(1-d),1+.035*lf);
  if(u>2.7&&o<1)inS(x,'ok',inM(617,262,o),inM(284,290,o)+Math.sin(u*5)*3,inM(1.35,.8,o),Math.sin(u*4)*.03);
  const h=inE(u,1.35,1.72);inH(x,inM(616,204,h),u<1.75?inM(246,612,h):inM(612,200,d),u<1.35?inE(u,.58,.95):inE(u,1.7,1.95),inA(u,.2,2.85,.22))})}
/* Mandale: wieniec na kwiat, a z kafla wyrasta cała mandala */
function in2(x,t){const u=(t-IT.b)/IT.zb,d=inE(u,.45,1.25),lf=inA(u,.36,1.36,.12);inPl(x,IN.c2,()=>{inF(x,'kw',412,0);inF(x,'wi',412*d,412*(1-d),1+.035*lf);inH(x,inM(200,612,d),inM(690,278,d),inE(u,.32,.6),inA(u,.05,1.5,.2))});
 inBl(x,'m1',412,0,inRow(u,1.3,2.6))}
/* Witraże: przez czerwone szkło z trzech rysunków zostaje jeden */
function in3(x,t){const u=(t-IT.c)/IT.zc,d=inE(u,.55,1.6),lf=inA(u,.4,1.75,.14);inPl(x,IN.c3,()=>{const q=412*(1-d),k=1+.03*lf;if(u<2.02){/* szkło tylko mnoży barwy, więc na ciemnej planszy świeci od spodu, tak jak w grze */const o=(r,...c)=>{const g=x.createRadialGradient(q+200,q+200,0,q+200,q+200,r);c.forEach(([s,l])=>g.addColorStop(s,l));x.fillStyle=g;x.beginPath();x.arc(q+200,q+200,r,0,7);x.fill()};x.globalAlpha=1-inE(u,1.5,1.9);o(250*k,[.55,'#f0163a80'],[.75,'#f0163a30'],[1,'#f0163a00']);x.globalAlpha=1;o(160*k,[.4,'#ffffff'],[1,'#ffeeda'])}
 const j=inE(u,1.72,2.02);if(j<1){inF(x,'ka',0,0);x.save();x.globalCompositeOperation='multiply';inF(x,'sz',q,q,k);x.restore()}if(j){x.globalAlpha=j;inF(x,'kr',0,0);x.globalAlpha=1}inH(x,inM(612,200,d),inM(650,238,d),inE(u,.42,.7),inA(u,.12,2,.2))});
 inBl(x,'m5',0,0,inRow(u,2.45,3.7))}
/* Tytuł: cztery światy zjeżdżają się pod jedno słońce */
function in4(x,t){const u=(t-IT.d)/IT.zd,D=IN.D,g=x.createRadialGradient(0,IN.H*.62,0,0,IN.H*.62,1.25*Math.max(IN.W,IN.H));['#c2420f','#b81f55','#7d1789','#3a1a96','#171056'].forEach((c,i)=>g.addColorStop([0,.24,.46,.7,1][i],c));x.fillStyle=g;x.fillRect(-D,-D,2*D,2*D);
 x.save();x.translate(0,IN.Y);x.scale(IN.T/812,IN.T/812);[...'gnja'].forEach((k,s)=>{const a=inE(u,.05+s*.08,.95+s*.08),z=(1-a)*810,[X,Y]=bp(s,0,0);x.save();x.translate(-406+(s%2?z:-z),-406+(s>1?z:-z));x.globalAlpha=Math.min(1,a*2.5);inR(x,X,Y,400,400,12);x.clip();x.drawImage(IN.b[k],X,Y,400,400);x.restore()});
 const e=inE(u,.7,1.6);if(e>0){x.rotate(-1.1*(1-e)+u*.08);x.globalAlpha=Math.min(1,e*3);inD(x,'fin',650*e+.1)}x.restore()}

/* ---------- jedna klatka: t to czas filmu, zg to czas od otwarcia, więc słońce kręci się także przed startem ---------- */
function inKl(t,zg=t){const x=IN.x,{W,H,q}=IN;x.setTransform(q,0,0,q,W*q/2,H*q/2);x.globalAlpha=1;
 if(t<IT.s)inT(x,IN.L1,inP(IT.nuL,t),t,zg);else if(t<IT.b)inW(x,()=>in1(x,t),in2,84,354,inRow(t,IT.s,IT.b),t);else if(t<IT.tun[0][0])in2(x,t);
 else if(t<IT.c)inT(x,IN.L2,inP(IT.tuL,t),t,t-IT.tun[0][0]);else if(t<IT.d)in3(x,t);else in4(x,t);
 /* ostatnia rozeta powoli rozpływa się w obrazie tytułowym; w całym filmie nic nie błyska */
 const f=t<IT.d?0:1-inE(t,IT.d,IT.d+1.8);if(f>0){x.globalAlpha=f;inD(x,'m5',IN.D);x.globalAlpha=1}
 const p=IT.pod.find(([a,b])=>t>=a&&t<b),P=IN.p,z=inE(t,IT.d+2.4,IT.d+3.8);P.style.opacity=p?inA(t,p[0],p[1],.7):0;if(p&&P.textContent!==tr(p[2])){P.textContent=tr(p[2]);P.className='ip '+(p[3]||'')}IN.h.style.opacity=z;IN.h.style.transform=`translate(-50%,${(18*(1-z)).toFixed(1)}px)`}
function inRo(){const W=IN.W=innerWidth,H=IN.H=innerHeight,q=IN.q=Math.min(devicePixelRatio||1,2,Math.sqrt(2.6e6/(W*H)))*(IN.k||1),v=IN.v;v.width=W*q;v.height=H*q;IN.D=Math.hypot(W,H)*1.01;
 /* B, O: bok planszy i jej przesunięcie w górę, żeby zmieścił się podpis; T, Y: to samo dla obrazu tytułowego */
 IN.B=Math.min(W*.95,H*.76);IN.O=-H*.05;IN.T=Math.min(W*.8,H*.56);IN.Y=-H*.11;IN.h.style.top=H/2+IN.Y+IN.T/2+Math.min(W,H)*.035+'px';/* słońce na bramie: tyle, ile zajmują płatki */IN.g.style.width=IN.g.style.height=IN.D*.35*.96+'px'}
/* wszystkie bitmapy; między jedną a drugą przeglądarka dostaje chwilę na narysowanie ekranu */
async function inLad(){const K=(ch,p)=>({k:tloC(CH[ch]),e:CH[ch].e,p});IN.c1=K(1,'p1');IN.c2=K(5,'p2');IN.c3=K(19,'p3');const keep=S;S={f:{},t:[]};let Q;try{Q=inSpis()}finally{S=keep}
 const px=IN.D*IN.q,w=[260,Math.min(720,Math.max(420,IN.B*IN.q*.5)),Math.min(900,px*.62),Math.min(Math.min(IN.W,IN.H)<600?1440:1700,px)].map(Math.round);
 for(const k in Q){if(IN.off)return;const[s,vb,z,t]=Q[k],b=await inB(s,vb,w[z]);if(IN.off)return;IN.b[k]=t?inK(b,t>1):b;/* w środku japońskiego słońca jest lustro: film pokazuje w nim planszę */if(k==='sj'){const x=b.getContext('2d'),r=b.width/2;x.globalCompositeOperation='destination-out';x.beginPath();x.arc(r,r,r*32/104,0,7);x.fill()}/* brama może się pokazać, gdy widać już dwa pierwsze światy */if(k==='sn')IN.gt=1;await new Promise(r=>setTimeout(r))}}
/* kolejność obrazów w obu lotach; pierścień słońca przylega do otworu, przez który widać następny obraz */
const inO=(b,s,r,o,z)=>({b,s,r,h:o*2*r,o:z});
IN.L1=[inO('noc','ks',.35,.325,.06),inO('g','sg',.33,72/208,-.07),inO('n','sn',.33,68/208,.07),inO('a','sa',.33,62.5/208,-.07),inO('j','sj',.42,32/208,.07),{f:in1}];
IN.L2=[{b:'m1',h:.26,z:.05},{b:'m2',h:.26,z:-.05},{f:in3}];

/* ---------- muzyka filmu: wszystko w D, a instrumenty zmieniają się razem ze światami ---------- */
/* [chwila, co zagrać, 1 dla efektu]; muzykę zamawia się z małym wyprzedzeniem i funkcja dostaje, za ile sekund ma zabrzmieć */
const nD=(s,o=1)=>146.83*o*2**(s/12),inGl=(s,o,d,g)=>[[1,1],[2,.34],[3.01,.1]].forEach(([m,x],i)=>pad(nD(s)*m,o+i*.04,d,g*x,d*.3,d*.5));
const inMu=(()=>{const M=[],m=(t,f)=>M.push([t,f]),e=(t,f)=>M.push([t,f,1]),ly={d:3,b:.4},ko={d:2.8,b:.72,p:.12},lo={d:3.600,b:.24},mel=(t,s,l,g,o)=>s.forEach((n,i)=>m(t+i*l,z=>pluck(nD(n),z,g,o))),
  /* melodia z rytmem: pary [dźwięk, ile razy trwa dłużej niż q] */nut=(t,q,A,f)=>A.reduce((t,[s,l])=>(m(t,o=>f(nD(s),o)),t+l*q),t),
  /* przylot do kolejnego świata i lot między światami */P=i=>IT.nur[2*i+2][0]-.5,lot=i=>e(IT.nur[2*i+1][0]-.1,()=>noise(4,180,850,.042));
 /* Muzyka świata wchodzi, kiedy jego obraz robi się wyraźny w pierścieniu, około dwóch sekund przed przylotem, i gra, aż to samo stanie się z następnym.
    Na wejście są prawdziwe dawne melodie z tych stron. Pod spodem przez cały lot trzyma się cichy podkład, więc nie zapada cisza */
 const mo=(t,l,K,f)=>{m(t,o=>{pad(nD(-12),o,l+1.600,.026,1.200,2);pad(nD(-5),o+.4,l+1,.015,1.200,2)});K.forEach((s,i)=>m(t+.35+i*(l-.5)/K.length,o=>f(nD(s),o)))};
 /* noc: lira wznosi się powoli */
 m(.05,o=>{pad(nD(-12),o,10,.034,2,3);pad(nD(-5),o+.8,9,.018,2,3);bowl(nD(0),o+.1,.05)});mel(.6,[0,7,12,14,15,19,21,24],.42,.12,ly);[0,1,2,3,4].forEach(lot);
 /* Grecja: lira. Na wejście pierwszy wers pieśni ze steli Seikilosa („Dopóki żyjesz, lśnij”), najstarszej zachowanej w całości */
 const g=P(0);nut(g-2.400,.2,[[17,1],[24,2],[24,3],[21,1],[22,1],[24,1],[22,3]],(f,o)=>pluck(f,o,.11,ly));mel(g-2.400,[0,5],1.200,.08,ly);
 m(g,o=>[-12,0,7,12,19].forEach((s,i)=>pluck(nD(s),o+i*.08,.12,ly)));mel(g+.9,[21,19,17,15,14,12,7,0],.36,.12,ly);
 /* Północ: róg, wiatr i niska lira, a na niej „Śnił mi się sen tej nocy” z Codex Runicus, melodia zapisana około 1300 roku obok tekstu w runach */
 const n=P(1)-1.800;m(n,o=>{horn(nD(0),o,3.800,.045);horn(nD(7),o+1.900,3.600,.036);hiss(o,5.800,430,.03,.8)});
 nut(n+.6,.26,[[3,2],[7,1],[5,2],[7,1],[3,2],[2,1],[0,2],[3,1],[7,1],[7,1],[7,1],[7,2],[3,1],[0,1]],(f,o)=>{pluck(f,o,.15,lo);pluck(f*2,o+.01,.045,ly)});mel(n+.6,[-12,-5,-12,-12],1.560,.13,lo);
 /* Majowie i Aztekowie: bęben szczelinowy, grzechotka i okaryna */
 const w=P(2)-1.720;/* „toko ti toko ti”: takimi sylabami zapisano w XVI wieku bęben przy azteckich pieśniach. Rytm to jedno z możliwych odczytań. Bęben i okaryna mają cichą oktawę wyżej, bo mały głośnik telefonu nie oddaje niskich dźwięków */
 [...'xxy.xxy.xxy.xxy.xxy.y.y.'].forEach((c,i)=>m(w+i*.215,o=>{const v=Math.min(1,.7+i*.06);if(c!=='.')[1,2].forEach(k=>wood(nD(c==='x'?0:3,k),o,.15*v/k));if(i%4===2)hiss(o,.09,6200,.036*v,1.2);if(i%4===0)skin(62,o,.17*v)}));
 const ok=(f,o,l,g)=>[1,2].forEach(k=>blow(f*k,o,l*.94,g/k**1.5,{k:.07,br:.12,sc:.97}));[[w+.86,[[15,2],[12,3.500]],.052],[w+2.580,[[12,2],[15,2],[17,2],[19,6]],.058]].forEach(([t,A,g])=>A.reduce((t,[s,l])=>(m(t,o=>ok(nD(s),o,l*.215,g)),t+l*.215),t));
 /* Japonia: koto i flet */
 const j=P(3);/* na wejście początek „Sakury”: miejska melodia z epoki Edo, od 1888 roku w zbiorze dla początkujących na koto */nut(j-2.400,.3,[[17,1],[17,1],[19,2],[17,1],[17,1],[19,2]],(f,o)=>pluck(f,o,.155,ko));mel(j-2.400,[5,0],1.200,.09,ko);
 [24,20,19,17,13,12].reduce((t,s,i)=>(m(t,o=>pluck(nD(s),o,.14,ko)),t+.44-i*.03),j);m(j+2.400,o=>{pluck(nD(-12),o,.18,{...ko,d:4});blow(nD(19),o+.1,2.600,.042,{k:.25,br:.45,sc:.93,v:.012})});
 const F=i=>IT.nur[2*i+1][0],T=i=>IT.nur[2*i+2][0]-F(i);[1,2,3].forEach(i=>mo(F(i)+.3,T(i)-.5,[]));mo(F(4)+.9,T(4)-1,[13,12,8,7],(f,o)=>pluck(f,o,.09,ko));mo(IT.s+.3,5.800,[12,16,19,24,19,28],(f,o)=>kal(f,o,.035));
 /* trzy tryby i opowieść; A przelicza czas sceny na czas filmu */
 const a=IT.nur[10][0],A=u=>IT.a+u*IT.za;m(a-.2,o=>{bowl(nD(0),o,.065);pad(nD(-12),o,12,.03,1.500,3);pad(nD(-5),o+.6,11,.017,1.500,3)});mel(a+.3,[12,19,24],.5,.09,ly);
 e(A(.72),()=>noise(1.300,300,1100,.07));e(A(1.780),()=>sfx('lift'));e(A(2.450),()=>sfx('move'));m(A(2.500),o=>[0,7,12,19,24].forEach((s,i)=>pluck(nD(s),o+i*.1,.12,ly)));
 mel(A(2.950),[19,22,24,22,19,17,19],.34,.095,ly);m(A(2.800),o=>{horn(nD(-12),o,3,.036);hiss(o,3.400,480,.036,.6)});e(IT.s,()=>noise(6.200,190,900,.05));
 /* Mandale: misa, kalimba i spokojne akordy, po jednym na wzór */
 const B=u=>IT.b+u*IT.zb;m(B(.03),o=>{bowl(nD(0),o,.07);kal(nD(12),o+.2,.05);kal(nD(19),o+.6,.05)});e(B(.42),()=>sfx('lift'));e(B(1.200),()=>sfx('move'));m(B(1.260),o=>bowl(nD(7),o,.06));[12,16,19,24,28,31,36].forEach((s,i)=>m(B(1.340)+i*.24,o=>kal(nD(s),o,.06)));
 [[0,7,12,16,19,24,19,16],[5,12,17,21,24,29,24,21]].forEach((K,k)=>{const t=IT.tun[2*k+(k?0:1)][0],l=.5;m(t,o=>{bowl(nD(K[0]),o,.055);pad(nD(K[0]-12),o,l*10,.028,.8,1.500)});K.forEach((s,i)=>m(t+i*l,o=>kal(nD(s+12),o,.05+.005*k)))});[1,3].forEach(i=>e(IT.tun[i][0],()=>noise(2.800,220,900,.035)));
 /* Witraże: szklana harmonijka i pozytywka */
 const c=IT.c,C=u=>c+u*IT.zc;m(c,o=>[0,7,16,21].forEach((s,i)=>inGl(s,o+i*.3,6,.028-.004*i)));[24,31,28,33].forEach((s,i)=>m(c+.7+i*.55,o=>mbox(nD(s),o,.04)));e(C(.5),()=>sfx('lift'));e(C(1.650),()=>sfx('tick'));m(C(1.900),o=>[12,19,24].forEach((s,i)=>mbox(nD(s),o+i*.16,.045)));
 [12,16,19,21,24,28,31,33].forEach((s,i)=>m(C(2.450)+i*.22,o=>mbox(nD(s),o,.032+.003*i)));
 /* tytuł: wszystkie instrumenty naraz, ale spokojnie */
 const d=IT.d;m(d+.1,o=>{skin(62,o,.18);[-12,-5,0,4,7,12,16,19].forEach((s,i)=>pluck(nD(s),o+.05+i*.11,.12,i%2?ko:ly));horn(nD(-12),o,4.500,.04);horn(nD(-5),o+.4,4,.027);pad(nD(-12),o,8,.034,.8,3.500)});[12,16,19,24].forEach((s,i)=>m(d+1.500+i*.2,o=>{pluck(nD(s),o,.11,ko);wood(nD(s-12),o,.05)}));
 m(d+2.700,o=>{bowl(nD(0),o,.075);bowl(nD(12),o,.036);skin(62,o,.15);[0,4,7,12].forEach(s=>pad(nD(s),o,5.500,.019,.7,3.500));[24,28,31,36,40].forEach((s,i)=>mbox(nD(s),o+i*.2,.04));blow(nD(19),o+.5,2.800,.036,{k:.25,br:.3,sc:.96})});
 return M.sort((x,y)=>x[0]-y[0])})();

/* ---------- brama i odtwarzanie ---------- */
/* oddaje warstwę z ostatnią klatką: zdejmuje ją ten, kto otwiera następny ekran. od=1 pomija bramę, bo dźwięk jest już odblokowany */
async function intro(od){if(IN.e)return null;IN.off=IN.gt=0;IN.k=1;IN.b={};IN.mu=1;clearTimeout(mt);if(ac)musOff();const rm=galRm(),e=IN.e=document.createElement('div'),q=s=>e.querySelector(s);e.id='int';
 e.innerHTML='<canvas aria-hidden="true"></canvas><p class="ip"></p><h1></h1><button class="ig"><span></span></button><button class="sec"></button>'+(od?'':jezP());
 document.body.append(e);IN.v=q('canvas');IN.x=IN.v.getContext('2d');IN.p=q('.ip');IN.h=q('h1');IN.g=q('.ig');(IN.jz=()=>{IN.h.textContent=tr('Cztery Słońca');IN.g.setAttribute('aria-label',tr('Dotknij słońca, żeby zacząć'));q('.ig span').textContent=tr('Dotknij słońca');q('.sec').textContent=tr('Pomiń')})();inRo();const z0=performance.now(),b=q('.ig');let t0=0,dn,hd=0,k=0,st=-1,bu=null;
 const kon=new Promise(r=>dn=r),ro=()=>inRo(),kl=v=>{if(v.key==='Escape')IN.stop();else if((v.key==='Enter'||v.key===' ')&&!t0&&!e.contains(document.activeElement)){v.preventDefault();b.click()}},vi=()=>{if(document.hidden)hd=performance.now();else if(hd){if(t0)t0+=performance.now()-hd;hd=0}};IN.stop=()=>{if(!IN.off){IN.off=1;dn()}};
 /* nieruchome obrazy przechodzące jeden w drugi, gdy ktoś wyłączył animacje */
 const sto=t=>{const n=Math.min(IT.sta.length-1,t/3|0),u=t-n*3;if(n!==st){st=n;bu=bu||document.createElement('canvas');bu.width=IN.v.width;bu.height=IN.v.height;bu.getContext('2d').drawImage(IN.v,0,0)}inKl(IT.sta[n],0);if(u<1){const x=IN.x;x.setTransform(1,0,0,1,0,0);x.globalAlpha=1-u;x.drawImage(bu,0,0);x.globalAlpha=1}return t>=IT.sta.length*3};
 const gra=t=>{if(!ac||ac.state!=='running')return;while(k<inMu.length&&inMu[k][0]<t+(inMu[k][2]?0:.5)){const[c,f,s]=inMu[k++];if(c>t-.25&&(s||!G0.nomus)&&!G0.mute)f(Math.max(.02,c-t))}};
 let pn=0,wo=0;const pet=()=>{if(IN.off)return;const n=performance.now(),t=t0?Math.max(0,(n-t0)/1000):0;/* na słabym sprzęcie film schodzi z ostrości, żeby nie gubić klatek */if(t>.3){wo=n-pn>34?wo+Math.min(4,(n-pn)/34):Math.max(0,wo-1);if(wo>12&&IN.k>.5){IN.k*=.72;wo=0;inRo()}}pn=n;try{if(rm&&t0){if(sto(t))return IN.stop()}else{if(t>=IT.k)return IN.stop();if(IN.gt){inKl(t,rm?0:(n-z0)/1000);e.classList.add('jest')}if(t0&&!rm)gra(t)}}catch(x){return IN.stop()}requestAnimationFrame(pet)};
 q('.sec').onclick=()=>IN.stop();addEventListener('resize',ro);addEventListener('keydown',kl);document.addEventListener('visibilitychange',vi);
 b.onclick=async()=>{b.disabled=true;audioOn();e.classList.add('gra');q('.jez')?.remove();q('.sec').focus({preventScroll:true});await IN.go;if(!IN.off)t0=performance.now()+(od?350:0)};
 IN.go=inLad().catch(()=>IN.stop());requestAnimationFrame(pet);if(od)b.click();
 await kon;const cal=t0&&(performance.now()-t0)/1000>=IT.k-.1;removeEventListener('resize',ro);removeEventListener('keydown',kl);document.removeEventListener('visibilitychange',vi);
 /* pominięty film cichnie od razu, a po obejrzanym muzyka wybrzmiewa */
 if(ac){if(!cal)musOff();mt=setTimeout(tick,cal?2600:900)}IN.mu=0;IN.jz=null;Object.values(IN.b).forEach(c=>{c.width=c.height=0});IN.b={};IN.e=null;return e}
