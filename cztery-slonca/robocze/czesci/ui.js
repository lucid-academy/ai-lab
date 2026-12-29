/* ================= KODEKS ================= */
const key=n=>NOTES.indexOf(n);let toastT;
/* treść notki w wybranym języku: pole t, m, x, g albo s */
const notT=(n,f)=>LG==='pl'?n[f]:NEN[key(n)][f];
function unlock(ch,st){const nw=NOTES.filter(n=>n.ch===ch&&n.st===st&&!G0.notes.includes(key(n)));if(!nw.length)return;nw.forEach(n=>G0.notes.push(key(n)));/* obok planszy z opowieścią dodatkowe notki dochodzą po cichu: bez dymka i bez czerwonej kropki, bo to, co ważne, stoi już w panelu */if(zwC()){nw.forEach(n=>G0.seen.push(key(n)));badge();save();return}badge();save();const b=$('#toast');b.innerHTML=`<small>${tr(nw.length>1?'Nowe notki w kodeksie':'Nowa notka w kodeksie')}</small>${nbs(nw.map(n=>notT(n,'t')).join(', '))}`;b.dataset.k=key(nw[0]);b.classList.add('on');clearTimeout(toastT);toastT=setTimeout(()=>b.classList.remove('on'),7000)}
const badge=()=>{const n=G0.notes.filter(k=>!G0.seen.includes(k)).length;document.querySelectorAll('.cnt').forEach(e=>{e.textContent=n;e.hidden=!n})};
const nOrd=n=>n.ch<5?n.ch:5+mPos(n.ch);/* opowieść, mandale (5–18 i 24), witraże (19–23) */
const TABS=['Grecja','Północ','Mezoameryka','Japonia','Finał','Mandale','Witraże'],tabOf=n=>CH[n.ch].w?6:Math.min(n.ch,5);
let tab=0;
/* otwarta zakładka staje na środku paska; na telefonie zakładki nie mieszczą się naraz */
const tabW=()=>{const t=$('#tabs'),a=t.querySelector('[aria-selected=true]');if(a)t.scrollLeft=a.offsetLeft-t.offsetLeft-(t.clientWidth-a.offsetWidth)/2};
function codex(k){const d=$('#codex');if(k!=null)tab=tabOf(NOTES[k]);else if(S)tab=tabOf(S);drawCodex();if(!d.open)d.showModal();tabW();$('#toast').classList.remove('on');if(k!=null){const e=$('#n'+k);e&&e.scrollIntoView({block:'start'})}else $('#notes').scrollTop=0}
const noteF={g_temple:{at:'g'},n_fjord:{at:'n'},a_terrace:{at:'a'},j_shore:{at:'j'},g_court:{fire:1},g_sky:{gone:1},a_peak:{tied:1},n_norns:{i1:1,i2:1,i3:1}};
const notePic=n=>n.pic?n.pic():n.ros?`<g transform="translate(200,200) scale(.55)">${R(-364,-364,728,728,EBG[n.ros][0])}${DISC[n.ros]()}</g>`:V[n.v].draw(n.f||{crow:0,q:[3,5,4],jag:1,wheel:1,mirror:1,...noteF[n.v]},{});
function drawCodex(){$('#tabs').innerHTML=TABS.map((c,i)=>`<button role="tab" aria-selected="${i===tab}" data-i="${i}">${tr(c)}${NOTES.some((n,k)=>tabOf(n)===i&&G0.notes.includes(k)&&!G0.seen.includes(k))?'<i></i>':''}</button>`).join('');
 const keep=S;S=S||{f:{},t:[]};$('#notes').innerHTML=zwKod(tab)+(NOTES.some((n,k)=>tabOf(n)===tab&&G0.notes.includes(k))?`<p class="src">${nbs(tr('Przyciski pod notkami otwierają strony w internecie. Dopisek „ang.” znaczy, że strona jest po angielsku.'))}</p>`:'')+NOTES.map((n,k)=>[n,k]).filter(([n])=>tabOf(n)===tab).sort(([a,i],[b,j])=>nOrd(a)-nOrd(b)||a.st-b.st||i-j).map(([n,k])=>G0.notes.includes(k)?`<article id="n${k}"><button class="pic" aria-label="${tr('Powiększ obrazek')}" aria-expanded="false"><svg viewBox="0 0 400 400" aria-hidden="true">${notePic(n)}</svg></button><div><h3>${notT(n,'t')}</h3><p>${notT(n,'m')}</p>${n.x?`<p>${notT(n,'x')}</p>`:''}${n.g?`<p class="inv"><b>${tr('Dopowiedziane w grze')}:</b> ${notT(n,'g')}</p>`:''}${n.s?`<p class="src">${tr('Źródło')}: ${notT(n,'s')}</p>`:''}${lnkF(k)?`<div class="lnk"><span>${tr('Więcej')}:</span>${lnkF(k)}</div>`:''}</div></article>`:`<article class="lock"><div class="pic"><span>?</span></div><div><h3>${tr('Notka jeszcze zakryta')}</h3><p>${n.ch>4?`${tr(CH[n.ch].w?'Odsłoni się w witrażu':'Odsłoni się w mandali')} ${CH[n.ch].num}: ${tr(CH[n.ch].n)}.`:nbs(tr('Odsłoni się po rozwiązaniu zagadki w tym rozdziale.'))}</p></div></article>`).join('');S=keep;
 NOTES.forEach((n,k)=>{if(tabOf(n)===tab&&G0.notes.includes(k)&&!G0.seen.includes(k))G0.seen.push(k)});badge();store.set('ogolne',G0)}

