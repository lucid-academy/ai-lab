/* ================= OPOWIEŚĆ ================= */
/* składnik nici: znak pojawia się na styku kafli i chowa w pniu, gdzie siedzą Norny */
async function giveN(k,s,x,y,to){const a=G('scale(1.7)',C(0,0,58,'url(#glow)')+med(k,1));sfx('chime');const g=await fly(a,[[s,x,y,.1],[s,x,y+.5,1]],600,{keep:1});await sleep(800);g.remove();sfx('out');await fly(a,[[s,x,y,1],[to,200,200,.1]],900,{fade:.12})}
async function lit(){S.f.lit=1;rr();sfx('lit');await sleep(1500)}
const emblem=(e,s)=>`<svg viewBox="-370 -370 740 740" width="${s}" height="${s}" aria-hidden="true">${DISC[e]()}</svg>`;
/* pierwsze dotknięcie amfory: wędrowiec podchodzi do niej po schodach i wślizguje się w malowidło */
async function doWazy(t){if(S.ch||S.f.at!=='g'||S.f.thread)return;S.f.at='';paint(t);sfx('out');await walk([[t.slot,80,356,1],[t.slot,180,360,.96],[t.slot,268,356,.78],[t.slot,308,336,.36],[t.slot,319,312,.1]],1700);S.f.at='v';paint(t)}
const ORDP=['Rozdział pierwszy','Rozdział drugi','Rozdział trzeci','Rozdział czwarty','Finał'];
const storyCard=i=>`<svg class="big" viewBox="-100 -100 200 200" aria-hidden="true"><g class="spinslow">${ROS['gnajg'[i]]('#fff6df',.5)}</g><g transform="scale(.55)">${ROS['gnajg'[i]]('#fff6df',.8)}</g></svg><div>${i<4?emblem(CH[i].e,170):`<svg viewBox="-370 -370 740 740" width="170" height="170">${quad()}</svg>`}<p>${tr(ORDP[i])}</p><h2>${tr(CH[i].n)}</h2></div>`;
const RUNE4=[[1,0,0,0],[0,1,0,0],[0,0,1,0],[0,0,0,1]];
CH.push(
{n:'Grecja',num:'I',e:'g',bg:'#d5713a',pw:['#1583a0','#0c4a86','#111a5c','#3fa6c4','#7fd0e2'],sc:[0,2,3,5,7,9,10,12],base:220,t:[['g_temple',0]],f:{at:'g'},card:()=>storyCard(0),
 lock:{m:[1,3,2,1],mv:RUNE4,h:'Stukaj pierścienie. Dwie czerwone nici mają biec bez przerwy od brzegu do środka.'},
 rules:[
 /* idzie po nici Ariadny jak po linie, a w labiryncie nić rozwija się za nim. Kiedy dochodzi do Minotaura, korytarze składają się w koło i zostaje na jego piaście */
 {st:1,a:'g_frieze2',b:'g_laby',dir:'h',if:f=>!f.thread,run:async(a,b)=>{const A=a.slot,B=b.slot,g=nsG(),[x,y]=bp(B,0,0);S.f.at='';rr();g.setAttribute('transform',`translate(${x},${y})`);g.innerHTML=L(THREAD,INK,8)+L(THREAD,'#c8352b',5);
  const N=[...g.children].map(p=>{const l=p.getTotalLength();p.style.strokeDasharray=l+' '+(l+40);p.style.strokeDashoffset=l+9;return[p,l]});
  await walk([[A,...WAZB,1.15],[A,150,324,1.1],[A,226,286,.84],[A,272,230,.62],[A,318,220,.55],[A,392,215,.53],{s:B,d:THREAD,k:.53,y:15}],6200,{on:u=>N.forEach(([p,l])=>p.style.strokeDashoffset=l*(1-u)+(u?0:9))});sfx('chime');S.f.thread=1;
  await Promise.all([fade(b),walk([[B,175,215,.53],[B,172,180,.85],[B,...KOLO,1.3]],1300,{keep:1}).then(w=>{S.f.at='k';paint(b);w.remove()})]);g.remove()}},
 {st:3,stack:1,eat:1,a:'g_wheel',b:'g_axle',run:async(a,b)=>{await sleep(200);S.f.wheel=1;if(S.f.at==='k')S.f.at='h';await wtop(a,b);sfx('chime');await go(b,'g_frieze','out',[58,218,113,113]);busy=true}},
 /* jedzie z Heliosem przez niebo, potem zeskakuje i opada jak piórko, a w świątyni znowu stoi na schodach */
 {st:4,a:'g_frieze',b:'g_sky',dir:'h',if:f=>f.wheel&&!f.gone,run:async(a,b)=>{const z=S.f.at==='h',B=b.slot;await sleep(500);S.f.gone=1;if(z)S.f.at='';rr();sfx('gallop');const lot=(z,p,ms,o)=>fly(G('translate(-200,-250)',chariot(1,z)),p,ms,o),p=[B,330,86,.3,-8];
  await lot(z,[[a.slot,200,250,1,0],[B,-10,240,.9,-14],[B,170,130,.6,-22],p],2700,{keep:1}).then(g=>g.remove());sfx('lit');
  await Promise.all([lot(0,[p,[B,390,76,.12,0]],600,{fade:.7}),z?walk([[B,300,96,.36],[B,236,140,.6],[B,300,196,.8],[B,206,250,.95],[B,236,300,1.02],[B,222,328,1.05]],3400,{nf:1,lean:13,fade:.14}):0]);S.f.at='g';S.f.fire=1;await sleep(400);await go(b,'g_court','out',[130,0,140,66]);busy=true;await sleep(500)}},
 {st:5,stack:1,a:'g_arch',b:'g_court',if:f=>f.fire,run:async(a,b)=>{const s=b.slot;S.f.at='';rr();await walk([[s,80,356,1],[s,116,361,1],[s,150,357,.93],[s,176,342,.8]],2200);const g=nsG(),[x,y]=bp(s,0,0);const put=l=>g.innerHTML=G(`translate(${x},${y})`,trav(176,342,.8,l));put(0);await sleep(400);put(1);await lit();await endChapter()}}],
 steps:[
 {done:f=>f.open,peel:'g_temple',h:'Fasada świątyni to tylko pierwsza warstwa. Spróbuj ją odsunąć na wolne pole.'},
 {done:f=>f.thread,adj:['g_frieze2','g_laby','h'],h:'Amfora ma dwie strony. Kobieta z kłębkiem trzyma nić, która chce biec dalej, do wejścia labiryntu.'},
 {done:f=>f.wheelTaken,peel:'g_laby',h:'Labirynt nie jest już labiryntem. To, co powstało, da się zdjąć ze ściany.'},
 {done:f=>f.wheel,stack:['g_wheel','g_axle'],h:'Rydwanowi Heliosa brakuje koła. Przyjrzyj się osi z bliska.'},
 {done:f=>f.fire,adj:['g_frieze','g_sky','h'],h:'Konie biegną w prawo. Daj im niebo, które widać przez otwór w dachu dziedzińca.'},
 {done:f=>f.fin,stack:['g_arch','g_court'],h:'W środku płonie ogień, a wędrowiec znowu stoi na schodach. Złóż świątynię z powrotem.'}]},
{n:'Północ',num:'II',e:'n',bg:'#24406b',pw:['#9a2f96','#4a229c','#0d1a56','#a06ae0','#c9a4ff'],sc:[0,3,5,7,10,12],base:146.8,t:[['n_rune',0],['n_fjord',3]],f:{at:'n'},card:()=>storyCard(1),
 lock:{m:[3,2,1,2],mv:[[1,1,0,0],[0,1,1,0],[0,0,1,1],[0,0,0,1]],h:'Pierścień pociąga za sobą sąsiada bliżej środka. Zacznij więc od zewnątrz, a ostatni ustaw najmniejszy.'},
 rules:[
 {st:0,a:'n_fjord',b:'n_ship',dir:'h',if:f=>!f.ship,run:async(a,b)=>{S.f.ship=1;S.f.sail=1;rr();sfx('wind');await fly(ship('#8a5a30',nN,nBo),[[b.slot,205,284,1.35],[a.slot,262,290,.8]],2800);S.f.sail=0;rr()}},
 {st:2,stack:1,a:'n_mask',b:'n_well',if:f=>!f.vision,run:async(a,b)=>{sfx('chime');await puls(a.el,[{filter:'brightness(1)'},{filter:'brightness(1.5)'},{filter:'brightness(1)'}],1200);S.f.vision=1;await fade(a);a.el.getAnimations().forEach(x=>x.cancel())}},
 {st:3,a:'n_mnt',b:'n_root',dir:'v',if:f=>f.mask&&!f.i1,run:async(a,b)=>{await sleep(400);sfx('rumble');S.f.i1=1;await Promise.all([fade(a),fade(b)]);await giveN(0,a.slot,200,406,b.slot)}},
 {st:4,a:'n_bre',b:'n_fish',dir:'h',if:f=>f.mask&&!f.i2,run:async(a,b)=>{sfx('wind');const d=pth(bez([222,186],[280,150],[330,230],[408,200],20),a.slot)+pth(lin(-6,200,46,204,5),b.slot).replace('M','L');await slide(C(0,0,15,'#fff','opacity=".9"')+C(0,0,34,'url(#moong)'),d,1500,{trail:'#eafcff',w:20});S.f.i2=1;await Promise.all([fade(a),fade(b)]);await giveN(1,a.slot,406,200,b.slot)}},
 {st:5,a:'n_mask',b:'n_rav',dir:'v',if:f=>f.vision&&!f.i3,run:async(a,b)=>{await sleep(300);for(let i=0;i<3;i++){sfx('tick');await fly(dropN,[[a.slot,200,372,.5],[a.slot,200,392,.9],[b.slot,200,-6,1],[b.slot,198,78,1.05]],620,{lin:1})}S.f.i3=1;await Promise.all([fade(a),fade(b)]);await giveN(2,b.slot,200,90,b.slot)}},
 {st:6,a:'n_norns',b:'n_wolf',dir:'v',if:f=>n3(f)&&!f.bound,run:async(a,b)=>{const g=await trace(b.slot,'M200,-12 V60 C200,140 120,130 110,200 C104,270 200,280 220,210 C236,150 150,150 160,230 C170,290 270,260 290,180 C300,130 330,120 336,150 C340,180 300,190 290,160',nG,6,2600);sfx('howl');S.f.bound=1;await fade(b);g.remove();await sleep(400)}},
 {st:7,a:'n_fjord',b:'n_wolf',dir:'h',if:f=>f.bound&&f.ship,run:async(a,b)=>{S.f.at='';rr();await walk([[a.slot,58,284,.95],[a.slot,190,284,.95],[a.slot,250,276,.8],[a.slot,312,277,.8]],1900);S.f.sail=1;rr();sfx('wind');await fly(G('translate(62,-16)',travArt(0))+ship('#8a5a30',nN,nBo),[[a.slot,262,290,.8],[b.slot,40,292,.75]],3000);const g=nsG(),[x,y]=bp(b.slot,0,0);g.innerHTML=G(`translate(${x+40},${y+292}) scale(.75)`,ship('#8a5a30',nN,nBo));await walk([[b.slot,87,280,.78],[b.slot,116,292,.95],[b.slot,140,298,.95]],1200);S.f.at='nw';await lit();await endChapter()}}],
 steps:[
 {done:f=>f.ship,adj:['n_fjord','n_ship','h'],h:'Na kamieniu jest wyryty okręt. Fale na kamieniu i fale we fiordzie leżą na tej samej wysokości.'},
 {done:f=>f.mask,peel:'n_face',h:'Za kamieniem runicznym rośnie drzewo. Ktoś patrzy z jego pnia, a za tą twarzą coś świeci.'},
 {done:f=>f.vision,stack:['n_mask','n_well'],h:'Odyn oddał oko studni. Pusty oczodół potrzebuje jej wody.'},
 {done:f=>f.i1,adj:['n_mnt','n_root','v'],h:'Norny nie mają z czego prząść, a trzy medaliony nad nimi są ciemne. Na pierwszym góra ma korzenie. Prawdziwa góra ich nie ma, ale mogłaby je od kogoś pożyczyć.'},
 {done:f=>f.i2,adj:['n_bre','n_fish','h'],h:'Na drugim medalionie ryba wypuszcza parę z pyska. Ryba z runicznego kamienia nie oddycha, za to na mrozie nad fiordem ktoś oddycha bardzo wyraźnie.'},
 {done:f=>f.i3,adj:['n_mask','n_rav','v'],h:'Na trzecim medalionie ptak łapie kroplę. Kruk na drzewie zadziera dziób, a broda Odyna jest jeszcze mokra od studni.'},
 {done:f=>f.bound,adj:['n_norns','n_wolf','v'],h:'Medaliony świecą i nić Norn spada w dół. Wilk w oku Odyna zatrzyma się dopiero, gdy znajdzie się pod nią.'},
 {done:f=>f.fin,adj:['n_fjord','n_wolf','h'],h:'Wilk leży na wyspie, a okręt czeka we fiordzie. To jedno morze.'}]},
{n:'Mezoameryka',num:'III',e:'a',bg:'#b8322a',pw:['#0c9a80','#07606c','#0b2650','#38bfa4','#86e6c8'],sc:[0,2,4,7,9,12],base:261.6,t:[['a_terrace',1],['a_weaver',2]],f:{at:'a'},card:()=>storyCard(2),
 lock:{m:[2,1,3,3],mv:[[1,1,0,0],[1,1,1,0],[0,1,1,1],[0,0,1,1]],h:'Każdy pierścień pociąga teraz obu sąsiadów. Najpierw wyrównaj dwa zewnętrzne względem siebie, potem resztę.'},
 rules:[
 {st:0,a:'a_half',b:'a_weft',dir:'v',if:f=>!f.door,run:async(a,b)=>{await sleep(500);const ball=C(0,0,26,'#3a2a22',`stroke="${aB}" stroke-width="4"`)+L('M-18,-8 Q0,8 18,-8 M-14,12 Q0,-4 14,12','#7a5a44',3);sfx('move');await fly(ball,[[a.slot,40,60,1.2],[a.slot,140,220,1.1,120],[a.slot,200,406,.7,300]],1100,{lin:1});S.f.door=1;rr();sfx('chime');await sleep(500);const s=free()[0];const g=await fly(C(0,0,70,'#fff0b0',`stroke="${aB}" stroke-width="6"`),[[a.slot,200,406,1],[s,200,200,1],[s,200,200.5,2.4]],1100,{keep:1});const t=mk('a_peak',s);puls(t.el,[{opacity:0,scale:.4},{opacity:1,scale:1}],600);await sleep(350);g.remove();await sleep(300)}},
 {st:1,a:'a_terrace',b:'a_steps',dir:'h',if:f=>f.at==='a',run:async(a,b)=>{S.f.at='';rr();await walk([[a.slot,70,302,1],[a.slot,394,302,1],[b.slot,6,302,.92],[b.slot,40,290,.84],[b.slot,250,66,.8],[b.slot,274,52,.8]],4200);S.f.at='as';rr()}},
 {st:2,a:'a_peak',b:'a_steps',dir:'v',if:f=>f.at==='as',run:async(a,b)=>{S.f.at='';rr();await walk([[b.slot,274,52,.8],[b.slot,300,40,.8],[b.slot,324,0,.85],[a.slot,325,398,.9],[a.slot,325,292,.95]],2600,{f1:-1});S.f.at='ap';rr()}},
 {st:4,stack:1,mute:1,a:'a_jag',b:'a_sk2',if:f=>!f.jag,run:async(a,b)=>{sfx('rumble');await puls(a.el,[{scale:1},{scale:1.05},{scale:1}],700);const g=nsG(),[x,y]=bp(b.slot,0,0);g.setAttribute('transform',`translate(${x},${y})`);for(let i=0;i<4;i++){const c=document.createElementNS(g.namespaceURI,'g');c.innerHTML=C(...SOCK[i],26,'url(#glow)')+C(...SOCK[i],11,'#fff0b0');g.append(c);note(deg(i,2),0,.9,.14);anim(c,[{opacity:0},{opacity:1}],260);await sleep(330)}S.f.jag=1;rr();sfx('match');g.remove();await sleep(900)}},
 {st:6,a:'a_stela',b:'a_peak',dir:'h',if:f=>f.quipu&&f.at==='ap',run:async(a,b)=>{sfx('wind');const s=b.slot;const body=await Promise.all([fly(serpHead(),[[a.slot,360,150,1],[s,60,150,1,10],[s,190,190,.9,0],[s,300,150,.8,-70],[s,340,90,.7,-90],[s,286,40,.7,-190],[s,220,90,.6,-260]],2600,{fade:.08}),trace(s,'M-12,150 Q100,210 200,190 Q340,170 336,96 Q330,40 286,44 Q236,52 236,96',aT,16,2500)]);S.f.tied=1;body[1].remove();await fade(b);sfx('chime');await sleep(500);await lit();await endChapter()}}],
 steps:[
 {done:f=>f.door,adj:['a_half','a_weft','v'],h:'W niszy muru jest pół obręczy, przy brzegu tkaniny druga połowa. Koło potrzebuje obu.'},
 {done:f=>f.at==='as'||f.at==='ap',adj:['a_terrace','a_steps','h'],h:'Ścieżka przez pole urywa się po prawej. Na tkaninie jest wzór, po którym da się wejść.'},
 {done:f=>f.at==='ap',adj:['a_peak','a_steps','v'],h:'Schody z tkaniny kończą się u góry. Nad nimi powinno coś być.'},
 {done:f=>f.jagT||f.jag,peel:'a_alt',h:'Na steli śpi jaguar i jego liczba jest zakryta. Drugi jaguar leży na ołtarzu na szczycie piramidy.'},
 {done:f=>f.jag,stack:['a_jag','a_sk2'],h:'Maska nie ma oczu, tylko dwa otwory. Nad polem kukurydzy świecą dwie jasne gwiazdy. Muszą być od siebie tak daleko jak oczy.'},
 {done:f=>f.quipu,tap:['a_stela',f=>{const q=f.q||[0,0,0];return [3,5,4].findIndex((n,i)=>n!==q[i])}],h:'Stela pyta o liczby. Policz na polu czerwone kwiaty i kolby kukurydzy, a u jaguara kropki na czole. Kropka to jeden, kreska to pięć.'},
 {done:f=>f.fin,adj:['a_stela','a_peak','h'],h:'Pierzasty Wąż wychodzi poza prawą krawędź steli. Słońce nad piramidą stoi nieruchomo.'}]},
{n:'Japonia',num:'IV',e:'j',bg:'#20426b',pj:1,kt:['#f4703a','#cf2a4c','#4e1260'],pw:['#ffe27a','#ffae5e','#f0607e','#c8542c','#d8662c'],sc:[0,1,5,7,8,12],base:220,t:[['j_shore',2]],f:{at:'j'},card:()=>storyCard(3),
 lock:{m:[1,2,3,1],mv:[[1,-1,0,0],[-1,1,-1,0],[0,-1,1,-1],[0,0,-1,1]],h:'Pierścienie zazębiają się jak koła: gdy jeden idzie w prawo, sąsiednie cofają się w lewo.'},
 rules:[
 {st:1,stack:1,a:'j_torii',b:'j_cave',if:f=>f.at==='j',run:async(a,b)=>{const s=b.slot;S.f.at='';rr();await walk([[s,56,372,1.05],[s,200,386,1.05],[s,200,356,.85]],2000);S.f.at='jc';rr();await sleep(300)}},
 {st:2,a:'j_rooster',b:'j_lantern',dir:'h',if:f=>!f.crow,run:async(a,b)=>{await sleep(600);S.f.crow=1;sfx('crow');await fade(a);await sleep(900)}},
 {st:3,stack:1,eat:1,a:'j_fn2',b:'j_lan2',if:f=>!f.fan,run:async(a,b)=>{await sleep(250);S.f.fan=1;await wtop(a,b);sfx('drum');await sleep(1700)}},
 {st:4,a:'j_lan2',b:'j_cave',dir:'h',if:f=>f.fan&&!f.crack&&f.at==='jc',run:async(a,b)=>{for(let i=0;i<3;i++){sfx('laugh');fly(L('M0,-70 Q34,0 0,70',jV,9)+L('M-18,-46 Q6,0 -18,46',jV,7),[[a.slot,300,200,.7],[a.slot,404,200,1],[b.slot,90,220,.9]],900,{fade:.25,lin:1});await sleep(520)}await sleep(500);S.f.crack=1;sfx('rumble');await fade(b);await sleep(700)}},
 {st:6,stack:1,eat:1,a:'j_moon',b:'j_sakaki',if:f=>!f.mirror,run:async(a,b)=>{S.f.mirror=1;await sleep(200);await wtop(a,b);sfx('chime')}},
 {st:7,a:'j_sakaki',b:'j_cave',dir:'h',if:f=>f.mirror&&f.crack&&f.at==='jc',run:async(a,b)=>{const g=await trace(a.slot,'M600,205 L200,226',"#fff3b8",16,900);sfx('chime');await puls(a.el,[{filter:'brightness(1)'},{filter:'brightness(1.6)'},{filter:'brightness(1)'}],900);g.remove();S.f.dawn=1;sfx('rumble');await fade(b);await sleep(600);await lit();await endChapter()}}],
 steps:[
 {done:f=>f.open,peel:'j_shore',h:'Brama stoi przed obrazem, a nie w nim. Odsuń ją.'},
 {done:f=>f.at==='jc',stack:['j_torii','j_cave'],h:'Morze to tylko jeden z obrazów na parawanie. Przez bramę można wejść do innego, na przykład do groty.'},
 {done:f=>f.crow,adj:['j_rooster','j_lantern','h'],h:'Kogut śpi, bo nie widzi wschodu słońca. Na lampionie przy bramie namalowano coś podobnego.'},
 {done:f=>f.fan,plan:()=>{for(const k of [1,3])if(has('j_fn'+k)){const p=toPair('j_fn'+k,'j_sg'+k);return p&&{...p,x:'Ta łuska ma złą wielkość, odłóż ją na miejsce.'}}return has('j_fn2')?toPair('j_fn2','j_lan2'):toPeel('j_sei2')},h:'Bogowie się zebrali, a lampion zaczął się obracać. Na jego drugiej stronie tańczy Uzume, tylko w dłoni czegoś jej brakuje. Podobny kształt ma jedna złota łuska na morzu.'},
 {done:f=>f.crack,adj:['j_lan2','j_cave','h'],h:'Bogowie na lampionie pękają ze śmiechu. Ten śmiech biegnie w prawo i powinna go usłyszeć nawet Amaterasu.'},
 {done:f=>f.moonTaken,peel:'j_pond',h:'Księżyc w stawie to odbicie. Tutaj da się je wyłowić.'},
 {done:f=>f.mirror,stack:['j_moon','j_sakaki'],h:'Na drzewku obok bramy jest puste, okrągłe miejsce.'},
 {done:f=>f.fin,adj:['j_sakaki','j_cave','h'],h:'Z groty bije smuga światła w lewo. Gdyby Amaterasu zobaczyła w niej własne odbicie...'}]},
{n:'Cztery słońca',num:'V',e:'g',bg:'#e3ab3f',kt:['#dd7420','#b02860','#3c1a80'],pw:['#ea8a28','#b02860','#3c1a80','#f0a860','#ffd79a'],sc:[0,2,4,7,9,12],base:196,t:[['u_0',0]],f:{},card:()=>storyCard(4),
 /* zapis sprzed dodania części z nicią: jest już za graczem */
 init:()=>{if(!S.t.some(t=>t.view[0]==='u')&&!S.f.u4){Object.assign(S.f,{p3:1,u1:1,u2:1,u3:1,u4:1});S.st=[0,1,2,3,4,...S.st.map(i=>i+5)]}},
 settled:()=>uLinks(),
 rules:[
 {st:1,a:'u_g2',b:'u_n1',dir:'h',if:f=>!f.u1,run:(a,b)=>uRun1(a,b)},
 {st:2,a:'u_n1',b:'u_a2',dir:'v',if:f=>f.u1&&!f.u2,run:(a,b)=>uRun2(a,b)},
 {st:3,a:'u_j1',b:'u_a2',dir:'h',if:f=>f.u2&&f.u3!==1&&f.td===2,run:(a,b)=>uRun3(a,b)},
 {st:4,a:'u_g2',b:'u_j1',dir:'v',if:f=>f.u3&&f.u4!==1,run:(a,b)=>uRun4(a,b)},
 ...sunRules(),{st:8,check:()=>finaleOK(),run:async()=>finale()}],
 steps:[
 {done:f=>f.p3||f.u1,plan:()=>uPeel(),h:'Cztery bramy stoją jedna za drugą. Każdą da się odsunąć, tak jak świątynię na samym początku.'},
 {done:f=>f.u1,plan:()=>uPeel()||toPair('u_g2','u_n1','h'),h:'Na amforze Ariadna znowu trzyma kłębek, a pod jej stopami biegnie równa linia. Pod jesionem są trzy korzenie i trzy studnie. Tylko jeden korzeń zaczyna się na tej samej wysokości co ta linia.'},
 {done:f=>f.u2,plan:()=>uPeel()||toPair('u_n1','u_a2','v'),h:'Kłębek wpadł do studni Norn i wisi w szybie, który nie ma dna. W ziemi Majów też są otwory, a pod nimi woda. Szyb i otwór muszą mieć tę samą szerokość.'},
 {done:f=>f.u3===1,plan:()=>uPeel()||((S.f.td??0)===2?toPair('u_j1','u_a2','h'):tapAt('u_j1',(S.f.td??0)<2?0:1)),h:'Podziemna rzeka płynie w lewo, w stronę morza. Na japońskim brzegu jest jaskinia, do której mogłaby wpaść, tylko woda musi w niej stać tak samo wysoko. Smok trzyma dwa klejnoty: w jednym morze jest pełne, w drugim prawie go nie ma.'},
 {done:f=>f.u4===1,plan:()=>uPeel()||toPair('u_g2','u_j1','v'),h:'Żuraw złapał koniec nici i leci w górę. Drugi koniec zwisa z dłoni Ariadny, aż poza ramę malowidła.'},
 {done:f=>f.gn,plan:()=>nestPlan('n'),h:'Każdy świat ma swoją bramę i swoje słońce, ale trzy z nich są puste w środku. Greckie jest największe. To z Północy może w nim zamieszkać, jeśli będzie dokładnie tak duże jak otwór.'},
 {done:f=>f.na,plan:()=>nestPlan('a'),h:'Słońce Północy też czeka, aż ktoś wypełni jego środek. Azteckie świeci w drzwiach świątyni. Zmieniaj powiększenie obu, aż będą pasować.'},
 {done:f=>f.aj,plan:()=>nestPlan('j'),h:'Został ostatni pusty środek, w sam raz na lustro. Wisi między dwiema skałami na morzu.'},
 {done:f=>f.end,plan:()=>sunPlan(),h:'Każda tarcza ma cztery ćwiartki, plansza też. Czerwona nić musi przejść przez wszystkie światy bez przerwy.'}]}
);
/* finał, część zerowa: kłębek Ariadny biegnie przez cztery światy, a nić zamyka się w koło */
const uPeel=()=>{const v=['u_0','u_1','u_2'].find(v=>has(v)&&peelOf(v));return v?toPeel(v):null};
/* ścieżka podana we współrzędnych kafla, przeniesiona na planszę */
const uD=(s,d)=>{const[x,y]=bp(s,0,0);return d.replace(/(-?[\d.]+),(-?[\d.]+)/g,(_,a,b)=>(+a+x).toFixed(1)+','+(+b+y).toFixed(1))};
/* kłębek o promieniu od r0 do r1 toczy się po torze c, a za nim układa się nić d */
function uRoll(s,c,d,ms,r0,r1,o={}){const g=nsG();g.innerHTML=(d?[[INK,7.6],[uR,4.6]].map(([k,w])=>`<path d="${uD(s,d)}" fill="none" stroke="${k}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`).join(''):'')+`<path d="${uD(s,c)}" fill="none"/><g>${kleb(20)}</g>`;
 const e=[...g.children],b=e.pop(),p=e.pop(),T=p.getTotalLength(),l=e.map(x=>{const n=x.getTotalLength();x.style.strokeDasharray=`${n} ${n+9}`;return n});ms/=FAST;let tr=0,lp=0;
 return new Promise(res=>{const t0=performance.now(),f=now=>{const u=Math.min(Math.max((now-t0)/ms,0),1),v=o.fall?u*u:u,q=p.getPointAtLength(v*T),r=r0+(r1-r0)*v;tr+=(v*T-lp)/r*57.3*(o.spin??1);lp=v*T;e.forEach((x,i)=>x.style.strokeDashoffset=l[i]*(1-v));
  b.setAttribute('transform',`translate(${q.x},${q.y+(o.bob?Math.sin(now/130)*1.6:0)}) rotate(${tr*(o.dir||1)}) scale(${r/20})`);b.setAttribute('opacity',o.in&&u<o.in?u/o.in:o.out&&u>1-o.out?(1-u)/o.out:1);if(u<1)requestAnimationFrame(f);else{if(o.hide)b.remove();res(g)}};requestAnimationFrame(f)})}
