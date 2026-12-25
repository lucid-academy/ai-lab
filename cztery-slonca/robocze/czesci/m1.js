/* ================= MANDALA 1: Nasiono ================= */
const A1={b:'#2a1470',d:'#140a35',c:'#ff4766',p:'#ff9d4a',w:'#fff3da',t:'#00a99f',m:'#b4ffe2',g:'#ffcb30',v:'#8a4dff',l:'#5b3fc4'};
/* płatki: [zewnętrzny, wewnętrzny, żyłka] */
const F1={bg:gr('#7a24c9','#2f1680','#150a45'),bg0:gu(560,'#a02bd6','#4a1ea8','#1b0c5a'),t:[gv('#8dffd0','#00c2b0','#0b57b8'),gv('#dcffee','#49ead0','#0f9fd6'),A1.m],c:[gv('#ff8fd0','#ff2f7a','#a3127a'),gv('#ffd3ec','#ff70a6','#ff3b52'),'#ffe0ea'],p:[gv('#ffe45c','#ff9430','#f2364a'),gv('#fff8cc','#ffd257','#ff7f3a'),'#ff5a4a'],g:[gv('#fff07a','#ffb321','#ff5f2e'),gv('#fffbe0','#ffe58a','#ffb347'),'#ff7a3a'],
 v:[gv('#ff6fe0','#8b34f5','#2e138f'),gv('#ff9bea','#a555ff','#4a22c0'),'#ffc2f5'],u:[gv('#5fd0ff','#4b45ec','#23107a'),gv('#a4e9ff','#6b7bff','#3a27b0'),'#c9f1ff'],o:ga(100,116,'#ff9a1c','#ffe88a','#ffae22'),z:gu(206,'#3d1190','#1c0b52','#120732')};
const s1Bg=()=>R(0,0,400,400,F1.bg)+G('translate(200,200)',rep(5,j=>rep(7,i=>C((i-3)*66+(j%2)*33,(j-2)*57*1.2,66,'none',sk1(A1.l,1.4))))+rot(24,i=>L('M0,-196 V-282',A1.l,1.4)));
const s1Pet=(r0,r1,w,a,b,c,ln)=>P(petal(r0,r1,w),a,sk1(A1.d,2.2))+P(petal(r0+(r1-r0)*.12,r1-(r1-r0)*.13,w*.62),b)+(ln?L(`M0,${-r0-6} V${-r1+(r1-r0)*.2}`,c,2)+[-1,1].map(s=>L(`M0,${-r0-(r1-r0)*.22} Q${s*w*.3},${-r0-(r1-r0)*.45} ${s*w*.18},${-r1+(r1-r0)*.32}`,c,1.6)).join(''):'');
const s1Wr=lit=>G('translate(200,200)',rot(12,()=>s1Pet(104,196,30,...F1.t,1),15)+rot(12,i=>s1Pet(104,190,33,...(i===3&&!lit?[F1.g[0],A1.w,A1.c]:i%2?F1.c:F1.p),1))
 +`<path d="${annulus(116,100)}" fill="${F1.o}" fill-rule="evenodd" ${sk1(A1.d,2.2)}/>`+dots(36,108,3,A1.d)+(lit?dots(12,150,4,A1.g):bead(152,0,8)));
const s1Bud=(open,k=1)=>open?rot(12,()=>s1Pet(20,97,24,...F1.c,1),15)+rot(12,()=>s1Pet(16,86,20,...F1.p,1))+rot(8,()=>s1Pet(10,56,17,gv('#fffbe6','#ffe9a8','#ffb84a'),'#fffdf2',A1.g))+dots(16,24,2.4,A1.g)+C(0,0,20,A1.g,sk1(A1.d,1.6))+C(0,0,40,'url(#glow)')
 :C(0,0,74,A1.d)+rot(7,()=>P('M0,-6 C-34,-14 -46,-52 -8,-74 C30,-74 44,-40 0,-6Z',F1.t[0],sk1(A1.d,2.2))+L('M0,-10 C-16,-26 -18,-50 -4,-66',A1.m,1.5))+rot(6,()=>P('M0,-4 C-26,-10 -34,-38 -4,-54 C24,-52 30,-28 0,-4Z',F1.c[0],sk1(A1.d,1.8))+L('M0,-8 C-10,-20 -12,-36 -2,-46','#ffd3ec',1.3),20)+rot(5,()=>P('M0,-2 C-16,-6 -20,-24 -2,-34 C14,-32 18,-16 0,-2Z',F1.p[0],sk1(A1.d,1.4)),40)+C(0,0,9,A1.d)+C(0,0,5,A1.v);