/* ================= MENU I USTAWIENIA ================= */
[...MM(),...MW()].forEach(c=>CH[c].num=String(mPos(c)+1));
/* pierwsza nieukończona mandala */
const nextM=(M=MM())=>M.find(c=>!G0.md.includes(c-4));
function menu(){S=null;zwojX();/* karta albo scena opowieści przerwana wyjściem do menu */if(!$('#card').hidden){kaN++;$('#card').hidden=true;$('#card').getAnimations().forEach(a=>a.cancel());busy=false}document.querySelector('#pro')?.remove();document.body.classList.remove('m','w','wt');tloS();$('#menu').hidden=false;$('#game').hidden=true;document.body.classList.remove('tut');const T=trybT();document.body.classList.remove('nohint');['#go','#goM','#goW'].forEach((b,i)=>{$(b).textContent=tr(T[i]);const q=$(b).nextElementSibling,d=difT(i);q.hidden=d==null;if(d!=null){q.innerHTML=truI(d)+tr(TRU[d][0]);q.setAttribute('aria-label',tr('Poziom trudności')+': '+tr(TRU[d][0]));q.title=tr('Poziom trudności')}});
 $('#chaps').innerHTML=chapArt();$('#mands').innerHTML=mandArt();$('#oks').innerHTML=oknArt();$('.row').classList.toggle('r4',$('#mGal').hidden=!GL().length);badge()}
const chapArt=()=>[0,1,2,3,4].map(i=>{const c=CH[i],o=i<G0.open;return `<button class="c${i}" data-i="${i}" ${o?'':'disabled'} aria-label="${tr(c.n)}${o?'':` (${tr('zablokowany')})`}">${i<4?emblem(c.e,'100%'):`<svg viewBox="-370 -370 740 740" width="100%" height="100%">${quad()}</svg>`}<span>${tr(i===4?'Finał':c.n)}</span></button>`}).join('');
/* mandale w pierścieniu; kwiat w środku dostaje płatek w kolejnym kolorze tęczy za każdą ukończoną */
const mandArt=()=>{const M=MM(),n=M.length,dn=c=>G0.md.includes(c-4),all=M.every(dn),w=Math.min(19,198/n),SZ='#cdbcff';return M.map((i,p)=>{const o=mOpen(p),[x,y]=pm(41,p*360/n),N=tr(CH[i].n);return `<button data-i="${i}" style="left:${(50+x).toFixed(2)}%;top:${(50+y).toFixed(2)}%;width:${w.toFixed(1)}%" ${o?'':'disabled'} aria-label="${p+1}. ${N}${dn(i)?` (${tr('ukończona, obejrzyj')})`:o?'':` (${tr('zablokowana')})`}"><svg viewBox="-406 -406 812 812" aria-hidden="true">${o?fulH(i):C(0,0,398,'#ffffff',`fill-opacity=".09" stroke="${SZ}" stroke-width="7" stroke-opacity=".6"`)+ros(['g','n','a','j'][p%4],0,0,370,SZ,.7,5)}</svg></button>`}).join('')
 +`<svg class="flo" viewBox="-110 -110 220 220" aria-hidden="true">${rot(n,p=>{const d=dn(M[p]),k=kbr(p/n);return P(petal(26,106,34),d?gv(ton(k,.14,1,14),k,ton(k,-.1,1.05,-16)):'none',`stroke="${d?OL:SZ}" stroke-width="${d?2.6:1.6}" ${d?'':'stroke-opacity=".75" '}stroke-linejoin="round"`)+(d?P(petal(44,96,13),'#fff','opacity=".3"'):'')})}${C(0,0,22,all?gj('#fff6c0','#ffd23a','#ff9a1c'):'#3a1f80',`stroke="${all?OL:SZ}" stroke-width="2.4"`)}${all?rot(8,()=>P('M-4,-13 L0,-20 L4,-13Z','#b8420e'))+C(0,0,9,'#fffbe0',`stroke="#b8420e" stroke-width="2"`):''}</svg><span class="nm"></span>`};