const uDrop=(s,x,y,c='#d8fbf0')=>Promise.all([0,1,2].map(async i=>{await sleep(i*150);const g=nsG(),[a,b]=bp(s,x,y);g.innerHTML=G(`translate(${a},${b})`,EL(0,0,22,5,'none',`stroke="${c}" stroke-width="3.4"`));g.firstChild.firstChild.style.transformBox='fill-box';g.firstChild.firstChild.style.transformOrigin='center';await anim(g.firstChild.firstChild,[{transform:'scale(.3)',opacity:1},{transform:`scale(${2.6-i*.4})`,opacity:0}],1000,'ease-out');g.remove()}));
async function uRun1(a,b){const s=a.slot,q=b.slot,gs=[];S.f.uh=1;paint(a);sfx('tick');
 gs.push(await uRoll(s,'M204,121 C222,130 232,160 236,198','M194,120 C212,134 214,196 236,210',520,15,15,{fall:1}));sfx('thud');noise(2.4,150,240,.16);
 gs[0].lastChild.remove();gs.push(await uRoll(s,'M236,198 L406,198','M236,210 C246,211 252,211 262,211 L412,211',820,15,14,{hide:1}));
 gs.push(await uRoll(q,'M-6,198 C60,198 112,206 164,228 C214,250 236,266 256,272','M-12,211 C60,211 110,219 160,241 C210,263 230,281 254,287',1300,14,13));gs[2].lastChild.remove();sfx('tick');
 gs.push(await uRoll(q,'M256,272 C270,268 284,276 285,296','M254,287 Q268,286 276,296',360,13,12,{fall:1,out:.3,hide:1}));await sleep(160);noise(.5,900,300,.12);note(deg(4,2),0,1.8,.1,'sine');
 gs.push(await uRoll(q,'M285,336 L285,385','M285,336 L285,384',700,13,13,{in:.2,spin:.2}));S.f.u1=1;delete S.f.uh;paint(a);paint(b);gs.forEach(g=>g.remove());uLinks();await sleep(300)}
