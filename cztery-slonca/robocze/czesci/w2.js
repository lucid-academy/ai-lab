/* ================= WITRAŻ 2: Bifrost. Trzy puste łuki w ołowianej ramie i trzy zmysły Heimdalla ================= */
/* środek tęczy i promienie trzech łuków są takie same w ramie i we wszystkich obrazach, w których łuk się chowa */
const X20=200,Y20=262,R20={r:[150,184],g:[113,147],b:[76,110]},B20={r:['#ff1f3c','#ff5a1c','#ff8a12'],g:['#12c850','#7ae02a','#08b07a'],b:['#1c48e8','#2aa0ff','#12c8f0']};
const luk20=(k,o={})=>{const[r0,r1]=R20[k],n=o.n||9;let s='',d='';for(let i=0;i<n;i++){const w=wyc(X20,Y20,r0,r1,-90+i*180/n,-90+(i+1)*180/n);s+=P(w,sz(nier(B20[k][i%3],i,1)));d+=w}return`<g class="l20${k}">${s}</g>`+(o.w===0?'':ol(d,o.w||5))};
/* rama: ołów z trzema otworami; zapełnione łuki mają szkło */
const ram20=f=>['r','g','b'].map(k=>f['c'+k]?luk20(k):'').join('')+[186.500,148.500,111.500,74.500].map(r=>`<path d="M${X20-r},${Y20} A${r},${r} 0 0 1 ${X20+r},${Y20}" fill="none" stroke="${OL}" stroke-width="7.500"/><path d="M${X20-r},${Y20} A${r},${r} 0 0 1 ${X20+r},${Y20}" fill="none" stroke="${OL2}" stroke-width="1.4"/>`).join('')
 +[-1,1].map(d=>ol(`M${X20+d*70},${Y20} H${X20+d*191}`,9)).join('')+[-60,-30,0,30,60].map(a=>{const p=r=>pm(r,a).map(f2);return['r','g','b'].filter(k=>!f['c'+k]).map(k=>{const[x,y]=p(R20[k][0]),[u,v]=p(R20[k][1]);return ol(`M${X20+x},${Y20+y} L${X20+u},${Y20+v}`,4)}).join('')}).join('');
/* ---- barwy Północy ---- */
const NOC=['#ffe8a0','#38e0d0','#1a8af0','#3a3ae8','#4a1ed0','#2a1298'];
const zorz=(y,a,A,o=1)=>{let s='',d='';const n=14,w=30,yy=(i,k)=>y+a*Math.sin(i*.75+k*.9)+k*46+Math.cos(i*1.7)*8;for(let k=0;k<A.length;k++)for(let i=0;i<n;i++){const x=-10+i*w,p=`M${x},${f2(yy(i,k))} L${x+w},${f2(yy(i+1,k))} L${x+w},${f2(yy(i+1,k+1))} L${x},${f2(yy(i,k+1))}Z`;s+=P(p,sz(nier(A[k],i,k)));d+=p}return`<g${o<1?` opacity="${o}"`:''}>${s}${ol(d,3)}</g>`};
const swier=(x,y,h,c=['#0a8a5a','#12b06a','#0a6a5a'])=>G(`translate(${x},${y})`,szyb([[`M-5,0 H5 V-${f2(h*.2)} H-5Z`,'#a85a1c'],[`M0,-${h} L${f2(h*.2)},-${f2(h*.62)} H-${f2(h*.2)}Z`,c[1]],[`M-${f2(h*.13)},-${f2(h*.62)} H${f2(h*.13)} L${f2(h*.29)},-${f2(h*.36)} H-${f2(h*.29)}Z`,c[0]],[`M-${f2(h*.18)},-${f2(h*.36)} H${f2(h*.18)} L${f2(h*.36)},-${f2(h*.12)} H-${f2(h*.36)}Z`,c[2]]],3));
/* Heimdall w całości, mały: stopy w (0,0), wysokość ok. 124 */
const heimM=()=>szyb([['M-34,0 L-26,-70 L-14,-80 L-8,0Z','#2a3ae8'],['M34,0 L26,-70 L14,-80 L8,0Z','#1c8af0'],['M-14,-80 H14 L20,0 H-20Z','#fbf4ff'],['M-17,-46 H17 L18,-37 H-18Z','#ffc42a']],3.6)+L('M38,4 V-122',OL,7)+L('M38,4 V-122','#ffb23a',3)+P('M38,-140 L46,-120 L38,-112 L30,-120Z','#d8f0ff',`stroke="${OL}" stroke-width="2.6" stroke-linejoin="round"`)+G('translate(0,-98) scale(.52)',glH());
/* głowa Heimdalla: biały bóg ze złotą przepaską i rogami barana */
const rogB=(c='#ffc42a')=>[-1,1].map(d=>G(`scale(${d},1)`,szyb([['M20,-24 C44,-52 78,-34 72,0 C68,24 40,26 38,6 C37,-6 52,-10 54,2 C62,-6 58,-24 46,-22 C36,-20 32,-12 28,-6Z',c]],4)+L('M34,-36 L39,-25 M50,-40 L49,-27 M64,-30 L57,-21 M70,-14 L59,-11 M70,4 L58,3',OL,2.6))).join('');
const glH=(o={})=>P('M-28,-12 C-38,-50 38,-50 28,-12 C38,20 34,50 22,62 C20,44 22,20 18,0 H-18 C-22,20 -20,44 -22,62 C-34,50 -38,20 -28,-12Z',sz('#fff0b0'),`stroke="${OL}" stroke-width="4"`)+szyj('#fff4ec')+twarz({s:'#fff0e4',e:'#0a9af0',m:2,...o})+P('M-27,-16 C-24,-46 24,-46 27,-16 C14,-26 -14,-26 -27,-16Z',sz('#fff0b0'),`stroke="${OL}" stroke-width="3.4"`)+P('M-28,-15 Q0,-30 28,-15 L28,-22 Q0,-38 -28,-22Z',sz('#ffc42a'),`stroke="${OL}" stroke-width="2.6"`)+rogB();
const hala=(x,y,k)=>G(`translate(${x},${y}) scale(${k})`,szyb([['M-44,0 V-34 H44 V0Z','#ffd01c'],['M-56,-30 L0,-84 L56,-30Z','#ff9a1c'],['M-12,0 V-26 Q0,-38 12,-26 V0Z','#c81e6a'],['M-30,-30 L0,-60 L30,-30Z','#ffe88a']],4)+L('M-56,-30 L-68,-42 M56,-30 L68,-42 M0,-84 L-10,-96 M0,-84 L10,-96',OL,6)+L('M-56,-30 L-68,-42 M56,-30 L68,-42 M0,-84 L-10,-96 M0,-84 L10,-96','#ffd01c',2.6));
/* ---- widok na przepaść między ziemią a niebem ---- */
const ZIE='M-10,410 V262 H137 Q128,300 137,330 Q124,366 134,410Z';
const sze20=f=>siatk(X20,Y20,[0,74,112,148,186,236,300,380],i=>i?24:12,(i,j)=>sz(nier(['#bff4ff','#6adcf8','#2a9af0','#2a5ae8','#3a2ad8','#4a1ab8','#2a1088'][i],i,j)),{z:1,w:3.6})
 +zorz(18,14,['#12e0a0','#8a2af0'],.82)
 +pasy([300,330,364,410],{n:6,a:5,l:90,w:3.6},(i,j)=>sz(nier(['#12c8d0','#0a8ad8','#1c3ac8'][i],i,j)))
 +`<clipPath id="k20z"><path d="${ZIE}"/></clipPath><g clip-path="url(#k20z)"><g transform="translate(6,270) scale(.32)">${lak20(f,1)}</g></g>`+ol(ZIE,6)+szyb([['M9,262 H137 L130,276 H12Z','#c8b8e8']],4)
 +szyb([['M410,410 V280 L382,262 H262 L250,300 L268,340 L254,372 L270,410Z','#b8a4ff'],['M410,410 V330 L350,312 L300,336 L306,372 L290,410Z','#7a5af0'],['M262,262 L250,300 L300,336 L350,312 L330,284Z','#dcd0ff']],5)+szyb([['M269,262 H391 L382,276 H278Z','#fff0c0']],4)
 +hala(372,356,.5)+G('translate(322,398) scale(1)',heimM());
