# Cztery Słońca: pliki robocze

Gra to jeden plik: `cztery-slonca/index.html`. W tym folderze leżą części, z których się ją składa, i testy, które sprawdzają, czy nic się nie zepsuło. Do samego grania ten folder nie jest potrzebny.

**Pliku `index.html` nie poprawia się ręcznie**, bo następne złożenie gry skasuje takie zmiany. Poprawia się części w folderze `czesci`, a potem składa grę od nowa.

## Zmiana w grze krok po kroku

1. Popraw plik w folderze `czesci`.
2. Złóż grę (z folderu `robocze`):

   ```bash
   node build.js
   ```

3. Uruchom testy:

   ```bash
   node testy/wszystko.js
   ```

Potrzebny jest Node (wersja 22 albo nowsza). Testy używają też biblioteki Playwright z przeglądarką Chromium, a sklejanie zrzutów ekranu Pythona z biblioteką Pillow. W sesjach Claude Code w chmurze wszystko to już jest.

Grę można złożyć na próbę do innego pliku i sprawdzić tylko jego: `node build.js proba.html`, a potem `PLIK=proba.html node testy/wszystko.js`.

## Co jest w którym pliku

| Pliki w `czesci` | Zawartość |
|---|---|
| `head.html` | strona: wygląd (style), przyciski, okna, menu |
| `ikona.svg`, `ikona_q.png` | ikonka gry |
| `art1`–`art5`, `mand`, `farby` | obrazki opowieści, wspólne pomocniki rysunkowe, wzory mandal, przejścia kolorów |
| `core` | silnik: kafle, przesuwanie, przybliżanie, podpowiedzi, trudność, zapis gry, dźwięki |
| `story` | pięć rozdziałów opowieści (poziomy 0–4): zagadki, karty rozdziałów, finał |
| `postacie` | wędrowiec (zjawa bez twarzy) w stylu każdego świata i postacie z mitów |
| `opow` | opowieść o świecy: prolog, zdania na kartach, sceny na końcu rozdziałów i ostatnia scena |
| `mm`, `m1`–`m15`, `ebru` | mandale (poziomy 5–18 i 24) i farby na wodzie |
| `w0`–`w6` | witraże (poziomy 19–23) i ich zakończenie |
| `zwoj` | panel z opowieścią obok planszy i pytania ognia |
| `zw0`–`zw4` | treść panelu: `zw0` Grecja, `zw2` Północ, `zw3` Mezoameryka, `zw4` Japonia, a `zw1` dwa pierwsze witraże |
| `gal`, `prac` | galeria wzorów i pracownia malowania na wodzie |
| `intro`, `samo`, `wybor` | film przy każdym otwarciu strony (powtórka: przycisk „Intro” w menu), samouczek, plansza trybów i trudności |
| `music` | muzyka liczona na żywo i jej głośność |
| `ui` | kodeks, menu, ustawienia, start gry |
| `notes`, `mnotes`, `wnotes`, `barwy`, `enotes` | notki o mitologii po polsku |
| `ennot` | te same notki po angielsku |
| `zrodla` | odnośniki pod notkami |
| `en`, `jez` | słownik polsko-angielski i przełączanie języka |

W folderze `font` są dwa kroje pisma: Amarante do tytułów, przycisków i zdań opowieści oraz Alegreya do dłuższych tekstów. Oba mają licencję OFL, jej tekst leży obok w plikach `LICENSE-…`. `build.js` wkleja je do gry tam, gdzie w `head.html` stoi `@@F:nazwa-pliku@@`.

Zmiana kroju to dwie zmienne na początku `head.html`: `--fn` (tytuły) i `--ft` (tekst). Nowy krój musi mieć polskie znaki (`latin-ext`), a po zmianie trzeba uruchomić grupę testów `obrazki`, bo litery mają inną szerokość i napisy mogą się nie zmieścić.

## Od otwarcia strony do gry