async function uRun2(a,b){S.f.u2=1;paint(a);const g=[];noise(.9,900,260,.12);g.push(await uRoll(a.slot,'M285,385 L285,412','M285,340 L285,412',200,13,13,{hide:1,spin:.2}));
 g.push(await uRoll(b.slot,'M285,-12 L285,252','M285,-12 L285,240',620,13,11,{fall:1,spin:.2}));sfx('thud');noise(.7,1400,300,.2);const d=uDrop(b.slot,285,250);paint(b);g.forEach(x=>x.remove());uLinks();note(deg(2,2),0,1.8,.12,'sine');await d}
async function uRun3(a,b){const s=b.slot,q=a.slot,g=[];S.f.u3=.5;paint(b);noise(2.6,240,420,.12);[0,2,4,5,7].forEach((n,i)=>note(deg(n,1),i*.5,2,.08,'sine'));
 g.push(await uRoll(s,'M285,246 C262,247 240,246 -6,246','M285,232 C285,246 270,247 250,247 L-12,247',1700,11,9,{bob:1,hide:1,dir:-1,spin:.35}));g.push(await uRoll(q,'M406,246 L250,246','M412,247 L250,247',1000,9,7,{bob:1,dir:-1,spin:.35}));sfx('chime');await sleep(350);S.f.u3=1;paint(b);const p=fade(a);await sleep(350);g.forEach(x=>x.remove());await p;uLinks();sfx('wind');await sleep(400)}
