/* ================= WITRAŻ 5: „Biały promień” ================= */
/* mgła i słońce: dwa zestawy szyb tego samego nieba i morza */
const NB23=[['#b9c0dc','#a4a9d0','#9092c0','#7a7aae','#66629a','#544e86','#443c72','#362e60'],['#fffbe0','#fff08a','#c8ffd0','#7af0e8','#3ac8fa','#2a86fa','#4a48f0','#7a2ae0'],['#e8e4e0','#d4d0d0','#c0bec4','#acacb8','#989aaa','#84889c','#70768e','#5c6480']];
const MO23=[['#9aa6c8','#8088b4','#6a6ea0','#585a8c','#484678'],['#8af4f0','#2ac8f0','#1c8af0','#2a56e0','#4a34c8'],['#c4c6d0','#a8acba','#8e94a6','#767e94','#606a84']];
const nie23=s=>(s===1?'':siatk(200,200,[0,44],8,(i,j)=>sz(nier(NB23[s][0],i,j,.04)),{w:4}))+siatk(200,200,[44,74,108,146,190,240,300,380],i=>i<2?16:24,(i,j)=>sz(nier(NB23[s][i],i,j,.05)),{z:1,w:4,b:[-10,-10,410,284]});
/* tarcza słońca */
const slo23=(r=46)=>G('translate(200,200)',rot(16,i=>P(`M0,${-r-22} L8,${-r+2} H-8Z`,sz(i%2?'#ffd01c':'#ff8a1c'),`stroke="${OL}" stroke-width="3" stroke-linejoin="round"`))+tarcz('#ffe04a',r,{w:6}));
const wod23=s=>pasy([264,282,306,336,372,410],{n:4,a:6,l:128,w:4.4},(i,j)=>sz(nier(MO23[s][i],i,j,.07)))+(s?rep(6,i=>{if(s===2)return'';const y=272+i*23,w=26+[6,-4,8,-2,10,2][i];return P(`M${200-w},${y} Q200,${y-9} ${200+w},${y} Q200,${y+9} ${200-w},${y}Z`,sz(['#fffbe0','#ffe04a','#ffc21c','#fff08a','#ff9a3a','#ffe04a'][i]),`stroke="${OL}" stroke-width="3"`)}):'');
/* łódź wikingów z żaglem w pasy; m=1 żywe kolory */
const lod23=(m,z)=>{const c=x=>z?mix(x,'#a8a6b0',.82):m?x:mix(x,'#7a7aae',.52);return G('translate(80,300) scale(.94)',L('M2,-10 V-196',OL,9)+L('M2,-10 V-196',c('#c86a2a'),4.600)
 +szyb(rep4(5,i=>{const x=-52+i*21.600,b=k=>12*Math.sin((k-0)/5*Math.PI);return[`M${f2(x)},-184 L${f2(x+21.600)},-184 Q${f2(x+21.600+b(i+1))},-130 ${f2(x+21.600+2)},-72 L${f2(x+2)},-72 Q${f2(x+b(i))},-130 ${f2(x)},-184Z`,c(i%2?'#fff4e8':'#f0163a')]}),4)+L('M-58,-184 H62',OL,8)+L('M-58,-184 H62',c('#ffb01c'),3.600)
 +szyb([['M-86,-44 C-96,-62 -86,-78 -72,-72 C-64,-66 -70,-56 -78,-58 C-74,-46 -66,-34 -56,-26 L-50,-4 C-68,-12 -80,-26 -86,-44Z','#c85a1c'],['M-56,-26 C-20,-14 24,-14 54,-28 L58,-2 H-50Z','#ffa82a'],['M-50,-4 H58 C50,14 34,22 10,24 H-14 C-34,22 -44,12 -50,-4Z','#a83a1c'],['M54,-28 C66,-36 74,-48 76,-66 L90,-62 C90,-36 76,-12 58,-2Z','#c85a1c']].map(([d,k])=>[d,c(k)]),4.400)
 +P('M76,-66 C70,-78 78,-92 94,-90 C108,-88 112,-80 108,-74 L92,-72 L90,-62Z',c('#ffc21c'),`stroke="${OL}" stroke-width="4" stroke-linejoin="round"`)+C(90,-81,2.600,OL)+L('M80,-90 L74,-98 M86,-92 L84,-100',OL,3)
 +rep(5,i=>C(-38+i*20,f2(-17+[2,0,-.5,-1,-4][i]),9,sz(c(['#12c8a0','#ffd01c','#2a6af0','#ff5a9a','#12b850'][i])),`stroke="${OL}" stroke-width="3.400"`)+C(-38+i*20,f2(-17+[2,0,-.5,-1,-4][i]),2.600,OL)))};
/* sternik na dziobie: jedna ręka w górze, a w niej kamień; k=1 kamień w dłoni */
const ste23=(m,k,z)=>{const c=x=>z?mix(x,'#a8a6b0',.82):m?x:mix(x,'#7a7aae',.4);return G('translate(130,274) scale(.94)',szyb([['M-9,-4 L-7,-26 H7 L10,-4Z',c('#2a56e0')],['M5,-25 L20,-42 L24,-38 L9,-19Z',c('#4a8af8')]],2.800)+C(0,-32,7,c('#ffd2a4'),`stroke="${OL}" stroke-width="2.600"`)+P('M-7,-32 C-7,-44 7,-44 7,-32Z',c('#c86a2a'),`stroke="${OL}" stroke-width="2.400"`)+(k?P('M18,-50 L28,-52 L32,-43 L22,-40Z','#fff',`stroke="${OL}" stroke-width="2.400" stroke-linejoin="round"`):''))};
/* góra lodowa; k=1 w środku tkwi trójkątny kryształ lodu */
const gor23=(m,k,z)=>{const c=x=>z?mix(x,'#b4b2bc',.84):m?x:mix(x,'#8a8ab8',.62);return szyb([['M262,330 L276,286 L304,300 L300,334Z','#5ac8fa'],['M276,286 L300,244 L318,262 L304,300Z','#d8ffff'],['M300,244 L326,226 L334,252 L318,262Z','#ffffff'],['M326,226 L352,246 L348,270 L334,252Z','#8ae8ff'],['M318,262 L334,252 L348,270 L342,304 L304,300Z','#3aa0f8'],['M352,246 L374,272 L372,308 L342,304 L348,270Z','#b8a8ff'],['M374,272 L396,300 L402,336 L370,336 L372,308Z','#7a6af8'],['M300,334 L304,300 L342,304 L340,338Z','#8af4f0'],['M342,304 L372,308 L370,336 L340,338Z','#5a8af8']].map(([d,x])=>[d,c(x)]),4)+(k&&m?P('M326,266 L346,300 H306Z',gd('#ffffff','#c8fff8','#ffd0f8'),`stroke="${OL}" stroke-width="4" stroke-linejoin="round"`)+L('M326,266 L322,292 L306,300 M322,292 L346,300',OL,2):'')};
const nor23=(s,f)=>{const m=s===1;return nie23(s)+(m?slo23():s?G('translate(200,200)',rot(16,i=>P('M0,-68 L8,-44 H-8Z',sz(i%2?'#b8b4b0':'#989498'),`stroke="${OL}" stroke-width="3" stroke-linejoin="round"`))+tarcz('#cfcac4',46,{w:6})):'')+wod23(s)+gor23(m,!f.i,s===2)+lod23(m,s===2)+ste23(m,!f.ks&&!f.s,s===2)+(f.k===1?G('translate(326,196) scale(.36) translate(-200,-200)',`<g stroke-width="1">${gork23()}</g>`):'')+szkl(200,200,s?300:380)+rama()};
/* mgła: jasne pasma na wierzchu */
const mgl23=()=>rep(5,i=>{const y=[150,206,262,318,366][i],x=[-30,60,-60,30,-20][i];return P(`M${x},${y} C${x+90},${y-26} ${x+180},${y+18} ${x+270},${y-6} C${x+340},${y-22} ${x+410},${y+6} ${x+470},${y} V${y+22} C${x+400},${y+30} ${x+330},${y+4} ${x+260},${y+22} C${x+170},${y+42} ${x+80},${y+2} ${x},${y+24}Z`,'#dfe2f6',`opacity="${[.34,.3,.4,.34,.3][i]}"`)});
/* ---- kryształy ---- */
const RB23='M84,168 L236,104 L320,226 L168,296Z';
const kam23=()=>P(RB23,gd('#ffffff','#d8f4ff','#ffe0fa'),'opacity=".34" class="tnt"')+szyb([],1)+L('M84,168 L120,140 L268,78 L236,104 M268,78 L350,196 L320,226 M120,140 L200,256 L168,296 M200,256 L350,196',OL,4)+L('M120,140 L200,256 L350,196','#ffffff',1.600,'opacity=".9"')+ol(RB23+' M84,168 L120,140 L268,78 L350,196 L320,226 M236,104 L268,78',8)+P('M104,170 L222,120 L238,142 L116,192Z','#fff','opacity=".5"')+P('M250,216 L300,220 L176,274 L170,264Z','#fff','opacity=".26"')+[[132,214,'#ff9ae0'],[214,176,'#8af4ff'],[262,196,'#ffe88a']].map(([x,y,c])=>P(`M${x},${y-9} L${x+6},${y} L${x},${y+9} L${x-6},${y}Z`,c,'opacity=".8"')).join('');
const TR23='M200,74 L322,290 H78Z';
/* lód: zaokrąglony, matowy, kapie; kryształ górski: ostry, z tęczą w środku */
const lodk23=()=>P('M188,92 Q200,70 212,92 L318,278 Q326,294 306,294 H94 Q74,294 82,278Z',gd('#ffffff','#a8f0ff','#6ab8ff'),`opacity=".92"`)+szyb([],1)+L('M200,84 L186,232 L84,288 M186,232 L318,288',OL,4)+ol('M188,92 Q200,70 212,92 L318,278 Q326,294 306,294 H94 Q74,294 82,278Z',8)+P('M186,118 L170,214 L110,262Z','#fff','opacity=".7"')+[[122,312,8],[204,322,10],[276,310,7]].map(([x,y,r])=>P(`M${x},${y-r*1.7} C${x+r*1.2},${y} ${x+r},${y+r} ${x},${y+r} C${x-r},${y+r} ${x-r*1.2},${y} ${x},${y-r*1.7}Z`,sz('#8ae8ff'),`stroke="${OL}" stroke-width="3.400"`)).join('');
const gork23=(o=1)=>P(TR23,gd('#ffffff','#e8f8ff','#f4d8ff'),`opacity="${o}"`)+P('M200,74 L188,224 L78,290Z','#ffffff',`opacity="${o*.75}"`)+rep7(i=>i<7?P(`M188,224 L${f2(200+122*i/7)},${f2(74+216*i/7)} L${f2(200+122*(i+1)/7)},${f2(74+216*(i+1)/7)}Z`,tcz(i/6),`opacity="${o*.62}"`):'').join('')+L('M200,74 L188,224 L78,290 M188,224 L322,290',OL,4)+ol(TR23,8)+P('M180,126 L172,204 L118,254Z','#fff','opacity=".85"')+P('M212,120 L292,262 L280,262Z','#fff','opacity=".8"');

