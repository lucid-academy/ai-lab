/* ================= MANDALA 8: Sieć Indry ================= */
const A8={n:'#180a56',v:'#2a18a8',v2:'#6a2ee6',l:'#c8a6ff',c:'#2fe0f2',c2:'#1277dc',m:'#ff4db4',m2:'#b5148c',g:'#ffd23c',w:'#ffffff',d:'#0b0432',p:'#f0faff'};
const F8={m:gv('#ffb0ea','#ff3a9f','#a5108f'),c:gv('#aefff4','#1fc6f2','#1c4fd8'),ml:gv('#ffe6f8','#ff86cf'),cl:gv('#e6fffb','#5fe6f5'),l:gv('#e6d0ff','#a06aff','#5a22e0'),g:gv('#fff6a0','#ffc52e','#ff8126'),t:gu(290,'#5a22e8','#2f1fd0','#1a1090'),p1:ga(142,160,'#1a0c60','#3a1fc8'),p2:ga(88,142,'#8a24e0','#e02fb0'),p3:gu(90,'#7a2af0','#1a0c60')};
const k8=(w=2)=>sk1(A8.d,w);
const pearl=(x,y,r,c=A8.p)=>C(x.toFixed(1),y.toFixed(1),r.toFixed(1),c,k8(Math.max(.7,r*.2)))+C((x-r*.3).toFixed(1),(y-r*.35).toFixed(1),(r*.3).toFixed(1),A8.w);
/* mały klejnot: ośmiokąt z fasetami */
const jew=(r,a,b,c)=>P(cog8(r),a,k8(Math.max(1,r*.09)))+rot(8,i=>P(`M0,0 L${(-r*.3827).toFixed(1)},${(-r*.9239).toFixed(1)} L${(r*.3827).toFixed(1)},${(-r*.9239).toFixed(1)}Z`,i%2?gv(b,a):gv(a,c)))+P(cog8(r*.55),gd(a,c),`stroke="#fff" stroke-width="${Math.max(.6,r*.05)}" stroke-opacity=".6"`)+C(-r*.2,-r*.24,r*.12,A8.w);
const cog8=r=>'M'+[0,1,2,3,4,5,6,7].map(i=>pm(r,i*45+22.5).map(x=>x.toFixed(1)).join(',')).join('L')+'Z';
const JC=[[A8.c,'#d2fffb','#1260e0'],[A8.m,'#ffd0f0','#b00f8f'],[A8.g,'#fffbd0','#ff7a1f'],['#a56bff','#ecdcff','#4a1fd8']];
const dusk=(cx,cy,k)=>R(0,0,400,400,gx(cx,cy,430*k,'#ffc46a','#ff6f6a','#f0359a','#a826d8','#4f26d8','#1c1090'));
/* oczka sieci: nitki lekko obwisłe, w węzłach klejnociki */
const mesh8=(dx,dy,ox,oy,w,r,skip=()=>0)=>{let a='',b='';for(let j=-1;j<Math.ceil(400/dy)+2;j++)for(let i=-1;i<Math.ceil(400/dx)+2;i++){const x=ox+i*dx+(j&1?dx/2:0),y=oy+j*dy;a+=[-1,1].map(s=>`M${x.toFixed(1)},${y.toFixed(1)} Q${(x+s*dx*.2).toFixed(1)},${(y+dy*.62).toFixed(1)} ${(x+s*dx/2).toFixed(1)},${(y+dy).toFixed(1)} `).join('');if(!skip(x,y))b+=r>9?G(`translate(${x.toFixed(1)},${y.toFixed(1)})`,jew(r,...JC[((i*3+j)%4+4)%4])):pearl(x,y,r,JC[((i*3+j)%4+4)%4][0])}return L(a,'#b9a6ff',w,'opacity=".75"')+b};
const cord8=(y,r,s)=>L(`M-4,${y} H404`,A8.d,r*.9)+L(`M-4,${y} H404`,A8.g,r*.5)+rep(Math.round(400/s),i=>pearl((i+.5)*s,y,r));
/* ćwiartki: 0 lewa górna, 1 prawa górna, 2 lewa dolna, 3 prawa dolna; Q mówi, które widać, więc rysujemy tylko je */
const KQ=[315,45,225,135],inQ=(a,Q,m)=>Q.some(q=>Math.abs(((a-KQ[q])%360+540)%360-180)<=45+m);
const rq=(Q,n,fn,o=0,m=12)=>rep(n,i=>{const a=i*360/n+o;return inQ(a,Q,m)?`<g transform="rotate(${+a.toFixed(2)})">${fn(i)}</g>`:''});
/* mandala z naszyjnikiem z pereł na okręgu r=150; z = lotos w środku jeszcze zamknięty */
const man8=(Q,z)=>R(-200,-200,400,400,F8.t)+rq(Q,24,()=>L('M0,-196 V-290',A8.v2,3))+rq(Q,24,i=>P(petal(160,205,20),i%2?F8.m:F8.c,k8(1.4))+P(petal(166,196,10),i%2?F8.ml:F8.cl))+C(0,0,160,F8.p1,k8(2))+C(0,0,158,'none',sk1(A8.g,1.4))+C(0,0,142,F8.p2,k8(1.6))+C(0,0,140,'none',sk1(A8.g,1.2))
 +rq(Q,12,i=>G('translate(0,-114)',jew(20,...JC[i%3])))+rq(Q,12,()=>pearl(0,-128,3.4,A8.g)+pearl(0,-98,2.6),15)+C(0,0,90,F8.p3,k8(1.6))+rq(Q,12,i=>P(petal(28,88,30),i%2?F8.m:F8.c,k8(1.4))+P(petal(36,78,16),i%2?F8.ml:F8.cl),0,34)
 +(z?rq(Q,12,()=>P(petal(20,52,15),F8.l,k8(1.2)),15,34)+C(0,0,26,A8.g,k8(1.6))+jew(19,...JC[3]):'')
 +C(0,0,150,'none',sk1(A8.d,3.6))+C(0,0,150,'none',sk1(A8.g,2))+rq(Q,48,()=>pearl(0,-150,4),3.75);
