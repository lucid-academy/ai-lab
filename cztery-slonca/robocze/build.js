// node build.js : składa grę z plików w folderze czesci i zapisuje ją jako ../index.html
// node build.js inny.html : to samo, ale do innego pliku (na próbę, bez ruszania gry)
const fs=require('fs'),vm=require('vm'),path=require('path');
const cz=f=>path.join(__dirname,'czesci',f),r=f=>fs.readFileSync(cz(f),'utf8');
const WYJ=process.argv[2]?path.resolve(process.argv[2]):path.resolve(__dirname,'../index.html');
/* kolejność ma znaczenie: późniejsze pliki korzystają z wcześniejszych, a wszystkie razem są jednym skryptem */
const F=['art1','farby','art2','art3','mand','art4','art5','postacie','opow','notes','mnotes','wnotes','barwy','enotes','zrodla','en','ennot','jez','core','music','story','mm','m1','m2','m3','m4','m5','m6','m7','m8','m9','m10','m11','m12','m13','m14','ebru','m15','w0','w1','w2','w3','w4','w5','w6','gal','prac','intro','samo','wybor','ui'];
const js=F.map(f=>r(f+'.js')).join('');

/* słownik: ten sam polski napis wpisany dwa razy z różnym tłumaczeniem byłby cichą pomyłką */
const par=new Map();for(const l of r('en.js').split('\n')){const m=/^("(?:[^"\\]|\\.)*"):("(?:[^"\\]|\\.)*"),?$/.exec(l);if(!m)continue;if(par.has(m[1])&&par.get(m[1])!==m[2])throw Error('en.js: dwa tłumaczenia napisu '+m[1]);par.set(m[1],m[2])}

/* strona: polskie napisy z head.html zamieniają się w angielskie, a spis par zostaje dla przełącznika języka */
const EN=vm.runInNewContext(r('en.js')+';EN'),HTP={},brak=new Set();
const na=s=>{const t=s.trim();if(t[0]==='\u0001'||!/[A-Za-z]{2}/.test(t)||t==='Polski'||t==='English')return s;const e=EN[t];if(e==null){brak.add(t);return s}if(e!==t){if(HTP[e]&&HTP[e]!==t)throw Error('dwa polskie napisy na jeden angielski: '+e);HTP[e]=t}return s.replace(t,()=>e)};
const hd=r('head.html'),cut=hd.indexOf('<body>');
const dol=hd.slice(cut).replace(/<noscript>[\s\S]*?<\/noscript>/g,m=>'\u0001'+Buffer.from(m).toString('base64')+'\u0002').replace(/(aria-label|title)="([^"]+)"/g,(m,a,t)=>`${a}="${na(t)}"`).replace(/>([^<>]+)</g,(m,t)=>`>${na(t)}<`).replace(/\u0001(.*?)\u0002/g,(m,x)=>Buffer.from(x,'base64').toString());
const gora=hd.slice(0,cut).replace('<html lang="pl">','<html lang="en">').replace(/<title>([^<]+)<\/title>/,(m,t)=>`<title>${na(t)}</title>`).replace(/(name="(?:description|apple-mobile-web-app-title)" content=")([^"]+)"/g,(m,a,t)=>a+na(t)+'"');
if(brak.size){console.log('BRAK TŁUMACZENIA NA STRONIE (dopisz w czesci/en.js):\n'+[...brak].join('\n'));process.exit(1)}

const skrypt="'use strict';\n"+`const HTP=${JSON.stringify(HTP)};\n`+js;
new vm.Script(skrypt);/* błędy składni i kolizje nazw między plikami wychodzą tutaj, a nie w przeglądarce */

const font=f=>fs.readFileSync(path.join(__dirname,'font',`forum-${f}-400-normal.woff2`)).toString('base64');
fs.writeFileSync(WYJ,(gora+dol).replace('@@LAT@@',()=>font('latin')).replace('@@EXT@@',()=>font('latin-ext')).replace('@@IKS@@',()=>r('ikona.svg').replace(/[%#<>]/g,c=>'%'+c.charCodeAt(0).toString(16).toUpperCase())).replace('@@IKP@@',()=>fs.readFileSync(cz('ikona_q.png')).toString('base64'))+skrypt+`</script>
<script>/* gdyby przeglądarka była za stara: prosty komunikat zamiast martwych przycisków */
if(!window.gotowe||![].at||!document.createElement('dialog').showModal){var n=document.getElementById('nos'),q=document.querySelectorAll('.modes,.row,.how,#skr,.jez,.muz'),i;n.hidden=false;n.innerHTML='The game did not start. Update your browser or open the file in a newer one.<br><span lang="pl">Gra się nie uruchomiła. Zaktualizuj przeglądarkę albo otwórz plik w innej, nowszej.</span>';for(i=0;i<q.length;i++)q[i].style.display='none'}</script></body></html>
`);
console.log(path.relative(process.cwd(),WYJ),fs.statSync(WYJ).size,'bajtów');