async function uRun4(a,b){const s=a.slot,q=b.slot,f=S.f;await sleep(300);sfx('wind');f.u4=.5;paint(b);
 const g1=trace(q,'M92,88 C82,58 72,30 72,-6',uR,4.6,900);await uFly('j',[[q,150,150,.8,-40],[q,120,60,.8,-52],[q,96,-40,.8,-64]],900);const G1=await g1;
 const g2=trace(s,'M72,406 C70,330 112,300 109,214 C108,180 107,140 107,108 Q118,124 123,142',uR,4.6,1300);await uFly('g',[[s,96,440,.8,-64],[s,84,300,.8,-50],[s,70,176,.86,-14],[s,62,150,.9,0]],1300);const G2=await g2;f.u4=1;paint(b);await Promise.all([fade(a)]);G1.remove();G2.remove();sfx('chime');await uClose()}
/* żuraw leci: skrzydła poruszają się przez skalowanie, dziób zwrócony w lewo, w stronę ruchu */
function uFly(k,pts,ms){const g=nsG(),p=pts.map(([s,x,y,z,a])=>[...bp(s,x,y),z,a]),n=p.length-1;ms/=FAST;return new Promise(res=>{const t0=performance.now(),f=now=>{const u=Math.min(Math.max((now-t0)/ms,0),1),i=Math.min(n-1,Math.floor(u*n)),w=u*n-i,m=j=>p[i][j]+(p[i+1][j]-p[i][j])*w;g.innerHTML=G(`translate(${m(0).toFixed(1)},${m(1).toFixed(1)}) scale(${(-m(2)).toFixed(3)},${m(2).toFixed(3)}) rotate(${m(3).toFixed(1)})`,tsuruF(k,Math.cos((now-t0)/95).toFixed(2)));if(u<1)requestAnimationFrame(f);else{g.remove();res()}};requestAnimationFrame(f)})}
/* światło obiega całą nić, a w każdym obrazie, który mija, zapala się słońce */
async function uClose(){const T={g:has('u_g2')},o=k=>S.t.find(t=>/^u_/.test(t.view)&&t.view[2]===k);'naj'.split('').forEach(k=>T[k]=o(k));
 const go1=[['g',0],['n',1],['a',3],['j',2]];if(go1.some(([k,s])=>T[k].slot!==s)){go1.forEach(([k,s])=>{T[k].slot=s;place(T[k])});sfx('move');await sleep(420)}
 for(const[k,v]of[['n','u_n1'],['a','u_a2']])if(T[k].view!==v){await fade(T[k],v)}uLinks();await sleep(1100);sfx('lit');
 const L0=[['g','M194,120 C212,134 214,196 262,211 L412,211',620],['n','M-6,211 C60,211 110,219 160,241 C210,263 230,281 254,287 L262,292 C276,300 285,318 285,340 L285,412',900],['a','M285,-6 L285,232 C284,246 270,247 250,247 L-12,247',900],['j','M406,247 L262,247 C180,247 112,200 88,120 C78,84 72,40 72,-12',900],['g','M72,406 C70,330 112,300 109,214 C108,180 107,140 107,108 L123,142',700]];
 const light=C(0,0,46,'url(#glow)')+C(0,0,8,'#fff'),w=[],rm=[];for(const[i,[k,d,ms]]of L0.entries()){rm.push(await slide(light,uD(T[k].slot,d),ms,{trail:'#ffe9a8',w:5,keep:1}));rm.at(-1).lastChild.remove();note(deg([0,2,4,5,7][i],2),0,2.4,.12,'sine');if(i){const e=rm[i],t=T[k];w.push((async()=>{await go(t,'f_'+k+'0','fade');busy=true;})());setTimeout(()=>anim(e,[{opacity:1},{opacity:0}],600),200/FAST)}}
 anim(rm[0],[{opacity:1},{opacity:0}],600);await Promise.all(w);busy=true;rm.forEach(e=>e.remove());unlink();sfx('chime');await sleep(500)}