/* ta sama mandala, tylko narysowana kredą i jeszcze niepomalowana */
const szk8=(Q,z)=>R(-200,-200,400,400,'#1b1268')+`<g fill="none" stroke="#8d7df0" stroke-width="1.3" stroke-linejoin="round">${rq(Q,24,()=>`<path d="M0,-207V-290"/><path d="${petal(160,205,20)}"/>`)}${[160,142,90].map(r=>`<circle r="${r}"/>`).join('')}${rq(Q,12,()=>`<path transform="translate(0,-114)" d="${cog8(20)}${cog8(11)}"/>`)}${rq(Q,12,()=>`<path d="${petal(28,88,30)}"/>`,0,34)}${z?rq(Q,12,()=>`<path fill="#1b1268" d="${petal(20,52,15)}"/>`,15,34)+'<circle r="26" fill="#1b1268"/>':''}</g>`;
/* klejnot: kwadrat ze ściętymi rogami, w tafli widać całą planszę odbitą jak w lustrze; d = ile odbić w głąb, z = kafel sam jest odbiciem */
const T8={x:84,y:78,k:.3},O8='M92,48 H319.6 L357.6,86 V313.6 L319.6,351.6 H92 L54,313.6 V86Z',og8=(k,s)=>G(`scale(${k}) translate(-205.8,-199.8)`,s);
const quad8=(a,b,c,d,f,o=1)=>P(`M${a}L${b}L${c}L${d}Z`,f,`opacity="${o}" ${k8(1.6)}`);
function gem8(d,z){const a=T8.x,b=T8.y,s=243.6,p=[[a,b],[a+s,b],[a+s,b+s],[a,b+s]],x0=54,y0=48,x1=357.6,y1=351.6,c=38;
 return P(O8,A8.c2,k8(6))
 +quad8(p[0],p[1],[x1-c,y0],[x0+c,y0],gh('#f0ffff','#9df7ff'))+quad8(p[1],p[2],[x1,y1-c],[x1,y0+c],gv('#4fdcff','#2f7bf5'))+quad8(p[2],p[3],[x0+c,y1],[x1-c,y1],gh('#3a3fe8','#1f6cf0'))+quad8(p[3],p[0],[x0,y0+c],[x0,y1-c],gv('#b0fff2','#3fb4ff'))
 +[[p[0],[x0+c,y0],[x0,y0+c],gd('#ffe6fa','#ff8adf')],[p[1],[x1,y0+c],[x1-c,y0],gd('#ff8ae0','#ff3fae')],[p[2],[x1-c,y1],[x1,y1-c],gd('#b02ff0','#5a1fd0')],[p[3],[x0,y1-c],[x0+c,y1],gd('#e070ff','#8a34f0')]].map(([q,r,t,f])=>P(`M${q}L${r}L${t}Z`,f,k8(1.6))).join('')
 +(d>0?`<svg x="${a}" y="${b}" width="${s}" height="${s}" viewBox="0 0 812 812">${mini(d,z)}</svg>`:R(a,b,s,s,A8.v)+G(`translate(${a+s/2},${b+s/2})`,rot(8,i=>P(petal(10,110,40),i%2?F8.m:F8.c,k8(3)))+C(0,0,20,A8.g,k8(3))))
 +R(a,b,s,s,'none',k8(3))+(d>0?P(`M${a},${b+s*.36} L${a+s*.36},${b} H${a+s*.5} L${a},${b+s*.5}Z M${a},${b+s*.58} L${a+s*.58},${b} H${a+s*.62} L${a},${b+s*.62}Z`,'#fff','opacity=".13"')+star(x0+c-6,y0+22,13,A8.w)+star(x1-24,y1-c-4,9,A8.w):'')
 +(S.f.k?bead(205.8,199.8,d>0?8:16):'')}
/* oprawa w środku otwartej mandali (jednostki mandali, klejnot w skali .3) */
const opr8=(f,d,z)=>C(0,0,63,A8.n,k8(2.4))+C(0,0,60,'none',sk1(A8.g,1.8))+rot(4,()=>rep(5,i=>G(`rotate(${(i-2)*11})`,pearl(0,-54.6,i===2?3.2:2.2,i===2?A8.g:A8.p))))
 +og8(.3,P(O8,A8.n,sk1(A8.d,30))+P(O8,A8.n,sk1(A8.g,19))+(f.os?gem8(d,z):P(O8,'#130850',sk1('#fff0b8',3))+G('translate(205.8,199.8)',rot(8,()=>L(petal(14,118,44),'#6a4be0',3))+C(0,0,14,'none',sk1('#6a4be0',3))))+G('translate(205.8,199.8)',rot(4,()=>P('M-26,-202 H26 L15,-172 H-15Z',A8.g,k8(5)),45)));