const wid20=f=>sze20(f)+(f.nf&&!f.zr||f.mo?'':ram20(f))+szkl(200,262,380)+rama();
/* ---- portret ---- */
const por20=f=>{const S='#fff0e4',s2='#ffd8c4',s3='#f8c0b0',H='#fff0b0',h2='#ffd86a';return nieb19(200,170,[0,110,160,214,280,360],['#ffe88a','#38e0d0','#1a8af0','#4a2ae0','#2a1298'],24)
 /* włosy i warkocze */
 +szyb([['M96,120 C70,190 74,300 40,410 H128 C112,330 118,240 124,170Z',H],['M96,120 C62,180 44,260 -10,330 V410 H40 C74,300 70,190 96,120Z',h2],['M304,120 C330,190 326,300 360,410 H272 C288,330 282,240 276,170Z',H],['M304,120 C338,180 356,260 410,330 V410 H360 C326,300 330,190 304,120Z',h2]],5)
 /* szata */
 +szyb([['M120,410 L150,344 L200,384 L200,410Z','#1c8af0'],['M280,410 L250,344 L200,384 L200,410Z','#2a3ae8'],['M150,344 L160,300 H240 L250,344 L200,384Z',s3]],5)
 /* uszy */
 +[-1,1].map(d=>G(`translate(200,0) scale(${d},1)`,szyb([['M96,186 C118,160 138,180 128,212 C122,234 106,250 96,244Z',s2]],5)+L('M104,192 Q120,182 118,206 Q114,222 104,230 M108,202 q8,2 2,14','#a83a4a',3))).join('')
 /* twarz z większych szyb */
 +szyb([['M200,96 C140,96 104,130 104,176 L136,196 L200,176Z',S],['M200,96 C260,96 296,130 296,176 L264,196 L200,176Z',S],['M104,176 C102,232 120,280 160,316 L172,262 L136,196Z',s2],['M296,176 C298,232 280,280 240,316 L228,262 L264,196Z',s2],['M136,196 L200,176 L264,196 L228,262 H172Z',S],['M172,262 H228 L240,316 Q200,346 160,316Z',s2]],4.6)
 /* rysy malowane */
 +[-1,1].map(d=>G(`translate(200,0) scale(${d},1)`,P('M20,190 Q46,164 76,186 Q50,208 20,190Z','#fff',`stroke="#3a1020" stroke-width="4" stroke-linejoin="round"`)+C(48,187,12.500,gr('#bff8ff','#12b0f0','#1c3ae0'),`stroke="#3a1020" stroke-width="2.6"`)+C(48,187,5.500,'#120a2a')+C(44,183,2.600,'#fff')+L('M14,164 Q46,140 82,162','#d89a2a',8)+L('M14,164 Q46,140 82,162','#8a5a10',2)+L('M22,198 Q48,214 74,196','#c88a8a',2.4))).join('')
 +L('M192,184 L184,240 Q200,252 216,240 L208,184','#a85a50',3.4)+L('M186,244 q6,-4 10,2 M214,244 q-6,-4 -10,2','#a83a4a',3)
 /* broda */
 +szyb([['M108,226 C112,262 124,292 150,312 L158,372 L186,344 L180,286 Q160,262 138,262 Q120,250 108,226Z',h2],['M292,226 C288,262 276,292 250,312 L242,372 L214,344 L220,286 Q240,262 262,262 Q280,250 292,226Z',h2],['M180,286 L186,344 L200,388 L214,344 L220,286 Q200,298 180,286Z',H]],4.4)+szyb([['M200,256 Q176,250 152,276 Q178,284 200,270Z',H],['M200,256 Q224,250 248,276 Q222,284 200,270Z',h2]],3.6)
 +P('M178,277 Q200,270 222,277 Q212,293 200,293 Q188,293 178,277Z','#8a1428',`stroke="#3a1020" stroke-width="2.4" stroke-linejoin="round"`)+[185,192.500,200,207.500,215].map(x=>R(x-3.2,275,6.4,7.5,'#ffc42a','stroke="#8a5a10" stroke-width="1.2" rx="1.500"')).join('')+(f.nm?'':G('translate(200,284) scale(.42) translate(-62,-300)',(f.dz&&!f.cb?luk20('b',{w:0}):'')+rog20()))+(f.nu?'':G('translate(304,214) scale(.42) translate(-62,-300)',rog20()))
 /* przepaska i rogi barana */
 +szyb([['M100,150 Q200,92 300,150 L302,124 Q200,64 98,124Z','#ffc42a']],5)+[-60,-30,0,30,60].map((x,i)=>G(`translate(${200+x*1.25},${111+Math.abs(x)*.22})`,P('M0,-10 L10,0 L0,10 L-10,0Z',sz(['#ff1f3c','#12c850','#2a5af8','#12c850','#ff1f3c'][i]),`stroke="${OL}" stroke-width="3"`))).join('')
 +[-1,1].map(d=>G(`translate(200,136) scale(${d*1.55},1.55) translate(38,-14)`,szyb([['M10,-10 C34,-52 84,-34 78,8 C74,40 34,44 32,14 C31,0 50,-4 52,10 C62,2 58,-20 44,-18 C32,-16 24,-6 18,6Z','#ffb02a']],3.6)+L('M28,-26 L34,-14 M46,-34 L46,-20 M64,-26 L56,-14 M76,-6 L62,-3 M76,16 L61,13',OL,2.4))).join('')
 +szkl(200,150,360)+rama()};
/* ---- róg: cienki koniec w (62,300), otwór w (200,262), tak samo na każdym obrazku ---- */
const bez20=(p,t)=>{const u=1-t,b=[u*u*u,3*u*u*t,3*u*t*t,t*t*t],d=[-3*u*u,3*u*u-6*u*t,6*u*t-3*t*t,3*t*t];return[0,1].map(k=>p.reduce((s,q,i)=>s+q[k]*b[i],0)).concat([0,1].map(k=>p.reduce((s,q,i)=>s+q[k]*d[i],0)))};
const ROGP=[[62,300],[78,398],[196,410],[200,262]];
const rog20=(o={})=>{const n=6,A=['#fff4d8','#ffc42a','#ffe9b0','#d8641c','#ffd86a','#ff9a1c'],pt=(t,s)=>{const[x,y,a,b]=bez20(ROGP,t),l=Math.hypot(a,b),w=5+33*t**1.25;return[f2(x-s*b/l*w),f2(y+s*a/l*w)]},q=[];for(let i=0;i<n;i++){const a=i/n,b=(i+1)/n,T=[0,.25,.5,.75,1].map(u=>a+(b-a)*u);q.push(['M'+T.map(t=>pt(t,-1).join(',')).join('L')+'L'+[...T].reverse().map(t=>pt(t,1).join(',')).join('L')+'Z',A[i]])}
 return szyb(q,5)+[.34,.67].map(t=>L(`M${pt(t,-1.12)} L${pt(t,1.12)}`,OL,10)+L(`M${pt(t,-1.12)} L${pt(t,1.12)}`,'#d8e4ff',5)).join('')+rep(3,i=>{const[x,y]=bez20(ROGP,.76+i*.075);return C(f2(x),f2(y),4.4,sz(['#ff1f3c','#12c850','#2a5af8'][i]),`stroke="${OL}" stroke-width="1.8"`)})
 +EL(200,262,42,17,OL)+EL(200,262,38,13.500,o.w||gv('#7a3a10','#3a1408'))+(o.w?'':'')+EL(200,262,40,15.200,'none','stroke="#d8e4ff" stroke-width="3.4"')+C(62,300,7,'#d8e4ff',`stroke="${OL}" stroke-width="3"`)};
