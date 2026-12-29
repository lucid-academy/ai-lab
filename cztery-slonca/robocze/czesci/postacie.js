/* ================= POSTACIE =================
   Nikt się tu nie uśmiecha bez powodu: twarze są spuszczone, w cieniu albo odwrócone, a nastrój niosą sylwetki i światło.
   Miejsca dłoni, nici, oczodołu i wachlarza są częścią zagadek, więc przy zmianie rysunku muszą zostać tam, gdzie są. */

/* ---- wędrowiec: umarł dawno temu, ale świeca, która odmierzała mu życie, jest prawie cała, więc nie może odejść. Zostały z niego welon na wietrze i czerwony szal.
   Twarzy nie ma i nigdzie jej nie widać: pod kapturem jest niebo. k od 0 do 4 mówi, ile razy zapalił już świecę: za każdym razem robi się w tym niebie jaśniej,
   a jego samego widać trochę lepiej i ma cieplejszą barwę. Dłoni też nie widać, trzyma świecę przez materiał ---- */
const zjB=['#f6f9ff','#f8f9ff','#fcf9f5','#fdf6e8','#fff3da'],zjC=['#a6b6f8','#aeb6f4','#c4bce8','#dcc6c4','#e6c79c'],zjL=['#343a92','#343286','#40306c','#4a2c50','#3a2430'],
 /* niebo pod kapturem, od nocy do pełnego dnia: barwa i miejsce */
 zjN=[[['#050720',0],['#111750',.5],['#2c358c',1]],[['#070a2c',0],['#262270',.42],['#75409a',.74],['#e58392',1]],[['#151858',0],['#54308e',.34],['#cc5e88',.68],['#ffb06a',1]],[['#452c88',0],['#b04a8a',.28],['#ff9458',.62],['#ffdb80',1]],[['#ff9f4c',0],['#ffcf6a',.36],['#fff0b4',.72],['#fffdf0',1]]];
const ZJGR=[0,1,2,3,4].map(k=>{const B=zjB[k],K=zjC[k],O=zjL[k],e=k*.05,pion='x1="0" y1="0" x2="0" y2="1"',poz='gradientUnits="userSpaceOnUse" x1="-78" y1="16" x2="32" y2="42"',v=(id,a,x=pion)=>`<linearGradient id="${id}${k}" ${x}>${a.map(([o,c,q=1])=>`<stop offset="${o.toFixed(2)}" stop-color="${c}" stop-opacity="${q}"/>`).join('')}</linearGradient>`;
 return v('zjn',zjN[k].map(([c,o])=>[o,c]),'x1=".7" y1="0" x2=".3" y2="1"')
 /* tułów, kaptur z rozwianym końcem i materiał na rękach: przy brzegach rozpływają się razem z konturem */
 +v('zja',[[0,mix(B,K,.2),.95],[.3,mix(B,K,.45),.86],[.66,K,.5+e],[1,K,.03+e]])+v('zjo',[[0,O,.95],[.4,O,.7+e],[.78,O,.2+e],[1,O,e]])
 +v('zjh',[[0,B,0],[.55,B,.6],[1,B,.98]],poz)+v('zji',[[0,O,0],[.5,O,.35],[1,O,.95]],poz)
 +v('zjs',[[0,B,.98],[.5,mix(B,K,.4),.92],[1,K,.25+e]])+v('zjr',[[0,O,.95],[.45,O,.85],[1,O,.12+e]])
 +v('zjp',[[0,B,.97],[.5,mix(B,K,.5),.86+e/3],[1,K,.24+e*2]])}).join('')
 +[['zjg','#fff2b8',.95,'#ffdc7c',.6,'#ffc04a',.24,'#ffb030',.06],['zjm','#cfd8ff',.55,'#cfd8ff',.38,'#cfd8ff',.2,'#cfd8ff',.06]].map(([id,...a])=>`<radialGradient id="${id}">${[0,.22,.5,.78].map((o,i)=>`<stop offset="${o}" stop-color="${a[2*i]}" stop-opacity="${a[2*i+1]}"/>`).join('')}<stop offset="1" stop-color="${a[6]}" stop-opacity="0"/></radialGradient>`).join('')
 +'<linearGradient id="zjw" x1="0" y1="0" x2="0" y2="1"><stop offset=".45" stop-color="#6af6e4" stop-opacity="0"/><stop offset="1" stop-color="#6af6e4" stop-opacity=".5"/></linearGradient>';
/* rysunek ma 300 jednostek wysokości, dół nad y=300; patrzy w prawo. Kaptur, tułów i otwór kaptura (cały i samo niebo, bez podszewki) */
const ZJH='M142,60C136,46 126,30 112,19C98,9 82,4 67,6C50,8 42,20 28,25C10,32 -12,14 -36,17C-52,19 -62,27 -80,21C-62,34 -46,32 -32,35C-14,39 -4,50 8,57C22,65 31,70 35,84C38,95 34,105 28,116L112,118C126,108 137,93 140,78C141,71 142,66 142,60Z',
 ZJB='M34,98C24,108 14,124 9,146C1,180 4,218 -10,246C-24,268 -54,281 -96,280C-70,290 -44,290 -22,280C-32,294 -52,304 -76,308C-40,314 -10,304 10,287C9,300 2,312 -12,321C18,318 36,302 44,279C50,292 50,306 44,319C64,306 77,286 79,262C86,273 89,284 87,297C101,278 106,250 109,222C112,190 114,144 110,104Z',
 ZJO='M142,60C126,55 112,58 103,68C92,81 92,98 104,116L112,118C126,108 137,93 140,78C141,71 142,66 142,60Z',ZJOi='M142,60C130,59 119,63 112,72C103,83 103,100 112,117C126,108 137,93 140,78C141,71 142,66 142,60Z',ZJOr='M142,60C126,55 112,58 103,68C92,81 92,98 104,116',ZJOf='M142,61C142,66 141,71 140,78C137,93 126,108 112,118',
 /* materiał, przez który trzyma świecę */
 ZJR='M52,126C74,134 94,157 128,164C144,166 158,164 167,170C172,177 167,185 157,188C156,213 146,237 128,259C129,243 124,231 115,221C112,241 100,258 83,272C87,250 80,228 66,208C48,184 38,150 52,126Z',
 ZJD=ZJH+ZJB+ZJR;
const zjZ=(p,t)=>{const u=1-t;return[0,1].map(i=>u*u*u*p[0][i]+3*u*u*t*p[1][i]+3*u*t*t*p[2][i]+t*t*t*p[3][i])};
/* dzianinowy pas między krzywymi A i B; d: widać oczka ściegu, b: barwy pasa, konturu i ściegu */
const zjS=(A,B,q=1,d=0,n=9,rz=2,b=['#d93527','#6e1616','#ff7a5e'])=>{const f=p=>p.map(v=>v.toFixed(1)).join(','),c=p=>`C${f(p[1])} ${f(p[2])} ${f(p[3])}`,at=(t,v)=>{const a=zjZ(A,t),b=zjZ(B,t);return[a[0]+(b[0]-a[0])*v,a[1]+(b[1]-a[1])*v]};
 return P(`M${f(A[0])}${c(A)}L${f(B[3])}${c([...B].reverse())}Z`,b[0],`stroke="${b[1]}" stroke-width="${6*q}" stroke-linejoin="round"`)+(d?L(Array.from({length:n},(_,i)=>Array.from({length:rz},(_,j)=>{const h=1/n,t=(i+.5)*h,v=(j+.5)/rz,g=.36/rz;return`M${f(at(t-h*.42,v-g))}L${f(at(t+h*.18,v))}L${f(at(t-h*.42,v+g))}`}).join('')).join(''),'#ff8468',2.6*q):L(`M${f(at(.06,.5))}C${f([(A[1][0]+B[1][0])/2,(A[1][1]+B[1][1])/2])} ${f([(A[2][0]+B[2][0])/2,(A[2][1]+B[2][1])/2])} ${f(at(.94,.5))}`,b[2],4*q,'stroke-dasharray="1 9"'))};
/* koniec szala na wietrze: wstęga dwa razy się skręca, więc widać też jej lewą stronę. K: oś z dwóch krzywych, w: połowa szerokości, n: trzy nitki, które się z niego prują */
const ZJK=[[[34,104],[6,116],[-14,76],[-52,86]],[[-52,86],[-92,97],[-112,128],[-156,102]]],
 zjW=(q=1,K=ZJK,w=10,n='M-154,97C-168,90 -178,103 -196,94M-153,102C-168,105 -172,116 -190,113M-150,107C-160,113 -162,124 -178,126',b=['#d93527','#9c211d','#6e1616','#ee4634'])=>{const N=30,p=Array.from({length:N+1},(_,i)=>{const t=i/N,u=t*2,j=Math.min(u|0,1),[x,y]=zjZ(K[j],u-j),z=[-.02,.02].map(h=>zjZ(K[j],Math.min(Math.max(u-j+h,0),1))),a=Math.atan2(z[1][1]-z[0][1],z[1][0]-z[0][0]),e=(t-.44)*(t-.74),s=w*(e>0?Math.sqrt(e)*(1.7-.3*t):-Math.sqrt(-e)*4.6);return[x,y,-Math.sin(a)*s,Math.cos(a)*s,e>0]});
  let o='',s=0;for(let i=1;i<=N;i++)if(i===N||p[i][4]!==p[s][4]){const c=p.slice(s?s-1:0,i+1),F=m=>c.map(z=>`${(z[0]+m*z[2]).toFixed(1)},${(z[1]+m*z[3]).toFixed(1)}`);o=P('M'+F(1).join('L')+'L'+F(-1).reverse().join('L')+'Z',b[p[s][4]?0:1],`stroke="${b[2]}" stroke-width="${4.4*q}" stroke-linejoin="round"`)+o;s=i}
  return o+L(n,b[3],3*q)};
/* świeca na spodku, na małych rysunkach. l: pali się, h: wysokość, q: grubość kresek, an: płomień migocze */
const zjOg=(l,h,q=1,an)=>(l?C(0,-h-26,104,'url(#zjg)'):'')+EL(0,1,27,7.6,'#d8a03a',`stroke="${INK}" stroke-width="${4.6*q}"`)+EL(0,-1,17,4,'#f3c65a')
 +P(`M-13,0V${-h+3}C-13,${-h-3} -8,${-h-1} -5,${-h-3}C-2,${-h-6} 5,${-h-5} 8,${-h-2}C11,${-h-1} 13,${-h+1} 13,${-h+5}V0Q0,6 -13,0Z`,l?'#fff0c4':'#efe6d2',`stroke="${INK}" stroke-width="${4.6*q}" stroke-linejoin="round"`)+(h>12?L(`M-7,${-h+5}V${-h*.36}M7,${-h+7}V${-h*.55}`,'#d2bb8a',3.4*q):'')+L(`M0,${-h-5}V${-h-13}`,INK,4*q)
 +(l?(t=>G(`translate(0,${-h-8})`,an?K('flick',t):t))(P('M0,1C-18,-5 -13,-25 0,-52C13,-25 18,-5 0,1Z','#f79a2a')+P('M0,0C-9,-5 -7,-17 0,-31C7,-17 9,-5 0,0Z','#fff4c2')):'');