const obie8=(Q,a,b)=>{const K=Q.filter(q=>q===1||q===2),Z=Q.filter(q=>q===0||q===3);return !Z.length?a(K):!K.length?b(Z):b(Z)+`<g clip-path="url(#k8a)">${a(K)}</g>`};
const mnd8=(f,Q,d,z)=>obie8(Q,q=>man8(q,!f.k),q=>szk8(q,!f.k))+(f.k?opr8(f,d,z):'');
/* najgłębsze odbicie: klejnot z czterema klejnocikami, już bez dalszych odbić */
const gemS=P(O8,A8.c2,k8(8))+P('M92,48 H319.6 L327.6,78 H84Z','#d0fbff')+P('M54,86 L84,78 V321.6 L54,313.6Z','#7ae6ff')+P('M357.6,86 L327.6,78 V321.6 L357.6,313.6Z','#3fa8f8')+R(84,78,243.6,243.6,A8.v,k8(5))+[0,1,2,3].map(i=>{const x=145+i%2*121.8,y=139+(i>>1)*121.8;return C(x,y,53,A8.n,sk1(A8.g,6))+R(x-33,y-33,66,66,A8.c,k8(5))+P(`M${x-33},${y-33}h66l-14,14h-38v38l-14,14Z`,'#d0fbff')}).join('')+C(205.8,199.8,17,'#fff3c4');
/* mały i prostszy rysunek tej samej mandali do odbić */
const mal8=(f,Q,d,z)=>obie8(Q,q=>R(-200,-200,400,400,A8.v)+rq(q,24,i=>P(petal(160,205,20),i%2?A8.m:A8.c,k8(2)))+C(0,0,160,A8.n)+C(0,0,150,'none',sk1(A8.g,4))+C(0,0,142,A8.v2)+rq(q,12,i=>G('translate(0,-114)',P(cog8(20),JC[i%3][0],k8(2.4))))+C(0,0,90,A8.n)+rq(q,12,i=>P(petal(28,88,30),i%2?A8.m:A8.c,k8(2)),0,34),
 q=>R(-200,-200,400,400,'#1b1268')+`<g fill="none" stroke="#8d7df0" stroke-width="2.6">${[160,142,90].map(r=>`<circle r="${r}"/>`).join('')}${rq(q,12,()=>`<path d="${petal(28,88,30)}"/><path transform="translate(0,-114)" d="${cog8(20)}"/>`,0,34)}</g>`)
 +C(0,0,63,A8.n)+C(0,0,60,'none',sk1(A8.g,3))+og8(.3,P(O8,'#130850',sk1(A8.g,18))+(f.os?d>0?gem8(d,z):gemS:''));
const bg8=R(0,0,400,400,'#1a1060');
/* co widać na kaflu v, gdy ogląda się go w klejnocie */
const kaf8=(v,d,z)=>{if(v.slice(-1)==='z')return G('matrix(-1,0,0,1,400,0)',kaf8(v.slice(0,-1),d,1));const f=S.f,q=v.slice(0,3)==='i_q'?+v[3]:-1;
 if(v==='i_gem')return bg8+(f.k?'':tailArt())+gem8(d-1);if(v==='i_knt')return knot8(f)+(f.gem?'':tailArt()+gem8(d-1));
 if(!f.k||!w8(v)||w8(v)==='n')return V[v].draw(f,{});
 return q>=0?ZQ(q,mal8(f,[q],d-1,z)):v==='i_mce'?G('translate(205.8,199.8) scale(3.3333)',mal8(f,[0,1,2,3],d-1,z)):mid(mal8(f,[0,1,2,3],d-1,z))};
const ZQ=(q,s)=>G(`translate(${q%2?0:400},${q>1?0:400}) scale(2)`,s);
/* plansza jako obrazek 812×812 i jej lustrzane odbicie */
const pla8=d=>R(0,0,812,812,'#0d0740')+[0,1,2,3].map(k=>{const t=at(k);return `<svg x="${k%2*412}" y="${(k>>1)*412}" width="400" height="400" viewBox="0 0 400 400">${t?kaf8(t.view,d):R(0,0,400,400,'#1a1060')+ros('g',200,200,160,'#8d7df0',.45,2.4)}</svg>`}).join('');
const mini=(d,z)=>z?pla8(d):G('matrix(-1,0,0,1,812,0)',pla8(d));
/* nitka przy klejnocie: wchodzi z prawej na wysokości 300 i dochodzi do odbicia, które zaczyna się z prawej strony */
const tail8=[...bez([404,300],[388,300],[383,268],[383,216],24),...bez([383,216],[383,150],[372,108],[T8.x+243.6,T8.y+30],26).slice(1)];
const tailP=(()=>{const o=[];let s=0,nx=14;const T=tail8.reduce((a,p,i)=>i?a+Math.hypot(p[0]-tail8[i-1][0],p[1]-tail8[i-1][1]):0,0);for(let i=1;i<tail8.length;i++){const[a,b]=[tail8[i-1],tail8[i]],l=Math.hypot(b[0]-a[0],b[1]-a[1]);while(nx<=s+l){const u=(nx-s)/l,k=.3**(nx/T);o.push([a[0]+(b[0]-a[0])*u,a[1]+(b[1]-a[1])*u,8*k]);nx+=40*k}s+=l}return o})();
const tailArt=()=>L(pth(tail8),A8.d,4.6)+L(pth(tail8),A8.g,2.6)+tailP.map(([x,y,r])=>pearl(x,y,r)).join('');
const knot8=f=>dusk(200,520,2.4)+L('M-20,-20 L120,110 M420,-20 L280,110 M-20,420 L120,290 M420,420 L280,290',A8.d,9)+L('M-20,-20 L120,110 M420,-20 L280,110 M-20,420 L120,290 M420,420 L280,290','#b9a6ff',5)+[[30,30],[370,30],[30,370],[370,370]].map(([x,y],i)=>G(`translate(${x},${y})`,jew(17,...JC[i]))).join('')+(f.gem?C(206,200,122,'none',sk1(A8.d,15))+C(206,200,122,'none',sk1(A8.g,10))+C(206,200,122,'none','stroke="#fff6d0" stroke-width="2"')+[45,135,225,315].map(a=>G(`translate(206,200) rotate(${a}) translate(0,-122)`,P('M-12,-12 H12 L7,22 H-7Z',A8.g,k8(3)))).join('')+G('translate(206,200)',rot(12,()=>L(petal(12,84,24),'#ffd8a8',2)),'opacity=".7"'):'');
/* każdy widok ma lustrzaną wersję z literą z na końcu nazwy */
const lus=v=>v.slice(-1)==='z'?v.slice(0,-1):v+'z';
const def8=(v,o)=>{V[v]=o;const q=h=>({...h,r:[400-h.r[0]-h.r[2],h.r[1],h.r[2],h.r[3]],...(h.to?{to:lus(h.to)}:{})});V[v+'z']={name:'odbicie: '+o.name,draw:f=>G('matrix(-1,0,0,1,400,0)',o.draw(f,1)),...(o.out?{out:lus(o.out)}:{}),...(o.hs?{hs:f=>val(o.hs,f).map(q)}:{})}};
def8('i_net',{name:'sieć z klejnotami',draw:f=>dusk(200,430,1)+mesh8(50,40,0,0,1.3,3.6,(x,y)=>Math.hypot(x-200,y-200)<50)+cord8(80,2.4,12)+cord8(320,2.4,12)+(f.k?'':bead(66,80,5))+(f.gem?C(200,200,37,A8.n)+C(200,200,37,'none',sk1(A8.d,5))+C(200,200,37,'none',sk1(A8.g,3)):C(200,200,56,'url(#glow)','opacity=".5"')+G('translate(200,200) scale(.3) translate(-206,-200)',gem8(0))),
 hs:[{r:[142,142,116,116],to:'i_knt',n:'duży klejnot'},{r:[60,50,120,60],to:'i_crd',n:'górna nitka pereł'},{r:[220,290,120,60],to:'i_cr2',n:'dolna nitka pereł'}]});
