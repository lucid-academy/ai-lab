// node zapisy.js : każdy poziom ma osobny zapis: powroty z menu, odświeżenie, zaczynanie od nowa
const {chromium,GRA}=require('./wspolne.js');(async()=>{const b=await chromium.launch();const url=GRA+'?szybko';const c=await b.newContext({viewport:{width:1000,height:900}});const p=await c.newPage();let bl=0;const ok=(n,c,s='')=>{console.log((c?'ok   ':'BLAD ')+n,c?'':s);if(!c)bl++};p.on('pageerror',e=>{bl++;console.log('ERR',e.message)});
await p.goto(url);await p.evaluate(()=>{G0.open=5;G0.md=[1,2,3,4,5,6,7,8,10,11,13,14,20];G0.df={gra:1,mandala:1,witraz:1};store.set('ogolne',G0);menu()});
const idle=()=>p.waitForFunction(()=>S&&!busy&&document.querySelector('#card').hidden,null,{timeout:15000});
const st=()=>p.evaluate(()=>JSON.stringify([S.ch,S.f,S.t.map(t=>[t.view,t.slot])]));
const go=async n=>{for(let i=0;i<n;i++){await idle();const m=await p.evaluate(()=>{const q=plan();return{id:q.t.id,s:q.slot,e:q.e&&q.e.k,h:q.e&&q.e.h&&hsOf(q.t.view).indexOf(q.e.h)}});await p.evaluate(m=>{const t=S.t.find(t=>t.id===m.id);if(m.e==='in')zoomIn(t,hsOf(t.view)[m.h]);else if(m.e==='out')zoomOut(t);else if(m.e)tapAt?0:0;else moveTile(t,m.s)},m);await p.waitForTimeout(60)}await idle()};
const menuTo=async(sel)=>{await p.locator('#bMenu').click();await p.waitForTimeout(100);await p.locator(sel).click();await idle()};
await p.locator('#chaps [data-i="1"]').click();await go(4);const a=await st();
await menuTo('#chaps [data-i="0"]');await go(3);const d=await st();
await menuTo('#mands [data-i="16"]');await go(5);const e=await st();
await menuTo('#mands [data-i="13"]');const f0=await st();
await menuTo('#chaps [data-i="1"]');const a2=await st();ok('rozdział 2 wrócił',a===a2,a+' '+a2);
await p.goto(url);ok('po odświeżeniu są zapisy wszystkich trybów',await p.evaluate(()=>['gra','mandala','ogolne','p0','p1','p13','p16'].every(k=>localStorage.getItem('cztery-slonca.'+k))),await p.evaluate(()=>Object.keys(localStorage).join()));await p.locator('#mands [data-i="16"]').click();await idle();const e2=await st();ok('mandala 16 wróciła',e===e2,e+' '+e2);
await menuTo('#chaps [data-i="0"]');ok('rozdział 1 wrócił',d===await st(),d);
await p.locator('#bMenu').click();await p.locator('#go').click();await idle();ok('Continue wchodzi do rozdziału 1',d===await st(),d);
await p.locator('#bSet').click();await p.locator('#sReset').click();await p.locator('#sReset').click();await idle();const nw=await p.evaluate(()=>{const q=fresh(0);return JSON.stringify([0,q.f,q.t])});ok('zaczynanie od nowa',await st()===nw,await st());
await menuTo('#chaps [data-i="1"]');await menuTo('#chaps [data-i="0"]');ok('po wyzerowaniu i powrocie nadal od nowa',await st()===nw,await st());
await p.evaluate(()=>{const g=store.get('mandala');store.set('mandala',{...g,ch:12,f:{end:1},t:fresh(12).t,st:[]});G0.md=[1,2,3,8];store.set('ogolne',G0)});await p.goto(url);ok('po finale z brakami przycisk mandali prowadzi dalej',await p.locator('#goM').textContent()==='Continue');await p.locator('#goM').click();await idle();ok('  i otwiera pierwszą nieukończoną mandalę',JSON.parse(await st())[0]===13,await st());console.log('bledy',bl);
await b.close()})()