/* głowa: kaptur, a w nim niebo; brzeg od strony świecy łapie jej światło. Gwiazdy tylko na dużych rysunkach, bo na małych wyglądałyby jak oczy */
const zjGl=(l,k,q,d)=>P(ZJH,`url(#zjh${k})`,`stroke="url(#zji${k})" stroke-width="${5.6*q}" stroke-linejoin="round"`)+P(ZJO,mix(zjC[k],zjL[k],.5))+P(ZJOi,`url(#zjn${k})`)
 +(k<4?[[121,73,1.8],[131,68,1],[131,83,2.1],[114,86,1],[122,95,1.5],[114,103,1.1],[126,78,.8]].slice(0,d?[7,6,4,1][k]:0).map(([x,y,r])=>C(x,y,r,'#fff',`opacity="${(.7+r/8).toFixed(2)}"`)).join(''):'')
 +L('M91,71C78,58 62,54 48,59M86,94C74,86 60,88 48,97M117,45C105,31 88,22 70,23C52,24 44,34 28,39',zjC[k],3.8*q)
 +L(ZJOr,l?'#ffe6b0':zjB[k],4.2*q)+L(ZJOf,l?'#ffe0a0':zjL[k],3.4*q,l?'':'opacity=".8"');
/* cała postać. l: świeca się pali, h: wysokość świecy (0: bez świecy), sz: z szalem, q: grubość kresek, d: drobne szczegóły do dużych obrazków, an: płomień migocze */
const zjF=(l,k=0,q=1,d=0,an,h=[32,26,20,14,9][k],sz=1)=>(d?C(50,150,210,'url(#zjm)','opacity=".42"'):'')
 +P('M30,112C6,156 0,204 -36,234C-62,256 -98,258 -134,246C-106,268 -70,274 -40,264C-60,284 -92,294 -124,290C-72,310 -14,298 18,270L70,130Z',zjC[k],'opacity=".3"')
 +P(ZJB,`url(#zja${k})`,`stroke="url(#zjo${k})" stroke-width="${5.6*q}" stroke-linejoin="round"`)+L('M30,130C15,164 19,204 3,242M52,152C46,192 46,234 32,268M94,208C94,230 88,248 78,260',zjC[k],4.4*q,'opacity=".7"')
 /* dół rozsypuje się w drobinki światła */
 +(d?[[-112,262,3],[-134,272,2],[-98,296,2.4],[-128,300,1.6],[-60,320,2.2],[-150,256,1.4],[-28,332,1.8],[24,330,1.5],[-88,318,1.3]].map(([x,y,r])=>C(x,y,r,zjB[k],`opacity="${(.25+r*.16).toFixed(2)}"`)).join(''):'')
 +(sz?zjW(q):'')+zjGl(l,k,q,d)+(sz?zjS([[34,94],[52,114],[90,117],[115,103]],[[28,111],[50,135],[92,138],[118,119]],q*.9,d,8,2)/* bez szala: miękki golf z tego samego materiału, żeby kaptur nie wyglądał na oderwany */:P('M33,88C50,110 92,113 113,96C122,103 127,113 126,122C100,147 46,145 16,121C17,107 23,96 33,88Z',`url(#zjh${k})`,`stroke="${zjL[k]}" stroke-opacity=".85" stroke-width="${5.2*q}" stroke-linejoin="round"`)+L('M30,103C52,124 94,127 118,109M25,117C52,137 92,138 116,126',zjC[k],4*q))
 +P(ZJR,`url(#zjs${k})`,`stroke="url(#zjr${k})" stroke-width="${5.2*q}" stroke-linejoin="round"`)+L('M64,146C76,169 98,184 130,187M70,174C80,194 94,208 110,217M139,190C139,210 136,228 131,246',zjC[k],4*q)+(l?L('M96,156C112,164 132,167 162,170','#ffe0a0',3.2*q):'')
 +(h?G('translate(140,167)',zjOg(l,h,q,an)+(l?'':L(`M1,${-h-20}q16,-12 9,-28t9,-32`,'#dfe6ff',4.4*q,'opacity=".6"'))):'');
/* siedzi skulony z podciągniętymi kolanami, a welon rozlewa się po ziemi: ziemia na y=300, świeczka na (180,190). Głowa w grupie gl, żeby mogła się pochylić; kat to jej pochylenie */
const zjU=(l,k=0,h=[32,26,20,14,9][k],kat=0)=>C(70,210,190,'url(#zjm)','opacity=".34"')
 +P('M10,216C-14,250 -34,276 -72,286C-104,294 -134,290 -164,278C-136,304 -100,312 -66,307C-84,320 -110,326 -138,322C-92,340 -36,330 0,312L60,230Z',zjC[k],'opacity=".32"')
 +P('M34,184C10,196 -10,218 -20,246C-28,270 -44,288 -72,297C-92,303 -112,303 -130,299C-102,315 -68,318 -40,309C-50,318 -64,325 -80,328C-48,333 -18,327 6,313C16,312 24,310 28,306C32,272 68,234 116,210L112,188Z',`url(#zja${k})`,`stroke="url(#zjo${k})" stroke-width="6" stroke-linejoin="round"`)
 +L('M26,214C6,238 -4,264 -22,288M50,232C36,258 28,284 14,306',zjC[k],4.6,'opacity=".75"')
 +G('translate(-2,84)',zjW(1,[[[34,104],[8,114],[-8,96],[-40,108]],[[-40,108],[-72,120],[-82,152],[-118,146]]],10,'M-116,141C-130,137 -138,151 -154,146M-115,146C-128,151 -132,161 -148,162M-112,151C-122,158 -126,167 -140,172'))
 /* kolana i golenie */
 +P('M26,306C30,272 66,232 116,208C146,194 184,190 200,206C214,222 206,246 192,268C184,282 186,296 204,306C222,312 236,310 250,303C238,318 218,324 200,320C190,328 172,332 156,328C164,322 166,316 162,311C122,317 70,316 26,306Z',`url(#zjs${k})`,`stroke="url(#zjr${k})" stroke-width="6" stroke-linejoin="round"`)
 +L('M52,298C70,262 104,234 142,220M86,306C102,272 126,248 160,230M190,224C190,244 180,262 168,280C162,290 160,298 162,306M150,256C142,272 128,290 122,306',zjC[k],4.4,'opacity=".85"')
 +`<g class="gl">${G(`rotate(${kat} 80 196) translate(-2,84)`,zjGl(l,k,1,1))}</g>`+G('translate(-2,84)',zjS([[34,94],[52,114],[90,117],[115,103]],[[28,111],[50,135],[92,138],[118,119]],.95,1,8,2))
 /* ręce pod materiałem obejmują kolana i trzymają na nich świecę */
 +P('M40,212C54,230 88,234 114,222C138,211 152,200 172,195C190,190 210,192 213,201C215,209 208,214 198,216C194,226 186,234 174,239C172,231 166,226 158,224C146,236 130,244 112,247C115,239 110,233 101,231C76,240 48,236 40,212Z',`url(#zjs${k})`,`stroke="${zjL[k]}" stroke-opacity=".75" stroke-width="5.4" stroke-linejoin="round"`)+L('M58,224C82,236 108,230 130,218C150,208 166,204 188,204',zjC[k],4)
 +G('translate(182,192)',zjOg(l,h));
/* świeca z bliska: h to jej wysokość, dół w punkcie (0,0) */
const zjSw=(l,h,an)=>P(`M-27,0V${-h+5}C-27,${-h-5} -17,${-h-1} -11,${-h-5}C-4,${-h-10} 10,${-h-8} 16,${-h-3}C23,${-h-2} 27,${-h+2} 27,${-h+9}V0Q0,12 -27,0Z`,l?'#fff0c4':'#ece2cc',`stroke="${INK}" stroke-width="4.5" stroke-linejoin="round"`)+L(`M-16,${-h+9}V${-h*.4}M15,${-h+12}V${-h*.6}M-6,${-h+4}V${-h*.72}`,'#d2bb8a',5)+L(`M0,${-h-7}q1,-8 -1,-14`,INK,4)
  +(l?(t=>an?G(`translate(0,${-h-11})`,K('flick',t)):G(`translate(0,${-h-11})`,t))(P('M0,0C-26,-9 -19,-39 0,-81C19,-39 26,-9 0,0Z','#f79a2a')+P('M0,-1C-13,-9 -10,-27 0,-49C10,-27 13,-9 0,-1Z','#fff4c2')):L(`M-1,${-h-28}c-18,-22 8,-34 -2,-58s14,-32 4,-56`,'#e6ecff',4.4,'opacity=".6"'));
/* z bliska pod kapturem też nie ma nic oprócz nieba: najpierw noc z Drogą Mleczną, potem gwiazd ubywa, a od dołu wstaje dzień.
   Para na n_bre wychodzi z punktu (222,186). sw: ze świecą */
const ZJPo='M270,64C226,46 172,52 141,92C110,133 112,200 152,256L206,264C240,232 264,196 274,156C281,126 282,92 270,64Z',ZJPi='M270,64C236,54 190,62 162,98C136,133 136,202 168,258L206,264C240,232 264,196 274,156C281,126 282,92 270,64Z',
 zjNie=k=>{const r=rng(29),g=()=>(r()+r()+r())/1.5-1;r();
  return(k<3?G('translate(208,150) rotate(-54)',[[0,0,150,30,.75],[-34,3,74,17,.9],[40,-3,60,13,.8]].map(([x,y,a,b,o])=>EL(x,y,a,b,frb('zjd',id=>`<radialGradient id="${id}"><stop offset="0" stop-color="#e6e8ff" stop-opacity=".62"/><stop offset=".45" stop-color="#b6acff" stop-opacity=".26"/><stop offset="1" stop-color="#a89cff" stop-opacity="0"/></radialGradient>`),`opacity="${(o*[1,.72,.3][k]).toFixed(2)}"`)).join('')
   +rep([54,38,12][k],()=>C((g()*118).toFixed(1),(g()*24).toFixed(1),(.5+r()*.9).toFixed(1),'#fff',`opacity="${(.45+r()*.5).toFixed(2)}"`))):'')
  +rep([30,22,10,0,0][k],()=>C((146+r()*132).toFixed(0),(62+r()*r()*170).toFixed(0),(.7+r()*1.2).toFixed(1),'#fff',`opacity="${(.5+r()*.5).toFixed(2)}"`))
  +[[201,101,6.5],[248,92,5],[226,142,4.4]].slice(0,[3,2,1,1,0][k]).map(([x,y,q])=>star(x,y,k===3?8:q,'#fffbe8')).join('')
  +(k?C(214,268,[0,96,132,176,236][k],'url(#glow)',`opacity="${[0,.42,.62,.9,1][k]}"`):'')
  /* wąskie pasma chmur, oświetlone od spodu */
  +(k>1?[[140,196,66,5],[196,212,92,7],[150,230,84,6],[222,178,62,4],[176,246,96,7]].map(([x,y,w,h],i)=>P(`M${x},${y}C${x+w*.25},${y-h} ${x+w*.6},${y-h*1.3} ${x+w},${y-h*.4}C${x+w*.7},${y+h*.5} ${x+w*.3},${y+h*.7} ${x},${y}Z`,['','','#f08aa0','#ffd9a0','#ffffff'][k],`opacity="${([0,0,.5,.62,.85][k]*(1-i%2*.25)).toFixed(2)}"`)).join(''):'')
  +(k>3?C(214,250,96,frb('zjd4',id=>`<radialGradient id="${id}"><stop offset="0" stop-color="#fffef4" stop-opacity=".95"/><stop offset=".4" stop-color="#fff6cc" stop-opacity=".6"/><stop offset="1" stop-color="#fff0b0" stop-opacity="0"/></radialGradient>`)):'')};
