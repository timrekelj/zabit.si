# Lokalne volitve 2026: preverjena dejstva (stanje 4. 12. 2026)

Viri, na katere se sklicujem s kraticami:

- **DVK-2** = `https://volitve.dvk-rs.si/lv2026/data/data.json` (podatkovna datoteka uradne aplikacije DVK, 2. krog; časovni žig 1. 12. 2026 14:00 UTC, `is_final: false`)
- **DVK-1** = `https://volitve.dvk-rs.si/lv2026/data/prvikrog/data.json` (1. krog; časovni žig 30. 11. 2026, `is_final: true`)
- **DVK-stat** = `https://volitve.dvk-rs.si/lv2026/data/kand_stat.json`
- **DVK-zgod** = `https://volitve.dvk-rs.si/lv2026/data/zgod_udel.json`
- Človeku berljiva stran za vse štiri: `https://volitve.dvk-rs.si/lv2026` (aplikacija v brskalniku; podatke sem bral neposredno iz zgornjih datotek)

Odstotki iz DVK so v datotekah zapisani na štiri decimalke (npr. 0,5146), zato so tukaj na dve decimalki.

## 1. Udeležba in status izidov

| Dejstvo (SL) | Vir | Zanesljivost |
|---|---|---|
| V prvem krogu 15. novembra 2026 je glasovalo 865.884 od 1.603.196 volilnih upravičencev, udeležba je bila 54,01-odstotna. | DVK-1 | visoka |
| V mestnih občinah je bila udeležba v prvem krogu 52,44-odstotna, v ostalih občinah 54,81-odstotna. | DVK-1 | visoka |
| Na lokalnih volitvah 2022 je bila udeležba v prvem krogu 47,64-odstotna (802.050 od 1.683.662), leta 2018 pa 51,18-odstotna. | DVK-zgod | visoka |
| V drugem krogu 29. novembra 2026 je v 45 občinah glasovalo 300.557 od 635.433 volilnih upravičencev, udeležba je bila 47,30-odstotna (mestne občine 44,10 %, ostale 53,06 %). | DVK-2 | visoka, izid še ni označen kot končen |
| V prvem krogu je bilo oddanih 865.610 glasovnic, od tega 849.110 veljavnih in 16.500 neveljavnih; v drugem krogu 300.516, od tega 297.751 veljavnih in 2.765 neveljavnih. | DVK-1, DVK-2 | visoka |
| Najvišja udeležba v prvem krogu je bila v Solčavi (82,67 %), najnižja v Cankovi (36,36 %). | DVK-1 | visoka |
| Najvišja udeležba v drugem krogu je bila v občini Grad (73,73 %), najnižja v Mariboru (38,12 %). | DVK-2 | visoka |
| V Ljubljani je bila udeležba v prvem krogu 55,13-odstotna, leta 2022 pa 39,98-odstotna. | DVK-1, DVK-zgod | visoka |
| Izidi prvega kroga so v aplikaciji DVK označeni kot končni z obvestilom: »Podatki so končni. Za točnost odgovarjajo občinske volilne komisije.« | DVK-1 (polje `obvestila`, velja od 26. 11. 2026) | visoka |
| Izidi drugega kroga v aplikaciji DVK 1. decembra 2026 še niso bili označeni kot končni (prešteto 99,99 % glasov); občinske volilne komisije morajo akt o izidu sprejeti najpozneje 9. decembra 2026. | DVK-2; `https://www.dvk-rs.si/fileadmin/user_upload/Rokovnik_volilnih_opravil_LV_2026_2._krog.pdf` | visoka |

Neskladje: Wikipedija navaja za prvi krog 1.605.948 upravičencev, DVK 1.603.196. RTV je na volilni večer drugega kroga navedel 47,17 % udeležbe, DVK 1. decembra 47,30 %.

## 2. Število občin, izvoljeni v prvem krogu, drugi krog