/* ---- zbliżenia na łodzi: sternik i góra lodowa ---- */
const stz23=f=>nie23(0)+wod23(0)+G('translate(92,214) scale(1.5)',P('M-26,-20 C-44,30 -40,84 -30,110 H34 C44,84 44,30 26,-20Z',sz('#c86a2a'),`stroke="${OL}" stroke-width="3.400"`)+szat('#2a4ab8','#4a7af0','#3a5ad0','#22389a')+P('M-66,150 V104 C-64,66 -40,50 -16,42 L0,66 L16,42 C40,50 64,66 66,104 V150 L40,150 C40,110 24,86 0,80 C-24,86 -40,110 -40,150Z',sz('#a8a0c8'),`stroke="${OL}" stroke-width="4"`)+szyj('#f0c8a0')+twarz({s:'#f4cfa8',k:'#4a2010',e:'#18b8d0',dx:.8})
 +szyb([['M-24,2 C-26,30 -16,58 0,72 C16,58 26,30 24,2 C18,16 10,14 0,14 C-10,14 -18,16 -24,2Z','#d8702a']],3)+EL(0,22,6,3,'#8a1a20')+L('M-8,34 L-4,56 M8,34 L4,56 M0,36 V62',OL,1.800)+P('M-29,-10 C-34,-62 34,-62 29,-10 C18,-24 -18,-24 -29,-10Z',sz('#8a90b0'),`stroke="${OL}" stroke-width="4"`)+P('M-5,-48 H5 V-18 H-5Z',sz('#ffc21c'),`stroke="${OL}" stroke-width="2.400"`)+L('M-29,-12 C-18,-26 18,-26 29,-12',OL,7)+L('M-29,-12 C-18,-26 18,-26 29,-12','#ffc21c',3.600))
 +szyb([['M148,336 C176,308 206,304 236,292 L262,332 C234,344 208,364 194,410 H140Z','#4a7af0']],5)+P('M232,290 C246,280 262,282 272,294 C284,300 286,314 276,324 L262,336 C246,330 236,312 232,290Z',sz('#f4cfa8'),`stroke="${OL}" stroke-width="4.400"`)+mgl23()+szkl(200,200,380)+(f.ks?'':kam23())+rama();
const goz23=f=>siatk(200,196,[0,70,120,176,240,320],i=>i?18:9,(i,j)=>sz(nier(['#ffffff','#c8fff8','#7ae8ff','#3aa0f8','#5a5af0'][i],i*3,j,.09)),{z:1,w:5})+szyb([['M-10,410 L-10,250 L40,300 L96,276 L78,410Z','#7a6af8'],['M78,410 L96,276 L150,330 L214,322 L236,410Z','#3a8af8'],['M236,410 L214,322 L300,336 L346,270 L410,300 V410Z','#5ac8fa'],['M-10,120 L36,150 L40,300 L-10,250Z','#b8a8ff'],['M410,96 L356,140 L346,270 L410,300Z','#d8c8ff']],5)+(f.i?P('M200,82 L318,294 H82Z',sz('#2a5af0'),'opacity=".55"')+L('M200,82 L318,294 H82Z',OL,4):'')+szkl(200,120,340)+(f.i?'':lodk23())+rama();
/* ---- tarcza Perseusza: wypolerowany krążek, zwrócony w lewo i w dół ---- */
const EM='#ffc21c',tar23=(o={})=>G(`translate(200,200) rotate(45) scale(${o.k||1})`,EL(5,-15,122,54,'#6a2a10',`stroke="${OL}" stroke-width="7"`)+EL(0,0,122,54,gd('#ffe88a','#ffb01c','#c8641a'),`stroke="${OL}" stroke-width="7"`)
 +rot2(28,i=>{const p=(r,a)=>{const[x,y]=pm(r,a);return f2(x)+','+f2(y*54/122)},a=i*360/28,b=a+360/28;return P(`M${p(98,a)} L${p(117,a)} A117,51.800 0 0 1 ${p(117,b)} L${p(98,b)} A98,43.400 0 0 0 ${p(98,a)}Z`,sz(i%2?'#f0163a':'#ffe04a'),`stroke="${OL}" stroke-width="2.400"`)})
 +EL(0,0,97,42.900,gd('#ffffff','#a8f0ff','#5aa8f0','#c8b0ff'),`stroke="${OL}" stroke-width="5"`)+(o.g||'')+P('M-74,-14 C-50,-34 -10,-40 20,-37 C-14,-28 -44,-16 -58,4Z','#fff','opacity=".75"')+P('M66,10 C50,26 28,33 8,35 C30,26 48,16 58,2Z','#fff','opacity=".4"')),rot2=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');

/* ---- jaskinia Meduzy: L 0 ciemno, 1 światło z góry, 2 światło z lewej ---- */
const JB23=[['#4a3a98','#42328a','#38287a','#30226c','#281c5e','#221850','#1c1444'],['#fff4b8','#ffd45a','#ffa83a','#ff7a3a','#e8406a','#a82a9a','#5a28b0']];
const jas23=L=>{const A=JB23[L?1:0];return siatk(200,-60,[70,140,204,262,316,366,416,520],i=>[18,24,28,32,36,40,44][i],(i,j,k)=>sz(nier(L===2?mix(A[i],JB23[0][i],Math.min(1,Math.max(0,(196-((j+.5)*360/k))/44+.5))):A[i],i,j,.06)),{z:1,w:4.4})
 +P('M130,-6 H270 L246,30 C230,44 170,44 154,30Z',L===1?'#fffbe0':'#2a1c60',`stroke="${OL}" stroke-width="7" stroke-linejoin="round"`)
 +rep(5,i=>{const x=-10+i*84;return P(`M${x},410 V${376+(i%2)*8} L${x+30},${362+(i%3)*6} L${x+84},${378-(i%2)*6} V410Z`,sz(nier(L?'#5a28b0':'#241a58',i,1,.08)),`stroke="${OL}" stroke-width="4.400" stroke-linejoin="round"`)})};
/* wąż: wije się od głowy na zewnątrz pod kątem a; o=1 obudzony, t=1 w barwach tęczy */
const waz23=(a,l,c,o,t,q=0,z)=>{const T=[],n=16;for(let i=0;i<=n;i++){const u=i/n,r=26+(l-26)*u,s=Math.sin(u*7.200+q)*(5+17*u),[x,y]=pm(r,a),[p,w]=pm(s,a+90);T.push([x+p,y+w])}
 const d='M'+T.map(p=>f2(p[0])+','+f2(p[1])).join('L'),[x,y]=T[n],[u,v]=T[n-1],g=Math.atan2(y-v,x-u)*180/Math.PI;
 return L(d,OL,17)+(t?rep7(i=>i<7?L('M'+T.slice(i?3+Math.floor(i*(n-3)/7):0,3+Math.floor((i+1)*(n-3)/7)+1).map(p=>f2(p[0])+','+f2(p[1])).join('L'),tcz(i/6),10.500):'').join(''):L(d,c,10.500)+`<path d="${d}" fill="none" stroke="${ton(c,.2)}" stroke-width="4" stroke-dasharray="3 8" stroke-linecap="round"/>`)
 +G(`translate(${f2(x)},${f2(y)}) rotate(${f2(g)})`,(o?L('M20,0 L30,0 L35,-4 M30,0 L35,4',z?'#c8ceda':'#ff2a4a',2.600):'')+P('M-7,-8 C6,-13 20,-7 22,0 C20,7 6,13 -7,8Z',sz(t?'#ff7a12':ton(c,.06)),`stroke="${OL}" stroke-width="3.600" stroke-linejoin="round"`)+(o?[-1,1].map(d=>C(9,d*4.500,2.700,z?'#e8ecf4':'#fff04a',`stroke="${OL}" stroke-width="1.400"`)).join(''):L('M6,-5 h7 M6,5 h7',OL,2)))};
/* włosy: [kąt, długość, kolor, faza]; pierwszy wąż odpełznie z tęczą */
const WW23=[[-62,140,'#12c878',.4],[104,104,'#0a9a8a',.6],[-104,108,'#5ad82a',3.400],[84,120,'#3a7af8',3.600],[-84,124,'#0aa8b8',.2],[62,136,'#8ae02a',.3],[40,132,'#12b850',3.300],[-40,130,'#7a4af8',3.500],[22,128,'#18b8d8',.5],[-20,132,'#9be52a',.1],[2,122,'#12a868',3.200]];
const med23=(o={})=>G('translate(200,200)',G('translate(0,10) scale(1.55)',szat(...(o.s?['#8a90a8','#b4bacc','#c8ceda','#9aa0b8']:o.d?['#4a1c5a','#5a2468','#3a2470','#2e1a56']:['#c8143a','#ff7a2a','#ffb81c','#a81ec0'])))
 +(o.t?[...WW23.slice(1),WW23[0]]:WW23).map(w=>{const[a,l,c,q]=w,z=w===WW23[0];return z&&o.w?'':G('translate(0,-14)',waz23(a,z&&o.t?158:l,o.s?mix(c,'#9aa0b4',.8):o.d?mix(c,'#2a1e5e',.62):c,o.a,o.t&&z,q,o.s))}).join('')
 +G('translate(0,-4) scale(1.62)',P('M-9,28 L-13,46 H13 L9,28Z',sz(o.s?'#9aa2b2':o.d?'#6a7a8a':'#b8d878'),`stroke="${OL}" stroke-width="2.600"`)+twarz({s:o.s?'#bcc4d0':o.d?'#7a8a98':'#d0f098',k:o.s?'#5a6078':'#1a2a1a',e:o.s?'#8a90a4':'#ffd01c',u:o.s?'#8a90a8':o.d?'#7a2a5a':'#f0163a',z:!o.a,g:o.a,dx:o.a?-1.500:0,m:o.a?1:0}))
 +(o.a&&!o.s?[-17,17].map(x=>C(x-3,-13,15,'url(#pol)','opacity=".8"')).join(''):''));
/* skamieniałe zwierzęta: wszystkie po lewej, tam gdzie patrzy */
const kam3=d=>{const c=x=>d?mix(x,'#1c1444',.5):x;return G('translate(52,372)',szyb([['M-34,18 L-30,-10 C-30,-30 -12,-40 2,-34 L4,18Z',c('#a8b0c0')],['M2,-34 C18,-34 28,-14 26,18 H4Z',c('#c8d0dc')],['M-12,-36 C-16,-58 4,-68 14,-54 C18,-46 12,-36 2,-34Z',c('#dce4ee')],['M14,-56 L28,-50 L15,-46Z',c('#a8b0c0')]],3.400)+C(5,-54,2.400,OL)+L('M-24,-6 C-14,2 -4,0 4,-8 M-22,6 C-12,12 -2,10 4,2',OL,2))};
/* Perseusz w głębi: twarz odwrócona, na ramieniu tarcza */
const per23=(o={})=>{const c=x=>o.d?mix(x,'#1c1444',.6):x,s=c('#ffcf9a');return G('translate(334,392)',P('M-16,-128 C-40,-96 -40,-40 -30,-22 L34,-20 C42,-60 34,-104 16,-128Z',sz(c('#c8143a')),`stroke="${OL}" stroke-width="3.600" stroke-linejoin="round"`)+szyb([['M-14,-46 H-2 L-4,-8 H-13Z',s],['M2,-46 H14 L13,-8 H4Z',s]],3)+szyb([['M-16,-10 H-3 L-2,2 H-20Z',c('#ffb01c')],['M3,-10 H16 L20,2 H2Z',c('#ffb01c')]],2.800)+[-1,1].map(d=>P(`M${d*17},-8 q${d*12},-12 ${d*17},-6 q${d*-6},6 ${d*-15},10Z`,c('#ffffff'),`stroke="${OL}" stroke-width="2" stroke-linejoin="round"`)).join('')
 +szyb([['M-20,-112 L0,-108 L-3,-40 H-24 C-22,-66 -24,-90 -20,-112Z',c('#fff4e0')],['M20,-112 L0,-108 L-3,-40 H24 C22,-66 24,-90 20,-112Z',c('#ffd84a')]],3)+R(-22,-78,44,8,sz(c('#c86a1a')),`stroke="${OL}" stroke-width="2.600"`)
 +G('translate(1,-134) scale(.5)',twarz({s,k:'#3a1a10',e:'#1c48e8',dx:1.600}))+P('M-15,-138 C-18,-164 18,-164 15,-138 C6,-146 -6,-146 -15,-138Z',sz(c('#ffc21c')),`stroke="${OL}" stroke-width="2.800" stroke-linejoin="round"`)+[-1,1].map(d=>P(`M${d*13},-146 q${d*6},-18 ${d*20},-20 q${d*-2},12 ${d*-8},16 q${d*-4},4 ${d*-12},4Z`,c('#ffffff'),`stroke="${OL}" stroke-width="2.200" stroke-linejoin="round"`)).join('')
 +(o.t?'':P('M-20,-108 C-34,-100 -40,-88 -38,-74 L-28,-72 C-28,-84 -22,-92 -16,-94Z',s,`stroke="${OL}" stroke-width="2.600" stroke-linejoin="round"`)+G('translate(-34,-72)',C(0,0,31,sz(c('#ffb01c')),`stroke="${OL}" stroke-width="4"`)+rot(14,()=>P('M-4,-29 H4 L3,-22 H-3Z',c('#f0163a')))+C(0,0,20.500,o.d?gd('#c8f0ff','#5a7ad0','#2a2a80'):gd('#ffffff','#a8f0ff','#5aa8f0'),`stroke="${OL}" stroke-width="3"`)+P('M-12,-6 C-8,-15 4,-17 10,-13 C2,-12 -6,-6 -8,2Z','#fff','opacity=".85"'))))};