const zjP=(l,k=1,sw=1,an)=>{const c=zjL[k],zan=(id,q,a)=>frb(id+k,n=>`<linearGradient id="${n}" gradientUnits="userSpaceOnUse" x1="-150" y1="20" x2="24" y2="60">${[0,.55,1].map((o,i)=>`<stop offset="${o}" stop-color="${q}" stop-opacity="${a[i]}"/>`).join('')}</linearGradient>`);return zjW(1,[[[40,234],[-20,262],[-70,176],[-150,198]],[[-150,198],[-230,220],[-270,282],[-350,236]]],26,'M-346,226C-372,212 -392,238 -424,222M-344,236C-374,240 -384,262 -416,258M-338,246C-358,258 -362,278 -390,284')
 +P('M36,232C14,250 2,274 -6,306C-14,340 -20,372 -24,404H330C326,356 312,308 284,268C276,256 268,246 262,236C214,290 90,292 36,232Z',`url(#zjp${k})`,`stroke="${c}" stroke-width="5" stroke-linejoin="round"`)+L('M42,276C30,316 26,360 26,404M106,312C98,344 94,374 94,404M204,312C212,342 216,374 218,404M262,276C284,316 296,360 300,404',zjC[k],4.6,'opacity=".9"')
 +P('M270,64C252,32 214,8 168,5C126,3 98,20 68,34C28,52 -18,22 -66,26C-94,28 -118,40 -150,30C-118,54 -86,50 -58,56C-28,62 -8,72 12,86C38,104 48,128 45,160C42,190 34,212 28,232C70,292 206,296 262,238C268,212 270,190 274,156C281,126 282,92 270,64Z',zan('zjz',mix(zjB[k],zjC[k],.2),[0,.6,.96]),`stroke="${zan('zjy',c,[0,.4,1])}" stroke-width="5" stroke-linejoin="round"`)
 +L('M216,38C184,16 146,18 112,32C84,44 50,60 8,52M150,64C122,52 94,60 74,78M126,118C100,106 78,112 60,130M122,174C102,166 82,172 62,190',zjC[k],4.6,'opacity=".9"')
 +P(ZJPo,mix(zjC[k],c,.55))+P('M152,256C112,200 110,133 141,92C172,52 226,46 270,64C190,62 126,130 168,258Z',c,'opacity=".3"')
 +`<g clip-path="${frb('zjc',id=>`<clipPath id="${id}"><path d="${ZJPi}"/></clipPath>`)}">${P(ZJPi,frb('zjn_'+k,id=>`<linearGradient id="${id}" gradientUnits="userSpaceOnUse" x1="0" y1="56" x2="0" y2="262">${zjN[k].map(([q,o])=>`<stop offset="${o}" stop-color="${q}"/>`).join('')}</linearGradient>`))}`
 +zjNie(k)+P(ZJPi,frb('zjg_'+k,id=>`<radialGradient id="${id}" gradientUnits="userSpaceOnUse" cx="236" cy="172" r="136"><stop offset=".5" stop-color="${c}" stop-opacity="0"/><stop offset="1" stop-color="${c}" stop-opacity="${[.85,.75,.6,.5,.34][k]}"/></radialGradient>`))+'</g>'
 +L('M270,64C226,46 172,52 141,92C110,133 112,200 152,256',l?'#ffe6b0':zjB[k],6)+L('M270,64C282,92 281,126 274,156C264,196 240,232 206,264',l?'#ffdf98':c,l?5:4)
 +zjS([[40,206],[96,262],[200,268],[258,214]],[[18,250],[84,322],[214,326],[276,254]],.8,1,17,3)
 +(sw?P('M40,412C56,366 88,338 128,344C176,352 226,350 270,342C312,334 356,340 376,358C390,372 384,392 364,400L352,412Z',`url(#zjs${k})`,`stroke="${c}" stroke-width="5" stroke-linejoin="round"`)+L('M124,356C114,370 106,388 104,410M160,374C206,382 250,378 290,376M348,392C336,398 320,402 300,404',zjC[k],4.6)
  +G('translate(318,366)',(l?C(0,-74,150,'url(#zjg)'):'')+EL(0,4,52,14,'#d8a03a',`stroke="${INK}" stroke-width="4.5"`)+EL(0,0,34,8,'#f3c65a')+K('sw',zjSw(l,[62,52,42,32,20][k],an))):'')};
/* który to raz ze świecą: rozdział opowieści, a po zapaleniu o jeden więcej */
const zjK=()=>!S?0:S.ch==='sam'?2:S.ch<5?Math.min(S.ch+(S.f.lit?1:0),4):0;
/* w grze: stopy w punkcie (0,0), wzrost 60, świeca na (14,-40) */
const travArt=(l,k=zjK(),an,h)=>G('translate(-14,0) scale(.2) translate(0,-300)',zjF(l,k,1.1,0,an,h));
/* ---- ta sama zjawa w stylu obrazka, przez który właśnie przechodzi ---- */
/* grecka waza: czarna sylwetka, linie ryte w glinie, a pod kapturem sama czerń. ob: glina dookoła, gdy przechodzi przed inną czarną postacią */
const zjWaz=(l,ob=1)=>G('translate(-14,0) scale(.2) translate(0,-300)',
 (ob?P(ZJD,gT,`stroke="${gT}" stroke-width="20" stroke-linejoin="round"`):'')+P(ZJD,gB)
 +L('M112,36C98,24 84,18 68,20C52,22 44,34 24,39M90,70C76,58 60,54 48,59M86,94C74,86 60,88 48,97',gC,4.6)+L('M26,132C12,166 16,204 0,242M50,196C46,226 42,250 30,268M94,212C92,230 88,246 78,258',gC,4.6)
 +rep(5,i=>P(`M${22+i*17},${222+i%2*5}l7,10 -7,10 -7,-10Z`,'#f7b72c'))
 +P(ZJO,gB)+L(ZJOr,gC,6)+L(ZJOf,gC,4)
 +zjW(1.1,ZJK,10,'M-154,97C-168,90 -178,103 -196,94M-153,102C-168,105 -172,116 -190,113M-150,107C-160,113 -162,124 -178,126',['#a8321f','#741d14',gB,'#c8352b'])+zjS([[34,94],[52,114],[90,117],[115,103]],[[28,111],[50,135],[92,138],[118,119]],1,0,9,2,['#a8321f',gB,'#f7b72c'])
 +P(ZJR,gB,`stroke="${gC}" stroke-width="4.6" stroke-linejoin="round"`)+L('M66,150C80,172 100,186 130,189',gC,4)
 +G('translate(140,168)',P('M-32,0Q0,16 32,0L24,-4H-24Z','#f7b72c',`stroke="${gB}" stroke-width="5" stroke-linejoin="round"`)+P('M-13,0V-29H13V0Z',gC,`stroke="${gB}" stroke-width="5" stroke-linejoin="round"`)+L('M-5,-23V-9M5,-23V-14',gB,3)+L('M0,-31V-42',gB,5)+(l?P('M0,-38C-17,-44 -13,-64 0,-92C13,-64 17,-44 0,-38Z','#f7b72c',`stroke="${gB}" stroke-width="4"`)+P('M0,-42C-7,-46 -6,-56 0,-70C6,-56 7,-46 0,-42Z','#a8321f'):'')));
/* tkanina: postać z kwadratowych oczek, każde ma 3 jednostki. Litery to kolory nitek */
const TKZ=`......kkkkk.........
....kkwwwwwkk.......
.kkkwwwwwwwwwk......
kwwwwwwwwwwwwwk.....
.kkkkwwwwwwkkkkk....
....kwwwwwkkkkkk....
....kwwwwkkkkkkk....
....kwwwwkkkkkk.....
....kwwwwwkkkkk.....
....kwwwwwwkkk......
r.rrrrrrrrrrrk..k...
.rroorroorroorkwwwk.
r.rrrrrrrrrrrrkwwwk.
...kwwbwwwwwwwkwwwk.
..kwwbwwwwwwwooooook
..kwbwwwbwwwwwwwwwk.
.kwwbwwbwwwwkkkkkk..
.kwbwwwbwwwwk.......
kwwbwwbwwkwwk.......
kwkwwkbwk.kwk.......
k..kk.kk...k........`.split('\n'),TKF={k:()=>aB,w:()=>aC,f:()=>'#fff3c4',r:()=>aR,o:()=>'#f7c65a',R:()=>aR,b:()=>aT};
const zjTka=l=>G('translate(-27,-63)',TKZ.map((w,j)=>{let o='',i=0;while(i<w.length){let n=i;while(w[n]===w[i])n++;if(w[i]!=='.')o+=R(i*3,j*3,(n-i)*3,3.1,TKF[w[i]]());i=n}return o}).join('')+(l?R(42,18,15,9,aO)+R(45,12,9,18,aO)+R(48,18,3,9,'#ffe9a8'):'')+L(rep(20,j=>`M0,${j*3+3}H60`),aB,.35,'opacity=".3"'));
/* kamień runiczny: ryte kontury zapuszczone czerwoną farbą, tak samo jak okręt obok; w kapturze ciemniejszy kamień */
const zjRyt=l=>{const o=(q=13)=>`stroke="${nR}" stroke-width="${q}" stroke-linejoin="round" stroke-linecap="round"`,W='#eef0ff';return G('translate(-14,0) scale(.2) translate(0,-300)',
 P('M34,98C24,108 14,124 9,146C1,180 4,218 -10,246C-26,272 -60,284 -98,276C-76,298 -40,302 -10,290C-18,304 -32,312 -50,313C-18,324 16,312 36,288C42,300 40,312 32,321C58,311 76,290 82,264C91,276 95,290 92,304C106,282 108,250 109,222C112,190 114,144 110,104Z',W,o(15))+L('M30,146C18,176 20,208 6,240M58,208C54,234 50,252 40,270M92,214C92,234 88,248 80,262',nR,8)
 +P('M148,64C132,56 114,56 100,66C84,78 84,100 98,120L112,122C132,108 146,88 148,64Z','#40358f',o(9))+P('M148,64C142,42 126,20 104,10C88,2 70,2 56,10C42,18 34,28 14,29C-6,30 -22,16 -52,20C-32,40 -8,46 8,58C24,70 32,82 28,112L98,120C84,100 84,78 100,66C114,56 132,56 148,64Z',W,o(14))+L('M100,36C88,26 74,24 62,30C50,38 40,48 26,50M80,70C68,62 58,60 48,64',nR,7)
 +P('M26,92C52,118 92,122 118,104L122,128C94,148 48,146 18,116Z',nR,o(7))+L('M36,108C60,126 90,128 112,118',W,5,'stroke-dasharray="1 11"')+P('M24,94C4,88 -14,70 -48,80L-50,102C-20,94 -2,112 18,116Z',nR,o(7))+L('M-50,91C-70,92 -80,114 -102,105S-124,122 -144,111',nR,9)
 +P(ZJR,W,o(12))+L('M70,156C82,176 102,190 130,194',nR,7)
 +G('translate(142,168)',P('M-34,0Q0,18 34,0L24,-6H-24Z',nG,o(7))+P('M-13,-2V-32H13V-2Z',W,o(7))+(l?P('M0,-34C-17,-42 -13,-64 0,-92C13,-64 17,-42 0,-34Z',nG,o(8)):L('M0,-34V-48',nR,8))))};