| Dejstvo (SL) | Vir | Zanesljivost |
|---|---|---|
| Volitve so potekale v 212 občinah, od tega 12 mestnih. | DVK-1; `https://www.rtvslo.si/slovenija/lokalne-volitve-2026/v-45-obcinah-se-bodo-na-volisca-odpravili-se-enkrat-v-ljubljani-po-20-letih-drugi-krog/800084` | visoka |
| V prvem krogu je bilo izvoljenih 167 županov in županj (6 v mestnih in 161 v ostalih občinah). | DVK-1 (`stat_zup`) | visoka |
| Drugi krog je bil potreben v 45 občinah (6 mestnih in 39 ostalih); DVK ga je razpisala 19. novembra 2026. | `https://www.dvk-rs.si/novica/dvk-razpisala-drugi-krog-rednih-volitev-zupanj-in-zupanov/` | visoka |
| Občine z drugim krogom: Bohinj, Bovec, Cerknica, Cerkno, Črenšovci, Divača, Dolenjske Toplice, Gorišnica, Grad, Horjul, Hrastnik, Idrija, Izola, Kamnik, Kidričevo, Kobarid, Komen, Koper, Kostanjevica na Krki, Kranj, Lendava, Litija, Ljubljana, Ljubno, Makole, Maribor, Moravče, Moravske Toplice, Nova Gorica, Postojna, Ptuj, Radovljica, Renče-Vogrsko, Rogatec, Ruše, Selnica ob Dravi, Sevnica, Slovenske Konjice, Sveti Jurij v Slovenskih goricah, Šempeter-Vrtojba, Šentilj, Šmartno ob Paki, Tišina, Zavrč in Žužemberk. | isti vir DVK | visoka |
| V 45 občinah je bil na glasovnici samo en županski kandidat. | RTV (zgornja povezava 800084); ujema se z DVK-1 | visoka |
| Leta 2022 je bil drugi krog potreben v 47 občinah. | STA prek `https://www.tax-fin-lex.si/home/novica/37920` | srednja (en vir) |
| Za župana je kandidiralo 614 ljudi (77 v mestnih občinah), od tega 123 žensk in 491 moških. | DVK-stat | visoka |

## 3. Zmagovalci v 12 mestnih občinah

Predlagatelj je naveden tako, kot ga zapiše DVK. Izidi drugega kroga so neuradni.

| Občina | Izvoljen/a | Predlagatelj (DVK) | Krog | Delež, glasovi | Drugouvrščeni |
|---|---|---|---|---|---|
| Ljubljana | Luka Mesec | Levica | 2. | 51,46 %, 46.995 | Zoran Janković (Vasja Butina s skupino volivcev) 48,54 %, 44.333 |
| Maribor | Matevž Frangež | Levica, Lista kolesarjev in pešcev, Socialni demokrati | 2. | 52,08 %, 15.637 | Bor Greiner (skupina volivcev) 47,92 %, 14.390 |
| Kranj | Irena Dolenc | Nova Slovenija – krščanski demokrati | 2. | 59,29 %, 11.394 | Janez Černe (skupina volivcev) 40,71 %, 7.822 |
| Koper | Aleš Bržan | Lista Aleša Bržana | 2. | 65,11 %, 13.372 | Nik Popovič (Koper je naš) 34,89 %, 7.166 |
| Celje | Matija Kovač | Celjska neodvisna lista, Gibanje Svoboda, Levica, Lista Matije Kovača, Socialni demokrati | 1. | 64,77 %, 12.178 | Bojan Šrot (Celjska županova lista Bojana Šrota) 29,15 % |
| Novo mesto | Gregor Macedoni | Boštjan Grobler in skupina volivcev | 1. | 72,23 %, 9.972 | Srečko Vovko (SD in Prerod) 14,27 % |
| Velenje | Peter Dermol | Socialni demokrati in skupina volivcev | 1. | 62,79 %, 8.232 | Asmir Bećarević (skupina volivcev) 13,30 % |
| Nova Gorica | Bogdan Česnik | David Kožuh in skupina volivcev | 2. | 51,92 %, 4.817 | Samo Turel (Gibanje Svoboda) 48,08 %, 4.461 |
| Krško | Janez Kerin | Rok Bizjak in skupina volivcev | 1. | 56,14 %, 5.508 | glej neskladje spodaj |
| Ptuj | Nuška Gajšek | Socialni demokrati | 2. | 60,37 %, 4.687 | Janko Širec (skupina volivcev) 39,63 %, 3.077 |
| Murska Sobota | Damjan Anželj | Socialni demokrati | 1. | 65,22 %, 5.297 | Andrej Mešič (SDS) 16,72 % |
| Slovenj Gradec | Tilen Klugler | Metka Černjak Golež in skupina volivcev | 1. | edini kandidat, 5.577 veljavnih glasov (879 neveljavnih) | brez protikandidata |