const med3=f=>{const L=f.gl||0;return jas23(L)+kam3(!L)+per23({d:!L,t:f.t})+med23({d:!L,a:L,w:f.w,t:f.gt})+(L?szkl(L===1?200:40,L===1?20:200,360):szkl(200,200,430))+rama()};

/* ---- Perseusz z bliska ---- */
const per3=(o={})=>{const c=x=>o.d?mix(x,'#1c1444',.42):x,s=c('#ffcf9a');return G('translate(306,122) scale(1.34)',
 P('M-30,24 C-70,40 -84,110 -72,230 H86 C90,130 70,48 30,24Z',sz(c('#c8143a')),`stroke="${OL}" stroke-width="4"`)+szat(c('#fff4e0'),c('#ffd84a'),c('#ffb01c'),c('#ffe8b0'))+P('M-62,150 V104 C-60,72 -40,54 -20,46 L0,72 L20,46 C40,54 60,72 62,104 V150',c('#c8143a'),`stroke="${OL}" stroke-width="4" opacity="0"`)+szyb([['M-64,164 L-30,164 L-36,240 H-78Z',c('#ffe8b0')],['M-30,164 L0,164 V240 H-36Z',c('#ffb01c')],['M0,164 L30,164 L36,240 H0Z',c('#fff4e0')],['M30,164 L64,164 L78,240 H36Z',c('#ffd84a')]],4)+R(-66,146,132,20,sz(c('#c86a1a')),`stroke="${OL}" stroke-width="4"`)+[-44,-22,0,22,44].map(x=>C(x,156,5,sz(c('#ffd84a')),`stroke="${OL}" stroke-width="2"`)).join('')+szyj(s)
 +loki(8,30,-118,118,8,i=>c(['#5a2a14','#8a4a1c'][i%2]),2.800)+twarz({s,k:c('#3a1a10'),e:'#1c48e8',dx:o.dx==null?1.800:o.dx,u:c('#e8406a')})
 +P('M-28,-8 C-34,-64 34,-64 28,-8 C16,-22 -16,-22 -28,-8Z',sz(c('#ffc21c')),`stroke="${OL}" stroke-width="4" stroke-linejoin="round"`)+L('M-28,-10 C-16,-24 16,-24 28,-10',OL,6)+L('M-28,-10 C-16,-24 16,-24 28,-10',c('#ff7a2a'),3)
 +[-1,1].map(d=>G(`scale(${d},1)`,szyb([['M24,-26 C30,-44 46,-54 62,-54 C60,-42 54,-34 44,-28Z','#ffffff'],['M24,-26 L44,-28 C54,-28 60,-24 62,-18 C50,-10 34,-12 24,-20Z','#d8f0ff']].map(([d,x])=>[d,c(x)]),3))).join(''))};
/* ręce trzymające tarczę od tyłu */
const rek23=(o={})=>{const c=x=>o.d?mix(x,'#1c1444',.42):x,s=c('#ffcf9a');return szyb([['M250,196 C236,206 226,222 222,238 L246,252 C250,238 258,226 268,218Z',s]],4)+G('translate(232,250) rotate(24)',[0,1,2,3].map(i=>EL(-15+i*9,2,6,12,s,`stroke="${OL}" stroke-width="2.600"`)).join(''))};
const pgp23=f=>jas23(0)+rep(5,i=>G(`translate(${20+i*22},${330+(i%2)*22}) scale(.8)`,'') )+per3({d:1})+szkl(200,200,430)+(f.t?'':tar23())+rama();
/* odbicie w tarczy: twarz położona na pochylonym krążku */
const odb23=z=>{const W=rep(9,i=>{const a=-100+i*25,[x,y]=pm(66,a+(i%2)*6),d=`M${f2(x*.42)},${f2(y*.42-6)} Q${f2(x*.7-8*(i%2?1:-1))},${f2(y*.74)} ${f2(x)},${f2(y)}`;return L(d,OL,12)+L(d,z?'#9aa0b4':['#12c878','#3a7af8','#8ae02a','#7a4af8','#0aa8b8'][i%5],7)+C(f2(x),f2(y),6.500,z?'#c8ceda':'#9be52a',`stroke="${OL}" stroke-width="2.600"`)});
 return G('scale(1,.4426) rotate(-24)',W+G('translate(0,6) scale(1.06)',twarz({s:z?'#bcc4d0':'#d0f098',k:'#1a2a1a',e:'#ffd01c',u:z?'#8a90a8':'#f0163a',g:1,m:1})))};
const g223=f=>siatk(200,200,[0,60,104,150,200,256,320,400],i=>[10,20,20,24,24,28,28][i],(i,j)=>sz(nier(['#fffbe0','#fff08a','#ffc84a','#ff8a3a','#ff4a6a','#d02ab0','#7a2ae0'][i],i,j,.06)),{w:4.400})+G('translate(76,338) scale(.6) translate(-200,-200)',med23({s:1,a:1}))+per3({dx:-1.500})+szkl(200,120,340)+tar23({k:1.12,g:G('scale(1.18)',odb23())})+rama();

/* ---- pierzasty wąż: głowa z profilu, zwrócona w prawo; k kolor kamienia albo światła, l lustro w pysku ---- */
const KM23=x=>mix(x,'#b2aec6',.8),TE23=i=>tcz((((i%7)+7)%7)/6);
const pio23=(n,r,a0,a1,w,cf)=>rep(n,i=>{const a=a0+(a1-a0)*i/(n-1);return G(`rotate(${f2(a)})`,P(petal(r*.24,r,w),sz(cf(i)),`stroke="${OL}" stroke-width="3.400" stroke-linejoin="round"`)+L(`M0,${-r*.34} V${-r*.86}`,OL,1.800))});
const glo23=(o={})=>{const c=o.k||(x=>x);return G('translate(-58,-6)',pio23(11,104,-168,-12,13,i=>c(TE23(i)))+pio23(9,72,-160,-20,11,i=>c(TE23(i+3))))
 +(o.l||'')
 +szyb([['M-60,14 C-40,44 10,62 58,52 L96,34 L84,24 C52,36 6,30 -26,4Z',c('#12b850')],['M-26,4 C6,30 52,36 84,24 L78,16 C46,24 14,18 -10,-2Z',c('#ff5a7a')]],4.400)
 +szyb([['M-76,10 C-84,-34 -62,-72 -22,-80 C-10,-60 -14,-30 -30,-4 L-52,18Z',c('#0a9a6a')],['M-22,-80 C22,-90 58,-74 84,-56 L70,-34 C40,-46 10,-44 -20,-30 C-14,-46 -14,-64 -22,-80Z',c('#12c878')],['M-20,-30 C10,-44 40,-46 70,-34 L78,-12 L52,-8 L-30,-4Z',c('#5ad82a')],['M84,-56 C104,-64 118,-46 106,-34 C98,-28 90,-34 94,-42 L70,-34Z',c('#ffd01c')],['M70,-34 L94,-34 L96,-12 L78,-12Z',c('#9be52a')]],4.400)
 +[-4,14,32,50,68].map((x,i)=>P(`M${x},${-8-i*.6} l8,${17-(i%2)*3} l8,${-17+(i%2)*3}Z`,c('#ffffff'),`stroke="${OL}" stroke-width="2.600" stroke-linejoin="round"`)).join('')+[18,36,54,72].map((x,i)=>P(`M${x},${27+i*.4} l7,-15 l7,14Z`,c('#ffffff'),`stroke="${OL}" stroke-width="2.600" stroke-linejoin="round"`)).join('')
 +C(6,-52,15,c('#ffffff'),`stroke="${OL}" stroke-width="4"`)+C(9,-52,8,c(o.e||'#f0163a'),`stroke="${OL}" stroke-width="2.600"`)+C(11,-54,2.600,'#fff')+L('M-18,-62 C-8,-84 24,-82 30,-60',OL,9)+L('M-18,-62 C-8,-84 24,-82 30,-60',c('#ffb01c'),4.600)+L('M-50,-6 C-60,-30 -52,-52 -36,-62',OL,3)};
/* obsydianowe lustro: czarny krążek w mozaikowej obręczy, zwrócony w lewo i w górę */
const zwi23=(k=1)=>G(`translate(200,200) rotate(-45) scale(${k})`,EL(5,11,96,43,'#3a1a5a',`stroke="${OL}" stroke-width="7"`)+EL(0,0,96,43,sz('#12c8b8'),`stroke="${OL}" stroke-width="7"`)
 +rot2(24,i=>{const p=(r,a)=>{const[x,y]=pm(r,a);return f2(x)+','+f2(y*43/96)},a=i*15,b=a+15;return P(`M${p(76,a)} L${p(92,a)} A92,41.200 0 0 1 ${p(92,b)} L${p(76,b)} A76,34 0 0 0 ${p(76,a)}Z`,sz(['#12d8c0','#ffd01c','#12d8c0','#ff5a3a'][i%4]),`stroke="${OL}" stroke-width="2.400"`)})
 +EL(0,0,75,33.600,gd('#5a4a9a','#1a1236','#0a0618','#2a1a5a'),`stroke="${OL}" stroke-width="4.500"`)+P('M-58,-10 C-38,-27 -6,-31 18,-29 C-10,-22 -34,-12 -46,4Z','#c8b0ff','opacity=".7"')+P('M52,8 C40,20 22,26 6,27 C24,20 38,13 46,2Z','#5af0ff','opacity=".5"'));
