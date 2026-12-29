/* ================= ZWÓJ: opowieść obok planszy ================= */
/* Poziom z polem zw ma obok planszy panel: obrazek, tytuł, kilka zdań mitu i linijkę, co dalej. Panel zmienia się razem z ruchami, więc historię poznaje się w trakcie gry.
   zw: {t:[[tytuł,zdania,co dalej],...] karty; null zamiast tytułu: opowieść z poprzedniej karty zostaje, a zmienia się tylko „co dalej”, n:[numer notki w kodeksie dla każdej karty], i():karta wynikająca z tego, co już zrobione, od:{st:karta} karta, która wchodzi już na początku ruchu,
        o(i):obrazek 300x200, pas:1 obrazki leżą obok siebie na pasie, który się przesuwa, ci: o ile przyciemnić tło pod panelem, wp:1 podpowiedź od razu pokazuje ruch, bo o co chodzi, mówi już panel,
        pyt:{i:karta na czas pytań, n:ile pytań, o:[[imię,obrazek 200x200,kto to]], q:[[pytanie,numer odpowiedzi]], k:zdanie na koniec}} */
const zwEl=$('#zw'),zwQ=s=>zwEl.querySelector(s);
/* zwJ0: karta, z której pochodzi widoczny tytuł i opowieść */
let zwJ0=-1;
/* zwJ: karta na ekranie, zwD: karta, do której doszła gra (starsze można obejrzeć jeszcze raz), zwO1: ostatnio narysowany obrazek celu */
let zwJ=-1,zwD=-1,zwO1='',zwPyt=null;
/* wyłączony w ustawieniach panel znika od razu, ale zaczęte pytania da się dokończyć */
const zwC=()=>S&&lv().zw&&(G0.zw!==0||zwPyt)?lv().zw:null,zwSv=s=>`<svg viewBox="0 0 300 200" preserveAspectRatio="none" aria-hidden="true">${s}</svg>`;
/* od jakiego stopnia zaczyna się podpowiedź: 0 najpierw słowa, 1 od razu ruch */
const zwH0=()=>{const z=zwC();return z&&z.wp&&dif()!==2?1:0};
/* nowy poziom: panel się pojawia albo znika, a podpowiedź przenosi się do niego spod planszy */
function zwojL(){const z=zwC();zwojX();document.body.classList.toggle('zw',!!z);document.body.style.setProperty('--ci',z&&z.ci||0);zwEl.hidden=!z;zwJ=zwD=zwJ0=-1;zwO1='';(z?zwQ('.zh'):$('#game')).append(hintBox);if(!z){zwQ('.zwo').innerHTML=zwQ('.zs').innerHTML='';return}
 zwEl.className=z.pas?'pas':'okn';zwQ('.zwo').innerHTML=z.pas?`<div class="zt">${`<div class="zk kr">${zwSv(z.pas(0))}</div><div class="zk kr">${zwSv(z.pas(z.t.length-1))}</div>`+rep(z.t.length,()=>'<div class="zk"></div>')}</div>`:'';zwQ('.zs').style.setProperty('--zk',z.t.length>8?5:4);zwQ('.zs').innerHTML=z.pas?rep(z.t.length,i=>`<button data-i="${i}"></button>`):'';zwojU()}
/* gra doszła do karty i; rusza: ruch dopiero się zaczął, więc na linijkę „co dalej” jest za wcześnie */
function zwojU(i,rusza){const z=zwC();if(!z||zwPyt)return;zwD=i??z.i();zwojK(zwD,rusza)}
function zwojK(i,rusza){const z=zwC();let j=i;while(z.t[j][0]==null)j--;const[t,p]=z.t[j],c=z.t[i][2],nowa=i!==zwJ,ms=FAST>1?1:600;zwJ=i;
 if(j!==zwJ0){zwJ0=j;zwQ('h2').textContent=nbs(tr(t));zwQ('.zp').textContent=nbs(tr(p));const n=z.n&&z.n[i];zwQ('.zwi').hidden=n==null;zwQ('.zx').animate([{opacity:0,translate:'0 6px'},{opacity:1,translate:'0'}],{duration:ms,easing:'ease-out'});
  /* karta pokazuje to samo co notka, więc notka od razu jest w kodeksie i nie czeka na niej czerwona kropka */
  if(n!=null){[G0.notes,G0.seen].forEach(a=>a.includes(n)||a.push(n));badge();store.set('ogolne',G0)}}
 const s=rusza||dif()===2||i!==zwD||!c?'':nbs(tr(c)),e=zwQ('.zc');if(e.textContent!==s){e.textContent=s;if(s)e.animate([{opacity:0},{opacity:1}],{duration:ms})}
 if(!z.pas){const o=z.o(i);if(o!==zwO1){zwO1=o;zwQ('.zwo').innerHTML=zwSv(o)}return}
 if(!nowa)return;const k=zwEl.querySelectorAll('.zk:not(.kr)'),b=zwEl.querySelectorAll('.zs button');
 /* rysuje się tylko to, co już było, a reszta pasa jest pusta jak niedokończona waza */
 k.forEach((e,j)=>{const w=j<=zwD?1:0;if(e.dataset.w!=w){e.dataset.w=w;const s=zwSv(w?z.o(j):z.pas(j));e.innerHTML=s;b[j].innerHTML=s}b[j].disabled=!w;b[j].setAttribute('aria-label',w?tr(z.t[j][0]):'?');b[j].setAttribute('aria-current',j===i);b[j].classList.toggle('ter',j===zwD)});
 zwQ('.zt').style.setProperty('--i',i)}
