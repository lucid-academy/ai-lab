/* wspólne dla testów: adres gry, folder na wyniki, wybór przeglądarki i otwieranie strony
   zmienne środowiska: WK=1 WebKit (silnik Safari), FF=1 Firefox, bez nich Chromium; PLIK=inny.html sprawdza inną kopię gry;
   RM=1 ograniczony ruch; SZER=1 szerszy krój pisma niż Georgia (jak na Windowsie i iPhonie) */
const path=require('path'),fs=require('fs'),{execFileSync}=require('child_process');
const PLIK=path.resolve(process.env.PLIK||path.join(__dirname,'../../index.html')),GRA='file://'+PLIK;
const WYN=path.join(__dirname,'../wyniki'),wyn=n=>path.join(WYN,n);fs.mkdirSync(WYN,{recursive:true});
const {chromium}=require(process.env.WK?'./wk.js':process.env.FF?'./ffx.js':'playwright'),PRZ=process.env.WK?'wk_':process.env.FF?'ff_':'';
const OKNA={pc:[1200,800],pc2:[1100,860],tel:[390,844],poz:[844,390],mal:[360,640]};
/* okno po nazwie albo jako 900x700; oddaje b przeglądarkę, p stronę, E zebrane błędy */
const otworz=async(w,o={})=>{const b=o.b||await chromium.launch(),[W,H]=OKNA[w]||w.split('x').map(Number),opt={viewport:{width:W,height:H},hasTouch:/tel|poz|mal/.test(w),reducedMotion:process.env.RM?'reduce':'no-preference',...o.ctx},cx=b.newContext?await b.newContext(opt):b,p=await cx.newPage(opt),E=[];
 p.on('pageerror',e=>E.push('ERR '+e.message+' '+(e.stack||'').split('\n').slice(1,3).join('|')));p.on('console',m=>m.type()=='error'&&E.push('ERR konsola '+m.text()));
 if(!p.click)p.click=async q=>{await p.evaluate(q=>{const e=document.querySelector(q);if(!e)throw new Error('brak '+q);e.scrollIntoView({block:'nearest'})},q);await p.waitForTimeout(60);await p.locator(q).click()};
 if(process.env.SZER){const g=p.goto.bind(p);p.goto=async(...x)=>{const r=await g(...x);await p.addStyleTag({content:'@font-face{font-family:Georgia;src:local("DejaVu Serif")}@font-face{font-family:Georgia;font-weight:700;src:local("DejaVu Serif Bold")}'});await p.evaluate(()=>document.fonts.load('16px Georgia'));return r}}
 /* cz: czeka na warunek i oddaje 1 albo 0 zamiast przerywać test */
 p.cz=(f,a,t=9000)=>p.waitForFunction(f,a,{timeout:t}).then(()=>1,()=>0);return{b,p,E,cx}};
/* kilka zrzutów na jednym obrazku (python3 z biblioteką Pillow) */
const arkusz=(cel,kolumn,szer,pliki)=>console.log('obrazek',cel,execFileSync('python3',['-I',path.join(__dirname,'arkusz.py'),wyn(cel),kolumn,szer,...pliki]).toString().trim());
module.exports={PLIK,GRA,wyn,chromium,PRZ,otworz,arkusz};