/* nić biegnie też w szparach między kaflami */
function uLinks(){if(!S||S.ch!==4)return;unlink();const f=S.f,k=(on,a,b,dir,x,y)=>{const p=has(a),q=has(b);if(!on||!p||!q||!beside(p,q,dir))return;const g=nsG(),h=dir==='h',[X,Y]=bp(p.slot,h?399:x,h?y:399);g.setAttribute('class','kl');g.innerHTML=uL(h?`M${X},${Y} h${GAP+2}`:`M${X},${Y} v${GAP+2}`);ov.prepend(g)};
 k(f.u1,'u_g2','u_n1','h',0,211);k(f.u2,'u_n1','u_a2','v',285,0);k(f.u3===1,'u_j1','u_a2','h',0,247);k(f.u4===1,'u_g2','u_j1','v',72,0)}
/* finał, część pierwsza: słońce y wchodzi w otwór słońca x, gdy oba są w pasujących powiększeniach.
   Kolejność jest dowolna, więc y może trafić także do złożenia, w którym x już siedzi. */
const topOf=x=>{while(x!=='g'&&S.f[SFLG[x]])x=SUP[x];return x},kOf=t=>+t.view.at(-1);
function sunRules(){const o=[];for(const y of 'naj')for(let x=SUP[y];;x=SUP[x]){const ok=f=>!f[SFLG[y]]&&topOf(SUP[y])===x;
 for(let i=0;i<3;i++){const j=i-SOFF[y]+SOFF[x];if(j<0||j>2)continue;const y1='fr_'+y+i,x1='fr_'+x+j;
  o.push({stack:1,eat:1,mute:1,a:y1,b:v=>v===x1||v==='f_'+x+j,if:ok,run:(a,b)=>nest(a,b,y)});
  if(x!=='g')o.push({stack:1,eat:1,mute:1,a:x1,b:v=>v===y1||v==='f_'+y+i,if:ok,run:(a,b)=>nest(a,b,y,1)})}
 if(x==='g')break}return o}
