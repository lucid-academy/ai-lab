/* ================= MUZYKA ================= */
/* każdy świat ma własne instrumenty; dźwięk powstaje na żywo, bez plików */
let mb=null,mz=null,mch=null,rv=null,nsB=null;const KSB=new Map(),rnd=(a,b)=>a+Math.random()*(b-a),one=a=>a[Math.random()*a.length|0],luck=p=>Math.random()<p;
/* stopień gamy z przechodzeniem przez oktawy */
const dg=(i,o=1)=>{const c=S?lv():CH[0],s=c.sc.filter(x=>x<12),n=s.length;return c.base*o*2**(Math.floor(i/n)+s[((i%n)+n)%n]/12)};
/* pogłos: sala o czasie wybrzmiewania około dwóch sekund; mz to głośność całej muzyki razem z pogłosem */
function hall(){const sr=ac.sampleRate,n=sr*2.6|0,b=ac.createBuffer(2,n,sr),w=ac.createGain();for(let c=0;c<2;c++){const x=b.getChannelData(c);let p=0;for(let i=0;i<n;i++){const k=i/n;p+=(.85-.72*k)*(Math.random()*2-1-p);x[i]=p*(1-k)**2.6*Math.min(i/(sr*.012),1)}}rv=ac.createConvolver();rv.buffer=b;w.gain.value=.55;mz=ac.createGain();mz.gain.value=muzG();mz.connect(mg);rv.connect(w);w.connect(mz);
 nsB=ac.createBuffer(1,sr*2,sr);const y=nsB.getChannelData(0);for(let i=0;i<y.length;i++)y[i]=Math.random()*2-1}
/* szyna muzyki: przy zmianie poziomu poprzedni utwór cichnie */
function bus(){const k=S?S.ch:-1;if(mb&&k===mch)return mb;if(mb){const o=mb,n=ac.currentTime;o.gain.setValueAtTime(1,n);o.gain.linearRampToValueAtTime(0,n+1.8);setTimeout(()=>o.disconnect(),2600);KSB.clear()}mch=k;mb=ac.createGain();mb.connect(mz);mb.connect(rv);return mb}
/* szarpana struna (Karplus–Strong): b jasność, d długość, p miejsce szarpnięcia */
function pluck(f,t,g,{d=2.4,b=.45,p=.2}={}){const sr=ac.sampleRate,key=[Math.round(f*4),d,b].join();let z=KSB.get(key);if(!z){const N=Math.max(4,Math.floor(sr/f-.5)),L=sr*d|0,y=new Float32Array(L),r=new Float32Array(N+1),m=Math.max(1,N*p|0),rho=10**(-2.2/(f*d)),e=sr*.12|0;let l=0,s=0,mx=0;for(let i=0;i<=N;i++){l+=b*(Math.random()*2-1-l);r[i]=l}for(let i=0;i<=N;i++)s+=y[i]=r[i]-.7*r[(i-m+N+1)%(N+1)];s/=N+1;for(let i=0;i<=N;i++)y[i]-=s;for(let i=N+1;i<L;i++)y[i]=rho*.5*(y[i-N]+y[i-N-1]);for(const v of y)if(Math.abs(v)>mx)mx=Math.abs(v);for(let i=0;i<L;i++)y[i]*=Math.min(i/50,1)*Math.min((L-i)/e,1)/mx;const B=ac.createBuffer(1,L,sr);B.copyToChannel(y,0);z=[B,f*(N+.5)/sr];KSB.set(key,z)}
 const s=ac.createBufferSource(),a=ac.createGain();s.buffer=z[0];s.playbackRate.value=z[1];a.gain.value=g;s.connect(a);a.connect(bus());s.start(ac.currentTime+t)}
