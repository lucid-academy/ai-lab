/* ================= SILNIK ================= */
const $=s=>document.querySelector(s),GAP=12,UN=812,SV=4;
const FAST=/[?&]szybko/.test(location.search)?20:1;
/* samouczek można pominąć w środku ruchu: po zmianie EP czekające dalsze części tego ruchu już się nie odezwą */
let EP=0;const poki=p=>{const e=EP;return new Promise(r=>p.then(v=>{if(e===EP)r(v)}))};
const sleep=ms=>poki(new Promise(r=>setTimeout(r,ms/FAST)));
const CH=[];
let S=null,busy=false,nid=1,G0={open:1,md:[],notes:[],seen:[],mute:0,mv:50};
const board=$('#board'),ov=$('#ov');
const store={ok(){try{const k='cztery-slonca.t';localStorage.setItem(k,1);localStorage.removeItem(k);return true}catch(e){return false}},get(k){try{return JSON.parse(localStorage.getItem('cztery-slonca.'+k))}catch(e){return null}},set(k,v){try{localStorage.setItem('cztery-slonca.'+k,JSON.stringify(v))}catch(e){}}};
const lv=()=>CH[S.ch],sk=ch=>CH[ch].w?'witraz':CH[ch].m?'mandala':'gra',mw=c=>!!(c.m||c.w),copy=x=>JSON.parse(JSON.stringify(x));
/* zapis trybu wskazuje ostatnio grany poziom, a osobny zapis każdego poziomu pozwala wrócić do niego z menu bez utraty postępu */
const save=()=>{if(S&&!lv().tut){const g={ver:SV,ch:S.ch,f:S.f,t:S.t.filter(t=>t.slot!=null).map(t=>[t.view,t.slot]),st:S.st,m:S.m};store.set(sk(S.ch),g);store.set('p'+S.ch,g.f.end||g.f.fin||g.m?null:g)}store.set('ogolne',G0)};
const val=(x,f)=>typeof x==='function'?x(f):x;
const hsOf=v=>(val(V[v].hs,S.f)||[]).filter(h=>!h.if||h.if(S.f));
const outOf=v=>val(V[v].out,S.f),sideOf=(v,d)=>val(V[v][d],S.f);
const peelOf=v=>{const p=V[v].peel;return p&&(!p.if||p.if(S.f))?p:null};
const at=s=>S.t.find(t=>t.slot===s);
const free=()=>[0,1,2,3].filter(s=>!at(s));
const has=v=>S.t.find(t=>t.view===v);

/* ---------- kafle ---------- */
const svg=(v,t)=>`<svg class="art" viewBox="0 0 400 400" aria-hidden="true">${V[v].draw(S.f,t)}</svg>`;
const hsSvg=v=>`<svg class="hots" viewBox="0 0 400 400">${hsOf(v).map((h,i)=>`<rect class="hs${h.do||h.act||h.tap?' tap':''}" data-i="${i}" x="${h.r[0]}" y="${h.r[1]}" width="${h.r[2]}" height="${h.r[3]}" rx="${h.sq?14:Math.min(h.r[2],h.r[3])/2}" tabindex="0" role="button" aria-label="${tr(h.do||h.act||h.tap?'Zmień':'Przybliż')}: ${tr(h.n)}"/>`).join('')}</svg>`;
/* Safari przy najmniejszym ruchu maluje od nowa cały rysunek, więc ruchome części kafla dostają tam własne warstwy: rysunek jest cięty tam,
   gdzie ruch się zaczyna i kończy, a grupy, przez które przechodzi cięcie, powtarzają się w obu częściach */
const WKU=/AppleWebKit/.test(navigator.userAgent)&&!/Chrom|Android/.test(navigator.userAgent),WKT=WKU||/[?&]warstwy/.test(location.search);
/* linuksowy WebKit nie umie mnożyć kolorów osobnych warstw: szkło jest tam po prostu półprzezroczyste */
if(WKU&&/Linux/.test(navigator.userAgent))document.documentElement.classList.add('nomix');
let anQ='';const ROT={};
/* środek obrotu elementu w układzie kafla, gdy cały element da się obracać razem z warstwą: po drodze tylko grupy, bez odbić */
const hub=(e,path)=>{let m=[1,0,0,1,0,0];for(const g of path){if(g.localName!=='g'||g.hasAttribute('clip-path'))return null;const t=g.transform.baseVal.consolidate();if(t){const q=t.matrix;m=[m[0]*q.a+m[2]*q.b,m[1]*q.a+m[3]*q.b,m[0]*q.c+m[2]*q.d,m[1]*q.c+m[3]*q.d,m[0]*q.e+m[2]*q.f+m[4],m[1]*q.e+m[3]*q.f+m[5]]}}
 if(Math.abs(m[0]-m[3])>1e-3||Math.abs(m[1]+m[2])>1e-3)return null;const o=(e.style.transformOrigin||'0 0').split(' ').map(parseFloat);return[m[0]*o[0]+m[2]*o[1]+m[4],m[1]*o[0]+m[3]*o[1]+m[5]]};
function layers(w,cut){const L=lv();if(!anQ){const q=[...document.styleSheets].flatMap(s=>[...s.cssRules]).filter(r=>r.style&&r.style.animationName&&r.style.animationName!=='none');q.forEach(r=>{if(r.style.animationName==='sp')ROT[r.selectorText]=r.style.animation});anQ=q.map(r=>r.selectorText).join()+',[style*="animation"]'}
 const a=w.firstElementChild,live=new Set(a.querySelectorAll(anQ+(L.lq?','+L.lq:'')));
 /* cień nieruchomego kształtu maluje się raz, razem z nim: filtr na osobnej warstwie Safari liczy od nowa w każdej klatce */
 if(!live.size){if(cut){const s=document.createElement('div');s.className='wsh';a.replaceWith(s);s.append(a)}return}const g0=a.firstElementChild;
 /* wycięty kształt, który cały się unosi: rusza się warstwa z gotowym już cieniem, a nie rysunek pod filtrem */
 if(cut&&live.size===1&&a.children.length===1&&live.has(g0)&&g0.matches('.bobb')){const d=document.createElement('div'),s=document.createElement('div');d.className='wl bobb';d.style.cssText='position:absolute;inset:0';s.className='wsh';g0.removeAttribute('class');a.replaceWith(d);d.append(s);s.append(a);return}
 const up=new Set(),ps=[];live.forEach(e=>{for(let q=e.parentNode;q!==a&&!up.has(q);q=q.parentNode)up.add(q)});
 const go=(e,path)=>{const m=up.has(e),n=e.dataset.w?99:e.querySelectorAll('*').length+1;if(m&&!live.has(e)&&/^(g|svg)$/.test(e.localName)&&!['class','id','opacity','filter','mask','style'].some(k=>e.hasAttribute(k)))return[...e.children].forEach(c=>go(c,[...path,e]));
  const q={e,path,n,l:m||live.has(e)?1:0};if(live.has(e)&&!m&&(n>19||L.lb&&e.matches(L.lb))){const r=Object.keys(ROT).find(k=>e.matches(k)),j=!r&&(L.lr&&e.matches(L.lr)||L.lb&&e.matches(L.lb)),h=(r||j)&&hub(e,path);if(h){q.h=h;q.r=r;q.l=2+ps.length}}ps.push(q)};[...a.children].forEach(e=>go(e,[]));
 let R=[];const mrg=()=>{const o=[];R.forEach(r=>{const q=o.at(-1);if(q&&q.l===r.l){q.p.push(...r.p);q.n+=r.n}else o.push(r)});R=o};R=ps.map(q=>({l:q.l,n:q.n,p:[q]}));mrg();
 /* lekkie kawałki między ruchomymi zostają razem z nimi, a warstw jest najwyżej siedem */
 R.forEach((r,i)=>{if(!r.l&&r.n<24&&i)r.l=1});mrg();while(R.length>7){const q=R.filter((r,i)=>!r.l&&i).sort((x,y)=>x.n-y.n)[0];if(!q)break;q.l=1;mrg()}
 if(R.length<2&&R[0].l<2||!R.some(r=>r.l>1)&&R.reduce((s,r)=>s+(r.l===1?0:r.n),0)<40)return;
 const W=R.map(r=>{const s=a.cloneNode(false),h=r.p[0];s.classList.add('wl');let was=[],cl=[];r.p.forEach(({e,path})=>{let i=0;while(i<path.length&&was[i]===path[i])i++;was=path;cl.length=i;for(;i<path.length;i++){const c=path[i].cloneNode(false);(cl[i-1]||s).append(c);cl[i]=c}(cl.at(-1)||s).append(e)});
  /* ciężki element, który tylko się kręci, stoi w miejscu na swojej warstwie, a obraca się cała warstwa */
  if(r.l>1&&h.h){s.setAttribute('viewBox','-50 -50 500 500');s.style.cssText=`left:-12.5%;top:-12.5%;width:125%;height:125%;border-radius:0;transform-origin:${h.h.map(v=>((v+50)/5).toFixed(3)+'%').join(' ')}`;if(h.r){s.style.animation=ROT[h.r];if(h.e.style.animationDuration)s.style.animationDuration=h.e.style.animationDuration;h.e.style.animation='none'}else{s.classList.add(...h.e.classList);h.e.removeAttribute('class')}}
  return s});
 /* cień wyciętego kształtu rzucają od spodu wszystkie części nieruchome naraz */
 if(cut){const N=W.filter((s,i)=>!R[i].l);if(N.length){const o=document.createElement('div'),d=document.createElement('div');o.className='wl';o.style.cssText='position:absolute;inset:0';d.className='wsh';o.append(d);if(N.length>1)W.unshift(o);else W[W.indexOf(N[0])]=o;N.forEach(s=>{const c=N.length>1?s.cloneNode(true):s;c.classList.remove('wl');d.append(c)})}}
 a.replaceWith(...W)}