Film leci przy każdym otwarciu strony. Potem nowy gracz trafia do samouczka, ktoś po samouczku na planszę trybów, a ktoś, kto już wybrał tryb, do menu. Pamięta to `G0.pw`: 1 po filmie, 2 po samouczku, 3 po planszy trybów. Prowadzi przez to `pierw` w pliku `wybor.js`.

## Jak zbudowany jest poziom

Plansza ma cztery pola: 0 i 1 u góry, 2 i 3 na dole. Na polach leżą kafle, a każdy kafel pokazuje jeden obrazek.

**Obrazek** to wpis `V.nazwa`:

- `draw(f)` oddaje rysunek SVG w układzie 400 × 400; `f` to stan poziomu (co już się wydarzyło),
- `hs` to miejsca do stuknięcia: `r` prostokąt, `to` obrazek po przybliżeniu albo `do` / `act` zmiana stanu, `n` nazwa,
- `out` obrazek po oddaleniu, `left` i `right` po przewinięciu w bok,
- `peel` warstwa, którą da się zdjąć i odłożyć: `top` zdejmowana, `under` to, co zostaje, `wr` obrazek, do którego kafel sam się potem oddali,
- `cut` obrazek wycięty w kształt, bez tła,
- `mul` kolorowe szkło, które mnoży barwy tego, co pod nim; `pod()` dokłada mu jasną plamę od spodu i odblask z wierzchu,
- `po` barwa poświaty wokół kafla w witrażach (0 wyłącza ją, a bez wpisu bierze się `bg` poziomu).

**Poziom** to wpis w `CH`:

- `t` kafle na początku, `f` stan na początku,
- `rules` co się dzieje, gdy obrazek `a` leży obok `b` (`dir:'h'` w poziomie, `dir:'v'` w pionie) albo na nim (`stack:1`); `run` to animacja i zmiana stanu, a `wr` obrazek, do którego kafel `b` sam wraca po ruchu,
- `steps` kolejne cele: `done` kiedy krok jest zrobiony, `h` tekst podpowiedzi, a `adj`, `stack`, `peel`, `tap` albo `plan` mówi, jak do niego dojść.

`wr` jest po to, żeby gracz nie musiał po każdym ruchu kilka razy oddalać obrazka. W witrażach 1 i 2 mniej więcej co trzeci ruch był samym wychodzeniem z obrazków i tam się utykało (okno 1: 31 ruchów, teraz 21; okno 2: 31, teraz 23). Nie dodawaj `wr` tam, gdzie gracz ma sam odkryć, dokąd wrócić.

Z `steps` korzystają podpowiedzi, samouczek i test `solver.js`. Kto zmienia zagadkę, musi poprawić też jej kroki, inaczej podpowiedzi będą kłamać. Solver to wyłapie.

Dwa obrazki, które trzeba położyć obok siebie, muszą mieć przy wspólnej krawędzi coś, co się zgadza: linię wody, ciąg muru, przerwany kształt albo ten sam wzór podłogi. Gracz ma to zobaczyć, zanim zajrzy do podpowiedzi, a podpowiedź ma nazwać właśnie tę rzecz. Przeciętych kształtów się nie animuje, bo dwa kafle nie ruszałyby się równo. Szpara między kaflami ma 12 jednostek, więc sąsiad zaczyna się na 412.

| Para | Co przechodzi przez krawędź |
|---|---|
| I. Helios i niebo | pas fal (`pasFal` w `art1`) |
| II. fiord i okręt na kamieniu | fale na tej samej wysokości |
| II. Norny i wilk | złota nić z luźnym końcem u góry obrazka z wilkiem |
| III. nisza i tkanina | obręcz z tymi samymi pasami na murze i na wełnie (`hoop` w `art2`) |
| III. pole i schody | płyty ścieżki (`plyt`) i rzędy cegieł (`ceg`) |
| III. schody i szczyt | jasne schody w środku muru (`scho`) |
| III. stela i szczyt | wąż na steli i pusty kształt na niebie (`drogaW`), w którym potem rośnie wąż (`wazSun` w `story`) |
| IV. brama i grota | ścieżka (`sciJ`) i dwie podstawy pod słupy |
| IV. kogut i lampion | obłok (`oblP`) i koniec dachu (`dachJ`) |
| IV. Uzume i grota | bóg siedzący w połowie na jednym, w połowie na drugim obrazku (`kamiP` w `postacie`) i łuki śmiechu |
| IV. drzewko i grota | smuga światła z groty |
| V. Ariadna i korzeń | grecki wzór wyryty na korzeniu |
| V. studnia i cenota | kamienie po bokach szybu (`uStoneW` w `art5`) |
| V. jaskinia i cenota | poziom wody |

