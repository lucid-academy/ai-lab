/* ================= OPOWIEŚĆ OBOK PLANSZY: pierwsze dwa witraże =================
   Obrazek w panelu pokazuje cel całego okna i to, co już jest, a świecąca obręcz to, czego trzeba teraz. Linijka „co dalej” mówi wprost, jaki ruch zrobić */
const zwCel=(x,y,r)=>`<circle class="cel" cx="${x}" cy="${y}" r="${r}" fill="none" stroke="#fff3c0" stroke-width="4"/>`;
/* dwa kafle obok siebie: tak mają stanąć na planszy */
const zwPar=(a,b,la,lb,t,c)=>R(0,0,300,200,t)+R(5,5,290,190,'none',`rx="7" stroke="${c}" stroke-width="1.6"`)+[[a,25],[b,155]].map(([q,x])=>`<svg x="${x}" y="22" width="120" height="120" viewBox="0 0 400 400">${q}</svg><rect x="${x}" y="22" width="120" height="120" rx="4" fill="none" stroke="#fff3c0" stroke-width="2"/>`).join('')+zwS(la,85,170,{m:'j'})+zwS(lb,215,170,{m:'j'});
/* ---- Iris: okno z trzema szkłami i złoty dzban ---- */
const zwDzb='M180,196 C186,200 214,200 220,196 L213,214 C212,224 214,228 220,232 C240,242 246,258 240,276 C236,294 222,302 214,304 L224,317 H176 L186,304 C178,302 164,294 160,276 C154,258 160,242 180,232 C186,228 188,224 187,214Z M176,212 C142,206 140,262 170,268';
const zwIris=(f,i)=>{if(i===7)return zwPar(V.d_w.draw(f),V.d_k.draw(f),'okno','rysunek','#1c0b0b',CZ19.g);const d=!f.prz,jest={r:1,g:f.gz,b:f.bz},cel={1:'r',3:'g',4:'b',6:'r'}[i],mam=i>2||f.dw;
 return R(0,0,300,200,'#1c0b0b')+R(5,5,290,190,'none',`rx="7" stroke="${CZ19.g}" stroke-width="1.6"`)
 +G('translate(-89,10) scale(.58)',P(lukW,CZ19.n)+`<g clip-path="url(#k19w)">`+siatk(284,150,[0,62,104,150,206],k=>k?18:6,(k,j)=>sz(nier((d?['#5a3ac8','#33209a','#221470','#160c4a']:['#ffe08a','#ffb45a','#e8705a','#9a3a7a'])[k],k,j,.05)),{z:1,w:3,b:[180,10,390,306]})+'</g>'
  +Q19.map((c,j)=>{const[x,y]=PW19[c];return G(`translate(${x},${y})`,(jest[c]?tarcz(G19[c],43)+(c!=='r'||i>1?mot19[j]():''):C(0,0,43,'#120a26')+`<text class="py" y="17" text-anchor="middle">?</text>`)+C(0,0,45,'none',`stroke="${CZ19.n}" stroke-width="8"`)+C(0,0,45.500,'none',`stroke="${jest[c]?CZ19.z:'#8a76c8'}" stroke-width="2.600"`)+(cel===c?zwCel(0,0,51):''))}).join('')
  +luk19(CZ19.n,16)+luk19(CZ19.g,5.500)+R(172,298,224,12,CZ19.n,`stroke="${CZ19.r}" stroke-width="2"`))
 +G('translate(218,95) scale(.9) translate(-200,-256)',mam?dzb19(f.dz):P(zwDzb,'none',`stroke="${CZ19.r}" stroke-width="2.600" stroke-dasharray="6 5" stroke-linecap="round"`)+`<text class="py" x="200" y="280" text-anchor="middle">?</text>`)
 +([2,5,6].includes(i)?zwCel(216,94,66):'')+zwS(i<3?'złoty dzban Iris':f.dz?'woda ze Styksu':'dzban jest pusty',216,183,{m:'j'})};
