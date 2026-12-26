/* ================= WITRAŻE: wspólne ================= */
/* ołów: ciemna listwa z jaśniejszym grzbietem */
const OL='#0b0714',OL2='#5d5480';
const ol=(d,w=7,e='')=>`<g fill="none" stroke-linejoin="round" stroke-linecap="round" ${e}><path d="${d}" stroke="${OL}" stroke-width="${w}"/><path d="${d}" stroke="${OL2}" stroke-width="${(w*.16).toFixed(2)}"/></g>`;
const olk=(x,y,r,w=7,e='')=>C(x,y,r,'none',`stroke="${OL}" stroke-width="${w}" ${e}`)+C(x,y,r,'none',`stroke="${OL2}" stroke-width="${(w*.16).toFixed(2)}" ${e}`);
/* szkła: czerwone, pomarańczowe, żółte, limonka, zielone, morskie, błękitne, kobaltowe, fioletowe, purpurowe, różowe, mleczne, bursztynowe */
const WZ={r:'#f0163a',o:'#ff7a12',y:'#ffd01c',l:'#9be52a',z:'#12b850',t:'#08b6b0',c:'#2aa6fa',b:'#1c48e8',v:'#6a24e0',m:'#c81ec0',p:'#ff6ab0',w:'#fbf4ff',a:'#ffb23a'};
/* pojedyncza szyba: grube, nierówne szkło, jaśniejsze tylko od strony światła. W cieniu zieleń idzie ku morskiej, a reszta ku purpurze, żeby barwa nie robiła się bura */
const cih=c=>{const h=(hx2(c)[2]*180/Math.PI+360)%360;return h>110&&h<215?12:-12},sz=c=>{const h=cih(c);return gd(ton(c,.05,1.02,-h*.6),ton(c,-.04,1.03,h*.2),ton(c,-.19,1,h))};
/* barwy tęczy, t od 0 (czerwień) do 1 (fiolet) */
const TCZ=['#f0163a','#ff7a12','#ffd01c','#12b850','#08b0d0','#1c48e8','#8a20e0'],tcz=t=>{const u=Math.max(0,Math.min(1,t))*6,i=Math.min(5,u|0);return mix(TCZ[i],TCZ[i+1],u-i)};
/* koło barw bez szwu: po fiolecie przez purpurę wraca czerwień */
const kbr=(t,l=0)=>{t=((t%1)+1)%1*7;const A=[...TCZ,'#f0163a'],i=Math.min(6,t|0);return l?ton(mix(A[i],A[i+1],t-i),l):mix(A[i],A[i+1],t-i)};
const f2=x=>+x.toFixed(1);
/* wycinek pierścienia i siatka szyb ułożonych promieniście; cf(pierścień, wycinek, ile) daje kolor albo nic */
const wyc=(cx,cy,r0,r1,a0,a1)=>{const p=(r,a)=>{const[x,y]=pm(r,a);return f2(cx+x)+','+f2(cy+y)},l=a1-a0>180?1:0;return r0?`M${p(r0,a0)} L${p(r1,a0)} A${r1},${r1} 0 ${l} 1 ${p(r1,a1)} L${p(r0,a1)} A${r0},${r0} 0 ${l} 0 ${p(r0,a0)}Z`:`M${cx},${cy} L${p(r1,a0)} A${r1},${r1} 0 ${l} 1 ${p(r1,a1)}Z`};
const siatk=(cx,cy,rs,n,cf,o={})=>{let s='',d='';const B=o.b||[-10,-10,410,410];for(let i=0;i<rs.length-1;i++){const k=typeof n==='function'?n(i):n,q=360/k;for(let j=0;j<k;j++){const a=(o.a||0)+j*q+(o.z&&i%2?q/2:0);
  if(![0,.25,.5,.75,1].some(u=>[0,.33,.67,1].some(v=>{const[x,y]=pm(rs[i]+(rs[i+1]-rs[i])*v,a+q*u);return cx+x>B[0]&&cx+x<B[2]&&cy+y>B[1]&&cy+y<B[3]})))continue;const c=cf(i,j,k);if(!c)continue;const w=wyc(cx,cy,rs[i],rs[i+1],a,a+q);s+=P(w,c);d+=w}}return s+(o.w===0?'':ol(d,o.w||5))};