/* obrót sterowany z programu: grupy w rysunku albo całej warstwy */
const spun=(e,a)=>e.localName==='svg'?e.style.transform=`rotate(${a.toFixed(2)}deg)`:e.setAttribute('transform',`rotate(${a.toFixed(2)})`);
function mk(view,slot){const t={id:nid++,view,slot};const e=t.el=document.createElement('div');e.className='tile';e.tabIndex=0;board.insertBefore(e,ov);bind(t);S.t.push(t);paint(t);place(t);return t}
function paint(t){const v=t.view,d=V[v];t.sig=sigOf(v);t.el.classList.toggle('cut',!!d.cut);t.el.classList.toggle('mul',!!d.mul);t.el.classList.toggle('peel',!!peelOf(v));
 t.el.setAttribute('role','group');t.el.setAttribute('aria-label',tr('Kafel')+': '+tr(d.name)+'. '+tr('Strzałki przesuwają, minus oddala.'));
 const h=`<div class="win">${svg(v,t)}</div>${hsSvg(v)}`+(outOf(v)?`<button class="b out${d.obl?' bl':''}" aria-label="${tr('Oddal')}"><svg viewBox="0 0 24 24"><circle cx="10" cy="10" r="6.5"/><path d="M15 15l6 6M7 10h6"/></svg></button>`:'')
 +(sideOf(v,'left')?'<button class="b lt" aria-label="'+tr('W lewo')+'"><svg viewBox="0 0 24 24"><path d="M15 4l-8 8 8 8"/></svg></button>':'')+(sideOf(v,'right')?'<button class="b rt" aria-label="'+tr('W prawo')+'"><svg viewBox="0 0 24 24"><path d="M9 4l8 8-8 8"/></svg></button>':'')+(d.mul?d.pod():'');
 if(!WKT)t.el.innerHTML=h;else{const q=document.createElement('template');q.innerHTML=h;layers(q.content.firstChild,d.cut);t.el.classList.toggle('sp',!!q.content.querySelector('.wsh'));t.el.replaceChildren(q.content)}}
const rr=()=>S.t.forEach(paint);
/* przyciski i miejsca do stuknięcia zależą od stanu gry: gdy się zmienią, kafel trzeba odświeżyć */
const sigOf=v=>[hsOf(v).map(h=>h.r+h.n),!!outOf(v),!!sideOf(v,'left'),!!sideOf(v,'right'),!!peelOf(v)].join('|');
const fresher=()=>S.t.forEach(t=>{if(t.sig!==sigOf(t.view))paint(t)});
function place(t){const s=t.over??t.slot??t.from??0;t.el.style.left=(s%2)*(400+GAP)/UN*100+'%';t.el.style.top=(s>>1)*(400+GAP)/UN*100+'%'}
function kill(t){t.el.remove();S.t=S.t.filter(x=>x!==t)}
const anim=(el,k,ms,e='cubic-bezier(.5,0,.2,1)')=>poki(el.animate(k,{duration:ms/FAST,easing:e,fill:'both'}).finished.catch(()=>{}));
async function go(t,to,kind,r){busy=true;unlink();if(V[t.view].trans&&V[to].trans){await V[to].trans(t,to);busy=false;return}const old=t.el.querySelector('.win'),w=t.el.clientWidth/400;const o=old.cloneNode(true);t.view=to;paint(t);const n=t.el.querySelector('.win');
 n.after(o);t.el.classList.add('zo');const k=r?400/Math.max(r[2],r[3]):1;const big=r&&`matrix(${k},0,0,${k},${(-r[0]-r[2]/2)*k*w+200*w},${(-r[1]-r[3]/2)*k*w+200*w})`,small=r&&`matrix(${1/k},0,0,${1/k},${(r[0]+r[2]/2-200/k)*w},${(r[1]+r[3]/2-200/k)*w})`;
 o.style.transformOrigin=n.style.transformOrigin='0 0';
 if(kind==='in'){sfx('in');n.style.zIndex=2;await Promise.all([anim(o,[{transform:'none'},{transform:big}],560),anim(n,[{transform:small,opacity:0},{opacity:1,offset:.6},{transform:'none',opacity:1}],560)])}
 else if(kind==='out'&&r){sfx('out');o.style.zIndex=2;await Promise.all([anim(n,[{transform:big},{transform:'none'}],560),anim(o,[{transform:'none',opacity:1},{opacity:1,offset:.4},{transform:small,opacity:0}],560)])}
 else if(kind==='l'||kind==='r'){sfx('move');const s=kind==='r'?1:-1;await Promise.all([anim(o,[{transform:'none'},{transform:`translateX(${-s*100}%)`}],480),anim(n,[{transform:`translateX(${s*100}%)`},{transform:'none'}],480)])}
 else {o.style.zIndex=2;await anim(o,[{opacity:1},{opacity:0}],700)}
 o.remove();t.el.classList.remove('zo');n.style.zIndex='';n.getAnimations().forEach(a=>a.cancel());busy=false}