/* nazwa mandali pod kursorem albo z klawiatury */
const mName=e=>{const M=e.currentTarget,b=e.target.closest&&e.target.closest('[data-i]'),s=M.querySelector('.nm');if(s)s.textContent=b&&e.type!=='pointerout'&&e.type!=='focusout'?CH[b.dataset.i].num+'. '+tr(CH[b.dataset.i].n):''};
let rsT;const rsOff=()=>{clearTimeout(rsT);const b=$('#sReset');b.textContent=tr('Zacznij ten poziom od nowa');b.classList.remove('pyt')};
const snd=()=>{const s=$('#sSnd'),m=$('#sMus'),d=dif();s.checked=!G0.mute;m.checked=!G0.nomus;m.disabled=$('#sGlo').disabled=!!G0.mute;muzU();/* trudność dotyczy trybu, w który się właśnie gra; w menu ma przycisk przy każdym trybie */$('#lTru').hidden=d<0;$('#lZw').hidden=!(S&&lv().zw);$('#sZw').checked=G0.zw!==0;
 document.querySelectorAll('#lTru button').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.d===d));document.querySelectorAll('#lJez button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.l===LG));if(d>=0)$('#oTru').textContent=nbs(tr(TRU[d][1]));document.body.classList.toggle('nohint',d===2)};
function boot(){jezB();document.body.insertAdjacentHTML('afterbegin',DEFS.replace('</defs>',SZT+ZJGR+KL19+KL21+KL22+ZL22+KL23+'</defs>')+farby());
/* Chrome gubi zapisy strony otwartej z dysku, jeśli sięgnie ona do pamięci w pierwszych 1–2 ms (sprawdzone); 12 ms daje zapas */
for(const t=performance.now();performance.now()-t<12;);
G0={...G0,...(store.get('ogolne')||{})};delete G0.hints;mvB=G0.mv;$('#menu>div').insertAdjacentHTML('afterbegin',muzP());$('#bMuz').innerHTML=NUT;LG='pl';NOTES.forEach(n=>['t','m','x','g','s'].forEach(f=>{if(n[f])n[f]=nbs(n[f])}));LG=G0.lg==='pl'?'pl':'en';jezH();$('#nos').hidden=store.ok();
['#go','#goM','#goW'].forEach((b,i)=>{$(b).onclick=()=>{audioOn();wejdz(i,()=>graj(i),trybT()[i]!=='Graj dalej')};$(b).nextElementSibling.onclick=()=>{audioOn();trud(i)}});
$('#chaps').onclick=e=>{const b=e.target.closest('button');if(b&&!b.disabled){audioOn();const i=+b.dataset.i;wejdz(0,()=>start(i,savedL(i)))}};
['pointerover','pointerout','focusin','focusout'].forEach(k=>['#mands','#oks'].forEach(m=>$(m).addEventListener(k,mName)));
/* ukończony wzór otwiera się w galerii, a stamtąd można zagrać w niego jeszcze raz */
$('#mands').onclick=$('#oks').onclick=e=>{const b=e.target.closest('[data-i]');if(b&&!b.hasAttribute('disabled')){audioOn();const i=+b.dataset.i;G0.md.includes(i-4)?gal(i):wejdz(CH[i].w?2:1,()=>start(i,savedL(i)))}};galBoot();prBoot();
$('#bMenu').onclick=$('#fMenu').onclick=()=>{if(S&&S.done&&!S.f.end)return;if(busy&&!(S&&S.f.end))return;save();menu()};
$('#bPom').onclick=smKon;$('#hInt').onclick=intoP;$('#hSam').onclick=()=>{audioOn();start('sam')};/* w telefonie tryby leżą jeden pod drugim: skróty przewijają do nich */$('#skr').onclick=e=>{const b=e.target.closest('button');if(b)document.querySelectorAll('.modes section')[b.dataset.i].scrollIntoView({block:'start',behavior:galRm()?'auto':'smooth'})};
$('#bHint').onclick=hint;$('#bBook').onclick=$('#mBook').onclick=()=>codex();$('#fBook').onclick=()=>{if(!S||S.ch<5)return codex();const c=S.ch;save();menu();gal(c)};
$('#toast').onclick=e=>codex(+e.currentTarget.dataset.k);
$('#bSet').onclick=$('#mSet').onclick=()=>{rsOff();$('#sReset').hidden=$('#menu').hidden===false;snd();$('#set').showModal()};
/* opis zasad otwiera się pod przyciskiem, więc na niskim ekranie trzeba go wysunąć */
$('.how').addEventListener('toggle',e=>{if(e.target.open)e.target.scrollIntoView({block:'end',behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'})});
/* pierwsze stuknięcie tylko pyta, żeby nikt nie skasował poziomu przypadkiem */
$('#sReset').onclick=e=>{const b=e.currentTarget;if(!b.classList.contains('pyt')){b.classList.add('pyt');b.textContent=tr('Na pewno? Stuknij jeszcze raz');rsT=setTimeout(rsOff,4500);return}rsOff();if(!busy&&S)start(S.ch)};
$('#notes').onclick=e=>{const b=e.target.closest('button.pic');if(!b)return;const a=b.closest('article'),o=a.classList.toggle('duz');b.setAttribute('aria-expanded',o);b.setAttribute('aria-label',tr(o?'Zmniejsz obrazek':'Powiększ obrazek'));a.scrollIntoView({block:o?'start':'nearest',behavior:galRm()?'auto':'smooth'})};
$('#sSnd').onchange=e=>{const b=muzV();G0.mute=e.target.checked?0:1;muzA(b)};
$('#sMus').onchange=muzN;$('#sZw').onchange=e=>{G0.zw=e.target.checked?1:0;store.set('ogolne',G0);if(S&&!zwPyt)zwojL()};
/* pełny ekran: przełącznik jest tylko tam, gdzie przeglądarka na to pozwala; okno ustawień się zamyka, żeby odsłonić planszę */
const FD=document.documentElement,fsUI=()=>{$('#sFull').checked=!!(document.fullscreenElement||document.webkitFullscreenElement)};
$('#lFull').hidden=!(document.fullscreenEnabled||document.webkitFullscreenEnabled);['fullscreenchange','webkitfullscreenchange'].forEach(k=>document.addEventListener(k,fsUI));
$('#sFull').onchange=async e=>{$('#set').close();try{await(e.target.checked?FD.requestFullscreen||FD.webkitRequestFullscreen:document.exitFullscreen||document.webkitExitFullscreen).call(e.target.checked?FD:document)}catch{}fsUI()};
$('#lTru').onclick=e=>{const b=e.target.closest('button');if(!b||!S)return;G0.df={...G0.df,[sk(S.ch)]:+b.dataset.d};zgas();snd();store.set('ogolne',G0);zwojT()};
$('#lJez').onclick=e=>{const b=e.target.closest('button');if(b)jezyk(b.dataset.l)};
$('#tabs').onclick=e=>{const b=e.target.closest('button');if(b){tab=+b.dataset.i;drawCodex();tabW();$('#notes').scrollTop=0}};
document.querySelectorAll('.cx').forEach(b=>b.onclick=()=>b.closest('dialog').close());document.querySelectorAll('dialog').forEach(d=>d.onclick=e=>{if(e.target===d&&d.id!=='gal'&&d.id!=='pra')d.close()});
snd();menu();/* ?szybko i ?menu są dla testów */if([].at&&document.createElement('dialog').showModal&&(!/[?&](szybko|menu)/.test(location.search)||/[?&]intro/.test(location.search)))pierw()}
/* kroje pisma rozpakowują się od razu, żeby żaden napis nie mignął zastępczym */['18px Amarante','18px Alegreya','700 18px Alegreya'].forEach(f=>document.fonts?.load(f,'aą'));boot();window.gotowe=1;