/* ---- oko: sto mil w dzień i w nocy ---- */
const oko20=f=>nieb19(200,200,[0,120,168,230,300,390],['#fff0e4','#ffd8c4','#ffc0a8','#ff9a8a','#e8609a'],18)
 +szyb([['M-10,186 Q80,64 200,66 Q320,64 410,186 L410,120 Q320,16 200,18 Q80,16 -10,120Z','#ffd8c4'],['M-10,214 Q80,330 200,334 Q320,330 410,214 L410,286 Q310,384 200,384 Q90,384 -10,286Z','#ffc8b4']],6)
 +P('M-10,200 Q80,72 200,72 Q320,72 410,200 Q320,328 200,328 Q80,328 -10,200Z',gh('#cfe4ff','#ffffff','#cfe4ff'),`stroke="${OL}" stroke-width="9" stroke-linejoin="round"`)
 +siatk(200,200,[76,100,124],24,(i,j)=>sz(nier(['#38e0ff','#1c6af0'][i],i,j)),{z:1,w:4})+olk(200,200,125,9)+olk(200,200,76,8)
 +`<clipPath id="k20o"><circle cx="200" cy="200" r="73"/></clipPath><g clip-path="url(#k20o)"><g transform="translate(127,127) scale(.365)">${dal20(f)}</g></g>`+EL(168,150,15,9,'#fff','opacity=".85" transform="rotate(-30 168 150)"')
 +L('M26,96 q-16,-22 -20,-40 M84,56 q-10,-24 -8,-44 M150,34 q-4,-20 0,-36 M250,34 q4,-20 0,-36 M316,56 q10,-24 8,-44 M374,96 q16,-22 20,-40',OL,8)+szkl(200,200,330)+rama();
/* daleko: jesion, studnia pod korzeniem i łuna na południu */
const dal20=f=>siatk(200,120,[0,40,86,140,200,270,360],i=>i?22:11,(i,j)=>sz(nier(['#fff6d0','#b8f0ff','#38b0f0','#2a5ae8','#3a2ad0','#2a1298'][i],i,j)),{z:1,w:4})
 +zorz(6,10,['#12e0a0','#c83af0'],.75)
 +szyb([['M-10,272 L44,196 L92,250 L142,180 L196,262 L196,300 H-10Z','#c8d8ff'],['M196,262 L246,206 L292,256 L340,214 L410,268 V300 H196Z','#7a5af0']],5)+szyb([['M14,238 L44,196 L66,222 L52,232 L40,226Z','#ffffff'],['M118,216 L142,180 L166,218 L150,224 L138,214Z','#ffffff']],3)
 +szyb([['M262,300 Q300,238 354,236 Q400,238 410,250 V300Z','#ff7a1c'],['M292,300 Q316,262 354,260 Q392,262 410,280 V300Z','#ffd01c']],4)+[[354,262,.085]].map(([x,y,k])=>f.cr?'':G(`translate(${x},${y+4}) scale(${k}) translate(-200,-262)`,luk20('r',{w:0}))).join('')
 +szyb([['M-10,296 H410 V410 H-10Z','#0a7a6a'],['M-10,330 Q120,300 250,336 T410,330 V410 H-10Z','#12a86a']],5)
 /* jesion */
 +szyb([['M186,330 C196,270 186,220 176,180 L200,196 L224,176 C214,224 206,270 220,330 Q240,356 262,362 L214,352 L206,366 L196,350 L150,364 Q178,350 186,330Z','#b8642a']],5)
 +[[136,150,36],[172,112,38],[222,108,40],[264,146,36],[204,152,38],[166,164,26],[238,166,26]].map(([x,y,r],i)=>C(x,y,r,sz(['#12b850','#5ad82a','#12c87a','#0a9a5a','#8ae02a','#0a9a5a','#12b850'][i]),`stroke="${OL}" stroke-width="4.4"`)+[0,60,120,180,240,300].map(a=>{const[u,v]=pm(r*.55,a+i*17);return C(f2(x+u),f2(y+v),r*.17,sz(['#c8f03a','#ffe04a'][i%2]),`stroke="${OL}" stroke-width="1.8"`)}).join('')).join('')
 /* studnia */
 +EL(118,366,56,22,OL)+siatkE(118,364,52,19)+EL(118,363,34,11.500,gr('#bffcff','#12c8f0','#1c3ae0'),`stroke="${OL}" stroke-width="4"`)+(f.hw?'':G('translate(100,360) scale(.13) translate(-130,-330)',rog20()))
 +szkl(200,120,340)+rama();
const siatkE=(x,y,a,b)=>rep(14,i=>{const p=(k,u)=>{const[s,t]=pm(1,u*360/14);return f2(x+s*a*k)+','+f2(y+t*b*k)};return P(`M${p(.66,i)} L${p(1,i)} L${p(1,i+1)} L${p(.66,i+1)}Z`,sz(['#d8d0f0','#a89ee0'][i%2]),`stroke="${OL}" stroke-width="2.6"`)});
/* ---- studnia Mimira ---- */
const RUNY=['M-5,-9 V9 M-5,-9 L5,-3 M-5,-2 L5,4','M-5,9 V-9 L5,-2 V9','M0,-9 V9 M0,-9 L7,-3 M0,-9 L-7,-3','M-5,-9 V9 M-5,-6 L6,0 L-5,6','M-6,-9 L6,9 M6,-9 L-6,9','M-5,-9 V9 M-5,0 L6,-9 M-5,0 L6,9','M-6,9 V-9 L0,-2 L6,-9 V9','M0,-9 V9 M-6,-4 L6,4'];
const stu20=f=>siatk(200,200,[0,60,104,150],i=>i?22:11,(i,j)=>sz(nier(['#c8fff8','#38d8f0','#1c7af0'][i],i,j)),{z:1,w:4})+siatk(200,200,[150,198],16,(i,j)=>sz(nier(['#e0d8f8','#b8aeea','#cfc4f4'][j%3],i,j)),{w:6})+rep(16,i=>G(`translate(200,200) rotate(${i*22.5+11.25}) translate(0,-174)`,L(RUNY[i%8],'#4a2ac8',4.4)))
 +siatk(200,200,[198,250,310],18,(i,j)=>sz(nier(['#12a86a','#0a7a5a'][i],i,j)),{z:1,w:5})
 +szyb([['M-10,-10 H120 C150,40 120,74 156,116 C110,104 96,70 70,64 C40,60 14,50 -10,56Z','#b8642a'],['M120,-10 H210 C196,30 214,60 200,96 C176,70 168,30 120,-10Z','#d8843a'],['M-10,56 C14,50 40,60 60,76 C40,96 20,92 -10,104Z','#8a4a1c']],6)
 +G('translate(236,170) scale(1.32)',P('M-30,-8 C-42,-52 42,-52 30,-8 C40,22 30,50 16,66 H-16 C-30,50 -40,22 -30,-8Z',sz('#0a9ab0'),`stroke="${OL}" stroke-width="4"`)+szyb([['M-24,2 C-24,24 -20,52 -30,74 C-10,70 -4,60 0,40Z','#d8fff8'],['M24,2 C24,24 20,52 30,74 C10,70 4,60 0,40Z','#a8f0f0'],['M-14,22 Q0,14 14,22 L10,62 L0,82 L-10,62Z','#f4fffd']],3)+twarz({s:'#a8f0e0',z:1,u:'#0a7a8a',r:0})+szyb([['M-22,18 Q-10,10 0,15 Q10,10 22,18 Q10,26 0,21 Q-10,26 -22,18Z','#d8fff8']],2.6))
 +G('translate(300,300)',C(0,0,30,'url(#pol)','class="drift"')+C(0,0,17,'#fff',`stroke="${OL}" stroke-width="4"`)+C(0,0,9,sz('#1c8af0'),`stroke="${OL}" stroke-width="2"`)+C(0,0,4,OL))
 +(f.hw?EL(140,336,70,22,'#1c3ae0','opacity=".28"'):rog20())+szkl(200,200,330)+rama();
