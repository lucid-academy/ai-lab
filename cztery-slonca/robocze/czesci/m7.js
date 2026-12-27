/* ================= MANDALA 7: Orbity ================= */
const A7={d:'#07062a',n:'#0f1050',r:'#ff85c8',r2:'#e0287f',g:'#ffdb4f',o:'#ff8a2a',i:'#8feaff',i2:'#3f93f0',v:'#b38cff',w:'#fff9e4',c:'#8288de'};
/* pas nieba między orbitami: a wzór, r promień wewnętrzny */
const f7=(a,r)=>ga(r,r*2,...[['#3a12a0','#6a22cc','#a02ad0'],['#090f52','#133aa8','#1f6fe0'],['#5a0a72','#b0187e','#f03a5c'],['#06306e','#06709c','#12b8a0']][((a%4)+4)%4]);
const F7={r2:gv('#ffa0ea','#ff3a94','#8f1290'),r:gv('#fff0fa','#ff94cc'),o:gv('#ff4a4f','#ff9a2e','#ffc84a'),g:gv('#fff48f','#ffc42e','#ff8a2a'),i:gv('#d8fbff','#5fd0ff','#2f6bf0')};
const k7=(w=2)=>sk1(A7.d,w);
/* ćwiartki q=0..3 idą zgodnie z zegarem od lewej górnej; O7[q][a]: czy orbita a jest w tej ćwiartce otwarta */
const O7=['00101','11001','10100','00011'].map(s=>[...s].map(Number)),H7=[0,1,3,2],C7=[[406,406],[-6,406],[-6,-6],[406,-6]];
const r7=i=>90*2**i,q7=v=>v[0]==='o'&&v[1]==='_'?+v[2]:-1,z7=v=>+v[3],open7=(q,z,i)=>O7[q][i+z];
/* tylko te elementy pierścienia, które mieszczą się w ćwiartce */
const qrot=(q,n,fn,o=0,m=20)=>rep(n,i=>{const a=(((i+o)*360/n)%360+360)%360,x=((a-(q*90-90))%360+360)%360;return x<90+m||x>360-m?`<g transform="rotate(${a.toFixed(2)})">${fn(i)}</g>`:''});
const arc7=(r,q,a=0,b=90)=>{const[x,y]=pm(r,q*90-90+a),[u,w]=pm(r,q*90-90+b);return `M${x.toFixed(1)},${y.toFixed(1)} A${r},${r} 0 0 1 ${u.toFixed(1)},${w.toFixed(1)}`};
const phase7=(k,r)=>C(0,0,r,A7.i2,k7(Math.max(1.6,r*.09)))+(k===0?C(0,0,r*.86,A7.n):k===4?C(0,0,r*.92,A7.w):C(0,0,r*.92,A7.n)+P(`M0,${-r*.92} A${r*.92},${r*.92} 0 0 ${k<4?1:0} 0,${r*.92} A${(Math.abs(Math.cos(k*Math.PI/4))*r*.92+.01).toFixed(2)},${r*.92} 0 0 ${(k<4)===(k<2)?0:1} 0,${-r*.92}Z`,A7.w));
const band7=(a,q,r)=>[
 ()=>qrot(q,16,()=>P(petal(r*1.13,r*1.9,r*.36),F7.r2,k7(Math.max(1.4,r*.018)))+P(petal(r*1.22,r*1.74,r*.2),F7.r)+L(`M0,${-r*1.26} V${-r*1.58}`,A7.w,Math.max(1.2,r*.014)))+qrot(q,16,()=>C(0,-r*1.72,r*.055,A7.g,k7(1.4)),.5),
 ()=>qrot(q,16,i=>G(`translate(0,${-r*1.5})`,G(`rotate(${-i*22.5})`,phase7([0,1,2,3,4,5,6,7][i%8],r*.2))))+qrot(q,16,()=>G(`translate(0,${-r*1.5})`,star(0,0,r*.09,A7.g)),.5),
 ()=>qrot(q,24,i=>P(`M${-r*.13},${-r*1.18} L0,${-r*(i%2?1.72:1.9)} L${r*.13},${-r*1.18}Z`,i%2?F7.o:F7.g,k7(Math.max(1.3,r*.016))))+qrot(q,48,()=>C(0,-r*1.12,r*.028,A7.w)),
 ()=>qrot(q,20,()=>C(0,-r*1.5,r*.34,'none',sk1(A7.v,Math.max(1.6,r*.028))))+qrot(q,20,i=>C(0,-r*1.5,r*.11,gj(i%2?'#ff5fb0':'#4fc4ff',.18,.14),k7(Math.max(1.2,r*.014)))+C(0,-r*1.84,r*.035,A7.g))][((a%4)+4)%4]();