def8('i_knt',{name:'klejnot w węźle sieci',out:'i_net',draw:f=>knot8(f)+(f.gem?'':tailArt()+gem8(2))});
V.i_knt.peel={top:'i_gem',under:'i_knt',set:'gem',if:f=>!f.gem};
const crd8=(y,up)=>dusk(200,up?1150:560,3)+mesh8(166,133,up?-33:66,up?-33:-66,3.4,14)+cord8(y,8,40);
def8('i_crd',{name:'nitka pereł',out:'i_net',draw:f=>crd8(100,1)+(f.k||f.kr?'':bead(20,100,14))});
def8('i_cr2',{name:'nitka pereł',out:'i_net',draw:()=>crd8(300,0)});
def8('i_man',{name:'mandala z naszyjnikiem',draw:(f,z)=>mid(mnd8(f,[0,1,2,3],1,z===1)),hs:f=>[...[0,1,2,3].map(k=>({r:[k%2*200+4,(k>>1)*200+4,192,192],to:'i_q'+k,n:'ćwiartka mandali',sq:1})),...(f.k?[{r:[138.3,140.1,120,120],to:'i_mce',n:'środek mandali',sq:1}]:[])]});
for(let k=0;k<4;k++)def8('i_q'+k,{name:k===1||k===2?'pomalowana ćwiartka mandali':'niepomalowana ćwiartka mandali',out:'i_man',draw:(f,z)=>ZQ(k,mnd8(f,[k],1,z===1))});
/* cztery odbicia w tafli klejnotu; s = pole planszy, które widać w danym miejscu */
const hs8=(x,own)=>[0,1,2,3].map(k=>({r:[x+(k%2)*123.6,T8.y+(k>>1)*123.6,120,120],n:'odbicie pola '+((k^1)+1),sq:1,s:k^1,act:t=>copy8(t,k,x),if:()=>{const t=at(k^1);return t&&(own||t.view!=='i_gem')}}));
def8('i_mce',{name:'środek mandali',out:'i_man',draw:(f,z)=>G('translate(205.8,199.8) scale(3.3333)',mnd8(f,[0,1,2,3],/* kilka klejnotów naraz: płytsze odbicia, bo rysunek rośnie wykładniczo */S.t.filter(t=>/^i_mce/.test(t.view)).length>1?1:2,z===1)),hs:f=>f.os?hs8(T8.x,1):[]});
V.i_mcez.hs=f=>f.os?hs8(400-T8.x-243.6,1):[];
V.i_gem={cut:1,name:'klejnot',draw:f=>(f.k?'':tailArt())+gem8(2),hs:()=>hs8(T8.x)};
const w8=v=>/^i_(man|q|mce)/.test(v)?'m':/^i_(net|knt|crd|cr2)/.test(v)?'n':'',c8=w=>S.t.filter(t=>w8(t.view)===w);
/* zwykłe i odbite mandale na planszy */
const zw8=()=>c8('m').filter(t=>t.view.slice(-1)!=='z'),od8=()=>c8('m').filter(t=>t.view.slice(-1)==='z');
/* odbicie wychodzi z klejnotu na wolne pole, dalej odwrócone jak w lustrze */
async function copy8(t,k,X){const o=at(k^1),s=free()[0];if(!o||s==null)return shake(t);sfx('chime');unlink();const n=mk(lus(o.view),s);n.el.classList.add('top');const c=q=>[q%2*412+200,(q>>1)*412+200],[gx,gy]=c(t.slot),[x,y]=c(s),fx=gx-200+X+(k%2*412+200)*.3,fy=gy-200+T8.y+((k>>1)*412+200)*.3;await anim(n.el,[{transform:`translate(${(fx-x)/4}%,${(fy-y)/4}%) scale(.3)`,opacity:.4},{transform:'none',opacity:1}],850);n.el.getAnimations().forEach(a=>a.cancel());n.el.classList.remove('top')}
const port8={i_crd:{l:100,r:100},i_crdz:{l:100,r:100},i_cr2:{l:300,r:300},i_cr2z:{l:300,r:300},i_q1:{l:100,b:300},i_q1z:{r:100,b:100},i_q2:{t:100,r:300},i_q2z:{t:300,l:300},i_gem:{r:300}};
const set8=()=>{const f=S.f;S.t.forEach(t=>(/^i_(gem|knt)$/.test(t.view)||f.os&&w8(t.view)==='m')&&paint(t));if(f.k)return;[[0,1,'h'],[2,3,'h'],[0,2,'v'],[1,3,'v']].forEach(([a,b,d])=>{const p=at(a)&&port8[at(a).view],q=at(b)&&port8[at(b).view];if(!p||!q)return;const u=d==='h'?p.r:p.b,w=d==='h'?q.l:q.t;if(!u||u!==w)return;const[x,y]=bp(b,0,0),g=nsG();g.setAttribute('class','kl');const D=d==='h'?`M${x-GAP-3},${y+u} h${GAP+6}`:`M${x+u},${y-GAP-3} v${GAP+6}`;g.innerHTML=L(D,A8.d,7)+L(D,A8.g,4)})};
const na8=(s,...v)=>at(s)&&v.includes(at(s).view),okA=()=>na8(0,'i_crd','i_crdz')&&na8(1,'i_q1')&&na8(2,'i_gem')&&na8(3,'i_q2z');
const G8=['i_q1z','i_q1','i_q2','i_q2z'],okB=()=>G8.every((v,s)=>na8(s,v));
/* koralik biegnie po nitce w głąb odbicia, a my za nim: odbicie zajmuje miejsce planszy, więc co drugi raz wszystko jest odwrócone */
async function droste(){const e=document.createElement('div');e.id='dro';/* koralik na nitce chowa się na czas, gdy toczy się prawdziwy */S.f.kr=1;e.innerHTML=`<svg viewBox="0 0 812 812" style="transform-origin:${120/8.12}% ${700/8.12}%">${pla8(3)}</svg><svg viewBox="0 0 812 812" style="overflow:visible"><g></g></svg>`;delete S.f.kr;board.append(e);const[A,B]=e.children,g=B.firstChild;g.innerHTML=beadArt(13);
 const x0=at(0).view==='i_crdz'?380:20,ark=[...Array.from({length:61},(_,i)=>{const[x,y]=pm(300,i*3);return[412+x,406+y+(i>30?6:i<30?-6:0),1]}),...tail8.map(([x,y],i)=>[x,412+y,.3**(i/(tail8.length-1))])];
 const put=(x,y,k)=>g.setAttribute('transform',`translate(${x.toFixed(1)},${y.toFixed(1)}) scale(${k.toFixed(3)})`);
 const run=(x,ms)=>{const pts=[...lin(x,100,406,100,30).map(p=>[...p,1]),...ark],len=[0];for(let i=1;i<pts.length;i++)len.push(len[i-1]+Math.hypot(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1])/((pts[i][2]+pts[i-1][2])/2));const T=len.at(-1);
  return new Promise(res=>{const t0=performance.now(),f=n=>{const u=Math.min((n-t0)/ms*FAST,1),q=u*T;let i=1;while(i<pts.length-1&&len[i]<q)i++;const a=pts[i-1],b=pts[i],w=(q-len[i-1])/(len[i]-len[i-1]||1);put(...[0,1,2].map(j=>a[j]+(b[j]-a[j])*w));u<1?requestAnimationFrame(f):res()};requestAnimationFrame(f)})};
 const dive=ms=>new Promise(res=>{const an=A.animate([{transform:'scale(1)'},{transform:`scale(${1/.3})`}],{duration:ms/FAST,easing:'cubic-bezier(.45,0,.55,1)',fill:'forwards'}),f=()=>{const p=an.playState==='finished'?1:(an.effect.getComputedTiming().progress??1),s=1+(1/.3-1)*p,[tx,ty]=tail8.at(-1);put(120+s*(tx-120),700+s*(412+ty-700),.3*s);if(p<1)requestAnimationFrame(f);else{an.cancel();res()}};requestAnimationFrame(f)});
 let n=0;for(const[a,b]of [[3800,1500],[2300,1100]]){await run(n?0:x0,a);sfx('in');await dive(b);sfx('chime');n++;e.style.transform=n%2?'scaleX(-1)':'';put(0,100,1)}
 await run(0,1500);
 /* światło z klejnotu: pod nim plansza wraca, nitka jest już nawinięta, a środek mandali się otwiera */
 const l=document.createElement('div');l.id='bly';l.innerHTML='<i></i>';board.append(l);const o=l.firstChild;sfx('lit');await anim(o,[{transform:'translate(-50%,-50%) scale(0)',opacity:.7},{transform:'translate(-50%,-50%) scale(1)',opacity:1}],900,'ease-in');
 S.f.k=1;e.remove();c8('n').forEach(kill);rr();await anim(o,[{opacity:1},{opacity:0}],1400,'ease-out');l.remove()}
