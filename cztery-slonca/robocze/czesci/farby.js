/* ================= FARBY: żywe przejścia kolorów =================
   Kolory mieszają się w przestrzeni OKLCH, więc droga np. od złota do magenty prowadzi przez czerwień, a nie przez szarość. */
const hx2=h=>{if(h.length<7)h='#'+[...h.slice(1)].map(c=>c+c).join('');const[r,g,b]=[1,3,5].map(i=>{const v=parseInt(h.slice(i,i+2),16)/255;return v<=.04045?v/12.92:((v+.055)/1.055)**2.4}),l=Math.cbrt(.4122214708*r+.5363325363*g+.0514459929*b),m=Math.cbrt(.2119034982*r+.6806995451*g+.1073969566*b),s=Math.cbrt(.0883024619*r+.2817188376*g+.6299787005*b),a=1.9779984951*l-2.428592205*m+.4505937099*s,q=.0259040371*l+.7827717662*m-.808675766*s;return[.2104542553*l+.793617785*m-.0040720468*s,Math.hypot(a,q),Math.atan2(q,a)]};
const ok2=([L,c,H])=>{L=Math.min(1,Math.max(0,L));for(;;c*=.96){const a=c*Math.cos(H),b=c*Math.sin(H),l=(L+.3963377774*a+.2158037573*b)**3,m=(L-.1055613458*a-.0638541728*b)**3,s=(L-.0894841775*a-1.291485548*b)**3,q=[4.0767416621*l-3.3077115913*m+.2309699292*s,-1.2684380046*l+2.6097574011*m-.3413193965*s,-.0041960863*l-.7034186147*m+1.707614701*s];
 if(!(c>=.002)||q.every(v=>v>-.003&&v<1.003))return'#'+q.map(v=>{v=Math.min(1,Math.max(0,v));return Math.round((v<=.0031308?12.92*v:1.055*v**(1/2.4)-.055)*255).toString(16).padStart(2,'0')}).join('')}};
/* mieszanka dwóch kolorów, t od 0 do 1; szary bierze odcień od drugiego */
const mix=(p,q,t=.5)=>{const A=hx2(p),B=hx2(q);if(A[1]<.025)A[2]=B[2];if(B[1]<.025)B[2]=A[2];let d=B[2]-A[2];d-=Math.PI*2*Math.round(d/Math.PI/2);return ok2([A[0]+(B[0]-A[0])*t,A[1]+(B[1]-A[1])*t,A[2]+d*t])};
/* odcień: dl jaśniej lub ciemniej, k nasycenie, dh obrót barwy w stopniach */
const ton=(p,dl=0,k=1,dh=0)=>{const A=hx2(p);return ok2([A[0]+dl,A[1]*k,A[2]+dh*Math.PI/180])};
const FDEF=new Map(),frb=(k,mk)=>{let f=FDEF.get(k);if(!f){const id='f_'+FDEF.size.toString(36);f=[id,mk(id)];FDEF.set(k,f);const e=document.querySelector('#farby defs');if(e)e.insertAdjacentHTML('beforeend',f[1])}return`url(#${f[0]})`};
/* przystanki: kolor albo [kolor, miejsce 0–1]; między sąsiednimi dochodzą trzy pośrednie */
const prz=c=>{const n=c.length-1,o=c.map((a,i)=>Array.isArray(a)?a:[a,n?i/n:0]),s=(h,p)=>`<stop offset="${+p.toFixed(3)}" stop-color="${h}"/>`;return o.map(([h,p],i)=>{const q=o[i+1];return s(h,p)+(q?[.25,.5,.75].map(t=>s(mix(h,q[0],t),p+(q[1]-p)*t)).join(''):'')}).join('')};
const lgr=(k,a)=>(...c)=>frb(k+c.join('|'),id=>`<linearGradient id="${id}" ${a}>${prz(c)}</linearGradient>`);
/* w ramce kształtu: gv od góry w dół (płatek: czubek → nasada), gh w poprzek, gd po skosie, gr od środka, gj klejnot z odblaskiem */
const gv=lgr('v','x1="0" y1="0" x2="0" y2="1"'),gh=lgr('h','x1="0" y1="0" x2="1" y2="0"'),gd=lgr('d','x1="0" y1="0" x2="1" y2="1"');
const gr=(...c)=>frb('r'+c.join('|'),id=>`<radialGradient id="${id}">${prz(c)}</radialGradient>`);
const gj=(c,h=.2,d=.17)=>frb('j'+[c,h,d],id=>`<radialGradient id="${id}" cx=".5" cy=".5" r=".6" fx=".34" fy=".28">${prz([ton(c,h,.75),[c,.45],ton(c,-d,1.05,-8)])}</radialGradient>`);
/* względem środka mandali: gu koło o promieniu r, ga pierścień od r0 do r1, gx koło w punkcie, gl od punktu do punktu */
const gx=(x,y,r,...c)=>frb('x'+[x,y,r]+c.join('|'),id=>`<radialGradient id="${id}" gradientUnits="userSpaceOnUse" cx="${x}" cy="${y}" r="${r}">${prz(c)}</radialGradient>`),gu=(r,...c)=>gx(0,0,r,...c);
const ga=(r0,r1,...c)=>gu(r1,...c.map((h,i)=>[h,(r0+(r1-r0)*(c.length>1?i/(c.length-1):0))/r1]));
const gl=(x1,y1,x2,y2,...c)=>frb('l'+[x1,y1,x2,y2]+c.join('|'),id=>`<linearGradient id="${id}" gradientUnits="userSpaceOnUse" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}">${prz(c)}</linearGradient>`);
/* definicje do dokumentu (wszystkie) albo do samodzielnego obrazka (tylko użyte w nim) */
const farby=s=>`<svg id="farby" width="0" height="0" style="position:absolute" aria-hidden="true"><defs>${[...FDEF.values()].filter(([id])=>!s||s.includes(`#${id})`)).map(f=>f[1]).join('')}</defs></svg>`;