/* ---- piramida: s 0 zmierzch, 1 białe światło, 2 wąż z tęczy ---- */
const PB23=[['#ffb87a','#f07a8a','#b85aa8','#7a48b0','#4a38a0','#2c2a88','#1c1c6a'],['#fffbe0','#ffe88a','#ffc04a','#ff8a4a','#f05a8a','#a83ad0','#5a2ad8'],['#ffffff','#c8fff0','#5af0e0','#18c8f8','#2a86fa','#5a48f4','#8a2ae0']];
const TB23=[['#8a3a6a','#a84a5a','#6a2a78'],['#ff9a3a','#ffc84a','#f0643a'],['#ff7a3a','#ffb01c','#f0245a']];
const pir23=s=>{const T=TB23[s],w=i=>176-i*13.200,y=i=>338-i*23.600,B=i=>[262-i*2.700,286-i*3.900];let q='';
 q+=siatk(200,110,[0,44,84,130,180,236,300,380],i=>[10,20,20,24,24,28,28][i],(i,j)=>sz(nier(PB23[s][i],i,j,.05)),{w:4.400,b:[-10,-10,410,352]});
 q+=pasy([338,356,380,410],{n:5,a:4,l:150,w:4.4},(i,j)=>sz(nier([['#3a6a5a','#1c4a50','#143a48'],['#c8e84a','#6ac82a','#2a9a3a'],['#c8f04a','#3ac83a','#0a9a6a']][s][i],i,j,.06)));
 /* dziewięć tarasów */
 q+=szyb([0,1,2,3,4,5,6,7,8].flatMap(i=>[-1,1].flatMap(d=>[0,1].map(k=>{const a=50,b=w(i),m=(a+b)/2+(i%2?9:-9),x0=k?m:a,x1=k?b:m,x2=k?m:a,x3=k?b-9:m;return[`M${f2(200+d*x0)},${f2(y(i))} H${f2(200+d*x1)} L${f2(200+d*x3)},${f2(y(i)-23.600)} H${f2(200+d*x2)}Z`,nier(T[(i+k+(d>0?1:0))%3],i,k,.04)]}))),3.800);
 q+=szyb([['M150,125.600 H250 V92 H150Z',T[1]],['M144,92 H256 V78 H144Z',T[0]]],4)+R(186,96,28,30,'#1c1040',`stroke="${OL}" stroke-width="4"`);
 /* schody i balustrady */
 q+=P('M138,338 L160,125.600 H240 L262,338Z',sz(s===2?'#ffd84a':s?'#ffe08a':'#b8586a'),`stroke="${OL}" stroke-width="4.400" stroke-linejoin="round"`)+rep(14,i=>{const Y=325-i*14.800,h=62-22*(i+.9)/14.350;return L(`M${f2(200-h)},${f2(Y)} H${f2(200+h)}`,OL,i%2?2.200:3)});
 q+=[-1,1].map(d=>{const X=x=>200+d*(x-200);return P(`M${X(262)},338 L${X(240)},125.600 H${X(254)} L${X(294)},338Z`,sz(s===2?'#ff8a1c':s?'#ffb84a':'#8a4a7a'),`stroke="${OL}" stroke-width="4.400" stroke-linejoin="round"`)}).join('');
 return q};
/* siedem trójkątów na balustradzie: k ile, cf kolor */
const tro23=(n,cf)=>rep(n,i=>{const A=t=>[240+22*t,125.600+212.400*t],B=t=>[254+40*t,125.600+212.400*t],[a,b]=A(i/7+.02),[c,d]=A((i+1)/7-.01),[x,y]=B((i+.5)/7);return P(`M${f2(a)},${f2(b)} L${f2(x)},${f2(y)} L${f2(c)},${f2(d)}Z`,cf(i),`stroke="${OL}" stroke-width="2.800" stroke-linejoin="round"`)});
/* ciało węża wzdłuż łamanej z łukami: szyby w barwach tęczy, na grzbiecie pióra */
const cia23=(T,w,cf,pf)=>{const n=T.length-1,N=T.map((p,i)=>{const a=T[Math.max(0,i-1)],b=T[Math.min(n,i+1)],l=Math.hypot(b[0]-a[0],b[1]-a[1])||1;return[-(b[1]-a[1])/l,(b[0]-a[0])/l]}),q=(i,d)=>f2(T[i][0]+N[i][0]*w(i/n)*d)+','+f2(T[i][1]+N[i][1]*w(i/n)*d);
 return(pf?rep(n,i=>i%2?'':P(`M${q(i,.9)} L${f2(T[i][0]+N[i][0]*w(i/n)*1.950)},${f2(T[i][1]+N[i][1]*w(i/n)*1.950)} L${q(i+1,.9)}Z`,sz(pf(i)),`stroke="${OL}" stroke-width="3" stroke-linejoin="round"`)):'')+szyb(rot3(n,i=>[`M${q(i,1)} L${q(i+1,1)} L${q(i+1,-1)} L${q(i,-1)}Z`,cf(i)]),4)},rot3=(n,fn)=>Array.from({length:n},(_,i)=>fn(i));
/* krzywa Béziera w punktach */
const bz23=(S,n)=>S.flatMap((s,k)=>rot3(n+(k===S.length-1?1:0),i=>{const t=i/n,u=1-t;return[0,1].map(d=>u*u*u*s[0][d]+3*u*u*t*s[1][d]+3*u*t*t*s[2][d]+t*t*t*s[3][d])}));
const WE23=()=>bz23([[[247,128],[256,196],[268,262],[288,322]],[[288,322],[308,384],[380,376],[376,318]],[[376,318],[372,276],[318,286],[282,276]]],7);
const zyw23=()=>cia23(WE23(),u=>8+11*Math.sin(Math.min(1,u*1.25+.12)*Math.PI*.62),i=>TE23(i),i=>TE23(i+3))+zwi23()+G('translate(259,259) rotate(225) scale(.6,-.6)',glo23());
const pi23=(s,t)=>pir23(s)+(s===2?zyw23():(t?tro23(7,i=>['#ffffff','#fffbe0'][i%2]):'')+G('translate(296,330) scale(.36)',glo23({k:KM23,l:lus3()})))+szkl(200,s?60:200,s?360:420)+rama();
/* czarny krążek w kamiennym pysku */
const lus3=()=>EL(54,8,24,30,gd('#5a4a9a','#1a1236','#0a0618'),`stroke="${OL}" stroke-width="5"`)+P('M40,-6 C46,-18 58,-20 64,-14 C56,-12 48,-4 46,6Z','#c8b0ff','opacity=".8"');
const glk23=()=>{const T=TB23[0];return szyb(rot3(9,i=>[`M-10,${318-i*37} H${118-i*3.500} V${281-i*37} H-10Z`,nier('#b8586a',i,1,.05)]),5)+szyb(rot3(27,i=>{const r=i/3|0,k=i%3,a=204-r*5,y=318-r*37,x=k?a+[0,62,142][k]+(r%2?18:-10):a,z=k<2?a+[62,142][k]+(r%2?18:-10):420;return[`M${x},${y} H${z} V${y-37} H${k?x:x-5}Z`,nier(T[(r+k)%3],r,k,.05)]}),5)
 +P('M112,322 L84,-10 H160 L212,322Z',sz('#8a4a7a'),`stroke="${OL}" stroke-width="7" stroke-linejoin="round"`)+rep(4,i=>P(`M${90+i*7},${2+i*78} L${160+i*12},${41+i*78} L${96+i*7},${76+i*78}Z`,sz('#a8648a'),`stroke="${OL}" stroke-width="4" stroke-linejoin="round"`))
 +pasy([318,340,368,410],{n:4,a:5,l:140,w:5},(i,j)=>sz(nier(['#3a6a5a','#1c4a50','#143a48'][i],i,j,.06)))+G('translate(206,214) scale(1.36)',glo23({k:KM23,l:lus3()}))+szkl(200,200,420)+rama()};
/* ---- obsydian z bliska: czerń w kole wszystkich barw ---- */
const KL23='<clipPath id="k23o"><circle cx="200" cy="200" r="149"/></clipPath><clipPath id="k23a"><rect width="200" height="400"/></clipPath><clipPath id="k23b"><rect x="200" width="200" height="400"/></clipPath><clipPath id="k23c"><path d="M104,62 Q200,86 296,62 C300,150 276,226 226,262 L222,292 L268,322 V340 H132 V322 L178,292 L174,262 C124,226 100,150 104,62Z"/></clipPath>';
const dym23=(x,y,k,c)=>G(`translate(${x},${y}) scale(${k})`,L('M0,40 C-26,20 -10,-8 14,0 C34,8 26,34 10,30 C0,26 6,14 14,18',OL,10)+L('M0,40 C-26,20 -10,-8 14,0 C34,8 26,34 10,30 C0,26 6,14 14,18',c,5));
const obs23=()=>siatk(200,200,[174,208,248,300,370],i=>[36,36,36,30][i],(i,j,k)=>sz(ton(kbr(j/k+i*.03),(j%2)*.05-i*.03)),{w:4.400,b:[-10,-10,410,410]})
 +siatk(200,200,[150,174],40,(i,j)=>sz(['#12d8c0','#0aa8b8','#ffd01c','#12d8c0','#ff5a3a'][j%5]),{w:3.400})+rep(6,i=>{const a=100+i*14,p=(r,b)=>{const[x,y]=pm(r,b);return f2(200+x)+','+f2(200+y)};return P(`M${p(196,a-5.500)} L${p(140,a)} L${p(196,a+5.500)}Z`,sz('#ffffff'),`stroke="${OL}" stroke-width="4" stroke-linejoin="round"`)});
const czr23=()=>C(200,200,149,gd('#4a3a8a','#1a1236','#0a0618','#241650'))+P(wyc(200,200,96,126,288,350),'#c8b0ff','opacity=".5"')+P(wyc(200,200,104,120,116,160),'#5af0ff','opacity=".35"')+[[150,214,1.300,'#8a6ae0'],[214,238,1.050,'#5a8af0'],[196,142,.9,'#c86ad8']].map(a=>dym23(...a)).join('');
/* ---- okrągłe okno do japońskiego ogrodu: lustro z brązu na stojaku; z=1 widać polerowaną stronę ---- */
const klo23=(x,y,k,c,a=0)=>G(`translate(${x},${y}) rotate(${a}) scale(${k})`,P('M0,14 L-3,4 L-14,8 L-9,-1 L-15,-9 L-5,-8 L0,-19 L5,-8 L15,-9 L9,-1 L14,8 L3,4Z',sz(c),`stroke="${OL}" stroke-width="3" stroke-linejoin="round"`));
const brz23=(z,q=1)=>G(`translate(200,200) rotate(45) scale(1,${f2(q)})`,EL(-4,13,90,41,z?'#0a7a6a':'#ffb01c',`stroke="${OL}" stroke-width="6.500"`)+EL(0,0,90,41,z?gd('#ffffff','#ffe88a','#ffb83a','#ff8ac8'):sz('#12a88a'),`stroke="${OL}" stroke-width="6.500"`)+EL(0,0,77,35,z?'none':gd('#ffd84a','#e89a1c','#a85a1c'),`stroke="${OL}" stroke-width="3.400"`)
 +(z?P('M-60,-10 C-40,-26 -8,-31 16,-29 C-12,-21 -34,-12 -46,4Z','#fff','opacity=".9"')+P('M52,8 C40,20 22,26 6,27 C24,20 38,13 46,2Z','#fff','opacity=".6"')
  :G('scale(1,.4556) rotate(-24)',rot(20,()=>C(0,-83,4,'#ffe88a',`stroke="${OL}" stroke-width="2"`))+rot3(3,i=>G(`translate(${[-34,2,38][i]},${[30,44,28][i]})`,L('M0,16 V-6',OL,8)+L('M0,16 V-6','#8a3a1a',4)+EL(0,-12,19,10,sz(['#12b850','#0a9a6a','#5ad82a'][i]),`stroke="${OL}" stroke-width="3"`))).join('')+G('translate(0,-20) scale(.94)',zur22(0,0,.9,-8))+C(0,14,9,sz('#ffc21c'),`stroke="${OL}" stroke-width="3.400"`))));