Viri: DVK-1 in DVK-2 (zanesljivost visoka). Potrditev imen zmagovalcev: `https://www.rtvslo.si/slovenija/lokalne-volitve-2026/prihajajo-prvi-izidi-v-nekaterih-obcinah-so-ze-presteli-skoraj-vse-glasovnice/801622`.

Izidi prvega kroga v občinah z drugim krogom (DVK-1): Ljubljana Janković 34,94 %, Mesec 26,14 %; Maribor Frangež 28,18 %, Greiner 22,85 %; Kranj Černe 28,18 %, Dolenc 25,27 %; Koper Bržan 47,27 %, Popovič 31,66 %; Nova Gorica Turel 33,47 %, Česnik 23,71 %; Ptuj Gajšek 44,93 %, Širec 24,50 %.

Neskladja:
- Ljubljana: spletna stran MOL navaja 51,45 % in 48,55 % (`https://www.ljubljana.si/sl/mestna-obcina/upravljanje/lokalne-volitve/drugi-krog-rednih-volitev-zupana-2026`), DVK in RTV 51,46 % in 48,54 %.
- Krško, drugo mesto: DVK-1 navaja Dušana Šiška s 17,20 %, RTV je na volilni večer navedel Tajano Dvoršek s 17,22 %. Zmagovalec ni sporen.
- RTV v enem članku zapiše »Aleš Brežan« in »Tilen Kugler«; DVK ima Bržan in Klugler.

## 4. Državni povzetek

**Župani po predlagatelju, oba kroga skupaj (DVK-2, polji `man` + `man2`; seštevek 212; drugi krog neuraden):**

| Predlagatelj | 1. krog | 2. krog | Skupaj |
|---|---|---|---|
| skupine volivcev in samostojni kandidati | 120 | 24 | 144 |
| SDS | 10 | 5 | 15 |
| SD | 8 | 3 | 11 |
| koalicije strank | 8 | 3 | 11 |
| NSi | 5 | 4 | 9 |
| SLS | 6 | 0 | 6 |
| Gibanje Svoboda | 1 | 1 | 2 |
| Demokrati. Anžeta Logarja | 1 | 1 | 2 |
| Levica | 0 | 1 | 1 |
| Naša Notranjska | 1 | 0 | 1 |
| lokalne liste (Lista Renate Kosec, Lista za Miklavž, Lista Matije Kovača, Zagorje gre naprej, DROT, Mlada moč občine Laško, Lista Andreja Korenike, Zagon Idrija, Lista Mateja Slaparja, Lista Aleša Bržana) | 7 | 3 | 10 |

Zanesljivost visoka za številke DVK. Opozorilo: mediji štejejo drugače (npr. skupne kandidature pripišejo vsaki stranki), zato se številke po strankah med viri razlikujejo. RTV 1. 12. 2026 navaja, da je SDS »glede na podatke DVK« osvojil 15 županskih mest in 666 svetniških mest (`https://www.rtvslo.si/slovenija/lokalne-volitve-2026/sds-zadovoljen-s-prvim-mestom-med-politicnimi-strankami-na-lokalnih-volitvah/801884`).

**Občinski sveti (DVK-1, končni podatki):**

| Lista | Glasovi (proporcionalni sistem) | Delež | Mandati proporcionalno | Mandati večinsko | Skupaj |
|---|---|---|---|---|---|
| skupine volivcev in samostojni kandidati | 257.007 | 32,90 % | 1.078 | 254 | 1.332 |
| SDS | 138.036 | 17,67 % | 570 | 96 | 666 |
| Gibanje Svoboda | 77.976 | 9,98 % | 261 | 5 | 266 |
| SD | 67.477 | 8,64 % | 251 | 18 | 269 |
| NSi | 41.197 | 5,27 % | 173 | 106 | 279 |
| Levica | 36.046 | 4,61 % | 38 | 1 | 39 |
| SLS | 26.131 | 3,35 % | 110 | 55 | 165 |
| Demokrati. Anžeta Logarja | 14.208 | 1,82 % | 31 | 9 | 40 |
| Piratska stranka | 9.565 | 1,22 % | 6 | 1 | 7 |
| Resni.ca | 4.262 | 0,55 % | 1 | 0 | 1 |

