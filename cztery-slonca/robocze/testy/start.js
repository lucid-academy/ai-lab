// node start.js : czy gra w ogóle wstaje: liczba poziomów, liczba obrazków, menu widoczne, zero błędów
const {otworz,GRA}=require('./wspolne.js');(async()=>{const{b,p,E}=await otworz('pc');await p.goto(GRA+'?menu');const g=await p.cz(()=>window.gotowe);
console.log(g?'ok  ':'BLAD','poziomów, obrazków, menu schowane:',await p.evaluate(()=>[CH.length,Object.keys(V).length,document.querySelector('#menu').hidden].join()));E.forEach(e=>console.log(e));await b.close()})()
