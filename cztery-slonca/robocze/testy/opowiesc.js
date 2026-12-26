// node opowiesc.js [pc|tel|poz|mal] [pl|en] : sceny z podpisami: prolog, karta rozdziału, sceny w środku rozdziałów (Norny, świetliki, głaz), końce rozdziałów i ostatnia scena (stuknięcia, Pomiń, Esc, czy wszystko się mieści)
const {otworz:H,GRA}=require('./wspolne.js');(async()=>{const [,,w='pc',l='pl']=process.argv;let bl=0;const ok=(n,c,s='')=>{console.log((c?'ok   ':'BLAD ')+n,c?s:JSON.stringify(s));if(!c)bl++};
const{b,p,E}=await H(w);await p.goto(GRA+'?menu');await p.waitForFunction(()=>window.gotowe);await p.evaluate(l=>{G0.mute=1;G0.pw=3;if(LG!==l)jezyk(l)},l);
const W=await p.evaluate(()=>[innerWidth,innerHeight]),tap=()=>p.mouse.click(W[0]/2,W[1]*.4),nieMa=()=>p.cz(()=>!document.querySelector('#pro'),null,4000);
/* co stoi na ekranie: napis musi się mieścić i nie może wchodzić na przycisk */
const uklad=()=>p.evaluate(()=>{const e=document.querySelector('#pro'),t=e.querySelector('p'),R=document.createRange();R.selectNodeContents(t);const q=[...R.getClientRects()],z=[],g=e.querySelector('button').getBoundingClientRect();
 for(const r of q)if(r.left<4||r.right>innerWidth-4||r.top<0||r.bottom>innerHeight)z.push('napis poza ekranem '+[r.left,r.top,r.right,r.bottom].map(Math.round));
 if(q.some(r=>r.left<g.right+4&&r.right>g.left-4&&r.top<g.bottom&&r.bottom>g.top))z.push('napis na przycisku');if(g.left<0||g.right>innerWidth||g.top<0||g.bottom>innerHeight)z.push('przycisk poza ekranem');if(g.height<34)z.push('niski przycisk '+g.height);
 if(!e.querySelector('.sce svg').childElementCount)z.push('pusty rysunek');return z});
/* przy ograniczeniu ruchu w scenach nic się nie przesuwa */
const ruch=()=>process.env.RM?p.evaluate(()=>document.getAnimations().filter(a=>a.playState==='running'&&a.effect.target?.closest?.('#pro .sce')&&(k=>k.length>1&&new Set(k.map(f=>f.transform||'')).size>1)(a.effect.getKeyframes())).length):0;
const sceny=async(n,teksty)=>{for(const[i,t]of teksty.entries()){const d=await p.cz(t=>document.querySelector('#pro p')?.textContent===t,t,4000);await p.waitForTimeout(650);const z=d?await uklad():['nie ma napisu'],r=await ruch();if(r)z.push('ruch '+r);ok(n+' '+(i+1)+'/'+teksty.length,!z.length,z.length?[t,z]:'');if(i<teksty.length-1||n[0]==='P')await tap()}};
const tx=await p.evaluate(()=>{const f=L=>L.map(s=>nbs(tr(s)));return{pro:f(PROL().map(s=>s.p)),PLN:f(PLN().map(s=>s.p)),PLA:f(PLA().map(s=>s.p)),PLJ:f(PLJ().map(s=>s.p)),opt:f(OPT),opk:f(OPK),fin:f([oKoF])}});
const karta=async(n,k)=>{const j=await p.cz(()=>!document.querySelector('#card').hidden&&!!document.querySelector('#card .dal'),null,5000);await p.waitForTimeout(900);const r=await p.evaluate(()=>{const c=document.querySelector('#card'),g=c.querySelector('.dal').getBoundingClientRect();return[c.querySelector('.op').textContent,g.top>=0&&g.bottom<=innerHeight]});ok(n+': karta z opowieścią',j&&r[0]===tx.opt[k]&&r[1],r)};
const gra=async n=>ok(n,await p.cz(()=>S&&!busy&&document.querySelector('#card').hidden&&!document.querySelector('#pro'),null,5000),await p.evaluate(()=>[!!S,busy,document.querySelector('#card').hidden,!!document.querySelector('#pro')]));
await p.evaluate(()=>{void begin()});await sceny('Prolog',tx.pro);await karta('po prologu',0);await p.click('#card .dal');await gra('Dalej zaczyna rozdział I');
await p.evaluate(()=>{menu();void begin()});await p.waitForTimeout(900);await p.keyboard.press('Escape');await karta('Esc',0);await p.keyboard.press('Enter');await gra('Enter zamyka kartę');
await p.evaluate(()=>{menu();void begin()});await p.waitForTimeout(900);await p.click('#pro .sec');await karta('Pomiń',0);await p.evaluate(()=>menu());await p.waitForTimeout(700);ok('wyjście do menu z karty',await p.evaluate(()=>document.querySelector('#card').hidden&&!document.querySelector('#menu').hidden&&!busy));
/* karta rozdziału zaczętego wcześniej: bez zdania i znika sama */
await p.evaluate(()=>{void start(1,fresh(1))});await p.waitForTimeout(300);ok('powrót do rozdziału: karta bez zdania',await p.evaluate(()=>!document.querySelector('#card .op')&&!document.querySelector('#card .dal')));await gra('karta znika sama');
for(const[n,k]of[['Norny','PLN'],['Świetliki','PLA'],['Głaz','PLJ']]){await p.evaluate(k=>{busy=true;void opSc({PLN,PLA,PLJ}[k]).then(()=>busy=false)},k);await sceny(n,tx[k]);await tap();ok(n+': okno znika',await nieMa())}
for(const c of[0,1,2,3]){await p.evaluate(c=>{void opKon(c)},c);await sceny('koniec rozdziału '+(c+1),[tx.opk[c]]);await p.click('#pro .cta');ok('  Dalej zamyka scenę',await nieMa())}
await p.evaluate(()=>{void opFin()});await sceny('ostatnia scena',tx.fin);await p.keyboard.press('Enter');ok('  Enter zamyka scenę',await nieMa());
/* bez stukania sceny idą dalej same (tu 20 razy szybciej) */
await p.goto(GRA+'?szybko&wstep');await p.waitForFunction(()=>window.gotowe);await p.evaluate(()=>{G0.mute=1;void begin()});ok('prolog bez stukania kończy się sam',await p.cz(()=>S&&S.ch===0&&!busy&&document.querySelector('#card').hidden&&!document.querySelector('#pro'),null,15000));
E.forEach(e=>{bl++;console.log(e)});console.log('bledy',bl);await b.close()})()