## Kamera

Gdy ważna scena dzieje się na jednym polu, pole rośnie na całą planszę, a po scenie plansza wraca. Robi to `kam` w `core`:

- `await kam(pole)` powiększa pole, `await kam()` wraca do całej planszy,
- `kam([pole,x,y,w],czas)` podjeżdża bliżej, na kwadrat o boku `w` wewnątrz obrazka,
- `kaU()` wraca od razu, bez ruchu. Robi to też wczytanie poziomu i scena na całe okno.

Każde powiększenie musi mieć swój powrót, bo inaczej gracz zostanie na jednym polu. Kamera jest tylko w opowieści: w witrażach powiększona plansza nie mnożyłaby barw szkieł z tłem, a w mandalach gotowy wzór i tak rośnie sam.

## Opowieść o świecy

Trzy prządki przyszły do kołyski i najmłodsza powiedziała, że chłopiec będzie żył, dopóki nie wypali się świeca. Najstarsza ją zdmuchnęła, mama schowała. Przez trzysta lat nikt jej nie palił, więc żył, tylko coraz mniej było go widać. W każdym świecie zapala ją od nowa: świecy ubywa, a jego widać coraz lepiej. Na końcu zostawia płomień w środku czterech słońc. Pomysł ze świecą pochodzi z sagi o Norna-Geście (notka „Świeca przy kołysce”), reszta jest wymyślona.

- `S.f.at` mówi, gdzie stoi wędrowiec. Pusty napis znaczy, że właśnie idzie. `S.f.lit` znaczy, że świeca się pali.

  | Rozdział | Miejsca |
  |---|---|
  | I. Grecja | `g` świątynia, `v` malowidło na amforze, `k` koło wycięte z labiryntu, `h` rydwan Heliosa |
  | II. Północ | `ns` okręt wyryty na kamieniu, `n` pomost, `nw` brzeg z wilkiem |
  | III. Mezoameryka | `a` pole, `as` schody na tkaninie, `ap` szczyt piramidy |
  | IV. Japonia | `j` brama, `jc` grota |
  | V. Finał | `g` świątynia, `ug` waza obok Ariadny, `un` korzeń przy studni, `ua` łódka w cenocie, `uj` łódka przy japońskiej jaskini, na końcu znowu `ug` |

