/* ================= ODNOŚNIKI DO NOTEK =================
   wiersze w kolejności NOTES; pl:/en: to hasła Wikipedii, reszta to adresy bez https://, po ^ własny podpis */
const LNH=Object.fromEntries(`worldhistory.org=World History Encyclopedia
colorado.edu=University of Colorado
mesoweb.com=Mesoweb
samnoblemuseum.ou.edu=Sam Noble Museum
famsf.org=Fine Arts Museums of San Francisco
tricycle.org=Tricycle
lionsroar.com=Lion’s Roar
d-museum.kokugakuin.ac.jp=Encyclopedia of Shinto
kojiki.kokugakuin.ac.jp=Uniwersytet Kokugakuin
timeanddate.com=Time and Date
nationalgeographic.com=National Geographic
en.natmus.dk=Muzeum Narodowe Danii
sciencenews.org=Science News
buddhistdoor.net=Buddhistdoor
jewishvirtuallibrary.org=Jewish Virtual Library
sahapedia.org=Sahapedia
arxiv.org=arXiv
friendsofnotredamedeparis.org=Friends of Notre-Dame de Paris
physicsworld.com=Physics World
scientificamerican.com=Scientific American
earthsky.org=EarthSky
salisbury.edu=Salisbury University
asia-archive.si.edu=Smithsonian
pantheon.org=Encyclopedia Mythica
ebsco.com=EBSCO
library.cfa.harvard.edu=Uniwersytet Harvarda
projects.mcah.columbia.edu=JAANUS
metmuseum.org=Metropolitan Museum of Art
japanese-wiki-corpus.github.io=Japanese Wiki Corpus
pmc.ncbi.nlm.nih.gov=PLOS ONE
visittromso.no=Visit Tromsø
nordnorge.com=Nordnorge
japan-guide.com=Japan Guide
japan.travel=Japan Travel
culture.pl=Culture.pl
dzieje.pl=Dzieje.pl
usgs.gov=USGS
collections.vam.ac.uk=Victoria and Albert Museum
vam.ac.uk=Victoria and Albert Museum
mathshistory.st-andrews.ac.uk=MacTutor
pwg.gsfc.nasa.gov=NASA
sciencefocus.com=BBC Science Focus
linnean.org=Linnean Society
uu.se=Uniwersytet w Uppsali
whipplemuseum.cam.ac.uk=Whipple Museum
publicdomainreview.org=Public Domain Review
cordis.europa.eu=CORDIS
homepage.uni-graz.at=Uniwersytet w Grazu
reuge.com=Reuge
hibberts.co.uk=Hibberts
merriam-webster.com=Merriam-Webster
wordhistories.net=Word Histories
smithsonianmag.com=Smithsonian Magazine
german-way.com=The German Way
national-geographic.pl=National Geographic Polska
whc.unesco.org=UNESCO
ich.unesco.org=UNESCO
iranicaonline.org=Encyclopaedia Iranica
smarthistory.org=Smarthistory
collections.lacma.org=LACMA
cris.tau.ac.il=Uniwersytet w Tel Awiwie
cooperhewitt.org=Cooper Hewitt
creativereview.co.uk=Creative Review
theoi.com=Theoi
vanderkrogt.net=Elementymology
futurity.org=Futurity
norse-mythology.org=Norse Mythology
mythopedia.com=Mythopedia
cameo.mfa.org=Museum of Fine Arts, Boston
lex.dk=Lex.dk
clevelandart.org=Cleveland Museum of Art
exhibits.tulane.edu=Tulane University
expo.mcmaster.ca=McMaster University
newworldencyclopedia.org=New World Encyclopedia
litcharts.com=LitCharts
eurekalert.org=EurekAlert
audubon.org=Audubon
blogs.uoregon.edu=University of Oregon
repository.uwtsd.ac.uk=University of Wales Trinity Saint David
cambridge.org=Cambridge University Press
viewingjapaneseprints.net=Viewing Japanese Prints
the-noh.com=the-Noh.com
aaeportal.com=A&amp;AePortal
blogs.loc.gov=Biblioteka Kongresu
multepal.spanitalport.virginia.edu=University of Virginia
explainthatstuff.com=Explain that Stuff
en.animalbook.jp=Animalbook
keio.ac.jp=Uniwersytet Keiō
royalsociety.org=Royal Society
blogs.egu.eu=European Geosciences Union
phys.org=Phys.org
przekroj.org=Przekrój
the-scientist.com=The Scientist
whipplelib.hps.cam.ac.uk=Whipple Library
annex.exploratorium.edu=Exploratorium
heritagedaily.com=HeritageDaily
archive.archaeology.org=Archaeology Magazine
collection.sciencemuseumgroup.org.uk=Science Museum
animations.physics.unsw.edu.au=UNSW Sydney
exhibits.lib.lehigh.edu=Lehigh University
artsandculture.google.com=British Museum
mymodernmet.com=My Modern Met
atlasobscura.com=Atlas Obscura
kcl.ac.uk=King’s College London
runkartan.se=Runkartan
ngv.vic.gov.au=National Gallery of Victoria
languagehat.com=Language Hat
sciencebuddies.org=Science Buddies
lesartsturcs.com=Les Arts Turcs
reed.edu=Reed College
famsi.org=FAMSI
plato.stanford.edu=Stanford Encyclopedia of Philosophy
acikders.ankara.edu.tr=Uniwersytet w Ankarze
muslimheritage.com=Muslim Heritage
daily.jstor.org=JSTOR Daily
spectrum.ieee.org=IEEE Spectrum`.split('\n').map(s=>s.split('=')));
const LNJ={'college.holycross.edu':'hiszp.','dzieje.pl':'','culture.pl':'','national-geographic.pl':'','cordis.europa.eu':'','lex.dk':'duń.','acikders.ankara.edu.tr':'tur.'};
const LNK=`pl:Świątynia_grecka|www.reed.edu/glam/studyguides/temples/intro-what.html|www.reed.edu/glam/studyguides/temples/parthenon-decoration.html^Rzeźby Partenonu
pl:Nić_Ariadny|pl:Labirynt|www.theoi.com/Georgikos/Ariadne.html^Theoi: Ariadna
pl:Minotaur_(mitologia)^Minotaur|pl:Dedal|www.theoi.com/Ther/Minotauros.html
pl:Helios_(mitologia)^Helios|www.theoi.com/Titan/HeliosTreasures.html|www.colorado.edu/classics/2018/06/14/black-figure-vase-painting|www.worldhistory.org/francois_vase/
pl:Faeton_(syn_Heliosa)^Faeton|www.theoi.com/Titan/Phaethon.html
pl:Prometeusz_(mitologia)^Prometeusz|www.theoi.com/Titan/TitanPrometheus.html|www.theoi.com/Text/AeschylusPrometheus.html^„Prometeusz skowany”
en:Runestone|pl:Skidblandir^Skidbladnir
pl:Mitologia_nordycka|en:Yggdrasil|www.voluspa.org/gylfaginning11-20.htm^„Gylfaginning”, rozdz. 11–20|www.worldhistory.org/article/1305/norse-cosmology/
pl:Mimir|en:Mímisbrunnr|www.voluspa.org/gylfaginning11-20.htm^„Gylfaginning”, rozdz. 11–20
en:Norns|www.voluspa.org/gylfaginning11-20.htm^„Gylfaginning”, rozdz. 11–20|www.worldhistory.org/article/1674/viking-prophecy-the-poem-voluspa-of-the-poetic-edd/
pl:Løding^Fenrir|en:Sól_(Germanic_mythology)^Sól|www.voluspa.org/gylfaginning11-20.htm^„Gylfaginning”, rozdz. 11–20
en:Sól_(Germanic_mythology)^Sól|pressbooks.ccconline.org/ppschum1015/?p=333^Snorri o Ragnaröku
pl:Ixbalanque_i_Hunahpu|pl:Ullamaliztli|mesoweb.com/features/twins/twins_text.html|www.metmuseum.org/essays/the-mesoamerican-ballgame
pl:Mitologia_majańska|cwi.pressbooks.pub/americanliterature/chapter/the-popul-vuh-2/^„Popol Vuh”, fragmenty
pl:Quetzalcoatl|pl:El_Castillo_(Chichén_Itzá)^Zamek w Chichén Itzá|www.ebsco.com/research-starters/religion-and-philosophy/aztec-creation-myth
en:Ixchel|en:Chac_Chel|samnoblemuseum.ou.edu/collections-and-research/ethnology/mayan-textiles/weaving-technology/backstrap-looms|www.famsf.org/stories/backstrap-loom-weaving
pl:Cyfry_Majów|mathshistory.st-andrews.ac.uk/HistTopics/Mayan_mathematics/
pl:Nanautzin|en:Five_Suns|college.holycross.edu/faculty/cstone/span312/El_nuevo_sol.pdf^Tekst mitu
pl:Shintō|d-museum.kokugakuin.ac.jp/eos/detail/?id=9635|www.mlit.go.jp/tagengo-db/en/R1-00518.html^Brama Itsukushimy|pl:Wielka_fala_w_Kanagawie
pl:Mitologia_japońska|gutenberg.org/files/46038/46038-h/46038-h.htm^W. G. Aston, „Shinto”
gutenberg.org/files/46038/46038-h/46038-h.htm^W. G. Aston, „Shinto”
tricycle.org/magazine/genjokoan/|www.lionsroar.com/the-genjo-koan/
pl:Ośmiogranne_zwierciadło|pl:Japońskie_regalia_cesarskie
en:Ame-no-Uzume|d-museum.kokugakuin.ac.jp/eos/detail/?id=9422
www.timeanddate.com/eclipse/solar-eclipse-myths.html|www.nationalgeographic.com/science/article/131101-solar-eclipse-myth-legend-space-science
pl:Meander_(ornament)^Meander|www.colorado.edu/classics/2018/06/14/geometric-period-pottery-and-its-decoration
pl:Wózek_z_Trundholm|en.natmus.dk/historical-knowledge/denmark/prehistoric-period-until-1050-ad/the-bronze-age/the-sun-chariot/|en:Urnes_Stave_Church
pl:Kamień_Słońca|pl:Kalendarz_aztecki|artsandculture.google.com/story/decoding-the-sun-stone/CwUBgE-UXSRhLw^Google Arts &amp; Culture
pl:Mandala_(symbol)^Mandala|plato.stanford.edu/entries/kukai/|projects.mcah.columbia.edu/jaanus/record/seigaiha
pl:Liczby_Fibonacciego^Ciąg Fibonacciego|en:Golden_angle|www.sciencenews.org/article/mathematical-lives-plants
en:Mandala_of_the_Two_Realms|www.buddhistdoor.net/?p=19236
pl:Gwiazda_Dawida|en:Hexagram|jewishvirtuallibrary.org/the-star-of-david
pl:Jantra_(religie_Wschodu)^Jantra|pl:Śri_jantra
en:Kolam|www.sahapedia.org/significance-of-kolam-tamil-culture|arxiv.org/pdf/2603.02343
pl:Rozeta_(architektura)^Rozeta|pl:Katedra_w_Chartres|friendsofnotredamedeparis.org/cathedral/artifacts/rose-windows
pl:Kalejdoskop|physicsworld.com/a/meet-the-kaleidoholics/
pl:Mechanizm_z_Antykithiry|www.scientificamerican.com/article/decoding-an-ancient-computer/|dlib.nyu.edu/awdl/isaw/isaw-papers/4/^Freeth i Jones, ISAW Papers
earthsky.org/astronomy-essentials/five-petals-of-venus/|www.nationalgeographic.com/history/article/maya-calendar-dresden-codex-venus-tables-archaeology-science
en:Indra's_net|tricycle.org/?p=4745|en:Droste_effect
salisbury.edu/academic-offices/liberal-arts/cultural-affairs/monks-residency/creation-mandala.aspx|asia-archive.si.edu/exhibition/mandala-image-gallery|en:Sand_mandala
pl:Níðhöggr|en:Ratatoskr
pl:Løding^Fenrir|en:Gleipnir|www.voluspa.org/gylfaginning31-40.htm^„Gylfaginning”, rozdz. 31–40
en:Mead_of_poetry|pantheon.org/articles/m/mead_of_poetry.html
en:Five_Suns|www.ebsco.com/research-starters/social-sciences-and-humanities/tezcatlipoca-deity|library.cfa.harvard.edu/mexica-asterisms|www.famsi.org/research/christensen/pinturas/section05.htm
projects.mcah.columbia.edu/jaanus/record/seigaiha
www.metmuseum.org/art/collection/search/835821|japanese-wiki-corpus.github.io/culture/Somato%20(a%20kind%20of%20a%20garden%20lantern).html|en:Kagura
pmc.ncbi.nlm.nih.gov/articles/PMC2775669|arxiv.org/pdf/1511.02497
www.visittromso.no/inspiration/month-to-month-in-tromso|nordnorge.com/en/artikkel/the-sun-returns-to-northern-norway-in-january/
en:Dzibilchaltun
japan-guide.com/e/e4303.html|www.japan.travel/en/spot/2249/|en:Meoto_Iwa
culture.pl/pl/artykul/kurpiowskie-lowickie-kaszubskie-i-architektoniczne-krotki-przewodnik-po-wycinankach
dzieje.pl/kultura-i-sztuka/najstarsze-polskie-pisanki-znaleziono-na-opolskim-ostrowku
pl:Tęcza|www.usgs.gov/media/images/if-there-no-landscape-interfere-rainbows-are-actually-circular
en:Spirograph|collections.vam.ac.uk/item/O1243825/spirograph-spirograph-denys-fisher|mathshistory.st-andrews.ac.uk/Curves/Epitrochoid
pwg.gsfc.nasa.gov/stargaze/Sundial.htm|www.sciencefocus.com/science/why-do-clocks-go-clockwise
www.linnean.org/news/2013/03/04/march-2013-linnaeus-floral-clock|uu.se/en/linnaeus-garden/our-plants-and-attractions/our-plants/linnaeuss-floral-clock
rpo.library.utoronto.ca/poems/garden^Marvell, „The Garden”|en:The_Garden_(poem)
pl:Figury_Chladniego|www.whipplemuseum.cam.ac.uk/explore-whipple-collections/acoustics/ernst-chladni-physicist-musician-and-musical-instrument-maker|publicdomainreview.org/collections/chladni-figures-1787/
cordis.europa.eu/article/id/34808-crickets-sing-their-virtue/pl|homepage.uni-graz.at/en/thorin.jonsson/cricket-sound-production/
en:Singing_bird_box|www.reuge.com/en/factory/nos-savoirs-faire/mouvements-a-oiseaux-chanteurs
www.hibberts.co.uk/weights-sizes-and-frequencies/
pl:Nić_Ariadny|www.merriam-webster.com/word-of-the-day/clew-2017-11-02|wordhistories.net/2017/05/15/clue/
en:Yggdrasil|en:Hvergelmir|en:Urðarbrunnr
pl:Święta_cenote|www.metmuseum.org/en/perspectives/golden-kingdoms-sacred-cenote-chichen-itza|www.smithsonianmag.com/smart-news/largest-underwater-cave-system-discovered-mexico-180967880/
en:Tide_jewels|www.worldhistory.org/Ryujin
en:Red_thread_of_fate|en:Yue_Lao|en:Tsuru_no_Ongaeshi
fgh.perseids.org/read/greekLit/tlg0007/tlg001/perseus-eng3/21.1-21.2^Plutarch, „Tezeusz” 21|www.societies.ncl.ac.uk/pgfnewcastle/files/2021/09/Ben-Cassell.pdf^Ben Cassell, artykuł
en:Carousel|www.smithsonianmag.com/smart-news/dizzy-history-carousels-begins-knights-180964100/
en:Phenakistoscope|publicdomainreview.org/collections/phenakistoscopes-1833/
en:The_Horse_in_Motion|www.smithsonianmag.com/smithsonian-institution/how-19th-century-photographer-first-gif-galloping-horse-180970990/
en:Árvakr_and_Alsviðr|pantheon.org/articles/a/arvakr_and_alsvidr.html
en:Christmas_pyramid|german-way.com/history-and-culture/holidays-and-celebrations/christmas/german-christmas-pyramid-weihnachtspyramide
pl:Świat_(ozdoba)|dzieje.pl/node/27400|www.national-geographic.pl/nauka/potega-oplatka/
en:Non-reversing_mirror|patents.google.com/patent/US370623A/en^Patent Hookera
pl:Ogród_perski|whc.unesco.org/en/decisions/?id_decision=4297
dzieje.pl/node/76880|en:Paradise_garden
whc.unesco.org/en/list/1506
iranicaonline.org/articles/bolbol-nightingale|worldhistory.org/Persian_Rose-and-Nightingale_Paintings
pl:Kobierzec_ardabilski|www.vam.ac.uk/articles/the-ardabil-carpet|www.iranicaonline.org/articles/carpets-iv/
pl:Dywan_perski|www.metmuseum.org/en/perspectives/eternal-springtime-wagner-garden-carpet
pl:Dywan_Baharestan|www.iranicaonline.org/?p=6506
en:Magic_carpet|cris.tau.ac.il/en/publications/the-origin-of-the-flying-carpet-from-the-arabian-nights-and-the-e/
www.worldhistory.org/article/1811/persian-miniature-painting/|smarthistory.org/?p=16969
www.metmuseum.org/en/essays/takht-i-sulayman-and-tile-work-in-the-ilkhanid-period|collections.lacma.org/object/74364
pl:Witraż|www.vam.ac.uk/articles/stained-glass-an-introduction
www.cooperhewitt.org/2018/05/28/29795/|www.creativereview.co.uk/carnovskys-rgb-wallpaper-new-work/
pl:Argos_(syn_Agenora)^Argos|www.uvm.edu/~hag/ovid/garth/garthb1p13.html^Owidiusz, „Metamorfozy” I
pl:Iris_(córka_Taumasa)^Iris|www.worldhistory.org/Iris/
www.theoi.com/Khthonios/PotamosStyx.html
cts.perseids.org/read/greekLit/tlg0020/tlg001/perseus-eng2/770-805^Hezjod, „Teogonia”|www.colorado.edu/classics/2018/06/14/black-figure-technique^Styl czarnofigurowy
pl:Iris_(córka_Taumasa)^Iris|www.theoi.com/Pontios/Iris.html|www.vanderkrogt.net/elements/element.php?sym=Ir
pl:Synteza_addytywna|pl:Barwy_podstawowe
www.scientificamerican.com/article/fact-fiction-glass-liquid/|www.futurity.org/westminster-abbey-glass-1637732/
pl:Bifrost^Bifröst|norse-mythology.org/cosmology/bifrost/
en:Surtr|mythopedia.com/topics/muspelheim/
cameo.mfa.org/wiki/Flash_glass|agris.fao.org/search/en/providers/122535/records/65de59710f3e94b9e5ce05bb^Badanie czerwonych szyb
en:Gjallarhorn|lex.dk/horn_-_i_nordisk_mytologi
germanicmythology.com/PoeticEdda/Voluspa27.html^„Völuspá” 27, przekłady|en:Heimdall
pl:Hajmdal|www.worldhistory.org/Heimdall/
en:Rígsþula|sites.pitt.edu/%7Edash/rig.html^„Rígsþula”, tekst
en:Nine_Mothers_of_Heimdallr
open.maricopa.edu/worldmythologyvolume1godsandcreation/chapter/gylfaginning-the-fooling-of-gylfe-from-the-prose-edda-by-snorri-sturluson/^„Gylfaginning”, tekst|en:Urðarbrunnr
pressbooks.ccconline.org/ppschum1015/?p=333^Snorri o Ragnaröku|pl:Bifrost^Bifröst
www.metmuseum.org/art/collection/search/478999|www.clevelandart.org/print/art/1977.89
exhibits.tulane.edu/?p=3786|expo.mcmaster.ca/s/3el3-013/item/883
pl:Kwezal_herbowy|www.nationalgeographic.com/animals/birds/facts/resplendent-quetzal
en:Tecun_Uman|newworldencyclopedia.org/entry/Tecún_Umán
en:Vucub_Caquix|www.litcharts.com/lit/popol-vuh/part-two
pmc.ncbi.nlm.nih.gov/articles/PMC6104955|www.eurekalert.org/news-releases/655218
audubon.org/field-guide/bird/jabiru|en:Jabiru
blogs.uoregon.edu/mesoinstitute/about/curriculum-unit-development/stem/ethnobotany/maizecorn
pl:Camalotz|en:Camazotz
en:Chac_Chel|aaeportal.com/images/30907/dresden-codex-p-74
blogs.loc.gov/kluge/2019/01/the-oldest-idea-in-the-world/|multepal.spanitalport.virginia.edu/node/747
en:Mesoamerican_world_tree
en:Ame-no-ukihashi|gutenberg.org/files/46038/46038-h/46038-h.htm^W. G. Aston, „Shinto”
pl:Onogoro-jima|en:Ame-no-Nuboko
kojiki.kokugakuin.ac.jp/wp-content/uploads/2025/03/01-Studies-on-the-Kojiki-Chapter-1-Heaven-and-Earth-First-Become-Active.pdf
pl:Onogoro-jima|kojiki.kokugakuin.ac.jp/wp-content/uploads/2025/03/03-Studies-on-the-Kojiki-Chapter-3-Consolidation-of-the-Land.pdf
en:Barrier-grid_animation_and_stereography|www.explainthatstuff.com/lenticularprinting.html
pl:Izanami_i_Izanagi|kojiki.kokugakuin.ac.jp/wp-content/uploads/2025/03/04-Studies-on-the-Kojiki-Chapter-4-The-Union-of-the-Two-Deities.pdf
pl:Izanami_i_Izanagi|www.worldhistory.org/Izanami_and_Izanagi
pl:Izanami_i_Izanagi|d-museum.kokugakuin.ac.jp/eos/detail/?id=9405
en:Ashihara_no_Nakatsukuni|d-museum.kokugakuin.ac.jp/eos/detail/?id=8738
pl:Shichi-fukujin|en:Ebisu_(mythology)^Ebisu
en.animalbook.jp/animalia/wagtail/|en.wikisource.org/wiki/Nihongi/Book_I^„Nihongi”, księga I
en:Kuniumi|kojiki.kokugakuin.ac.jp/wp-content/uploads/2025/03/05-Studies-on-the-Kojiki-Chapter-5-Giving-Birth-to-the-Land.pdf
www.keio.ac.jp/en/about/public-relations/stainedglass-1995-2010/261/
en:Sunstone_(medieval)^Sunstone|royalsociety.org/news/2011/mysteries-of-the-viking-sunstone/
blogs.egu.eu/geolog/2011/11/02/iceland-spar-or-how-vikings-used-sunstones-to-navigate/|phys.org/news/2011-11-viking-sunstone-myth.html
pl:Perseusz_(syn_Zeusa)^Perseusz|public.archive.wsu.edu/hughesc/public_html/apollodorus_perseus.html^Apollodoros o Perseuszu
www.iranicaonline.org/articles/crystal-rock-bolur-bolur-e-kuhi/|przekroj.org/en/world-people/splendor-and-magic
pl:Meduza_(gorgona)^Meduza|fgh.perseids.org/read/latinLit/phi0959/phi006/perseus-eng3/4.706^Owidiusz, „Metamorfozy” IV
pl:Rozszczepienie_światła|www.the-scientist.com/newtons-color-theory-ca-1665-31931|www.whipplelib.hps.cam.ac.uk/node/216
pl:Quetzalcoatl|annex.exploratorium.edu/ancientobs/chichen/HTML/castillo.html
www.heritagedaily.com/2026/04/temporal-patterns-in-light-and-shadow-at-el-castillo-implications-for-maya-archaeoastronomy/157941|archive.archaeology.org/9607/abstracts/chichen.html
mythopedia.com/topics/tezcatlipoca/|worldhistory.org/Tezcatlipoca
pl:Egida|en:Gorgons|www.metmuseum.org/essays/medusa-in-ancient-greek-art
www.smithsonianmag.com/smart-news/magic-mirror-used-by-queen-elizabeth-is-court-astrologer-has-aztec-origins-180978830/|cambridge.org/core/services/aop-cambridge-core/content/view/S0003598X21001320^Badanie lustra, „Antiquity”
www.scientificamerican.com/article/the-japanese-magic-mirror/|collection.sciencemuseumgroup.org.uk/objects/co4307/japanese-magic-mirror
animations.physics.unsw.edu.au/jw/light/Newtons-prisms.htm|exhibits.lib.lehigh.edu/exhibits/show/royalsociety/rd/newton
en:Lycurgus_Cup|artsandculture.google.com/story/mwWBqnUNwgBpLQ
mymodernmet.com/nasir-al-mulk-mosque/|atlasobscura.com/places/nasir-al-mulk-mosque
www.kcl.ac.uk/news/scientific-analysis-reveals-the-true-colours-of-the-parthenon-sculptures|www.smithsonianmag.com/smart-news/new-research-reveals-the-vibrant-paint-that-once-decorated-the-parthenon-marbles-180983058/
runkartan.se/english/rune-stone-so206-l1983-8466-overselo-148-2-in-strangnas-sodermanland.html|en:Runestone
archive.archaeology.org/0909/maya_copan/|phys.org/news120313101.html
pl:Parawan_japoński|www.ngv.vic.gov.au/essay/unfolding-japanese-screens/|www.metmuseum.org/en/essays/interiors-imagined-folding-screens-garments-and-clothing-stands
pl:Ebru|ich.unesco.org/en/RL/ebru-turkish-art-of-marbling-00644
pl:Ebru|languagehat.com/cloud-and-wind/
www.sciencebuddies.org/stem-activities/paper-marbling|www.scientificamerican.com/article/make-marbled-cards-using-science/
www.lesartsturcs.com/?p=73|acikders.ankara.edu.tr/mod/resource/view.php?id=128489
www.lesartsturcs.com/?p=73|en:Bülbül_yuvası
en:Hatip_Mehmed_Efendi|muslimheritage.com/ebru-the-art-of-paper-marbling/
en:Paper_marbling|www.metmuseum.org/perspectives/playing-with-paper
daily.jstor.org/marbled-money/|spectrum.ieee.org/ben-franklin-colonial-currency
people.csail.mit.edu/jaffer/Marbling/Dropping-Paint^Aubrey Jaffer|arxiv.org/pdf/1702.02106^Aubrey Jaffer, arXiv
pl:Kościół_klepkowy|en:Urnes_Stave_Church|en:Borgund_Stave_Church
pl:Fuþark_młodszy|mimisbrunnr.info/cv-st-46-48^„Völuspá” 46, przekłady
repository.uwtsd.ac.uk/id/eprint/1693/|en:Maya_astronomy
www.cambridge.org/core/journals/latin-american-antiquity/article/abs/bats-and-the-camazotz-correcting-a-century-of-mistaken-identity/A7EA76CA036831A04D75B2318F2B9BC6
viewingjapaneseprints.net/texts/topics_faq/faq_inscript_seals.html|d-museum.kokugakuin.ac.jp/eos/detail/?id=9405
www.the-noh.com/en/world/mask.html|www.metmuseum.org/art/collection/search/45501|pmc.ncbi.nlm.nih.gov/articles/PMC3503996
pl:Obsydian|www.worldhistory.org/article/2060/obsidian-in-mesoamerica/
germanicmythology.com/FORNALDARSAGAS/NornaGestrSagaKershaw.html^„Norna-Gests þáttr”, przekład z 1921 roku|pl:Meleager
www.mesoweb.com/publications/Christenson/PopolVuh.pdf^„Popol Vuh”, przekład Allena Christensona|pl:Popol_Vuh
www.runforum.nordiska.uu.se/blog/bite-me-runestones^Uniwersytet w Uppsali, blog o runach|pl:Kamienie_runiczne
mayadecipherment.com/2016/07/28/more-on-the-paddler-gods/^David Stuart o bogach wioślarzach|www.penn.museum/sites/expedition/the-splendid-tomb-of-temple-i-at-tikal-guatemala/^Penn Museum, artykuł z 1963 roku|en:Tikal_Temple_I`.split('\n');
/* w wersji angielskiej hasła z polskiej Wikipedii zamieniają się w angielskie (PLEN w en.js), a dopisek o języku mają strony, które nie są po angielsku */
const lnkF=k=>(LNK[k]||'').split('|').filter(Boolean).map(s=>{let[a,p]=s.split('^'),w=/^(pl|en):(.*)/.exec(a);const E=LG!=='pl',h=a.split('/')[0].replace(/^www\./,'');if(E&&w&&w[1]==='pl'&&PLEN[w[2]]){w=[0,'en',PLEN[w[2]]];p=null}if(E)a=a.replace(/^(cordis\..*)\/pl$/,'$1');
 const J=w?w[1]==='en'?'ang.':'':LNJ[h]??'ang.',j=!E?J:J==='ang.'||h.startsWith('cordis')?'':tr(J||'pol.');
 return `<a href="https://${(w?w[1]+'.wikipedia.org/wiki/'+w[2]:a).replace(/[^\x00-\x7f]/g,encodeURIComponent)}" target="_blank" rel="noopener noreferrer">${(E?p&&(EN[p]??p):p)||(w?w[2].replace(/_/g,' ').replace(E?/ \((?!poem).*\)$/:/$^/,''):E?EN[LNH[h]]??LNH[h]:LNH[h])}${w||j?` <i>${[w&&'Wikipedia',j].filter(Boolean).join(', ')}</i>`:''}</a>`}).filter((x,i,t)=>t.indexOf(x)===i).join('');
