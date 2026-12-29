/* ================= MANDALE: wspólne ================= */
const pm=(r,a)=>[r*Math.sin(a*Math.PI/180),-r*Math.cos(a*Math.PI/180)];
const on=(n,r,fn,o=0)=>rot(n,i=>`<g transform="translate(0,${-r})">${fn(i)}</g>`,o);
const dots=(n,r,s,c,o=0,e='')=>rot(n,()=>C(0,-r,s,c,e),o);
const sk1=(c,w)=>`stroke="${c}" stroke-width="${w}" stroke-linejoin="round"`;
/* punkty -> ścieżka; slot przesuwa na pole planszy */
const pth=(p,s)=>{const[x,y]=s==null?[0,0]:bp(s,0,0);return p.map(([a,b],i)=>(i?'L':'M')+(a+x).toFixed(1)+','+(b+y).toFixed(1)).join('')};
const lin=(x0,y0,x1,y1,n=8)=>Array.from({length:n+1},(_,i)=>[x0+(x1-x0)*i/n,y0+(y1-y0)*i/n]);
const spi=(cx,cy,r0,r1,a0,a1,n=90)=>Array.from({length:n+1},(_,i)=>{const t=i/n,[x,y]=pm(r0+(r1-r0)*t,a0+(a1-a0)*t);return[cx+x,cy+y]});
const beadArt=(r=15)=>C(0,0,r*3.1,'url(#glow)')+C(0,0,r,'#fff3c4',sk1('#c98a1e',r*.16))+C(-r*.3,-r*.35,r*.28,'#fff');
const bead=(x,y,r)=>G(`translate(${x},${y})`,beadArt(r));
const groove=(d,c1,c2,w=9)=>L(d,c1,w+5)+L(d,c2,w);
/* koralik jedzie rowkiem przez kilka pól: [[slot,punkty],...] */
const roll=(segs,ms,o={})=>slide(beadArt(o.r||15),segs.map(([s,p],i)=>{const q=pth(p,s);return i?q.replace('M','L'):q}).join(''),ms,{trail:o.trail||'#ffd968',w:o.w||7,...o});
const FULL={};
/* kolejność mandal od najłatwiejszej; numer rozdziału jest stały, więc zapisy i notki nie zależą od kolejności */
const MORD=[5,6,7,13,8,14,9,15,10,18,24,17,16,11,12],MM=()=>MORD.filter(i=>CH[i]),WORD=[19,20,21,22,23],MW=()=>WORD.filter(i=>CH[i]),ML=ch=>CH[ch].w?MW():MM(),mPos=ch=>ML(ch).indexOf(ch);
const mOpen=(p,M=MM())=>!p||M.slice(p-1).some(c=>G0.md.includes(c-4));
const mandCard=i=>{const k=i-5;return `<svg class="big" viewBox="-406 -406 812 812" aria-hidden="true"><g class="spinslow">${FULL[k+1](1)}</g></svg><div><svg class="rmk" viewBox="-406 -406 812 812" width="190" height="190" aria-hidden="true">${FULL[k+1](0,undefined,1)}</svg><p>${tr(CH[i].w?'Witraż':'Mandala')} ${mPos(i)+1} ${tr('z')} ${ML(i).length}</p><h2>${tr(CH[i].n)}</h2></div>`};
/* poziom ukończony: z kafla (albo z całej planszy) wyrasta pełna mandala, potem kamera wpada w jej środek */
async function finishM(slot){busy=true;const ch=S.ch,k=ch-4,q=S;if(q.kon)return;q.kon=1;clearMarks();luna();S.f.fin=1;step(lv().steps.length-1);zwojU();await sleep(500);
 const ml=slot!=null&&slot>=0&&lv().mal&&await lv().mal(slot);if(S!==q)return;
 const e=document.createElementNS('http://www.w3.org/2000/svg','svg');e.id='mand';e.setAttribute('viewBox','-406 -406 812 812');e.innerHTML=FULL[k]();board.append(e);
 if(ml){await anim(e,[{opacity:0},{opacity:1}],400);ml.remove()}
 const[x,y]=slot==null||slot<0?[0,0]:bp(slot,200,200),d=slot==null?'scale(.96)':slot<0?'none':`translate(${(x-406)/UN*100}%,${(y-406)/UN*100}%) scale(.493)`;sfx('lit');
 if(!ml)await anim(e,[{opacity:0,transform:d},{opacity:1,transform:d,offset:.35},{opacity:1,transform:'none'}],1900);
 e.querySelectorAll('.hal').forEach((h,i)=>anim(h,[{transform:'none'},{transform:`rotate(${i%2?-45:45}deg)`}],3600,'ease-in-out'));
 const g=document.createElementNS(e.namespaceURI,'circle');g.setAttribute('r',400);g.setAttribute('fill','url(#glow)');e.append(g);sfx('match');anim(g,[{opacity:0,transform:'scale(.05)'},{opacity:.9,transform:'scale(.7)'},{opacity:0,transform:'scale(1.4)'}],2600);
 if(!G0.md.includes(k))G0.md.push(k);const nx=ML(ch)[mPos(ch)+1];store.set('ogolne',G0);await sleep(3300);if(S!==q)return;
 if(nx==null){S.f.end=1;save();return CH[ch].w?witEnd(e):typeof sandEnd==='function'?sandEnd(e):menu()}
 S.done=1;const ng=goNext(sk(ch),ch,nx);sfx('in');await Promise.all([anim(e,[{transform:'none',opacity:1},{transform:'scale(7)',opacity:1}],1100,'cubic-bezier(.6,0,.9,.4)'),sleep(650).then(()=>{if(S===q)return start(nx,ng)})])}