async function nest(a,b,y,over){const f=S.f,s=b.slot,r=sunR(over?a.view[3]:/^fr/.test(b.view)?b.view[3]:b.view[2],kOf(over?a:b));sfx('match');f[SFLG[y]]=1;
 const dark=S.t.filter(t=>t.view.slice(0,4)==='fd_'+y);
 if(over){dark.push(b);a.slot=s;await fade(a)}else await wtop(a,b)
 fly(C(0,0,r.toFixed(1),'none','stroke="#fff3b0" stroke-width="9"'),[[s,200,200,.55],[s,200,200,1.12]],900,{fade:.6});sfx('chime');
 await Promise.all(dark.map(t=>anim(t.el,[{opacity:1,scale:1},{opacity:0,scale:.82}],750)));dark.forEach(kill);
 if(f.gn&&f.na&&f.aj)await suns(S.t.find(t=>t.view.slice(0,3)==='f_g'))}
/* wszystkie cztery razem: obracają się i rozlatują na cztery pola jako całe tarcze */
async function suns(b){const f=S.f;await sleep(400);while(kOf(b)<2){await go(b,'f_g'+(kOf(b)+1),'in',hsOf(b.view)[0].r);busy=true;await sleep(150)}
 const g=nsG(),[x,y]=bp(b.slot,200,200),rs=[...'gnaj'].map((c,i,a)=>a.slice(0,i).reduce((r,q)=>r*SRAT[q],sunR('g',2)));g.setAttribute('transform',`translate(${x},${y})`);
 g.innerHTML=[...'gnaj'].map((c,i)=>`<g>${G(`scale(${(rs[i]/100).toFixed(4)})`,SUN[c]())}</g>`).join('')+`<g>${flame(0,14,1.1)}</g>`;const k=[...g.children];b.el.classList.remove('sp');b.el.querySelector('.win').innerHTML=`<svg class="art" viewBox="0 0 400 400">${gateV('g',2)}</svg>`;b.el.querySelector('.out').remove();sfx('lit');anim(k[4],[{opacity:0},{opacity:1}],700);
 await Promise.all(k.slice(0,4).map((e,i)=>anim(e,[{transform:'rotate(0deg)'},{transform:`rotate(${i%2?-180:180}deg)`}],3400,'ease-in-out')));await sleep(250);
 f.four=1;S.t.filter(t=>t!==b).forEach(kill);const ts=[['a',0],['g',1],['j',2],['n',3]].map(([c,s])=>{const t=mk('e_'+c,s);t.el.style.opacity=0;return[c,s,t]});
 const bs=b.slot;await Promise.all([anim(b.el,[{opacity:1},{opacity:0}],900),anim(k[4],[{opacity:1},{opacity:0}],500)]);kill(b);g.remove();sfx('chime');
 const fl=await Promise.all(ts.map(([c,s])=>fly(SUN[c](),[[bs,200,200,rs['gnaj'.indexOf(c)]/100],[s,200,200,1.656,c==='g'||c==='j'?90:-90]],1300,{keep:1})));
 await Promise.all(ts.map(([,,t])=>anim(t.el,[{opacity:0},{opacity:1}],800)));fl.forEach(e=>e.remove());ts.forEach(([,,t])=>{t.el.style.opacity='';t.el.getAnimations().forEach(a=>a.cancel())})}