/* ---- Muspelheim ---- */
const plom=(x,y,h,c='#ff7a1c',c2='#ffe04a')=>G(`translate(${x},${y})`,P(`M0,0 C-${f2(h*.36)},-${f2(h*.1)} -${f2(h*.3)},-${f2(h*.48)} -${f2(h*.06)},-${f2(h*.6)} C-${f2(h*.1)},-${f2(h*.8)} 0,-${f2(h*.9)} ${f2(h*.04)},-${h} C${f2(h*.1)},-${f2(h*.72)} ${f2(h*.36)},-${f2(h*.5)} ${f2(h*.26)},-${f2(h*.2)} Q${f2(h*.2)},0 0,0Z`,sz(c),`stroke="${OL}" stroke-width="3.6" stroke-linejoin="round"`)+P(`M0,-${f2(h*.06)} C-${f2(h*.18)},-${f2(h*.14)} -${f2(h*.1)},-${f2(h*.36)} ${f2(h*.02)},-${f2(h*.5)} C${f2(h*.06)},-${f2(h*.34)} ${f2(h*.18)},-${f2(h*.2)} 0,-${f2(h*.06)}Z`,c2));
const surt=f=>{const w=!f.cr,m=w||f.bl;return szyb([['M120,410 C120,340 140,292 176,280 L200,300 L200,410Z','#5a0a2a'],['M280,410 C280,340 260,292 224,280 L200,300 L200,410Z','#7a1430'],['M176,280 L200,300 L224,280 L214,262 H186Z','#ff5a1c']],6)
 +L('M150,330 L166,352 L158,380 M250,330 L236,356 L246,384 M200,320 L190,344 L204,366 L196,396','#ffb01c',4)
 +G('translate(200,226) scale(1.1)',P('M-26,-14 C-34,-50 34,-50 26,-14 C32,10 22,34 0,40 C-22,34 -32,10 -26,-14Z',sz('#6a0a2a'),`stroke="${OL}" stroke-width="4"`)+[-16,-6,5,16].map((x,i)=>plom(x,-28,[30,42,40,28][i],['#ff5a1c','#ff8a1c'][i%2])).join('')+P('M-18,-8 L-4,-3 L-16,2Z M18,-8 L4,-3 L16,2Z','#ffe04a',`stroke="${OL}" stroke-width="1.6"`)+P('M-14,14 L-8,20 L-4,14 L0,21 L4,14 L8,20 L14,14 L10,27 H-10Z','#ffb01c',`stroke="${OL}" stroke-width="2" stroke-linejoin="round"`))
 +(w?'<g>'+luk20('r')+[-78,-52,-26,0,26,52].map((a,i)=>G(`translate(${X20},${Y20}) rotate(${a}) translate(0,-184)`,plom(0,3,[24,30,34,36,32,26][i],i%2?'#ff3a2a':'#ff7a1c'))).join('')+'</g>':'')
 +G(m?`translate(${X20},${Y20}) rotate(78)`:`translate(${X20+20},${Y20+26}) rotate(158)`,szyb([['M-15,-20 L-11,-74 H11 L15,-20Z','#7a1430']],5)+szyb([['M-24,-74 H24 V-84 H-24Z','#ffd01c'],['M-9,-84 L-11,-170 L0,-196 V-84Z','#fff0a0'],['M9,-84 L11,-170 L0,-196 V-84Z','#ff9a1c']],4)+C(0,-68,11,sz('#5a0a2a'),`stroke="${OL}" stroke-width="4"`))};
const mus20=f=>nieb19(200,262,[0,70,112,148,186,240,310,400],['#fff0a0','#ffd01c','#ff9a1c','#ff5a1c','#f01e3c','#b81468','#5a1290'],24)
 +szyb([['M-10,410 V300 L36,232 L84,300 L112,280 L150,410Z','#4a0a3a'],['M410,410 V300 L364,232 L316,300 L288,280 L250,410Z','#5a0e34'],['M20,256 L36,232 L54,258 L44,264 L36,254 L28,266Z','#ffb01c'],['M380,256 L364,232 L346,258 L356,264 L364,254 L372,266Z','#ffb01c']],5)
 +surt(f)+[[18,408,56],[56,410,40],[96,410,52],[304,410,52],[344,410,40],[382,408,56]].map(([x,y,h],i)=>plom(x,y,h,['#ff3a2a','#ff8a1c'][i%2])).join('')+szkl(200,240,380)+rama();
const mdal20=f=>nieb19(200,236,[0,50,96,150,210,280,380],['#fff0a0','#ffc01c','#ff7a1c','#f0304a','#a81a80','#4a1290'],20)
 +szyb([['M-10,300 L30,214 L70,270 L104,232 L150,300Z','#5a0e44'],['M410,300 L370,206 L330,268 L296,230 L250,300Z','#4a0a3a']],5)+G('translate(200,262) scale(.4) translate(-200,-262)',surt(f))
 +szyb([['M-10,296 H130 Q170,318 200,318 Q230,318 270,296 H410 V410 H-10Z','#3a0a3a'],['M176,317 Q200,322 224,317 C230,344 172,352 190,376 Q204,392 260,410 H120 C150,390 160,350 176,317Z','#ff8a1c'],['M190,320 H212 C210,344 184,356 204,376 Q216,390 244,410 H176 C172,392 176,350 190,320Z','#ffe04a']],5)+szyb([['M224,322 C270,330 330,300 410,280 V304 C340,322 280,356 214,344Z','#7a1a4a']],5)+L('M236,334 C286,338 336,312 404,292','#ffb01c',3.4,'stroke-dasharray="22 12"')+(f.bl&&!f.mo?[[262,336,.62],[314,322,.72],[372,300,.84]].map(([x,y,k])=>G(`translate(${x},${y}) rotate(-13) scale(${k})`,jez20(1))).join(''):'')+plom(40,390,64)+plom(88,404,48,'#ff3a2a')+plom(320,406,46,'#ff3a2a')+plom(366,394,56)+szkl(200,230,340)+rama();
/* ---- łąka: łukowate wzgórze, owca, a po wsłuchaniu się trawa ---- */
const owc=(k=0)=>{const r=24+k*22,n=9;let d='';for(let i=0;i<n;i++){const[x,y]=pm(r,i*40),[u,v]=pm(r,i*40+40),[p,q]=pm(r*1.5,i*40+20);d+=(i?'':`M${f2(x)},${f2(y)}`)+` Q${f2(p)},${f2(q)} ${f2(u)},${f2(v)}`}
 return G(`translate(0,${f2(-14-r)})`,L(`M${f2(-r*.5)},${f2(r*.6)} V${f2(r+13)} M${f2(-r*.2)},${f2(r*.7)} V${f2(r+13)} M${f2(r*.25)},${f2(r*.7)} V${f2(r+13)} M${f2(r*.55)},${f2(r*.6)} V${f2(r+13)}`,OL,6)+P(d+'Z',gv('#ffffff','#dfe6ff'),`stroke="${OL}" stroke-width="4" stroke-linejoin="round"`)+rep(6,i=>{const[x,y]=pm(r*(i%2?.72:.36),i*60+16),q=f2(r*.16);return L(`M${f2(x-r*.16)},${f2(y)} a${q},${q} 0 1 1 ${f2(r*.3)},${f2(r*.06)}`,'#9aa6e0',2.6)})+G(`translate(${f2(-r-6)},${f2(-r*.12)})`,P('M-13,-10 Q-2,-20 11,-11 L10,10 Q0,24 -12,11Z',sz('#4a2a8a'),`stroke="${OL}" stroke-width="3.4" stroke-linejoin="round"`)+C(-4,-1,3,'#fff',`stroke="${OL}" stroke-width="1.4"`)+C(-4.6,-1,1.3,OL)+P('M10,-10 L24,-15 L13,-1Z',sz('#4a2a8a'),`stroke="${OL}" stroke-width="2.6" stroke-linejoin="round"`)))};
