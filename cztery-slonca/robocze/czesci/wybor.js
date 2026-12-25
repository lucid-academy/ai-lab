/* ================= PLANSZA TRYBÓW I TRUDNOŚCI: otwiera się po samouczku, a sama trudność także z menu ================= */
const TK=['gra','mandala','witraz'],WY={};
/* napisy na przyciskach trybów, wspólne dla menu i tej planszy */
const trybT=()=>{const g=saved('gra'),q=(k,M)=>{const m=saved(k);return!m?'Zacznij':m.f.end&&nextM(M)==null?'Zagraj od nowa':'Graj dalej'};return[!g?'Zacznij':g.f.end?'Zagraj od nowa':'Graj dalej',q('mandala',MM()),q('witraz',MW())]};
/* wejście do trybu w miejscu, w którym gracz skończył */
const graj=i=>{audioOn();let g=saved(TK[i]);if(!i){if(g&&g.f.end)g=null;return g?start(g.ch,g):begin()}const M=i>1?MW():MM(),n=nextM(M)??M[0];g&&!g.f.end?start(g.ch,g):start(n,savedL(n))};
const difT=i=>{const d=(G0.df||{})[TK[i]];return d===0||d===1||d===2?d:null};
/* pytanie o trudność: przy pierwszym wejściu do trybu i przy grze od początku */
const wejdz=(i,go,od0)=>difT(i)==null||od0?trud(i,go):go();
const wyO=()=>`<svg viewBox="0 0 812 812" aria-hidden="true">${[...'gnja'].map((k,s)=>{const[x,y]=bp(s,0,0);return`<svg x="${x}" y="${y}" width="400" height="400" viewBox="0 0 400 400">${GATE[k]()}</svg>`}).join('')}<g transform="translate(406,406) scale(.62)"><circle r="620" fill="url(#glow)"/><g class="spinslow">${ringSun()}${quad()}</g></g></svg>`,
 wyM=()=>`<svg viewBox="-406 -406 812 812" aria-hidden="true"><g class="spinslow">${FULL[4](1)}</g></svg>`,
 wyW=()=>{const A='M46,390 V178 C46,100 118,40 200,14 C282,40 354,100 354,178 V390Z';return`<svg viewBox="26 0 348 404" aria-hidden="true"><defs><clipPath id="wyk"><path d="${A}"/></clipPath></defs><g clip-path="url(#wyk)">${siatk(200,206,[118,146,176,208,250,300],24,(i,j)=>sz(kbr(j/24+i*.05)),{z:1,w:3})}${C(200,206,122,OL)}<svg x="80" y="86" width="240" height="240" viewBox="-406 -406 812 812">${FULL[15](1)}</svg></g>${P(A,'none',`stroke="${OL}" stroke-width="17" stroke-linejoin="round"`)}${P(A,'none','stroke="#ffb23a" stroke-width="6.500" stroke-linejoin="round"')}</svg>`};
const WYB=[['Opowieść','Zapalasz zgasłe słońca Grecji, Północy, Majów i Azteków oraz Japonii.','5 rozdziałów i notki o mitach',wyO],
 ['Mandale','Same wzory, bez fabuły. Każda mandala to inna zagadka.','15 coraz trudniejszych poziomów',wyM],
 ['Witraże','Kolorowe szkła i światło odsłaniają ukryte obrazy.','5 okien, w każdym tęcza z mitów',wyW]];
/* Zagadki są na każdym poziomie trudności te same. Zmienia się tylko to, kiedy zaświecą się miejsca, które coś robią (SWT w silniku). */
const TRU=[['Łatwy','Stuknij planszę, a zaświecą się miejsca, które coś robią. Po 3 sekundach bez ruchu zaświecą się same.'],
 ['Normalny','Szukasz bez pomocy. Miejsca zaświecą się dopiero po 6 sekundach bez ruchu.'],
 ['Trudny','Nic się samo nie zaświeca. Podpowiada tylko żarówka, gdy ją stukniesz.']];
/* obrazek do karty: ten sam dom w dzień i w nocy, z tym, co pomaga na danym poziomie */
const zarP='M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.5.9 1.200.9 2.100h5.200c0-.9.3-1.600.9-2.100A6 6 0 0 0 12 3z';
const truO=d=>{const pl=C(92,96,62,'#fff6df',`stroke="${smO}" stroke-width="6"`),kr=C(235,199,54,'#ffe9a0','opacity=".3"')+C(235,199,54,'none','stroke="#ffd968" stroke-width="15" opacity=".55"')+C(235,199,54,'none','stroke="#fff" stroke-width="7"');
 return`<svg viewBox="0 0 400 400" aria-hidden="true">${V.sm_b.draw(d?{}:{day:1})}${d<2?kr:R(0,0,400,400,'#070326','opacity=".5"')}${d===0?G('translate(246,214) scale(1.7)',P(DLON,'#fffaf0',`stroke="${smO}" stroke-width="4" stroke-linejoin="round"`)):d===1?pl+P('M92,96 V48 A48,48 0 0 1 133.600,120Z','#ffb23a')+L('M92,52 V96 L128,117',smO,8,'stroke-linecap="round" stroke-linejoin="round"')+C(92,96,7,smO):pl+G('translate(38,41) scale(4.500)',P(zarP,'#ffd23a',`stroke="${smO}" stroke-width="1.500" stroke-linecap="round" stroke-linejoin="round"`))}</svg>`};