async function zoomIn(t,h){if(busy||!S||!h)return;if(h.act){busy=true;await h.act(t);busy=false;return settle()}if(h.do){if(h.anim){busy=true;sfx(h.snd||'tick');await h.anim(t);busy=false}const r=h.do(S.f,t);sfx(r);rr();if(r==='match'){busy=true;await sleep(700);busy=false}return settle()}if(lv().zoom&&!lv().zoom(t,-1))return shake(t);if(h.pre){busy=true;unlink();await h.pre(t);busy=false}await go(t,val(h.to,S.f),'in',h.r);settle()}
async function zoomOut(t){if(busy||!S)return;const o=outOf(t.view);if(!o)return;if(lv().zoom&&!lv().zoom(t,1))return shake(t);await outR(t,o);settle()}
/* o jeden obrazek w górę; prostokąt, w który chowa się stary, bierze się z miejsca do stuknięcia w nowym */
async function outR(t,o){const w=t.view,q=h=>h.to&&(val(h.to,S.f)===w||(V[w].left||V[w].right)&&(sideOf(w,'left')===val(h.to,S.f)||sideOf(w,'right')===val(h.to,S.f))),h=hsOf(o).find(q)||(val(V[o].hs,S.f)||[]).find(q);await go(t,o,V[w].still?'fade':'out',h&&h.r)}
/* kafel, z którego nic już nie trzeba, sam wraca do widoku v; prostokąt to miejsce, przez które się tam weszło */
const wyjdz=(t,v)=>{const p=route(v,t.view);return go(t,v,'out',p&&p[0]&&p[0].h&&p[0].h.r)};
async function pan(t,d){if(busy||!S)return;const to=sideOf(t.view,d<0?'left':'right');if(!to)return;await go(t,to,V[t.view].still?'fade':d<0?'l':'r');settle()}

/* ---------- przesuwanie, zdejmowanie warstw, nakładanie ---------- */
/* witraże świecą w ciemności: wokół każdego kafla leży poświata w jego barwie (po w obrazku albo w poziomie); przygasa, gdy coś się rusza */
const luna=on=>{const e=$('#lun');if(!on||!S||!lv().w||S.m||S.done||S.f.end)return e.classList.remove('on');e.innerHTML=S.t.filter(t=>t.slot!=null).map(t=>{const d=V[t.view],c=val(d.po,S.f)??(d.cut?'':lv().po||lv().bg);return c?`<i style="left:${(t.slot%2)*(400+GAP)/UN*100}%;top:${(t.slot>>1)*(400+GAP)/UN*100}%;--c:${c}"></i>`:''}).join('');e.classList.add('on')};
/* linie i światło między kaflami (.kl) znikają na czas ruchu i wracają, gdy kafle leżą */
const unlink=()=>{luna();ov.querySelectorAll('.kl').forEach(e=>e.remove());$('#sw')?.replaceChildren()},relink=()=>{luna(1);if(S&&!S.m&&!S.done&&lv().settled){lv().settled();/* łączniki czekają, aż przesuwany kafel dojedzie na miejsce */if(jada().length)ov.querySelectorAll('.kl').forEach(e=>e.classList.add('po'))}};
/* kafle, które jeszcze suną na swoje pole; osiad czeka, aż staną */
const jada=()=>S.t.flatMap(t=>t.el.getAnimations()).filter(a=>/^(left|top)$/.test(a.transitionProperty)&&a.playState!=='finished'),osiad=()=>{const j=jada();return j.length?Promise.race([Promise.all(j.map(a=>a.finished.catch(()=>{}))),sleep(420)]):null};
function beginPeel(t){const p=peelOf(t.view);if(!p)return null;if(p.set)S.f[p.set]=1;const was=t.view;t.view=p.under;const n=mk(p.top,null);n.from=t.slot;n.src=t;n.was=was;n.set=p.set;place(n);paint(t);return n}
function cancelPeel(n){if(n.set)delete S.f[n.set];n.src.view=n.was;const s=n.src;kill(n);paint(s)}
/* co powstaje z położenia t na o: każdą zdjętą warstwę da się odłożyć, a niektóre elementy połączyć */
function joinOf(t,o){for(const k in V){const p=V[k].peel,q=V[k].joins;if(q&&q.some(([a,b])=>a===t.view&&b===o.view))return k;if(p&&p.top===t.view&&p.under===o.view&&p.join!==0){const g={...S.f};if(p.set)delete g[p.set];if(!p.if||p.if(g))return k}}return null}
async function join(t,o,k){busy=true;clearMarks();unlink();t.over=o.slot;t.el.classList.add('top');place(t);sfx('move');await sleep(320);const p=V[k].peel||{};if(p.set)delete S.f[p.set];kill(t);o.view=k;rr();sfx('tick');if(p.joined)await p.joined(o);busy=false;await settle()}
async function drop(t,s){const o=at(s);
 if(o===t)return false;
 /* wr: widok, do którego kafel sam wraca, gdy zdejmie się z niego warstwę */
 const q=S,u=t.src,w=u&&V[t.was].peel.wr,wroc=async()=>{if(!w||S!==q||busy||S.m||S.done||S.f.fin||!S.t.includes(u)||u.view===w)return;busy=true;await sleep(260);if(S!==q)return;await wyjdz(u,w);if(S===q)await settle();return 1};
 if(!o){t.slot=s;t.src=null;place(t);sfx('move');wroc().then(ok=>ok||S===q&&settle());return true}
 const r=lv().rules.find(r=>r.stack&&(typeof r.a==='function'?r.a(t.view):r.a===t.view)&&(typeof r.b==='function'?r.b(o.view,S.f):r.b===o.view)&&(!r.if||r.if(S.f,t,o)));
 if(r){if(t.slot==null){const q=free()[0];if(q==null&&!r.eat)return false;t.slot=q??null;t.src=null}await fire(r,t,o);await wroc();return true}
 const k=joinOf(t,o);if(k){t.src=null;await join(t,o,k);await wroc();return true}
 if(t.slot==null)return false;
 o.slot=t.slot;t.slot=s;place(t);place(o);sfx('move');settle();return true}
async function moveTile(t,s){if(busy||!S)return;unlink();if(peelOf(t.view)){const n=beginPeel(t);if(!n)return shake(t);void n.el.offsetWidth;if(s===t.slot||!await drop(n,s)){cancelPeel(n);shake(t);relink()}else if(S&&S.t.includes(n))n.el.focus()}else await drop(t,s)}
/* krótkie drgnienie kafla: po nim nic nie może zostać, bo zatrzymana animacja nie pozwoliłaby go już przeciągnąć */
const puls=(e,k,ms)=>e.animate(k,{duration:ms/FAST,easing:'ease-in-out'}).finished.catch(()=>{});
const shake=t=>puls(t.el,[{translate:'0'},{translate:'-6px'},{translate:'6px'},{translate:'0'}],260);
async function fire(r,a,b){const q=S,zo=lv().zw?.od?.[r.st];busy=true;clearMarks();if(zo!=null)zwojU(zo,1);if(r.stack){a.over=b.slot;a.el.classList.add('top');place(a);sfx('move');await sleep(420);if(S!==q)return}else{await osiad();if(S!==q)return;if(r.dir)seam(a.slot,b.slot)}
 if(!r.mute)sfx('match');await r.run(a,b);if(S!==q||S.done||S.m)return;
 if(r.stack&&S.t.includes(a)){a.over=undefined;place(a);await sleep(350);a.el.classList.remove('top')}
 /* po ruchu kafel b sam wraca do widoku wr */
 if(r.wr&&S.t.includes(b)&&b.view!==r.wr){await wyjdz(b,r.wr);if(S!==q)return}
 busy=false;step(r.st);await settle()}