/* malowany parawan: płaskie barwy, cienki tusz, wzór fal na szacie i dół, który rozpływa się w nic */
const zjPar=l=>{const o=(q=7)=>`stroke="${jK}" stroke-width="${q}" stroke-linejoin="round" stroke-linecap="round"`,tusz=frb('zjr',id=>`<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset=".5" stop-color="${jK}"/><stop offset="1" stop-color="${jK}" stop-opacity=".2"/></linearGradient>`);return G('translate(-14,0) scale(.2) translate(0,-300)',
 P(ZJB,frb('zjq',id=>`<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset=".3" stop-color="#fffaf0"/><stop offset=".66" stop-color="#cfdcf6" stop-opacity=".95"/><stop offset="1" stop-color="#7fa6e0" stop-opacity=".15"/></linearGradient>`),`stroke="${tusz}" stroke-width="7" stroke-linejoin="round"`)
 +[[22,214],[46,214],[34,236],[58,236],[82,236],[18,196],[92,212],[14,258],[38,258],[62,258]].map(([x,y])=>L(`M${x-11},${y}a11,11 0 0 1 22,0M${x-5.5},${y}a5.5,5.5 0 0 1 11,0`,'#5b86d2',3)).join('')
 +zjW(1.1,ZJK,10,'M-154,97C-168,90 -178,103 -196,94M-153,102C-168,105 -172,116 -190,113M-150,107C-160,113 -162,124 -178,126',[jV,'#8e2a22',jK,jV])
 +P(ZJH,'#fffaf0',o(7))+L('M112,42C100,30 86,22 70,24C52,26 44,36 28,41M88,72C76,60 62,56 48,62',jK,3.2,'opacity=".5"')
 +P(ZJO,'#1c1640',o(5))+[[118,70,1.6],[131,72,2.2],[125,80,1.3],[133,86,1.5],[117,92,1.8],[126,96,1.3],[111,84,1.2],[113,106,1.4]].map(([x,y,r])=>C(x,y,r,jG)).join('')+L(ZJOr,jG,4.6)
 +zjS([[34,94],[52,114],[90,117],[115,103]],[[28,111],[50,135],[92,138],[118,119]],1,0,9,2,[jV,jK,'#ffd9c4'])
 +P(ZJR,'#fffaf0',o(6.4))+P('M157,188C156,213 146,237 128,259C129,243 124,231 115,221C126,214 142,204 157,188Z',jV,o(4))+L('M66,150C78,172 100,186 130,189',jK,3,'opacity=".5"')
 +G('translate(140,168)',(l?C(0,-44,90,'url(#zjg)'):'')+P('M-32,0Q0,16 32,0L24,-5H-24Z',jG,o(5))+P('M-13,-2V-26H13V-2Z','#fff6e8',o(5))+(l?P('M0,-30C-20,-38 -15,-60 -4,-72C-3,-62 4,-62 3,-88C18,-66 20,-40 0,-30Z','#f2622e',o(4))+P('M0,-34C-8,-40 -5,-52 1,-58C7,-50 8,-40 0,-34Z','#ffe28a'):L('M0,-28V-40',jK,5))))};
/* którym stylem rysować go w danym obrazku; w tkaninie przesuwa się o całe oczka */
const zjSt=v=>/^a_(steps|cloth|weft)$/.test(v)?[zjTka,3]:/^(g_(frieze2?|laby)|u_g2)$/.test(v)?[zjWaz]:v==='n_ship'?[zjRyt]:v==='j_cave'?[zjPar]:[l=>travArt(l,undefined,1)];

/* ---- Północ ---- */
/* Odyn wyrzezany w pniu. Pusty oczodół w (255,170) jest prawdziwym otworem, a z brody kapie na x=200 */
const odin=(f,w)=>{const o=(q=4)=>`stroke="${INK}" stroke-width="${q}" stroke-linejoin="round"`,oC='#4a1a22',oH='#e2a055',
 bh=(d,c='#f4efff')=>L(d,c,2.4,'opacity=".75"');
 return hole('odh','M209,170 a46,46 0 1,0 92,0 a46,46 0 1,0 -92,0Z',
 R(0,0,400,400,w||gv('#a85a2c','#7c3626','#431a26'))
 +L(rep(7,i=>`M${6+i*9},0C${18+i*5},90 ${0+i*7},200 ${12+i*7},290S${2+i*8},370 ${8+i*10},400M${394-i*9},0C${382-i*5},90 ${400-i*7},200 ${388-i*7},290S${398-i*8},370 ${392-i*10},400`),oC,3,'opacity=".7"')
 +L(rep(6,i=>`M${64+i*26},0C${68+i*24},14 ${72+i*25},22 ${74+i*24},36M${336-i*26},0C${332-i*24},14 ${328-i*25},22 ${326-i*24},36`),oC,3,'opacity=".7"')
 +C(255,170,150,'url(#zjg)','opacity=".5"')
 /* czoło i policzki wycięte w pniu */
 +P('M82,108C98,92 302,92 318,108C330,150 330,204 318,252C292,276 108,276 82,252C70,204 70,150 82,108Z',gv('#c98343','#9c4e2a','#5f2628'),o())
 +L('M146,104C140,116 148,122 140,132M172,100C166,114 174,122 168,136M200,100V124M228,100C234,114 226,122 232,136M106,108C114,116 118,116 126,122M294,108C286,116 282,116 274,122',oC,3.6)
 +L('M90,196C96,216 94,232 100,248M102,206C106,220 106,232 112,244M310,206C306,226 308,236 302,250',oC,3.2,'opacity=".8"')
 /* opaska z runami */
 +P('M50,108C66,50 126,24 200,22C274,24 334,50 350,108L334,118C270,86 130,86 66,118Z',gv('#cd8a42','#8a4128'),o())+L('M68,102C136,72 264,72 332,102M64,92C82,56 134,36 200,34C266,36 318,56 336,92',INK,2,'opacity=".5"')+rep(9,i=>rune(i*3,100+i*25,72-Math.sin(i/8*Math.PI)*22,.92,'#ffe08a',(i-4)*5))
 /* brwi jak nawisy skalne */
 +P('M78,140C92,116 140,114 170,130C184,137 192,150 193,166L182,172C166,154 134,150 108,157C94,160 80,156 78,140Z',gv(oH,'#9c4e2a'),o())+L('M94,142C112,130 140,130 162,142M108,153C128,144 150,147 170,158',oC,2.6)
 +P('M322,140C308,116 260,114 230,130C216,137 208,150 207,166L214,170C232,148 276,146 294,157C308,160 320,156 322,140Z',gv(oH,'#9c4e2a'),o())+L('M306,142C288,130 262,130 240,142',oC,2.6)
 /* zamknięte oko w cieniu */
 +P('M98,164C124,152 160,157 180,174C174,200 132,210 106,194C97,185 95,172 98,164Z',oC)+P('M104,182C122,167 156,168 175,182C160,196 124,199 104,182Z','#a9582c',o(3))+L('M104,183Q140,202 176,184',INK,5)+L('M108,201Q138,216 174,201M118,214Q144,223 168,212M94,190l-8,6M96,199l-7,9',oC,3.2)
 +L('M216,222Q250,240 298,220M309,192l9,5',oC,3.2)
 /* nos */
 +P('M190,156C188,190 176,214 169,236C172,249 188,256 200,256C212,256 228,249 231,236C224,214 212,190 210,156C204,150 196,150 190,156Z',gh('#8c4426',oH,'#a9582c'),o())+L('M200,160V230','#ffcf86',3,'opacity=".7"')+L('M177,239Q185,232 189,241M223,239Q215,232 211,241',INK,3.6))
 +L('M286,92L277,122M291,98L283,122M267,222L260,244',oC,4.6)+C(255,170,53,'none',`stroke="${oC}" stroke-width="9"`)+C(255,170,49,'none',`stroke="${INK}" stroke-width="10"`)+C(255,170,49,'none',`stroke="${nG}" stroke-width="4.6"`)
 /* broda: pasma spływają do warkocza, który kapie na x=200 */
 +P('M80,250C74,296 88,346 122,406H278C312,346 326,296 320,250C292,266 246,262 200,262C154,262 108,266 80,250Z',gv('#b3a6d2','#7d74b0','#4c4886'),o())
 +L('M92,268C90,316 108,362 138,404M106,274C106,322 124,362 154,404M122,304C130,346 148,378 170,404M308,268C310,316 292,362 262,404M294,274C294,322 276,362 246,404M278,304C270,346 252,378 230,404',INK,3,'opacity=".7"')+L('M99,272C98,318 116,360 146,402M301,272C302,318 284,360 254,402M114,300C120,340 136,374 160,402M286,300C280,340 264,374 240,402','#e4dcfa',2.4,'opacity=".7"')
 +rep(5,i=>{const y=284+i*20,q=24-i*2.6;return P(`M${200-q},${y}C${200-q-5},${y+13} ${200-q*.3},${y+23} ${200+q*.2},${y+23}C${200+q*.5},${y+14} ${200+q*.2},${y+4} ${200-q},${y}Z`,'#e6dff8',o(3))+P(`M${200+q},${y}C${200+q+5},${y+13} ${200+q*.3},${y+23} ${200-q*.2},${y+23}C${200-q*.5},${y+14} ${200-q*.2},${y+4} ${200+q},${y}Z`,'#a89fd4',o(3))})
 +R(187,382,26,9,nG,`rx="3" ${o(2.6)}`)+P('M191,391C189,398 195,404 200,412C205,404 211,398 209,391Z','#e6dff8',o(2.6))
 /* wąsy opadają wzdłuż brody i zawijają się na końcach jak na kamieniach runicznych */
 +(d=>L(d,INK,20)+L(d,'#cfc5ec',13))('M114,348C114,342 106,340 102,348C96,362 114,372 126,358C140,340 130,314 138,286C146,258 176,252 200,266C224,252 254,258 262,286C270,314 260,340 274,358C286,372 304,362 298,348C294,340 286,342 286,348')
 +bh('M195,260C172,252 149,262 143,286C137,314 145,338 131,357M205,260C228,252 251,262 257,286C263,314 255,338 269,357')+L('M200,262V272',INK,3.4)};