const core7=()=>C(0,0,58,A7.d)+rot(16,i=>P(petal(24,56,14),i%2?F7.o:F7.g,k7(1.6)))+C(0,0,30,gr('#fff6a8','#ffb52e'),k7(2.4))+rot(8,()=>P(petal(5,27,11),A7.w,k7(1.4)))+C(0,0,8,A7.o,k7(1.6));
const chev7=(r,q,a,w)=>{const[x,y]=pm(r,q*90-90+a);return G(`translate(${x.toFixed(1)},${y.toFixed(1)}) rotate(${q*90-90+a})`,L(`M${(-w*.5).toFixed(1)},${w} L${(w*.5).toFixed(1)},0 L${(-w*.5).toFixed(1)},${-w}`,'#a83a12',Math.max(1.7,w*.6)))};
const track7=(i,q,on)=>{const r=r7(i),w=[7,9,11][i],d=arc7(r,q);return on?L(d,A7.d,w+6)+L(d,A7.g,w)+L(d,A7.w,w*.28)+[22,45,68].map(a=>chev7(r,q,a,w*.36)).join('')
 :L(d,A7.d,w+3)+L(arc7(r,q,4,86),A7.c,2.6,'stroke-dasharray="2 10"')+(([x,y])=>G(`translate(${x.toFixed(1)},${y.toFixed(1)})`,C(0,0,11+i*5,A7.d,sk1(A7.r2,3))+C(0,0,5+i*2.500,'none',sk1(A7.c,1.6))))(pm(r,q*90-45))};
for(let q=0;q<4;q++)for(let z=0;z<3;z++)V[`o_${q}${z}`]={name:'ćwiartka nieba',obl:q===3,out:z<2?`o_${q}${z+1}`:undefined,
 hs:z?[{r:[C7[q][0]>0?200:0,C7[q][1]>0?200:0,200,200],to:`o_${q}${z-1}`,n:'okolice słońca',sq:1}]:[],
 draw:f=>R(0,0,400,400,A7.n)+G(`translate(${C7[q]})`,[2,1,0,-1].map(i=>{const r=r7(i),a=i+z;return C(0,0,r*2,f7(a,r))+band7(a,q,r)}).join('')+[2,1,0].map(i=>track7(i,q,open7(q,z,i))).join('')+core7())};