const sto23=()=>[['M150,246 L128,322 H146 L168,256Z','#c8501c'],['M250,262 L276,322 H258 L232,268Z','#c8501c'],['M104,318 H296 L304,340 H96Z','#f07a1c']].map(([d,c])=>P(d,sz(c),`stroke="${OL}" stroke-width="5" stroke-linejoin="round"`)).join('');
const lat23=(x,y,k)=>G(`translate(${x},${y}) scale(${k})`,szyb([['M-22,60 L-16,44 H16 L22,60Z','#8a8ac8'],['M-7,44 V6 H7 V44Z','#b0b0e0'],['M-22,6 L-16,-6 H16 L22,6Z','#8a8ac8'],['M-15,-6 V-32 H15 V-6Z','#ffe04a'],['M-34,-32 C-20,-38 -12,-46 -8,-58 H8 C12,-46 20,-38 34,-32Z','#7070c0']],4)+C(0,-64,7,sz('#b0b0e0'),`stroke="${OL}" stroke-width="3.400"`)+L('M0,-32 V-6',OL,2.600));
const jap23=(z,q)=>`<g clip-path="url(#k23o)">${siatk(110,112,[0,24,48,80,118,162,214,270],i=>[10,16,18,20,24,28,30][i],(i,j)=>sz(nier(['#fff8c8','#c8e8ff','#6ac8ff','#3a7af8','#4a3af0','#5a1ed0','#3a149a'][i],i,j,.06)),{w:3.800,b:[40,40,360,290]})}${pasy([276,296,320,352],{n:5,a:5,l:96,w:4,x0:40,x1:360},(i,j)=>sz(nier(['#12c8d8','#1c7af0','#3a3ad8'][i],i,j,.07)))}${[[318,1],[338,.86]].map(([x,k],r)=>R(x-7,40,14,250,sz(r?'#0a9a6a':'#12c850'),`stroke="${OL}" stroke-width="4"`)+[84,138,192,246].map(y=>L(`M${x-7},${y+r*20} h14`,OL,4)).join('')).join('')}${[[300,96,-40,'#5ad82a'],[352,120,30,'#9be52a'],[296,150,-60,'#12b850'],[344,206,40,'#5ad82a']].map(([x,y,a,c])=>G(`translate(${x},${y}) rotate(${a})`,P('M0,16 C-9,2 -7,-16 0,-26 C7,-16 9,2 0,16Z',sz(c),`stroke="${OL}" stroke-width="3" stroke-linejoin="round"`))).join('')}${L('M40,150 C70,146 96,166 118,160 M70,152 C78,168 74,184 84,194',OL,8)}${L('M40,150 C70,146 96,166 118,160 M70,152 C78,168 74,184 84,194','#8a3a1a',4)}${[[62,136,1,'#ff3a2a',10],[88,150,.9,'#ff7a1c',-20],[116,158,1.050,'#f0163a',30],[70,174,.86,'#ffb01c',50],[88,196,1,'#ff3a5a',0],[124,184,.7,'#ff7a1c',70]].map(a=>klo23(...a)).join('')}${lat23(96,284,.8)}${sto23()}<g class="br23">${brz23(z,q)}</g></g>`;
const jok23=(z,q)=>jap23(z,q)+`<g clip-path="url(#k23o)">${szkl(110,112,300)}</g>`+olk(200,200,150,10);

/* ================= PROMIEŃ ================= */
/* kolory pasm zawsze od najmniejszej współrzędnej: biały promień ma trzy pasma, tęcza siedem */
const BI23=['#fff2b0','#ffffff','#ffe98c'],KR23={r:[1,0],l:[-1,0],d:[0,1],u:[0,-1]};
/* lustra: dokąd odbijają promień biegnący w danym kierunku; m układ: 0 „\\” licem w lewo i w dół, 1 „/” w lewo i w górę, 2 „\\” w prawo i w górę */
const LU23=(v,f)=>v==='m_t'||v==='m_g2'?{r:'d',u:'l',m:0}:v==='m_p'&&f.p===1?{d:'l',r:'u',m:1}:v==='m_j'&&f.jz?{l:'u',d:'r',m:2}:null;
const uk23=()=>[0,1,2,3].map(s=>{const t=at(s);return t?t.view:null});
/* przebieg światła pole po polu, od słońca; A cztery widoki na planszy */
const pro23=(A=uk23(),f=S.f)=>{const n=A.indexOf('m_n');if(n<0||!f.s||f.nz)return[];let C=f.k?TCZ:BI23,k=f.k?'t':'b',x=n%2,y=n>>1,d='r';const R=[{s:n,v:'m_n',o:'r',C,k}];
 for(let q=0;q<9;q++){x+=KR23[d][0];y+=KR23[d][1];if(x<0||x>1||y<0||y>1)break;const s=y*2+x,v=A[s],e={s,v,i:d,C,k};R.push(e);if(v==='m_n'){e.z=d==='u'?1:0;break}
  if(!v){e.o=d;continue}if((v==='m_i'||v==='m_k')&&k==='b'){e.o=d;e.F=1;C=TCZ;k='t';continue}
  const L=LU23(v,f),o=L&&L[d];if(!o)break;e.o=o;e.m=L.m;if(L.m===1)C=[...C].reverse();d=o}
 return R};
/* gdzie promień się kończy, gdy nie ma dokąd iść: droga od brzegu pola */
const ST23={m_g:{d:112,r:150},m_p:{r:100,d:66},m_t:{d:104,l:104},m_g2:{d:96,l:96},m_j:{l:136,d:136,r:72,u:72},m_k:{},m_i:{}};
const poz23=(d,t,o)=>d==='r'?[t,o]:d==='l'?[400-t,o]:d==='d'?[o,t]:[o,400-t],sci23=p=>'M'+p.map(q=>f2(q[0])+','+f2(q[1])).join('L')+'Z';
const hal23=q=>[14,6].map((g,k)=>P(q(g),'#fffbe0',`opacity="${[.16,.3][k]}"`)).join('');
/* kroki rysunku w kolejności, w jakiej biegnie światło: proste pasma, wachlarz za kryształem, odbicie z kratą zmieszanych barw */
const pas23=(C,d,a,b)=>{const n=C.length,w=n>3?12:13,h=n*w/2,m=Math.max(1,Math.round((b-a)/44)),s=(b-a)/m;return rot3(m,i=>{const t=a+i*s,u=t+s,q=(x,y)=>sci23([poz23(d,t,x),poz23(d,u,x),poz23(d,u,y),poz23(d,t,y)]);
 return hal23(g=>q(200-h-g,200+h+g))+szyb(C.map((c,j)=>[q(200-h+j*w,200-h+(j+1)*w),ton(c,.03+((i+j)%2)*.04)]),n>3?2.6:3)})};
const wac23=(C,d,a,b)=>{const m=Math.max(1,Math.round((b-a)/44)),H=u=>(5+37*u)/3.5;return rot3(m,i=>{const A=i/m,B=(i+1)/m,t=a+(b-a)*A,u=a+(b-a)*B,q=(j,k)=>sci23([poz23(d,t,200+j*H(A)),poz23(d,u,200+j*H(B)),poz23(d,u,200+k*H(B)),poz23(d,t,200+k*H(A))]);
 return hal23(g=>q(-3.5-g/14,3.5+g/14))+szyb(C.map((c,j)=>[q(j-3.5,j-2.5),ton(c,.03+((i+j)%2)*.04)]),2.6)})};
const od23=(C,m,i)=>{const n=C.length,w=n>3?12:13,h=n*w/2,lewe=m===2?i==='l':i==='r',K=m===0||m===1&&i==='d'?C:[...C].reverse(),M=[p=>p,p=>[p[0],400-p[1]],p=>[400-p[0],400-p[1]]][m],q=a=>sci23(a.map(M)),o=j=>200-h+j*w;
 const R=(a,b,v)=>{const k=Math.max(1,Math.round((b-a)/44)),s=(b-a)/k;return rot3(k,z=>{const t=a+z*s,u=t+s,r=(x,y)=>q(v?[[x,400-t],[x,400-u],[y,400-u],[y,400-t]]:[[t,x],[u,x],[u,y],[t,y]]);return hal23(g=>r(200-h-g,200+h+g))+szyb(K.map((c,j)=>[r(o(j),o(j+1)),ton(c,.03+((z+j)%2)*.04)]),n>3?2.6:3)})};
 const A=R(lewe?-12:0,200-h,0),B=R(lewe?0:-12,200-h,1),X=szyb(K.flatMap((a,r)=>K.slice(0,r+1).map((b,c)=>c===r?[q([[o(c),o(r)],[o(c),o(r+1)],[o(c+1),o(r+1)]]),ton(a,.1)]:[q([[o(c),o(r)],[o(c+1),o(r)],[o(c+1),o(r+1)],[o(c),o(r+1)]]),ton(mix(a,b,.5),.05+((r+c)%2)*.03)])),2.2);
 return lewe?[...A,X,...B.reverse()]:[...B,X,...A.reverse()]};
const kro23=(e,f=S.f)=>!e.i?(f.k===1?[...pas23(BI23,'r',264,304),...wac23(e.C,'r',346,400)]:f.k?wac23(e.C,'r',268,400):pas23(e.C,'r',264,400)):e.z?pas23(e.C,'u',-12,126):e.F?[...pas23(e.C,e.i,-12,e.i==='d'?82:134),...wac23(TCZ,e.i,e.i==='d'?292:266,400)]:!e.v?pas23(e.C,e.i,-12,400):e.o?od23(e.C,e.m,e.i):pas23(e.C,e.i,-12,(ST23[e.v]||{})[e.i]??60);
/* wzrok Meduzy: od jej oczu przez sąsiednie pole po lewej */
const wzr23=v=>{const G0=['#f4ff7a','#d0f41c','#9adf1c'],Y=x=>[183-(172-x)*.13,193+(172-x)*.13],k=(x0,x1)=>{const[a,b]=Y(x0),[c,d]=Y(x1);return szyb(G0.map((g,j)=>[sci23([[x0,a+(b-a)*j/3],[x1,c+(d-c)*j/3],[x1,c+(d-c)*(j+1)/3],[x0,a+(b-a)*(j+1)/3]]),g]),2.8)},e=v==='m_i'||v==='m_k'?-150:v?-70:-412,X=[172,110,48,-12];for(let x=-80;x>e;x-=68)X.push(x);X.push(e);return X.slice(1).map((x,i)=>k(X[i],x))};
/* rysunek promienia nad planszą; old: ten sam przebieg co przed chwilą, więc świeci od razu */
const swi23=(R,old)=>{let m=$('#sw');if(!m){m=document.createElementNS('http://www.w3.org/2000/svg','svg');m.id='sw';m.setAttribute('viewBox','0 0 812 812');m.setAttribute('aria-hidden','true');board.insertBefore(m,ov)}m.style.mixBlendMode='normal';
 const D=jada().length?300:0,K=46;let t=D;const grp=(s,A)=>{const[x,y]=bp(s,0,0);return`<g transform="translate(${x},${y})">${A.map(h=>{const q=`<g class="pr23" style="animation-delay:${Math.round((old?D:t)/FAST)}ms">${h}</g>`;t+=K;return q}).join('')}</g>`};
 let h='';R.forEach((e,i)=>{if(!old&&i)kot22([4,5,7,8,9][i%5]+(e.k==='t'?2:0),t/1000/FAST,.08);h+=grp(e.s,kro23(e))});S.rt=old?0:t;
 const e=R.at(-1);if(e&&e.v==='m_g'&&e.i==='d'){t+=700;h+=grp(e.s,wzr23(e.s%2?(at(e.s-1)||{}).view??null:'x'))}S.rg=old?0:t;m.innerHTML=h};