/* Norny: wysokie, w spiczastych kapturach i pelerynach; oczy w cieniu, brody i dłonie oświetla złota nić. k: 0 młoda, 1 dorosła, 2 stara */
const nKol=[['#2c5fb8','#16265f','#4f86dc','#b8cdf2','#f2d2ae','#e2b45c'],['#b8322e','#5a1030','#dd5a3c','#f0a070','#e9bd94','#6b3a22'],['#6a4aa8','#2e1c62','#9477d2','#cdbcf0','#d9c3a8','#cfc8be']];
const norn=(x,H,k,f)=>{const w=n3(f),[c,d,h,s,sk,wl]=nKol[k],o=(q=3)=>`stroke="${INK}" stroke-width="${q}" stroke-linejoin="round"`,y=-H,b=k===2?6:0;
 return G(`translate(${x},322)`,
 P(`M${b},${y}C${b-9},${y+5} ${-25+b},${y+25} ${-27+b},${y+50}C${-28+b},${y+62} -35,${y+68} -39,${y+84}C-45,${((y+84)*.72).toFixed(1)} -48,${((y+84)*.34).toFixed(1)} -52,0H52C48,${((y+84)*.34).toFixed(1)} 45,${((y+84)*.72).toFixed(1)} 39,${y+84}C35,${y+68} ${28+b},${y+62} ${27+b},${y+50}C${25+b},${y+25} ${9+b},${y+5} ${b},${y}Z`,gh(d,c,d),o(3.2))
 /* suknia między połami płaszcza, na dole haft */
 +P(`M-8,${y+80}C-13,${((y+80)*.7).toFixed(1)} -19,${((y+80)*.35).toFixed(1)} -24,0H24C19,${((y+80)*.35).toFixed(1)} 13,${((y+80)*.7).toFixed(1)} 8,${y+80}Z`,gv(h,c),o(2.2))+P('M-22.4,-13H22.4L24,-2H-24Z',nG,o(1.8))+L('M-21,-4l5.2,-7 5.2,7 5.2,-7 5.2,7 5.2,-7 5.2,7 5.2,-7 5.2,7',nR,1.8)
 +L(`M-31,${y+122}C-35,${((y+122)*.7).toFixed(1)} -38,${((y+122)*.35).toFixed(1)} -41,-4M31,${y+122}C35,${((y+122)*.7).toFixed(1)} 38,${((y+122)*.35).toFixed(1)} 41,-4M-8,-18Q-6,-30 -5,-38M9,-18Q7,-30 6,-38`,INK,1.8,'opacity=".5"')
 +P(`M-13.4,${y+122}H13.4L14.6,${y+129}H-14.6Z`,nG,o(1.6))
 /* peleryna: od szyi na ramiona, z przodu rozchylona; pod nią cień */
 +[-1,1].map(z=>P(`M${z*47},${y+114}C${z*40},${y+124} ${z*30},${y+130} ${z*18},${y+131}L${z*17},${y+122}Z`,'#120826','opacity=".35"')+P(`M${z*6},${y+80}C${z*18},${y+74} ${z*33},${y+70} ${z*39},${y+83}C${z*44},${y+93} ${z*47},${y+103} ${z*48.5},${y+113}C${z*40},${y+121} ${z*30},${y+125} ${z*18.5},${y+126}C${z*15},${y+112} ${z*11},${y+94} ${z*6},${y+80}Z`,z<0?gh(d,c):gh(c,d),o(2.8))
  +L(`M${z*46},${y+107.6}C${z*38},${y+115} ${z*29},${y+119} ${z*18},${y+120}`,nG,2)+L(`M${z*36},${y+88}C${z*39},${y+94} ${z*40},${y+99} ${z*40.6},${y+104}M${z*22},${y+92}C${z*25},${y+99} ${z*27},${y+106} ${z*27.6},${y+113}`,s,1.7,`opacity="${w?.6:.32}"`)).join('')
 /* kaptur: osobno od ramion, od środka ciemny; twarz spuszczona, na oczach cień */
 +P(`M${b},${y}C${b-9},${y+5} ${-25+b},${y+25} ${-27+b},${y+50}C${-28+b},${y+59} ${-29+b},${y+65} ${-31+b*.7},${y+72}C${-22+b*.5},${y+83} ${-10+b*.4},${y+88} ${b*.3},${y+88}C${10+b*.4},${y+88} ${22+b*.6},${y+83} ${31+b*.7},${y+72}C${29+b},${y+65} ${28+b},${y+59} ${27+b},${y+50}C${25+b},${y+25} ${9+b},${y+5} ${b},${y}Z`,gh(d,c,d),o(3))
 +P(`M${b},${y+17}C${-15+b},${y+22} ${-20+b},${y+42} ${-17+b},${y+58}C${-15+b},${y+72} ${-7+b},${y+80} ${b},${y+83}C${7+b},${y+80} ${15+b},${y+72} ${17+b},${y+58}C${20+b},${y+42} ${15+b},${y+22} ${b},${y+17}Z`,'#1d0f2e',o(2.2))
 +(k===0?[-1,1].map(z=>L(`M${z*11},${y+62}q${z*7},14 ${z*3},30q${-z*3},13 ${z},27`,INK,9)+L(`M${z*11},${y+62}q${z*7},14 ${z*3},30q${-z*3},13 ${z},27`,wl,5.8)+rep(6,i=>L(`M${z*(13.6+(i<3?i:4-i*.6))-2.5},${y+70+i*8}l5,4`,'#94692a',1.5))+L(`M${z*13-3.4},${y+118}h7`,nR,3)).join(''):'')
 +P(`M${b},${y+34}C${-10+b},${y+34} ${-13.6+b},${y+46} ${-12.6+b},${y+57}C${-11.6+b},${y+68} ${-5+b},${y+75} ${b},${y+75.6}C${5+b},${y+75} ${11.6+b},${y+68} ${12.6+b},${y+57}C${13.6+b},${y+46} ${10+b},${y+34} ${b},${y+34}Z`,gv(mix(sk,'#4a2a5a',.6),sk,w?'#ffe0a0':sk))
 +(k?P(`M${b},${y+33}C${-7+b},${y+38} ${-11+b},${y+46} ${-13+b},${y+58}C${-16+b},${y+42} ${-10+b},${y+31} ${b},${y+31}C${10+b},${y+31} ${16+b},${y+42} ${13+b},${y+58}C${11+b},${y+46} ${7+b},${y+38} ${b},${y+33}Z`,wl):P(`M0,${y+31}C-12,${y+32} -16,${y+44} -13,${y+60}C-10,${y+48} -6,${y+40} 0,${y+36}C6,${y+40} 10,${y+48} 13,${y+60}C16,${y+44} 12,${y+32} 0,${y+31}Z`,wl))
 +L(`M${b-8.4},${y+56}q3.2,2.6 6.2,.4M${b+2.2},${y+56.4}q3,2.2 6.2,-.4`,INK,1.8)+L(`M${b},${y+56}l-1.8,6.4h3`,mix(sk,'#5a2a2a',.6),1.4)+L(`M${b-3.2},${y+68}h6.4`,mix(sk,'#7a2030',.75),1.8)
 +(k===2?L(`M${b-9.6},${y+60.6}l3,1.6M${b+9.6},${y+60.6}l-3,1.6M${b-6},${y+64}q-2,3 -1,6M${b+6},${y+64}q2,3 1,6M${b-3},${y+71.6}h6`,'#94745c',1.2):'')
 +P(`M${b},${y+17}C${-15+b},${y+22} ${-20+b},${y+42} ${-17+b},${y+56}C${-8+b},${y+48} ${8+b},${y+48} ${17+b},${y+56}C${20+b},${y+42} ${15+b},${y+22} ${b},${y+17}Z`,'#1d0f2e',`opacity="${w?.5:.68}"`)
 +L(`M${b},${y+3}C${-8+b},${y+9} ${-22+b},${y+28} ${-23.4+b},${y+50}`,s,1.8,'opacity=".6"')
 /* dwie owalne zapinki i sznur paciorków */
 +rep(7,i=>C((-7.5+i*2.5).toFixed(1),(y+100+Math.sin(i/6*Math.PI)*5).toFixed(1),1.8,['#3cc6ee',nR,'#f4ead0'][i%3]))+[-1,1].map(z=>EL(z*10.6,y+98,4.4,6,nG,o(1.8))+EL(z*10.6,y+98,1.5,2.8,'#8c5a14')).join(''))};
/* Przedramię w rękawie: E łokieć wystaje spod peleryny, W nadgarstek; ręka celuje dalej w tę samą stronę. m: 0 dwa palce trzymają nitkę, 1 pięść na kiju, 2 otwarta dłoń; z=-1 odbija dłoń */
const nDlo=[['M-6,-4.4C1,-7 7,-7.2 12,-5C15.4,-3.6 17,-1.6 16,0C14.6,1.4 11.6,.2 9.6,.6C11.6,2 11.8,4 10,4.8C7.6,6.6 2,6.8 -6,4.4Z','M9.6,.6C7.4,.8 5.4,.4 3.6,-.6M10,4.8C7.8,5 6.2,4.4 5.2,3.4'],['M-6,-4.6C0,-7.4 6,-8.4 9.6,-7.4C12.8,-6.4 13.4,-3.4 12.6,0C13.2,3.4 12,6.6 9,7.2C5,7.8 0,6.8 -6,4.6Z','M4,-3.4C7,-3.2 10,-3.2 12.4,-3.4M3.6,.2C7,.4 10,.4 12.6,.2M4,3.8C7,4 10,4 12,3.8'],['M-6,-4.2C1,-4.8 6,-3.6 10.6,-5.6C14,-7.2 17,-6.6 16,-4.2C13.4,.6 8,5.2 1.6,5.4C-2,5.4 -4.6,5 -6,4.4Z','M15,-3.4C11,-.6 7,.4 3,.6']];
const nRek=(E,W,s,k,m=0,z=1,w0=15,w1=19)=>{const[c,d,h,j,sk]=nKol[k],a=Math.atan2(W[1]-E[1],W[0]-E[0]),l=Math.hypot(W[1]-E[1],W[0]-E[0])/s,g=w0/2,q=w1/2,o=t=>`stroke="${INK}" stroke-width="${t}" stroke-linejoin="round"`;
 return G(`translate(${E}) rotate(${(a*180/Math.PI).toFixed(1)}) scale(${s},${s*z})`,P(`M${l-2},${-q+1}C${l+4},${-q+5} ${l+4},${q-5} ${l-2},${q-1}Z`,'#1d0f2e',o(2.2))+G(`translate(${l+3},0)`,P(nDlo[m][0],sk,o(2))+L(nDlo[m][1],mix(sk,'#5a2a2a',.55),1.3))
  +P(`M0,${-g}C${l*.4},${-g-1} ${l*.7},${-q-.6} ${l},${-q}C${l-3.6},${-q*.4} ${l-3.6},${q*.4} ${l},${q}C${l*.7},${q+1.6} ${l*.4},${g+2} 0,${g}C${-g*1.3},${g} ${-g*1.3},${-g} 0,${-g}Z`,gv(h,c,d),o(2.8))+L(`M${l-3},${-q+.4}C${l-6.4},${-q*.4} ${l-6.4},${q*.4} ${l-3},${q-.4}`,nG,2.2)+L(`M${l*.12},${-g*.2}C${l*.36},${g*.1} ${l*.52},0 ${l*.68},${-q*.3}M${l*.2},${g*.55}C${l*.4},${g*.8} ${l*.56},${q*.5} ${l*.7},${q*.4}`,j,1.5,'opacity=".55"'))};
