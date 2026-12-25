// node notki.js [fraza] : spis notek z numerami albo pełne teksty notek zawierających frazę
const {chromium,GRA}=require('./wspolne.js');(async()=>{const b=await chromium.launch();const p=await b.newPage();await p.goto(GRA+'?menu');await p.waitForTimeout(60);
const q=process.argv[2];console.log(await p.evaluate(q=>NOTES.map((n,i)=>({i,n})).filter(x=>!q||JSON.stringify(x.n).toLowerCase().includes(q.toLowerCase())).map(x=>q?x.i+' '+JSON.stringify(x.n).slice(0,1200):x.i+' '+JSON.stringify([x.n.c??x.n[0],x.n.s??x.n[1],x.n.t??x.n[2]]).slice(0,90)).join('\n'),q));await b.close()})()