const lak20=(f,m)=>{const T=f.tr;return siatk(X20,Y20,[0,76,112,148,190,250,330],i=>i?24:12,(i,j)=>i<2?0:sz(nier(['','','#c8f8ff','#7adcff','#3aa8ff','#2a6af0'][i],i,j)),{w:4})
 +C(330,64,30,sz('#ffd01c'),`stroke="${OL}" stroke-width="5"`)+G('translate(330,64)',rot(12,()=>P('M-6,-36 L0,-52 L6,-36Z','#ffb01c',`stroke="${OL}" stroke-width="3" stroke-linejoin="round"`)))
 +[[70,66,1],[190,40,.7]].map(([x,y,k])=>G(`translate(${x},${y}) scale(${k})`,szyb([['M-46,12 C-50,-8 -30,-16 -20,-10 C-14,-30 14,-30 20,-10 C34,-18 50,-6 46,12Z','#ffffff'],['M-46,12 H46 C40,24 -40,24 -46,12Z','#d8e4ff']],4))).join('')
 /* wzgórze z ziemi: łuk pod darnią jest goły, póki trawa nie urośnie */
 +siatk(X20,Y20,[0,38,76],i=>i?14:7,(i,j)=>sz(nier(['#b8642a','#d8843a'][i],i,j)),{z:1,w:4,b:[0,0,400,264]})+siatk(X20,Y20,[76,110],14,(i,j)=>sz(nier('#e8a05a',i,j)),{w:4,b:[0,0,400,264]})
 +(T?luk20('g')+K('kos',rep(27,i=>{const a=-87+i*174/26,h=13+(i*7%5)*2.4;return G(`translate(${X20},${Y20}) rotate(${f2(a)})`,P(`M-4,-146 Q${i%2?-6:6},${-150-h*.6} ${i%2?5:-5},${-147-h} Q${i%2?0:0},${-150-h*.4} 4,-146Z`,sz(i%3?'#12b850':'#8ae02a'),`stroke="${OL}" stroke-width="2.2" stroke-linejoin="round"`))})):siatk(X20,Y20,[110,122],28,(i,j)=>sz(nier('#9ac83a',i,j)),{w:3.4,b:[0,0,400,264]}))
 +szyb([['M-10,262 H410 V318 Q300,300 200,314 T-10,310Z','#12b850'],['M-10,310 Q100,330 200,314 T410,318 V362 Q290,346 190,360 T-10,356Z','#7ad82a'],['M-10,356 Q90,374 190,360 T410,362 V410 H-10Z','#0a9a5a']],5)
 +[[30,290],[92,340],[158,384],[250,336],[318,378],[372,300],[210,290],[40,388]].map(([x,y],i)=>G(`translate(${x},${y})`,rot(5,()=>P('M0,-3 Q-5,-9 0,-12 Q5,-9 0,-3Z',['#ff4a8a','#ffd01c','#ffffff'][i%3],`stroke="${OL}" stroke-width="1.6"`))+C(0,0,3.4,['#ffd01c','#ff7a1c','#ffb01c'][i%3],`stroke="${OL}" stroke-width="1.5"`))).join('')
 /* chata i świerki */
 +G('translate(346,300) scale(.62)',szyb([['M-46,0 V-36 H46 V0Z','#b8642a'],['M-60,-32 Q0,-104 60,-32Z','#e8a03a'],['M-10,0 V-26 H10 V0Z','#5a2a12']],5))+swier(24,304,84)+swier(58,318,56)+(T?'':G(`translate(${X20},${Y20-120})`,K('owc',owc())))+(m?'':szkl(200,120,340)+rama())};
/* ---- ucho z bliska: przewód słuchowy leży dokładnie tam, gdzie ustnik rogu ---- */
const ucho20=f=>nieb19(430,130,[0,90,160,230,300,370,470,600],['#ffe88a','#bfffe0','#38e0d0','#1a8af0','#3a3ae8','#4a1ed0','#2a1298'],26)
 +szyb([['M-10,-10 H26 C38,90 30,300 4,410 H-10Z','#fff0e4'],['M26,-10 C70,60 60,140 40,190 L30,190 C36,120 34,60 20,-10Z','#ffd86a']],5)
 +szyb([['M20,196 C24,120 96,96 132,140 C160,176 142,236 120,276 C104,308 100,350 66,372 C40,388 18,366 14,340 L20,300Z','#ffd8c4']],7)
 +szyb([['M36,196 C44,146 92,134 112,164 C128,190 112,226 100,250 C92,214 84,190 62,190 C50,190 44,200 42,216Z','#ffc0a8'],['M42,216 C46,190 78,186 84,220 C90,250 96,262 84,290 C74,276 44,276 38,300 L30,262Z','#ff9a8a'],['M38,300 C48,274 84,280 86,304 C84,330 62,340 44,330Z','#e8609a']],5)
 +C(62,300,13,'#5a0a3a',`stroke="${OL}" stroke-width="4"`)+szyb([['M-10,-10 H40 C60,60 58,130 34,176 C22,120 14,60 -10,40Z','#fff0b0'],['M-10,40 C14,60 22,120 34,176 C10,220 6,280 -10,300Z','#ffd86a']],5)
 +(f.nu?'':rog20())+szkl(330,120,340)+rama();
/* ---- usta z bliska: profil, a w ustach miejsce na ustnik ---- */
const usta20=f=>nieb19(200,262,[0,76,112,148,186,250,320,420],['#ffe88a','#fff6c8','#ffd86a','#ff9a4a','#c83ac0','#5a2ae0','#2a1298'],24)
 +szyb([['M-10,-10 H44 C62,40 66,80 84,130 C100,170 124,190 118,212 C112,230 92,228 78,226 L66,250 H-10Z','#fff0e4'],['M44,-10 C62,40 66,80 84,130 C100,170 124,190 118,212 C104,196 84,190 66,196 C52,130 40,60 20,-10Z','#ffe0cc']],6)+L('M78,214 Q84,200 98,206','#8a3a3a',6)+L('M52,196 Q46,214 58,226','#c88a7a',4)
 +szyb([['M-10,250 H66 L70,330 C76,350 74,380 62,410 H-10Z','#ffd8c4']],5)
 +szyb([['M-10,286 C20,284 40,278 56,280 C66,282 72,290 66,298 H-10Z','#e8304a'],['M-10,298 H54 V304 H-10Z','#5a0a2a'],['M-10,304 H66 C72,314 64,326 48,328 C30,332 10,330 -10,330Z','#ff5a72']],4)
 +szyb([['M80,226 C70,230 60,232 50,240 C30,252 10,250 -10,262 V300 C10,296 24,286 40,282 C60,276 78,262 80,226Z','#ffc42a'],['M80,226 C92,240 84,268 62,280 C50,284 44,280 40,282 C58,268 74,254 80,226Z','#fff0a8'],['M50,240 C30,252 10,250 -10,262 V276 C14,266 34,262 50,240Z','#fff0a8']],4)
 +szyb([['M-10,336 C20,344 46,342 62,328 C84,344 92,380 84,410 H40 C44,380 20,360 -10,360Z','#ffc42a'],['M-10,360 C20,360 44,380 40,410 H-10Z','#fff0a8'],['M62,328 C96,334 122,370 112,410 H84 C92,380 84,344 62,328Z','#fff0a8']],5)
 +(!f.nm&&f.dz&&!f.cb?luk20('b')+K('fala',[190,214,238].map((r,i)=>`<path d="M${200-r},262 A${r},${r} 0 0 1 ${200+r},262" fill="none" stroke="#fff" stroke-width="${5-i*1.3}" stroke-dasharray="${r*.5} ${r*.2}" opacity="${.75-i*.2}"/>`).join('')):'')+(f.nm?'':rog20())+szkl(200,220,340)+rama();