function step(i){if(i==null||S.st.includes(i))return;S.st.push(i);unlock(S.ch,i);save()}
const beside=(a,b,dir)=>dir==='h'?a.slot!=null&&a.slot%2===0&&b.slot===a.slot+1:a.slot!=null&&a.slot<2&&b.slot===a.slot+2;
async function settle(){if(!S)return;/* samouczek pominięty w trakcie ruchu */swR=performance.now();save();/* gra zamknięta tuż po ułożeniu pierścieni: dokończ rozdział */if(S.m&&!busy&&!S.done&&lockOK(S.m))return bloom();if(busy||S.m||S.done)return;hintLvl=zwH0();hintUI();const L=lv();
 /* gra zamknięta w trakcie zakończenia mandali: dokończ je */
 if(mw(L)&&S.f.fin&&!S.f.end)return finishM(null);unlink();relink();
 for(const r of L.rules){if(r.stack)continue;if(r.check){if(r.check())return fire(r,S.t[0],S.t[1]);continue}
  const a=has(r.a),b=has(r.b);if(a&&b&&(!r.if||r.if(S.f))&&beside(a,b,r.dir))return fire(r,a,b)}
 fresher();L.steps.forEach((s,i)=>{if(s.done(S.f))step(i)});zwojU()}
/* ---------- trudność: 0 łatwy, 1 normalny, 2 trudny; każdy tryb ma własną, a zagadki są wszędzie te same ---------- */
const dif=()=>!S||lv().tut?-1:difT(TK.indexOf(sk(S.ch)))??1;
/* miejsca, które coś robią, rozjaśniają się i gasną: na łatwym po stuknięciu kafla i po 3 s bez ruchu, na normalnym dopiero po 6 s, na trudnym nigdy */
const SWT=[3,6],SWD=2400;let swR=0,trz=0;
const glint=(e,r)=>{e.classList.remove('show');void e.getBoundingClientRect();e.classList.toggle('rusz',!!r);e.classList.add('show');clearTimeout(e.gt);e.gt=setTimeout(()=>e.classList.remove('show'),SWD)},zgas=()=>document.querySelectorAll('.show').forEach(e=>e.classList.remove('show'));
/* na łatwym, gdy nie ma w co stuknąć, świeci rama obrazka, który warto przesunąć */
const swiec=()=>{swR=performance.now()+SWD/FAST;if(S.m)return document.querySelectorAll('#mand .ring').forEach(e=>glint(e));const p=!dif()&&!board.querySelector('.tile .hs,.tile.peel')?plan():null,k=p&&!p.err&&p.slot!=null&&p.t;S.t.forEach(t=>glint(t.el,t===k))};
board.addEventListener('click',e=>{if(S&&!busy&&!S.m&&!S.done&&!S.f.end&&!dif()&&!e.target.closest('.tile,#fin'))swiec()});
addEventListener('pointerdown',()=>{trz=1},true);['pointerup','pointercancel','blur'].forEach(k=>addEventListener(k,()=>{trz=0},true));
setInterval(()=>{const n=performance.now(),l=SWT[dif()];if(l==null||busy||S.done||S.f.end||document.hidden||!$('#card').hidden||$('#game').hidden||document.querySelector('dialog[open],#wyb,#pro,#zpy,.mark')){swR=n;return}if(!trz&&n-swR>=l*1000/FAST)swiec()},250);
/* kafel jedzie za palcem; szkło przesuwa margines, bo translate zamknąłby jego warstwy w jednej grupie i barwy by się nie mnożyły */
const prze=(e,x,y)=>{if(e.classList.contains('mul'))e.style.margin=x==null?'':`${y}px 0 0 ${x}px`;else e.style.translate=x==null?'':`${x}px ${y}px`};
function bind(t){const e=t.el;let d=null;
 e.addEventListener('pointerdown',ev=>{if(busy||!S||ev.button||d)return;audioOn();const b=ev.target.closest('.b');if(b){return}
  d={x:ev.clientX,y:ev.clientY,hs:ev.target.closest('.hs'),id:ev.pointerId,t,mv:0};
  const mv=v=>{if(!d||v.pointerId!==d.id)return;if(!S)return end(v,1);const dx=v.clientX-d.x,dy=v.clientY-d.y;
    if(!d.mv&&Math.hypot(dx,dy)>8){if(busy)return end(v,1);d.mv=1;if(peelOf(t.view)){const n=beginPeel(t);if(!n){shake(t);d.mv=0;return end(v,1)}d.t=n;d.peel=1}clearMarks();zgas();unlink();d.t.el.classList.add('drag');busy=true;sfx('lift')}
    if(d.mv)prze(d.t.el,dx,dy)};
  const end=(v,cancel)=>{if(!d||v.pointerId!==d.id)return;removeEventListener('pointermove',mv);removeEventListener('pointerup',end);removeEventListener('pointercancel',cx);const q=d;d=null;if(!S)return;
    if(!q.mv){if(cancel===1)return;if(q.hs){const h=hsOf(t.view)[+q.hs.dataset.i];if(h)zoomIn(t,h)}else if(lv().tut)glint(e);else if(!dif())swiec();return}
    busy=false;const el=q.t.el,B=board.getBoundingClientRect(),r=el.getBoundingClientRect(),cx0=(r.left+r.width/2-B.left)/B.width,cy0=(r.top+r.height/2-B.top)/B.height;
    const out=cx0<-.1||cx0>1.1||cy0<-.1||cy0>1.1||cancel===1;const s=(cx0>.5?1:0)+(cy0>.5?2:0);
    el.style.left=(r.left-B.left)/B.width*100+'%';el.style.top=(r.top-B.top)/B.height*100+'%';prze(el);void el.offsetWidth;el.classList.remove('drag');
    const back=()=>{q.t.slot==null?(place(q.t),setTimeout(()=>{if(q.t.slot==null&&S&&S.t.includes(q.t)){cancelPeel(q.t);busy=false;relink()}},300/FAST),busy=true):(place(q.t),relink())};
    if(out||(q.peel&&s===q.t.from))return back();
    drop(q.t,s).then(ok=>{if(!ok)back()})};
  const cx=v=>end(v,1);
  addEventListener('pointermove',mv);addEventListener('pointerup',end);addEventListener('pointercancel',cx)});
 e.addEventListener('click',ev=>{const b=ev.target.closest('.b');if(b)b.classList.contains('out')?zoomOut(t):pan(t,b.classList.contains('lt')?-1:1)});
 let wl=0;e.addEventListener('wheel',ev=>{ev.preventDefault();if(!S||Date.now()-wl<500)return;wl=Date.now();if(ev.deltaY>0)zoomOut(t);else{const h=ev.target.closest&&ev.target.closest('.hs');if(h){const q=hsOf(t.view)[+h.dataset.i];if(q&&q.to)zoomIn(t,q)}}},{passive:false});
 e.addEventListener('keydown',ev=>{if(!S)return;const k=ev.key;if((k==='Enter'||k===' ')&&ev.target.classList.contains('hs')){ev.preventDefault();audioOn();return zoomIn(t,hsOf(t.view)[+ev.target.dataset.i])}
  if(k==='-'||k==='Escape'){ev.preventDefault();return zoomOut(t)}
  const D={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[k];if(D&&t.slot!=null){ev.preventDefault();const x=t.slot%2+D[0],y=(t.slot>>1)+D[1];if(x>=0&&x<2&&y>=0&&y<2)moveTile(t,x+y*2)}});
}

/* ---------- kamera ----------
   Scena, która dzieje się na jednym polu, rośnie na całą planszę, a potem plansza wraca: kam(pole) i kam(). Z powiększonego pola kamera może też przejechać na sąsiednie
   albo jeszcze bliżej, na kwadrat o boku w wewnątrz obrazka: kam([pole,x,y,w]).
   Po drodze skaluje się gotowy obraz, bo to idzie płynnie, a na miejscu plansza dostaje nowy rozmiar i rysunki są znowu ostre. Resztę zasłania brzeg ramki #wrap.
   KA to powiększone pole, kaI pilnuje, żeby przerwany ruch niczego już nie ustawił. Tylko do opowieści: w witrażach skalowana plansza nie mnożyłaby barw z tłem */
let KA=null,kaI=0,kaQ=Promise.resolve();
const kaP=s=>{if(s==null)return[0,0,1];const[q,x,y,w]=Array.isArray(s)?s:[s,0,0,400],[X,Y]=bp(q,x,y);return[X/w,Y/w,UN/w]},
 kaZ=s=>{if(Array.isArray(s))s=s[0];S&&S.t.forEach(t=>t.el.classList.toggle('poza',s!=null&&(t.over??t.slot)!==s));board.querySelectorAll('.slot').forEach((e,i)=>e.classList.toggle('poza',s!=null&&i!==s))};
/* od razu, bez ruchu; kaU() to zwykła plansza */
function kaU(s=null){if(s==null&&KA==null&&!board.getAnimations().length)return;kaI++;const w=board.parentNode,[x,y,k]=kaP(s);KA=s;[...board.getAnimations(),...w.getAnimations()].forEach(a=>a.cancel());document.body.classList.toggle('kam',s!=null);
 board.style.cssText=s==null?'':`position:absolute;left:${-x*100}%;top:${-y*100}%;width:${k*100}%;height:${k*100}%`;kaZ(s)}
async function kaR(s,ms){if(!S||KA===s)return;const n=++kaI,[x,y,k]=kaP(KA),[u,v,z]=kaP(s),o={duration:galRm()?1:ms/FAST,easing:'cubic-bezier(.45,0,.2,1)',fill:'both'},c=q=>({clipPath:`inset(${q==null?-40:0}px round 4px)`});kaZ();document.body.classList.add('kam');
 board.parentNode.animate([c(KA),c(s)],o);await board.animate([{transform:'none',transformOrigin:'0 0'},{transform:`translate(${(x-u)/k*100}%,${(y-v)/k*100}%) scale(${z/k})`,transformOrigin:'0 0'}],o).finished.catch(()=>{});if(n===kaI)kaU(s)}
const kam=(s=null,ms=1000)=>kaQ=kaQ.then(()=>kaR(s,ms));

/* ---------- animacje nad planszą ---------- */
const bp=(s,x,y)=>[(s%2)*(400+GAP)+x,(s>>1)*(400+GAP)+y];
const nsG=()=>{const g=document.createElementNS('http://www.w3.org/2000/svg','g');ov.append(g);return g};
function fly(art,pts,ms,o={}){const g=nsG();g.innerHTML=art;const p=pts.map(([s,x,y,k=1,a=0])=>[...bp(s,x,y),k,a]);const len=[0];for(let i=1;i<p.length;i++)len.push(len[i-1]+Math.hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1])+.01);const T=len.at(-1);ms/=FAST;
 return poki(new Promise(res=>{const t0=performance.now();const f=now=>{const u=Math.min(Math.max((now-t0)/ms,0),1),e=o.lin?u:u*u*(3-2*u),q=e*T;let i=1;while(i<p.length-1&&len[i]<q)i++;const a=p[i-1],b=p[i],w=(q-len[i-1])/(len[i]-len[i-1]),m=j=>a[j]+(b[j]-a[j])*w;
  g.setAttribute('transform',`translate(${m(0)},${m(1)}) rotate(${m(3)}) scale(${m(2)})`);
  if(o.in&&u<o.in)g.setAttribute('opacity',u/o.in);else if(o.fade&&u>1-o.fade)g.setAttribute('opacity',(1-u)/o.fade);else if(o.in)g.setAttribute('opacity',1);if(u<1)requestAnimationFrame(f);else{if(!o.keep)g.remove();res(g)}};f(t0)}))}