/* ---- wielkie zakończenie: w środku wielkiej mandali siedzą wszystkie poprzednie, jedna w drugiej ---- */
const ras8=async(s,n,vb='-406 -406 812 812')=>{const i=new Image();i.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb}" width="${n}" height="${n}">${DEFS.replace(/^<svg[^>]*>|<\/svg>$/g,'')}${farby(s)}${s}</svg>`);await i.decode();const c=document.createElement('canvas');c.width=c.height=n;c.getContext('2d').drawImage(i,0,0,n,n);return c};
let RS8=null,IM8=null;
/* obrazki powstają po cichu, zanim będą potrzebne */
const prep8=()=>RS8||(RS8=(async()=>{const o=[];try{for(const c of MM().slice(0,-1).reverse()){o.push(await ras8(FULL[c-4](),820));await sleep(120)}
 IM8=o.map(c=>{const m=document.createElement('canvas');m.width=m.height=150;const x=m.getContext('2d');x.arc(75,75,74,0,7);x.clip();x.drawImage(c,0,0,150,150);return m.toDataURL()});o.push(await ras8(FULL[8](),1000));return o}catch(e){IM8=null;return null}})());
async function zjazd8(){const L8=await prep8();RS8=null;if(!L8||matchMedia('(prefers-reduced-motion:reduce)').matches)return null;
 let b0;try{b0=await ras8([0,1,2,3].map(k=>`<svg x="${k%2*406-406}" y="${(k>>1)*406-406}" width="406" height="406" viewBox="0 0 400 400">${V[G8[k]].draw(S.f)}</svg>`).join(''),1000)}catch(e){return null}
 const B=[b0,...L8],O=[12,...MM().slice(0,-1).reverse(),12],n=B.length,N=Math.min(board.clientWidth<500?860:1100,Math.round(board.clientWidth*Math.min(devicePixelRatio||1,2.5))),cv=document.createElement('canvas');cv.id='nur';cv.width=cv.height=N;const x=cv.getContext('2d'),S0=.1827,S1=.262;
 const img=(M,k)=>{const z=Math.max(1,k*Math.SQRT1_2),q=M.width/z,o=(M.width-q)/2,W=k*N/z;x.drawImage(M,o,o,q,q,-W/2,-W/2,W,W)},kolo=(r,c)=>{x.beginPath();x.arc(0,0,r,0,7);if(c){x.fillStyle=c;x.fill()}};
 /* poziom i wypełnia planszę, w jego środku siedzi następny: pierwszy w kwadratowej tafli klejnotu, dalsze w okrągłych ramkach. Rysowanie zaczyna się od najgłębszego poziomu, który zakrywa już całą planszę. fin = ostatni poziom odsłania też rogi */
 const kadr=(u,al=1,fin=0)=>{const i=Math.min(Math.floor(u),n-1),rt=j=>(Math.max(u,1)-Math.max(j,1))*.42;let k=(i?S1:S0)**-(u-i),j=i;while(j>0&&k*(j>1?.466:.5)<(j>1?.7072:.5)){j--;k/=j?S1:S0}
  x.setTransform(1,0,0,1,N/2,N/2);for(let b=1;j<n&&k*N>3;j++,b=0){x.save();x.globalAlpha=b||j>1?1:al;x.rotate(rt(j));if(!b&&j>1){const w=k*N/2;x.globalAlpha=al;kolo(w,'#0c0620');kolo(w*.972,'#f6cf6b');kolo(w*.95,'#0c0620');x.save();kolo(w*.932);x.clip();img(B[j],k);x.restore();if(fin&&j===n-1){x.globalAlpha=fin;img(B[j],k)}}else img(B[j],k);x.restore();k*=j?S1:S0}};
 const leci=(ms,f)=>new Promise(r=>{const t0=performance.now(),g=t=>{const p=Math.min(Math.max((t-t0)/ms*FAST,0),1);f(p);p<1&&cv.isConnected?requestAnimationFrame(g):r()};requestAnimationFrame(g)});
 kadr(0,0);board.append(cv);await anim(cv,[{opacity:0},{opacity:1}],700,'ease');sfx('chime');await leci(900,p=>kadr(0,p));
 const A=.14,tr=t=>t<A?t*t/(2*A*(1-A)):t>1-A?1-(1-t)**2/(2*A*(1-A)):(t-A/2)/(1-A);let w=0;sfx('in');
 await leci(1000*(n-1),p=>{const u=tr(p)*(n-1);kadr(u);if(Math.floor(u+.3)>w){w++;const c=CH[O[w]];[0,2,4].forEach((d,i)=>note(c.base*2*2**(c.sc[d%c.sc.length]/12),i*.09,2,.1,'sine'));noise(.5,260,900,.05)}});
 await leci(600,p=>kadr(n-1,1,p));return cv}