/* jeździec w galopie, kopyta w (0,0), patrzy w prawo; z=1 to wojsko Muspella */
const jez20=(z,c='#2a5af8')=>{const b=z?'#ff4a2a':'#ffffff',b2=z?'#a80e3a':'#c8d4ff',g=z?'#ffc81c':'#ffd01c';return L('M-19,-26 L-32,-14 L-44,-12 M18,-26 L36,-18 L46,-22',OL,9)+L('M-19,-26 L-32,-14 L-44,-12 M18,-26 L36,-18 L46,-22',b2,4.4)
 +szyb([['M-23,-36 C-34,-46 -44,-36 -58,-42 C-50,-26 -36,-26 -24,-30Z',g],['M-24,-34 C-24,-45 -6,-43 6,-42 C14,-42 18,-48 22,-56 L25,-68 L33,-60 L46,-49 L42,-43 L32,-46 C31,-36 28,-28 20,-24 C8,-20 -10,-22 -20,-24 C-25,-26 -25,-30 -24,-34Z',b],['M25,-68 C12,-64 8,-52 4,-43 C12,-42 18,-48 22,-56Z',g]],3.4)
 +L('M-14,-24 L-20,-8 L-34,-2 M13,-24 L24,-9 L37,-6',OL,9)+L('M-14,-24 L-20,-8 L-34,-2 M13,-24 L24,-9 L37,-6',b,4.4)
 +szyb([['M-6,-64 C-20,-62 -28,-52 -40,-54 C-32,-40 -16,-38 -7,-42Z',z?'#ffe04a':c],['M-8,-40 L-6,-65 H7 L9,-40Z',z?'#7a0a3a':g]],3)+L('M5,-60 L20,-66',OL,7)+L('M5,-60 L20,-66',z?'#7a0a3a':g,3)+(z?plom(21,-64,36):L('M20,-52 V-104',OL,5)+L('M20,-52 V-104','#ffd01c',2)+P('M20,-116 L25,-103 L20,-97 L15,-103Z','#fff',`stroke="${OL}" stroke-width="2"`))
 +C(0,-73,8,sz(z?'#5a0a2a':'#ffe0c4'),`stroke="${OL}" stroke-width="3"`)+(z?plom(0,-77,20):P('M-9,-75 Q0,-90 9,-75Z',sz('#ffd01c'),`stroke="${OL}" stroke-width="2.6"`))};
V.v_a={name:'przepaść między ziemią a niebem',hs:f=>f.mo?[]:[{r:[6,262,128,128],to:'v_b',n:'ziemia nad przepaścią'}],peel:{top:'v_f',under:'v_a',set:'nf',if:f=>!f.nf},draw:wid20};
V.v_b={name:'łąka',out:'v_a',draw:f=>lak20(f)};
V.v_p={name:'Heimdall, strażnik bogów',hs:[{r:[205,144,86,86],to:'v_e',n:'oko'},{r:[284,166,62,88],to:'v_u',n:'ucho'},{r:[158,254,84,56],to:'v_m',n:'usta'}],draw:por20};
V.v_e={name:'oko Heimdalla',out:'v_p',hs:[{r:[127,127,146,146],to:'v_1',n:'źrenica'}],draw:oko20};
V.v_1={name:'dal',out:'v_e',hs:[{r:[60,326,116,74],to:'v_w',n:'studnia pod jesionem'},{r:[304,216,96,84],to:'v_2',n:'łuna na horyzoncie'}],draw:dal20};
V.v_w={name:'studnia Mimira',out:'v_1',peel:{top:'v_h',under:'v_w',set:'hw',if:f=>!f.hw},draw:stu20};
V.v_2={name:'Muspelheim z daleka',out:'v_1',hs:[{r:[120,157,160,160],to:'v_3',n:'olbrzym w płomieniach'}],draw:mdal20};
V.v_3={name:'Surt',out:'v_2',draw:mus20};
V.v_u={name:'ucho Heimdalla',out:'v_p',peel:{top:'v_h',under:'v_u',set:'nu',if:f=>!f.nu},draw:ucho20};
V.v_m={name:'usta Heimdalla',out:'v_p',hs:[{r:[150,214,100,96],act:t=>dmie20(t),n:'róg',if:f=>!f.nm&&!f.dz&&!f.cb}],peel:{top:'v_h',under:'v_m',set:'nm',if:f=>!f.nm},draw:usta20};
V.v_f={cut:1,name:'ołowiana rama tęczy',draw:ram20};
V.v_h={cut:1,name:'róg',draw:()=>rog20()};
/* ---- ruch ---- */
/* łuk zapala się szyba po szybie; kolejność od środka na boki */
const zap20=(t,k,ms=80)=>Promise.all([...t.el.querySelectorAll('.l20'+k+'>path')].map((p,i)=>{const d=Math.abs(i-4)*ms;setTimeout(()=>note(deg(4-Math.abs(i-4)+(k==='g'?1:k==='r'?0:2),2),0,1.1,.05,'sine'),d/FAST);return p.animate([{opacity:0},{opacity:0,offset:d/(d+420)},{opacity:1}],{duration:(d+420)/FAST,fill:'backwards'}).finished.catch(()=>{})}));
/* rama leży na łuku tej samej wielkości: szkło wchodzi w ołów, a z obrazu pod spodem znika */
const lap20=k=>async(a,b)=>{const g=nsG(),[x,y]=bp(b.slot,0,0);g.innerHTML=G(`translate(${x},${y})`,rep(9,i=>P(wyc(X20,Y20,...R20[k],-90+i*20,-70+i*20),'#fff','opacity="0"')));sfx('lit');[...g.querySelectorAll('path')].forEach((p,i)=>setTimeout(()=>{note(deg(i,2),0,1.2,.09,'sine');anim(p,[{opacity:0},{opacity:.95,offset:.3},{opacity:0}],640,'linear')},i*90/FAST));S.f['c'+k]=1;await sleep(420);paint(a);await fade(b);busy=true;await sleep(650);g.remove()};
/* Heimdall słucha: fale biegną z łąki do rogu, owcy rośnie wełna, a gdy odleci jak chmura, rośnie trawa */
async function slu20(){const a=has('v_b'),b=has('v_u'),q=S,[x0,y0]=bp(a.slot,200,150),[x1,y1]=bp(b.slot,200,250),fala=(n,c)=>{for(let i=0;i<n;i++)setTimeout(()=>{if(S!==q)return;const g=nsG(),t=Math.atan2(y1-y0,x1-x0)*180/Math.PI;g.innerHTML=L('M0,-34 Q15,0 0,34',OL,9)+L('M0,-34 Q15,0 0,34',c,5);note(deg([0,2,4,5,7][i%5],2),0,.9,.05,'sine');tween(900,u=>g.setAttribute('transform',`translate(${f2(x0+(x1-x0)*u)},${f2(y0+(y1-y0)*u)}) rotate(${f2(t)}) scale(${f2(1.5-u)})`)).then(()=>g.remove())},i*230/FAST)};
 fala(7,'#ffffff');const o=a.el.querySelector('.owc');await sleep(700);
 if(o){await tween(1700,u=>{const e=u*u*(3-2*u),j=Math.sin(u*34)*.05*(1-u);o.innerHTML=owc(e*1.5+j)});sfx('tick');await tween(1300,u=>{const e=u*u;o.innerHTML=G(`translate(${f2(Math.sin(u*7)*9)},${f2(-190*e)})`,owc(1.5))});if(S!==q)return}
 fala(6,'#8ae02a');S.f.tr=1;paint(a);a.el.querySelectorAll('.kos path').forEach((p,i)=>{const d=500+Math.abs(i-13)*70;p.style.transformOrigin='0 -146px';p.animate([{transform:'scale(1,0)'},{transform:'scale(1,0)',offset:d/(d+500)},{transform:'scale(1,1.25)',offset:(d+350)/(d+500)},{transform:'none'}],{duration:(d+500)/FAST,fill:'backwards'})});await zap20(a,'g',110);await sleep(700)}