/* mgła na stole i światło po znalezieniu słońca */
const MG23=['#e6e5f2','#cfcde4','#aeaad0','#918cbc','#8d88ba'],SL23=['#ffe6a8','#ffae9a','#a474f2','#c06ad0','#8a3ad8'];
/* Meduza w świetle: L skąd pada (1 z góry, 2 z lewej), T czy to tęcza */
const obu23=async(L,T)=>{const g=has('m_g'),f=S.f;if(!g||(f.gl||0)===L&&(f.gt||0)===T)return;const b=f.gl;f.gl=L;f.gt=T;if(L&&!b){noise(.5,700,2400,.07);note(deg(1,1),0,1.1,.08,'sawtooth',deg(0,1))}await kol21(g,L===2?0:200,L===2?200:0,800)};
const kto23=()=>{const f=S.f,q=S,P=new Set(),u=(k,v,w)=>{if((f[k]||0)!==v){f[k]=v;const t=has(w);if(t)P.add(t)}},n=has('m_n'),g=has('m_g');if(f.w===.5)delete f.w;if(f.k===.5)f.k=0;if(f.pl===1)f.pl=0;
 if(f.nz&&!(n&&g&&beside(n,g,'h')))u('nz',0,'m_n');
 const k=f.s?1:0;if(S.tk!==k){S.tk=k;tloS(k?CH[23]:{...CH[23],pb:MG23})}
 const R=pro23(),e=R.at(-1),L=e&&e.v==='m_g'?e.i==='d'?1:2:0,T=L===1&&e.k==='t'&&!f.w?1:0;if(!L){u('gl',0,'m_g');u('gt',0,'m_g')}P.forEach(paint);
 const sg=R.map(e=>[e.s,e.v,e.i,e.o,e.k,e.z]).join('|'),old=!!sg&&S.rs===sg;S.rs=sg;swi23(R,old);
 const tok=S.rk=(S.rk||0)+1;if(L&&((f.gl||0)!==L||(f.gt||0)!==T)){const go=()=>{if(S===q&&S.rk===tok&&$('#sw')?.firstChild)obu23(L,T)};old?go():sleep(S.rt).then(go)}};
/* kamień słoneczny przesuwany nad mgłą: widać przez niego dwa słońca, które schodzą się w jedno */
const kam23l=(dt,last)=>{if(!last||S.f.s)return;const n=has('m_n'),k=has('m_ss');let e=n&&n.el.querySelector('.s23');const R=n&&n.el.getBoundingClientRect(),r=k&&k.el.getBoundingClientRect(),x=k&&n?(r.left-R.left)/R.width*400:999,y=k&&n?(r.top-R.top)/R.height*400:999;
 if(Math.abs(x)>330||Math.abs(y)>330){if(e)e.remove();return}
 if(!e){e=document.createElementNS('http://www.w3.org/2000/svg','svg');e.setAttribute('class','art s23');e.setAttribute('viewBox','0 0 400 400');e.innerHTML=`<clipPath id="z23"><path d="${RB23} M84,168 L120,140 L268,78 L236,104Z M268,78 L350,196 L320,226 L236,104Z"/></clipPath><g clip-path="url(#z23)">${R23w}<g>${G('translate(-200,-200)',slo23(38))}</g><g>${G('translate(-200,-200)',slo23(38))}</g></g>`;n.el.querySelector('.win').append(e)}
 const d=Math.min(1,Math.hypot(x,y)/320),z=e.querySelector('clipPath path'),Z=e.lastChild.children,o=54*Math.min(1,d*1.15),q=f2(1-.36*d),p=f2(.34+.66*(1-d)**1.4);z.setAttribute('transform',`translate(${f2(x)},${f2(y)})`);[-1,1].forEach((s,i)=>{Z[1+i].setAttribute('transform',`translate(${f2(200+x*.94+s*o*.92)},${f2(200+y*.94-s*o*.4)}) scale(${q})`);Z[1+i].setAttribute('opacity',p)})};
const R23w='<rect width="400" height="400" fill="#fff6d8" opacity=".35"/>';
/* ---- ruchy ---- */
const nic23=q=>S!==q;
/* słońce znalezione: mgła rozstępuje się od środka */
const zna23=async(a,b)=>{const q=S,[x,y]=bp(b.slot,200,200);await sleep(260);if(nic23(q))return;const g=nsG();g.innerHTML=C(x,y,300,'url(#pol)');g.setAttribute('opacity',0);sfx('lit');swell(deg(0,1),6,.08);anim(g,[{opacity:0},{opacity:1},{opacity:0}],2200).then(()=>g.remove());anim(a.el,[{opacity:1},{opacity:0}],1100);await sleep(260);if(nic23(q))return;
 S.f.s=1;S.tk=1;tloS(CH[23]);await kol21(b,200,200,1700);if(nic23(q))return;kill(a);[4,6,8].forEach((i,j)=>kot22(i,j*.12,.1))};
/* ---- lód w słońcu daje tęczę tylko na chwilę ---- */
const top23=async t=>{const q=S,w=t.el.querySelector('.win'),[x,y]=bp(t.over??t.slot,0,0),g=nsG();g.setAttribute('transform',`translate(${x},${y})`);const D=[[120,300],[164,316],[206,308],[246,318],[284,300]];g.innerHTML=D.map(()=>P('M0,-15 C10,0 9,10 0,10 C-9,10 -10,0 0,-15Z',sz('#8ae8ff'),`stroke="${OL}" stroke-width="3" opacity="0"`)).join('');
 const e=[...g.children];[0,1,2,3,4,5,6].forEach(i=>note(1500-i*110+(i%2)*160,.1+i*.17,.16,.06,'sine',900-i*60));w.style.transformOrigin='50% 74%';anim(w,[{transform:'none',opacity:1},{transform:'scale(.96,.5)',opacity:1,offset:.6},{transform:'scale(.9,.06)',opacity:0}],1500,'ease-in');
 await tween(1500,u=>e.forEach((p,i)=>{const v=(u*2.2+i*.23)%1;p.setAttribute('transform',`translate(${D[i][0]},${f2(D[i][1]+v*v*74)}) scale(${f2(.7+v*.4)})`);p.setAttribute('opacity',u>.96?0:f2(Math.min(1,v*6)*(1-v*.7)))}));g.remove();if(nic23(q))return;delete S.f.i;kill(t);const n=has('m_n');if(n)paint(n)};
const lod3k=async a=>{const q=S;S.f.k=.5;swi23(pro23(),false);await sleep(S.rt+1000);if(nic23(q))return;S.f.k=0;$('#sw').replaceChildren();S.rs='';await top23(a)};
/* wzrok Meduzy: statek kamienieje razem ze słońcem, więc światło gaśnie, a ona zasypia */
const ska23=async()=>{const q=S,n=has('m_n'),g=has('m_g');await sleep(S.rt);if(nic23(q))return;obu23(2,0);await sleep(750);if(nic23(q))return;const m=$('#sw'),[x,y]=bp(g.slot,0,0);const w=document.createElementNS('http://www.w3.org/2000/svg','g');w.setAttribute('transform',`translate(${x},${y})`);w.innerHTML=wzr23(null).map((s,i)=>`<g class="pr23" style="animation-delay:${Math.round(i*46/FAST)}ms">${s}</g>`).join('');m.append(w);sfx('rumble');note(deg(1,.5),0,1.6,.12,'sawtooth',deg(0,.5));await sleep(420);if(nic23(q))return;
 S.f.nz=1;await kol21(n,400,190,1200);if(nic23(q))return;await sleep(350);if(nic23(q))return;await anim(m,[{opacity:1},{opacity:0}],450);m.replaceChildren();m.getAnimations().forEach(a=>a.cancel());S.rs='';if(nic23(q))return;S.f.gl=0;S.f.gt=0;noise(.7,900,200,.08);await kol21(g,0,200,700)};
/* lód pod jej wzrokiem: kryształ górski */
const krs23=async()=>{const q=S,i=has('m_i');await sleep(S.rg);if(nic23(q))return;obu23(1,0);sfx('rumble');S.f.c=1;i.view='m_k';await kol21(i,400,190,1300);if(nic23(q))return;[0,2,4,7,9].forEach((d,j)=>kot22(d,j*.09,.12));puls(i.el,[{scale:1},{scale:1.05},{scale:1}],420);await sleep(300)};
/* kryształ trafia na szczyt góry lodowej, dokładnie w bieg światła */
const kna23=async(a,b)=>{const q=S,w=a.el.querySelector('.win'),[x,y]=bp(b.slot,0,0),g=nsG();w.style.opacity=0;g.innerHTML=gork23();sfx('move');await tween(900,u=>{const e=e22(u),k=1-.64*e;g.setAttribute('transform',`translate(${f2(x+200+126*e)},${f2(y+200-4*e-60*Math.sin(u*Math.PI)*.5)}) scale(${f2(k)}) translate(-200,-200)`)});if(nic23(q))return;S.f.k=1;paint(b);g.remove();kill(a);kot22(4,0,.14);kot22(8,.07,.1);await sleep(200)};
/* gładka linia przez punkty, co s jednostek */
const gla23=(P0,s=6)=>{const o=[],n=P0.length;for(let i=0;i<n-1;i++){const a=P0[Math.max(0,i-1)],b=P0[i],c=P0[i+1],d=P0[Math.min(n-1,i+2)],m=Math.ceil(Math.hypot(c[0]-b[0],c[1]-b[1])/s);for(let j=0;j<m;j++){const t=j/m,t2=t*t,t3=t2*t;o.push([0,1].map(k=>.5*(2*b[k]+(c[k]-a[k])*t+(2*a[k]-5*b[k]+4*c[k]-d[k])*t2+(3*b[k]-a[k]-3*c[k]+d[k])*t3)))}}o.push(P0[n-1]);return o};
/* tęczowy wąż schodzi z głowy Meduzy, wypełza przed jej oczy i kamienieje */
const wez23=async()=>{const q=S,g=has('m_g'),s=g.slot-1;await sleep(S.rt+60);if(nic23(q))return;obu23(1,1);await sleep(1300);if(nic23(q))return;S.f.w=.5;paint(g);const[x,y]=bp(s,0,0),T=gla23([[584,182],[546,196],[508,168],[472,112],[424,92],[360,112],[290,84],[200,62],[112,96],[84,168],[118,232],[180,236],[262,214]],5),n=nsG();n.setAttribute('transform',`translate(${x},${y})`);
 n.innerHTML=`<path fill="none" stroke="${OL}" stroke-width="17" stroke-linecap="round" stroke-linejoin="round"/>`+rep7(i=>i<7?`<path fill="none" stroke="${tcz(i/6)}" stroke-width="10.500" stroke-linecap="round" stroke-linejoin="round"/>`:'').join('')+G('',L('M20,0 L30,0 L35,-4 M30,0 L35,4','#ff2a4a',2.600)+P('M-7,-8 C6,-13 20,-7 22,0 C20,7 6,13 -7,8Z',sz('#ff7a12'),`stroke="${OL}" stroke-width="3.600" stroke-linejoin="round"`)+[-1,1].map(d=>C(9,d*4.500,2.700,'#fff04a',`stroke="${OL}" stroke-width="1.400"`)).join(''));
 const e=[...n.children],h0=T.findIndex(p=>Math.hypot(p[0]-472,p[1]-112)<4),l=h0,Z=T.length-1;[0,1,2,3,4,5,6].forEach(i=>note(deg(i,2),i*.36,.7,.07,'sine'));noise(2.6,1400,700,.05);let c=0;const poz=u=>{const h=Math.round(h0+(Z-h0)*u),A=T.slice(Math.max(0,h-l),h+1).map((p,i)=>[p[0],p[1]+Math.sin(i*.42-u*30)*3.4*Math.min(1,(h-i)/12)]),d=B=>'M'+B.map(p=>f2(p[0])+','+f2(p[1])).join('L'),m=A.length-1;e[0].setAttribute('d',d(A));for(let i=0;i<7;i++)e[1+i].setAttribute('d',d(A.slice(Math.floor(i*m/7),Math.floor((i+1)*m/7)+1)));const a=A[m],b=A[Math.max(0,m-3)];e[8].setAttribute('transform',`translate(${f2(a[0])},${f2(a[1])}) rotate(${f2(Math.atan2(a[1]-b[1],a[0]-b[0])*57.296)})`)};
 await tween(3300,u=>{if(u===1||++c%2)poz(e22(u))});if(nic23(q))return;sfx('rumble');S.f.w=1;const t=mk('m_w',s),v=t.el.querySelector('.win');swi23(pro23(),true);anim(n,[{opacity:1},{opacity:1,offset:.35},{opacity:0}],1300);await anim(v,[{clipPath:'circle(0% at 66% 53%)'},{clipPath:'circle(110% at 66% 53%)'}],1500,'cubic-bezier(.45,0,.6,1)');v.getAnimations().forEach(a=>a.cancel());n.remove()};
