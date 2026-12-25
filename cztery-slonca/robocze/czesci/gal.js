/* ================= GALERIA: ukończone wzory w dużym formacie; barwy można mieszać, a obraz zapisać ================= */
const GL=()=>[...MM(),...MW()].filter(i=>G0.md.includes(i-4)),hue=i=>(G0.hu||{})[i-4]||0,gAl={i:0,h:0,c:new Map(),r:[],p:0};
/* rysunek samowystarczalny: gradienty i filtry, z których korzysta, dostaje we własnych kopiach */
const solo=(s,z)=>{const D=[],M={},go=x=>x.replace(/(url\(#|href="#)([\w.-]+)/g,(m,p,id)=>{if(!M[id]){const e=document.getElementById(id);if(!e)return m;M[id]=z+id;const q=e.cloneNode(true);q.id=z+id;D.push(go(q.outerHTML))}return p+M[id]});s=go(s);return[D.join(''),s]};
/* obrót barw, po którym zostają intensywne: jasny kolor zachowuje nasycenie względem najżywszej farby w nowym odcieniu
   (żółty nie blednie, gdy przechodzi w błękit), a ciemne tła wahają się między morskim, granatem i śliwką, bez brązów */
const inG=(L,c,H)=>{const a=c*Math.cos(H),b=c*Math.sin(H),l=(L+.3963377774*a+.2158037573*b)**3,m=(L-.1055613458*a-.0638541728*b)**3,s=(L-.0894841775*a-1.291485548*b)**3;return[4.0767416621*l-3.3077115913*m+.2309699292*s,-1.2684380046*l+2.6097574011*m-.3413193965*s,-.0041960863*l-.7034186147*m+1.707614701*s].every(v=>v>-1e-3&&v<1.001)};
const cMax=(L,H)=>{let a=0,b=.4;for(let i=0;i<10;i++){const c=(a+b)/2;inG(L,c,H)?a=c:b=c}return a};
let CUS=null;const cusp=h=>{if(!CUS)CUS=Array.from({length:72},(_,i)=>{let m=0,q=0;for(let L=.4;L<.98;L+=.02){const c=cMax(L,i*Math.PI/36);if(c>m){m=c;q=L}}return q});const x=((h/5)%72+72)%72,i=x|0;return CUS[i]+(CUS[(i+1)%72]-CUS[i])*(x-i)};
const obr=(c,d)=>{const[L,C,H]=hx2(c),h=H*180/Math.PI;if(C<.025||L>.985)return ton(c,0,1,d);
 if(L<.4){const q=((h-150)%360+360)%360+150,s=Math.sin(d*Math.PI/180);return ok2([L,C,(q+s*(s>0?Math.max(0,Math.min(80,400-q)):Math.max(0,Math.min(80,q-150))))*Math.PI/180])}
 const k=cusp(h),n=cusp(h+d),t=L<k?L/k*n:n+(L-k)/(1-k)*(1-n),l=L+(t-L)*.6,N=(h+d)*Math.PI/180;return ok2([l,Math.min(1,C/Math.max(.02,cMax(L,H)))*cMax(l,N),N])};
const shf=h=>{const M={};return s=>s.replace(/url\([^)]*\)|#[0-9a-f]{3,8}\b/gi,c=>{if(c[0]!=='#')return c;if(!M[c]){const n=c.length;M[c]=obr(n>7?c.slice(0,7):n===5?c.slice(0,4):c,h)+(n>7?c.slice(7):n===5?c[4]+c[4]:'')}return M[c]})};
/* mandala w barwach wybranych w galerii (do menu) */
const fulH=i=>{const h=hue(i),s=FULL[i-4](0,undefined,1);if(!h)return s;const[d,b]=solo(s,'h'+i+'-');return shf(h)(`<defs>${d}</defs>${b}`)};
const dgG=(n,o=2)=>{const c=CH[gAl.i],s=c.sc;return c.base*o*2**(s[n%s.length]/12+(n/s.length|0))};
const galHue=h=>{h=((Math.round(h)%360)+360)%360;const f=shf(h);gAl.c.forEach((l,v)=>{const x=h?f(v):v;l.forEach(([e,n])=>e.setAttribute(n,x))});gAl.h=h;$('#gH').value=h;$('#gH').setAttribute('aria-valuetext',h?h+' '+tr('stopni od barw z gry'):tr('barwy z gry'))};
const galSave=()=>{G0.hu={...G0.hu};if(gAl.h)G0.hu[gAl.i-4]=gAl.h;else delete G0.hu[gAl.i-4];store.set('ogolne',G0)};
const galRm=()=>matchMedia('(prefers-reduced-motion:reduce)').matches;
/* jedna plansza galerii: wzór pocięty na warstwy, własne gradienty i spis miejsc, w których jest jakaś barwa */
function galPan(i){const c=CH[i],[d,b]=solo(FULL[i-4](),'g'+ ++gAl.p+'-'),e=document.createElement('div'),q=document.createElement('template'),W=[],M=new Map();e.className='gpn';
 q.innerHTML=`<svg viewBox="-406 -406 812 812" aria-hidden="true">${b}</svg>`;const a=q.content.firstChild;
 /* pierścienie, które się kręcą, dostają osobne warstwy, więc przeglądarka nie maluje wzoru od nowa w każdej klatce */
 [...a.children].forEach(e=>{const h=!c.w&&e.classList.contains('hal');let l=W[W.length-1];if(h||!l||l.h)W.push(l={h,s:a.cloneNode(false)});l.s.append(e)});
 e.innerHTML=`<svg width="0" height="0" class="gd" aria-hidden="true"><defs>${d}</defs></svg>`;W.forEach(l=>e.append(l.s));if(c.w)e.insertAdjacentHTML('beforeend','<i class="sun"></i>');
 e.querySelectorAll('*').forEach(e=>['fill','stroke','stop-color','flood-color','style'].forEach(n=>{const v=e.getAttribute(n);if(v&&/#[0-9a-f]{3,8}\b/i.test(v.replace(/url\([^)]*\)/g,''))){if(!M.has(v))M.set(v,[]);M.get(v).push([e,n])}}));
 gAl.c=M;return{e,spin:t0=>{gAl.r=galRm()?[]:W.filter(l=>l.h).map((l,n)=>{const x=l.s.animate([{transform:'none'},{transform:`rotate(${n%2?-360:360}deg)`}],{duration:(70+n*26)*1e3,iterations:Infinity});if(t0&&t0[n]!=null)x.currentTime=t0[n];return x})}}}
function galDraw(){const i=gAl.i,c=CH[i],L=GL(),w=$('#gw'),n=galPan(i);galHue(hue(i));w.replaceChildren(n.e);n.spin();
 $('#gal').style.background=cardT(c);$('#gT').textContent=tr(c.n);$('#gN').textContent=`${tr(c.w?'Witraż':'Mandala')} ${mPos(i)+1} ${tr('z')} ${ML(i).length}`;$('#gP').textContent=tr(savedL(i)?'Graj dalej':'Zagraj od nowa');$('#gS').textContent=tr('Zapisz obraz');
 w.setAttribute('aria-label',tr(c.n)+'. '+tr('Przemieszaj barwy'));$('#gL').hidden=$('#gR').hidden=L.length<2}
function gal(i){const L=GL();if(!L.length)return;gAl.i=L.includes(i)?i:L[L.length-1];galDraw();const d=$('#gal');if(!d.open){d.showModal();/* menu pod spodem i tak jest zasłonięte, a Safari malowałoby je w każdej klatce */const m=$('#menu');gAl.y=m.scrollTop;m.hidden=true}}
const galGo=k=>{const L=GL();if(L.length<2)return;gAl.i=L[(L.indexOf(gAl.i)+k+L.length)%L.length];galDraw();sfx('in');$('#gw').animate([{opacity:0,transform:`translateX(${k*5}%)`},{opacity:1,transform:'none'}],{duration:340,easing:'ease-out'})};
/* stuknięcie: nowe barwy rozlewają się kręgiem od palca; każda mieszanka jest o złoty kąt dalej, więc długo się nie powtarzają */
async function galMix(x=50,y=50){const h=gAl.h+137.5,w=$('#gw');[0,2,4].forEach((k,j)=>ac&&note(dgG(k+(gAl.h/45|0)%4),j*.09,1.6,.1));if(galRm()){galHue(h);return galSave()}
 const t0=gAl.r.map(a=>a.currentTime),n=galPan(gAl.i),o={duration:1150,easing:'cubic-bezier(.35,0,.35,1)'},f=document.createElement('i');galHue(h);galSave();n.e.style.opacity=.01;w.append(n.e);n.spin(t0);
 /* najpierw przeglądarka maluje nową planszę, dopiero potem rusza ruch, więc nie ma zacięcia w połowie */
 await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));if(n.e.parentNode!==w)return;n.e.style.opacity='';
 f.className='fal';f.style.cssText=`left:${x}%;top:${y}%`;w.append(f);f.animate([{transform:'translate(-50%,-50%) scale(0)',opacity:1},{opacity:.9,offset:.5},{transform:'translate(-50%,-50%) scale(1)',opacity:0}],o).onfinish=()=>f.remove();
 /* Firefox i Safari liczą ruchome wycięcie na procesorze, więc tam barwy po prostu się przenikają */
 n.e.animate(WKT||CSS.supports('-moz-appearance','none')?[{opacity:0},{opacity:1,offset:.7},{opacity:1}]:[{clipPath:`circle(0% at ${x}% ${y}%)`},{clipPath:`circle(150% at ${x}% ${y}%)`}],o).onfinish=()=>{while(n.e.parentNode===w&&w.firstChild!==n.e)w.firstChild.remove()}}
/* płótno zapisane jako plik PNG; napis na przycisku mówi, jak poszło */
/* w zamkniętej ramce (podgląd pliku w innej aplikacji) przeglądarka po cichu blokuje pobieranie */
async function galZap(v,nm,b,t){if(self!==top&&self.origin==='null'){b.textContent=tr('Tylko w przeglądarce');setTimeout(()=>b.textContent=t,2600);return}try{const f=await new Promise(r=>v.toBlob(r,'image/png'));if(!f)throw 0;const a=document.createElement('a');a.href=URL.createObjectURL(f);a.download=nm.toLowerCase().replace(/ł/g,'l').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,'-')+'.png';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),2e4);b.textContent=tr('Zapisany')}catch(e){b.textContent=tr('Nie udało się zapisać')}setTimeout(()=>b.textContent=t,2600)}
/* obraz 2400 × 2400: jeden rysunek ze wszystkim w środku, przemalowany na płótno */
async function galPng(){const b=$('#gS'),n=2400,N='http://www.w3.org/2000/svg',s=document.createElementNS(N,'svg');if(gAl.z)return;gAl.z=1;b.textContent=tr('Zapisuję…');await sleep(40);
 try{[['viewBox','-406 -406 812 812'],['width',n],['height',n]].forEach(([k,v])=>s.setAttribute(k,v));[...$('#gw').querySelectorAll('.gpn')].pop().querySelectorAll(':scope>svg').forEach(l=>[...l.children].forEach(e=>s.append(e.cloneNode(true))));
  const m=new Image();await new Promise((ok,er)=>{m.onload=ok;m.onerror=er;m.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(new XMLSerializer().serializeToString(s))});
  const v=document.createElement('canvas');v.width=v.height=n;v.getContext('2d').drawImage(m,0,0,n,n);await galZap(v,tr(CH[gAl.i].w?'Witraż':'Mandala')+' '+tr(CH[gAl.i].n),b,tr('Zapisz obraz'))}catch(e){b.textContent=tr('Nie udało się zapisać');setTimeout(()=>b.textContent=tr('Zapisz obraz'),2600)}
 gAl.z=0}
function galBoot(){const d=$('#gal'),r=$('#gH'),w=$('#gw');let q=0,x0=null,z=0;r.style.setProperty('--tr',`linear-gradient(90deg,${rep7(i=>ton(kbr(i/7),.02)).join()})`);
 r.oninput=()=>{const h=+r.value,k=h/30|0;if(k!==z&&ac)note(dgG(k),0,.7,.07);z=k;if(!q)q=requestAnimationFrame(()=>{q=0;galHue(+r.value)})};r.onchange=()=>{galHue(+r.value);galSave()};
 $('#gL').onclick=()=>galGo(-1);$('#gR').onclick=()=>galGo(1);$('#gS').onclick=galPng;$('#gP').onclick=()=>{const i=gAl.i;d.close();audioOn();wejdz(CH[i].w?2:1,()=>start(i,savedL(i)))};
 w.onpointerdown=e=>{x0=e.clientX};w.onclick=e=>{const k=x0==null?0:e.clientX-x0;x0=null;audioOn();if(Math.abs(k)>44)galGo(k>0?-1:1);else{const q=w.getBoundingClientRect();galMix((e.clientX-q.left)/q.width*100,(e.clientY-q.top)/q.height*100)}};
 w.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();audioOn();galMix()}};
 document.addEventListener('keydown',e=>{if(d.open&&!$('#pra').open&&e.target!==r&&(e.key==='ArrowLeft'||e.key==='ArrowRight')){e.preventDefault();galGo(e.key==='ArrowLeft'?-1:1)}});
 d.addEventListener('close',()=>{gAl.c=new Map();gAl.r=[];w.innerHTML='';if($('#game').hidden){menu();$('#menu').scrollTop=gAl.y}});
 $('#mGal').onclick=()=>{audioOn();gal(gAl.i)}}