function nestPlan(y){const x=topOf(SUP[y]),d=SOFF[y]-SOFF[x],find=c=>S.t.find(t=>t.view.slice(0,-1)==='f_'+c||t.view.slice(0,-1)==='fr_'+c),A=find(y),B=find(x);if(!A||!B)return null;
 const ring=t=>t.view[1]==='r',ka=kOf(A),kb=kOf(B),put=(slot,peel)=>({t:A,slot,peel}),back=(t,c)=>{const p=toPair(t.view,'fd_'+c+kOf(t));return p&&{...p,x:'To słońce ma złą wielkość. Odłóż je na miejsce.'}};
 if(ring(A)&&ring(B))return ka-kb===d?put(B.slot):back(A,y);
 if(ring(A)){const k=ka-d;return k<0||k>2?back(A,y):nav(B,'f_'+x+k)||put(B.slot)}
 if(ring(B)){const k=kb+d;return k<0||k>2?back(B,x):nav(A,'f_'+y+k)||put(B.slot,1)}
 const k=[0,1,2].filter(k=>k-d>=0&&k-d<=2).sort((p,q)=>Math.abs(p-ka)+Math.abs(p-d-kb)-Math.abs(q-ka)-Math.abs(q-d-kb))[0];
 return nav(A,'f_'+y+k)||nav(B,'f_'+x+(k-d))||put(B.slot,1)}
const CW=[0,1,3,2],ORD='gnaj';
function finaleOK(){return !S.f.end&&S.t.length===4&&S.t.every(t=>t.view[0]==='e'&&t.view[3]===String(t.slot))&&(()=>{const o=CW.map(s=>ORD.indexOf(at(s).view[2]));return o.every((c,i)=>o[(i+1)%4]===(c+1)%4)})()}
function sunPlan(){let best=null;for(let r=0;r<4;r++){const m={};CW.forEach((sl,i)=>m[ORD[(i+r)%4]]=sl);const c=S.t.filter(t=>m[t.view[2]]!==t.slot).length;if(!best||c<best.c)best={c,m}}
 const w=S.t.find(t=>best.m[t.view[2]]!==t.slot);if(w)return{t:w,slot:best.m[w.view[2]]};const z=S.t.find(t=>t.view[3]!==String(t.slot));return nav(z,z.view.slice(0,3)+z.slot)}
const endOrd=()=>S&&S.t.length===4&&S.t.every(t=>/^[ez]_/.test(t.view))?CW.map(s=>at(s).view[2]):'gnaj';
const quad=()=>[[-1,-1],[0,-1],[0,0],[-1,0]].map(([x,y],i)=>[x,y,endOrd()[i]]).map(([x,y,c])=>`<svg x="${x*370}" y="${y*370}" width="370" height="370" viewBox="${x*370} ${y*370} 370 370">${DISC[c]()}</svg>`).join('');
async function endChapter(){const ch=S.ch;S.f.fin=1;step(lv().steps.length-1);await sleep(900);const m=[...lv().lock.m];S.m=m;save();showMand(m);const e=$('#mand');await anim(e,[{opacity:0,scale:.6,rotate:'-20deg'},{opacity:1,scale:1,rotate:'0deg'}],1100);e.getAnimations().forEach(a=>a.cancel());busy=false}
/* mandala: pierścienie obracają się co 45 stopni i zależnie od rozdziału pociągają inne */
const m4=x=>((x%4)+4)%4,lockOK=m=>m.every(r=>m4(r)===m4(m[0]));
function lockPlan(){const mv=lv().lock.mv,k=m=>m.join(''),s=S.m.map(m4),q=[[s,-1]],seen=new Set([k(s)]);while(q.length){const[m,a]=q.shift();if(lockOK(m))return{h:lv().lock.h,ring:Math.max(a,0)};mv.forEach((d,i)=>{const n=m.map((r,j)=>m4(r+d[j]));if(!seen.has(k(n))){seen.add(k(n));q.push([n,a<0?i:a])}})}return{h:lv().lock.h,ring:0}}
const ringT=()=>document.querySelectorAll('#mand .ring').forEach((g,i)=>g.style.transform=`rotate(${S.m[i]*45}deg)`);
function showMand(m){S.m=[...m];clearMarks();hintLvl=0;hintUI(dif()===2?'':lv().lock.h);const e=document.createElementNS('http://www.w3.org/2000/svg','svg');e.id='mand';e.setAttribute('viewBox','-406 -406 812 812');e.innerHTML=mandala(lv().e);board.append(e);ringT();
 const tap=g=>{if(busy||!g)return;audioOn();const i=+g.dataset.i;lv().lock.mv[i].forEach((d,j)=>S.m[j]+=d);ringT();sfx('ring');note(deg(i*2),0,1.8,.14);save();if(lockOK(S.m))bloom()};
 e.addEventListener('click',v=>tap(v.target.closest('.ring')));e.addEventListener('keydown',v=>{if(v.key==='Enter'||v.key===' '){v.preventDefault();tap(v.target.closest('.ring'))}})}