/* koralik: ćwiartka bq, orbita bi (2 zewnętrzna, 0 najciaśniejsza), droga w ćwiartce bu 0..1 */
const t7=q=>S.t.find(t=>q7(t.view)===q),home7=q=>{const t=t7(q);return t&&t.slot===H7[q]},all7=()=>[0,1,2,3].every(home7);
let stop7=0;
function live7(dt,last){const f=S.f;if(f.fin||f.bq==null)return;const T=[1.8,2.4,3.1][f.bi]||2,ok=f.on&&!busy;if(FAST>1)dt*=.3;
 if(ok){f.bu+=dt/T;if(f.bu>=1){const n=(f.bq+1)%4,t=t7(n);if(home7(n)&&home7(f.bq)&&f.bi>=0&&open7(n,z7(t.view),f.bi)){f.bq=n;f.bu-=1;stop7=0;note(deg([4,2,0][f.bi],2),0,.5,.05,'sine')}else{f.bu=1;if(!stop7){stop7=1;sfx('tick')}}}}
 if(!last)return;const t=t7(f.bq),svg=t&&t.el.querySelector('.win').lastElementChild;if(!svg)return;let b=svg.querySelector('.b7');if(!b){board.querySelectorAll('.b7').forEach(e=>e.closest('.win')===svg.parentNode&&e.remove());b=document.createElementNS('http://www.w3.org/2000/svg','g');b.setAttribute('class','b7');b.innerHTML=beadArt(12);svg.append(b)}
 S.t.forEach(x=>x!==t&&x.el.querySelectorAll('.b7').forEach(e=>e.remove()));const[x,y]=pm(r7(Math.max(f.bi,-1)),f.bq*90-90+Math.min(f.bu,1)*90*.985+.7),[cx,cy]=C7[f.bq];b.setAttribute('transform',`translate(${(cx+x).toFixed(1)},${(cy+y).toFixed(1)}) scale(${f.bu>=1?1+.12*Math.sin(performance.now()/160):[.8,1,1.15][f.bi]||.7})`)}
/* oddalenie kafla z koralikiem przenosi go na ciaśniejszą orbitę, przybliżenie na szerszą */
function zoom7(t,d){const f=S.f;if(!f.on||q7(t.view)!==f.bq)return true;if(d<0&&f.bi===2)return false;f.bi-=d;return true}
const link7=()=>{if(!S.f.on)return;for(let q=0;q<4;q++){const n=(q+1)%4;if(!home7(q)||!home7(n))continue;for(let i=0;i<3;i++){if(!open7(q,z7(t7(q).view),i))continue;const on=open7(n,z7(t7(n).view),i),r=r7(i),g=nsG(),w=[7,9,11][i];g.setAttribute('class','kl');g.setAttribute('transform',`translate(406,406) rotate(${q*90}) translate(0,${-r})`);g.innerHTML=on?L('M-7,0 H7',A7.g,w)+L('M-7,0 H7',A7.w,w*.28):`<rect x="-3.500" y="${-w*1.7}" width="7" height="${w*3.4}" rx="3" fill="${A7.r}" ${k7(1.6)}/>`}}};
/* najkrótsza droga do środka: najpierw liczy się liczba przybliżeń i oddaleń, potem czekanie */
function plan7(){for(let q=0;q<4;q++)if(!home7(q))return{t:t7(q),slot:H7[q]};const f=S.f,Z=[0,1,2,3].map(q=>z7(t7(q).view)),key=(z,q,i)=>z.join('')+q+i,s0=[Z,f.bq,f.bi,null],seen=new Set();let L=[s0];
 while(L.length){const nx=[],st=[...L];while(st.length){const[z,q,i,m]=st.pop(),k=key(z,q,i);if(seen.has(k))continue;seen.add(k);const n=(q+1)%4;if(open7(n,z[n],i))st.push([z,n,i,m||{adv:n}]);
   for(let t=0;t<4;t++)for(const d of [1,-1]){const y=z[t]+d;if(y<0||y>2)continue;const j=t===q?i-d:i;if(j>2)continue;const mv=m||{t,d};if(j<0)return out7(mv);const Y=[...z];Y[t]=y;nx.push([Y,q,j,mv])}}L=nx}
 return null}