Zanesljivost: številke visoka; moja razlaga, da je `rez_os` proporcionalni in `rez_os_vec` večinski sistem, srednja (stolpec »Skupaj« je moj seštevek). Vsota mandatov v obeh poljih je 2.716 + 560 = 3.276, DVK-stat pa navaja 3.327 izvoljenih članov svetov; razlike nisem pojasnil.

**Drugi poudarki:**

| Dejstvo (SL) | Vir | Zanesljivost |
|---|---|---|
| Izvoljenih je bilo 36 županj in 176 županov. | DVK-stat | visoka (vključuje neuradni 2. krog) |
| V prvem krogu je bilo izvoljenih 24 županj, nobena v mestni občini; leta 2022 je bilo izvoljenih 29 županj. | `https://www.rtvslo.si/slovenija/lokalne-volitve-2026/v-nedeljo-izvoljenih-24-zupanj-nobena-v-mestnih-obcinah/800247` | visoka |
| V občinske in mestne svete je bilo izvoljenih 1.196 žensk in 2.131 moških; kandidiralo je 18.016 ljudi (8.190 žensk, 9.826 moških). | DVK-stat | visoka |
| V svete četrtnih, krajevnih in vaških skupnosti je bilo izvoljenih 2.809 žensk in 4.738 moških. | DVK-stat | visoka |
| Najstarejši županski kandidat je imel 81 let, najmlajši 20. | DVK-stat | visoka |

## 5. Posebnosti in dogodki

| Dejstvo (SL) | Vir | Zanesljivost |
|---|---|---|
| V Ljubljani je Zoran Janković, župan od leta 2006, v drugem krogu izgubil proti Luki Mescu; v Ljubljani je bil drugi krog prvič po 20 letih. | RTV 801622 in 800084 (zgoraj) | visoka |
| V devetih občinah je v drugem krogu zmagal kandidat, ki je bil v prvem krogu drugi: Ljubljana, Kranj, Nova Gorica, Izola, Litija, Grad, Šempeter-Vrtojba, Moravske Toplice in Radovljica. | izračun iz DVK-1 in DVK-2 | visoka (moj izračun) |
| Najtesnejši izidi drugega kroga po številu glasov: Grad 66 glasov razlike (Silvo Šarkanj 654, Mihaela Žökš 588), Bovec 84, Kobarid 89, Radovljica 89 (Uroš Mencinger 3.518, Ciril Globočnik 3.429), Črenšovci 91. | DVK-2 | visoka, neuradno |
| V Gorišnici je Borut Kolar v prvem krogu prejel 49,89 % (1.148 od 2.301 veljavnih glasov), v Kamniku Matej Slapar 49,55 %; oba sta zmagala v drugem krogu. | DVK-1, DVK-2 | visoka |
| Najtesnejša zmaga v prvem krogu: Polzela, Jože Kužnik s 50,25 % (1.696 od 3.375 veljavnih glasov). | DVK-1 | visoka |
| Najvišji delež med občinami z več kandidati: Braslovče, Tomaž Žohar z 91,34 %. | DVK-1 | visoka |
| Občinska volilna komisija Radenci je pred prvim krogom delno razveljavila predčasno glasovanje za občinski svet zaradi nepravilnosti pri razdeljevanju glasovnic; glasovanje za župana ni bilo razveljavljeno. | `https://n1info.si/novice/slovenija/slovenija-izbira-nove-zupane-lokalne-volitve-spremljamo-v-zivo` (povzetek iskalnika po STA) | srednja |
| V Radencih naj bi moralo ponovno glasovati 110 volivcev. | `https://radenci.emesto.si/v-radencih-razveljavili-predcasno-glasovanje-110-volivcev-bo-moralo-n194543` (povzema Svet24) | nizka do srednja (sekundarni vir) |
| V drugem krogu je bilo eno ljubljansko volišče (Linhartova cesta) zaradi izlitja vode zaprto med 16.25 in 17.20, glasovanje so podaljšali do 19.55, prvi izidi po državi so bili zato objavljeni pol ure pozneje. | RTV 801622 | visoka |
| Na prejšnjih lokalnih volitvah od leta 2002 so lahko glasovali tudi državljani tretjih držav s stalnim prebivališčem, tokrat ne. | RTV 801622 | visoka |