/* jedna rzecz płynie przez kilka obrazków: w każdym jest narysowana w jego stylu ({pole:rysunek}) i widać ją tylko wewnątrz tego obrazka */
function flyW(A,pts,ms,o={}){return Promise.all(Object.entries(A).map(async([s,art])=>{const w=nsG(),id='fw'+nid++,[x,y]=bp(+s,0,0);w.innerHTML=`<clipPath id="${id}"><rect x="${x}" y="${y}" width="400" height="400" rx="14"/></clipPath><g clip-path="url(#${id})"></g>`;const p=fly(art,pts,ms,o);w.lastChild.append(ov.lastChild);await p;if(!o.keep)w.remove();return w}))}
/* gładka droga wędrowca we współrzędnych planszy: [pole,x,y,skala] to kolejne miejsca, a {s,d,k,y} to gotowa ścieżka svg na polu s (y: o ile niżej są stopy) */
function droga(pts){const W=[],od={},Q=pts.map(p=>Array.isArray(p)?[...bp(p[0],p[1],p[2]),p[3]??1]:p),kon=(q,z)=>Array.isArray(q)?q:q.W.at(z?-1:0);
 Q.forEach(q=>{if(Array.isArray(q))return;const e=document.createElementNS('http://www.w3.org/2000/svg','path');e.setAttribute('d',q.d);const T=e.getTotalLength(),n=Math.ceil(T/3);q.W=Array.from({length:n+1},(_,i)=>{const p=e.getPointAtLength(T*i/n);return[...bp(q.s,p.x,p.y+(q.y||0)),q.k??1]})});
 const kier=i=>{const a=kon(Q[Math.max(i-1,0)],1),b=kon(Q[Math.min(i+1,Q.length-1)],0),l=Math.hypot(b[0]-a[0],b[1]-a[1])||1;return[(b[0]-a[0])/l,(b[1]-a[1])/l]};
 Q.forEach((q,i)=>{const b=kon(q,0);if(i){const a=kon(Q[i-1],1),h=Math.hypot(b[0]-a[0],b[1]-a[1])/3,A=Array.isArray(Q[i-1])?kier(i-1):[0,0],B=Array.isArray(q)?kier(i):[0,0];for(let j=1;j<16;j++){const t=j/16,u=1-t;W.push([0,1].map(m=>u*u*u*a[m]+3*u*u*t*(a[m]+A[m]*h)+3*u*t*t*(b[m]-B[m]*h)+t*t*t*b[m]).concat(a[2]+(b[2]-a[2])*t))}}
  if(Array.isArray(q))W.push(q);else{od[i]=[W.length,W.length+q.W.length-1];W.push(...q.W)}});return{W,od}}
/* wędrowiec sunie nad ziemią przez kolejne obrazki. W każdym jest narysowany w jego stylu i widać go tylko wewnątrz tego obrazka, więc między kaflami znika na chwilę za ramą.
   o.keep: zostaje na planszy, o.fade: rozpływa się pod koniec, o.lean: jak mocno się pochyla, o.nf: nie odwraca się, o.f0 i o.f1: w którą stronę patrzy na początku i na końcu (1 w prawo, -1 w lewo), o.on(ile): którą część ścieżki {s,d} już przeszedł, o.gdy(x,y): gdzie jest na planszy, o.st: styl, jeśli ma być inny niż w obrazku */