FULL[8]=(ln,d=1)=>`<rect x="-406" y="-406" width="812" height="812" fill="${ln?'none':gu(560,'#8a2af0','#2f1fd0','#14085a')}"/>`+(ln||!d?'':G('translate(-406,-406) scale(2.03)',mesh8(50,40,0,3,1.2,3)))+K('hal',rot(24,i=>P(petal(296,400,46),i%2?F8.m:F8.c,k8(4))+P(petal(312,384,24),i%2?F8.ml:F8.cl)))
 +K('hal',C(0,0,316,ga(212,316,'#3a1fd0','#c024c0','#ff5a5a'),k8(5))+C(0,0,310,'none',sk1(A8.g,4))+(n=>rot(n,()=>P('M0,-292 L13,-262 L0,-232 L-13,-262Z',F8.g,k8(3))+pearl(0,-262,5),180/n)+rot(n,i=>{const m=Math.min(i,n-i);return G('translate(0,-263)',jew(47,...JC[m%4])+(IM8&&d===1&&!ln?C(0,0,36,A8.d)+`<image href="${IM8[IM8.length-1-i]}" x="-34" y="-34" width="68" height="68"/>`:rot(8,j=>P(petal(4,25,10),[A8.w,A8.g,A8.c,A8.m][(m+j)%4]))))}))(MM().length-1))
 +K('hal',C(0,0,212,A8.n,k8(4))+C(0,0,205,'none',sk1(A8.g,3))+rot(48,i=>pearl(0,-205,i%4?6:9,i%4?A8.p:A8.g)))
 +K('hal',C(0,0,190,ga(107,190,'#1f6cf0','#1fd0e0'),k8(3))+rot(16,i=>P(petal(96,188,46),i%2?F8.l:F8.m,k8(3))+P(petal(116,170,22),i%2?gv('#ffffff','#d8c0ff'):F8.ml)))+C(0,0,107,A8.n,sk1(A8.g,5))+(d>0?`<g transform="scale(.262)">${FULL[8](1,d-1)}</g>`:K('hal',rot(8,()=>P(petal(8,92,40),F8.g,k8(4)))))+(d===1?C(0,0,46,'url(#glow)'):'');