/* dęcie: niski ton i trzy kręgi, a po nich zostaje łuk */
async function dmie20(t){const [x,y]=bp(t.slot,X20,Y20),g=nsG();[0,1.35].forEach(d=>{note(98,d,1.5,.17,'sawtooth');note(98.7,d,1.5,.12,'triangle');note(196,d+.05,1.4,.05,'sawtooth')});if(ac)swell(98,3.4,.09);
 g.innerHTML=G(`translate(${x},${y})`,rep(6,i=>`<path d="M-60,0 A60,60 0 0 1 60,0" fill="none" stroke="${['#fff','#8af0ff','#2aa0ff'][i%3]}" stroke-width="9" opacity="0"/>`));[...g.querySelectorAll('path')].forEach((p,i)=>setTimeout(()=>anim(p,[{opacity:.95,transform:'scale(.7)'},{opacity:0,transform:'scale(4.6)'}],1500,'ease-out'),i*330/FAST));
 const r=t.el.animate([{translate:'0'},{translate:'1.5px'},{translate:'-1.5px'},{translate:'0'}],{duration:90,iterations:Math.ceil(24/FAST)});await sleep(1500);S.f.dz=1;S.f.bl=1;rr();await zap20(t,'b',90);await r.finished.catch(()=>{});g.remove()}
/* most staje; bogowie jadą nim co dzień na sąd do studni Urd */
async function most20(a,b){const[x,y]=bp(b.slot,0,0),g=nsG();S.f.zr=1;paint(b);kill(a);sfx('lit');g.innerHTML=G(`translate(${x},${y})`,`<path d="M${X20-130},${Y20} A130,130 0 0 1 ${X20+130},${Y20}" fill="none" stroke="#fff" stroke-width="112" opacity="0"/>`);await anim(g.querySelector('path'),[{opacity:0},{opacity:.8},{opacity:0}],900);g.remove();
 await Promise.all([0,1,2].map(i=>sleep(i*420).then(()=>jazda([jez20(0,['#2a5af8','#c81ed0','#12b850'][i])],`M${x+380},${y+Y20} A${X20-14},${X20-14} 0 0 0 ${x+14},${y+Y20}`,2500))))}
/* jeździec trzyma się ścieżki i przechyla razem z nią; on(u) mówi, jak daleko zajechał */
async function jazda([art],d,ms,o={}){const g=nsG();g.innerHTML=`<path d="${d}" fill="none"/><g>${art}</g>`;const[p,b]=g.children,T=p.getTotalLength();let h=0;await tween(ms,u=>{const s=u*T,q=p.getPointAtLength(s),w=p.getPointAtLength(Math.min(T,s+2)),v=p.getPointAtLength(Math.max(0,s-2)),l=w.x<v.x?-1:1,a=Math.atan2((w.y-v.y)*l,(w.x-v.x)*l)*180/Math.PI,k=o.k||.5;b.setAttribute('transform',`translate(${f2(q.x)},${f2(q.y)}) rotate(${f2(a)}) translate(0,${f2(-Math.abs(Math.sin(u*ms/95))*5)}) scale(${l*k},${k})`);b.setAttribute('opacity',f2(Math.min(1,u*8,(1-u)*8)));const n=u*ms/190|0;if(n!==h){h=n;noise(.05,240,120,.05)}if(o.on)o.on(u)});g.remove()}
/* synowie Muspella wjeżdżają na most: pęka szyba po szybie, a potem z okruchów składa się pełne koło */
async function fin20(a,b){const[bx,by]=bp(b.slot,0,0),[ax,ay]=bp(a.slot,0,0),q=S,g=nsG(),D=[];for(const k of['r','g','b'])for(let i=0;i<9;i++)D.push({k,i,r:R20[k],c:B20[k][i%3],u:0,w:[(i-4)*13+((i*7+k.charCodeAt(0))%7-3)*9,46+((i*5+k.charCodeAt(0))%6)*17],z:((i*11+k.charCodeAt(0))%9-4)*21});
 g.innerHTML=D.map(p=>`<path fill="${sz(nier(p.c,p.i,1))}" stroke="${OL}" stroke-width="7" stroke-linejoin="round"/>`).join('');const E=[...g.children];
 /* e: 0 most, 1 pełne koło; u: jak daleko szyba odleciała od swojego miejsca */
 const rys=e=>E.forEach((el,n)=>{const p=D[n],a0=(-90+p.i*20)*(1-e)+(p.i*40)*e,a1=(-70+p.i*20)*(1-e)+(p.i*40+40)*e,cx=X20,cy=Y20+(200-Y20)*e,[mx,my]=pm((p.r[0]+p.r[1])/2,(a0+a1)/2),x=bx+cx+mx,y=by+cy+my;el.setAttribute('d',wyc(cx-X20-mx,cy-cy-my,p.r[0],p.r[1],a0,a1));el.setAttribute('transform',`translate(${f2(x+p.w[0]*p.u)},${f2(y+p.w[1]*p.u)}) rotate(${f2(p.z*p.u)}) scale(${f2(1-.3*p.u)})`)});
 rys(0);S.f.mo=1;paint(b);paint(a);const tr=`M${ax+262},${ay+330} L${ax+400},${ay+290} L${bx+16},${by+Y20-4} A${X20-14},${X20-14} 0 0 1 ${bx+386},${by+Y20}`,P0=D.map(p=>.36+(p.i*.062)+(p.k==='g'?.02:p.k==='b'?.04:0));let pk=-1;sfx('lit');
 await Promise.all([0,1,2,3].map(i=>sleep(i*330).then(()=>jazda([jez20(1)],tr,3000,{k:.56,on:i?0:u=>{D.forEach((p,n)=>{const e=Math.max(0,Math.min(1,(u-P0[n])/.32));p.u=1-(1-e)**2.2});const n=D.filter(p=>p.u>0).length;if(n!==pk){if(pk>=0){noise(.12,2600,900,.12);note(deg(9-(n%8),2),0,.7,.05,'sine')}pk=n}rys(0)}}))));if(S!==q)return;
 await sleep(350);sfx('chime');await tween(2300,u=>{const e=u*u*(3-2*u);D.forEach(p=>p.u=(1-e)**1.4);rys(Math.max(0,(e-.25)/.75))});sfx('match');await sleep(500);setTimeout(()=>g.remove(),1500/FAST)}
/* ---- podpowiedzi ---- */
/* róg: gdziekolwiek jest, zdejmij go i przyłóż do v */
const rog2=v=>has('v_h')?toPair('v_h',v):toPeel(!S.f.nm?'v_m':!S.f.nu?'v_u':'v_w');
/* łąka staje przy uchu; kafla z rogiem nie da się przesunąć bez zdjęcia rogu, więc rusza się łąka */
function obok20(){const A=pick('v_b')[0],B=pick('v_u')[0],n=nav(B,'v_u')||nav(A,'v_b');if(n)return n;const s=B.slot,z=[s-2,s%2?-1:s+1,s+2,s%2?s-1:-1].find(q=>q>=0&&q<4);return{t:A,slot:z}}
/* ---- rozeta: most zamknięty w koło, a w nim to, co widzi i słyszy strażnik ---- */
const oko2=()=>P('M-28,0 Q0,-27 28,0 Q0,27 -28,0Z','#fff',`stroke="${OL}" stroke-width="4" stroke-linejoin="round"`)+C(0,0,13,sz('#12a0f0'),`stroke="${OL}" stroke-width="3"`)+C(0,0,5.500,OL)+C(-4,-5,3,'#fff');
const uch2=()=>G('translate(0,2) scale(.3) translate(-84,-236)',szyb([['M20,196 C24,120 96,96 132,140 C160,176 142,236 120,276 C104,308 100,350 66,372 C40,388 18,366 14,340 L20,300Z','#ffd8c4']],14)+szyb([['M36,196 C44,146 92,134 112,164 C128,190 112,226 100,250 C92,214 84,190 62,190 C50,190 44,200 42,216Z','#ffa088'],['M42,216 C46,190 78,186 84,220 C90,250 96,262 84,290 C74,276 44,276 38,300 L30,262Z','#ff7a8a']],9));
const mot20=[oko2,()=>G('translate(6,4) scale(.36) translate(-150,-330)',rog20()),()=>G('translate(6,40) scale(.86)',owc()),uch2,()=>G('translate(0,28) scale(.52)',szyb([['M-46,0 V-36 H46 V0Z','#b8642a'],['M-60,-32 Q0,-104 60,-32Z','#e8a03a'],['M-10,0 V-26 H10 V0Z','#5a2a12']],8)),()=>plom(0,34,68),()=>G('translate(0,38) scale(.62)',szyb([['M-7,0 C-3,-24 -3,-40 -8,-62 H8 C3,-40 3,-24 7,0Z','#b8642a']],6)+[[-24,-66,20],[0,-86,24],[24,-66,20],[0,-58,16]].map(([x,y,r],i)=>C(x,y,r,sz(['#12b850','#7ad82a','#12c87a','#ffd01c'][i]),`stroke="${OL}" stroke-width="6"`)).join('')),()=>G('translate(0,30) scale(.5)',hala(0,0,1)),()=>G('translate(2,32) scale(.62)',jez20(0))];
/* splot: dwie wstęgi na zmianę raz pod, raz nad */
const splot=(r,a,n,w,c1,c2)=>{const pt=(t,s)=>pm(r+s*a*Math.cos(t*n*Math.PI),t*360).map(f2).join(','),dr=(s,t0,t1)=>{const m=Math.ceil((t1-t0)*n*10);return'M'+Array.from({length:m+1},(_,i)=>pt(t0+(t1-t0)*i/m,s)).join('L')},st=(d,c)=>L(d,OL,w+5)+L(d,c,w);
 return st(dr(-1,0,1)+'Z',c2)+st(dr(1,0,1)+'Z',c1)+rep(n,i=>i%2?st(dr(-1,(i+.5)/n-.32/n,(i+.5)/n+.32/n),c2).replaceAll('stroke-linecap="round"',''):'')};
