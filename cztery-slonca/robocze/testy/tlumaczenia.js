// node tlumaczenia.js : wszystkie nazwy, podpowiedzi, karty i notki po angielsku: szuka braków i polskich resztek
const {otworz:H,GRA}=require('./wspolne.js');(async()=>{const{b,p,E}=await H('pc');await p.goto(GRA+'?szybko');await p.waitForTimeout(300);
const r=await p.evaluate(async()=>{LG='en';BRK.clear();const PL=/[ąćęłńóśźżĄĆĘŁŃÓŚŹŻ„]/,zl=new Set(),T=new Set(),use=(s,o)=>{if(!s)return;const t=tr(s);T.add(t);if(PL.test(t))zl.add(o+': '+t)};let nv=0,nh=0,ns=0,nr=0,er=[];
 const ks=Object.keys(CH);
 for(const c of ks){const L=CH[c];S={ch:isNaN(c)?c:+c,f:copy(L.f),t:[],st:[]};use(L.n,'ch '+c);if(L.lock)use(L.lock.h,'lock '+c);
  for(const s of L.steps){ns++;for(const f of[{},L.f]){try{S.f=copy(f);const h=val(s.h,S.f);use(h,'krok '+c)}catch(e){er.push('krok '+c+' '+e.message)}}
   /* podpowiedzi zalezne od flag: wszystkie napisy z tresci funkcji */if(typeof s.h==='function')for(const m of s.h.toString().matchAll(/'((?:[^'\\]|\\.)+)'/g))if(/[a-ząćęłńóśźż]{3}.* /i.test(m[1]))use(m[1],'krokf '+c);if(s.plan)for(const m of s.plan.toString().matchAll(/(?:wait|x|h):'((?:[^'\\]|\\.)+)'/g))use(m[1],'plan '+c)}
  const d=document.createElement('div');S.f=copy(L.f);d.innerHTML=L.card();const w=document.createTreeWalker(d,4);for(let n;n=w.nextNode();)if(PL.test(n.data))zl.add('karta '+c+': '+n.data.slice(0,80));}
 for(const k in V){nv++;S={ch:0,f:{},t:[],st:[]};const v=V[k];for(const f of[{},{crow:0,q:[3,5,4],jag:1,wheel:1,mirror:1}]){S.f=f;let n;try{n=val(v.name,f)}catch(e){continue}use(n,'V '+k)}
  if(typeof v.name==='function')for(const m of v.name.toString().matchAll(/'((?:[^'\\]|\\.)+)'|`((?:[^`\\]|\\.)+)`/g)){const s=m[1]||m[2];if(s&&!s.includes('${'))use(s,'Vf '+k)}
  let hs=[];try{hs=hsOf(k)}catch(e){try{S.f={crow:0,q:[3,5,4],jag:1,wheel:1,mirror:1};hs=hsOf(k)}catch(e){er.push('hs '+k+' '+e.message)}}for(const h of hs){nh++;for(const x of['n','l','a','t','name'])if(typeof h[x]==='string')use(h[x],'hs '+k+'.'+x)}}
 NOTES.forEach((n,k)=>{for(const f of['t','m','x','g','s']){const t=notT(n,f);if(!!t!==!!n[f])er.push('notka '+k+' '+f);if(t&&/[ąćęłńśźżĄĆĘŁŃŚŹŻ„]/.test(t))zl.add('notka '+k+' '+f+': '+t.match(/.{0,30}[ąćęłńśźżĄĆĘŁŃŚŹŻ„].{0,30}/)[0])}const l=lnkF(k).replace(/<[^>]+>/g,'|');if(/[ąćęłńśźżĄĆĘŁŃŚŹŻ„]/.test(l))zl.add('lnk '+k+': '+l)});
 S=null;return{ks:ks.length,nv,nh,ns,T:T.size,brk:[...BRK],zl:[...zl],er}});
/* polskie nazwy, które w angielskim tekście mają zostać */const Z=r.zl.filter(x=>!/Łowicz|podłaźniczka|“świat”|\|Świat \|/.test(x));
console.log('poziomów',r.ks,'obrazków',r.nv,'miejsc',r.nh,'kroków',r.ns,'różnych napisów',r.T);console.log('bez tłumaczenia',r.brk.length,r.brk.join(' | '));console.log('polskie resztki',Z.length,Z.join(' | '));console.log('bledy',r.er.length+E.length,[...r.er,...E].slice(0,20).join(' | '));await b.close()})()