/* siedem trójkątów światła i wąż, który schodzi z balustrady */
const zyj23=async()=>{const q=S,p=has('m_p'),e=pro23().at(-1);await sleep(S.rt);if(nic23(q))return;S.f.pl=1;sfx('in');await kol21(p,e.i==='d'?200:0,e.i==='d'?0:200,900);if(nic23(q))return;const g=nsG(),[x,y]=bp(p.slot,0,0);g.setAttribute('transform',`translate(${x},${y})`);g.innerHTML=tro23(7,i=>sz(ton(TE23(i),.06)));const T=[...g.children];T.forEach(t=>t.style.opacity=0);
 for(let i=0;i<7;i++){anim(T[i],[{opacity:0},{opacity:1}],320);kot22(i+1,0,.13);await sleep(250);if(nic23(q))return}await sleep(500);if(nic23(q))return;swit(1);noise(1.4,300,1600,.12);S.f.p=1;S.f.pl=0;anim(g,[{opacity:1},{opacity:0}],900);await kol21(p,290,330,1700);g.remove()};
/* tarcza wraca do Perseusza; dopóki jest potrzebna gdzie indziej, można ją wziąć znowu */
const zwr23=async(a,b)=>{const q=S;anim(a.el,[{opacity:1},{opacity:0}],700);if(S.f.w!==1){delete S.f.t;paint(b);kot22(2,0,.1);await sleep(420);if(!nic23(q))kill(a);return}await g2x23(b);if(!nic23(q))kill(a)};
const g2x23=async b=>{S.f.g2=1;b.view='m_g2';sfx('lit');[0,2,4].forEach((d,i)=>note(deg(d,1),i*.12,2,.1,'sine'));await kol21(b,200,200,1500)};
/* lustro obraca się na stojaku */
const obr23=async t=>{const q=S,z=S.f.jz?1:0,m=t.el.querySelector('.br23'),n=1-z;noise(.4,500,1200,.08);kot22(n?7:3,.12,.12);await tween(620,u=>{const w=Math.cos(u*Math.PI);m.innerHTML=brz23(w>0?z:n,Math.max(.06,Math.abs(w)))});if(nic23(q))return;S.f.jz=n;paint(t);if(n)kot22(9,0,.1)};

/* ---- koniec: barwy wracają do słońca i razem znów dają biel, a lustro z brązu rzuca ukryty w nim obraz ---- */
const fin23=async()=>{const q=S,R=pro23();await sleep(S.rt+350);if(nic23(q))return;const W=['#ffffff','#fff6d0','#ffffff','#fffbe8','#ffffff','#fff6d0','#ffffff'],g=nsG();let k=0;g.innerHTML=R.map(e=>{const[x,y]=bp(e.s,0,0);return`<g transform="translate(${x},${y})">${kro23({...e,C:W}).map(h=>`<g class="pr23" style="animation-delay:${Math.round(k++*40/FAST)}ms">${h}</g>`).join('')}</g>`}).join('');
 swell(deg(0,1),9,.09);for(let i=0;i<9;i++)kot22(i,i*k*.0045/FAST,.1);await sleep(k*40+260);if(nic23(q))return;const o=nsG(),[a,b]=bp(R[0].s,200,200),n=has('m_j'),[x,y]=bp(n.slot,200,200);sfx('lit');
 o.innerHTML=C(a,b,330,'url(#pol)')+`<g opacity="0">${P(`M${x-58},${y-58} L${x+58},${y+58} L406,580 L240,300Z`,'#fffbe0','opacity=".55"')}</g><g opacity="0">${C(406,406,186,'url(#pol)')}<g transform="translate(406,406) scale(.43)">${FULL[19](1)}</g></g>`;
 const[f,c,d]=o.children;anim(f,[{opacity:0},{opacity:1},{opacity:.55}],1500);await sleep(700);if(nic23(q))return;anim(c,[{opacity:0},{opacity:1}],700);await sleep(350);if(nic23(q))return;[0,2,4,6,8].forEach((i,j)=>kot22(i,j*.1,.11));await anim(d,[{opacity:0},{opacity:1}],1300);await sleep(900)};
/* ---- rozeta: w środku biel, od niej wszystkie barwy, a dookoła cztery lustra i cztery wcześniejsze okna ---- */
const roz23=()=>{const S0=(rs,n,cf,o)=>siatk(0,0,rs,n,cf,{b:[-420,-420,420,420],...o}),M=[
 [-45,'#5ac8ff',()=>G('scale(.62) translate(-200,-200)',slo23(44))],[45,'#ffb84a',()=>G('scale(.44) translate(-200,-200)',tar23({g:G('scale(1.1)',odb23())}))],[135,'#8af0c8',()=>G('scale(.56) translate(-200,-200)',zwi23())],[225,'#b89aff',()=>G('scale(.58) translate(-200,-200)',brz23(1))],
 [0,'#ff9ad0',()=>G('scale(.94) translate(-199,-254)',dzb19(1))],[90,'#9ae8ff',()=>G('translate(8,2) scale(.46) translate(-150,-330)',rog20())],[180,'#ffe07a',()=>G('translate(-4,66) scale(.64)',arl21(1))],[270,'#a8c8ff',()=>G('translate(-6,14) scale(.82)',zur22(0,0,1,-8))]];
 return`<g class="hal">${C(0,0,403,OL)}${S0([332,366,402],84,(i,j)=>sz(ton(kbr(j/84+i*.5),(j%2)*.05)),{w:4})}</g>`
 +`<g>${S0([272,332],56,(i,j)=>sz(mix('#ffffff',kbr(j/56+.25),.34+(j%2)*.2)),{w:4})}${rot(28,i=>P('M-9,-276 L0,-326 L9,-276Z',sz(kbr(i/28+.75)),`stroke="${OL}" stroke-width="3.400" stroke-linejoin="round"`))}</g>`
 +`<g class="hal">${C(0,0,273,OL)}${S0(rep7(i=>184+i*12.400),56,(i,j)=>sz(ton(tcz(1-i/6),.02+(j%2)*.05)),{w:2.8})}</g>`
 +`<g>${C(0,0,185,OL)}${S0([44,78,112,148,184],i=>[14,28,28,56][i],(i,j,k)=>sz(ton(mix('#ffffff',kbr((j+.5)/k),[.16,.4,.72,1][i]),(j%2)*.03)),{w:3.8})}${rot(14,i=>P(petal(50,178,i%2?5:8),'#ffffff',`stroke="${OL}" stroke-width="3" stroke-linejoin="round"`))}${tarcz('#fffbe8',46,{w:8})}</g>`
 +`<g>${M.map(([a,c,m])=>{const[x,y]=pm(228,a);return G(`translate(${f2(x)},${f2(y)})`,tarcz(c,62,{w:8})+m())}).join('')}</g>`};
FULL[19]=ln=>(ln?'':tloR('#7a4af8','#2a1a9a','#0c0440'))+roz23();
/* ---- widoki ---- */
const F23=()=>({...S.f,nz:0}),kon23=(A,f)=>pro23(A,f).at(-1);
V.m_n={name:'morze na Północy',draw:f=>nor23(f.nz?2:f.s?1:0,f)+(f.s?'':mgl23()),hs:f=>f.s?f.nz||f.c?[]:[{r:[274,218,114,114],to:'m_ng',n:'góra lodowa'}]:[{r:[90,212,86,86],to:'m_nz',n:'sternik na dziobie'}]};
V.m_nz={name:'sternik z bliska',out:'m_n',peel:{top:'m_ss',under:'m_nz',set:'ks',if:f=>!f.ks},draw:f=>stz23(f)};
V.m_ss={cut:1,name:'kamień słoneczny',draw:()=>kam23()};
V.m_ng={name:'góra lodowa z bliska',out:'m_n',peel:{top:'m_i',under:'m_ng',set:'i',if:f=>!f.i},draw:f=>goz23(f)};
V.m_i={cut:1,name:'bryła lodu',draw:()=>lodk23()};
V.m_k={cut:1,name:'kryształ górski',draw:()=>gork23()};
V.m_g={name:'jaskinia Meduzy',draw:f=>med3(f),hs:[{r:[272,226,120,164],to:'m_gp',n:'Perseusz ukryty za nią',sq:1}]};
V.m_gp={name:'Perseusz z bliska',out:'m_g',peel:{top:'m_t',under:'m_gp',set:'t',if:f=>!f.t,joined:async o=>{if(S.f.w===1)await g2x23(o)}},draw:f=>pgp23(f)};
V.m_t={cut:1,name:'wypolerowana tarcza',draw:()=>tar23()};
V.m_g2={name:'Perseusz z podniesioną tarczą',draw:f=>g223(f)};
V.m_w={name:'kamienna głowa węża',out:'m_p',draw:()=>glk23()};
V.m_p={name:'piramida w Chichén Itzá',draw:f=>pi23(f.p===1?2:f.pl?1:0,f.pl===2?1:0),hs:f=>f.p===1?[{r:[126,126,148,148],to:'m_o',n:'czarne lustro w pysku węża'}]:[{r:[238,276,114,114],to:'m_w',n:'głowa węża'}]};
V.m_o={name:'obsydianowe lustro z bliska',out:'m_p',peel:{top:'m_j',under:'m_o',set:'jb',if:f=>!f.jb},draw:f=>obs23()+czr23()+olk(200,200,150,10)+(f.jb?'':jok23(f.jz?1:0))+szkl(200,200,430)+rama()};
V.m_j={cut:1,name:'lustro z brązu w okrągłym oknie',draw:f=>jok23(f.jz?1:0),hs:[{r:[116,116,168,168],act:obr23,n:'lustro na stojaku'}]};
/* ---- podpowiedzi: najkrótsza droga przestawiania kafli do układu, w którym warunek się zgadza, z pominięciem ruchów, które coś zepsują ---- */
const reg23=(a,b)=>lv().rules.some(r=>r.stack&&r.a===a.view&&r.b===b.view&&(!r.if||r.if(S.f,a,b)))||!!joinOf(a,b);
const zle23=A=>pro23(A,F23()).some(e=>e.v==='m_i'||e.v==='m_g'&&e.i==='r');
const ukl23=(wid,cel)=>{const T=S.t.filter(t=>t.slot!=null),vr=T.map(t=>t.view);let nv=null,ok=cel;for(const v of wid){const t=pick(v)[0];if(!t)return null;vr[T.indexOf(t)]=v;nv=nv||nav(t,v)}
 const st=[0,1,2,3].map(s=>T.findIndex(t=>t.slot===s)),W=A=>A.map(i=>i<0?null:vr[i]);if(nv){if(!zle23(W(st)))return nv;ok=A=>!zle23(A)}if(ok(W(st)))return null;
 for(const ost of[1,0]){const q=[[st,null]],seen=new Set([st.join()]);while(q.length){const[A,m]=q.shift();for(let i=0;i<4;i++){if(A[i]<0||peelOf(T[A[i]].view))continue;for(let j=0;j<4;j++){if(i===j||A[j]>=0&&reg23(T[A[i]],T[A[j]]))continue;const B=[...A];B[j]=A[i];B[i]=A[j];const k=B.join();if(seen.has(k))continue;const w=W(B),z=ok(w);if(ost&&!z&&zle23(w))continue;seen.add(k);const n=m||{t:T[A[i]],slot:j};if(z)return n;q.push([B,n])}}}}
 return null};