/* pasy wody: szyby między dwiema falującymi liniami; cf(rząd, kolumna) */
const fal=(y,a,l,ph,x)=>y+a*Math.sin((x/l+ph)*Math.PI*2);
const pasy=(ys,o,cf)=>{let s='',d='';const{a=7,l=130,n=5,x0=-10,x1=410,w=5}=o;for(let i=0;i<ys.length-1;i++){const p0=(i*.37)%1,p1=((i+1)*.37)%1;const k=n+(i%2),q=(x1-x0)/k;for(let j=0;j<k;j++){const xa=x0+j*q+(j?((i*31+j*17)%9-4)*2.4:0),xb=x0+(j+1)*q+(j<k-1?((i*31+(j+1)*17)%9-4)*2.4:0),T=[],D=[];for(let u=0;u<=6;u++){const x=xa+(xb-xa)*u/6;T.push(f2(x)+','+f2(fal(ys[i],i?a:0,l,p0,x)));D.unshift(f2(x)+','+f2(fal(ys[i+1],i<ys.length-2?a:0,l,p1,x)))}const w='M'+T.join('L')+'L'+D.join('L')+'Z';s+=P(w,cf(i,j));d+=w}}return s+(w?ol(d,w):'')};
/* faktura szkła: smugi i pęcherzyki powietrza; światło z jednego punktu */
const SZT=`<pattern id="szt" width="190" height="230" patternUnits="userSpaceOnUse">`+[['M0,22 C50,6 140,38 190,22',5,.06],['M0,68 C60,84 130,52 190,68',3,.05],['M0,114 C50,96 140,132 190,114',7,.04],['M0,174 C60,190 130,158 190,174',4,.06],['M0,206 C60,196 130,216 190,206',2.4,.07]].map(([d,w,o])=>`<path d="${d}" fill="none" stroke="#fff" stroke-width="${w}" stroke-linecap="square" opacity="${o}"/>`).join('')+[[28,44,2.6],[70,20,1.6],[122,58,2],[160,96,3],[44,142,1.7],[96,190,2.4],[176,150,1.5],[140,214,2],[16,100,1.6]].map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}" fill="#fff" opacity=".24"/>`).join('')+`</pattern>`
 +rg('pol',[0,'#fff',.9],[.5,'#fff',.35],[1,'#fff',0])+rg('per',[0,'#ffffff'],[.45,'#ffeefc'],[.75,'#d8e4ff'],[1,'#b9a4ff']);
const szkl=(x=200,y=200,r=330)=>R(0,0,400,400,'url(#szt)')+R(0,0,400,400,frb('sw'+[x,y,r],id=>`<radialGradient id="${id}" gradientUnits="userSpaceOnUse" cx="${x}" cy="${y}" r="${r}">${[[0,'#fff6e0',.3],[.3,'#fff0d0',.1],[.5,'#1a0a2a',0],[.76,'#0a0418',.34],[1,'#04020a',.66]].map(([o,c,a])=>`<stop offset="${o}" stop-color="${c}" stop-opacity="${a}"/>`).join('')}</radialGradient>`));
/* listwa dookoła kafla */
const rama=(w=9)=>`<path d="M0,0H400V400H0Z" fill="none" stroke="${OL}" stroke-width="${w}"/><path d="M0,0H400V400H0Z" fill="none" stroke="${OL2}" stroke-width="1.2" opacity=".8"/>`;
/* okrągła szyba w ołowiu: słoje jak w szkle dmuchanym i kręconym */
const tarcz=(c,r=160,o={})=>C(0,0,r,gx(-r*.3,-r*.36,r*1.5,ton(c,.12,1,8),c,ton(c,-.2,1.02,cih(c))),o.e||'')+[.3,.47,.63,.8,.92].map((k,i)=>C(0,0,f2(r*k),'none',`stroke="#fff" stroke-width="${f2(r*[.02,.012,.026,.012,.02][i])}" opacity="${[.3,.18,.16,.22,.14][i]}"`)).join('')+C(0,0,r*.09,ton(c,.14),`stroke="#fff" stroke-width="${f2(r*.012)}" stroke-opacity=".5"`)+P(`M${f2(-r*.62)},${f2(-r*.34)} A${f2(r*.71)},${f2(r*.71)} 0 0 1 ${f2(-r*.2)},${f2(-r*.68)} A${f2(r*.9)},${f2(r*.9)} 0 0 0 ${f2(-r*.62)},${f2(-r*.34)}Z`,'#fff','opacity=".5"')+olk(0,0,r,o.w||r*.075);
/* głowa na wprost: środek twarzy w (0,0), wysokość twarzy około 72. Rysy malowane są ciemną farbą na jednej szybie.
   s skóra, e oczy, u usta, dx kierunek spojrzenia, g gniew, z zamknięte oczy, m usta: 1 otwarte, 2 uśmiech */