/* po zmianie języka wszystko rysuje się od nowa, bo podpisy są też na obrazkach */
function zwojR(){const z=zwC();if(!z)return;const i=zwJ;zwJ=zwJ0=-1;zwO1='';zwEl.querySelectorAll('.zk').forEach(e=>delete e.dataset.w);zwojK(i);if(zwPyt)zwPyt.jz()}
/* zmiana trudności w środku gry: na trudnym znika linijka „co dalej” */
function zwojT(){if(!zwC())return;hintLvl=zwH0();hintUI(S.m&&!S.done&&dif()!==2?lv().lock.h:'');zwojK(zwJ)}
zwQ('.zs').onclick=e=>{const b=e.target.closest('button');if(b)zwojK(+b.dataset.i)};
zwQ('.zwi').onclick=()=>{const z=zwC();if(z&&z.n[zwJ]!=null)codex(z.n[zwJ])};

/* w kodeksie nad notkami rozdziału leżą naraz wszystkie sceny, do których gra już doszła */
const zwKod=i=>{const z=CH[i]&&CH[i].zw;if(!z||!z.pas||!z.n.some(n=>G0.notes.includes(n)))return'';return`<section class="zwk"><div>${z.t.map(([t,p],j)=>{const n=z.n[j];return n==null||!G0.notes.includes(n)?'':`<figure>${zwSv(z.o(j))}<h3>${nbs(tr(t))}</h3><p>${nbs(tr(p))}</p></figure>`}).join('')}</div></section>`};

/* ---------- pytania na koniec rozdziału ----------
   Na czterech polach stoją postacie z opowieści, a gracz stuka tę, o którą pyta ogień. Zła odpowiedź nic nie kosztuje: mówi tylko, kto to jest. Żarówka przesuwa pas na scenę z odpowiedzią */
const zwojX=()=>{$('#zpy')?.remove();board.inert=false;zwPyt=null};
function zwojP(){const z=zwC(),y=z&&z.pyt;if(!y)return null;return new Promise(res=>{zwojU(y.i);const q=S,e=document.createElement('div');e.id='zpy';let L=y.q.map(a=>[Math.random(),a]).sort((a,b)=>a[0]-b[0]).slice(0,y.n).map(a=>a[1]),k=-1,czeka=0,zle='';
  e.innerHTML=`<div class="zq" role="status"><p class="q"></p><p class="z"></p></div><div class="zr">${y.o.map((o,i)=>`<button data-i="${i}"><svg viewBox="0 0 200 200" aria-hidden="true">${o[1]()}</svg><span></span></button>`).join('')}</div><div class="zf"><i></i><i></i><i></i><button class="sec"></button></div>`;
  const B=[...e.querySelectorAll('.zr button')],F=[...e.querySelectorAll('.zf i')],T=()=>{e.querySelector('.q').textContent=nbs(tr(k<0?'':k<L.length?L[k][0]:y.k));e.querySelector('.z').textContent=zle?nbs(tr(zle)):'';e.querySelector('.sec').textContent=tr('Pomiń');B.forEach((b,i)=>{b.setAttribute('aria-label',tr(y.o[i][0]));b.lastChild.textContent=tr(y.o[i][0])})};
  /* pole na pytanie ma od razu wysokość najdłuższego pytania z najdłuższą odpowiedzią: nic się nie ucina, a postacie nie skaczą */
  const M=()=>{const h=(s,a)=>Math.max(...a.map(t=>{const p=e.querySelector(s);p.textContent=nbs(tr(t));return p.offsetHeight}));e.querySelector('.zq').style.minHeight=h('.q',[...L.map(a=>a[0]),y.k])+h('.z',y.o.map(o=>o[2]))+4+'px';T()};new ResizeObserver(M).observe(e);
  const kon=async()=>{busy=true;czeka=0;zle='';k=L.length;T();zwojK(y.i);e.classList.add('kon');sfx('lit');await sleep(1500);if(S!==q)return;await anim(e,[{opacity:1},{opacity:0}],600);if(S!==q)return;zwojX();if(!zwC())zwojL();res()};
  const dalej=()=>{k++;zle='';B.forEach(b=>b.className='');if(k>=L.length)return kon();T();if(zwJ!==y.i)zwojK(y.i);czeka=1;busy=FAST>1;if(busy)sleep(400).then(()=>S===q&&czeka&&odp(L[k][1]))};
  const odp=async i=>{if(!czeka)return;const b=B[i];if(i!==L[k][1]){b.classList.add('zla');zle=y.o[i][2];T();sfx('thud');puls(b,[{translate:'0'},{translate:'-7px'},{translate:'7px'},{translate:'0'}],280);return}
   czeka=0;busy=true;zle='';T();b.classList.add('dob');F[k].classList.add('on');sfx('chime');await sleep(1500);if(S===q)dalej()};
  B.forEach((b,i)=>b.onclick=()=>{audioOn();odp(i)});e.querySelector('.sec').onclick=()=>{if(czeka)kon()};
  /* żarówka: pierwszy raz pas pokazuje scenę, w której jest odpowiedź */
  zwPyt={jz:M,h:()=>{if(!czeka)return;const i=L[k][2]??y.s[L[k][1]];zwojK(i);clearTimeout(zwPyt.t);const b=B[L[k][1]];if(zwPyt.k===k)b.classList.add('zpd');zwPyt.k=k}};
  T();board.inert=true;$('#wrap').append(e);anim(e,[{opacity:0},{opacity:1}],700).then(()=>{if(S===q)dalej()})})}
