/* ================= MANDALE ================= */
const rot=(n,fn,o=0)=>rep(n,i=>`<g transform="rotate(${(i*360/n+o).toFixed(2)})">${fn(i)}</g>`);
const petal=(r0,r1,w)=>{const m=r0+(r1-r0)*.55;return `M0,${-r0} C${-w},${-m} ${-w*.7},${-(r1-(r1-r0)*.12)} 0,${-r1} C${w*.7},${-(r1-(r1-r0)*.12)} ${w},${-m} 0,${-r0}Z`};
const starPoly=(n,k,r,o=0)=>{let d='';for(let i=0;i<n;i++){const p=a=>pol(r,o+a*360/n);d+=`M${p(i)}L${p(i+k)}`}return d};
/* liniowa rozeta o promieniu 100, każda kultura ma własną geometrię */
const ROS={
 g:(c,w)=>C(0,0,98,'none',`stroke="${c}" stroke-width="${w}"`)+rot(12,()=>C(0,-40,40,'none',`stroke="${c}" stroke-width="${w}"`))+rot(24,()=>L('M0,-82 L-6,-96 M0,-82 L6,-96',c,w))+C(0,0,14,'none',`stroke="${c}" stroke-width="${w}"`),
 n:(c,w)=>L(starPoly(16,5,96),c,w)+L(starPoly(8,3,60,22.5),c,w)+C(0,0,98,'none',`stroke="${c}" stroke-width="${w}"`)+rot(8,()=>C(0,-77,7,'none',`stroke="${c}" stroke-width="${w}"`))+rot(8,()=>L('M0,-6 V-24 M-5,-19 L0,-13 L5,-19',c,w)),
 a:(c,w)=>[0,22.5,45,67.5].map(a=>`<g transform="rotate(${a})">${R(-66,-66,132,132,'none',`stroke="${c}" stroke-width="${w}"`)}</g>`).join('')+rot(16,()=>P('M-10,-50 V-42 H-5 V-34 H5 V-42 H10 V-50Z','none',`stroke="${c}" stroke-width="${w}"`))+[98,54,28,12].map(r=>C(0,0,r,'none',`stroke="${c}" stroke-width="${w}"`)).join(''),
 j:(c,w)=>rot(16,()=>P(petal(18,96,22),'none',`stroke="${c}" stroke-width="${w}"`))+rot(8,()=>P(petal(6,46,15),'none',`stroke="${c}" stroke-width="${w}"`))+C(0,0,98,'none',`stroke="${c}" stroke-width="${w}"`)+C(0,0,8,'none',`stroke="${c}" stroke-width="${w}"`)};
const ros=(k,x,y,r,c,o=.4,w=1.6)=>`<g transform="translate(${x},${y}) scale(${r/100})" opacity="${o}">${ROS[k](c,w*100/r)}</g>`;
/* płatki dookoła tarczy: cztery warstwy, od r=360 na zewnątrz */
const MC={g:[gT,gC,'#f7b72c',gB],n:[nT,nY,nG,nN],a:[aT,aO,aR,aB],j:[jP,jC,jV,jK]};
const halo=k=>{const g3=x=>gv(ton(x,.1,1,12),x,ton(x,-.1,1.05,-16)),[a,b,c]=MC[k].slice(0,3).map(g3),ink=MC[k][3],s=`stroke="${ink}" stroke-width="4"`;
 const lay={g:[()=>rot(16,()=>P(petal(300,560,74),a,s)+P(petal(330,520,36),b,s)),()=>rot(16,()=>P(petal(300,470,62),c,s)+C(0,-420,10,ink),11.25),()=>rot(32,i=>P('M-34,-352 L0,-412 L34,-352Z',i%2?b:ink,s))],
  n:[()=>rot(12,()=>P('M0,-590 L96,-440 L0,-300 L-96,-440Z',a,s)+P('M0,-540 L58,-440 L0,-340 L-58,-440Z',ink)+P('M0,-505 L36,-440 L0,-375 L-36,-440Z',c,s)),()=>rot(12,()=>P('M0,-500 L70,-400 L0,-300 L-70,-400Z',b,s)+rune(4,0,-428,2.2,ink),15),()=>rot(24,i=>C(0,-376,30,i%2?a:c,s)+C(0,-376,13,ink))],
  a:[()=>rot(12,()=>P('M-120,-330 V-400 H-84 V-450 H-48 V-500 H-20 V-560 H20 V-500 H48 V-450 H84 V-400 H120 V-330Z',a,s)+P('M-60,-330 V-410 H-32 V-460 H32 V-410 H60 V-330Z',b,s)),()=>rot(12,()=>P('M-66,-330 V-392 H-40 V-430 H-16 V-470 H16 V-430 H40 V-392 H66 V-330Z',c,s)+jade(0,-406,17),15),()=>rot(36,i=>R(-26,-392,52,40,i%2?b:c,s)+R(-9,-381,18,18,ink))],
  j:[()=>rot(12,()=>P(petal(280,570,104),a,s)+P(petal(320,520,58),b,s)+L('M0,-340 V-480',jV,5)),()=>rot(12,()=>P(petal(280,480,88),c,s)+P(petal(310,440,46),b,s),15),()=>rot(36,i=>C(0,-366,34,i%2?b:jI,s)+C(0,-366,18,'none',s))]}[k];
 return lay.map((f,i)=>`<g class="hal h${i}">${f()}</g>`).join('')};
const BANDS=[[360,296],[296,190],[190,118],[118,0]];
const mThread=(r1,r0)=>{let d='';const n=24;for(let i=0;i<=n;i++){const r=r1+(Math.max(r0,30)-r1)*i/n,a=(360-r)/330*170,[x,y]=pol(r,a);d+=(i?'L':'M')+x+','+y}return [0,180].map(q=>`<g transform="rotate(${q})"><path d="${d}" fill="none" stroke="#fffbe8" stroke-width="25"/><path d="${d}" fill="none" stroke="${INK}" stroke-width="17"/><path d="${d}" fill="none" stroke="#e0402f" stroke-width="12"/></g>`).join('')};
const annulus=(a,b)=>`M${-a},0A${a},${a} 0 1 1 ${a},0A${a},${a} 0 1 1 ${-a},0Z`+(b?`M${-b},0A${b},${b} 0 1 0 ${b},0A${b},${b} 0 1 0 ${-b},0Z`:'');
const ringL=i=>tr('Obróć pierścień')+` ${i+1} `+tr('z 4, licząc od zewnątrz');
const mandala=k=>`<defs>${BANDS.map(([a,b],i)=>`<clipPath id="bn${i}"><path clip-rule="evenodd" d="${annulus(a,b)}"/></clipPath>`).join('')}</defs>${R(-406,-406,812,812,gr(...{g:['#43e0c8','#1492bc','#0b3c80'],n:['#6a5cf0','#3a34b8','#141a5c'],a:['#ff4f7c','#b01f78','#481668'],j:['#ffd2d0','#ff8aa4','#d83a74']}[k]))}${halo(k)}`
 +BANDS.map(([a,b],i)=>`<g class="ring" data-i="${i}" tabindex="0" role="button" aria-label="${ringL(i)}">${C(0,0,a,'transparent')}<g pointer-events="none" clip-path="url(#bn${i})">${DISC[k]()}${mThread(a,b)}</g><path class="edge" pointer-events="none" d="${annulus(a,b)}" fill="none" stroke="${MC[k][3]}" stroke-width="5"/></g>`).join('')+C(0,0,30,'#ffd15a',`stroke="${MC[k][3]}" stroke-width="5" class="hub"`);
