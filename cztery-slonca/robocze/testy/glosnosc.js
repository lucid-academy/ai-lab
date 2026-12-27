// node glosnosc.js : nutka z suwakiem w menu, sam suwak w ustawieniach, a sama nutka na filmie i w samouczku: czy dźwięk naprawdę cichnie, wraca i zostaje zapisany; mierzy szczyt sygnału na wyjściu gry
const {otworz,GRA}=require('./wspolne.js');(async()=>{const{b,p,E}=await otworz('pc');let bl=0;const ok=(n,w,x)=>{if(!w)bl++;console.log(w?'ok  ':'BLAD',n,w?'':JSON.stringify(x))};
const Z=o=>p.evaluate(o=>localStorage.setItem('cztery-slonca.ogolne',JSON.stringify({open:5,md:[],notes:[],seen:[],lg:'pl',...o})),o),wej=async(a='')=>{await p.goto(GRA+a);await p.cz(()=>window.gotowe)};
/* stan: ustawienia, położenie suwaka i wzmocnienie szyny muzyki */
const st=()=>p.evaluate(()=>{const g=[...document.querySelectorAll('.muz .glo')].pop(),n=document.querySelector('#int .nut')||document.querySelector('.muz .nut');return{mv:G0.mv,nomus:G0.nomus||0,mute:G0.mute||0,suw:+g.value,kre:n.classList.contains('nie'),nap:n.getAttribute('aria-label'),mz:mz&&+mz.gain.value.toFixed(2),mg:mg&&mg.gain.value,zap:(o=>[o.mv,o.nomus||0,o.mute||0].join())(JSON.parse(localStorage.getItem('cztery-slonca.ogolne')))}});
const szc=async(ms,po=0)=>{await p.waitForTimeout(po);return p.evaluate(async ms=>{if(!window.__an){window.__an=ac.createAnalyser();__an.fftSize=4096;mg.connect(__an)}const x=new Float32Array(4096);let m=0;__an.getFloatTimeDomainData(x);await new Promise(r=>setTimeout(r,120));for(const t=performance.now();performance.now()-t<ms;){__an.getFloatTimeDomainData(x);for(const v of x)m=Math.max(m,Math.abs(v));await new Promise(r=>setTimeout(r,60))}return m},ms)};
const nut=()=>p.locator('.muz .nut').last().click(),ciag=async k=>{const q=await p.locator('.muz .glo').last().boundingBox(),y=q.y+q.height/2,x0=q.x+9+(q.width-18)*(await st()).suw/100;await p.mouse.move(x0,y);await p.mouse.down();for(let i=1;i<=6;i++)await p.mouse.move(x0+(q.x+9+(q.width-18)*k/100-x0)*i/6,y);await p.mouse.up();await p.waitForTimeout(250)};
await wej('?menu');await Z({pw:3});await wej('?menu');let s=await st(),v;
ok('1 menu: suwak na 50, nutka włączona, jeszcze cicho',s.suw===50&&!s.kre&&s.nap==='Wyłącz muzykę'&&await p.evaluate(()=>!ac),s);
await nut();v=await szc(2500);s=await st();ok('2 pierwsze stuknięcie nutki zaczyna grać',v>.004&&!s.nomus,[v,s]);
await nut();v=await szc(500,900);s=await st();ok('3 drugie wycisza muzykę',v<1e-3&&s.nomus===1&&s.suw===0&&s.kre&&s.nap==='Włącz muzykę'&&s.zap==='50,1,0',[v,s]);
await p.evaluate(()=>sfx('chime'));v=await szc(500);ok('4 efekty zostają',v>.01,v);
await nut();v=await szc(2500);s=await st();ok('5 trzecie włącza ją z tą samą głośnością',v>.004&&s.suw===50&&!s.kre&&s.zap==='50,0,0',[v,s]);
await ciag(100);s=await st();ok('6 suwak do końca',s.mv===100&&s.mz===3.25&&s.zap==='100,0,0',s);
await ciag(0);s=await st();v=await szc(400,700);ok('7 suwak na zero wyłącza',v<1e-3&&s.nomus===1&&s.mz===0&&s.zap==='100,1,0',[v,s]);
await nut();await p.waitForTimeout(250);s=await st();ok('8 po włączeniu wraca głośność sprzed ściszania',s.suw===100&&s.mz===3.25,s);
await p.locator('.muz .glo').focus();for(let i=0;i<14;i++)await p.keyboard.press('ArrowLeft');await p.waitForTimeout(250);s=await st();ok('9 strzałki na klawiaturze',s.mv===30&&s.mz===.42,s);
await wej('?menu');s=await st();ok('10 po odświeżeniu strony ta sama głośność',s.suw===30,s);
/* ustawienia */
const us=()=>p.evaluate(()=>[$('#sSnd').checked,$('#sMus').checked,$('#sMus').disabled,+$('#sGlo').value,$('#sGlo').disabled]);
await p.click('#mSet');let u=await us();ok('11 ustawienia pokazują to samo',u.join()==='true,true,false,30,false',u);
await p.click('#sMus');u=await us();ok('12 przełącznik muzyki zeruje suwak',u.join()==='true,false,false,0,false',u);await p.click('#sMus');u=await us();ok('   i przywraca',u.join()==='true,true,false,30,false',u);
await p.click('#sSnd');await p.waitForTimeout(150);u=await us();s=await st();ok('13 wyłączony dźwięk',u.join()==='false,true,true,0,true'&&s.mg===0&&s.kre,[u,s]);
await p.keyboard.press('Escape');await nut();await p.waitForTimeout(250);s=await st();ok('14 nutka włącza też cały dźwięk',!s.mute&&s.mg===.5&&s.suw===30&&s.mz===.42,s);
/* film: powtórka z menu */
await p.click('#hInt');ok('15 Intro z menu',await p.cz(()=>IN.e&&IN.mu&&document.querySelector('#int.gra')));v=await szc(1500,1500);ok('16 film gra',v>.001,v);
const nuF=()=>p.click('#int .nut');ok('   na filmie jest sama nutka, bez suwaka',await p.evaluate(()=>document.querySelectorAll('#int .nut').length===1&&!document.querySelector('#int .glo,#int .muz')));
await nuF();v=await szc(700,400);s=await st();ok('17 nutka wycisza cały film',v<1e-3&&s.mz===0&&s.kre,[v,s]);await nuF();v=await szc(500,150);s=await st();ok('18 i od razu go przywraca',v>.0004&&s.mz===.42,[v,s]);
await nuF();await p.keyboard.press('Escape');ok('19 Esc wraca do menu',await p.cz(()=>!document.querySelector('#int')&&!$('#menu').hidden));s=await st();ok('   muzyka wyłączona na filmie zostaje wyłączona',s.suw===0&&s.zap==='30,1,0',s);await nut();s=await st();ok('20 nutka w menu przywraca dawną głośność',s.suw===30&&s.zap==='30,0,0',s);
/* brama przy pierwszym uruchomieniu */
await Z({});await wej();await p.cz(()=>document.querySelector('#int .ig')?.getBoundingClientRect().width>40);await nuF();s=await st();ok('21 brama: nutka wycisza muzykę i nie uruchamia filmu',s.nomus===1&&s.kre&&await p.evaluate(()=>!document.querySelector('#int.gra')&&!!IN.e),s);await nuF();s=await st();ok('   a drugie stuknięcie ją przywraca',!s.nomus&&!s.kre,s);
await p.click('#int .ig');v=await szc(1200,2600);s=await st();ok('22 film startuje ze zwykłą głośnością',v>1e-4&&s.mz===1,[v,s]);
/* samouczek nie ma ustawień, więc nutka stoi na jego pasku */
await p.keyboard.press('Escape');await p.cz(()=>S&&S.ch==='sam'&&!busy&&document.querySelector('#card').hidden&&!document.querySelector('#int'),null,15000);const sam=()=>p.evaluate(()=>[G0.nomus||0,$('#bMuz').classList.contains('nie')].join());await p.click('#bMuz');v=await szc(400,900);u=await sam();ok('23 nutka w samouczku wycisza',v<1e-3&&u==='1,true',[v,u]);await p.click('#bMuz');u=await sam();ok('   i włącza',u==='0,false',u);
E.forEach(e=>console.log(e));console.log('bledy',bl+E.length);await b.close()})()