- Wędrowiec nie ma twarzy ani dłoni. Pod kapturem widać samo niebo, bez ziemi, domów i drzew, a świecę trzyma przez materiał. Rysuje go `zjF` (stoi) albo `zjU` (siedzi), oba w `postacie`.
- `zjK()` liczy z rozdziału i ze świecy, jak dobrze go widać, od 0 (pod kapturem noc, zjawa sina i prawie przezroczysta) do 4 (pod kapturem pełny dzień, ciepłe barwy).
- Światło trafia na knot na oczach gracza: w rozdziałach III i IV robi to `iskra` w `story`, a w rozdziale II zlatuje tam całe małe słońce.
- W każdym obrazku jest narysowany tak jak ten obrazek: na wazach czarną figurą (`zjWaz`), na tkaninach krzyżykami (`zjTka`), na kamieniu runicznym czerwoną farbą (`zjRyt`), na parawanie tuszem i płaskimi barwami (`zjPar`), a gdzie indziej zwykle (`travArt`). Styl wybiera `zjSt`.
- `walk(punkty, czas, opcje)` w `core` prowadzi go przez kolejne obrazki. Punkt to `[pole, x, y, skala]`, a zamiast punktu może być ścieżka `{s, d}`, na przykład nić w labiryncie. Między kaflami znika za ramą. `flyW({pole: rysunek}, punkty, czas)` robi to samo z rzeczą, która w każdym obrazku ma inny rysunek, na przykład z okrętem.
- Gdy ma zniknąć za czymś, co stoi bliżej (słup bramy, cembrowina studni, burta), po wywołaniu `walk` dokłada się nad nim kopię tej rzeczy i usuwa ją po dojściu.
- W finale idzie za nicią: `uRun1`–`uRun4` w `story` prowadzą go razem z kłębkiem, a `init` rozdziału ustawia miejsce w starych zapisach.
- Do Norn idzie po gałęzi jesionu (`poGal`), widocznej z bliska w obrazku `n_gal`. Ten obrazek służy tylko do tego przejścia.
- Sceny z podpisami (prolog, koniec rozdziału, ostatnia scena) pokazuje `sceny(lista)` w `opow`. Stuknięcie, Enter, spacja albo strzałka w prawo idą dalej, a „Pomiń” i Esc kończą całość. Przy ograniczeniu ruchu obrazki tylko się przenikają.
- Zdania są w jednym miejscu: `PROL` (prolog), `OPT` (karty rozdziałów), `OPK` (końce rozdziałów), `oKoF` (ostatnia scena) i trzy krótkie sceny w środku rozdziałów, które puszcza `opSc`: `PLN` (Norny, gdy dostaną trzecią runę), `PLA` (świetliki na knocie, gdy maska jaguara ma już oczy i wędrowiec stoi na szczycie; `S.f.sw` pilnuje, żeby była raz) i `PLJ` (pod głazem, zaraz po wejściu do groty). Karta rozdziału czeka na stuknięcie. Gdy ktoś wraca do zaczętego rozdziału, karta jest bez zdania i znika sama.

## Opowieść obok planszy

Notki w kodeksie zbierały się dziesiątkami i mało kto je czytał po grze. Dlatego obok planszy może stać panel, który opowiada mit w trakcie gry: obrazek, dwa, trzy zdania i linijka, co dalej. Zmienia się razem z ruchami. Mają go rozdziały I–IV i dwa pierwsze witraże. Finał i witraże 3–5 na razie go nie mają.

- Panel ma każdy poziom z polem `zw`. Wszystkie jego pola opisuje początek pliku `zwoj.js`, a treść jest w `zw0`–`zw4`.
- Karta to trójka: tytuł, opowieść, co dalej. Opowieść ma od razu przydawać się w zagadce, bo wtedy czyta się ją chętnie. `null` zamiast tytułu znaczy, że zostaje poprzednia opowieść, a zmienia się tylko „co dalej”.
- W opowieści obrazek to scena na długim pasie, który przesuwa się w lewo. Każda mitologia ma pas w swoim stylu:

  | Rozdział | Pas |
  |---|---|
  | I. Grecja (`zw0`) | malowidło z wazy czarnofigurowej |
  | II. Północ (`zw2`) | haft na płótnie, jak na skandynawskich tkaninach z końca epoki wikingów |
  | III. Mezoameryka (`zw3`) | malowany kodeks składany w harmonijkę |
  | IV. Japonia (`zw4`) | zwój ze złotymi obłokami; ciemnieje, gdy słońce chowa się w grocie, a na końcu znowu jaśnieje |

