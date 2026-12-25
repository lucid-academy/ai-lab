// node film-blyski.js [plik.html szer wys] : błyski w intrze według normy WCAG 2.3.1 (padaczka fotogenna): pary zmian jasności o co najmniej 0,1 w ciągu sekundy; GDZIE=1 wypisuje je co sekundę
const {chromium,PLIK}=require('./wspolne.js');(async()=>{const [,,f=PLIK,W=1024,H=768,A0=0,Z0=999]=process.argv;const b=await chromium.launch();const p=await b.newPage({viewport:{width:+W,height:+H}});p.on('pageerror',e=>console.log('ERR',e.message));
await p.goto('file://'+require('path').resolve(f)+'?szybko');await p.evaluate(async()=>{intro();await IN.go;window.requestAnimationFrame=()=>0;await new Promise(r=>setTimeout(r,60))});
const K=Math.min(+Z0,await p.evaluate(()=>IT.k)),st=1/30,n0=Math.round(A0/st),N=Math.ceil(K/st),bw=32,bh=24;const L=[];for(let a=n0;a<N;a+=150)L.push(...await p.evaluate(([a,z,st,bw,bh])=>{const c=document.querySelector('#int canvas'),s=window.__s||(window.__s=(()=>{const q=document.createElement('canvas');q.width=bw*4;q.height=bh*4;const g=q.getContext('2d',{willReadFrequently:true});g.imageSmoothingQuality='high';return g})());const O=[],lin=v=>(v/=255)<=.03928?v/12.92:((v+.055)/1.055)**2.4;
for(let i=a;i<z;i++){inKl(i*st,i*st);s.drawImage(c,0,0,bw*4,bh*4);const d=s.getImageData(0,0,bw*4,bh*4).data,B=new Float32Array(bw*bh);for(let y=0;y<bh*4;y++)for(let x=0;x<bw*4;x++){const o=(y*bw*4+x)*4;B[(y>>2)*bw+(x>>2)]+=(.2126*lin(d[o])+.7152*lin(d[o+1])+.0722*lin(d[o+2]))/16}O.push([...B].map(v=>+v.toFixed(4)))}return O},[a,Math.min(N,a+150),st,bw,bh]));await b.close();
/* dla kazdego bloku: chwile zmian kierunku o co najmniej 0.1 */
const T=[...Array(bw*bh)].map((_,k)=>{const o=[];let ext=L[0][k],dir=0;for(let i=1;i<L.length;i++){const v=L[i][k];if(dir>=0&&v>ext)ext=v,dir=dir||0;if(dir<=0&&v<ext)ext=v;if(dir===0){if(v-L[0][k]>=.1){dir=1;ext=v;o.push([i,1])}else if(L[0][k]-v>=.1){dir=-1;ext=v;o.push([i,-1])}continue}if(dir===1&&ext-v>=.1&&Math.min(ext,v)<.8){dir=-1;ext=v;o.push([i,-1])}else if(dir===-1&&v-ext>=.1&&Math.min(ext,v)<.8){dir=1;ext=v;o.push([i,1])}}return o});
/* w kazdej sekundzie: ile zmian ma kazdy blok; blysk to para przeciwnych zmian */
let mx=0,mt=0,ar=0,at=0,sum=0;const w=Math.round(1/st);for(let i=0;i<L.length;i+=3){let n2=0,n6=0;for(const o of T){const c=o.filter(([j])=>j>=i&&j<i+w).length;if(c>mx){mx=c;mt=i*st+ +A0}if(c>=2)n2++;if(c>=6)n6++}if(n2>ar){ar=n2;at=i*st+ +A0}sum=Math.max(sum,n6)}
/* prostokat 341x256 px przy ekranie 1024x768 (11x8 blokow): jaka jego czesc ma wiecej niz 3 blyski w jednej sekundzie; norma dopuszcza 25% */
const okn=(cw,ch)=>{let pr=0,pt=0;for(let i=0;i<L.length;i+=3){const M=T.map(o=>o.filter(([j])=>j>=i&&j<i+w).length>=8?1:0);if(M.some(Boolean))for(let y=0;y+ch<=bh;y++)for(let x=0;x+cw<=bw;x++){let n=0;for(let a=0;a<ch;a++)for(let c=0;c<cw;c++)n+=M[(y+a)*bw+x+c];if(n>pr){pr=n;pt=i*st+ +A0}}}return(100*pr/cw/ch).toFixed(1)+'% w '+pt.toFixed(1)+' s'};
/* okno 341x256 px w pikselach tego ekranu */
const cw=Math.min(bw,Math.round(341/(W/bw))),ch=Math.min(bh,Math.round(256/(H/bh)));
console.log('NORMA (do 25%): okno 341x256 px:',okn(cw,ch),'| ostrzej, okno 11x8 pol:',okn(11,8));
/* najszybsza zmiana jasnosci calego ekranu */
const S=L.map(l=>l.reduce((a,b)=>a+b)/l.length);let ds=0,dt=0;for(let i=0;i+w/2<S.length;i++){const d=Math.abs(S[i+w/2]-S[i]);if(d>ds){ds=d;dt=i*st+ +A0}}
/* ile obrazu zmienia sie miedzy klatkami */
let ruch=0;for(let i=1;i<L.length;i++){let q=0;for(let k=0;k<bw*bh;k++)q+=Math.abs(L[i][k]-L[i-1][k]);ruch+=q/bw/bh}
/* chwile z najwieksza liczba zmian */
if(process.env.GDZIE){const Q=[];for(let i=0;i<L.length;i+=w){let n3=0,m=0;for(const o of T){const c=o.filter(([j])=>j>=i&&j<i+w).length;m=Math.max(m,c);if(c>=6)n3++}Q.push((+A0+i*st).toFixed(0)+':'+m+'/'+n3)}console.log('sekunda:maks. zmian/pol z >3 blyskami',Q.join(' '))}
console.log(f.split('/').slice(-2).join('/'),`${W}x${H}`,A0+'-'+K,'s | najwiecej zmian jasnosci w 1 s w jednym miejscu:',mx,'(ok.',mt.toFixed(1)+'s) | blyski >3/s: pol',sum,'| najwieksza czesc ekranu z jednym blyskiem w 1 s:',(100*ar/bw/bh).toFixed(1)+'% w',at.toFixed(1)+'s | skok jasnosci calego ekranu w 0,5 s:',ds.toFixed(3),'w',dt.toFixed(1)+'s | srednia zmiana na sekunde',(ruch/L.length*30).toFixed(3))})()