const gem=()=>has('i_gem');
/* zbędny kafel wraca do klejnotu */
const odl8=(t,o)=>({t,slot:o.slot,x:'Zbędne odbicie odłóż na klejnot.'});
/* podpowiedzi do ostatniej części: najpierw dwie zwykłe i dwie odbite mandale, potem widoki, na końcu miejsca */
const pl8a=()=>{const A=zw8(),B=od8(),J=[...pick('i_mce'),...pick('i_mcez')].map(t=>[t,route(t.view,t.view.slice(-1)==='z'?'i_mcez':'i_mce').length]).sort((a,b)=>a[1]-b[1])[0][0],n=nav(J,J.view.slice(-1)==='z'?'i_mcez':'i_mce');if(n)return n;
 if(!free().length)return odl8((A.length>2?A:B).filter(t=>t!==J).at(-1),J);
 const Z=B.length<2&&A.length?A:B,w=t=>G8.includes(lus(t.view))&&!has(lus(t.view))?0:/^i_mce/.test(t.view)?1:2,X=(B.length<2&&A.length<2?[...A,...B]:Z).sort((a,b)=>w(a)-w(b))[0];return{t:J,e:{k:'in',h:hsOf(J.view).find(h=>h.s===X.slot)}}};
const pl8b=()=>{const q=(L,a,b)=>{const[x,y]=L,s=v=>G8.indexOf(v),k=(t,v)=>(t.view===v?2:0)+(t.slot===s(v)?1:0);return k(x,a)+k(y,b)>=k(x,b)+k(y,a)?[[x,a],[y,b]]:[[y,a],[x,b]]},W=[...q(zw8(),'i_q1','i_q2'),...q(od8(),'i_q1z','i_q2z')];
 for(const[t,v]of W){const n=nav(t,v);if(n)return n}for(const[t,v]of W)if(t.slot!==G8.indexOf(v))return{t,slot:G8.indexOf(v)};return null};
CH.push({n:'Sieć Indry',m:1,num:'8',e:'g',bg:'#4a1fc8',pb:['#0d0740','#0d0740','#2c0d6e'],sc:[0,2,4,7,9,11,12],base:164.8,t:[['i_net',1],['i_man',2]],f:{},card:()=>mandCard(12),settled:set8,init:()=>{IM8=null;if(S.f.os&&!S.f.fin)prep8()},
 rules:[{stack:1,a:'i_gem',b:v=>/^i_mcez?$/.test(v),run:async(a,b)=>{S.f.os=1;kill(a);rr();sfx('lit');prep8();const g=nsG(),[x,y]=bp(b.slot,b.view==='i_mce'?206:194,200);g.innerHTML=C(x,y,210,'url(#glow)');await anim(g,[{opacity:0},{opacity:1,offset:.25},{opacity:0}],1300,'ease-out');g.remove()}},
 {stack:1,mute:1,a:v=>!!w8(v),b:(v,f)=>v==='i_gem'||f.os&&/^i_mcez?$/.test(v),if:(f,t)=>f.os||c8(w8(t.view)).length>1,run:async a=>{sfx('out');await anim(a.el,[{transform:'none',opacity:1},{transform:'scale(.28)',opacity:0}],420);kill(a)}},
 {st:2,check:()=>!S.f.k&&okA(),run:async()=>{await sleep(700);await droste()}},
 {check:()=>S.f.os&&!S.f.fin&&okB(),run:async()=>{await sleep(500);const e=await zjazd8();if(e)setTimeout(()=>e.remove(),1900/FAST);await finishM(e?-1:null)}}],
 steps:[
 {done:f=>f.gem,peel:'i_knt',h:'W środkowym węźle sieci wisi klejnot. Przyjrzyj mu się i zdejmij go z oprawy.'},
 {done:f=>f.k||!!gem()&&zw8().length>0&&od8().length>0,plan:()=>{const g=gem(),N=c8('n'),M=c8('m');if(free().length)return{t:g,e:{k:'in',h:hsOf('i_gem').find(h=>h.s===M[0].slot)}};return odl8(N.length>1?N[1]:M[1],g)},h:'W klejnocie odbija się cała plansza, tylko strony są zamienione jak w lustrze. Stuknij w nim mandalę, a jej odbicie wyjdzie na wolne pole.'},
 {done:f=>f.k,plan:()=>{const g=gem(),N=c8('n'),A=zw8(),B=od8();for(const L of [N,A,B])if(L.length>1)return odl8(L[1],g);const n=nav(N[0],N[0].view.slice(-1)==='z'?'i_crdz':'i_crd');if(n)return n;
  if(g.slot!==2)return{t:g,slot:2};if(N[0].slot!==0)return{t:N[0],slot:0};if(A[0].slot!==1)return{t:A[0],slot:1};return nav(A[0],'i_q1')||nav(B[0],'i_q2z')},h:'Perły mają biec bez przerwy: od lewej krawędzi planszy, przez dwa pomalowane łuki, aż do klejnotu. Pół drogi jest w mandali, a pół w jej odbiciu.'},
 {done:f=>f.os,plan:()=>{const t=[...pick('i_mce'),...pick('i_mcez')].sort((a,b)=>(/^i_mce/.test(b.view)?1:0)-(/^i_mce/.test(a.view)?1:0))[0];return nav(t,t.view.slice(-1)==='z'?'i_mcez':'i_mce')||{t:gem(),slot:t.slot}},h:'Koralik jest już w klejnocie, a środek mandali się otworzył. Zajrzyj tam i włóż klejnot w pustą oprawę.'},
 {done:f=>f.fin||!!f.os&&zw8().length===2&&od8().length===2,plan:pl8a,h:'Klejnot siedzi teraz w każdej mandali i dalej odbija całą planszę. Zapełnij nim wszystkie pola: potrzebne są dwie zwykłe mandale i dwie odbite.'},
 {done:f=>f.fin,plan:pl8b,h:'W każdej mandali pomalowane są tylko dwie ćwiartki. Przybliż cztery pomalowane, każdą inną, i ułóż z nich jedną wielką mandalę.'}]});