const odk23=s=>({...s,plan:()=>S.f.nz?ukl23([],A=>{const n=A.indexOf('m_n');return n%2===1||A[n+1]!=='m_g'}):s.plan(),h:f=>f.nz?'Statek skamieniał pod wzrokiem Meduzy, a z nim słońce. Odsuń go od niej, a ożyje.':s.h});
CH[23]={n:'Biały promień',w:1,e:'n',bg:'#cc3d14',pb:SL23,lk:['#ffd01c','#f0245a','#5a2af0'],sc:[0,2,4,7,11],base:196,t:[['m_n',0],['m_g',3]],f:{},card:()=>mandCard(23),settled:kto23,live:kam23l,
 rules:[
 {stack:1,mute:1,a:'m_ss',b:'m_n',if:f=>!f.s,run:zna23},
 {stack:1,mute:1,a:'m_i',b:'m_n',if:f=>!!f.s&&!f.nz,run:lod3k},
 {stack:1,mute:1,a:'m_k',b:'m_n',if:f=>!f.nz,run:kna23},
 {stack:1,mute:1,a:'m_t',b:'m_g',run:zwr23},
 {mute:1,check:()=>!!kon23()?.z&&!S.f.fin,run:async()=>{const q=S;await fin23();if(S===q)await finishM(null)}},
 {mute:1,check:()=>{const e=kon23();return!!e&&e.v==='m_g'&&e.i==='r'},run:ska23},
 {mute:1,check:()=>{const e=kon23();return!!e&&e.v==='m_g'&&e.i==='d'&&e.k==='b'&&e.s%2===1&&at(e.s-1)?.view==='m_i'},run:krs23},
 {mute:1,check:()=>{const e=kon23();return!!e&&e.v==='m_g'&&e.i==='d'&&e.k==='t'&&e.s%2===1&&!S.f.w&&!at(e.s-1)},run:wez23},
 {mute:1,check:()=>{const e=kon23();return!!e&&e.v==='m_p'&&e.k==='t'&&!S.f.p},run:zyj23},
 {mute:1,check:()=>pro23().some(e=>e.v==='m_i'),run:async()=>{const q=S;await sleep(S.rt+1100);if(S===q)await top23(has('m_i'))}}],
 steps:[
 {done:f=>f.ks||f.s,plan:()=>toPeel('m_nz'),h:'Mgła zakryła słońce, ale sternik na dziobie trzyma coś w górze. Przybliż go i zabierz mu to.'},
 {done:f=>f.s,plan:()=>toPair('m_ss','m_n'),h:'Przez ten kamień widać dwa słońca naraz. Przesuwaj go nad mgłą, aż oba zejdą się w jedno.'},
 {done:f=>f.t||f.g2,plan:()=>toPeel('m_gp'),h:'Słońce świeci tylko w prawo. Żeby poprowadzić promień dalej, potrzebne jest lustro. Ktoś w jaskini trzyma wypolerowaną tarczę.'},
 {done:f=>f.i||f.c,plan:()=>toPeel('m_ng'),h:'W górze lodowej tkwi trójkątna bryła lodu. Przybliż ją i wyjmij.'},
 {done:f=>f.c,plan:()=>ukl23(['m_n','m_t','m_g','m_i'],A=>{const e=kon23(A,F23());return!!e&&e.v==='m_g'&&e.i==='d'&&A[e.s-1]==='m_i'}),h:'Lód rozszczepia światło, ale w słońcu od razu się topi. Trzeba go utrwalić. Meduza, gdy obudzi ją światło, patrzy w lewo, a jej wzrok zamienia wszystko w kamień. Oświetl ją z góry, żeby nie patrzyła na statek.'},
 {done:f=>f.k===1,plan:()=>toPair('m_k','m_n'),h:'Kryształ górski już się nie roztopi. Postaw go na drodze światła, od razu przy samym słońcu.'},
 {done:f=>f.w===1,plan:()=>ukl23(['m_n','m_t','m_g'],A=>{const e=kon23(A,F23());return!!e&&e.v==='m_g'&&e.i==='d'&&A[e.s-1]===null}),h:'Teraz ze słońca wychodzi siedem barw. Skieruj je tarczą na głowę Meduzy, a pole po jej lewej stronie zostaw puste.'},
 {done:f=>f.p===1,plan:()=>ukl23(['m_n','m_p'],A=>{const e=kon23(A,F23());return!!e&&e.v==='m_p'}),h:'Wąż skamieniał u stóp schodów. Oddal ten obraz, a potem oświetl całą budowlę tęczą.'},
 {done:f=>f.g2,plan:()=>toPair('m_t','m_g'),h:'Wąż trzyma w pysku drugie lustro, ale na planszy zrobiło się ciasno. Oddaj Perseuszowi jego tarczę: będzie wiedział, co z nią zrobić.'},
 {done:f=>f.jb,plan:()=>toPeel('m_o'),h:'W czarnym lustrze odbija się coś, czego nie ma nigdzie obok. Przybliż je i zabierz odbicie.'},
 {done:f=>f.jz,plan:()=>tapAt('m_j',0),h:'Lustro z brązu stoi do światła tyłem, widać na nim ozdoby. Stuknij, żeby je obrócić.'},
 {done:f=>f.fin,plan:()=>ukl23(['m_n','m_g2','m_p','m_j'],A=>!!kon23(A,F23())?.z),h:'Masz trzy lustra: tarczę, obsydian i brąz. Każde odbija światło w inną stronę. Ustaw je tak, żeby tęcza obiegła całą planszę i wróciła do słońca.'}].map((s,i)=>i>1?odk23(s):s)};

/* ---- obrazki tylko do kodeksu: obieg światła w miniaturze i puchar Likurga ---- */
const pet23=()=>{const A=['m_n','m_g2','m_j','m_p'],f={ks:1,s:1,t:1,i:1,c:1,k:1,w:1,p:1,g2:1,jb:1,jz:1},X=(v,s)=>`x="${s%2*203}" y="${(s>>1)*203}" width="197" height="197" viewBox="0 0 400 400"`;return R(0,0,400,400,gu(300,'#fff0c0','#ffae9a','#a474f2'))+A.map((v,s)=>`<svg ${X(v,s)}>${V[v].draw(f)}</svg>`).join('')+pro23(A,f).map(e=>`<svg ${X(0,e.s)} style="overflow:visible">${kro23(e,f).join('')}</svg>`).join('')};
const puc23=()=>{const CU='M104,62 Q200,86 296,62 C300,150 276,226 226,262 L222,292 L268,322 V340 H132 V322 L178,292 L174,262 C124,226 100,150 104,62Z',M='M124,214 C150,190 170,206 176,182 S216,170 226,186 S262,206 276,176 M112,120 C130,140 134,160 158,164 M288,120 C270,140 266,160 242,164',W=(a,b,c,k,l)=>P(CU,a)
  +`<g clip-path="url(#k23c)">${G('translate(200,160)',rot(16,i=>i%2?'':P('M0,0 L-38,-230 L38,-230Z',b,'opacity=".6"')))}</g>`
  +szyb([['M178,152 L138,120 L126,86 L142,82 L152,110 L186,142Z',k],['M222,152 L262,120 L274,86 L258,82 L248,110 L214,142Z',k],['M170,214 L160,250 H184 L198,222Z',k],['M230,214 L240,250 H216 L202,222Z',k],['M176,150 C178,138 222,138 224,150 L232,214 C222,226 178,226 168,214Z',k]],4)
  +P('M182,112 Q200,82 218,112 Q220,144 200,156 Q180,144 182,112Z',sz(l),`stroke="${OL}" stroke-width="4"`)+P('M184,126 Q200,136 216,126 Q218,150 200,160 Q182,150 184,126Z',sz(k),`stroke="${OL}" stroke-width="3"`)+L('M191,115 H196 M204,115 H209',OL,2.800)
  +ol(M,7)+L(M,c,3)
  +[[126,206,-30],[152,190,20],[252,200,-10],[272,172,30],[128,146,10],[272,146,-10],[200,176,0]].map(([x,y,r])=>G(`translate(${x},${y}) rotate(${r})`,P('M0,14 C-16,5 -16,-9 -7,-11 C-3,-11 0,-8 0,-5 C0,-8 3,-11 7,-11 C16,-9 16,5 0,14Z',sz(c),`stroke="${OL}" stroke-width="3" stroke-linejoin="round"`))).join('')+[[148,222],[250,226]].map(([x,y])=>[[-8,0],[0,0],[8,0],[-4,8],[4,8],[0,16]].map(([a,b])=>C(x+a,y+b,5,sz(k),`stroke="${OL}" stroke-width="2"`)).join('')).join('')
  +P('M104,62 Q200,86 296,62 Q200,38 104,62Z',sz(l),`stroke="${OL}" stroke-width="7" stroke-linejoin="round"`)+ol('M174,262 H226 M178,292 H222 M132,322 H268',5)+ol(CU,8);
 return siatk(200,150,[26,76,130,190,258,340],i=>[8,16,24,32,40][i],(i,j,k)=>{const a=(j+.5)/k;return sz(a>.5?mix(['#fff0a0','#ffc83a','#ff9a2a','#ff6a3a','#e03a6a'][i],'#fff6d0',(j%2)*.2):mix(['#3a2a8a','#2a1c78','#201468','#180e58','#120a48'][i],'#5a3ab8',(j%2)*.22))})
  +`<g clip-path="url(#k23a)">${W('#087a3a','#5ae84a','#d8ff5a','#12a84a','#b8f89a')}</g><g clip-path="url(#k23b)">${W('#a80a2a','#ff6a2a','#ffd23a','#e0203a','#ffc09a')}</g>`+ol('M200,0 V54 M200,340 V400',5)+szkl(200,150,380)+rama()};