const norny=f=>{const w=n3(f);
 return G('translate(-14,0)',L('M32,322L42,186','#4a1a16',7)+L('M32,322L42,186','#c9803a',3.4)+(w?C(43,190,42,'url(#zjg)')+P('M41,160C27,170 26,196 38,212C46,214 54,208 57,196C59,180 54,166 41,160Z','#fff0c0',`stroke="${INK}" stroke-width="2.4" stroke-linejoin="round"`)+L('M34,176q8,6 19,1M31,186q10,6 25,1M33,197q9,5 21,1M41,160L43,150',nG,1.8):L('M30,182L54,178M30,198L55,194M41,186V160',INK,5)+L('M30,182L54,178M30,198L55,194M41,186V160','#c9803a',2.4)))
 +norn(84,150,0,f)+norn(316,138,2,f)+norn(200,192,1,f)
 +G('translate(371,264) rotate(7)',R(-8,-40,16,72,'#c9803a',`stroke="${INK}" stroke-width="2.4" rx="2"`)+rune(3,0,-26,.66,INK,0,2.4)+rune(7,0,-7,.66,INK,0,2.4)+rune(9,0,13,.66,INK,0,2.4))
 /* nić idzie przez wszystkie trzy: z kądzieli, przez palce młodej i dorosłej, do starej */
 +(w?L('M36,212C42,246 64,268 92,266C122,262 152,252 188,248H212C230,254 246,266 263,274',INK,5)+L('M36,212C42,246 64,268 92,266C122,262 152,252 188,248H212C230,254 246,266 263,274',nG,2.8):'')
 +nRek([54,304],[34,276],1,0,1)+nRek([118,306],[103,279],1,0,0,-1)+nRek([160,270],[175,257],1,1,0)+nRek([240,270],[225,257],1,1,0,-1)+nRek([350,314],[362,292],1,2,1,-1)+nRek([284,314],[272,289],1,2,0)};
/* trzy postacie patrzą w słońce: widać je od tyłu, w płaszczach do ziemi, a ich cienie leżą na śniegu */
const fiordL=(x,y,s,c,k)=>G(`translate(${x},${y}) scale(${s})`,P('M-9,0C-11,8 -16,20 -26,32H14C10,20 9,8 9,0Z','#20347a','opacity=".34"')
 +P('M0,-57C-6,-54 -9,-48 -9,-42C-9,-37 -12,-34 -14,-28C-17,-18 -17,-8 -18,1Q0,5 18,1C17,-8 17,-18 14,-28C12,-34 9,-37 9,-42C9,-48 6,-54 0,-57Z',gh(ton(c,-.16),c,ton(c,-.16)),`stroke="${nN}" stroke-width="2.4" stroke-linejoin="round"`)
 +L('M0,-54C-1,-46 -1,-40 0,-34M-7,-28C-9,-18 -9,-8 -10,-1M1,-30C1,-18 1,-8 1,2M8,-28C10,-18 10,-8 11,-1',nN,1.5,'opacity=".5"')
 +L('M-3,-55C-8,-50 -9,-44 -9.4,-40C-12,-36 -14,-30 -15,-24M3,-55C8,-50 9,-44 9.4,-40C12,-36 14,-30 15,-24','#ffe9b0',1.7,'opacity=".95"')
 +(k===1?L('M20,4V-62',INK,3.6)+L('M20,4V-62','#c9803a',1.8)+P('M14,-26C18,-28 22,-27 22,-24C21,-20 16,-19 13,-20Z',c,`stroke="${nN}" stroke-width="1.8"`):k===2?P('M-14,-27C-20,-30 -25,-34 -28,-40L-23,-43C-20,-38 -15,-35 -10,-34Z',c,`stroke="${nN}" stroke-width="1.8" stroke-linejoin="round"`)+C(-26,-43,2.6,'#e9bd94',`stroke="${nN}" stroke-width="1.4"`):''));
const mimir=()=>{const o=(q=4)=>`stroke="${nN}" stroke-width="${q}" stroke-linejoin="round"`,H='M206,150C198,90 234,44 284,44C334,44 370,90 362,150C362,176 358,200 350,222C338,250 314,266 284,266C254,266 230,250 218,222C210,200 206,176 206,150Z',
 sop=(x,y,w,h,c)=>P(`M${x-w},${y}C${x-w*.6},${y+h*.4} ${x-w*.24},${y+h*.8} ${x},${y+h}C${x+w*.24},${y+h*.8} ${x+w*.6},${y+h*.4} ${x+w},${y}Z`,c,o(2.6))+L(`M${x-w*.3},${y+8}L${x-1.4},${y+h*.66}`,'#f4feff',1.8,'opacity=".85"'),ld=gv('#5f74cc','#7fb6ee','#d6f7ff'),lc=gv('#4a56b0','#5f8edb','#a8e6fb');
 return P(H,gv('#6d74cc','#45449e','#26266e'),o(4.6))+P('M206,150C198,90 234,44 284,44C246,60 236,106 238,152C240,196 246,236 268,265C246,262 228,246 218,222C210,200 206,176 206,150Z','#a9b0f6','opacity=".42"')
 +P('M322,58C352,80 366,112 362,150C362,176 358,200 350,222C340,244 322,258 300,264C326,232 336,190 334,146C334,112 332,82 322,58Z','#15175a','opacity=".55"')+P(H,'url(#zjw)')
 +L('M336,72l-12,18 12,16 -9,16M220,190l12,7 -4,14M252,52l5,12M352,170l-10,8 4,14',"#15175a",3,'opacity=".85"')
 +rep(5,i=>rune(i*2,240+i*22,98+Math.abs(i-2)*4,1.05,'#8ff4e6',(i-2)*7))
 +P('M212,142C224,120 256,119 275,137C281,144 283,153 281,161C264,147 236,145 219,156C212,154 210,148 212,142Z',gv('#a9b0f6','#4c4aa8'),o(3.6))+P('M356,142C344,120 312,119 293,137C287,144 285,153 287,161C304,147 332,145 349,156C356,154 358,148 356,142Z',gv('#8f96ea','#3c3a94'),o(3.6))
 +P('M222,164Q247,150 273,168Q250,188 222,164ZM346,164Q321,150 295,168Q318,188 346,164Z','#1b1d62')+L('M222,166Q248,186 273,170M346,166Q320,186 295,170',nN,4.6)+L('M230,185Q250,195 268,187M338,185Q318,195 300,187','#1b1d62',2.8)
 +P('M276,154L265,208C269,220 299,220 303,208L292,154C288,150 280,150 276,154Z',gh('#4c4aa8','#a9b0f6','#4644a0'),o(3.6))
 /* broda zamarzła jak wodospad: spływa spod nosa na cembrowinę studni */
 +P('M284,215C262,210 238,220 222,238C208,254 202,276 198,306H370C366,276 360,254 346,238C330,220 306,210 284,215Z',gv('#4c5fc0','#5f8edb','#9fdcf8'),o(4))
 +[-4,-3,-2,-1,0,1,2,3,4].map(i=>{const t=i/4,x0=284+i*13,y0=220+Math.abs(t)**1.5*24,x1=284+i*19.5;return L(`M${x0},${y0+6}C${x0+i*1.5},${y0+30} ${x1},${y0+36} ${x1},304`,i%2?'#8fc8f6':'#cdefff',i%2?7:9,'opacity=".9"')+L(`M${x0+3},${y0+14}C${x0+3+i*1.5},${y0+34} ${x1+3},${y0+40} ${x1+3},300`,'#3f58b0',1.8,'opacity=".55"')}).join('')
 /* szron */
 +L('M224,92C236,66 258,52 284,50C310,52 332,66 344,92','#eef7ff',7,'opacity=".9"')+L('M216,134q6,-12 16,-16M352,134q-6,-12 -16,-16M280,150h8','#eef7ff',4.4,'opacity=".9"')};