const out7=m=>{if(m.adv!=null)return{t:t7(m.adv),wait:'Poczekaj, aż koralik wejdzie na ten kafel.'};const t=t7(m.t);return{t,e:m.d>0?{k:'out'}:{k:'in',h:hsOf(t.view)[0]},x:m.t===S.f.bq?'Zrób to, póki koralik jest na tym kaflu.':''}};
/* droga Wenus widziana z Ziemi: 8 lat, 13 okrążeń, pięć pętli */
const venus=(s,n=640)=>{let d='';for(let i=0;i<=n;i++){const t=i/n*16*Math.PI,u=t*13/8,x=.723*Math.sin(u)-Math.sin(t),y=-.723*Math.cos(u)+Math.cos(t);d+=(i?'L':'M')+(x*s).toFixed(1)+','+(y*s).toFixed(1)}return d+'Z'};
FULL[7]=ln=>`<rect x="-406" y="-406" width="812" height="812" fill="${ln?'none':gu(560,'#7a2fe0','#2a1a9a','#0a0840')}"/>`+(ln?'':[[-350,-352],[352,-340],[338,356],[-346,344],[-300,-380],[384,-290],[-386,300],[290,386]].map(([x,y])=>star(x,y,11,A7.w)).join(''))
 +K('hal',rot(24,i=>P(`M-34,-302 L0,${i%2?-352:-396} L34,-302Z`,i%2?F7.o:F7.g,k7(4))))+K('hal',C(0,0,312,ga(236,312,'#0f1a7a','#1f6fe0'),sk1(A7.g,6))+rot(16,i=>G('translate(0,-272)',G(`rotate(${-i*22.5})`,phase7(i%8,25))))+rot(16,()=>G('translate(0,-272)',star(0,0,11,A7.g)),11.25))
 +K('hal',C(0,0,236,ga(190,236,'#8a1290','#e0307a'),sk1(A7.g,5))+rot(20,i=>P(petal(186,234,26),i%2?F7.g:F7.i,k7(3))))+K('hal',C(0,0,190,gu(190,'#3a1aa0','#12083f'),sk1(A7.g,5))+L(venus(103),A7.r2,8)+L(venus(103),A7.r,3.4)+rot(5,()=>C(0,-28.500,5.5,A7.w)+C(0,-177,6,A7.g)))+C(0,0,20,A7.i2,sk1(A7.w,3))+P('M-12,-8 q8,-8 14,0 q-2,8 -10,8Z M4,6 q8,-2 8,6 q-6,4 -8,-6Z',A7.i)+C(0,0,46,'url(#glow)');
CH.push({n:'Orbity',m:1,num:'7',e:'g',bg:'#1a1270',sc:[0,2,4,6,8,10,12],base:138.6,t:[['o_12',0],['o_30',1],['o_02',2],['o_20',3]],f:{bq:0,bi:2,bu:.45},card:()=>mandCard(11),settled:link7,live:live7,zoom:zoom7,
 rules:[{st:0,check:()=>!S.f.on&&all7(),run:async()=>{sfx('lit');S.f.on=1;await sleep(900)}},
 {st:1,check:()=>S.f.on&&S.f.bi<0,run:async()=>{S.f.fin=1;board.querySelectorAll('.b7').forEach(e=>e.remove());const[x,y]=pm(45,S.f.bq*90-90+S.f.bu*90),g=await slide(beadArt(11),spi(406,406,45,0,S.f.bq*90-90+S.f.bu*90,S.f.bq*90+S.f.bu*90+270,60).map(([a,b],i)=>(i?'L':'M')+a.toFixed(1)+','+b.toFixed(1)).join(''),1700,{keep:1,k0:.9,k1:1.7});await finishM(null);g.remove()}}],
 steps:[
 {done:f=>f.on,plan:()=>plan7home(),h:'Cztery ćwiartki tego samego nieba. Ułóż je tak, żeby słońce znalazło się w środku planszy.'},
 {done:f=>f.fin,plan:plan7,h:'Koralik krąży po otwartych orbitach i czeka, gdy droga się urywa. Każde oddalenie zmniejsza obraz razem z tym, co na nim jest.'}]});
const plan7home=()=>{for(let q=0;q<4;q++)if(!home7(q))return{t:t7(q),slot:H7[q]};return null};