## 6. Ustavno sodišče in ZLV-M

| Dejstvo (SL) | Vir | Zanesljivost |
|---|---|---|
| Ustavno sodišče je 10. septembra 2026 s sklepom U-I-145/26 s šestimi glasovi proti dvema zavrnilo predlog skupine poslancev za začasno zadržanje 1. člena novele (Uradni list RS, št. 1389/26; sklep objavljen v Uradnem listu RS, št. 1419/2026). | `https://www.us-rs.si/sl/zadeve-in-odlocitve/odlocitve/u-i-14526` | visoka |
| Ustavno sodišče je 13. oktobra 2026 s petimi glasovi proti dvema zavrnilo še predlog za zadržanje iz pobude Christiana Moeja; o ustavnosti novele vsebinsko ni odločilo. | `https://www.domovina.je/ustavno-sodisce-se-drugic-zavrnilo-zadrzanje-sprememb-zakona-o-lokalnih-volitvah` | srednja do visoka (RTV in Dnevnik isto v povzetkih iskalnika) |
| Po 13. oktobru 2026 nisem našel nobene vsebinske odločitve ali nove novice o presoji ZLV-M. | iskanje po spletu in po seznamu odločitev na us-rs.si 4. 12. 2026 | odsotnost najdbe, ne dokaz |

## 7. Po volitvah

| Dejstvo (SL) | Vir | Zanesljivost |
|---|---|---|
| Po drugem krogu občinska volilna komisija 30. novembra po 12. uri ugotovi izid glasovanja po pošti, najpozneje 9. decembra 2026 pa sprejme akt o izidu volitev, ga objavi v uradnem glasilu občine in pošlje županu, DVK in predstavnikom kandidatur. | `https://www.dvk-rs.si/fileadmin/user_upload/Rokovnik_volilnih_opravil_LV_2026_2._krog.pdf` | visoka |
| Konstitutivna seja Mestnega sveta Mestne občine Ljubljana bo 21. decembra 2026; takrat bo Luka Mesec prevzel županske posle. | `https://www.rtvslo.si/slovenija/lokalne-volitve-2026/mestne-obcine/ljubljana/mesec-in-jankovic-bosta-do-primopredaje-delala-skupaj/802130` | visoka |

## Česa NISEM mogel preveriti

- Uradnih (potrjenih) izidov drugega kroga: akti o izidu so predvideni do 9. 12. 2026.
- Udeležbe v drugem krogu leta 2022 za primerjavo.
- Pritožb, ugovorov, ponovnih štetij ali razveljavitev po volitvah: iskanje ni dalo nobenega zadetka za 2026 (to ne pomeni, da jih ni).
- Skupnega števila prijav kršitev volilnega molka: naslovi objav na gov.si omenjajo 90 obvestil do 12. ure 15. 11., RTV pa »35 prijav« 29. 11., vendar teh strani nisem odprl.
- Zakonskega roka za konstitutivne seje občinskih svetov: videl sem le odlomke občinskih poslovnikov, ne zakona; ljubljanski datum 21. 12. kaže, da pravila ne gre povzemati brez vpogleda v Zakon o lokalni samoupravi.
- Roka 25. 11. 2026 za akt o izidu prvega kroga (le odlomek z divaca.si, strani nisem odprl).
- Števila volilnih upravičencev 1.605.948 z Wikipedije in tam navedenih 103.874 oseb, ki so izgubile volilno pravico.
- Pisave imena drugouvrščenega v Krškem (glej neskladje).
- STA neposredno (sta.si blokira dostop); navedbe STA so prek RTV, N1 in TFL.
- Pojasnila razlike med 3.276 mandati v razdelitvi po listah in 3.327 izvoljenimi člani svetov.