const roz20=()=>{const S0=(rs,n,cf,o)=>siatk(0,0,rs,n,cf,{b:[-420,-420,420,420],...o});return `<g>${S0([382,400],72,(i,j)=>sz(['#ffd01c','#ff7a1c','#12c8e0','#1c48e8'][j%4]),{w:4})}</g>`
 +`<g class="hal">${S0([306,382],27,(i,j)=>sz(nier(B20.r[j%3],i,j)),{w:6})}${rot(27,i=>G('translate(0,-312)',plom(0,0,56,i%3?'#ff5a1c':'#e01e6a',i%3?'#ffd01c':'#ffb01c')),6.667)}</g>`
 +`<g class="hal">${S0([222,300],27,(i,j)=>sz(nier(['#0a9a5a','#12c850','#08b07a'][j%3],i,j)),{w:6})}${rot(9,i=>P(petal(224,300,44),gl(0,-222,0,-300,'#ffe04a','#ff4a9a','#8a20e0'),`stroke="${OL}" stroke-width="6" stroke-linejoin="round"`)+P(petal(236,284,20),'#fff0a0',`stroke="${OL}" stroke-width="3.6" stroke-linejoin="round"`),20)}</g>`
 +`<g class="hal">${S0([140,216],27,(i,j)=>sz(nier(['#1c48e8','#2a8aff','#12c8f0'][j%3],i,j)),{w:6})}${rot(9,()=>{const d='M-46,-172 C-30,-206 8,-206 18,-184 C24,-170 8,-160 0,-170 C2,-178 8,-180 10,-176 M18,-184 C26,-166 38,-160 50,-166';return L(d,OL,13)+L(d,'#e8fbff',6.500)})}</g>`
 +splot(219,9,18,6,'#ffd01c','#ff5ab0')+splot(303,8,36,5.5,'#ffe04a','#8a3af8')
 +`<g class="hal">${rot(9,i=>G('translate(0,-261)',G(`rotate(${-i*40})`,tarcz(['#7adcff','#ffb01c','#5ae0a0','#b48aff','#8ae0ff','#3a1a9a','#ffe88a','#a08aff','#5ac8ff'][i],45)+mot20[i]())))}</g>`
 +`<g>${C(0,0,142,OL)}${S0([0,60,104,136],i=>i?27:9,(i,j)=>sz(nier(['#fff6c0','#ffd84a','#ff8a2a'][i],i,j)),{z:1,w:4})}${olk(0,0,137,9)}${G('translate(0,-6) scale(1.42)',glH())}</g>`};
FULL[16]=ln=>(ln?'':tloR('#1c5ae8','#1c1a98','#0c0440'))+roz20();
CH[20]={n:'Bifrost',w:1,e:'n',bg:'#1c5ae8',lk:['#ff3a1c','#12c850','#1c7af0'],sc:[0,2,3,7,9],base:196,t:[['v_a',0],['v_p',3]],f:{nu:1,nm:1},card:()=>mandCard(20),
 rules:[
 {stack:1,mute:1,a:'v_f',b:'v_3',if:f=>!f.cr,run:lap20('r')},{stack:1,mute:1,a:'v_f',b:'v_b',if:f=>f.tr&&!f.cg,run:lap20('g')},{stack:1,mute:1,a:'v_f',b:'v_m',if:f=>f.dz&&!f.nm&&!f.cb,run:lap20('b')},
 {stack:1,mute:1,eat:1,a:'v_f',b:'v_a',if:f=>f.cr&&f.cg&&f.cb,run:most20},
 ...[['v_b','v_u','v'],['v_u','v_b','v'],['v_u','v_b','h'],['v_b','v_u','h']].map(([a,b,dir])=>({a,b,dir,mute:1,if:f=>!f.nu&&!f.tr,run:slu20})),
 {a:'v_2',b:'v_a',dir:'h',mute:1,if:f=>f.zr,run:async(a,b)=>{const q=S;await fin20(a,b);if(S===q)await finishM(b.slot)}}],
 steps:[
 {done:f=>f.nf,peel:'v_a',h:'Nad przepaścią wisi ołowiana rama, a w niej trzy puste łuki. Zdejmij ją.'},
 {done:f=>f.cr,plan:()=>toPair('v_f','v_3'),h:'Heimdall widzi na sto mil. Zajrzyj mu w oko, a potem idź w stronę łuny, aż ognisty łuk będzie tak duży jak łuk w ramie.'},
 {done:f=>f.hw,plan:()=>toPeel('v_w'),h:'W oku strażnika widać jesion, a pod nim studnię. Coś w niej leży.'},
 {done:f=>!f.nu||f.tr,plan:()=>rog2('v_u'),h:'Heimdall słyszy, jak rośnie trawa. Przyłóż mu róg do ucha.'},
 {done:f=>f.tr,plan:obok20,h:'Teraz strażnik potrzebuje czegoś, czego warto posłuchać. Na ziemi jest łąka. Postaw ją tuż obok ucha.'},
 {done:f=>f.cg,plan:()=>toPair('v_f','v_b'),h:'Trawa urosła i zrobiła łuk. Połóż na nim ramę.'},
 {done:f=>!f.nm||f.cb,plan:()=>rog2('v_m'),h:'Z rogu można też zatrąbić. Zdejmij go z ucha i podaj Heimdallowi do ust.'},
 {done:f=>f.dz||f.cb,tap:['v_m',()=>0],h:'Róg jest przy ustach. Stuknij go.'},
 {done:f=>f.cb,plan:()=>toPair('v_f','v_m'),h:'Dźwięk rozchodzi się łukiem. Złap go w ramę.'},
 {done:f=>f.zr,plan:()=>toPair('v_f','v_a'),h:'Wszystkie trzy łuki mają już szkło. Zawieś ramę z powrotem nad przepaścią, między ziemią a Asgardem.'},
 {done:f=>f.fin,plan:()=>toPair('v_2','v_a','h'),h:'Róg zbudził też wojsko Surta. Jeźdźcy czekają na drodze, która skręca w prawo. Postaw po tej stronie most.'}]};
V.v_m.peel.joined=V.v_u.peel.joined=async()=>{delete S.f.dz};