/* trzy słupki: ile z nich świeci, tak trudny jest poziom */
const truI=d=>`<svg viewBox="0 0 24 24" aria-hidden="true">${[0,1,2].map(i=>`<rect x="${3+i*7}" y="${15-i*5}" width="4.500" height="${6+i*5}" rx="1.500" opacity="${i<=d?1:.35}"/>`).join('')}</svg>`;

/* wspólna nakładka: rys wypełnia ją treścią (i robi to jeszcze raz po zmianie języka), esc to wyjście; od=1 otwiera ją od razu, bo pod spodem nic nie ma */
async function okW(rys,esc,od){let e=$('#wyb');if(e&&e.zm)return;const M=$('#menu'),st=!!e;if(!st){e=document.createElement('div');e.id='wyb';e.setAttribute('role','dialog');document.body.append(e);e.kl=v=>{if(v.key==='Escape'){v.preventDefault();e.esc()}};addEventListener('keydown',e.kl)}
 e.esc=esc;(WY.jz=()=>{rys(e);e.insertAdjacentHTML('beforeend',jezP());nbT(e)})();e.scrollTop=0;const k=[...e.querySelectorAll('.wyk button')],wej=(d,o)=>{if(!galRm())k.forEach((b,i)=>b.animate([{opacity:0,transform:'translateY(26px)'},{opacity:1,transform:'none'}],{duration:520,delay:d+i*o,easing:'ease-out',fill:'backwards'}))};
 if(st)wej(0,90);else if(!od){wej(260,130);await anim(e,[{clipPath:'circle(0% at 50% 50%)'},{clipPath:'circle(75% at 50% 50%)'}],700);e.getAnimations().forEach(a=>a.cancel())}
 if(e.zm)return;if(!st){menu();M.inert=true}(e.querySelector('.wyk [aria-pressed=true]')||e.querySelector('.wyk button')).focus({preventScroll:true,focusVisible:false})}
/* zamknięcie: f to następny ekran, a ms mówi, kiedy zdążył już zasłonić nakładkę */
function zamW(f,ms){const e=$('#wyb');if(!e||e.zm)return;e.zm=1;WY.jz=null;removeEventListener('keydown',e.kl);G0.pw=3;store.set('ogolne',G0);$('#menu').inert=false;audioOn();if(f)f();if(ms)setTimeout(()=>e.remove(),ms/FAST);else anim(e,[{opacity:1},{opacity:0}],280).then(()=>e.remove())}
const kaW=(T,cta)=>T.map(([n,o,l,a,w],i)=>`<button data-i="${i}"${w==null?'':` aria-pressed="${w}"`}>${a}<span><b>${tr(n)}</b><span>${tr(o)}</span>${l?`<small>${tr(l)}</small>`:''}<i class="cta">${tr(cta(i))}</i></span></button>`).join('');
function wybor(od){if($('#wyb'))return;otwT(od)}
/* tryby */
const otwT=od=>okW(e=>{const T=trybT();e.setAttribute('aria-label',tr('Tryby gry'));
 e.innerHTML=`<div><h1>${tr('Trzy tryby gry')}</h1><div class="wyk">${kaW(WYB.map(([n,o,l,a])=>[n,o,l,a()]),i=>T[i])}</div><p>${tr('Tryb możesz zmienić w menu, kiedy chcesz. W każdym gra pamięta twoje miejsce.')}</p><div class="row"><button class="sec">${tr('Maluj sam')}</button><button class="sec">${tr('Menu')}</button></div></div>`;
 e.querySelectorAll('.wyk button').forEach((b,i)=>b.onclick=()=>{const go=()=>graj(i);difT(i)==null||T[i]!=='Graj dalej'?trud(i,go,1):zamW(go,850)});const[m,z]=e.querySelectorAll('.sec');m.onclick=()=>zamW(()=>$('#mMal').click());z.onclick=()=>zamW()},()=>zamW(),od);
/* trudność trybu i; go to gra, którą trzeba potem zacząć (bez go tylko zmienia ustawienie), wr=1 wraca do planszy trybów */
const trud=(i,go,wr)=>{const wst=()=>wr?otwT():zamW();return okW(e=>{const d=difT(i);e.setAttribute('aria-label',tr('Poziom trudności'));
 e.innerHTML=`<div><h1>${tr('Poziom trudności')}</h1><div class="wyk tru">${kaW(TRU.map(([n,o],k)=>[n,o,'',truO(k),d===k]),()=>go?'Graj':'Wybierz')}</div><p>${tr('Zagadki są na każdym poziomie takie same. Trudność zmienisz w ustawieniach, kiedy chcesz.')}</p><div class="row"><button class="sec">${tr('Wróć')}</button></div></div>`;
 e.querySelectorAll('.wyk button').forEach((b,k)=>b.onclick=()=>{G0.df={...G0.df,[TK[i]]:k};snd();zamW(go||menu,go?850:0)});e.querySelector('.sec').onclick=wst},wst)};

/* ================= PIERWSZE URUCHOMIENIE: intro, samouczek, plansza trybów ================= */
/* G0.pw: 1 po intrze, 2 po samouczku, 3 po planszy; dzięki temu strona otwarta na nowo wraca w to samo miejsce */
async function pierw(){$('#menu').hidden=true;let e=null;if(!G0.pw){e=await intro();G0.pw=1;store.set('ogolne',G0)}if(G0.pw<2)start('sam');else wybor(1);if(e)setTimeout(()=>e.remove(),760)}
/* powtórka z menu */
async function intoP(){const e=await intro(1);if(!e)return;menu();await anim(e,[{opacity:1},{opacity:0}],400);e.remove()}