const twarz=(o={})=>{const s=o.s||'#ffd6b0',k=o.k||'#3a1020',d=o.dx||0,w=(p,f)=>L(p,k,f);return P('M-24,-20 C-26,10 -15,33 0,37 C15,33 26,10 24,-20 C22,-40 -22,-40 -24,-20Z',gd(ton(s,.05),s,ton(s,-.09,1.3,-10)),`stroke="${OL}" stroke-width="3.4" stroke-linejoin="round"`)
 +(o.z?w('M-18,-5 Q-11,1 -4,-5 M4,-5 Q11,1 18,-5 M-15,-2 l-2,3 M-11,-1 v3.500 M-7,-2 l1.500,3 M7,-2 l-1.500,3 M11,-1 v3.500 M15,-2 l2,3',1.9):P('M-18,-5 Q-11,-11 -4,-4.500 Q-11,0 -18,-5Z M4,-4.500 Q11,-11 18,-5 Q11,0 4,-4.500Z','#fff',`stroke="${k}" stroke-width="1.7" stroke-linejoin="round"`)+C(-10.8+d*3,-5.4,2.9,o.e||'#1c48e8',`stroke="${k}" stroke-width="1.1"`)+C(10.8+d*3,-5.4,2.9,o.e||'#1c48e8',`stroke="${k}" stroke-width="1.1"`))
 +w(o.g?'M-19,-17.500 Q-10,-15.500 -3,-9.500 M3,-9.500 Q10,-15.500 19,-17.500':'M-19,-12.500 Q-11,-18 -3.500,-12 M3.500,-12 Q11,-18 19,-12.500',o.g?2.8:2.1)+w('M-1.500,-8 L-4,9 Q0,12.500 4,9',1.6)
 +(o.m===1?EL(0,21,7,5,'#6a0a20',`stroke="${k}" stroke-width="1.3"`)+P('M-6,19 Q0,16 6,19Z','#fff'):o.m===2?w('M-10,17.500 Q0,27.500 10,17.500',2)+P('M-7,20.500 Q0,25 7,20.500 Q0,28.500 -7,20.500Z',o.u||'#e0244c'):P('M-8,20 Q-3.500,16.500 0,18.500 Q3.500,16.500 8,20 Q0,27.500 -8,20Z',o.u||'#e0244c',`stroke="${k}" stroke-width="1.2"`))
 +(o.r===0?'':EL(-15,9,4.500,3,'#ff5a6a','opacity=".35"')+EL(15,9,4.500,3,'#ff5a6a','opacity=".35"'))};
