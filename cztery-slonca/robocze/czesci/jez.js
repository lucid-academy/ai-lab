/* ================= JĘZYK: gra otwiera się po angielsku, polski jest do wyboru ================= */
/* Napisy w kodzie są po polsku, a EN podaje ich angielskie wersje; notki mają osobny spis NEN. Zbiór BRK łapie w testach napisy bez tłumaczenia. */
let LG='en';const BRK=new Set();
const enZ=s=>{for(const[r,f]of ENP){const m=r.exec(s);if(m)return f(m)}BRK.add(s);return s};
const tr=s=>LG==='pl'||!s?s:EN[s]??enZ(s);
/* stałe napisy ze strony: [element albo węzeł, atrybut, tekst przed, polski napis, tekst po]; spis par HTP układa build.js */
const HTL=[];
const jezB=()=>{const w=document.createTreeWalker(document.body,5);for(let n=w.currentNode;n;n=w.nextNode()){if(n.nodeType===3){const t=n.data.trim(),i=n.data.indexOf(t),p=n.parentNode;if(HTP[t])HTL.push(p.childNodes.length===1?[p,'',n.data.slice(0,i),HTP[t],n.data.slice(i+t.length)]:[n,'',n.data.slice(0,i),HTP[t],n.data.slice(i+t.length)])}
 else if(n.nodeType===1)for(const a of['aria-label','title']){const v=n.getAttribute(a);if(v&&HTP[v])HTL.push([n,a,'',HTP[v],''])}}};
const jezH=()=>{document.documentElement.lang=LG;document.title=tr('Cztery Słońca');HTL.forEach(([n,a,p,t,q])=>{if(a)n.setAttribute(a,tr(t));else n[n.nodeType===3?'data':'textContent']=p+nbs(tr(t))+q});
 document.querySelectorAll('.jez').forEach(b=>{b.textContent=LG==='pl'?'English':'Polski';b.lang=LG==='pl'?'en':'pl'})};
const jezP=()=>`<button class="jez" lang="${LG==='pl'?'en':'pl'}">${LG==='pl'?'English':'Polski'}</button>`;
/* zmiana języka działa od razu: odświeża wszystko, co akurat widać */
function jezyk(l){if(l===LG)return;LG=l;G0.lg=l;store.set('ogolne',G0);jezH();rsOff();snd();if(IN.jz)IN.jz();if(WY.jz)WY.jz();if($('#codex').open)drawCodex();
 if(!$('#menu').hidden)return menu();
 if(S){const c=lv();$('#title').textContent=c.num+'. '+tr(c.n);S.t.forEach(paint);document.querySelectorAll('#mand .ring').forEach((g,i)=>g.setAttribute('aria-label',ringL(i)));clearMarks();hintLvl=zwH0();hintUI(S.m&&!S.done&&dif()!==2?c.lock.h:'');zwojR();if(!$('#fin').hidden)endBox(...endBox.q)}}
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('.jez');if(b)jezyk(LG==='pl'?'en':'pl')});