const s1Core=f=>s1Bg()+G('translate(200,200)',dots(24,146,3.4,A1.v)+rot(12,()=>P(petal(112,180,20),'none',sk1(A1.v,2)))+C(0,0,99,F1.z,sk1(A1.v,3))+dots(24,88,2.6,A1.g)+s1Bud(f.seed));
V.s_core={name:'pąk',draw:f=>s1Core(f),hs:[{r:[120,120,160,160],to:'s_bud',n:'środek kwiatu'}]};
V.s_wr={cut:1,name:'wieniec z płatków',draw:f=>s1Wr(f.seed),hs:[{r:[304,154,92,92],to:'s_pet',n:'świecący płatek',if:f=>!f.seed}]};
V.s_all={name:'kwiat',draw:f=>s1Core(f)+s1Wr(f.seed),hs:f=>f.seed?[]:V.s_wr.hs,peel:{top:'s_wr',under:'s_core',set:'open'}};
/* płatek z bliska: żyłka jest rowkiem, który dochodzi do prawej krawędzi */
V.s_pet={name:'płatek',out:f=>f.open?'s_wr':'s_all',draw:f=>R(0,0,400,400,gd('#7a24c9','#2f1680','#150a45'))+G('translate(-200,200) rotate(90)',rot(24,()=>L('M0,-300 V-900',A1.l,2),7.5))
 +[-1,1].map(s=>P(`M-60,${200+s*30} C60,${200+s*250} 300,${200+s*250} 420,${200+s*120} L420,${200+s*320} H-60Z`,gh('#0b57b8','#00b9b0','#8dffd0'),sk1(A1.d,5))+L(`M-20,${200+s*120} C90,${200+s*238} 280,${200+s*250} 420,${200+s*190}`,A1.m,4)).join('')
 +P('M-60,200 C40,-20 250,-10 382,200 C250,410 40,420 -60,200Z',gh('#ff5f2e','#ffb321','#fff07a'),sk1(A1.d,6))+P('M-40,200 C60,24 236,36 346,200 C236,364 60,376 -40,200Z',gh('#ffc06a','#fff0bd','#fffdf0'))
 +rep(9,i=>{const t=.2+i*.082,u=1-t,X=-40*u**3+180*u*u*t+708*u*t*t+346*t**3,H=(200-(200*u**3+72*u*u*t+108*u*t*t+200*t**3))*.86,x=X-H*.62;return[-1,1].map(s=>L(`M${x.toFixed(1)},200 C${(x+(X-x)*.3).toFixed(1)},${(200+s*H*.2).toFixed(1)} ${(x+(X-x)*.62).toFixed(1)},${(200+s*H*.62).toFixed(1)} ${X.toFixed(1)},${(200+s*H).toFixed(1)}`,i%2?A1.c:'#ff9a3c',3.4)).join('')})
 +groove('M96,200 H404',A1.d,A1.g,8)+C(96,200,36,A1.d)+rot(12,()=>'',0)+G('translate(96,200)',rot(12,()=>P(petal(26,48,8),F1.c[0],sk1(A1.d,1.6)))+C(0,0,27,A1.v,sk1(A1.g,3)))+(f.seed?'':bead(96,200,17))};