/* ton z szybkim atakiem i zanikaniem oraz ton, który narasta i opada */
function hit(f,t,d,g,at=.012,to){const o=ac.createOscillator(),a=ac.createGain(),n=ac.currentTime+t;o.frequency.setValueAtTime(f,n);if(to)o.frequency.exponentialRampToValueAtTime(to,n+d);a.gain.setValueAtTime(0,n);a.gain.linearRampToValueAtTime(g,n+at);a.gain.exponentialRampToValueAtTime(.0002,n+d);o.connect(a);a.connect(bus());o.start(n);o.stop(n+d+.05)}
function pad(f,t,d,g,at=d*.4,re=d*.4){const n=ac.currentTime+t,a=ac.createGain();a.gain.setValueAtTime(0,n);a.gain.linearRampToValueAtTime(g,n+at);a.gain.setValueAtTime(g,n+d-re);a.gain.linearRampToValueAtTime(0,n+d);a.connect(bus());[1,1.003].forEach(k=>{const o=ac.createOscillator();o.frequency.value=f*k;o.connect(a);o.start(n);o.stop(n+d+.05)})}
function hiss(t,d,f,g,q=1){const n=ac.currentTime+t,s=ac.createBufferSource(),l=ac.createBiquadFilter(),a=ac.createGain();s.buffer=nsB;s.loop=true;l.type='bandpass';l.frequency.value=f;l.Q.value=q;a.gain.setValueAtTime(0,n);a.gain.linearRampToValueAtTime(g,n+Math.min(d*.3,.4));a.gain.linearRampToValueAtTime(0,n+d);s.connect(l);l.connect(a);a.connect(bus());s.start(n,Math.random());s.stop(n+d+.05)}
const bowl=(f,t,g)=>[[1,11,1],[2.71,6.5,.4],[5.2,3,.12],[8.3,1,.04]].forEach(([m,d,a])=>[-.4,.45].forEach(x=>hit(f*m+x,t,d,g*a*.5,.02)));
/* daleki dzwon: buczenie oktawę niżej i mała tercja, którą mają prawdziwe dzwony */
const dzwo=(f,t,g)=>[[.5,8,.8],[1,6.5,.7],[1.19,5.5,.5],[1.5,3.5,.2],[2,4.5,.5],[2.51,2.2,.14],[3.01,1.6,.1],[4.1,.9,.05]].forEach(([m,d,a])=>[-.3,.35].forEach(x=>hit(f*m+x,t,d,g*a*.5,.03)));
const kal=(f,t,g)=>{hit(f,t,1.2,g);hit(f*2,t,.5,g*.14);hit(f*5.4,t,.11,g*.16,.003)};
const mbox=(f,t,g)=>{hit(f,t,1.7,g,.004);hit(f*3.93,t,.4,g*.2,.003);hit(f*8.9,t,.07,g*.06,.002)};
const wood=(f,t,g)=>{hit(f,t,.3,g,.003,f*.985);hit(f*2.76,t,.07,g*.3,.002)};
const skin=(f,t,g)=>{hit(f*1.8,t,.5,g,.005,f);hiss(t,.06,320,g*.5,.8)};
const organ=(f,t,d,g)=>[[1,1],[2,.45],[3,.16],[4,.1]].forEach(([m,x])=>pad(f*m,t,d,g*x*.5,.25,.5));
/* flet: podmuch, podjazd do dźwięku i wibrato, które przychodzi z opóźnieniem */
function blow(f,t,d,g,{v=.007,k=.1,br=.2,sc=.95}={}){const n=ac.currentTime+t,a=ac.createGain(),w=ac.createOscillator(),wg=ac.createGain();w.frequency.value=rnd(4.6,5.6);wg.gain.setValueAtTime(0,n);wg.gain.setValueAtTime(0,n+d*.35);wg.gain.linearRampToValueAtTime(f*v,n+d*.75);w.connect(wg);[[1,1],[2,.16],[3,.05]].forEach(([m,x])=>{const o=ac.createOscillator(),q=ac.createGain();o.frequency.setValueAtTime(f*m*sc,n);o.frequency.exponentialRampToValueAtTime(f*m,n+Math.min(.22,d*.3));wg.connect(o.frequency);q.gain.value=x;o.connect(q);q.connect(a);o.start(n);o.stop(n+d+.3)});a.gain.setValueAtTime(0,n);a.gain.linearRampToValueAtTime(g,n+Math.min(k,d*.3));a.gain.setValueAtTime(g,n+d*.6);a.gain.linearRampToValueAtTime(0,n+d+.2);a.connect(bus());w.start(n);w.stop(n+d+.3);hiss(t,d,f*2,g*br,2)}
function horn(f,t,d,g){const n=ac.currentTime+t,a=ac.createGain(),l=ac.createBiquadFilter();l.type='lowpass';l.frequency.setValueAtTime(180,n);l.frequency.linearRampToValueAtTime(720,n+d*.4);l.frequency.linearRampToValueAtTime(220,n+d);a.gain.setValueAtTime(0,n);a.gain.linearRampToValueAtTime(g,n+d*.3);a.gain.linearRampToValueAtTime(0,n+d);[1,1.004].forEach(m=>{const o=ac.createOscillator();o.type='sawtooth';o.frequency.value=f*m;o.connect(l);o.start(n);o.stop(n+d+.05)});l.connect(a);a.connect(bus())}
/* melodia krokami po gamie, w granicach lo..hi */
const mel=(n,d,lo,hi)=>Array.from({length:n},()=>d=Math.max(lo,Math.min(hi,d+one([-2,-1,-1,1,1,2]))));
/* jedna fraza od chwili o; wynik to czas do następnej */
const MUS={
 /* Grecja: lira */
 g(o){let t=o;const st=rnd(.3,.42);pluck(dg(0,.5),t,.22,{d:3,b:.3});mel(one([4,5,6,8]),one([2,4,5]),0,9).forEach((d,i)=>{t+=st*(i%4===3?2:1);pluck(dg(d),t+rnd(0,.02),rnd(.12,.17),{d:2.2,b:.4})});if(luck(.45))[0,2,4,7].forEach((d,i)=>pluck(dg(d),t+.75+i*.055,.1,{d:2.6,b:.34}));if(luck(.6))pad(dg(0,.5),o,9,.026);if(luck(.6))hiss(o+1,rnd(5,8),900,.012,.5);return t-o+rnd(2.4,5)},
 /* Północ: niska lira na burdonie, czasem róg i wiatr */
 n(o){let t=o+.4;const st=rnd(.5,.7);pad(dg(0,.5),o,10,.034);pad(dg(3,.5),o+1,9,.02);mel(one([3,4,5]),one([0,2,3]),-2,5).forEach((d,i)=>{pluck(dg(d),t,.17,{d:3,b:.26});if(i%2===0)pluck(dg(0,.5),t,.1,{d:3,b:.22});t+=st*one([1,1,1.5,2])});if(luck(.3)){horn(dg(0,.5),t+.5,2.6,.045);horn(dg(3,.5),t+2.7,3.4,.045);t+=5.5}if(luck(.6))hiss(o,rnd(5,8),rnd(300,700),.028,.8);return t-o+rnd(3,6)},
 /* Majowie i Aztekowie: bęben szczelinowy, grzechotka, okaryna */
 a(o){const b=.26,P=one(['x..x.yx.','x.yx..y.','xx.y.xy.']),r=one([1,2,2]);let t=o+r*8*b,q=t-b*4;for(let k=0;k<r*8;k++){const c=P[k%8],w=o+k*b+rnd(0,.012);if(c==='x')wood(dg(0,.5),w,.16);if(c==='y')wood(dg(2,.5),w,.14);if(k%4===2)hiss(w,.07,6200,.03,1.2);if(k%8===0)skin(62,w,.2)}if(luck(.75)){mel(one([3,4,5]),one([3,5]),2,9).forEach((d,i,A)=>{const l=one([2,2,3])*b*(i===A.length-1?2:1);blow(dg(d),q,l*.92,.055,{k:.05,br:.12,sc:.97});q+=l});t=Math.max(t,q)}if(luck(.7))for(let i=0;i<4;i++)for(let k=0;k<4;k++)hiss(o+rnd(.1,.3)+i*1.7+k*.06,.04,4300,.05,14);return t-o+rnd(2.4,5)},
 /* Japonia: koto i flet, dużo ciszy */
 j(o){let t=o;const k=Math.random(),K={b:.72,p:.12};if(luck(.85))hiss(o+rnd(0,1.5),rnd(6,8.5),rnd(380,560),.034,.5);if(k<.4){let d=one([7,8,9]),st=.34;for(let i=one([5,6,7]);i--;){pluck(dg(d),t,.16,{d:2,...K});t+=st;st*=.86;d-=one([1,1,2])}pluck(dg(0,.5),t+.15,.19,{d:3,...K});t+=.6}else if(k<.65){const f=dg(one([0,2,3]));for(let st=.62,g=.17;st>.08;st*=.8,g*=.92){pluck(f,t,g,{d:1.6,...K});t+=st}}else{const d=one([0,2,3]);pluck(dg(d,.5),t,.2,{d:3,...K});pluck(dg(d),t+.5,.14,{d:2.4,...K});pluck(dg(d+one([1,-1])),t+1.3,.12,{d:2.4,...K});t+=1.6}if(luck(.4)){blow(dg(one([2,3,5])),t+.3,rnd(2.2,3.4),.05,{k:.2,br:.45,sc:.93,v:.012});t+=3}return t-o+rnd(2.6,5.5)},
 /* finał: wszystkie cztery światy na zmianę */
 f:o=>MUS[one('gnaj')](o),
 /* mandale: melodia symetryczna, taka sama od przodu i od tyłu */
 bowl(o){let t=o+1.1;bowl(dg(one([0,0,2]),.5),o,.1);const h=mel(one([3,4]),one([0,2,3]),0,8),st=rnd(.34,.46);[...h,...h.slice(0,-1).reverse()].forEach(d=>{kal(dg(d),t,.085);t+=st});return t-o+rnd(2.5,5)},
 /* Indie: burdon tanpury i wina */
 tanp(o){const st=.66,b=dg(0),K={d:4,b:.68,p:.08};for(let i=0;i<8;i++)pluck([b*.75,b,b,b*.5][i%4],o+i*st,.055,K);let t=o+st;if(luck(.8))mel(one([4,5,6]),one([2,4]),0,8).forEach(d=>{pluck(dg(d),t,.12,{d:2.2,b:.5,p:.15});t+=st*one([.5,.5,1])});return 8*st},
 /* Polska: cymbały w rytmie mazurka */
 folk(o){const b=.31;let t=o,d=4;for(let k=0;k<4;k++){const R=one([[.5,.5,1,1],[.75,.25,1,1],[1,1,1]]);let q=o+k*3*b;pluck(dg([0,3,4,0][k],.5),q,.13,{d:1.4,b:.4});[1,2].forEach(i=>pluck(dg([2,5,6,2][k]),q+i*b,.05,{d:.9,b:.5}));R.forEach((l,i)=>{d=k===3&&i===R.length-1?0:mel(1,d,0,9)[0];pluck(dg(d),q,i===R.length-2?.15:.11,{d:1.1,b:.6,p:.13});pluck(dg(d)*1.004,q+.012,.05,{d:1.1,b:.6,p:.13});q+=l*b})}t=o+12*b;return t-o+rnd(2.5,5)},
 /* katedra: dwa głosy w kwintach */
 org(o){let t=o;mel(one([3,4,5]),one([0,2,3]),0,6).forEach((d,i,A)=>{const l=i===A.length-1?3:rnd(1.2,1.9);organ(dg(d,.5),t,l+.4,.05);organ(dg(d+4,.5),t,l+.4,.034);t+=l});if(luck(.4))bowl(dg(0),t+.6,.04);return t-o+rnd(2.5,5)},
 /* pozytywka */
 box(o){let t=o;const st=rnd(.22,.28),r=one([0,2,3]),A=one([[0,2,4,7,4,2],[0,4,2,5,4,7],[7,4,2,0,2,4]]);for(let k=0;k<2;k++)A.forEach((d,i)=>{mbox(dg(d+r*k,2),t,i?.05:.07);t+=st});mbox(dg(0,2),t,.07);if(luck(.5))pad(dg(0,.5),o,6,.03);return t-o+rnd(2.5,5.5)},
 /* koła zębate: pozytywka na tle równego stukania */
 gear(o){const st=.3,A=mel(8,2,0,7);A.forEach((d,i)=>{const q=o+i*st;hiss(q,.03,i%2?2200:3200,.05,3);if(i%4===0)wood(dg(0,.5),q,.1);if(i%2===0||luck(.5))mbox(dg(d,2),q,.05)});return 8*st+(luck(.5)?0:rnd(2,4))},
 /* toczące się koło: ten sam motyw wraca z innym akcentem */
 spin(o){const n=one([5,7]),k=one([2,3]),st=.19;for(let i=0;i<n*3;i++)kal(dg(i*k%n+(i%n===0?0:1)),o+i*st,.035+.05*Math.sin(Math.PI*(i+1)/(n*3+1)));if(luck(.5))bowl(dg(0,.5),o,.06);return n*3*st+rnd(2.5,5)},
 /* karuzela: katarynka w rytmie walca, a nad nią pozytywka i dzwonki */
 walc(o){const b=.27,P=one([[0,3,4,0],[0,5,3,4],[0,4,0,4]]);let t=o,d=one([4,7]);const pip=(f,t,l,g)=>[[1,1],[2,.5],[3,.22]].forEach(([m,x])=>pad(f*m,t,l,g*x,.02,.08));[...P,0].forEach((c,k)=>{const q=o+k*3*b,e=k===4;pip(dg(c,.5),q,b*.9,.05);if(!e)[1,2].forEach(i=>[2,4].forEach(z=>pip(dg(c+z,.5),q+i*b,b*.5,.018)));let r=q;(e?[3]:one([[1,1,1],[1.5,.5,1],[2,1],[1,.5,.5,1]])).forEach((l,i)=>{d=e?0:i?mel(1,d,0,9)[0]:c+one([0,2,4]);mbox(dg(d,2),r,.06);if(i===0)hit(dg(d,8),r,.18,.006,.003);r+=l*b});t=r});return t-o+rnd(2,4.5)},
 /* Persja: santur, czyli cymbały uderzane młoteczkami, i trzcinowy flet; raz swobodnie, raz tanecznie na sześć */
 pers(o){const K={d:2.6,b:.72,p:.11},sn=(d,t,g,l=1)=>{pluck(dg(d,l),t,g,K);pluck(dg(d,l)*1.004,t+.011,g*.5,K)},riz=(d,t,l,g)=>{const n=Math.round(l*13);for(let i=0;i<n;i++)pluck(dg(d),t+i*l/n,g*(.3+.7*Math.sin(Math.PI*(i+1)/(n+1))),{d:1.3,b:.6,p:.11})};
  let t=o;sn(0,t,.13,.5);if(luck(.5)){t+=.55;const M=mel(one([5,6,7]),one([2,4,7]),0,9);M.forEach((d,i)=>{if(luck(.3))sn(d+1,t-.075,.045);if(i===M.length-1||luck(.2)){riz(d,t,1.1,.1);t+=1.25}else{sn(d,t,.115);t+=one([.22,.3,.3,.5])}})}
  else{const b=.19;let d=one([2,4]);t+=.3;for(let k=0;k<4;k++){const q=t+k*6*b,R=k===3?[2,4]:one([[2,1,2,1],[1,1,1,2,1],[3,1,1,1],[2,1,3]]);skin(92,q,.075);skin(150,q+3*b,.045);hiss(q+5*b,.05,3600,.02,2);let r=q;R.forEach((l,i)=>{d=k===3&&i===1?0:mel(1,d,0,8)[0];sn(d,r,i?.085:.12);if(l>2)sn(d,r+b*1.5,.05);r+=l*b})}t+=24*b}
  if(luck(.45)){let d=one([4,5,7]);for(let i=one([2,3]);i--;){const l=rnd(1.1,2.2);blow(dg(d),t+.2,l,.045,{k:.16,br:.5,sc:.95,v:.013});t+=l+.1;d=Math.max(0,d-one([1,1,2]))}}return t-o+rnd(2.2,4.8)},
 /* farby na wodzie: krople, kanun, którego dźwięki rozchodzą się jak kręgi, i trzcinowy ney */
 woda(o){const K={d:2.4,b:.62,p:.13},plum=(t,g)=>{const f=rnd(420,900);hit(f,t,.16,g,.004,f*1.9);hit(f*1.6,t+.07,.1,g*.35,.004,f*2.6)};let t=o+.2;if(luck(.7))pad(dg(0,.5),o,9,.024);for(let i=one([3,4,5]);i--;)plum(o+rnd(.1,7),rnd(.016,.032));
  const r=one([0,2,4]);for(let k=0;k<3;k++)[0,2,4,7,9].forEach((d,i)=>pluck(dg(d+r),t+k*1.15+i*.085,.13*(1-.24*k)*(1-.1*i),K));t+=3.7;
  if(luck(.7)){let d=one([4,5,7,8]);for(let i=one([3,4]);i--;){const l=rnd(1,2.1);if(luck(.5))blow(dg(d+1),t-.11,.13,.03,{k:.02,br:.5,sc:1});blow(dg(d),t,l,.05,{k:.14,br:.55,sc:.955,v:.012});t+=l+.06;d=Math.max(0,d-one([1,1,1,2,-1]))}}
  else mel(6,one([4,7]),0,9).forEach(d=>{pluck(dg(d),t,.12,K);pluck(dg(d,.5),t+.16,.05,K);t+=one([.34,.34,.51])});return t-o+rnd(2,4.5)},
 /* kosmos: długie tony i rzadkie dzwonki */
 space(o){pad(dg(0,.5),o,10,.035);pad(dg(one([2,3,4]),.5),o+2,9,.024);pad(dg(one([4,5]),1),o+3,7,.01);for(let i=one([2,3,4]);i--;)mbox(dg(one([0,2,3,4,6]),2),o+rnd(.5,7),.032);return rnd(6,8.5)},
 /* witraże: kościół w nocy. Nisko trzyma się nuta organów, nad nią szklana harmonijka, czasem daleki dzwon albo wiatr, a dalej muzyka danego świata */
 szk(o){const gl=(f,t,d,g)=>[[1,1],[2,.34],[3.01,.1]].forEach(([m,x],i)=>pad(f*m,t+i*.05,d,g*x,d*.34,d*.5)),A=one([[0,2,4],[0,3,5],[2,4,6],[1,3,5]]),b=dg(A[0],.5);[[1,1],[2,.6],[3,.34],[4,.14]].forEach(([m,x])=>pad(b*m,o,rnd(10,12),.03*x,2.6,5));A.forEach((d,i)=>gl(dg(d),o+.7+i*.9,rnd(6,8),.021-.004*i));
  if(luck(.4))dzwo(dg(0),o+rnd(1.5,3.5),.05);if(luck(.5))hiss(o+rnd(0,2),rnd(6,9),rnd(240,460),.024,.7);if(luck(.35))return rnd(7,9);return 2.6+MUS[CH[S.ch].e](o+2.6)},
 /* kołysanka: motyw opowieści, zawsze ta sama melodia. Pozytywka na tle szarpanych kwint, pod koniec zwalnia, jakby się rozkręcała */
 kol(o){const F=(n,k)=>220*k*2**(n/12),M=[[7,3],[0,3],[5,2],[-2],[3,0],[-4,0],[2,-1],[0]],B=[[0,7,12],[0,7,12],[-2,5,10],[-2,5,10],[-4,3,8],[-4,3,8],[-5,2,7],[0,7,12]];let t=o+.1;M.forEach((m,i)=>{const b=.5*[1,1,1,1,1,1.04,1.16,1.34][i];B[i].forEach((n,j)=>pluck(F(n,.5),t+j*b,j?.05:.11,{d:2.6,b:.32,p:.16}));m.forEach((n,j)=>{mbox(F(n,2),t+j*2*b,j?.05:.064);if(m.length<2)mbox(F(n+12,2),t+2*b,.018)});t+=3*b});return t-o},
 /* prawie cisza: na tym poziomie dźwięk jest częścią zagadki */
 hush(o){pad(dg(0,.5),o,8,.026);return rnd(9,14)}};