function walk(pts,ms,o={}){const g=nsG(),id='wk'+nid++,{W,od}=droga(pts),len=[0];for(let i=1;i<W.length;i++)len.push(len[i-1]+Math.hypot(W[i][0]-W[i-1][0],W[i][1]-W[i-1][1])+.001);const T=len.at(-1),z=Object.values(od)[0],St=[...new Set(pts.map(p=>Array.isArray(p)?p[0]:p.s))].map(s=>{const t=at(s);return[s,...o.st||zjSt(t?t.view:'')]});
 g.innerHTML=St.map(([s,f])=>{const[x,y]=bp(s,0,0);return`<clipPath id="${id}${s}"><rect x="${x}" y="${y}" width="400" height="400" rx="14"/></clipPath><g clip-path="url(#${id}${s})"><g>${f(S.f.lit)}</g></g>`}).join('');
 const el=[...g.querySelectorAll('[clip-path]')].map(e=>e.firstChild),r=.16;ms/=FAST;let j=1,fl=o.f0||1,was=0;
 return poki(new Promise(res=>{const t0=performance.now();const f=now=>{const u=Math.min(Math.max((now-t0)/ms,0),1),e=(u<r?u*u/(2*r):u>1-r?1-r-(1-u)**2/(2*r):u-r/2)/(1-r),q=e*T;while(j<W.length-1&&len[j]<q)j++;const a=W[j-1],b=W[j],w=Math.min(1,(q-len[j-1])/(len[j]-len[j-1])),m=i=>a[i]+(b[i]-a[i])*w,ru=Math.min(1,u*7,(1-u)*7),dx=(b[0]-a[0])/(len[j]-len[j-1]);
  if(!o.nf&&u>0){const c=o.f1&&u>.84?o.f1:Math.abs(dx)>.25?Math.sign(dx):fl<0?-1:1;fl=u<1?fl+(c-fl)*Math.min(1,(now-was)*FAST/110):c}was=now;const k=m(2),x=m(0),y=m(1)-Math.sin(now/370)*2*k*ru,l=dx*(o.lean??5)*ru;
  el.forEach((n,i)=>{const sk=St[i][2];/* tkanina: przeskakuje o całe oczka, jakby ktoś ją tkał od nowa */if(sk){const c=sk*k;if(n.kl&&now-n.kl<95/FAST&&u<1)return;n.kl=now;n.setAttribute('transform',`translate(${(Math.round(m(0)/c)*c).toFixed(1)},${(Math.round(m(1)/c)*c).toFixed(1)}) scale(${(fl<0?-k:k).toFixed(3)},${k.toFixed(3)})`)}else n.setAttribute('transform',`translate(${x.toFixed(1)},${y.toFixed(1)}) rotate(${l.toFixed(2)}) scale(${(fl*k).toFixed(3)},${k.toFixed(3)})`)});
  if(o.gdy)o.gdy(x,y);if(o.on&&z)o.on(Math.max(0,Math.min(1,(q-len[z[0]])/(len[z[1]]-len[z[0]]))));if(o.fade&&u>1-o.fade)g.setAttribute('opacity',(1-u)/o.fade);if(u<1)requestAnimationFrame(f);else{if(!o.keep)g.remove();res(g)}};f(t0)}))}
/* linia rysuje się po ścieżce d; sw: promień światła, bez ciemnej obwódki */
async function trace(s,d,col,w,ms,sw){const g=nsG(),[x,y]=bp(s,0,0);g.setAttribute('transform',`translate(${x},${y})`);g.innerHTML=sw?L(d,col,w*2.4,'opacity=".3"')+L(d,col,w,'opacity=".6"')+L(d,'#fffdf2',w*.4):L(d,INK,w+3)+L(d,col,w);await Promise.all([...g.children].map(p=>{const l=p.getTotalLength();p.style.strokeDasharray=l;return anim(p,[{strokeDashoffset:l},{strokeDashoffset:0}],ms,'ease-in-out')}));return g}
/* obiekt sunie po ścieżce svg podanej we współrzędnych planszy */
function slide(art,d,ms,o={}){const g=nsG();g.innerHTML=(o.trail?`<path d="${d}" fill="none" stroke="${o.trail}" stroke-width="${o.w||6}" stroke-linecap="round" stroke-linejoin="round"/>`:`<path d="${d}" fill="none"/>`)+`<g>${art}</g>`;const[p,b]=g.children,T=p.getTotalLength();if(o.trail)p.style.strokeDasharray=`${T} ${T}`;ms/=FAST;
 return poki(new Promise(res=>{const t0=performance.now();const f=now=>{const u=Math.min(Math.max((now-t0)/ms,0),1),e=o.ease?u*u*(3-2*u):u,q=p.getPointAtLength(e*T);if(o.trail)p.style.strokeDashoffset=T*(1-e);b.setAttribute('transform',`translate(${q.x},${q.y}) scale(${o.k0!=null?o.k0+(o.k1-o.k0)*e:1})`);if(o.on)o.on(e,q);if(u<1)requestAnimationFrame(f);else{if(!o.keep)g.remove();res(g)}};f(t0)}))}
function seam(a,b,c='#ffd968'){const g=nsG(),h=b===a+1,[x,y]=bp(b,0,0);g.innerHTML=h?`<rect x="${x-GAP}" y="${y}" width="${GAP}" height="400" fill="${c}"/>`:`<rect x="${x}" y="${y-GAP}" width="400" height="${GAP}" fill="${c}"/>`;anim(g,[{opacity:0},{opacity:1},{opacity:1},{opacity:0}],1800).then(()=>g.remove())}
const fade=(t,v)=>{const b=go(t,v||t.view,'fade');return b.then(()=>{busy=true})};
/* położony kafel a nie znika nagle, tylko rozpływa się w nowym obrazku kafla b */
const wtop=async(a,b)=>{S.t=S.t.filter(t=>t!==a);await Promise.all([fade(b),anim(a.el,[{opacity:1},{opacity:1,offset:.3},{opacity:0}],700,'linear')]);a.el.remove()};

/* ================= PODPOWIEDZI: najbliższy ruch prowadzący do celu ================= */
const edges=v=>[...hsOf(v).filter(h=>h.to).map(h=>({to:val(h.to,S.f),k:'in',h})),...(outOf(v)?[{to:outOf(v),k:'out'}]:[]),...(sideOf(v,'left')?[{to:sideOf(v,'left'),k:'l'}]:[]),...(sideOf(v,'right')?[{to:sideOf(v,'right'),k:'r'}]:[])];
function route(from,to){const q=[[from,[]]],seen=new Set([from]);while(q.length){const[v,p]=q.shift();if(v===to)return p;for(const e of edges(v))if(!seen.has(e.to)){seen.add(e.to);q.push([e.to,[...p,e]])}}return null}
const nav=(t,v)=>{const p=route(t.view,v);return p&&p.length?{t,e:p[0]}:null};
const pick=v=>S.t.map(t=>[t,route(t.view,v)]).filter(x=>x[1]).sort((a,b)=>a[1].length-b[1].length).map(x=>x[0]);
const tapAt=(v,i)=>{const t=pick(v)[0];return t&&(nav(t,v)||{t,e:{k:'in',h:hsOf(v)[i]}})};
const toPeel=v=>{const t=pick(v)[0];return t&&(nav(t,v)||(free().length?{t,slot:free()[0],peel:1}:null))};
/* zdejmij z v; gdy nie ma wolnego pola, połóż od razu na elemencie o */
const peelTo=(v,o)=>{const t=pick(v)[0],u=has(o);return t&&(nav(t,v)||(free().length?{t,slot:free()[0],peel:1}:u?{t,slot:u.slot,peel:1}:null))};
function toPair(va,vb,dir){let A,B;for(const a of pick(va))for(const b of pick(vb))if(a!==b&&!A){A=a;B=b}
 if(!A)return null;const n=nav(A,va)||nav(B,vb);if(n)return n;if(!dir)return{t:A,slot:B.slot};
 if(dir==='h')return A.slot%2===0?{t:B,slot:A.slot+1}:B.slot%2?{t:A,slot:B.slot-1}:{t:A,slot:A.slot-1};
 return A.slot<2?{t:B,slot:A.slot+2}:B.slot>1?{t:A,slot:B.slot-2}:{t:A,slot:A.slot-2}}