async function bloom(){busy=true;const q=S,ch=S.ch,e=$('#mand');hintUI();await sleep(650);sfx('match');
 e.querySelectorAll('.hal').forEach((h,i)=>anim(h,[{transform:'none'},{transform:`rotate(${i%2?-30:30}deg) scale(1.12)`},{transform:`rotate(${i%2?-60:60}deg)`}],3000,'ease-in-out'));
 const g=document.createElementNS(e.namespaceURI,'circle');g.setAttribute('r',400);g.setAttribute('fill','url(#glow)');g.style.pointerEvents='none';e.append(g);anim(g,[{opacity:0,transform:'scale(.1)'},{opacity:1,transform:'scale(1)'},{opacity:0,transform:'scale(1.5)'}],2400);
 sfx('lit');step(lv().steps.length);await sleep(3100);if(S!==q)return;S.done=1;G0.open=Math.max(G0.open,ch+2);store.set('ogolne',G0);const ng=goNext('gra',ch,ch+1);await start(ch+1,ng)}
const ringSun=()=>rot(24,i=>P(petal(330,i%2?440:480,40),[gv('#fff3a8','#ffbe3a','#f2801e'),gv('#ff9c5e','#f23c40','#a8145a'),gv('#fffef2','#ffe6ae')][i%3],`stroke="${INK}" stroke-width="4"`));
async function finale(){const g=nsG();sfx('chime');await sleep(700);g.innerHTML=`<g transform="translate(406,406)"><g class="sunS"><circle r="620" fill="url(#glow)"/>${ringSun()}<g class="spinslow">${quad()}</g></g></g>`;const s=g.querySelector('.sunS');await anim(s,[{opacity:0},{opacity:1}],1200);sfx('lit');S.f.end=1;
 S.t.forEach(t=>{t.view='z_'+t.view[2];paint(t)});await anim(s,[{scale:1},{scale:1.06},{scale:.5}],2600);sfx('chime');step(8);save();showEnd()}
function showEnd(){busy=true;rr();if(!ov.querySelector('.sunS'))ov.innerHTML=`<g transform="translate(406,406)"><g class="sunS" style="scale:.5"><circle r="620" fill="url(#glow)"/>${ringSun()}<g class="spinslow">${quad()}</g></g></g>`;endBox('Słońce wróciło','','nis')}
const endBox=(h,p,c='')=>{const e=$('#fin');endBox.q=[h,p,c];e.className=c;e.querySelector('h2').textContent=nbs(tr(h));e.querySelector('p').textContent=nbs(tr(p));$('#fBook').textContent=tr(S&&S.ch>4?'Galeria':'Otwórz kodeks');e.hidden=false};
/* ================= WSTĘP BEZ SŁÓW: jedno słońce rozpada się na cztery, a światy po kolei gasną ================= */
async function prolog(){if(FAST>1&&!/wstep/.test(location.search)||matchMedia('(prefers-reduced-motion:reduce)').matches)return null;
 const Q={g:[0,0],n:[412,0],a:[0,412],j:[412,412]},O=[...'gnaj'],R0=O.map((c,i)=>O.slice(0,i).reduce((r,q)=>r*SRAT[q],330)),e=document.createElement('div');e.id='pro';
 e.innerHTML=`<svg viewBox="0 0 812 812" aria-hidden="true">${O.map(c=>`<g class="pg" opacity="0"><svg x="${Q[c][0]}" y="${Q[c][1]}" width="400" height="400" viewBox="0 0 400 400">${GATE[c]()}<g class="pd" opacity="0">${R(0,0,400,400,'#0a1030','opacity=".8"')}${stars(90+Q[c][0]+Q[c][1],46,'#fff',220)}${c==='g'?trav(236,364,.92)+`<g class="pl">${C(260,341,74,'url(#glow)')+trav(236,364,.92,1)}</g>`:''}</g></svg></g>`).join('')}<circle class="pw" cx="406" cy="406" r="620" fill="url(#glow)"/>${O.map(c=>`<g class="ps"><g>${SUN[c]()}</g></g>`).join('')}</svg><button class="sec">${tr('Pomiń')}</button>`;
 document.body.append(e);const q=s=>[...e.querySelectorAll(s)],gs=q('.pg'),ds=q('.pd'),ps=q('.ps'),w=q('.pw')[0],root=e.firstChild,T=(x,y,r,k=1)=>`translate(${x}px,${y}px) scale(${(r/100*k).toFixed(4)})`;let off=0;
 ps.forEach((p,i)=>{p.style.transform=T(406,406,R0[i])});
 const run=async()=>{const st=[
  async()=>{sfx('lit');ps.forEach((p,i)=>anim(p.firstChild,[{transform:'rotate(0deg)'},{transform:`rotate(${i%2?-150:150}deg)`}],3300,'cubic-bezier(.3,0,.3,1)'));await anim(e,[{opacity:0},{opacity:1}],700);await sleep(2300)},
  async()=>{sfx('rumble');await Promise.all([0,1,2,3].map(j=>anim(ps[j],[0,1,2,3,4,5].map(n=>({transform:T(406+(n%2?5:-5)*(n%5?1:0),406+(n%3-1)*3*(n%5?1:0),R0[j])})),520,'linear')))},
  async()=>{sfx('wind');anim(w,[{opacity:1},{opacity:0}],900);gs.forEach((g,i)=>anim(g,[{opacity:0},{opacity:1}],1200));await Promise.all(ps.map((p,i)=>anim(p,[{transform:T(406,406,R0[i])},{transform:T(Q[O[i]][0]+200,Q[O[i]][1]+200,sunR(O[i],0))}],1500)));await sleep(900)},
  ...[3,2,1,0].map((i,k)=>async()=>{note(deg(5-k*2,.5),0,1.8,.2,'sine');const[x,y]=Q[O[i]],r=sunR(O[i],0);anim(ds[i],[{opacity:0},{opacity:1}],800);await anim(ps[i],[{transform:T(x+200,y+200,r),opacity:1},{transform:T(x+200,y+200,r,1.12),opacity:1,offset:.25},{transform:T(x+200,y+200,r,.2),opacity:0}],850);await sleep(120)}),
  async()=>{await sleep(450);sfx('in');root.style.transformOrigin='0 0';await anim(root,[{transform:'none'},{transform:'scale(2.03)'}],1200);await sleep(500)},
  async()=>{sfx('out');await anim(q('.pl')[0],[1,.35,.85,.2,.5,0].map(opacity=>({opacity})),1000,'linear');await sleep(600)}];
  for(const f of st){if(off)return;await f()}};
 const stop=new Promise(r=>{const k=ev=>{if(ev.type==='keydown'&&ev.key==='Tab')return;removeEventListener('keydown',k);off=1;r()};e.onclick=k;addEventListener('keydown',k);e.end=()=>removeEventListener('keydown',k)});
 e.querySelector('button').focus({preventScroll:true});await Promise.race([run(),stop]);e.end();return e}
async function begin(){busy=true;const e=await prolog();start(0);if(e)setTimeout(()=>e.remove(),800)}