/* szyby jednej postaci: [ścieżka, kolor]; wspólny ołów na wierzchu */
const szyb=(a,w=5,e='')=>a.map(([d,c])=>P(d,c[0]==='#'?sz(c):c)).join('')+ol(a.map(x=>x[0]).join(' '),w,e);
/* romby jak w ołowianych oknach domów */
const romb=(x0,y0,x1,y1,w,h,cf,lw=4)=>{let s='',d='';for(let j=-1;j*h/2+y0<y1+h/2;j++)for(let i=-1;i*w+x0<x1+w;i++){const x=x0+i*w+(j&1?w/2:0),y=y0+j*h/2;if(x+w/2<x0-2||x-w/2>x1+2||y+h/2<y0-2||y-h/2>y1+2)continue;const c=cf(x,y,i,j);if(!c)continue;const p=`M${f2(x)},${f2(y-h/2)}L${f2(x+w/2)},${f2(y)}L${f2(x)},${f2(y+h/2)}L${f2(x-w/2)},${f2(y)}Z`;s+=P(p,c);d+=p}return s+ol(d,lw)};
/* odcień szyby o numerze i,j: lekkie różnice jak w szkle z różnych tafli */
const nier=(c,i,j,q=.035)=>{const u=((i*7+j*13)%5+5)%5-2;return ton(c,u*q*.6,1,u*4)};
/* podpis tarczy jako oddzielny kafel: kolor mnoży to, co pod spodem */
const mnoz=s=>`<g style="mix-blend-mode:multiply">${s}</g>`;
/* otwory okien w poziomie „Iris” */
const KL19=`<clipPath id="k19w"><path d="M186,300 V128 C186,70 238,30 284,14 C330,30 382,70 382,128 V300Z"/></clipPath><clipPath id="k19o"><circle r="43"/></clipPath><clipPath id="k19k"><circle cx="200" cy="200" r="166"/></clipPath><clipPath id="k19r"><circle cx="200" cy="200" r="152"/></clipPath>`;
/* oprawa wielkiego okna: ciemny kamień, na nim wąska złota listwa, od środka ołów */
const opr0=(A,k=1)=>[[OL,22],['#46344f',17],['#241829',11.500],[OL,8.500],['#d9932f',2.600]].map(([c,w])=>P(A,'none',`stroke="${c}" stroke-width="${f2(w*k)}" stroke-linejoin="round"`)).join('');
/* zgaszone szyby: noc za oknem */
const NOC0=['#1d163c','#15102c','#251c4a'];
/* okno w menu: cztery lancety i rozeta; im więcej ukończonych witraży, tym żywsze kolory */
const LAN='M0,162 V44 C0,20 16,6 32.5,0 C49,6 65,20 65,44 V162Z';
const lanc=(k,i,o)=>`<svg viewBox="-4 -4 73 170" aria-hidden="true"><defs><clipPath id="lan${i}"><path d="${LAN}"/></clipPath></defs><g clip-path="url(#lan${i})">${romb(0,0,65,162,21.7,27,(x,y,a,b)=>sz(o?ton(k[((b>>1)%3+3)%3],((a*3+b*5)%4)*.035-.05,1.03,(a%3)*5):NOC0[((a+b)%3+3)%3]),2.2)}</g>`+(o?G('translate(32.5,84) scale(.074)',C(0,0,404,OL)+FULL[i-4](1)):C(32.5,84,22,gx(26,76,34,'#352a62','#1a1336'),`stroke="${OL}" stroke-width="2.4"`))+`<path d="${LAN}" fill="none" stroke="${OL}" stroke-width="6.5" stroke-linejoin="round"/><path d="${LAN}" fill="none" stroke="${OL2}" stroke-width="1"/></svg>`;
const oknArt=()=>{const M=MW(),dn=c=>G0.md.includes(c-4),q=M.filter(dn).length/WORD.length,A='M46,386 V178 C46,100 118,40 200,18 C282,40 354,100 354,178 V386Z';
 return `<svg class="ark" viewBox="0 0 400 400" aria-hidden="true"><defs><clipPath id="ark"><path d="${A}"/></clipPath></defs><g clip-path="url(#ark)">${siatk(200,122,[78,106,140,180,230,290],i=>24,(i,j)=>sz(mix(NOC0[(i*5+j*7)%3],ton(kbr(j/24+i*.05),-.07,1.03),.1+.9*q)),{z:1,w:3})}</g>${opr0(A)}</svg>`
 +WORD.map((c,p)=>{const L=CH[c],o=!!L&&mOpen(M.indexOf(c),M),r=p===4,s=r?`left:50%;top:30.5%;width:40%;aspect-ratio:1`:`left:${((90.5+p*73)/4).toFixed(2)}%;top:73.750%;width:18.25%;aspect-ratio:73/170`;
  const a=r?`<svg viewBox="-406 -406 812 812" aria-hidden="true">${C(0,0,404,OL)}${o?FULL[c-4](1):siatk(0,0,[0,120,250,392],i=>i?16:8,(i,j)=>sz(NOC0[(i+j)%3]),{b:[-420,-420,420,420],z:1,w:14})}</svg>`:lanc(L&&L.lk||['#fff'],c,o);
  return L?`<button data-i="${c}" style="${s}" ${o?'':'disabled'} aria-label="${mPos(c)+1}. ${tr(L.n)}${dn(c)?` (${tr('ukończony')})`:o?'':` (${tr('zablokowany')})`}">${a}</button>`:`<span style="${s}">${a}</span>`}).join('')+'<span class="nm"></span>'};