const s1Spi=[...lin(-14,200,18,200,4),...spi(200,200,182,0,-90,630,170)];
/* pąk z bliska: ten sam rowek wchodzi z lewej i zwija się do środka */
V.s_bud={name:'pąk z bliska',out:'s_core',draw:f=>f.seed?s1Bg()+G('translate(200,200) scale(2)',s1Bud(1)):R(0,0,400,400,A1.d)+G('translate(200,200)',rot(9,i=>P('M0,-24 C-120,-50 -170,-190 -30,-262 C110,-262 150,-140 0,-24Z',i%2?gv('#8dffd0','#00c2b0','#0b57b8'):gv('#4fe3ff','#128fd8','#3a27b0'),sk1(A1.d,5))+L('M0,-40 C-60,-90 -70,-170 -16,-236 M4,-60 C10,-120 30,-170 40,-210',A1.m,3))+rot(7,i=>P('M0,-14 C-76,-34 -100,-116 -14,-160 C70,-156 88,-84 0,-14Z',i%2?gv('#ff6fe0','#c22bd0','#6a1cb0'):F1.c[0],sk1(A1.d,4))+L('M0,-26 C-34,-60 -36,-108 -8,-138','#ffd3ec',3),12)+rot(6,()=>P('M0,-6 C-44,-18 -56,-68 -6,-94 C40,-90 50,-46 0,-6Z',F1.p[0],sk1(A1.d,3)),30)+C(0,0,24,A1.d,sk1(A1.g,3))+C(0,0,8,A1.v))+groove(pth(s1Spi),A1.d,A1.g,8)+G('translate(200,200)',C(0,0,17,A1.d,sk1(A1.g,4)))};
FULL[1]=ln=>`<rect x="-406" y="-406" width="812" height="812" fill="${ln?'none':F1.bg0}"/>`+K('hal',rot(24,i=>s1Pet(230,560,76,...(i%2?F1.v:F1.u),1)))
 +K('hal',rot(16,i=>s1Pet(196,400,72,...F1.t,1),11.25)+dots(32,376,7,A1.g,5.6))+K('hal',rot(16,i=>s1Pet(170,352,64,...(i%2?F1.c:F1.p),1)))
 +K('hal',C(0,0,206,F1.z,sk1(A1.g,6))+dots(48,194,4,A1.g)+rot(12,()=>s1Pet(60,184,44,...F1.g,1),15)+rot(12,()=>s1Pet(50,160,38,...F1.v,1)))+K('hal',C(0,0,86,F1.z,sk1(A1.g,5))+rot(10,()=>s1Pet(16,80,22,...F1.p,1)))+C(0,0,34,A1.g,sk1(A1.d,3))+C(0,0,70,'url(#glow)');
CH.push({n:'Nasiono',m:1,num:'1',e:'g',bg:'#2a1470',sc:[0,2,4,7,9,12],base:196,t:[['s_all',0]],f:{},card:()=>mandCard(5),
 rules:[
 {st:1,a:'s_pet',b:'s_bud',dir:'h',if:f=>!f.seed,run:async(a,b)=>{const g=await roll([[a.slot,lin(96,200,400,200)],[b.slot,s1Spi.slice(3)]],3600,{keep:1,ease:1});sfx('chime');S.f.seed=1;fade(a);await fade(b);await anim(g,[{opacity:1},{opacity:0}],500);g.remove()}},
 {st:2,stack:1,a:'s_wr',b:'s_core',if:f=>f.seed,run:async(a,b)=>{await sleep(250);await finishM(b.slot)}}],
 steps:[
 {done:f=>f.open,peel:'s_all',h:'Wieniec płatków leży na pąku. Odsuń go na wolne pole.'},
 {done:f=>f.seed,adj:['s_pet','s_bud','h'],h:'Jeden płatek świeci, bo leży w nim koralik. Rowek w płatku prowadzi w prawo, a do pąka wchodzi podobny rowek z lewej.'},
 {done:f=>f.fin,stack:['s_wr','s_core'],h:'Pąk się otworzył. Oddal oba obrazy i odłóż wieniec na jego miejsce.'}]});