CH[19].zw={wp:1,n:[null,...['Trzy rysunki na jednym papierze','Przysięga bogów','Sto oczu Argusa','Rodzina Iris','Styks','Przysięga bogów'].map(t=>NOTES.findIndex(n=>n.ch===19&&n.t===t)),null,NOTES.findIndex(n=>n.ch===19&&n.t==='Iris')],
 i:()=>{const k=lv().steps.findIndex(s=>!s.done(S.f));return k<0?8:k},o:i=>i===8?zwIris({prz:1,gz:1,bz:1,dz:1,dw:1},8):zwIris(S.f,i),
 t:[
 ['Burza nad pracownią','Iris to po grecku tęcza, a zarazem bogini, która nosi wiadomości od bogów do ludzi. Szklarz robi o niej okno, ale bogowie się pokłócili i szaleje burza.','W oknie brakuje dwóch szkieł. Zacznij od rysunku: podejdź do sztalugi i przeciągnij go na wolne pole.'],
 ['Trzy rysunki na jednej kartce','Każdy rysunek ma inną farbę i widać go tylko przez jedno szkło: pierwszy przez czerwone, drugi przez zielone, trzeci przez niebieskie.','Czerwone szkło jest w oknie. Podejdź do niego, wyjmij je i połóż na rysunku.'],
 ['Kłótnia na Olimpie','Gdy bogowie się kłócą i któryś kłamie, Zeus posyła Iris ze złotym dzbanem po wodę ze Styksu. Na tę wodę bogowie przysięgają.','Czerwone szkło pokazuje Olimp. Wejdź do świątyni i weź ze stołu pusty dzban.'],
 ['Sto oczu Argusa','Argus miał sto oczu i pilnował krowy Io na rozkaz Hery. Gdy Hermes go zabił, Hera umieściła te oczy na ogonie pawia.','Paw stoi obok bogów: przewiń obrazek strzałką w prawo. Jedno oko na ogonie to zielone szkło. Weź je.'],
 ['Ojciec i siostry Iris','Taumas, syn Morza i Ziemi, to ojciec Iris. Jej siostry to Harpie, szybkie jak wiatr. To one szaleją w burzy za oknem.','Połóż zielone szkło na rysunku. Czerwone samo wróci do okna. W muszli, jak perła, leży niebieskie szkło.'],
 ['Styks','Styks to podziemna rzeka i zarazem bogini. Pierwsza stanęła po stronie Zeusa w walce z tytanami, dlatego bogowie przysięgają właśnie na nią.','Połóż niebieskie szkło na rysunku i wejdź do wodospadu. Podstaw dzban pod wodę z rąk bogini.'],
 ['Przysięga bogów','Bogowie wylewają wodę i przysięgają. Kto skłamie, przez rok leży bez oddechu i bez głosu, a przez następne dziewięć lat nie wolno mu przychodzić na uczty.','Olimp widać przez czerwone szkło. Wyjmij je z okna, połóż na rysunku i postaw pełny dzban na stole.'],
 ['Po burzy','Kłótnia się skończyła i wyszło słońce. Rzymski poeta Wergiliusz pisał, że Iris leci po niebie i ciągnie za sobą tysiąc barw.','Zdejmij czerwone szkło z rysunku i wstaw je do okna. Rysunek ma stać na prawo od okna, żeby padło na niego światło.'],
 ['Iris','Od imienia tej bogini nazwano tęczówkę oka i kwiat irys, a w XIX wieku także metal iryd, bo jego związki mają wiele barw.','']]};