/* ---- Japonia: widownia z teatru kagura. Siedzą tyłem albo bokiem, więc śmiech widać po rękach i odrzuconych głowach, nie po uśmiechach ---- */
const kmO=(q=3)=>`stroke="${jK}" stroke-width="${q}" stroke-linejoin="round"`,kmR='#ffcf6a';
/* herb na plecach */
const kmH=(x,y,r,c,t)=>C(x,y,r,'none',`stroke="${c}" stroke-width="1.8"`)+(t%3===0?rep(3,i=>G(`rotate(${i*120} ${x} ${y})`,C(x,y-r*.42,r*.3,c))):t%3===1?P(`M${x},${y-r*.7}L${x+r*.6},${y}L${x},${y+r*.7}L${x-r*.6},${y}Z`,c):rep(5,i=>G(`rotate(${i*72} ${x} ${y})`,EL(x,y-r*.46,r*.2,r*.32,c))));
/* t: 0 tengu z długim nosem (bokiem), 1 lis, 2 dworzanin w wysokiej czapce (bokiem), 3 rogaty, 4 stary mnich, 5 kobieta z długimi włosami; up: ręce w górze i głowa do tyłu */
const kami=(x,y,s,c,t,up,fl)=>{const d=ton(c,-.13),w=ton(c,.13,.8),arm=(z,h)=>{const e=h?-6:0;return EL(z*(46+e*.4),-90+e,5,6.4,'#e9c9a4',kmO(2.2))+P(`M${z*17},-52C${z*26},-58 ${z*34},-70 ${z*38},${-86+e}L${z*(54+e*.4)},${-83+e}C${z*58},-66 ${z*60},-50 ${z*56},-38C${z*46},-30 ${z*32},-30 ${z*20},-36Z`,gh(z<0?c:d,z<0?d:c),kmO(2.8))+P(`M${z*38},${-86+e}L${z*(54+e*.4)},${-83+e}L${z*(53+e*.4)},${-76+e}L${z*36.6},${-79+e}Z`,w,kmO(1.8))+L(`M${z*50},-70C${z*52},-58 ${z*51},-48 ${z*48},-40`,jK,1.6,'opacity=".5"')},
  low=z=>P(`M${z*20},-46C${z*36},-42 ${z*42},-26 ${z*38},-8L${z*22},-4C${z*26},-18 ${z*24},-30 ${z*16},-38Z`,d,kmO(2.6)),h=up?`rotate(${t===0||t===2?-20:t===4?9:-8} 0 -58) translate(0,-2)`:t===0||t===2?'rotate(-6 0 -58)':'',
  body=P('M-40,2C-44,-30 -34,-54 -13,-60H13C34,-54 44,-30 40,2Z',gh(d,c,d),kmO())+L('M-12,-59C-10,-52 10,-52 12,-59',w,4)+L('M-24,-44C-30,-30 -32,-14 -31,-1M24,-44C30,-30 32,-14 31,-1',jK,1.8,'opacity=".5"')+kmH(0,-34,8,w,t)+L('M-36,-28C-34,-42 -26,-52 -16,-56M36,-28C34,-42 26,-52 16,-56',kmR,2,'opacity=".85"'),
  op=up?1:0,sk='#e9c9a4',G0=[
   /* tengu */()=>P('M-14,-62C-20,-74 -18,-92 -4,-97C8,-100 17,-94 18,-86L17,-80L46,-88C50,-88 50,-82 46,-80L18,-71C17,-66 12,-60 4,-58Z','#d8372a',kmO(2.8))+(op?P('M17,-70L10,-61L22,-62Z','#3a0c18',kmO(1.6)):'')+L('M4,-84q5,-4 10,-1',jK,2.6)+C(10,-80,1.6,jK)+P('M-14,-62C-24,-74 -22,-96 -6,-101C4,-104 13,-101 16,-95C8,-96 2,-92 0,-85C-2,-78 -2,-70 -4,-62C-8,-58 -12,-58 -14,-62Z','#201a44',kmO(2.4))+P('M-4,-101L2,-112L10,-108L8,-98Z',jK,kmO(1.6))+L('M-20,-74C-22,-88 -16,-97 -8,-100',kmR,1.8),
   /* lis od tyłu */()=>P('M-17,-66C-21,-78 -19,-90 -15,-95L-19,-114L-4,-101C-1,-102 1,-102 4,-101L19,-114L15,-95C19,-90 21,-78 17,-66C10,-58 -10,-58 -17,-66Z','#f0e6d8',kmO(2.8))+P('M-15.4,-108L-6.6,-100L-13.4,-95ZM15.4,-108L6.6,-100L13.4,-95Z','#d8372a')+L('M-13,-64l3,5M13,-64l-3,5M0,-62v5','#c9a890',2)+L('M-20,-74C-21,-84 -18,-92 -15,-96M20,-74C21,-84 18,-92 15,-96',kmR,1.8),
   /* dworzanin */()=>P('M-12,-60C-18,-72 -16,-88 -3,-92C8,-95 16,-88 16,-80L20,-74L16,-72C17,-66 13,-59 4,-58Z','#f0e6d8',kmO(2.8))+(op?P('M16,-70L9,-63L15,-61Z','#7a1424',kmO(1.4)):L('M12,-67h5',jK,1.8))+L('M5,-80q4,2 8,0M5,-87h5',jK,2.2)+P('M-12,-60C-20,-70 -19,-88 -6,-93C0,-95 8,-94 12,-90C4,-88 0,-82 -1,-74C-2,-66 -6,-60 -12,-60Z','#201a44',kmO(2.2))+P('M-12,-90C-20,-108 -24,-124 -14,-130C-4,-134 6,-114 10,-93C4,-97 -6,-96 -12,-90Z','#201a44',kmO(2.6))+L('M-17,-122C-18,-114 -14,-102 -10,-94',kmR,1.8),
   /* rogaty */()=>P('M-19,-62C-24,-76 -21,-96 0,-99C21,-96 24,-76 19,-62C10,-56 -10,-56 -19,-62Z','#7a2436',kmO(3))+[-1,1].map(z=>P(`M${z*8},-96C${z*8},-106 ${z*13},-114 ${z*20},-118C${z*20},-108 ${z*20},-100 ${z*17},-91Z`,'#f2dfae',kmO(2.6))+L(`M${z*10},-101l${z*6},4M${z*13},-108l${z*5},3`,'#a8804a',1.8)).join('')+L('M-14,-66q3,-9 0,-18M-7,-62q3,-11 0,-24M0,-60v-28M7,-62q-3,-11 0,-24M14,-66q-3,-9 0,-18',jK,2,'opacity=".6"')+L('M-21,-70C-22,-82 -18,-92 -10,-97M21,-70C22,-82 18,-92 10,-97',kmR,1.8),
   /* mnich */()=>EL(0,-78,18,20,sk,kmO(2.8))+EL(-18.6,-76,3.4,6,sk,kmO(2))+EL(18.6,-76,3.4,6,sk,kmO(2))+L('M-5,-62v5M5,-62v5','#b98a62',2)+L('M-17,-70C-19,-84 -12,-95 -2,-97',kmR,1.8),
   /* długie włosy */()=>P('M-18,-60C-24,-78 -18,-98 0,-99C18,-98 24,-78 18,-60C20,-40 16,-24 12,-14C6,-8 -6,-8 -12,-14C-16,-24 -20,-40 -18,-60Z','#201a44',kmO(2.8))+R(-13,-46,26,6,'#f2dfae',`rx="2" ${kmO(1.8)}`)+P('M-2,-99C-12,-112 4,-116 4,-106C14,-112 14,-98 2,-98Z','#e07a86',kmO(1.8))+L('M-8,-90C-12,-74 -8,-60 -10,-24M0,-92V-20M8,-90C12,-74 8,-60 10,-24','#4c4488',1.8)+L('M-20,-68C-22,-82 -16,-94 -8,-97',kmR,1.8)][t]();
 return G(`translate(${x},${y}) scale(${fl?-s:s},${s})`,(up?'':low(-1)+low(1))+body+(h?G(h,G0):G0)+(up?arm(-1,t%2)+(t===2?'':arm(1,!(t%2))):'')+(up&&t===2?P('M17,-52C32,-50 44,-38 44,-24C38,-12 22,-10 8,-12L6,-24C14,-26 20,-30 18,-38Z',gh(d,c),kmO(2.8))+P('M8,-12L6,-24L0,-24L1,-13Z',w,kmO(1.8))+EL(-4,-18,5.4,5,'#e9c9a4',kmO(2.2)):''))};
/* bóg przecięty krawędzią: lewa połowa siedzi na lampionie z Uzume, prawa na łące przed grotą, bo w zagadce te dwa obrazki leżą obok siebie. Musi wyglądać na obu tak samo, więc się nie rusza */
const kamiP=(e,fan)=>kami(e,404,1.12,'#3a5fc0',3,fan);
/* Uzume tańczy na odwróconej kadzi: rozwiane włosy i rękawy, twarz jak maska, bez uśmiechu. Dłoń z wachlarzem w (251,205), dłoń z gałązką w (108,97) */
const uzume=fan=>{const o=(q=3.4)=>`stroke="${jK}" stroke-width="${q}" stroke-linejoin="round"`,W='#fff6e6',Rr=gv('#f0452e','#b81f3a'),Ww=gv('#fffaf0','#f0d9c0');
 return P('M74,336L94,286H208L228,336Z',gv('#c0602e','#7a2f22'),o(4))+rep(6,i=>L(`M${108+i*17},294L${102+i*20},333`,'#5e2218',2.4))+L('M84,312Q151,328 218,312',jK,9)+L('M84,312Q151,328 218,312',jG,5)+EL(151,286,58,10,'#e8954a',o(4))
 /* włosy lecą za nią */
 +P('M150,128C128,122 112,138 112,160C112,186 92,200 78,226C68,246 72,266 56,284C80,282 94,266 98,246C100,262 94,276 86,290C108,280 118,258 120,236C126,214 136,196 140,176Z','#1c1640',o(3))+L('M128,146C120,176 100,198 90,226M134,160C126,190 112,214 104,240','#5a4c9c',2.2)
 /* gałązka bambusa sasa */
 +L('M112,104C104,80 92,56 74,30',jK,6)+L('M112,104C104,80 92,56 74,30','#5a9a3c',2.8)+[[74,30,-22],[78,38,-78],[80,42,22],[85,52,-70],[88,58,34],[94,70,-62],[97,76,42],[72,26,24]].map(([x,y,a])=>G(`translate(${x},${y}) rotate(${a})`,P('M0,0C7,-10 6,-26 0,-44C-6,-26 -7,-10 0,0Z','#2f9a58',o(2))+L('M0,-4V-34','#bfe89a',1.2))).join('')
 /* noga tupie w kadź */
 +P('M168,262C176,270 178,278 176,286L186,290C180,296 164,296 158,290C160,280 158,272 152,266Z','#fbe3c8',o(2.8))
 /* dolna szata wiruje */
 +P('M128,210C112,232 96,252 92,280C104,272 112,278 118,288C126,276 136,276 144,286C150,274 160,270 170,276C182,280 198,272 214,280C208,254 190,232 176,210Z',Rr,o())+P('M132,212C122,236 112,256 110,276C116,274 120,280 122,286C130,268 142,240 148,214ZM160,214C166,236 178,256 196,272C200,274 206,276 210,278C202,254 188,234 174,212Z','#fff0dc','opacity=".9"')+L('M150,216C148,240 146,262 146,282M140,216C132,242 124,262 122,284M166,216C172,240 184,260 200,274',jK,1.9,'opacity=".6"')
 /* prawy rękaw z wachlarzem: długi, zawinięty podmuchem */
 +P('M160,168C188,170 220,186 252,196L250,212C244,214 238,215 232,216C240,238 236,262 218,284C222,258 206,250 196,232C186,222 174,214 160,208Z',Ww,o())+P('M232,216C240,238 236,262 218,284C220,270 216,260 210,252C222,242 226,230 224,216Z',Rr,o(2.6))+L('M178,186C200,196 222,204 244,206M186,210C196,214 206,218 214,220',jK,1.8,'opacity=".55"')+rep(3,i=>C(194+i*15,197+i*4.4,3.4,jV))
 /* lewy rękaw z gałązką */
 +P('M146,172C128,154 116,130 112,106L100,108C88,128 74,140 58,146C70,166 92,172 104,164C112,182 124,196 140,204Z',Ww,o())+P('M100,108C88,128 74,140 58,146C64,156 72,162 80,166C92,152 100,132 104,112Z',Rr,o(2.6))+L('M110,124C116,146 128,166 144,184',jK,1.8,'opacity=".55"')+[[112,142],[121,158],[132,173]].map(([x,y])=>C(x,y,3.4,jV)).join('')
 /* tułów, pas i skrzyżowane poły */
 +P('M130,208C126,190 130,172 142,162H162C174,172 178,190 174,208Z',Ww,o())+P('M142,162L166,206H152L134,176ZM162,162L148,186L142,176L152,160Z',Rr,o(2.2))+R(127,200,51,14,jG,`${o(3)} rx="2"`)+L('M127,207H178',jK,1.8)+L('M136,214C128,228 118,234 106,234M141,214C140,230 134,244 124,250',jV,4)
 /* sznur z liści przewiązany przez ramię */
 +L('M140,166C146,182 158,196 172,204','#2c8a3a',4)+rep(5,i=>EL(143+i*6.6,172+i*7,5,2.8,'#6ed272',`${o(1.4)} transform="rotate(${i%2?70:10} ${143+i*6.6} ${172+i*7})"`))
 /* głowa bokiem, uniesiona ku wachlarzowi */
 +G('rotate(-10 156 140)',P('M146,160L144,170H164L163,158Z','#fbe3c8',o(2.4))+P('M140,140C138,124 148,114 160,115C168,116 172,122 172,130L176,138L172,140C172,146 170,152 164,156C158,159 150,158 146,154Z',W,o(2.6))+L('M159,133q5,3 10,-.6',jK,2.2)+L('M159,126q5,-3 9,-1',jK,1.6,'opacity=".6"')+L('M167,148h4',jV,3)+P('M148,160C134,154 128,136 134,122C140,108 158,104 170,112C174,115 175,119 174,122C164,118 156,122 154,132C153,142 152,152 148,160Z','#1c1640',o(2.6))+P('M140,112C132,100 146,92 152,102C160,92 172,100 164,111C156,107 148,107 140,112Z','#1c1640',o(2.4))
  +rep(6,i=>{const a=(200+i*26)*Math.PI/180;return EL((157+Math.cos(a)*18).toFixed(1),(126+Math.sin(a)*15).toFixed(1),5,2.6,i%2?'#6ed272':'#2c8a3a',`${o(1.3)} transform="rotate(${i*34} ${(157+Math.cos(a)*18).toFixed(1)} ${(126+Math.sin(a)*15).toFixed(1)})"`)}))
 +(fan?goldF(...SF,SR[2],1):G(`translate(${SF})`,P(fanP(SR[2]),'#fff0cc','opacity=".45"')+P(fanP(SR[2]),'none',`stroke="${jK}" stroke-width="4.5" stroke-dasharray="12 10"`)))
 +P('M244,200C250,196 258,198 259,204C260,210 254,214 248,213C242,212 240,204 244,200Z',W,o(2.6))+L('M248,206q5,1 9,0',jK,1.6)+P('M102,100C106,93 114,93 116,98C118,104 112,110 106,108C102,106 100,104 102,100Z',W,o(2.6))};