const MSTY={sam:'box',5:'bowl',6:'tanp',7:'tanp',8:'org',9:'box',10:'gear',11:'space',12:'bowl',13:'folk',14:'spin',15:'box',16:'hush',17:'walc',18:'pers',24:'woda'};
const musK=()=>document.querySelector('#pro')?'kol':!S?'bowl':S.ch===4?'f':lv().w?'szk':MSTY[S.ch]||lv().e;
function tick(){clearTimeout(mt);if(IN.mu)return;/* film ma własną muzykę */let w=1.5;if(ac&&ac.state==='running'&&muzV()&&!document.hidden){try{w=MUS[musK()](.08)}catch(e){}}mt=setTimeout(tick,w*1000)}
/* wyłączona muzyka cichnie od razu, efekty zostają */
function musOff(){if(!mb)return;const o=mb,n=ac.currentTime;o.gain.setValueAtTime(1,n);o.gain.linearRampToValueAtTime(0,n+.5);setTimeout(()=>o.disconnect(),900);mb=null}

/* ---------- głośność muzyki: nutka włącza i wyłącza, suwak ścisza i podgłaśnia ---------- */
/* G0.mv od 5 do 100, a 50 to głośność, w jakiej muzyka powstała. Zero na suwaku to wyłączona muzyka (G0.nomus). Nutka z suwakiem (muzP) stoi w menu, sam suwak w ustawieniach, a sama nutka (nutP) na filmie, żeby nie zasłaniać obrazu, i w samouczku, bo tam nie ma ustawień */
let mvB=50;/* głośność, na której ktoś ostatnio zostawił suwak */
const muzV=()=>G0.mute||G0.nomus?0:G0.mv,muzG=()=>(muzV()/50)**1.7;
/* po każdej zmianie ustawień dźwięku; b to głośność muzyki sprzed zmiany. Świeżo włączony dźwięk sam bierze ustawienia i zaczyna grać */
function muzA(b){const n=ac,v=muzV();audioOn();if(n){mg.gain.value=G0.mute?0:.5;mz.gain.setTargetAtTime(muzG(),ac.currentTime,.03);/* film gra dalej po cichu, żeby po włączeniu dźwięku od razu było go słychać */if(!IN.mu&&!b!==!v)v?tick():musOff()}snd();store.set('ogolne',G0)}
/* włączenie muzyki włącza też cały dźwięk, jeśli był wyciszony */
function muzN(){const b=muzV();if(b)G0.nomus=1;else{G0.nomus=G0.mute=0;if(G0.mv<10)G0.mv=50}muzA(b)}
const NUT='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 18V6.500l10-2.300v11.600"/><circle cx="6.500" cy="18" r="2.500"/><circle cx="16.500" cy="15.800" r="2.500"/><path class="kre" d="M4 3l16 18"/></svg>',
 nutP=()=>`<button class="nut">${NUT}</button>`,muzP=()=>`<div class="muz">${nutP()}<input type="range" class="glo" min="0" max="100" step="5"></div>`;