/* ---- Bifrost: most o trzech barwach i trzy dary Heimdalla ---- */
const zwBif=(f,i)=>{if(i===10)return zwPar(V.v_2.draw(f),V.v_a.draw(f),'droga','most','#070a18',DR20.j);if(i===4)return zwPar(V.v_b.draw(f),V.v_u.draw(f),'łąka','ucho','#070a18',DR20.j);
 const D=[['r','#ff3a1c',0,80,i===1],['g','#12c850',3,150,i===3||i===5],['b','#2a8cff',1,220,i===2||i>5&&i<9]],m=f.zr||i===11?{cr:1,cg:1,cb:1}:f;
 return R(0,0,300,200,'#070a18')+R(5,5,290,190,'none',`rx="7" stroke="${DR20.j}" stroke-width="1.4"`)+bla20(150,128,150,'#1c4a9c',.5)+G('translate(150,126) scale(.6) translate(-200,-262)',ram20(m)+(i===9?`<path class="cel" d="M8,266 A192,192 0 0 1 392,266" fill="none" stroke="#fff3c0" stroke-width="6"/>`:''))
 +D.map(([k,c,q,x,teraz])=>G(`translate(${x},162)`,C(0,0,27,DR20.n)+tarcz(m['c'+k]?ton(c,-.16):'#141c34',23)+G('scale(.5)',mot20[q]())+C(0,0,25.500,'none',`stroke="${c}" stroke-width="3.400" opacity="${m['c'+k]||teraz?1:.55}"`)+(teraz?zwCel(0,0,31):''))).join('')};
CH[20].zw={wp:1,n:(A=>A.map(t=>NOTES.findIndex(n=>n.ch===20&&n.t===t)))(['Bifrost','Surt i Muspelheim','Gjallarhorn','Strażnik bogów','Strażnik bogów','Strażnik bogów','Gjallarhorn','Gjallarhorn','Gjallarhorn','Codzienna droga na sąd','Most, który musi pęknąć','Most, który musi pęknąć']),
 i:()=>{const k=lv().steps.findIndex(s=>!s.done(S.f));return k<0?11:k},o:i=>zwBif(S.f,i),
 t:[
 ['Most bez kolorów','Bogowie zbudowali z ziemi do nieba most Bifrost. Ludzie nazywają go tęczą. Pilnuje go Heimdall, strażnik bogów.','Most stracił trzy kolory. Zdejmij pustą ramę znad przepaści i odłóż ją na wolne pole.'],
 ['Widzi na sto mil','Heimdall widzi na sto mil, w nocy tak samo dobrze jak w dzień. Na południu, w krainie ognia, siedzi Surt z płonącym mieczem.','Wejdź w oko Heimdalla i idź w stronę łuny, aż do olbrzyma. Połóż ramę na ognistym łuku.'],
 ['Róg w studni','Pod świętym jesionem jest studnia mądrości. Mimir pije z niej wodę z rogu, na którym trąbi Heimdall.','W oku Heimdalla, pod drzewem, widać studnię. Wejdź do niej i wyjmij róg.'],
 ['Słyszy, jak rośnie trawa','Heimdall słyszy, jak rośnie trawa na ziemi i wełna na owcach. Potrzebuje mniej snu niż ptak.','Wejdź w ucho Heimdalla i przyłóż do niego róg.'],
 [null,null,'Teraz daj mu czegoś posłuchać. Wejdź na ziemię pod mostem i postaw łąkę tuż obok ucha.'],
 [null,null,'Trawa urosła i zrobiła łuk. Połóż na nim ramę.'],
 ['Róg, który słychać wszędzie','Róg Heimdalla to Gjallarhorn, czyli „głośno brzmiący róg”. Gdy strażnik w niego zadmie, słychać go we wszystkich światach.','Zdejmij róg z ucha i przyłóż go Heimdallowi do ust.'],
 [null,null,'Stuknij róg, żeby zatrąbić.'],
 [null,null,'Dźwięk ułożył się w łuk. Połóż na nim ramę.'],
 ['Droga na sąd','Bogowie co dzień jadą przez Bifrost do studni Urd i tam sądzą. Tylko Thor idzie pieszo i brodzi przez rzeki, bo most cały płonie.','Rama ma już trzy kolory. Zawieś ją z powrotem nad przepaścią.'],
 ['Most, który musi pęknąć','Na końcu świata Heimdall zadmie w róg i obudzi bogów. Synowie ognia wjadą konno na Bifrost, a most się pod nimi załamie.','Jeźdźcy już czekają na drodze: wejdź w oko Heimdalla i idź w stronę łuny. Most postaw na prawo od tej drogi.'],
 ['Nowa ziemia','Heimdall i Loki zabiją się nawzajem, a świat spłonie. Potem z morza wynurzy się nowa, zielona ziemia.','']]};