/* Amaterasu wychodzi z groty: stoi w swoim świetle, więc szaty mają złoty brzeg; włosy do pasa, na głowie słoneczny diadem, oczy spuszczone */
const amat=()=>{const o=(q=3)=>`stroke="${jK}" stroke-width="${q}" stroke-linejoin="round"`;
 return C(200,206,170,'url(#glow)')+ros('j',200,206,112,jV,.5,2)+rep(24,i=>G(`rotate(${i*15} 200 200)`,P(i%2?'M197,122L200,86L203,122Z':'M195.4,122L200,66L204.6,122Z',i%2?'#fff2b0':jG)))+C(200,200,74,'#fff6d0','opacity=".85"')+C(200,200,74,'none',`stroke="${jG}" stroke-width="3"`)
 +G('translate(200,346) scale(.9) translate(-200,-346)',/* włosy za plecami */
 P('M200,150C174,150 166,172 168,196C170,232 158,268 156,304H244C242,268 230,232 232,196C234,172 226,150 200,150Z','#1c1640',o())
 /* płaszcz spływa na ziemię, rękawy jak skrzydła */
 +P('M178,222C156,232 138,258 122,296C118,308 112,318 106,326C126,332 146,330 160,322L150,346H250L240,322C254,330 274,332 294,326C288,318 282,308 278,296C262,258 244,232 222,222Z',gv('#fffaf0','#ffe2a6','#f7b04c'),o(3.4))
 +P('M106,326C126,332 146,330 160,322L166,306C148,314 128,316 114,312ZM294,326C274,332 254,330 240,322L234,306C252,314 272,316 286,312Z',jV,o(2.4))+L('M164,250C156,276 152,300 152,318M236,250C244,276 248,300 248,318M142,268C134,286 128,298 122,308M258,268C266,286 272,298 278,308',jK,2,'opacity=".45"')
 +P('M184,222L200,250L216,222L226,240C230,276 234,316 238,346H162C166,316 170,276 174,240Z',gv('#e8432e','#a81c3c'),o(2.8))+P('M182,221L200,254L218,221L211,218L200,238L189,218Z','#fff6e6',o(2.2))+R(172,264,56,13,jG,`${o(2.6)} rx="2"`)+L('M172,270.5H228',jK,1.6)+L('M190,280C188,304 184,326 182,344M210,280C212,304 216,326 218,344',jK,2,'opacity=".5"')
 /* sznur paciorków z klejnotem w kształcie przecinka */
 +rep(9,i=>{const t=(i-4)/4;return C((200+t*15).toFixed(1),(243-t*t*17).toFixed(1),2.3,i%2?'#3fb48c':'#f4ead0',o(1.2))})+P('M197,246C203,244 206,250 203,254C201,258 196,258 195,255C199,255 199,250 197,246Z','#2fa57a',o(1.6))
 /* twarz */
 +P('M193,212V224Q200,230 207,224V212Z','#fbe3c8',o(2))+P('M200,164C186,164 181,176 182,190C183,204 191,216 200,218C209,216 217,204 218,190C219,176 214,164 200,164Z','#fff6e8',o(2.6))
 +L('M187,193q5,3.4 9.6,0M203.4,193q5,3.4 9.6,0',jK,2.2)+L('M187,186q4,-2.6 8.6,-1M204.4,185q4.6,-1.6 8.6,1',jK,1.5,'opacity=".55"')+L('M200,195l-1.6,6.4h2.8','#c08a6a',1.5)+L('M196.4,208.4h7.2',jV,3)
 +P('M200,160C180,160 176,180 178,204C182,196 184,180 196,172C198,170 202,170 204,172C216,180 218,196 222,204C224,180 220,160 200,160Z','#1c1640',o(2.4))+L('M178,204C176,226 172,244 170,262M222,204C224,226 228,244 230,262','#1c1640',6)
 /* diadem */
 +P('M178,166C190,158 210,158 222,166L220,172C208,165 192,165 180,172Z',jG,o(2.2))+C(200,150,9,'#ffe88a',o(2.2))+C(200,150,4.6,jV)+[[184,158,-24],[216,158,24],[191,154,-10],[209,154,10]].map(([x,y,a])=>G(`translate(${x},${y}) rotate(${a})`,P('M-3,4L0,-12L3,4Z',jG,o(1.6)))).join('')+[[180,176],[220,176]].map(([x,y])=>L(`M${x},${y}q${x<200?-3:3},8 0,16`,jG,2.2)+C(x,y+18,2.4,jV)).join(''))};
/* ta sama Amaterasu siedzi po ciemku w grocie, w tej samej pozie co wędrowiec (zjU): ziemia na y=300, patrzy w prawo */
const amaU=(kat=0)=>{const o=(q=5)=>`stroke="${jK}" stroke-width="${q}" stroke-linejoin="round"`;
 return P('M96,98C58,92 34,118 32,156C30,196 18,232 -6,260C-24,282 -48,294 -74,302C-40,314 10,314 40,304C64,268 74,220 84,186Z','#1c1640',o())+L('M46,140C42,196 28,240 -4,272M58,176C54,224 40,262 18,290','#4a3f86',4)
 +P('M58,202C36,222 20,256 12,288L6,304H216C228,304 234,296 228,282C221,256 209,230 194,212C181,198 166,196 153,206C141,214 129,220 119,222L108,200Z',gv('#fffaf0','#ffe2a6','#f3a848'),o())
 +P('M6,304L12,286C80,298 160,298 228,283C233,296 227,304 216,304Z',jV,o(4))+L('M150,220C152,246 156,268 164,286M178,212C194,238 202,262 206,282M52,252C80,268 110,280 132,286',jK,3.4,'opacity=".4"')
 +rep(3,i=>G(`translate(${[60,112,190][i]},${[284,268,250][i]}) scale(.5)`,ros('j',0,0,34,'#e8932e',.9,3)))
 +`<g class="gl">${G(`rotate(${kat} 80 196)`,P('M84,176V206Q98,216 112,204V176Z','#fbe3c8',o(3.4))
  +P('M104,110C82,110 74,130 75,150C76,170 89,184 104,187C119,184 128,168 129,150C130,130 124,110 104,110Z','#fff6e8',o(4))
  +L('M82,150q9,7 18,.6M108,150q6,5 12,.4',jK,3.8)+L('M82,140q8,-5 16,-1.6M107,138q7,-3.6 12,.6',jK,2.4,'opacity=".55"')+L('M106,150l3,10q-2,3 -6,2','#c08a6a',2.6)+L('M99,171.5h9',jV,4.4)+EL(84,163,6,3.6,'#f7a69c','opacity=".6"')+EL(121,163,4.4,3.2,'#f7a69c','opacity=".6"')
  +P('M100,100C70,98 52,122 52,154C52,184 48,206 38,226C56,228 72,220 78,206C82,188 76,168 80,152C83,134 92,124 108,120C122,122 130,134 133,152C139,126 128,102 100,100Z','#1c1640',o(4))+L('M98,106C80,108 66,126 64,150M88,112C76,120 70,136 70,154','#4a3f86',3)
  +L('M60,128C78,108 112,104 134,126',jK,10)+L('M60,128C78,108 112,104 134,126',jG,5.6)+rep(5,i=>G(`rotate(${-52+i*24} 97 122)`,P(`M91,106L97,${i%2?84:78}L103,106Z`,jG,o(3))))+C(97,104,10.5,jV,o(3.2))+C(97,104,4.4,jG)+L('M134,126l10,14m-8,-10l2,18',jG,3.4))}</g>`
 +P('M50,206L82,232L112,200L120,214L88,252L40,226Z',jV,o(4))
 +P('M46,214C32,236 34,264 58,272C92,278 126,262 146,240C146,256 148,270 156,280C172,258 180,228 172,196C152,200 128,214 106,232C94,238 84,228 82,214Z',gv('#fffdf6','#ffe6b4'),o())+P('M146,240C146,256 148,270 156,280C172,258 180,228 172,196L160,199C164,224 158,242 146,240Z',jV,o(3.4))+L('M58,226C54,244 60,254 74,258M118,240C130,232 142,224 150,214',jK,3,'opacity=".4"')};