const muzU=()=>{const v=muzV(),t=tr(v?'Wyłącz muzykę':'Włącz muzykę');document.querySelectorAll('.glo').forEach(i=>{i.value=v;i.style.setProperty('--n',v/100);i.setAttribute('aria-label',tr('Głośność muzyki'))});document.querySelectorAll('.nut').forEach(b=>{b.classList.toggle('nie',!v);b.setAttribute('aria-label',t);b.title=t})};
document.addEventListener('input',e=>{if(!e.target.matches('.glo'))return;const b=muzV(),v=+e.target.value;if(v){G0.mv=v;G0.mute=0}G0.nomus=v?0:1;muzA(b)});
/* suwak puszczony na zerze: po ponownym włączeniu wraca głośność sprzed ściszania, a nie ostatnia mijana po drodze */
document.addEventListener('change',e=>{if(!e.target.matches('.glo'))return;if(muzV())mvB=G0.mv;else{G0.mv=mvB;store.set('ogolne',G0)}});
/* przeglądarka nie zagra przed pierwszym stuknięciem: jeśli w menu jest jeszcze cicho, nutka włącza granie, a nie je wyłącza */
document.addEventListener('click',e=>{if(e.target.closest&&e.target.closest('.nut'))muzV()&&!IN.e&&!(ac&&ac.state==='running')?audioOn():muzN()});