function plan(){if(S.m)return lockPlan();const s=lv().steps.find(s=>!s.done(S.f));if(!s)return null;const o={h:val(s.h,S.f)};
 const r=s.plan?s.plan():s.peel?toPeel(s.peel):s.tap?tapAt(s.tap[0],s.tap[1](S.f)):s.adj?toPair(...s.adj):toPair(...s.stack);return r?{...o,...r}:{...o,err:1}}
let hintLvl=0;const hintBox=$('#hint');
/* „i”, „w”, „z” nie zostają same na końcu wiersza */
const nbs=s=>LG!=='pl'||!s?s:s.replace(/(^|[\s(„])((?:[aiouwz] )+)/gi,(m,a,b)=>a+b.replace(/ /g,'\u00a0'));
const nbT=e=>{const w=document.createTreeWalker(e,4);for(let n;n=w.nextNode();){const t=nbs(n.data);if(t!==n.data)n.data=t}};
function hintUI(txt,p){if(txt)txt=(p?tr(p)+' ':'')+tr(txt);hintBox.textContent=nbs(txt||'');zwEl.classList.toggle('hin',!!txt);$('#bHint span').textContent=tr(hintLvl?'Pokaż ruch':'Podpowiedź')}
const clearMarks=()=>document.querySelectorAll('.mark').forEach(m=>m.remove());
function mark(x,y,w,h,rd){const m=document.createElement('div');m.className='mark';Object.assign(m.style,{left:x/UN*100+'%',top:y/UN*100+'%',width:w/UN*100+'%',height:h/UN*100+'%'});if(rd)m.style.borderRadius='999px';board.append(m);setTimeout(()=>m.remove(),3200);return m}
function hint(){if(busy||!S)return;audioOn();if(zwPyt)return zwPyt.h();const p=plan();if(!p)return;clearMarks();if(p.ring!=null){if(!hintLvl){hintLvl=1;return hintUI(p.h)}const r=$(`.ring[data-i="${p.ring}"]`);r.classList.add('hl');setTimeout(()=>r.classList.remove('hl'),1500);return hintUI('Obróć podświetlony pierścień.')}
 if(!hintLvl){hintLvl=1;hintUI(p.h);const [x,y]=bp(p.t?p.t.slot:0,0,0);if(p.t)mark(x,y,400,400);return}
 if(p.err)return hintUI(p.h);const [x,y]=bp(p.t.slot,0,0);let extra='';
 if(p.wait){mark(x,y,400,400);return hintUI(p.wait)}
 if(p.e){const e=p.e;if(e.k==='in'){mark(x+e.h.r[0],y+e.h.r[1],e.h.r[2],e.h.r[3],!e.h.sq);extra=e.h.do||e.h.act||e.h.tap?'Stuknij tutaj.':'Przybliż to miejsce.'}else if(e.k==='out'){V[p.t.view].obl?mark(x+8,y+338,54,54,1):mark(x+338,y+8,54,54,1);extra='Oddal ten kafel.'}else{mark(x+(e.k==='l'?6:340),y+172,54,56,1);extra='Przewiń ten kafel w bok.'}}
 else{const [u,w]=bp(p.slot,0,0);const m=mark(x,y,400,400);mark(u,w,400,400);const z=board.clientWidth/UN;m.animate([{translate:'0 0'},{translate:`${(u-x)*z}px ${(w-y)*z}px`}],{duration:1300,iterations:2,easing:'ease-in-out'});extra=p.peel?at(p.slot)?'Przeciągnij wierzchnią warstwę na drugi kafel.':'Przeciągnij wierzchnią warstwę na wolne pole.':at(p.slot)?'Przeciągnij ten kafel na drugi.':'Przeciągnij ten kafel we wskazane miejsce.'}
 hintUI(extra,p.x)}

/* ================= POZIOMY ================= */
let liveOn=0;
function frame(){if(liveOn)return;liveOn=1;let last=performance.now();const f=now=>{if(!S||!lv().live||S.done){liveOn=0;return}const dt=Math.min(now-last,50);last=now;if(!document.hidden&&!$('#game').hidden)for(let i=0;i<FAST;i++)lv().live(dt/1000,i===FAST-1);requestAnimationFrame(f)};requestAnimationFrame(f)}
const slotArt=k=>`<svg viewBox="0 0 400 400" aria-hidden="true">${ros(k,200,200,172,'var(--slot)',.38,1.6)}${ros(k,200,200,70,'var(--slot)',.3,1.6)}</svg>`;
/* tło strony w barwach poziomu: od środka planszy ku brzegom okna */
const PV=['--p1','--p2','--p3','--line','--slot'],tloC=c=>{if(c.pw)return c.pw;const H=hx2(c.bg)[2],o=(l,k,h=0)=>ok2([l,k,H+h*Math.PI/180]);
 /* witraże wiszą w ciemności: na środku ledwie widać barwę okna, a brzegi są prawie czarne */
 if(c.w)return c.pb||[o(.29,.07),o(.185,.055,-12),o(.09,.03,-24),o(.46,.09),o(.62,.09)];const q=((290-H*180/Math.PI+900)%360)-180,z=Math.abs(q)<25?55:Math.max(-70,Math.min(70,q));return[...(c.pb||[o(.35,.17),o(.26,.16,z/2),o(.18,.12,z)]),o(.56,.13),o(.72,.13)]},
 tloK=c=>{const s=document.body.style,k=c&&tloC(c);PV.forEach((x,i)=>{if(!c)s.removeProperty(x);else if(k[i])s.setProperty(x,k[i])})};
/* pasek przeglądarki w telefonie przejmuje kolor górnego brzegu planszy */
const tloS=c=>{tloK(c);const s=document.body.style,[a,b]=['--p2','--p3'].map(k=>(s.getPropertyValue(k).trim().match(/^#(..)(..)(..)$/)||[]).slice(1).map(x=>parseInt(x,16)));$('meta[name=theme-color]').content=a.length&&b.length?`rgb(${a.map((v,i)=>Math.round(v+(b[i]-v)*.64))})`:'#1e1263'};
function load(st){kaU();S={ch:st.ch,f:copy(st.f),t:[],st:[...(st.st||[])]};const c=lv();tloS(c);$('#mand')?.remove();$('#sand')?.remove();$('#sw')?.remove();$('#plt')?.remove();$('#samk')?.remove();document.body.classList.remove('tut');board.querySelectorAll('.slot').forEach(e=>e.innerHTML=slotArt(c.e));board.querySelectorAll('.tile,.mark').forEach(e=>e.remove());ov.innerHTML='';$('#fin').hidden=true;document.body.classList.toggle('m',!c.w&&!c.pj);document.body.classList.toggle('w',!!c.pj);document.body.classList.toggle('wt',!!c.w);luna();document.body.classList.toggle('nohint',dif()===2);
 st.t.forEach(([v,s])=>mk(v,s));$('#title').textContent=c.num+'. '+tr(c.n);zwojL();hintLvl=zwH0();hintUI();busy=false;if(c.init)c.init(st);if(c.live)frame();/* zagadki rusza dopiero start(), gdy zniknie karta tytułowa */S.f.end&&!mw(c)?showEnd():st.m?showMand(st.m):relink()}
const fresh=ch=>({ch,f:copy(CH[ch].f),t:copy(CH[ch].t)});
/* zapis z innej wersji gry albo uszkodzony: ten sam poziom od początku */
const okS=g=>{try{return g.ver===SV&&Array.isArray(g.st)&&g.t.length>0&&g.t.every(([v,s])=>V[v]&&s>=0&&s<4)}catch(e){return false}};
const saved=k=>{const g=store.get(k);return!g||!CH[g.ch]||sk(g.ch)!==k?null:okS(g)?g:fresh(g.ch)};
const savedL=ch=>{const g=store.get('p'+ch),q=saved(sk(ch));return q&&q.ch===ch&&!q.f.end&&q.st?q:g&&g.ch===ch&&okS(g)?g:null};
const goNext=(k,ch,nx)=>{store.set('p'+ch,null);const g=savedL(nx);store.set(k,g||{...fresh(nx),ver:SV,st:[]});return g};
/* tło karty tytułowej: trzy barwy od środka ku brzegom */
const cardT=l=>{const[a,b,c]=l.kt||(l.pw?l.pw:l.w?[ton(l.bg,-.2,.8),ton(l.bg,-.36,.6,-16),'#07050c']:[ton(l.bg,.05,1.08,16),l.bg,ton(l.bg,-.15,1.04,-32)]);return`radial-gradient(circle at 50% 42%,${a},${b} 48vmax,${c} 88vmax)`};
/* karta z opowieścią czeka na stuknięcie albo klawisz; kaN pilnuje, żeby dawna karta nie zamknęła nowej */
let kaN=0;const kaCz=(c,d)=>FAST>1?sleep(1700):poki(new Promise(r=>{const n=kaN,k=v=>{const q=v.type==='keydown';if(q&&(v.key==='Tab'||v.ctrlKey||v.metaKey||v.altKey)&&n===kaN)return;removeEventListener('keydown',k,true);if(n!==kaN)return;if(q){v.preventDefault();v.stopPropagation()}c.onclick=null;r()};c.onclick=k;addEventListener('keydown',k,true);d.focus({preventScroll:true})}));
async function start(ch,st){const c=$('#card'),l=CH[ch],n=++kaN;S=null;c.onclick=null;busy=true;document.querySelectorAll('dialog[open]').forEach(d=>d.close());c.style.background=cardT(l);c.innerHTML=l.card(st?0:1);nbT(c);c.hidden=false;$('#menu').hidden=true;$('#game').hidden=false;
 await anim(c,[{clipPath:'circle(0% at 50% 50%)'},{clipPath:'circle(75% at 50% 50%)'}],700);load(st||fresh(ch));busy=true;const d=c.querySelector('.dal');await(d?kaCz(c,d):sleep(st?700:1700));if(n!==kaN)return;await anim(c,[{opacity:1},{opacity:0}],500);if(n!==kaN)return;c.hidden=true;c.getAnimations().forEach(a=>a.cancel());busy=false;settle()}

/* ================= DŹWIĘK ================= */
let ac,mg,mt;
/* wyjście efektów. Na filmie idą razem z muzyką, bez echa, żeby jeden suwak ściszał cały film */
const wyj=()=>IN.mu?mz:mg;
function audioOn(){if(ac){if(ac.state!=='running')ac.resume();return}try{ac=new (window.AudioContext||webkitAudioContext)();mg=ac.createGain();mg.gain.value=G0.mute?0:.5;mg.connect(ac.destination);echo();hall();tick()}catch(e){ac=null}}
/* lekkie echo dla nut */
let dl;function echo(){dl=ac.createDelay(1);dl.delayTime.value=.36;const lp=ac.createBiquadFilter(),fb=ac.createGain(),wet=ac.createGain();lp.type='lowpass';lp.frequency.value=1700;fb.gain.value=.34;wet.gain.value=.3;dl.connect(lp);lp.connect(fb);fb.connect(dl);lp.connect(wet);wet.connect(mg)}
/* długi, cichy ton, który narasta i gaśnie */
function swell(f,d=9,g=.05){if(!ac)return;const n=ac.currentTime,a=ac.createGain();a.gain.setValueAtTime(0,n);a.gain.linearRampToValueAtTime(g,n+d*.42);a.gain.linearRampToValueAtTime(0,n+d);a.connect(wyj());[1,1.0035].forEach(k=>{const o=ac.createOscillator();o.type='sine';o.frequency.value=f*k;o.connect(a);o.start(n);o.stop(n+d+.05)})}
function note(f,t=0,d=1.6,g=.16,ty='triangle',to){if(!ac)return;const o=ac.createOscillator(),a=ac.createGain(),n=ac.currentTime+t;o.type=ty;o.frequency.setValueAtTime(f,n);if(to)o.frequency.exponentialRampToValueAtTime(to,n+d);a.gain.setValueAtTime(0,n);a.gain.linearRampToValueAtTime(g,n+.012);a.gain.exponentialRampToValueAtTime(.0005,n+d);o.connect(a).connect(wyj());if(dl&&!IN.mu)a.connect(dl);o.start(n);o.stop(n+d+.05)}
function noise(d,f0,f1,g){if(!ac)return;g*=2.7;const b=ac.createBuffer(1,ac.sampleRate*d,ac.sampleRate),x=b.getChannelData(0);for(let i=0;i<x.length;i++)x[i]=Math.random()*2-1;const s=ac.createBufferSource(),q=ac.createBiquadFilter(),a=ac.createGain(),n=ac.currentTime;s.buffer=b;q.type='bandpass';q.Q.value=1.2;q.frequency.setValueAtTime(f0,n);q.frequency.exponentialRampToValueAtTime(f1,n+d);a.gain.setValueAtTime(.001,n);a.gain.linearRampToValueAtTime(g,n+d*.35);a.gain.linearRampToValueAtTime(.001,n+d);s.connect(q).connect(a).connect(wyj());s.start()}
const deg=(i,o=1)=>{const c=S?lv():CH[0],s=c.sc;return c.base*o*2**(s[((i%s.length)+s.length)%s.length]/12)};
function sfx(k){if(!ac)return;({in:()=>noise(.45,300,1400,.12),out:()=>noise(.45,1400,300,.12),move:()=>{noise(.16,500,260,.22)},lift:()=>noise(.1,300,700,.12),ring:()=>noise(.4,180,320,.3),tick:()=>note(deg(2,2),0,.3,.12),thud:()=>{noise(.18,160,80,.5)},match:()=>[0,2,4].forEach((d,i)=>note(deg(d,2),i*.09,1.8,.12)),chime:()=>[0,2,4,5].forEach((d,i)=>note(deg(d,2),i*.13,2.2,.13,'sine')),lit:()=>{noise(.9,400,2200,.14);[0,2,4,5,7].forEach((d,i)=>note(deg(d,1),i*.12,3,.12))},
 fold:()=>{noise(.3,900,2600,.05);setTimeout(()=>noise(.14,2200,900,.05),330)},snip:()=>[0,150,300].forEach(t=>setTimeout(()=>{noise(.05,2600,5200,.09);note(1900,.03,.05,.02,'square')},t)),
 gallop:()=>{for(let i=0;i<14;i++)setTimeout(()=>noise(.06,240,140,.35),i*190+(i%2)*60)},wind:()=>noise(2.6,240,700,.25),rumble:()=>noise(1.4,120,60,.6),howl:()=>{note(240,0,1.6,.12,'sawtooth',420);note(420,1.2,1.4,.09,'sawtooth',200)},drum:()=>{for(let i=0;i<8;i++)note(i%3?150:98,i*.22,.35,.3,'sine',i%3?90:55)},laugh:()=>{for(let i=0;i<6;i++)note(i%2?392:466,i*.085,.09,.1,'triangle',i%2?300:380)},crow:()=>{[[520,.18,700],[700,.16,760],[760,.5,980],[980,.7,420]].reduce((t,[f,d,to])=>(note(f,t,d,.1,'sawtooth',to),t+d*.8),0)}}[k]||(()=>{}))()}