/* ---- koniec trybu: mandala zamienia się w piasek, zostaje zmieciona i spływa ---- */
async function sandEnd(e){IM8=null;const N=170,Q=600,txt='Tybetańscy mnisi zmiatają gotową mandalę z piasku od brzegu do środka i wsypują piasek do płynącej wody.';const end=()=>{endBox('Wszystkie mandale ułożone',txt)};
 let px;try{const c=await ras8(FULL[8](),N),x=c.getContext('2d');px=x.getImageData(0,0,N,N).data}catch(_){}
 const cv=document.createElement('canvas');cv.id='sand';cv.width=cv.height=Q;const cx=cv.getContext('2d');
 if(!px||!cx||matchMedia('(prefers-reduced-motion:reduce)').matches){await sleep(1200);return end()}
 const im=cx.createImageData(Q,Q),b=new Uint32Array(im.data.buffer),r=rng(9),k=Q/N,n=N*N,X=new Float32Array(n),Y=new Float32Array(n),A=new Float32Array(n),B=new Float32Array(n),T0=new Float32Array(n),O=new Float32Array(n),col=new Uint32Array(n);let m=0;
 for(let j=0;j<N;j++)for(let i=0;i<N;i++){const p=(j*N+i)*4,x=(i+.5+(r()-.5)*.9)*k,y=(j+.5+(r()-.5)*.9)*k,dx=x-Q/2,dy=y-Q/2,R0=Math.hypot(dx,dy),an=(Math.atan2(dy,dx)+Math.PI*2.5)%(Math.PI*2),v=.86+r()*.26,h=r(),q=r()*Math.PI*2,hr=Math.sqrt(r())*74;const c=[0,1,2].map(z=>Math.min(255,px[p+z]*v)|0);X[m]=x;Y[m]=y;A[m]=Q/2+Math.cos(q)*hr;B[m]=Q*.53+Math.sin(q)*hr*.5-(74-hr)*.62;T0[m]=1.1+(1-Math.min(R0/(Q*.7),1))*4.300+an/(Math.PI*2)*1.5+h*.25;O[m]=h;col[m]=255<<24|c[2]<<16|c[1]<<8|c[0];m++}
 board.append(cv);const bg=255<<24|0x2e<<16|0x1a<<8|0x1c,line=255<<24|0x5a<<16|0x3a<<8|0x40,base=new Uint32Array(Q*Q).fill(bg),dot=(x,y)=>{x|=0;y|=0;if(x>=0&&y>=0&&x<Q&&y<Q)base[y*Q+x]=line};
 /* pod piaskiem zostaje rysunek kredą */
 for(const R1 of [290,228,152,140,78])for(let i=0;i<R1*7;i++){const a=i/(R1*7)*Math.PI*2;dot(Q/2+Math.cos(a)*R1,Q/2+Math.sin(a)*R1)}for(let q=0;q<8;q++)for(let i=0;i<290;i++){const a=q*Math.PI/4;dot(Q/2+Math.cos(a)*i,Q/2+Math.sin(a)*i)}
 const t0=performance.now(),END=12.5;let snd8=0;sfx('wind');
 await new Promise(res=>{const f=now=>{const t=(now-t0)/1000*FAST;if(t>snd8+1.6&&t<8){snd8=t;sfx('wind')}b.set(base);if(e.isConnected&&t>.15)e.remove();
  for(let i=0;i<m;i++){let x=X[i],y=Y[i],u=(t-T0[i])/1.25;if(u>0){u=u<1?u*u*(3-2*u):1;const s=Math.sin(u*Math.PI)*46*(.4+O[i]);const dx=A[i]-x,dy=B[i]-y,l=Math.hypot(dx,dy)||1;x+=dx*u-dy/l*s;y+=dy*u+dx/l*s*.8}
   const w=t-8.6-O[i]*1.900;if(w>0){y+=w*w*330;x+=Math.sin(w*5+O[i]*6)*9*w+(Q/2-x)*Math.min(w*1.1,.72)}
   const x0=x|0,y0=y|0;if(x0<1||y0<1||x0>Q-4||y0>Q-4)continue;const c=col[i],z=y0*Q+x0;b[z]=b[z+1]=b[z+2]=b[z+Q]=b[z+Q+1]=b[z+Q+2]=b[z+2*Q]=b[z+2*Q+1]=b[z+2*Q+2]=c;if(u<=0){b[z+3]=b[z+Q+3]=b[z+2*Q+3]=b[z+3*Q]=b[z+3*Q+1]=b[z+3*Q+2]=c}}
  cx.putImageData(im,0,0);if(t<END&&cv.isConnected)requestAnimationFrame(f);else res()};requestAnimationFrame(f)});
 if(cv.isConnected){sfx('match');end()}}