- Scena ma 300 × 200 jednostek, a ziemia leży na wysokości 181. Sceny stoją na pasie jedna obok drugiej, więc nic nie może kończyć się równym cięciem na brzegu, chyba że sąsiednia scena ma w tym miejscu to samo.
- W witrażach obrazek to cel całego okna: co już jest, czego brakuje, a świecąca obręcz pokazuje, czego trzeba teraz.
- Pismo jest jasne na ciemnym tle, a w Japonii ciemne na jasnym. Barwy to zmienne `--z1`–`--z5` w `head.html`, a `ci` w opisie poziomu przyciemnia tło pod samym panelem.
- Na końcu rozdziału ogień pyta o postacie z opowieści (`pyt`): losuje trzy pytania z czterech. Zła odpowiedź nic nie kosztuje, tylko mówi, kto to jest, żarówka pokazuje scenę z odpowiedzią, a „Pomiń” kończy pytania.
- Notka pokazana w panelu od razu jest w kodeksie jako przeczytana. Pozostałe notki takiego poziomu też dochodzą bez dymka i czerwonej kropki. W kodeksie nad notkami rozdziału leży cały pas scen, do których gracz już doszedł.
- Na trudnym panel tylko opowiada, bez „co dalej”. W ustawieniach da się go wyłączyć (`G0.zw`), a wtedy poziom wygląda i działa jak bez panelu.
- Na szerokim ekranie panel stoi z prawej, w pionie pod planszą. Im mniej miejsca, tym mniejszy obrazek, a na najmniejszych telefonach nie ma go wcale. Nowa karta musi zmieścić się wszędzie po polsku i po angielsku, czyli opowieść może mieć około 150 znaków, a „co dalej” około 80. Miejsce, kontrast pisma i podpisy na obrazkach sprawdza `node testy/zwoj.js karty pl`, a pytania ognia i koniec rozdziału `node testy/zwoj.js koniec pc pl`.

## Głośność muzyki

`G0.mv` to położenie suwaka od 5 do 100. Na 50 muzyka gra tak głośno, jak ją napisano, a na 100 około 10 dB głośniej. Muzyka razem z pogłosem przechodzi przez jedną szynę `mz`, a efekty idą prosto na wyjście `mg`. Wyjątkiem jest film: tam efekty też idą przez `mz`, więc nutka wycisza go w całości.

Nutka z suwakiem (`muzP`) stoi w menu, sam suwak w ustawieniach, a sama nutka na filmie (`nutP`, żeby nie zasłaniać obrazu) i w samouczku, bo tam nie ma ustawień. Nowy suwak wystarczy oznaczyć klasą `glo`, a nową nutkę klasą `nut`: kliknięcia obsługuje `music.js`, a wygląd odświeża `muzU`. Czy dźwięk naprawdę cichnie i wraca, mierzy `testy/glosnosc.js`.

## Muzyka intra

Muzykę filmu układa lista `inMu` w `intro.js`: chwila i to, co ma wtedy zagrać. Wszystko jest w tonacji D, a dźwięki to numery półtonów (`nD(0)` to D). Motyw każdego świata wchodzi, kiedy jego obraz robi się wyraźny, czyli około dwóch sekund przed przylotem, i trwa, aż pojawi się następny świat. Na wejście grają prawdziwe dawne melodie:

| Świat | Melodia |
|---|---|
| Grecja | początek pieśni ze [steli Seikilosa](https://en.wikipedia.org/wiki/Seikilos_epitaph), najstarszej zachowanej w całości |
| Północ | [„Śnił mi się sen tej nocy”](https://da.wikipedia.org/wiki/Dr%C3%B8mte_mig_en_dr%C3%B8m_i_nat) z Codex Runicus (około 1300 roku) |
| Majowie i Aztekowie | rytm bębna [teponaztli](https://en.wikipedia.org/wiki/Teponaztli) według sylab zapisanych w XVI wieku (jedno z możliwych odczytań); melodia okaryny jest wymyślona |
| Japonia | początek [„Sakury”](https://en.wikipedia.org/wiki/Sakura_Sakura), melodii z epoki Edo |

Głośność i przesterowanie sprawdza `testy/muzyka.js film`. Nagranie zostaje w `wyniki/film.wav`.

## Wygląd witraży

Witraże ogląda się nocą: strona jest prawie czarna (`body.wt` w `head.html`), a świecą tylko kafle. Mrok bierze się z kontrastu, czyli z czystej czerwieni, kobaltu i bursztynu na czerni, a nie z przyciemniania całości, bo wtedy barwy robią się bure.

Każde okno jest narysowane w stylu kultury, z której pochodzi jego mit. Barwy i pomocniki okna są na początku jego pliku.

| Okno | Styl |
|---|---|
| Iris (`w1`, barwy `CZ19`) | Greckie wazy czarnofigurowe. Mężczyźni są czarni, kobiety mają skórę w kolorze kości, linie w środku postaci są „wydrapane” (`ry19`), a tło to skorupy terakoty (`tlo19`). |
| Bifrost (`w2`, barwy `DR20`) | Rzeźby z drewnianych kościołów Norwegii. Rama to dwa splecione węże (`rmk20`), a jasne są tylko krawędzie drewna. Napisy runami (`run20`, `ruo20`) to prawdziwe słowa, a klucz do nich jest w notce „Runy, które da się przeczytać”. |
| Pani Tęcza (`w3`, barwy `DM21`) | Kodeksy i malowane naczynia Majów. Kontury kreśli pędzelek (`pd21`), a u góry obrazków biegnie pas nieba ze znakami (`rmm21`). |
| Pływający most (`w4`, barwy `UK22`) | Japoński drzeworyt i maski z teatru nō (`msk22`). Każda z trzech chwil ma swoje niebo i morze: fioletowe, granatowe albo czerwone. Podpis robi `pis22`, a czerwona pieczęć (`pcz22`) liczy chwile. |
| Biały promień (`w5`, barwy `OB23`) | Rysunek wyryty w obsydianie. Bez światła szyby są czarne ze srebrną kreską, a w świetle te same szyby nabierają barw. |

- `sz(kolor)` to pojedyncza szyba, `siatk`, `pasy` i `romb` układają szyby, a `ol` rysuje ołów. W piątym oknie zamiast `sz` jest `szk23`.
- Na czarne figury nie kładzie się `szkl`, bo rozjaśnia czerń do szarości. Zamiast niego jest słabe światło i ciemne brzegi: `cie19`, `cie20`, `cie21`, `cie22` albo `cie23`.
- W piątym oknie `swt23(funkcja, rysunek)` mówi, ile światła pada na każdy punkt obrazka (od 0 do 1), i z tego liczy się barwa każdej szyby. Część przesuniętą albo obróconą rysuje się przez `grp23`, a nie przez zwykłe `G`, bo inaczej światło policzy się dla złego miejsca.
- Znaki japońskie to gotowe kształty zapisane w `ZNK22`, wzięte z kroju Yuji Syuku (licencja OFL), więc wyglądają tak samo na każdym urządzeniu. Nowy znak trzeba tam dopisać.
- Ramkę dużego okna w menu, na planszy trybów i w zakończeniu rysuje jedna funkcja, `opr0`.

## Teksty i dwa języki

Napisy w kodzie są po polsku, a gra pokazuje je po angielsku dzięki słownikowi `en.js` (`"polski napis":"english text"`). Zmiana polskiego napisu wymaga więc zmiany tego samego napisu w słowniku. Braki w menu i oknach zatrzymują składanie gry, a pozostałe wykrywa `testy/tlumaczenia.js`.

Nowa notka to trzy wpisy, każdy na samym końcu swojej listy: polski w `enotes.js`, angielski w `ennot.js`, odnośniki w `zrodla.js` (lista `LNK`). Angielskie odpowiedniki polskich haseł Wikipedii są w `PLEN` w `en.js`. Pola notki: `t` tytuł, `m` mit, `x` ciekawostka, `g` co jest wymysłem gry, `s` źródło.

## Testy

`node testy/wszystko.js` uruchamia wszystko po cztery naraz (około 11 minut na komputerze z 4 rdzeniami). Można podać same grupy, na przykład `node testy/wszystko.js podstawa solver`. Zrzuty ekranu i pełne wyniki trafiają do folderu `wyniki`, którego git nie zapisuje.

| Grupa | Co sprawdza |
|---|---|
| `podstawa` | czy gra wstaje, droga nowego gracza, panel obok planszy i pytania ognia, głośność muzyki, zapisy (także ze starej wersji), trudność, tłumaczenia, odnośniki, czy podpowiedzi się mieszczą |
| `solver` | czy każdy poziom da się przejść prawdziwymi kliknięciami, także na telefonie i po polsku |
| `stany` | świecenie ramek na łatwym poziomie i migotanie w zwykłych poziomach; potrzebuje wcześniejszej grupy `solver` |
| `obrazki` | zrzuty menu, okien i kart w czterech rozmiarach ekranu i czy nic nie wystaje |
| `chaos` | losowe klikanie, odświeżanie strony i pomijanie intra w losowych chwilach |
| `postepy` | czy opowieść albo jeden z dwóch pierwszych witraży zaczęty w grze, która jest teraz publiczna, da się dokończyć w nowej wersji, bez względu na to, w którym miejscu ktoś przerwał |
| `film` | długość i płynność intra, błyski, wersja bez animacji, głośność muzyki |

Testy działają też pojedynczo. Pierwszy wiersz każdego pliku mówi, jak go uruchomić. Osobno, poza zestawem, są:

- `film-klatki.js` klatki intra z podanych sekund na jednym obrazku,
- `notki.js` wyszukiwanie w notkach,
- `publiczna.js` sprawdzenie gry pod publicznym adresem.

Te same testy da się uruchomić w Firefoksie (`FF=1`, ścieżka do programu w zmiennej `FIREFOX`) i w WebKicie, czyli silniku Safari (`WK=1`, pakiety `webkit2gtk-driver xvfb imagemagick`).

Gry nie sprawdzano na prawdziwym telefonie ani w prawdziwym Safari.

## Pułapki

- Wszystkie części to jeden wspólny skrypt. Nazwa użyta na najwyższym poziomie w jednym pliku nie może się powtórzyć w innym. `build.js` wtedy się zatrzyma i ją pokaże.
- Nazwy klas też są wspólne, a powtórki nic nie zatrzyma. Klasa `zo` oznacza kafel w trakcie przybliżania i gdy panel użył tej samej nazwy, kafle znikały na pół sekundy przy każdym przybliżeniu. Przed dodaniem klasy trzeba sprawdzić, czy jej już nie ma. Zniknięcie kafla wyłapie `solver.js`.
- Nowe poziomy i notki dopisuje się tylko na końcu, bo zapisy graczy pamiętają ich numery. Kolejność mandal i witraży w menu ustala lista `MORD` / `WORD` w `mm.js`.
- Jeśli zmiana poziomu sprawia, że stare zapisy przestają pasować, trzeba podnieść `SV` w `core.js`. Rozpoczęte poziomy zaczną się wtedy od początku, a ukończone zostaną.
- Intro ma być powolne i bez błysków. Granica z normy WCAG 2.3.1 to najwyżej 25% okna 341 × 256 pikseli z więcej niż trzema błyskami na sekundę. Po każdej zmianie filmu trzeba uruchomić `film-blyski.js`.
- Przed pierwszym rozdziałem jest prolog (około 40 sekund, z przyciskiem pomijania), a karta rozdziału czeka na „Dalej”. Testy bez `?szybko` w adresie muszą kliknąć jedno i drugie.
- Dopiski do adresu dla testów: `?menu` otwiera od razu menu zamiast intra, a `?szybko` robi to samo, przyspiesza animacje 20 razy i opuszcza prolog (`?szybko&wstep` go zostawia). `?intro` mimo tych dopisków puszcza zwykły początek z filmem. Karty i sceny na końcu rozdziałów idą wtedy dalej same.
- W jednym programie może działać naraz tylko jedna przeglądarka WebKit, bo dwie wchodzą sobie w drogę.
- WebKit na Linuksie nie miesza barw osobnych warstw, więc kolorowe szkła i snopy światła wyglądają w nim inaczej niż w Chrome. Gra to rozpoznaje (klasa `nomix`) i robi je półprzezroczyste. Według kodu WebKita Safari na iPhonie i Macu miesza je normalnie, ale na urządzeniu nikt tego nie sprawdził.
