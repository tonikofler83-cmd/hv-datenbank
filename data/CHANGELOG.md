# Änderungsprotokoll der HV-Datenbank

Neueste Einträge oben. Jeder Lauf der automatischen Aktualisierung ergänzt hier Datum, geprüfte Datei, Änderungen und Quellen.

## Prüf-Rotation

Pro Monatslauf werden die nächsten drei Dateien dieser Liste gegen Herstellerquellen und die Referenzdatenbanken (ev-database.org, vision-mobility.de, firstev.de) geprüft (danach wieder von vorn):

1. vw-konzern.js
2. bmw-group.js
3. mercedes.js
4. stellantis.js
5. renault-nissan-mitsubishi.js
6. hyundai-kia.js
7. toyota-lexus.js
8. geely-gruppe.js
9. tesla-ford-usa.js
10. japan-weitere.js
11. byd-saic.js
12. china-weitere.js
13. sonstige-exoten.js

Zuletzt geprüft: renault-nissan-mitsubishi.js, hyundai-kia.js und toyota-lexus.js am 10.10.2026 – jeweils nur teilweise (Stichproben der Neuheiten), Einzelheiten unter „Offene Punkte“ des Laufs. Davor: bmw-group.js, mercedes.js und stellantis.js am 02.10.2026 (Lauf 2) – jeweils nur teilweise. Davor: vw-konzern.js am 02.10.2026 – nur teilweise (Elektromodelle VW/Audi/Škoda/Cupra, Porsche Cayenne Electric); offen geblieben: Plug-in-Hybride, Porsche Taycan/Macan/Hybride, Bentley, Lamborghini, ID.7, ID. Buzz.

Zuletzt geprüft (26.10.2026): geely-gruppe.js, tesla-ford-usa.js, japan-weitere.js – nur oberflächlich, Wiederholung empfohlen.

Zuletzt geprüft (03.11.2026): byd-saic.js und china-weitere.js – nur Stichproben (BYD Atto 3/Atto 2 DM-i, Xpeng G6); sonstige-exoten.js nicht geprüft.

Zuletzt geprüft (12.11.2026): sonstige-exoten.js (nur Ferrari, VinFast-Stichprobe) und bmw-group.js (nur iX5) – nur oberflächlich; vw-konzern.js nur Stichprobe ID. Polo/ID. Cross (ohne Änderung).

Zuletzt geprüft (18.11.2026): mercedes.js (nur GLA, GLB, G 580), bmw-group.js (nur X5 50e) und vw-konzern.js (nur ID. Cross) – nur oberflächlich.

Zuletzt geprüft (23.11.2026): stellantis.js (nur Peugeot E-308, Citroën ë-C5 Aircross, Opel Astra, Leapmotor B03X) und renault-nissan-mitsubishi.js (nur Scenic, Dacia Spring, Nissan Pixo) – nur teilweise; hyundai-kia.js nicht geprüft.

Zuletzt geprüft (30.11.2026): hyundai-kia.js (nur Staria Elektro, Kia EV2, Niro EV) und geely-gruppe.js (nur Volvo EX40, Zeekr 7GT, Geely E2, smart #2) – nur teilweise; toyota-lexus.js nicht geprüft.

Nächste drei Dateien: toyota-lexus.js, tesla-ford-usa.js, sonstige-exoten.js (japan-weitere.js, geely-gruppe.js und china-weitere.js am 01.12.2026 nachgeholt, aber nur teilweise; hyundai-kia.js und geely-gruppe.js gründlich wiederholen, ebenso stellantis.js und renault-nissan-mitsubishi.js sowie vw-konzern.js, bmw-group.js, mercedes.js, sonstige-exoten.js, byd-saic.js und china-weitere.js bei Gelegenheit gründlicher wiederholen)

## 2026-12-05 – Nachtrag aus Cloud-Lauf Nachholung C (auf Zuruf)

- **Toyota Aygo X Hybrid**: Preis 21.990 € (regulär; Einführungspreis 19.990 € galt zum Start). Quellen: https://www.auto-motor-und-sport.de/neuheiten/toyota-aygo-x-facelift-kleinster-toyota-bekommt-hybrid-antrieb/ , https://de.motor1.com/reviews/781526/toyota-aygo-x-hybrid-test/
- **Toyota C-HR 1.8 Hybrid 140**: Preis 33.990 € (Active, ab 01/26). Quelle: https://www.adac.de/rund-ums-fahrzeug/autokatalog/marken-modelle/toyota/c-hr/x20/348304/
- Hinweis: Der Cloud-Lauf vom 03.12.2026 konnte nicht pushen; seine übrigen Protokollnotizen sind nicht übernommen. Seitenabrufe (WebFetch) sind in der Cloud-Umgebung gesperrt.

## 2026-12-02 – Cloud-Lauf Nachholung B

Geprüft: sonstige-exoten.js, vw-konzern.js, stellantis.js (Schwerpunkt Listenpreise). Nur 6 neue Preise belegbar (320 → 326). Einschränkung: WebFetch war gesperrt (autobild.de, ev-database.org nicht erreichbar), es standen nur Suchergebnis-Zusammenfassungen zur Verfügung; widersprüchliche oder unklare Werte wurden daher bewusst nicht eingetragen. Syntaxprüfung bestanden (71 Marken, 349 Modelle, 326 Preise, alle Varianten mit layout).
### vw-konzern.js
- Porsche Cayenne E-Hybrid 117.100 € (Konfigurator MY2027): https://configurator.porsche.com/de-DE/mode/model/9YAAV1/
- Porsche Panamera 4 E-Hybrid 132.800 €: https://www.porsche.com/germany/models/panamera/panamera-models/panamera-4-e-hybrid/
- Cupra Tavascan Endurance 53.340 €, VZ 57.910 € (laut deutscher Cupra-Website; Fachmedien nennen 54.400 / 58.950 €): https://www.cupraofficial.de/ , https://insideevs.de/news/722435/cupra-tavascan-zwei-versionen-konfigurierbar/
### stellantis.js
- Abarth 600e Turismo 41.990 € (nach Preissenkung): https://www.auto-motor-und-sport.de/elektroauto/abarth-600e-competizione-der-skorpion-sticht-noch-schaerfer/
### sonstige-exoten.js
- Togg T10X RWD Long Range 41.200 € (Deutschlandstart): https://de.motor1.com/news/774153/togg-t10x-t10f-deutschland-preise/ , https://insideevs.de/news/770433/togg-t10x-elektrosuv-t%C3%BCrkei-marktstart/
### Offen
- Abarth 600e: Scorpionissima durch Competizione (ab 45.990 €) ersetzt – Variante in der Datenbank ersetzen/prüfen.
- VW ID. Buzz (AutoBild-Stand 06/2026: Pro 79 kWh 61.077 €, GTX 79 kWh 68.223 €, GTX 86 kWh 70.049 €; Quellen widersprüchlich, Variantenzuordnung unklar); Tavascan 140-kW-Basis (ab 49.900 €) fehlt als Variante.
- Alfa Romeo Junior (Veloce 48.500 € nur Markteinführung 2024, Elettrica 39.500 € unsicher), Lancia Ypsilon HF (ca. 44.000 €, nur Schätzung), Togg T10X Standard Range/AWD und T10F (widersprüchlich), VinFast VF 6/8/9 (nur ältere Preise 2022/2024), Range Rover Sport PHEV (ADAC P550e Autobiography 145.500 €, Trim-Zuordnung unklar).
- VW/Audi/Škoda/Cupra-PHEV, Plug-in-Hybride Porsche (S/Turbo), Bentley, Lamborghini, Jaguar, KGM, McLaren, Aston Martin, Bugatti/Rimac, DS, Maserati, Berlingo/Combo/Rifter/Doblò: keine belastbare deutsche Preisquelle gefunden. Erneut versuchen, wenn Seitenabruf (autobild.de, adac.de, ev-database.org) erlaubt ist.

## 2026-12-01 – Cloud-Lauf Nachholung A

Geprüft: geely-gruppe.js, japan-weitere.js, china-weitere.js (Schwerpunkt Listenpreise, UVP Deutschland inkl. MwSt., Grundpreis). 27 neue Preise, 1 Variante ergänzt, 1 Modell entfernt. Syntaxprüfung bestanden (71 Marken, 349 Modelle, 320 Preise, alle Varianten mit layout).
### geely-gruppe.js
- Volvo EX60: P6 62.990 €, P10 AWD 65.990 €, P12 AWD 71.990 € (Plus-Ausstattung). Quellen: https://www.autobild.de/marken-modelle/volvo/ex60/ , https://www.carwow.de/volvo/ex60
- Polestar 3 Rear Motor 78.900 €. Quelle: https://www.polestar.com/de/configure/
- Polestar 4 Long Range Single Motor 61.900 € (Coupé). Quelle: https://www.polestar.com/de/offers/private/polestar-4-coupe/
### japan-weitere.js
- Mazda6e 68,8 kWh 44.900 € (https://ecomento.de/2025/03/19/mazda6e-ab-april-fuer-44900-euro-bestellbar/); Mazda CX-6e 49.990 € (https://ecomento.de/2026/09/04/mazda-cx-6e-startet-in-deutschland-ab-49990-euro/)
- Suzuki e Vitara: 49 kWh 29.990 €, 61 kWh 2WD 36.490 €, 61 kWh Allgrip-e 39.490 € (jeweils Basisausstattung). Quellen: https://www.electrive.net/2025/12/17/suzuki-e-vitara-startet-bei-29-990-euro/ , https://www.autohaus.de/nachrichten/autohandel/bestellstart-suzuki-e-vitara-drei-antriebe-drei-ausstattungen-fuenf-preise-3751098
- Subaru Uncharted FWD 43.490 €, AWD 47.990 € (https://www.autobild.de/marken-modelle/subaru/uncharted/); Solterra 45.990 € (https://www.mobiflip.de/?p=475926); E-Outback 51.990 € (https://www.auto-motor-und-sport.de/elektroauto/ , Grundausstattung Trend).
- **Honda e:Ny1 entfernt**: in Deutschland seit April 2026 nicht mehr konfigurierbar, nur Restbestände. Quellen: https://ecomento.de/2026/04/16/honda-eny1-in-deutschland-nicht-mehr-konfigurierbar/ , https://insideevs.de/news/793116/honda-e:ny1-elektrosuv-ausgelaufen/
### china-weitere.js
- Xpeng L03 (Mona): Antriebsart ergänzt (RWD, 180 kW); Variante „Base“ präzisiert als RWD Long Range (71,2 kWh, 520 km WLTP, 38.600 €); neue Variante RWD Standard Range (58,3 kWh, 445 km, 35.600 €). Quellen: https://ecomento.de/2026/07/16/xpeng-l03-ab-35600-euro-bestellbar/ , https://www.electrive.net/2026/07/16/weltpremiere-xpeng-l03-spitzen-ladeleistung-zum-schnaeppchen-preis/
- Xpeng P7+: 46.600 / 49.600 / 53.600 € (https://ecomento.de/2026/01/09/xpeng-stellt-elektroauto-limousine-p7-plus-fuer-europa-vor/ , https://www.autobild.de/marken-modelle/xpeng/p7plus/); G6 Long Range 47.600 € (https://www.xpeng.com/de/news/0197f5ede48c97e8d9368a02811e004b); G9L AWD Performance Ultra (6 Sitze) 79.600 € (https://ev-database.org/de/pkw/3840/XPENG-G9L-AWD-Performance , https://www.electrive.net/2026/10/13/xpeng-g9l-74600-euro/)
- Jaecoo 5 EV 32.400 € (https://insideevs.de/news/812847/jaecoo-5-ev-preise-daten/ , https://www.adac.de/rund-ums-fahrzeug/autokatalog/marken-modelle/jaecoo/jaecoo-5/)
- Deepal S07 44.990 €; S05 RWD 38.990 €, S05 AWD 44.990 € (https://www.auto-motor-und-sport.de/elektroauto/elektro-suv-changan-deepal-s05-guenstiger-gegner-fuer-den-vw-id-4/ , https://de.motor1.com/news/785672/changan-neuheiten-2026-ueberblick/)
### Offen
- Xpeng G6 Standard Range und AWD Performance, G9 (Preise widersprüchlich/ohne belastbare Quelle); P7+-Preise stammen aus Fachmedien, nicht aus Herstellerliste.
- Zeekr 7X: Facelift MY2027 bestellbar (54.990 / 59.990 / 66.990 €, Auslieferung Q1 2027), Zuordnung zu den Datenbankvarianten und neue Technikdaten ungeklärt; Zeekr X/001, 7GT Long Range ohne belastbaren Preis.
- smart #1/#3/#5 (Preise MY2027 widersprüchlich), Polestar 2 (57.690 € nur Konfigurator-Ab-Preis, Variante unklar), Lynk & Co 02, Lotus Eletre/Emeya, Omoda 5 EV (34.900 vs. 36.900 €), Hongqi, GAC Aion (Deutschlandstart unklar), Ora 03/07 (Status unklar).
- Geely EX5 heißt in Europa offenbar E5 (68 kWh, bis 475 km WLTP, 37.990–42.990 €); Daten der Datenbank (60,2 kWh, 430 km) müssen anhand der Herstellerdaten überarbeitet werden (https://insideevs.de/news/792086/geely-e5-elektrosuv-daten-preise/).
- Honda, Mazda-Hybride, Subaru, Suzuki-Hybride, Lexus-ähnliche HEV/PHEV-Preise nicht geprüft.

## 2026-12-01 – Sonderlauf Listenpreise und Datenprüfung (auf Zuruf, Testlauf bis 90 % des 5-Stunden-Limits)

Geprüft (je Datei teilweise, Schwerpunkt Listenpreise der Elektromodelle): vw-konzern.js, bmw-group.js, mercedes.js, stellantis.js, renault-nissan-mitsubishi.js, hyundai-kia.js, toyota-lexus.js, tesla-ford-usa.js, byd-saic.js. Nicht bearbeitet: geely-gruppe.js (Stand 30.11.), japan-weitere.js, china-weitere.js, sonstige-exoten.js. Preise: UVP Deutschland inkl. MwSt., Grundpreis der Variante. Hinweis: Ford-Ranger-PHEV-Preis und einige Genesis-/Kia-EV5-Preise sind aus Netto- bzw. Überführungsangaben umgerechnet (jeweils vermerkt).
### vw-konzern.js
- VW ID.3 Neo: 33.995 / 39.195 / 44.995 €. Quellen: https://www.electrive.net/2026/04/17/vw-id-3-neo-ab-33-995-euro-verfuegbar/ , https://ev-database.org/de/pkw/3522/Volkswagen-ID3-Neo-170-kW---79-kWh
- VW ID. Tiguan Pro 51.350 € (brutto 82 kWh, 545 Nm), Pro 4Motion 53.775 € (brutto 82 kWh). Quellen: https://ev-database.org/de/pkw/3831/Volkswagen-ID-Tiguan-Pro , https://ev-database.org/de/pkw/3832/Volkswagen-ID-Tiguan-Pro-4MOTION
- VW ID.7: Pro 54.505 €, Pro S 59.495 €, GTX 63.835 €. Quelle: https://www.adac.de/rund-ums-fahrzeug/autokatalog/marken-modelle/vw/id7/1generation/
- VW ID. Polo: 24.995 / 29.195 / 33.795 €, GTI 39.995 €. Quellen: https://www.adac.de/rund-ums-fahrzeug/autokatalog/marken-modelle/vw/id-polo/1generation/ , https://www.electrive.net/2026/10/07/vw-ruft-fuer-id-polo-gti-knapp-unter-40-000-euro-auf/
- VW ID. Cross: 27.995 / 31.925 / 36.525 €. Quelle: https://www.adac.de/rund-ums-fahrzeug/autokatalog/marken-modelle/vw/id-cross/1generation/
- Audi A2 e-tron: Topversion 240 kW laut Audi mit Heckantrieb (bisher als quattro/AWD eingetragen) – korrigiert, 545 Nm, 51.200 €, 29 min; 140 kW 41.900 €, WLTP 515 km, 26 min; 170 kW 48.900 €, 646 km, 350 Nm, 29 min. Quelle: https://www.audi.com/de/pressemitteilungen/audi-a2-e-tron-effizienz-neu-gedacht-18299
- Audi Q4 e-tron (Facelift): Basis 47.500 €, 440 km, 350 Nm; performance 53.500 €, DC 165 kW; quattro performance 541 km; neue Variante quattro 82 kWh (220 kW, 558 km). Quelle: https://www.electrive.net/2026/04/27/audi-ueberarbeitet-den-q4-e-tron/
- Audi Q6 e-tron 63.500 / 68.800 / 74.700 €, SQ6 93.800 €. Quelle: https://www.autobild.de/marken-modelle/audi/q6-e-tron/
- Audi A6 e-tron (Sportback) 62.800 / 75.600 / 79.800 €, S6 99.500 €. Quellen: https://www.audi.com/en/media-releases/audi-a6-e-tron-new-attractively-priced-entry-level-models-are-introduced-16315 , https://www.autobild.de/marken-modelle/audi/a6/c9/
- Audi RS e-tron GT 147.500 € (Portal-/Presseangaben).
- Škoda Elroq: 60 jetzt LFP (MJ 2027): netto 58 kWh, 453 km, 140 kW, DC 105 kW, 26 min, 37.890 €; 85 46.890 €, DC 165 kW, 29 min; neue Variante 85x (220 kW, AWD, 576 km, 49.190 €); RS 77/82 kWh, 554 km, DC 165 kW. **Elroq 50 entfernt** (nur 01/2025–01/2026 angeboten). Quellen: https://www.adac.de/rund-ums-fahrzeug/autokatalog/marken-modelle/skoda/elroq/1generation/ , https://insideevs.de/news/804489/skoda-elroq-2026-modell%C3%BCbersicht/
- Škoda Enyaq: 60 jetzt LFP (MJ 2027): 58/61 kWh, 455 km, 140 kW, DC 105 kW, 26 min, 42.990 €; 85 50.450 €, 581 km, DC 165 kW, 29 min; 85x 220 kW, DC 165 kW, 53.250 €; RS DC 165 kW, 29 min. Quellen: https://www.adac.de/rund-ums-fahrzeug/autokatalog/marken-modelle/skoda/enyaq/1generation-facelift/ , https://automobilsalon-bellemann.de/news/skoda-enyaq-60-2027-reichweite-ladezeit-akku/
- Škoda Epiq 35 25.900 €, 55 32.100 €. Quelle: https://www.adac.de/rund-ums-fahrzeug/autokatalog/marken-modelle/skoda/epiq/1generation/353559/
- Škoda Peaq 90 57.900 €, 90x 60.400 € (220 kW). Quelle: https://www.autoscout24.de/informieren/news/skoda-peaq-2026-preis-reichweite-daten-elektro-suv/
- Cupra Born (Facelift) 39.990 / 45.990 / 50.990 €. Quellen: https://www.autobild.de/marken-modelle/cupra/born/1/ , https://insideevs.de/news/789047/cupra-born-2026-facelift-daten/
- Cupra Raval 25.950 / 29.850 / 34.790 / 39.990 €. Quelle: https://www.adac.de/rund-ums-fahrzeug/autokatalog/marken-modelle/cupra/raval/1generation/
- Porsche Taycan 102.600 €, Turbo S 211.000 €, Turbo GT 241.100 €. Quelle: https://www.porsche.com/germany/models/taycan/taycan-models/
- Porsche Macan Electric 82.200 / 85.600 / 92.200 / 117.800 €; neue Variante Macan GTS (420 kW, 106.100 €). Quelle: https://www.porsche.com/germany/models/macan/macan-electric-models/
- Porsche Cayenne Electric 105.200 €. Quelle: https://configurator.porsche.com/de-DE/mode/model/X1AAA1/
- Offen: Antriebsart A2 e-tron 240 kW gegen frühere Meldung „Topmodell mit Allrad“ (heise) – nach Audi-Pressemitteilung RWD eingetragen, bitte gegenprüfen; ID. Buzz und Cupra Tavascan Preise widersprüchlich; nur eine Quelle: Q4 quattro / quattro performance, S/RS e-tron GT, Elroq RS, Epiq 40, Cayenne S/Turbo; Taycan 4S Variantenzuordnung; Q6-Basisleistung, Enyaq 85x WLTP, Enyaq RS Batterie; nicht geprüft: ID.4/ID.5, ID. Every1, alle Hybride, Bentley, Lamborghini.

### bmw-group.js
- BMW i4: eDrive35 58.200 € (WLTP 514 km, 32 min), eDrive40 61.300 € (613 km, 30 min), xDrive40 64.800 € (30 min), M60 xDrive 73.700 € (30 min). Quellen: https://ev-database.org/de/pkw/3204/BMW-i4-eDrive35 , https://ev-database.org/de/pkw/3205/BMW-i4-eDrive40 , https://ev-database.org/de/pkw/3206/BMW-i4-xDrive40 , https://ev-database.org/de/pkw/3207/BMW-i4-M60-xDrive
- BMW i5 (Limousine): 70.900 / 76.300 / 100.200 €. Quellen: https://ev-database.org/de/pkw/3112/BMW-i5-eDrive40-Limousine , https://ev-database.org/de/pkw/3113/BMW-i5-xDrive40-Limousine , https://ev-database.org/de/pkw/3114/BMW-i5-M60-xDrive-Limousine
- BMW i7: 121.400 / 140.100 / 182.400 €. Quellen: https://ecomento.de/2026/04/23/neuer-bmw-i7-startet-in-drei-versionen-ab-121-400-euro/ , https://insideevs.de/news/791027/bmw-i7-facelift2026-daten-preise/
- BMW iX: xDrive45 83.500 €, xDrive60 99.900 €, M70 126.500 €. Quellen: https://www.autobild.de/marken-modelle/bmw/ix/ , https://www.bimmertoday.de/2025/01/29/bmw-ix-xdrive45-in-dune-grey-facelift-preise-ab-83-500-euro
- BMW iX3 (Neue Klasse): 40 63.400 €, 50 xDrive 70.900 €, 40 xDrive 65.900 € (brutto 86,9 kWh, 520 Nm, DC 300 kW, 21 min). Quellen: https://www.electrive.net/2026/03/31/bmw-bringt-neue-ix3-version-mit-heckantrieb-ab-63-400-euro/ , https://ev-database.org/de/pkw/3823/BMW-iX3-40-xDrive
- BMW i3 (Neue Klasse): 40 xDrive 59.900 €, 50 xDrive 65.900 €. Quellen: https://www.autobild.de/marken-modelle/bmw/i3/ , https://www.mobiflip.de/bmw-i3-hat-einen-preis-das-kostet-der-elektrische-3er-in-deutschland/
- BMW Plug-in-Hybride: 330e 63.300 €, 530e 66.700 €, X3 30e xDrive 66.900 €, 750e xDrive 133.900 €, M760e xDrive 159.900 €. Quellen: https://www.autobild.de/marken-modelle/bmw/3er/g20/ , https://www.autobild.de/marken-modelle/bmw/5er/g60/ , https://www.autobild.de/marken-modelle/bmw/x3/g45/ , https://www.electrive.net/2026/04/22/bmw-bringt-neue-klasse-technologien-in-den-i7/
- MINI Countryman E / SE ALL4: brutto 66,5 kWh. Quelle: https://ev-database.org/de/pkw/3456/Mini-Countryman-E ; neue Variante John Cooper Works Aceman E (49,2/54,2 kWh, 355 km, 190 kW, 350 Nm, DC 95 kW, 31 min). Quelle: https://ev-database.org/de/pkw/3059/Mini-Aceman-JCW
- Rolls-Royce Spectre Series II (ab 11/2026): 442 kW / 1.015 Nm / 628 km, Black Badge 500 kW / 1.100 Nm / 629 km, 10–80 % 28 min. Quellen: https://www.adac.de/rund-ums-fahrzeug/autokatalog/marken-modelle/rolls-royce/spectre/series-ii-facelift/351357/ , https://www.auto-motor-und-sport.de/elektroauto/rolls-royce-legt-beim-spectre-nach-mehr-reichweite-mehr-druck/
- Offen: Preise iX1/iX2, 2er AT/X1 PHEV, 550e, X5 50e, M5, XM, MINI Cooper/Aceman (widersprüchlich), Spectre (405.000/395.060 €) und Spectre netto (102/112,5 kWh); i5-Reichweiten/Drehmoment Limousine vs. Touring; iX, iX5-Technik, iX4 nicht geprüft.

### mercedes.js
- CLA: Preise 49.421 (200) / 52.872 (250) / 55.728 (250+) / 60.285 € (350 4MATIC). Quelle: https://www.adac.de/rund-ums-fahrzeug/autokatalog/marken-modelle/mercedes-benz/cla/174-178/
- GLB: Preise 53.455 / 56.549 / 59.048 / 62.178 €; GLB 200 335 Nm, 20 min. Quelle: https://www.adac.de/rund-ums-fahrzeug/autokatalog/marken-modelle/mercedes-benz/glb/244-248/
- GLA: GLA 200 WLTP 445 km, 14,8 kWh/100 km, 335 Nm, 20 min; neue Variante GLA 250 (71 kWh, 554 km, 200 kW, DC 250 kW, 52.777 €); GLA 250+ 54.978 €; GLA 350 4MATIC 58.108 €, 641 km, 515 Nm. Quelle: https://www.adac.de/rund-ums-fahrzeug/autokatalog/marken-modelle/mercedes-benz/gla/244-248/
- C-Klasse mit EQ Technologie: C 400 4MATIC 67.711 €, 800 Nm, 22 min; neue Variante C 300 4MATIC (bestellbar seit 09/2026): 62.951 €, 85 kWh, 690 km, 310 kW, DC 320 kW. Quellen: https://www.electrive.net/2026/05/06/elektrische-mercedes-c-klasse-startet-bei-67-711-euro/ , https://www.electrive.net/2026/09/16/elektrische-mercedes-c-klasse-neue-allradversion-kostet-ab-63-000-euro/
- GLC mit EQ Technologie: GLC 250 64.736 € (647 km, 505 Nm), GLC 300 4MATIC 68.306 € (800 Nm), GLC 400 4MATIC 72.471 €. Quelle: https://www.adac.de/rund-ums-fahrzeug/autokatalog/marken-modelle/mercedes-benz/glc/540/
- EQS (Modellpflege 2026): Preise 94.402,70 / 108.635,10 / 123.284 / 134.731,80 €; EQS 400 DC 330 kW, 25 min. Quelle: https://www.electrive.net/2026/04/14/mercedes-spendiert-dem-eqs-ein-800-volt-system/
- G 580: 143.669 €. Quelle: ADAC Autokatalog (G-Klasse 465)
- VLE 300 70.735 €, VLE 400 4MATIC 78.452 €. Quelle: https://www.electrive.net/2026/09/09/mercedes-vle-kostet-mit-allradantrieb-ab-78-500-euro/
- **EQA / EQB entfernt** (EQB seit 09/2025 nicht mehr konfigurierbar, EQA-Produktion Juni 2026 beendet). Quellen: https://www.electrive.net/2025/09/25/nicht-mehr-konfigurierbar-mercedes-laesst-den-eqb-still-und-heimlich-auslaufen/ , https://mbpassion.de/2026/04/mercedes-beendet-eqa-produktion-im-juni/
- Offen: EQE / EQE SUV / EQS SUV (nicht mehr konfigurierbar, aber kein offizielles Ende; https://www.electrive.net/2026/11/10/mercedes-stellt-eqe-eqe-suv-und-eqs-suv-ein/), GLA 250 Zellchemie (ADAC: LFP), Reichweiten GLC 400 / C 400 / VLE 300 abweichend, VLE-Preise uneinheitlich, CLA Shooting Brake, EQV, EQT und alle Plug-in-Hybride ohne Preis.

### stellantis.js
Listenpreise (UVP Deutschland, ab) – Quelle jeweils ev-database.org/de/pkw/<id>/… , sofern nicht anders angegeben:
- Peugeot E-208 50 kWh 36.675 € (https://ev-database.org/de/pkw/3222/Peugeot-e-208-50-kWh-136), 54 kWh 37.675 € (…/3223/…), GTi 44.900 € (…/3655/Peugeot-e-208-GTi); E-2008 40.700 € (…/1947/…); E-308 42.635 € und brutto 58,4 kWh (…/3321/Peugeot-e-308-58-kWh); E-408 47.750 € (…/3465/…); E-3008 73 kWh 48.090 €, Long Range 54.190 €, Dual Motor 52.590 € (…/2003/, …/2005/, …/2004/)
- Citroën ë-C3 44 kWh 23.450 € (https://ev-database.org/de/); ë-C3 Aircross 26.490 / 31.240 € (…/2224/, …/3228/); ë-C5 Aircross 42.590 / 49.690 € (…/3230/, …/3231/)
- Opel Corsa Electric 29.990 / 31.490 € (…/3220/, …/3221/), Corsa GSE 39.900 € (https://www.electrive.net/2026/09/01/erste-test-des-opel-corsa-gse-207-kw-fuer-39-900-euro/); Mokka Electric 36.990 €, Mokka GSE 47.800 € (…/3051/, …/3307/); Frontera 29.340 / 33.040 € (…/2238/, …/3229/); Grandland 45.550 / 51.950 / 51.950 € (…/3037/, …/3364/, …/3201/)
- Fiat 500e 42 kWh 30.990 € (…/1285/), 600e 31.990 € (…/1945/); **Grande Panda neue Variante 83 kW / 54 kWh** (bestellbar seit 10/2026): 28.990 €, netto 52,8 / brutto 54 kWh LFP, 400 km, 122 Nm, AC 11 / DC 100 kW. Quelle: https://ev-database.org/de/pkw/3866/Fiat-Grande-Panda-54-kWh
- Jeep Avenger Elektro 38.500 € (…/3723/), Compass 74 kWh 47.900 € (…/3684/)
- Leapmotor T03 18.900 € (…/3039/), B05 Pro 27.900 € (https://www.electrive.net/2026/05/05/leapmotor-ruft-fuer-b05-in-deutschland-27-900-euro-auf/), B05 ProMax 30.900 € (…/3564/), B03X Life 25.400 € / Design 29.900 € (…/3665/, …/3666/)
- Offen: Leapmotor B10 und C10 Modellwechsel (MY27, neue Batterien 68,7 / 81,9 kWh RWD laut ev-database, nur eine Quelle), Opel-Astra-Preis widersprüchlich (37.990 / 41.990 €), E-208 WLTP (410/432 km), e-CMP netto 50,8 kWh und AC 7,4 kW serienmäßig, E-408 brutto/netto; ohne Preis: E-5008, Rifter/Traveller, ë-C3 Urban Range, ë-C4/ë-C4 X, Berlingo, Combo/Zafira/Vivaro, 500e 23,8 kWh, Grande Panda 44 kWh, E-Doblò, Compass Long Range/4xe, Leapmotor B10/C10, alle Plug-in-Hybride; nicht geprüft: DS, Abarth, Alfa Romeo, Lancia, Maserati.

### renault-nissan-mitsubishi.js
- Renault 5 E-Tech 40 kWh 26.290 €, 52 kWh 29.290 €. Quellen: https://www.electrive.net/2026/08/19/renault-senkt-listenpreis-des-renault-5-auf-26-290-euro/ , https://www.auto-motor-und-sport.de/elektroauto/satte-rabatte-fuer-renaults-elektro-kleinwagen-renault-r5-e-tech-wird-guenstiger/
- Renault 4 E-Tech 40 kWh 27.690 € (WLTP 310 km), 52 kWh 30.690 € (415 km). Quellen: https://ev-database.org/de/pkw/3853/Renault-4-E-Tech-40kWh-120ps , https://ev-database.org/de/pkw/3854/Renault-4-E-Tech-52kWh-150ps , https://www.electrive.net/2026/10/14/1-810-euro-weniger-renault-4-wird-mit-update-guenstiger/
- Renault Twingo E-Tech 19.990 €. Quelle: https://www.electrive.net/2026/02/10/renault-twingo-evolution-ab-19-990-euro-bestellbar/
- Renault Megane E-Tech EV67 34.990 €. Quelle: https://www.notebookcheck.com/Fast-35-000-Euro-494-km-24-Minuten-Renault-legt-den-Megane-E-Tech-neu-auf.1408406.0.html
- Alpine A390 GT 67.500 €, GTS 78.000 €. Quelle: https://www.electrive.net/2025/10/28/ab-67-500-euro-alpine-veroeffentlicht-die-preise-des-a390/
- Nissan Micra 40 kWh 26.290 € (325 km), 52 kWh 31.290 € (427 km). Quelle: https://www.electrive.net/2026/10/09/nissan-micra-wird-guenstiger/
- Nissan Leaf 52 kWh 35.950 €, 75 kWh 41.200 €. Quelle: https://www.electrive.net/2026/02/19/nissan-leaf-ab-35-950-euro-bestellbar/
- Nissan Ariya (Modellpflege 2026) 87 kWh 58.840 €, e-4ORCE 63.840 €; **Ariya 63 kWh und Nismo entfernt** (entfallen mit der Modellpflege). Quelle: https://insideevs.de/news/801202/nissan-ariya-facelift-bestellbar/
- Mitsubishi Eclipse Cross 87 kWh 47.990 €; Hinweis auf angekündigte 67-kWh-LFP- und 89-kWh-NMC-Batterie. Quellen: https://www.electrive.net/2025/10/29/mitsubishi-eclipse-cross-ab-47-990-euro-bestellbar/ , https://web.de/magazine/auto/akku-preis-mitsubishi-schaerft-eclipse-cross-42759748
- **Dacia Spring 1. Generation entfernt** (nur noch Lagerfahrzeuge). Quelle: https://insideevs.de/news/807127/dacia-spring-neu-technik-2027/
- Offen: Renault 5 Reichweite MJ 2027 und Preisabweichung (26.490 / 29.490 € laut ev-database), Bruttowerte Renault 4/5, Leaf- und Ariya-Reichweiten, Preise Alpine A290, Kangoo, Outlander PHEV; Renault 5 LFP-Basisversion in DE noch nicht angeboten; alle Hybride ohne Preis.

### hyundai-kia.js (nur Stichprobe)
- Hyundai IONIQ 3 61 kWh: 61 kWh ist Bruttowert (vorher als netto eingetragen); Preis 32.950 €, 250 Nm. Quellen: https://www.adac.de/rund-ums-fahrzeug/autokatalog/marken-modelle/hyundai/ioniq-3/1generation/350804/ , https://ev-database.org/de/pkw/3555/Hyundai-IONIQ-3-61-kWh
- Kia EV2 Long Range: 61 kWh ist Bruttowert; Preis 33.490 € (Air). Quellen: https://ev-database.org/de/pkw/3491/Kia-EV2-61-kWh , https://www.autobild.de/marken-modelle/kia/ev2/
- Offen: Nettowerte 61 kWh (58 kWh nur ev-database, teils geschätzt), IONIQ 3 42 kWh netto/brutto, EV2 LR WLTP (448/453 km) und DC 115 kW; Preise aller übrigen Hyundai-, Kia- und Genesis-Modelle nicht erhoben.

### hyundai-kia.js (Hauptdurchlauf; Preise überwiegend aus den Hersteller-Preislisten)
- Hyundai Inster: Brutto stand im Netto-Feld – korrigiert auf netto 39 / 46 kWh (brutto 42 / 49), 42 kWh DC 73 kW; Preise 24.650 / 26.150 €. Quelle: https://dmassets.hyundai.com/is/content/hyundaiautoever/hyundai-inster-preislistepdf
- Hyundai Kona Elektro: 38.340 € (99 kW, DC 74 kW, 380 km) / 41.340 € (150 kW, DC 94 kW, 510 km), 10–80 % 38,5 min. Quelle: https://www.hyundai.com/de/de/preislisten/kona-elektro.html
- Hyundai IONIQ 5: 45.750 / 54.100 / 61.650 €, IONIQ 5 N 76.500 €. Quellen: https://dmassets.hyundai.com/is/content/hyundaiautoever/hyundai-ioniq-5-preislistepdf , https://dmassets.hyundai.com/is/content/hyundaiautoever/hyundai-ioniq-5-n-preislistepdf
- Hyundai IONIQ 6: 45.750 / 55.600 / 61.650 €, WLTP 63 kWh 521 km, 84 kWh AWD 650 km; neu IONIQ 6 N (76.500 €, 84 kWh, 487 km, 478 kW / 770 Nm mit Boost, AWD). Quellen: https://dmassets.hyundai.com/is/content/hyundaiautoever/hyundai-ioniq-6-preislistepdf , https://dmassets.hyundai.com/is/content/hyundaiautoever/hyundai-ioniq-6-n-preislistepdf
- Hyundai IONIQ 9: 70.850 / 82.850 / 88.100 €, AWD 226 kW. Quelle: https://dmassets.hyundai.com/is/content/hyundaiautoever/hyundai-ioniq-9-preislistepdf
- Hyundai NEXO 69.900 €. Quelle: https://dmassets.hyundai.com/is/content/hyundaiautoever/hyundai-nexo-preislistepdf
- Hyundai Kona Hybrid 33.450 €, Systemleistung 102 kW. Quelle: https://www.hyundai.com/de/de/preislisten/kona.html
- Hyundai Tucson (MJ 2027): HEV 41.240 € (176 kW System); PHEV FWD neu 45.690 € (70 km), PHEV AWD 52.300 € (63 km); PHEV 212 kW System, E-Maschine 79 kW / 334 Nm. Quelle: https://dmassets.hyundai.com/is/content/hyundaiautoever/hyundai-tucson-preisliste-my27pdf
- Hyundai Santa Fe: HEV 62.750 €, PHEV 65.250 € (212 kW, AC 3,6 kW). Quelle: https://dmassets.hyundai.com/is/content/hyundaiautoever/hyundai-santa-fe-preislistepdf
- Kia (Preislisten MJ 2027, https://www.kia.com/de/ – Preislisten-PDFs je Modell): EV3 36.190 / 41.590 €, neu 81,4 kWh AWD (47.080 €, 195 kW, 572 km) und EV3 GT (53.990 €, 215 kW, 501 km); EV4 37.590 / 43.240 €, neu 81,4 kWh AWD (48.730 €, 560 km); EV5 FWD 45.990 €, neu AWD (53.290 €, 195 kW); EV6 44.990 / 49.990 / 53.990 €, GT 69.990 €; EV9 63.690 / 66.690 / 70.690 €, GT 90.490 €, 76,1 kWh 10–80 % 20 min; PV5 Passenger 38.690 € (51,5 kWh, 89 kW) / 42.690 €; Niro Hybrid 33.690 €; Sportage HEV 38.990 €, PHEV FWD neu 43.100 €, PHEV AWD 47.600 € (66 km); Sorento HEV 57.190 €, PHEV 61.140 € (55 km).
- **Kia Niro Plug-in-Hybrid entfernt** (seit Januar 2026 nicht mehr konfigurierbar, keine Preisliste mehr). Quelle: https://web.de/magazine/auto/radikales-facelift-kia-niro-erkennen-41813490
- Genesis GV60 RWD 53.500 € (https://www.genesis.com/de/de/models/gv60.html); AWD 63.400 € und Performance 73.300 € sowie Electrified GV70 69.050 € aus der Preisliste inkl. Überführung abzüglich 1.180 € hergeleitet; neu GV60 Magma (85.990 €, 478 kW / 790 Nm, 425 km). Quelle: https://www.genesis.com/de/de/models/gv60-magma.html
- Offen: Genesis-Preise teils hergeleitet (Überführung abgezogen), G80 ohne Preis, GV60 Magma Drehzahl (erbt 15.000/min, unbelegt) und Reichweite 425/445 km; EV5-Preise aus Nettopreisen × 1,19 berechnet; EV5 AWD WLTP fehlt; Kona-Elektro-Nettowerte und Verbrennerangaben der Hybride nicht neu geprüft.

### toyota-lexus.js
- Toyota Urban Cruiser: Preise 35.990 / 38.990 / 44.990 €. Quelle: https://insideevs.de/news/744152/toyota-urban-cruiser-elektrosuv-daten/
- Toyota C-HR+: Preise 41.990 (57,7 kWh) / 45.990 (77 kWh FWD) / 53.990 € (77 kWh AWD); 77 kWh FWD WLTP 600 → 607 km; AWD AC 22 kW; 10–80 % 30 → 28 min. Quellen: https://www.electrive.net/2025/12/12/toyota-c-hr-ab-38-990-euro-bestellbar/ , https://ev-database.org/de/pkw/3394/Toyota-C-HRplus-77-kWh , https://ev-database.org/de/pkw/3395/Toyota-C-HRplus-77-kWh-AWD
- Toyota bZ4X: Preise 42.990 / 47.990 / 50.990 €; netto 54 / 69 kWh; AWD WLTP 520 → 516 km. Quellen: https://www.adac.de/rund-ums-fahrzeug/autokatalog/marken-modelle/toyota/toyota-bz4x , https://www.electrive.net/2025/07/16/nach-technik-update-neuer-toyota-bz4x-kostet-ab-42-990-euro/
- Toyota bZ4X Touring: Preise 51.990 (FWD) / 55.000 € (AWD); 10–80 % 28 min. Quellen: https://ev-database.org/de/pkw/3401/Toyota-bZ4X-Touring-AWD-747-kWh , https://www.electrive.net/2026/02/06/toyota-ruft-fuer-e-kombi-bz4x-touring-zu-anfang-50-000-euro-auf/
- Toyota Proace City Verso: Preis 38.830 €. Quelle: https://www.adac.de/rund-ums-fahrzeug/autokatalog/marken-modelle/toyota/proace-city/e-facelift/349016/
- Toyota Prius Plug-in-Hybrid: Preis 47.990 €. Quelle: https://www.adac.de/rund-ums-fahrzeug/autokatalog/marken-modelle/toyota/prius/xw6/351892/
- Toyota RAV4 Plug-in-Hybrid FWD: Preis 49.990 €. Quelle: https://heise.de/-11247876
- Lexus RZ: Preise 57.100 / 63.000 / 78.700 €. Quelle: https://www.electrive.net/2026/02/12/ueberarbeiteter-lexus-rz-ab-57-100-euro-bestellbar/
- Lexus ES 350e: Preis 59.600 €, netto 72 kWh, WLTP 530 → 581 km; ES 500e netto 71 kWh, WLTP 480 → 529 km. Quelle: https://ecomento.de/?p=132231
- Lexus UX 300h: Preis 45.200 €. **Lexus UX 300e entfernt** (seit März 2026 nicht mehr bestellbar). Quellen: https://www.electrive.net/2026/03/04/lexus-nimmt-e-version-des-ux-vom-markt/ , https://ecomento.de/2026/03/09/lexus-ux-300e-elektroauto-vom-markt-genommen-in-europa/
- Offen: C-HR+ AWD WLTP (501/507/546 km), Urban Cruiser Drehmoment/netto, Proace City Verso Batterie/Reichweite (ADAC abweichend), Mirai-Preis, RAV4 PHEV-Reichweite (121–137 km laut heise) und AWD-Preise, ES 500e Preis; ohne Preis: Aygo X, Yaris/Yaris Cross, Corolla, C-HR Hybrid/PHEV, Camry/Highlander, LBX, NX, RX, LM/LS/LC.

### tesla-ford-usa.js
- Tesla Model 3 RWD (seit 08/2026): Preis 37.970 €, netto 60 / brutto 64 kWh, WLTP 572 km, 420 Nm, DC 175 kW, 24 min. Quelle: https://ev-database.org/de/pkw/3740/Tesla-Model-3-RWD
- Tesla Model 3 Premium RWD 45.970 € (450 Nm, 28 min), Premium AWD 50.970 €, Performance 59.470 € (28 min). Quellen: https://ev-database.org/de/pkw/3404/Tesla-Model-3-Premium-RWD , https://ev-database.org/de/pkw/3842/Tesla-Model-3-Premium-AWD , https://ev-database.org/de/pkw/3841/Tesla-Model-3-Performance
- Tesla Model Y Standard 60 kWh: Preis 40.970 €, brutto 64 kWh, LFP, 227 kW, DC 175 kW, 24 min. Quelle: https://ev-database.org/de/pkw/3741/Tesla-Model-Y-RWD
- Tesla Model Y Standard Long Range 46.990 €. Quelle: https://ecomento.de/2026/01/09/tesla-neue-model-y-standard-version-schafft-657-kilometer/
- Tesla Model Y Premium RWD 51.970 €, Premium AWD 54.970 € (493 Nm), Performance 63.970 € (brutto 82 kWh, 741 Nm). Quellen: https://ev-database.org/de/pkw/3595/Tesla-Model-Y-Premium-RWD , https://ev-database.org/de/pkw/3843/Tesla-Model-Y-Premium-AWD , https://ev-database.org/de/pkw/3269/Tesla-Model-Y-Performance
- **Tesla Model S / Model X entfernt** (Produktion eingestellt, nur Bestandsfahrzeuge). Quellen: https://insideevs.de/news/785797/tesla-model-s-x-produktionsende/ , https://insideevs.de/news/767691/tesla-modelx-models-europa-tot/
- Ford Puma Gen-E (MJ 2026): Preis 36.900 €, netto 46,8 / brutto 53 kWh, 26 min. Quellen: https://ev-database.org/de/pkw/3597/Ford-Puma-Gen-E , https://insideevs.de/news/779263/ford-puma-gen-e2026-reichweite/
- Ford Explorer Standard Range jetzt 58 kWh LFP: 39.900 €, 444 km, 140 kW, 350 Nm, DC 110 kW, 28 min. Quellen: https://www.electrive.net/2026/03/11/ford-explorer-mit-lfp-batterie-startet-bei-39-990-euro/ , https://insideevs.de/news/785689/ford-explorer-capri-2026-lithiumeisenphossphatbatterie/
- Ford Explorer Extended Range RWD (79 kWh): 48.900 €, netto 79 / brutto 84 kWh, DC 183 kW, 29 min. Quelle: https://ev-database.org/de/pkw/3645/Ford-Explorer-Extended-Range-RWD ; Extended Range AWD 52.900 €. Quelle: https://insideevs.de/news/729553/ford-explorer-ubersichtsseite-daten-preise/
- Ford Mustang Mach-E: Standard Range 56.500 €, Extended Range 59.200 €, GT 78.000 €. Quellen: https://ev-database.org/de/pkw/3187/Ford-Mustang-Mach-E-Standard-Range , https://ev-database.org/de/pkw/3190/Ford-Mustang-Mach-E-GT
- Ford E-Tourneo Courier (ab 03/2026): 36.830 €, WLTP 320 km, Dauerleistung 52 kW, 23 min. Quelle: https://www.adac.de/rund-ums-fahrzeug/autokatalog/marken-modelle/ford/tourneo-courier/2generation/349983/
- Ford Kuga PHEV 45.500 €, E-Maschine 97 kW. Quelle: https://www.adac.de/rund-ums-fahrzeug/autokatalog/marken-modelle/ford/kuga/iii-facelift/351990/
- Ford Ranger PHEV 53.181 € (aus 44.690 € netto zzgl. 19 % MwSt. umgerechnet). Quelle: https://de.motor1.com/news/733488/ford-ranger-phev-hybrid-hannover/
- Cadillac Optiq 65.000 €, Vistiq 99.640 €. Quellen: https://www.electrive.net/2025/10/16/cadillac-optiq-startet-in-deutschland-bei-65-000-euro/ , https://ecomento.de/2025/05/28/cadillac-vistiq-startet-in-deutschland-ab-99-640-euro/
- Lucid Gravity Grand Touring 119.900 €; neue Variante Gravity Touring 94.900 €, 545 km, 418 kW, AWD. Quelle: https://www.electrive.net/2026/08/18/lucid-gravity-neue-ausstattungslogik-und-startpreis-ab-94-900-euro/
- Offen: Tesla-Batterie-/Reichweitenwerte der Premium-/Performance-Varianten widersprechen ev-database (79/82 kWh, 750 km usw.), Model Y Performance Leistung (343 vs. 461 kW), alte Model-Y-RWD-Variante evtl. entfallen; Garantiezeile nennt noch Model S/X. Ford Puma Gen-E WLTP (417/419 km), Explorer Extended RWD Nennspannung, Capri-Preise, Mach-E Extended 615 km, Tourneo Courier netto (46,0/46,8 kWh), Tourneo Custom und Kuga-FHEV-Preis; Cadillac Lyriq/Lyriq-V und Lucid Air Preise.

### byd-saic.js
- BYD Dolphin Surf 23.490 / 27.490 / 31.490 €; Dolphin 60,4 kWh 33.990 €; **Dolphin Active 44,9 kWh entfernt** (nur 12/2023–03/2024 angeboten). Quellen: https://www.adac.de/rund-ums-fahrzeug/autokatalog/marken-modelle/byd/dolphin-surf/1generation/ , https://www.adac.de/rund-ums-fahrzeug/autokatalog/marken-modelle/byd/dolphin/1generation/
- BYD Atto 2 45,1 kWh 31.990 €, Comfort 41.990 €. Quellen: https://www.adac.de/rund-ums-fahrzeug/autokatalog/marken-modelle/byd/atto-2/1generation/ , https://www.electrive.net/2025/03/11/byd-ruft-fuer-atto-2-in-deutschland-ab-31-990-euro-auf/
- BYD Atto 2 DM-i Active 35.990 €, Boost 38.990 € (brutto 18,3 kWh), Spannung 191,5 / 333,9 V, E-Maschine 145 kW / 300 Nm. Quelle: https://www.byd.com/material/byd-site/de/pdfs/atto-2-dm-i/BYD-DE_Leaflet_Atto_2_DMi_MSRP_0326.pdf
- BYD Atto 3 Evo 44.990 / 50.990 €. Quellen: https://ev-database.org/de/pkw/3474/BYD-ATTO-3-Evo-RWD-Design , https://ev-database.org/de/pkw/3475/BYD-ATTO-3-Evo-AWD-Excellence
- BYD Seal (Modellpflege 03/2026) 47.990 / 49.990 / 53.990 €. Quelle: https://www.adac.de/rund-ums-fahrzeug/autokatalog/marken-modelle/byd/seal/1generation-facelift/
- BYD Seal U 42.990 / 46.490 €; Sealion 7 49.990 / 55.990 / 60.990 €. Quellen: https://www.adac.de/rund-ums-fahrzeug/autokatalog/marken-modelle/byd/seal-u/1generation/ , https://www.adac.de/rund-ums-fahrzeug/autokatalog/marken-modelle/byd/sealion-7/1generation/
- BYD Seal U DM-i (MJ 2027): Verbrenner 1.5 Turbo 96 kW, DC 55 kW; Boost/Comfort 150 kW / 300 Nm, System 175 kW, Comfort 130 km; Design AWD 26,6 kWh, 114 km, System 275 kW. Quelle: https://www.byd.com/material/__EU/byd-site/de/preview/SEAL-U-DM-i_Facelift-2027_Brochure_DE.pdf
- MG MG4 (Modellpflege 03/2026): Varianten ersetzt – Premium 64 kWh (42.990 €, 61,7/64 kWh, 452 km, 140 kW, DC 154 kW, 25 min), Premium 77 kWh (44.990 €, 74,4/77 kWh, 545 km, 180 kW), XPower (46.990 €, 320 kW, 405 km); **bisherige Varianten Standard, Comfort/Luxury und Trophy Extended Range entfernt**. Quelle: https://www.adac.de/rund-ums-fahrzeug/autokatalog/marken-modelle/mg/mg4/1generation-facelift/
- MG MG4 Urban 43 kWh 24.990 €, MGS5 EV Standard 37.990 €, MGS6 EV 49.990 / 53.990 €, Cyberster 64.990 / 69.990 €, HS PHEV 40.990 €. Quellen: ADAC Autokatalog (mg4-urban, mgs5, mgs6, cyberster, hs-ehs)
- Denza Z9GT 142.000 €. Quelle: https://ev-database.org/de/pkw/3730/Denza-Z9GT-12249-kWh-AWD
- Offen: Atto 2 45,1 kWh und Seal U Elektro evtl. ausgelaufen; Seal/Atto-3-Evo-Reichweiten nach Modellpflege; Preise Seal U DM-i, Seal 6 DM-i, Sealion 5, Han/Tang, MG4 Urban 54 kWh, MGS5 LR, MG IM5/IM6 (Vorschlag: Modell aufteilen); MG HS PHEV Systemleistung (200/220 kW); Denza netto; neue Modelle Dolphin G DM-i, MGS9, ZS PHEV; Maxus nicht geprüft.

## 2026-12-01 – App-Überarbeitung, Handy-App, Listenpreise (auf Zuruf)

### App
- Neues Feld `price` (Listenpreis Deutschland, UVP ab, inkl. MwSt.) im Schema; Anzeige in den Modellkarten („ab … €“), in den Datenblättern, als Spalte „Preis ab“ in der Vergleichstabelle (sortierbar), im CSV-Export und als Preisfilter (bis 30.000 / 30–50.000 / 50–80.000 / über 80.000 €; nur Varianten mit Preisangabe).
- Installierbare Handy-App (PWA): `manifest.webmanifest`, Service Worker `sw.js` (offline nutzbar, Daten werden online immer frisch geladen), `pwa.js` mit Installationsknopf (Android/Chrome/Edge) bzw. Hinweis für iPhone/iPad; Logo `icons/logo.svg` und Icons in 32/180/192/512 px (inkl. maskable).
- Code: Datendateien werden parallel geladen (Reihenfolge bleibt erhalten), Suche entprellt, Zahlenformatierer zwischengespeichert, Modell-Anker ohne Leer-/Sonderzeichen, Typ-Chips als Buttons (Tastatur/Screenreader), Mobil-Layout (kompakte Werkzeugleiste, lesbare Datenblätter, Safe-Area für iPhone).
- Quellenangaben im Fuß aktualisiert (ADAC Autokatalog und Fachmedien ergänzt, Link zum Änderungsprotokoll); SCHEMA.md um Preisregeln und Quellenhinweise ergänzt.

### Listenpreise (UVP Deutschland, ab)
- Hyundai STARIA Elektro 57.450 €, IONIQ 3 42 kWh 28.950 €: https://www.hyundai.news/de/articles/press-releases/hyundai-staria-elektro-bestellstart.html , https://ecomento.de/rubrik/fahrzeugangebot/neue-modelle/page/2/?antrieb=elektroauto
- Kia EV2 42,2 kWh 26.600 €: https://ev-database.org/car/3490/Kia-EV2-422-kWh
- Volvo EX40 P5 47.490 €, P5 Long Range 53.090 €, P8 Performance AWD 60.590 €: https://www.electrive.net/2026/09/11/volvo-ex40-neues-facelift-ist-ab-47-490-euro-bestellbar/
- Zeekr 7GT RWD 47.990 €, Privilege AWD 59.490 €: https://www.electrive.net/2026/01/12/bestellstart-zeekr-ruft-fuer-neuen-elektro-kombi-7gt-ab-48-000-euro-auf/ , https://ev-database.org/de/pkw/3430/Zeekr-7GT-Privilege-AWD
- Geely E2 Pro 19.990 €, Max 23.990 €: https://www.electrive.net/2026/08/08/eauto-geely-e2-ab-19-990-euro/
- VW ID. Tiguan Pure 42.695 €: https://vision-mobility.de/elektroauto/kompaktklasse/volkswagen-id-tiguan-pure-voll-elektrisch-42695-euro-reichweite-355-km-190-ps-bestellbar-395027.html
- Audi A2 e-tron 125 kW 38.200 €, Škoda Peaq 60 49.900 €, BMW iX5 60 xDrive 102.800 €, Mercedes GLA 200 48.599,60 €, Dacia Spring Electric 80 17.900 €, Nissan Pixo 19.990 €, Range Rover Electric EV450 120.400 €, Ferrari Luce 550.000 €, Xpeng G9L 74.600 €, Xpeng L03 38.600 €: Quellen jeweils in den früheren Einträgen dieses Protokolls (Bestellstart-Meldungen).
- Offen: Listenpreise der übrigen rund 330 Modelle; künftig je Lauf mit der Rotationsprüfung ergänzen. Nicht eingetragen wegen widersprüchlicher Angaben: Zeekr 7GT Long Range RWD (50.990 / 52.990 / 53.490 €); firstev-Preise mit * (Annahmen).

## 2026-11-30 – Monatslauf (Rotationsdateien: hyundai-kia.js, toyota-lexus.js, geely-gruppe.js) – nur teilweise

### Teil A – Neuigkeiten

- **Hyundai STARIA Elektro** (hyundai-kia.js) neu: bestellbar seit 03.09.2026 (ab 57.450 €); 84 kWh brutto / 80 kWh netto NMC (Pouch), 800 V, 160 kW, 350 Nm, Frontantrieb, 430 km WLTP, 21,8 kWh/100 km, AC 11 kW, DC 256 kW, 10–80 % in 20 min. Quellen: https://www.hyundai.news/de/articles/press-releases/hyundai-staria-elektro-bestellstart.html , https://www.hyundai.news/de/modelle/alternative-antriebe/staria-elektro/staria-elektro-pressemappe/hyundai-staria-elektro-familienvan-fuer-eine-neue-aera.html , https://ev-database.org/de/pkw/3724/Hyundai-STARIA-Elektro-84-kWh
- **Kia Niro EV** (hyundai-kia.js) entfernt: in Deutschland seit November 2024 nicht mehr bestellbar, laut ev-database Bestellzeitraum bis Dezember 2025, „nicht mehr erhältlich“ (Niro Hybrid/Plug-in-Hybrid bleiben). Quellen: https://www.electrive.net/2024/11/05/kia-nimmt-niro-ev-vom-markt/ , https://ev-database.org/car/1666/Kia-Niro-EV
- **Volvo EX40 Facelift (MJ 2027.5)** (geely-gruppe.js): bestellbar seit September 2026; Varianten ersetzt durch P5 (70/67 kWh, 175 kW, 420 Nm, 477 km, DC 180 kW, 26 min), P5 Long Range (82/79 kWh, 108s1p prismatisch, 185 kW, 576 km, DC 205 kW, 28 min) und P8 Performance AWD (82 kWh brutto, 325 kW, 670 Nm, 538 km, DC 205 kW, 28 min); Twin Motor 300 kW entfallen. Quellen: https://www.electrive.net/2026/09/11/volvo-ex40-neues-facelift-ist-ab-47-490-euro-bestellbar/ , https://ev-database.org/de/pkw/3731/Volvo-EX40-P5 , https://ev-database.org/de/pkw/3732/Volvo-EX40-P5-Long-Range
- **Zeekr 7GT** (geely-gruppe.js): Status „planned“ entfernt (bestellbar seit Januar 2026, Auslieferung ab Juli 2026); Varianten RWD 75 kWh LFP (310 kW, 440 Nm, 519 km, 10–80 % 13 min), Long Range RWD 100 kWh NMC (310 kW, 655 km, 16,9 kWh/100 km, DC 480 kW, 16 min) und Privilege AWD 100 kWh (475 kW, 710 Nm, 558 km, DC 480 kW, 16 min); AC 22 kW. Quellen: https://www.electrive.net/2026/01/12/bestellstart-zeekr-ruft-fuer-neuen-elektro-kombi-7gt-ab-48-000-euro-auf/ , https://www.adac.de/rund-ums-fahrzeug/autokatalog/marken-modelle/zeekr/7gt/1generation/351975/ , https://ev-database.org/de/pkw/3430/Zeekr-7GT-Privilege-AWD
- **Geely E2** (geely-gruppe.js) neu: in Deutschland seit August 2026 (ab 19.990 €); Pro 35,35/34,28 kWh LFP, 60 kW, 252 km, DC 60 kW; Max/Ultra 47,14/45,72 kWh, 85 kW, 345 km, DC 80 kW; 150 Nm, Heckantrieb, AC 6,6 kW, 10–80 % 26 min. Quellen: https://www.electrive.net/2026/08/08/eauto-geely-e2-ab-19-990-euro/ , https://www.electrive.net/2026/09/20/erste-ausfahrt-im-geely-e2-agiler-kleinwagen-mit-hinterradantrieb-und-c-segment-platzangebot/
- **smart #2** (geely-gruppe.js): Hinweis aktualisiert (Vorverkauf seit Oktober 2026, Marktstart Mai 2027), weiter „planned“. Quelle: https://www.europe-mobile.de/automagazin-neuheiten-kalender.php
- **VW ID. Tiguan** (vw-konzern.js): Status „planned“ entfernt, bestellbar seit Oktober 2026 (ab 42.695 €), Auslieferung ab Anfang 2027; Werte weiter Vorabangaben. Quellen: https://ev-database.org/de/pkw/3830/Volkswagen-ID-Tiguan-Pure , https://vision-mobility.de/elektroauto/kompaktklasse/volkswagen-id-tiguan-pure-voll-elektrisch-42695-euro-reichweite-355-km-190-ps-bestellbar-395027.html

### Teil B – Prüfung (Stichproben)

- **Kia EV2 Standard Range** (hyundai-kia.js): netto 41 kWh (vorher 42,2 = Bruttowert), brutto 42,2 kWh, 358 V, 250 Nm, DC 115 kW, 10–80 % 29 min (Kia-Angabe) ergänzt. Quelle: https://ev-database.org/car/3490/Kia-EV2-422-kWh

### Offene Punkte

- toyota-lexus.js nicht geprüft; hyundai-kia.js und geely-gruppe.js nur stichprobenartig (offen u. a. Hyundai Inster/Kona/IONIQ 5/6/9, Kia EV3–EV9/PV5, Genesis inkl. GV60 Magma, Hyundai/Kia-Plug-in-Hybride, Volvo EX30/EX60/ES90/EX90, Polestar, Lynk & Co, Lotus, Garantien).
- Widersprüchlich bzw. nur eine Quelle, nicht eingetragen: Hyundai IONIQ 3 61 kWh netto (58 kWh laut ev-database-Liste) – vermutlich ist 61 kWh der Bruttowert, ebenso bei Kia EV2 Long Range; Zeekr 7GT 75 kWh DC-Leistung (480 kW laut electrive, 450 kW laut motor1), Netto-Kapazitäten und Zellhersteller (CATL Qilin nur ev-database); Zeekr HV-Garantie (8 Jahre / 200.000 km laut ADAC vs. 160.000 km im Bestand); Toyota C-HR+ 77 kWh FWD WLTP 607 km (electrek) vs. 600 km im Bestand; Volvo EX40 P8 Netto-Kapazität und Motortyp; Hyundai Santa Fe / Kia Sorento / Sportage Plug-in-Hybrid laut vision-mobility neu mit 212 kW (288 PS) Systemleistung – nur aus Überschriften, nicht geprüft.
- Neuheiten außerhalb der Rotation nicht eingetragen: Tesla Model 3/Y RWD 60 kWh und Model 3 Premium AWD/Performance (Okt. 2026), Leapmotor B10 68,7 kWh und C10 RWD 81,9 kWh (MY27), Mazda 6e 78 kWh (MY27), BMW iX4 50 xDrive, Changan Deepal S07, Genesis GV60 Magma, Alfa Romeo Tonale PHEV / Audi Q3 e-hybrid (Neuauflage), Range Rover LWB P460e.
- Geely E2: Systemspannung nicht angegeben (Feld leer gelassen).
- Xpeng L03 (Mona) Base (china-weitere.js) ohne Antriebsart (layout) – nachtragen.
- Syntaxprüfung: Node nicht installiert; alle Datendateien per Headless-Edge geladen, ohne Fehler, 71 Marken, 354 Modelle, Datenstand 2026-11-30.

## 2026-11-23 – Monatslauf (Rotationsdateien: stellantis.js, renault-nissan-mitsubishi.js, hyundai-kia.js) – nur teilweise

### Teil A – Neuigkeiten

- **Nissan Pixo** (renault-nissan-mitsubishi.js) neu: Twingo-Technikbruder, bestellbar seit 03.11.2026 (ab 19.990 €), Auslieferung ab Anfang 2027; 27,5 kWh netto / 29 kWh brutto LFP, 60 kW, 175 Nm, Frontantrieb, 259 km WLTP, 12,4 kWh/100 km, AC 11 kW, DC 50 kW (15–80 % in 28 min). Quellen: https://www.electrive.net/2026/11/03/bestellstart-fuer-den-nissan-pixo-einstiegsversion-ab-19-990-euro/ , https://www.elektroauto-news.net/news/nissan-pixo-bestellbar-preis-reichweite , https://ev-database.org/de/pkw/3784/Nissan-Pixo-275-kWh
- **Dacia Spring (2. Generation)** (renault-nissan-mitsubishi.js) neu: bestellbar seit September 2026 (ab 17.900 €), gebaut in Slowenien, Plattform RG-EV/AmpR Small; Electric 80 mit 27,5 kWh netto / 29 kWh brutto LFP, 60 kW, 175 Nm, FWD, 250 km WLTP, 12,7 kWh/100 km, AC 6,6 kW (11 kW optional), DC 50 kW optional, 10–80 % in 30 min. Bisheriges Modell als „1. Generation“ gekennzeichnet (noch nicht entfernt). Quellen: https://www.electrive.net/2026/09/16/neuer-dacia-spring-bleibt-auch-mit-dc-ladeoption-unter-20-000-euro/ , https://ev-database.org/de/pkw/3729/Dacia-Spring-Electric-80
- **Renault Scenic E-Tech (Modellpflege 2026)** (renault-nissan-mitsubishi.js): Varianten 60/87 kWh ersetzt durch 67 kWh LFP (Cell-to-Pack, 467 km WLTP, DC 165 kW) und 89 kWh NMC (DC 150 kW), jeweils 160 kW; DC 15–80 % in 24 bzw. 28 min (im Hinweistext). Quellen: https://www.electrive.net/2026/09/22/facelifts-von-renault-megane-und-scenic-nun-bestellbar/ , https://ecomento.de/?p=135750
- **Mercedes EQE / EQE SUV / EQS SUV** (mercedes.js): Hinweis ergänzt, dass sie seit November 2026 in Deutschland nicht mehr frei konfigurierbar sind; nicht entfernt, da kein offizielles Produktionsende. Quelle: https://ecomento.de/?p=138172

### Teil B – Prüfung (Stichproben)

- **Citroën ë-C5 Aircross Long Range** (stellantis.js): WLTP 679 km (vorher 680), Bruttokapazität 104 kWh ergänzt. Quellen: https://www.electrive.net/2026/07/07/citroen-verpasst-c5-aircross-electric-grosse-batterie-fuer-679-km-reichweite/ , https://www.elektroquatsch.de/artikel/citroen-c5-aircross-elektro-679-km-97-kwh-bestellbar
- **Opel Astra Electric (2026)** (stellantis.js): netto 55,4 / brutto 58,4 kWh, 377 V, 270 Nm ergänzt; Ladezeit 32 min entfernt (war 20–80 %, nicht 10–80 %; jetzt im Hinweis). Quellen: https://ev-database.org/de/pkw/3450/Opel-Astra-Electric-58-kWh , https://insideevs.de/news/780113/opel-astra-electric-2026-facelift/ , https://www.media.stellantis.com/de-de/opel/press/frei-nach-wahl-neuer-opel-astra-als-batterie-elektrischer-astra-electric-plug-in-hybrid-hybrid-oder-effizienter-diesel
- **Peugeot E-308 (MY26)** (stellantis.js): Nettokapazität 55,4 kWh (vorher 58,3 = Bruttowert), brutto 58,3 kWh. Quellen: https://ev-database.org/de/pkw/3321/Peugeot-e-308-58-kWh , https://www.auto-data.net/en/peugeot-308-iii-phase-ii-2025-e-308-58.3-kwh-156hp-electric-55211
- **Leapmotor B03X Life** (stellantis.js): 130 kW, netto 39,0 / brutto 39,8 kWh ergänzt. Quellen: https://ev-database.org/de/pkw/3665/Leapmotor-B03X-398-kWh , https://www.adac.de/rund-ums-fahrzeug/autokatalog/marken-modelle/leapmotor/b03x/1generation/351747/

### Offene Punkte

- hyundai-kia.js nicht geprüft; stellantis.js und renault-nissan-mitsubishi.js nur stichprobenartig (offen u. a. Peugeot E-208/E-2008, DS, Fiat, Jeep, Maserati, Leapmotor C10/B10; Renault 5/4/Kangoo, Alpine, Nissan Ariya/e-Power, Mitsubishi, alle Garantien).
- Widersprüchlich, nicht eingetragen: Scenic 89 kWh WLTP (632 km laut electrive vs. 642 km laut Renault/ecomento) und Motorleistung (160 vs. 162 kW, eingetragen 160 kW wie Megane); Leapmotor B03X Life DC-Leistung (133 kW nur eine Quelle); Peugeot E-408 und DS N°4 Nettokapazität 58,2/58,3 kWh vermutlich ebenfalls Bruttowerte – nicht geändert, da nicht einzeln belegt.
- Zu prüfen: ob Dacia Spring 1. Generation noch bestellbar ist (dann entfernen); Leapmotor B10 67,1 kWh laut ev-database seit Oktober 2026 ausgelaufen (Nachfolgevariante MY27?); Mercedes EQE/EQS SUV bei offiziellem Produktionsende entfernen.
- Neuheiten außerhalb der Rotation nicht eingetragen: Smart #2 (Vorbestellung seit 13.10.2026), VW ID. Tiguan (MY2027), Volvo EX40 neue Varianten, Tesla Model 3/Y RWD 60 kWh (seit August 2026), Audi A2 e-tron, Hyundai Staria Elektro.
- Syntaxprüfung: Node nicht installiert; App im lokalen Browser-Preview (python -m http.server) ohne Konsolenfehler geladen, 71 Marken, Datenstand 2026-11-23.

## 2026-11-18 – Monatslauf (Rotationsdateien: mercedes.js, bmw-group.js, vw-konzern.js) – nur oberflächlich

- **Mercedes GLA mit EQ Technologie** (mercedes.js) neu: GLA 200 (58 kWh LFP, 165 kW, DC 200 kW), GLA 250+ (85 kWh NMC, 200 kW, 657 km, DC 320 kW, 10–80 % ca. 22 min), GLA 350 4MATIC (85 kWh, 260 kW, DC 320 kW); AC 11 kW (22 kW optional); 71-kWh-Variante folgt Anfang 2027. Quellen: https://insideevs.de/news/802941/mercedes-gla-elektrisch-daten-preise/ , https://www.electrive.net/2026/07/29/weltpremiere-des-mercedes-gla-bis-zu-320-kw-ladeleistung-und-657-kilometer-reichweite/ , https://ecomento.de/2026/07/30/mercedes-gla-elektrisch-startet-bei-48-599-60-euro/
- **Mercedes GLB** (mercedes.js): Varianten GLB 200 (58 kWh LFP, 430 km, DC 200 kW) und GLB 250 (71 kWh, 527 km, 200 kW, DC 250 kW) ergänzt. Quelle: https://insideevs.de/news/781085/mercedes-glb-eq-daten-preise/
- **Mercedes G 580** (mercedes.js): Modelljahr 2026: 117 kWh netto (vorher 116), 479 km (473), DC 210 kW (200), 10–80 % in 29 min (32). Quelle: https://insideevs.de/news/791366/mercedes-g-klasse-eq-batterienderungen/
- **VW ID. Cross**: Bestand bestätigt, keine Änderung. Quelle: https://www.electrive.net/2026/07/23/vw-id-cross-startet-zunaechst-ab-34-025-euro/

### Offene Punkte

- BMW X5 50e/M60e (G65): Status „planned“ unverändert; Quellen widersprüchlich zu Bestellstart (ADAC: ab 01/27, Preis 102.800 € laut Medien). Bruttokapazität (29,48 vs. ADAC-Angabe) nicht abgeglichen. Quelle: https://de.motor1.com/news/800055/bmw-x5-2026-motoren-preise-marktstart/
- Widersprüchlich, nicht eingetragen: GLA 200 Reichweite (445/447 km), GLA 350 (641–643 km), ID. Cross 37 kWh (316 km vs. Herstellerangabe 324 km), EQB 350 DC-Leistung (100 vs. 112 kW); EQA/EQB-Batterietausch (Rückruf, Farasis 70,5 kWh).
- Nicht geprüft: Großteil von mercedes.js (EQE, EQS, Plug-in-Hybride, AMG), bmw-group.js (außer X5), vw-konzern.js (außer ID. Cross); Syntaxprüfung nur per Klammerzählung (Node nicht installiert).

## 2026-11-12 – Monatslauf (Rotationsdateien: sonstige-exoten.js, vw-konzern.js, bmw-group.js) – nur oberflächlich

- **Ferrari Luce** (ehem. „Elettrica“, sonstige-exoten.js): auf Serienstand umgestellt, Status „planned“ entfernt (bestellbar seit Mai 2026, ab 550.000 €). Netto 115 kWh / brutto 122 kWh, 210 Pouch-Zellen NMC (210s1p), 530 km WLTP, 217 Wh/km, 772 kW (vorher Vorabangabe 830 kW) / 990 Nm, AC 22 kW, DC 350 kW, 10–80 % in 23 min. Quellen: https://ev-database.org/de/pkw/3643/Ferrari-Luce , https://vision-mobility.de/elektroauto/oberklasse/ferrari-luce-voll-elektrisch-550000-euro-reichweite-580-km-1050-ps-bestellbar-391784.html , https://ecomento.de/2026/05/26/ferrari-luce-das-erste-elektroauto-der-italiener/
- **BMW iX5 (G65)** (bmw-group.js): Status „planned“ entfernt, jetzt bestellbar (102.800 €), Auslieferung ab Anfang 2027, Produktion Spartanburg. Technikwerte bestätigt (141 kWh netto, DC 460 kW, 10–80 % in ca. 23 min, AC 22 kW). Quelle: https://insideevs.de/news/790765/bmw-ix5-60xdrive-daten-preise/
- **VW ID. Polo / ID. Cross**: Bestand bereits aktuell, keine Änderung.

### Offene Punkte

- Widersprüchlich, nicht geändert: Ferrari Luce Nettokapazität (115 kWh laut ev-database, andere Quellen 117 kWh; Ferrari offiziell nicht genannt), Einzelleistungen der Motoren (Summe 830 kW) gegen Gesamtleistung 772 kW; BMW iX5 DC-Ladeleistung 460 kW (GoingElectric, InsideEVs) vs. 425 kW (Elektroquatsch).
- VinFast VF 6/VF 7: Websuche ohne belastbare neue Herstellerdaten; Ladeleistung VF 6 unklar (ca. 100 kW laut evkx.net), nicht eingetragen.
- Nicht geprüft: Jaguar/Land Rover, KGM, Togg, McLaren, Aston Martin, Bugatti/Rimac sowie der Großteil von vw-konzern.js (Plug-in-Hybride, Porsche, Bentley, Lamborghini) und bmw-group.js (außer iX5).

## 2026-11-03 – Monatslauf (Rotationsdateien: byd-saic.js, china-weitere.js) – nur oberflächlich

- **BYD Atto 3 Evo** (byd-saic.js) neu: 74,8 kWh netto / 76 kWh brutto LFP, 400 V, DC 220 kW, 10–80 % in ca. 25 min, AC 11 kW; RWD Design 230 kW/380 Nm/510 km, AWD Excellence 330 kW/560 Nm/470 km. Quellen: https://ev-database.org/de/pkw/3474/BYD-ATTO-3-Evo-RWD-Design , https://ev-database.org/de/pkw/3475/BYD-ATTO-3-Evo-AWD-Excellence
- **BYD Atto 3** (byd-saic.js): Bruttokapazität 62 kWh, DC 110 kW, 10–80 % in 36 min (vorher 88 kW/29 min), Hinweis: seit Februar 2026 durch Evo ersetzt. Quelle: https://ev-database.org/de/pkw/3192/BYD-ATTO-3
- **Xpeng G6 Standard Range** (china-weitere.js): Netto 67,8 / Brutto 68,5 kWh. Quelle: https://www.fiches-auto.fr/fiches-techniques/electriques/f-671-xpeng-g6-standard-range-ph2-251-ch-69-kwh.php , https://insideevs.de/news/765526/xpeng-g6-g9-2025-preise/
- **BYD Atto 2 DM-i**: Daten (7,8/18 kWh, 40/90 km) bestätigt, keine Änderung. Quelle: https://de.motor1.com/news/784880/byd-neuheiten-2026-ueberblick/

### Offene Punkte

- Gesamte Prüfung von byd-saic.js (Seal, Sealion 7, Denza, MG, Maxus) und china-weitere.js (außer G6) offen; sonstige-exoten.js nicht geprüft. Websuche lieferte kaum Herstellerdaten.
- Widersprüchlich, nicht geändert: Xpeng G6 SR Reichweite (455/470/480 km).
- Nicht eingetragen: BYD Dolphin G PHEV (Ende 2026, keine Daten), Xiaomi (bereits als planned; Europa-Start 2027), VW ID. Polo GTI/ID. Cross, Smart #2.
- Syntaxprüfung nur per Klammerzählung (Node nicht installiert, Browser-Preview reagierte nicht).

## 2026-10-26 – Monatslauf (Rotationsdateien: geely-gruppe.js, tesla-ford-usa.js, japan-weitere.js) – nur oberflächlich

- **Tesla Model Y** (tesla-ford-usa.js): Varianten „Standard Hinterradantrieb“ (60 kWh, 534 km, 13,1 kWh/100 km) und „Standard Long Range Hinterradantrieb“ (75 kWh, 657 km, 12,7 kWh/100 km, 220 kW, DC 250 kW) ergänzt. Quelle: https://www.electrive.net/2026/01/09/sparversion-mit-657-km-reichweite-tesla-launcht-neue-model-y-variante/
- **Polestar 5** (geely-gruppe.js): Antriebsart AWD bei beiden Varianten ergänzt (Dual Motor).

### Offene Punkte

- Die Rotationsdateien sind praktisch nicht geprüft; die Websuche lieferte kaum belastbare Herstellerdaten. Offen: gesamte Prüfung von geely-gruppe.js, tesla-ford-usa.js, japan-weitere.js.
- Widersprüchlich, nicht geändert: Model Y Standard 60 kWh DC 175 kW (evkx.net) vs. 250 kW (Tesla-Angabe laut Medien); Ford Mustang Mach-E MY26 laut Ford-AT-Datenblatt (https://www.ford.at/content/dam/guxeu/at/de_at/documents/technical-data/Technische_Daten_Ford_Mustang_Mach-E_MY26.00_zur_Preisliste_vom_16.01.2026_s.pdf, PDF nicht lesbar) 470/615/555/515 km vs. Bestand 470/600/–/515; Model 3 Standard nicht gefunden.
- Neuheiten-Hinweise nicht eingetragen: BMW iX5 (Bestellstart Oktober), Smart #2 (35,8 kWh, 290 km), Ford Transit City, Li Auto Li 6 (Europa-Start auf Anfang 2027 verschoben), Honda 0 Series (Europa wohl 2027).
## 2026-10-19 – Xpeng ergänzt (china-weitere.js, auf Zuruf)

- **Xpeng G9L** neu (bestellbar seit 13.10.2026, Auslieferung ab Dezember): 110 kWh NCM (brutto), RWD 270 kW/591 km, AWD 430 kW/695 Nm/553 km, DC 540 kW, 800 V, V2L 6 kW. Quellen: https://ecomento.de/2026/10/13/xpeng-g9l-grosses-elektro-suv-startet-ab-74-600-euro-in-deutschland/ , https://www.goingelectric.de/2026/10/13/news/xpeng-g9l-7-sitzer-suv-mit-540-kw-ladeleistung-ab-74-600-e/
- **Xpeng P7+**: drei Varianten ergänzt (SR 180 kW/455 km, LR 230 kW/530 km, AWD 370 kW/500 km; DC 350/446 kW; Europa-Start April 2026). Quellen: https://ecomento.de/2026/01/09/xpeng-stellt-elektroauto-limousine-p7-plus-fuer-europa-vor/ , https://insideevs.de/news/783870/xpeng-p7-elektrolimousine-daten-preise/ (Suchergebnis; Seite nicht abrufbar)
- **Xpeng L03 (Mona)** als Modell angelegt (183 kW, LFP, ab 38.600 €). Quellen: https://www.elektroquatsch.de/elektroautos/xpeng-mona-l03 , https://www.elektroquatsch.de/kategorie/xpeng
- Offen: G6 Standard Range (68,5 kWh/480 km im Bestand vs. 67,5–67,8 kWh/455 km laut ÖAMTC bzw. InsideEVs), P7+ Netto-/Brutto-Batterie, L03 Antriebsart/Batterie/Reichweite/Ladeleistung, G9L Plattform und Netto-Kapazität, Xpeng X9 (Europa-Termin), Mona L05 (Europa Anfang 2027 angekündigt), G7.

## 2026-10-10 – Monatslauf (Rotationsdateien: renault-nissan-mitsubishi.js, hyundai-kia.js, toyota-lexus.js)

Im selben Zeitraum wie der Antriebsfilter-Eintrag unten; Teil A nur als Stichprobe zu den Rotationsmarken.

### Teil A – Neuigkeiten

- **Renault Megane E-Tech** (renault-nissan-mitsubishi.js): auf Modelljahr 2026 umgestellt – 67 kWh LFP, 160 kW, 300 Nm, bis 494 km WLTP, DC 165 kW, 15–80 % in ca. 24 min, 11 kW AC bidirektional (22 kW optional); Einstiegsversion EV40 entfällt, Alt-Variante EV60 (NMC, 468 km) ersetzt. Quellen: https://www.meinauto.de/news/2026/09/renault-megane-e-tech-erhaelt-update-neue-batterie-schnelleres-laden-und-mehr-reichweite , https://www.sparneuwagen.de/news/renault-bringt-neu-ueberarbeiteten-megane-e-tech-electric/
- **Hyundai IONIQ 3**: Zellchemie 42 kWh LFP / 61 kWh NMC, DC 119 bzw. 110 kW, 10–80 % in ca. 30 min (61 kWh). Quellen: https://www.angurten.de/is/technische-daten/Hyundai-Ioniq+3-108+kW+-+42+kWh-0-kW-0-PS-2311-20334.html , https://www.heidelberg24.de/ratgeber/kleine-nummer-grosser-wurf-fahrbericht-hyundai-ioniq-zr-94529185.html
- Hinweis zum IONIQ 3: Produktion in Izmit angelaufen. Quelle: https://www.elektroquatsch.de/artikel/hyundai-ioniq-3-produktion-tuerkei-izmit-oktober-2026

### Teil B – Prüfung (jeweils Stichproben)

- **Renault Twingo E-Tech**: AC-Ladeleistung 11 kW (vorher 6,6), Reichweite 262 km (Renault, vorher 263), Bruttokapazität 29 kWh, 10–80 % in ca. 30 min. Quellen: https://www.electrive.net/2026/01/06/renault-twingo-startet-in-deutschland-bei-21-590-euro/ , https://ev-database.org/de/pkw/3392/Renault-Twingo-E-Tech-275-kWh
- **Dacia Spring Electric 70 (2026)**: Reichweite 221 km (vorher 225). Quelle: https://www.inside-digital.de/e-autos/dacia-spring-electric-100-2026 , https://www.nextpit.de/e-autos/dacia-spring-electric-70-2026
- **Nissan Leaf 75 kWh**: Reichweite 624 km (Nissan-Korrektur, vorher 622). Quelle: https://insideevs.de/news/775435/nissan-leaf-daten-preise/
- **Kia EV2 Long Range**: Drehmoment 250 Nm, 10–80 % in 30 min ergänzt. Quelle: https://ev-database.org/de/pkw/3491/Kia-EV2-61-kWh
- **Toyota C-HR+**: Nettokapazitäten 54,0 / 72,0 kWh ergänzt. Quellen: https://ev-database.org/de/pkw/3393/Toyota-C-HRplus-577-kWh , https://insideevs.de/news/752424/toyota-chr-plus-elektroantrieb-daten/
- **Toyota bZ4X Touring**: Nettokapazität 71 kWh, 269 Nm (FWD) ergänzt. Quelle: https://ev-database.org/de/pkw/3400/Toyota-bZ4X-Touring-FWD-747-kWh

### Offene Punkte

- Alle drei Dateien nur stichprobenartig geprüft; ungeprüft sind u. a. Renault 5/4/Scenic/Kangoo/Clio/Captur-Hybride, Alpine, Nissan Micra/Ariya/e-Power, Mitsubishi, Hyundai Inster/Kona/IONIQ 5/6/9/NEXO/Hybride, Kia EV3–EV9/PV5/Niro/Hybride, Genesis, Toyota Urban Cruiser/Mirai/Hybride/Proace, Lexus RZ/UX/NX/RX/LBX sowie alle Garantiebedingungen.
- Widersprüchlich, daher nicht geändert: Kia EV2 61 kWh (61 kWh netto laut Bestand, ev-database 58 kWh nutzbar; Reichweite 448/453 km; DC 115/118 kW); Toyota C-HR+ 77 kWh Reichweite (600/607 km FWD, 525/505 km AWD); bZ4X Touring FWD (560 km Bestand vs. 591 km WLTP laut ev-database); Lexus ES (530 vs. 581 km, Batterie 77 brutto / 72 netto – Lexus-Preisliste war nicht lesbar); Dacia Spring AC-Ladeleistung (3,7 vs. 7 kW); Nissan Leaf Nettokapazität (52,9/75,1 kWh laut InsideEVs).
- Angekündigt, nicht eingetragen: Dacia Spring Electric 80 (27,5 kWh, laut ev-database ab November 2026, Werte geschätzt); Hyundai-Neuheiten der Paris Motor Show (12.–18.10.2026).
- Wie üblich Fachmedien statt Hersteller-Datenblättern als Hauptquelle (Hersteller-PDFs nicht lesbar).

## 2026-10-10 – Antriebsfilter und Referenzquellen

- **App**: Filter „Antrieb“ (Allradantrieb, Vorderachsantrieb, Hinterachsantrieb) ergänzt; er wirkt je Variante in Herstellerübersicht, Modelltabellen, Vergleichstabelle und CSV-Export. Bezeichnungen der Antriebsart entsprechend vereinheitlicht.
- **Quellen**: ev-database.org/de, vision-mobility.de und firstev.de/elektroautos-uebersicht/ als Referenzdatenbanken in SCHEMA.md, im Fuß der Webapp und in der Aktualisierungsroutine aufgenommen.
- **Leapmotor B05** (stellantis.js): Hinterachsantrieb, LFP, Cell-to-Chassis, AC 11 kW ergänzt. Quellen: https://www.elektroquatsch.de/artikel/leapmotor-b05-alle-infos-preise-und-reichweiten-2026 , https://www.autohled.cz/de/a/leapmotor/b05/leapmotor-b05-67-1-kwh-160kw-rwd-1225095
- **Mercedes EQS 400** (mercedes.js): Hinterachsantrieb und 505 Nm ergänzt. Quellen: https://de.motor1.com/news/792869/mercedes-eqs-facelift-daten-preise/ , https://evkx.net/en/models/mercedes/eqs/eqs_400/specifications/ – offen: WLTP-Reichweite 810 km (Bestand) vs. 817 km (race24.asia), bei Monatslauf gegen Mercedes prüfen.

## 2026-10-02 – Lauf 2 (Rotationsdateien: bmw-group.js, mercedes.js, stellantis.js)

Zweiter Lauf am selben Tag wie Wochenlauf 1; Teil A daher nur als Nachtrag zu den drei Rotationsdateien.

### Teil A – Neuigkeiten

- **BMW iX5 60 xDrive** (bmw-group.js): neu als `planned`, Bestellstart für 08.10.2026 angekündigt; 425 kW, 805 Nm, 141 kWh netto, 800 V, bis 845 km, DC 460 kW, AC 22 kW, 10–80 % in 23 min, hintere E-Maschine 242 kW Dauerleistung. Quellen: https://www.press.bmwgroup.com/switzerland/article/attachment/T0458909DE/651875 (BMW-Datenblatt 06/2026), https://www.sparneuwagen.de/news/bmw-ix5-erster-elektro-x5-ab-oktober-bestellbar/ , https://ev-database.org/de/pkw/3664/BMW-iX5-60-xDrive (Bruttokapazität 148 kWh)
- **BMW iX3 40 xDrive** (bmw-group.js): am 30.09.2026 im Konfigurator, 82,6 kWh, 621 km, 275 kW. Quelle: https://www.bmwblog.com/2026/09/30/2027-bmw-ix3-40-xdrive-revealed/
- **Mercedes VLE** (mercedes.js): `status: "planned"` entfernt; VLE 300 seit April, VLE 400 4MATIC seit September 2026 bestellbar. Quelle: https://www.electrive.net/2026/09/09/mercedes-vle-kostet-mit-allradantrieb-ab-78-500-euro/
- **Opel Corsa GSE** (stellantis.js): seit September 2026 bestellbar, 207 kW, 374 km. Quellen: https://www.media.stellantis.com/de-de/opel/press/start-frei-fuer-den-neuen-hot-hatch-opel-corsa-gse-ab-sofort-bestellbar , https://insideevs.de/news/794543/opel-corsa-gse-2026-daten/
- **Peugeot E-208 GTi** (stellantis.js): ab 09/2026, 207 kW, 345 Nm, bis 374 km. Quelle: https://www.peugeot.de/modelle/neuer-e-208-gti/technische-daten-abmessungen.html
- **Lancia Gamma** (stellantis.js): am 16.09.2026 vorgestellt, bleibt `planned` (Bestellstart offen); Batterien 73,7/97,2 kWh in den Hinweisen ergänzt. Quellen: https://insideevs.de/news/796953/neuer-lancia-gamma-2026-elektro/ , https://www.meinauto.de/news/2026/05/lancia-gamma-zeigt-sich-erstmals-italienisches-crossover-zunaechst-ohne-deutschland-start

### Teil B – Prüfung bmw-group.js

- **iX3 (Neue Klasse)**: iX3 40 (Heckantrieb, 235 kW, 500 Nm, 82,6 kWh, 635 km, DC 300 kW, 21 min) ergänzt; DC 400 kW/21 min nur noch beim 50 xDrive. Quellen: https://www.heise.de/news/BMW-iX3-40-Neues-Einstiegsmodell-mit-235-kW-und-635-km-Reichweite-11242385.html , https://www.electrive.net/2026/03/31/bmw-bringt-neue-ix3-version-mit-heckantrieb-ab-63-400-euro/
- **i3**: Verbrauch (14,3 bzw. 13,4 kWh/100 km), Hinweis auf bidirektionales Laden und i3 M60 xDrive (2027). Quelle: https://ecomento.de/2026/09/30/neuer-bmw-i3-zwei-elektroauto-versionen-zum-marktstart/
- **i7 → Facelift 2026**: alte Varianten (eDrive50, xDrive60, M70 mit 101,7 kWh) ersetzt durch 50 xDrive (335 kW, 660 Nm, 728 km), 60 xDrive (400 kW, 745 Nm, 727 km), M70 xDrive (500 kW, 686 km); 112,5 kWh netto mit Rundzellen der Neuen Klasse, weiterhin 400 V, DC 250 kW, 10–80 % in 29 min. Quellen: https://www.electrive.net/2026/04/22/bmw-bringt-neue-klasse-technologien-in-den-i7/ , https://www.bimmertoday.de/2026/04/22/bmw-i7-facelift-nur-728-km-wltp-im-elektro-7er-erste-m-sport-fotos/
- **750e / M760e xDrive (Facelift 2026)**: Reichweiten 82 bzw. 80 km, Systemleistung M760e 450 kW (vorher 420 kW); nicht belegte Verbrennerleistung des M760e entfernt. Quelle: https://www.bmw-syndikat.de/bmwsyndikatforum/bmw_news_blog_t408561_BMW_7er_G70_LCI_Technische_Daten_2026__i7__750e__M760e__740d___Reichweiten_im_Ueberblick_Automobil-_und_BMW_News-Blog.html
- **X5 50e / M60e xDrive (G65)** neu als `planned`: 26,5/29,48 kWh, 317 V, E-Maschine 145 kW/280 Nm bei 6000/min, Systemleistung 360 bzw. 450 kW, bis 102 bzw. 98 km; bisheriger X5 xDrive50e als G05 gekennzeichnet. Quelle: BMW-Datenblatt 06/2026 (siehe oben).
- **MINI Countryman E / SE ALL4**: seit März 2026 SiC-Inverter, 65,2 kWh netto, 501 bzw. 467 km (vorher 462/432 km); nicht mehr belegte Bruttokapazität entfernt. Quellen: https://www.press.bmwgroup.com/deutschland/article/attachment/T0455156DE/642988 , https://www.bimmertoday.de/2026/01/28/mini-countryman-e-u25-upgrade-hebt-elektro-reichweite-uber-500-kilometer/

### Teil B – Prüfung mercedes.js

- **CLA**: CLA 250 (71 kWh NMC, 200 kW, 674 km, DC 250 kW, 20 min) ergänzt; CLA 200 mit 335 Nm, 12,3 kWh/100 km, 20 min; CLA 350 4MATIC 771 km. Quellen: https://www.electrive.net/2026/02/13/mercedes-bringt-vierte-antriebsvariante-des-cla/ , https://www.electrive.net/2025/10/16/mit-lfp-batterie-bestellstart-fuer-die-basisversion-des-mercedes-cla/
- **GLB**: Drehmomente 335/515 Nm ergänzt. Quelle: https://www.inside-digital.de/e-autos/mercedes-glb-250plus-mit-eq-technologie-2026
- **GLC**: GLC 250 (260 kW, 85 kWh) und GLC 300 4MATIC (310 kW, 85 kWh, 613 km, DC 320 kW, 22 min) ergänzt, seit 09.06.2026 bestellbar; Marktstart auf 2025 korrigiert; GLC 400 mit 14,9 kWh/100 km. Quellen: https://www.electrive.net/2026/06/01/mercedes-erweitert-angebot-des-elektro-glc-um-zwei-varianten/ , https://mbpassion.de/2026/05/glc-250-und-300-4matic-varianten-ab-09-juni-2026-bestellbar/ , https://www.inside-digital.de/e-autos/mercedes-glc-400-4matic-eq
- **C-Klasse mit EQ Technologie** neu: C 400 4MATIC, 360 kW, 94/100 kWh, bis 762 km, DC 330 kW, seit Mai 2026 bestellbar. Quellen: https://mbpassion.de/2026/05/c-400-4matic-eq-startet-bei-67-71100-euro/ , https://firstev.de/mercedes/c/ , https://jesmb.de/33353/
- **EQS**: Limousine auf Modellpflege 2026 umgestellt (800 V, 122 kWh, DC 350 kW; EQS 400/450+/500 4MATIC/580 4MATIC, bis 926 km); EQS SUV als eigenes Modell mit bisheriger 400-V-Technik abgetrennt, die dort nicht belegten Reichweiten (stammten von der Limousine) entfernt. Quelle: https://www.electrive.net/2026/04/14/mercedes-spendiert-dem-eqs-ein-800-volt-system/
- **VLE**: Varianten VLE 300 (203 kW, Frontantrieb, 678 km) und VLE 400 4MATIC (310 kW, 654 km), 115 kWh NMC, DC 300 kW, 25 min. Quelle: siehe Teil A.

### Teil B – Prüfung stellantis.js

- **Peugeot E-308**: 58,3 kWh nutzbar, 450 km, 270 Nm, V2L (vorher 54-kWh-Variante). Quellen: https://www.peugeot.de/modelle/neuer-308/elektro.html , https://www.inside-digital.de/e-autos/peugeot-e-308-2026
- **Opel Astra Electric**: Facelift 2026 mit 58 kWh, 454 km, 10–80 % in 32 min, V2L. Quelle: https://ecomento.de/2025/12/10/opel-astra-ab-2026-mit-neuem-gesicht-und-mehr-e-auto-reichweite/
- **Jeep Compass**: 73,7 kWh/500 km, 96,3 kWh/674 km (vorher 650 km), 4xe mit 96,1/103 kWh und 606 km (vorher 600 km). Quellen: https://www.jeep.de/neuer-jeep-compass/4xe-elektro/technische-details , https://www.elektroquatsch.de/artikel/jeep-compass-elektro-2026-drei-versionen-preise-276kw-674km
- **Citroën ë-C5 Aircross**: 520/680 km bestätigt, Long Range inzwischen bestellbar – keine Änderung. Quelle: https://insideevs.de/news/757927/citroen-e-c5-aircross-vorgestellt/
- **Leapmotor B05**: `planned` entfernt (seit Ende April 2026 bestellbar); 160 kW, 240 Nm, 56,2 kWh/401 km und 67,1 kWh/482 km. Quelle: https://www.electrive.net/2026/04/28/leapmotor-b05-ist-in-europa-ab-26-900-euro-bestellbar/
- **Leapmotor B10 Hybrid EV** (REEV) neu: 160 kW/240 Nm, 18,8 kWh, 86 km elektrisch, Generator 50 kW, AC 6,6 kW, DC 46 kW. Quellen: https://www.electrive.net/2026/04/29/leapmotor-b10-als-range-extender-ab-32-400-euro-bestellbar/ , https://ecomento.de/2026/04/30/leapmotor-b10-hybrid-ev-ab-32400-euro-bestellbar/
- **Leapmotor B03X** neu: 39,8 kWh/292 km und 53,0 kWh/382 km (LFP), Frontantrieb, AC 11 kW, seit 01.07.2026 bestellbar. Quellen: https://www.electrive.net/2026/07/07/leapmotor-ruft-fuer-b03x-ab-24-900-euro-auf/ , https://www.media.stellantis.com/de-de/leapmotor/press/bestellstart-leapmotor-b03x-einfach-cleveres-auto-setzt-neue-massstaebe-im-segment-der-urbanen-crossover-modelle

### Offene Punkte

- Alle drei Dateien nur teilweise geprüft. Weiterhin ungeprüftes Modellwissen: **BMW** iX1/iX2, i4, i5, iX, 2er/X1-, 3er-, 5er-, X3-Plug-in-Hybride, M5, XM, MINI Cooper/Aceman, Rolls-Royce Spectre, Garantiebedingungen; **Mercedes** EQA/EQB, EQE, EQS SUV, G 580, EQV, EQT, alle Plug-in-Hybride, AMG E Performance, Garantiebedingungen; **Stellantis** Citroën ë-C3/ë-C4, DS, Fiat, Abarth, Alfa Romeo, Maserati, Hochdachkombis/Vans, Plug-in-Hybride, Leapmotor T03/C10, Garantiebedingungen.
- Widersprüchliche Angaben, daher weggelassen: Batterie BMW i3 40 xDrive (82,6/82,8 kWh); Drehmoment i7 M70 (1015/1100 Nm); DC-Leistung und Drehmoment iX3 40 xDrive; Reichweite Mercedes GLC 250 (617/665 km) und EQS 580 4MATIC; Ladezeit GLC 400 (22/23 min); Leistung und DC-Leistung Leapmotor B03X Life (130/135 kW, 100/110 kW); netto/brutto bei Leapmotor B10 Hybrid EV und B03X sowie Opel Astra Electric (58 kWh) unklar.
- Mercedes GLB: Die eingetragenen Reichweiten 631/614 km sind nicht bestätigt – Fachportale nennen 542/521 km; gegen die Mercedes-Preisliste prüfen. Mercedes C 400 4MATIC: Reichweite 762 km ist der Bestwert (Spanne 592–762 km).
- Leapmotor B10 Hybrid EV: elektrische Reichweite 86 km laut Fachmedien zum Bestellstart, die frühere Stellantis-Pressemitteilung nannte 80 km.
- Stellantis e-CMP-Modelle: Die Ladezeit 27 min ist als 10–80 % eingetragen, Peugeot nennt beim E-208 GTi 27 min für 20–80 % – für alle e-CMP-Modelle prüfen.
- Reichweiten der EQS Limousine und des i7 sind Bestwerte der jeweiligen Spanne; Varianten und Angaben des BMW iX1/iX2 nach der Technikpflege 2026 (SiC-Inverter wie beim Countryman?) noch prüfen.
- Angekündigt und noch nicht eingetragen: Mercedes GLC 300+ und Basis-GLC (Ende 2026), C 300 4MATIC, BMW i3 M60 xDrive (2027), Peugeot 208 auf STLA Small, Neuheiten des Pariser Autosalons (12.–18.10.2026).
- Die offenen Punkte aus Wochenlauf 1 (u. a. Mazda 6e 78 kWh, Geely E2, Renault Megane/Scenic, MG IM5/IM6, Smart #2) gelten weiter.
- Mehrere Angaben stammen aus Fachmedien statt aus Hersteller-Datenblättern (Mercedes- und Stellantis-Presseseiten waren nicht abrufbar).

## 2026-10-02 – Wochenlauf 1 (Rotationsdatei: vw-konzern.js)

### Teil A – Neuigkeiten

- **BMW i3 (Neue Klasse)** (bmw-group.js): `status: "planned"` entfernt, seit 30.09.2026 bestellbar; Varianten 40 xDrive (275 kW, 710 km) und 50 xDrive (345 kW, 912 km, 108,7 kWh) ergänzt. Quelle: https://www.bmwgroup.com/de/news/allgemein/2026/3er-reihe.html
- **Hyundai IONIQ 3** (hyundai-kia.js): `status: "planned"` entfernt, bestellbar seit Anfang September 2026; Varianten 42 kWh (108 kW, 344 km) und 61 kWh (99 kW, 497 km). Quelle: https://www.electrive.net/2026/09/02/ioniq-3-startet-bei-28-950-euro/
- **Range Rover Sport Electric** (sonstige-exoten.js): neu, bestellbar seit 01.10.2026; EV450 (331 kW) und EV550 (405 kW), 850 Nm, 609 km, 10–80 % in 22 min. Quelle: https://www.goingelectric.de/2026/10/01/news/range-rover-sport-electric-405-kw-609-km-ab-120-400-euro/
- **Škoda Epiq 40** bestellbar seit 17.09.2026, Epiq 35 für Oktober angekündigt (siehe Teil B). Quelle: https://automobilsalon-bellemann.de/news/skoda-epiq-bestellstart-2026/
- **VW ID.3 GTI** am 16.09.2026 vorgestellt (240 kW, 545 Nm, 79 kWh, 601 km, DC 183 kW, 10–80 % in 29 min; Vorverkauf ab Anfang 2027) – als Variante des ID.3 Neo eingetragen. Quelle: https://www.volkswagen-newsroom.com/en/press-releases/world-premiere-of-the-all-new-electric-id3__gti-most-powerful-model-in-five-decades-of-gti-history-20699
- **VW ID. Tiguan** als angekündigtes Modell (`planned`) angelegt, löst im Frühjahr 2027 ID.4/ID.5 ab; ID.4/ID.5 mit Auslaufhinweis versehen (noch nicht entfernt). Quelle: https://www.autobild.de/artikel/vw-id.tiguan-2026-schon-gefahren-28823001.html
- **Audi A2 e-tron** neu angelegt (bestellbar seit 10.09.2026). Quellen: https://www.heise.de/news/Elektroauto-Audi-A2-e-tron-Weltpremiere-des-Effizienzmodells-11436465.html , https://firstev.de/audi/a2-e-tron/a2-e-tron-technische-daten/ , https://www.autoscout24.de/informieren/news/audi-a2-e-tron-technische-daten-reichweite-preis/

### Teil B – Prüfung vw-konzern.js

- **VW ID.3 → ID.3 Neo**: alte Varianten (Pure/Pro/Pro S/GTX, eingestellt mit dem Modellwechsel im April 2026) durch 50 kWh LFP/125 kW, 58 kWh LFP/140 kW, 79 kWh NMC/170 kW ersetzt; Motor APP350 (350 Nm), DC 105 bzw. 183 kW. Quelle: https://www.electrive.net/2026/04/15/weltpremiere-des-vw-id-3-neo-mehr-als-nur-ein-facelift/
- **VW ID. Polo**: Reichweiten 329 km (37 kWh) und 454 km (52 kWh), DC 90/105 kW (vorher 130 kW), 10–80 % in 23/24 min, 290 Nm, 99-kW-Version und GTI (166 kW, 424 km) ergänzt, V2L 3,6 kW. Quellen: https://www.volkswagen-newsroom.com/en/at-a-glance-id-polo-20359 , https://www.volkswagen-newsroom.com/en/press-releases/100-per-cent-electric-100-per-cent-gti-volkswagen-presents-the-allnew-electric-id-polo-gti-20375
- **VW ID. Cross**: `status: "planned"` entfernt (seit Juli 2026 bestellbar); 155 kW/52 kWh mit 427 km, DC 105 kW, 24 min; 37-kWh-Versionen ergänzt. Quelle: https://www.electrive.net/2026/07/23/vw-id-cross-startet-zunaechst-ab-34-025-euro/
- **VW T-Roc / Golf Hybrid (Vollhybrid)** neu als `planned` (verfügbar ab Q4 2026): seriell-parallel, 1,6 kWh NMC, EM2 125 kW, Systemleistung 100/125 kW. Quellen: https://www.volkswagen-newsroom.com/en/the-new-t-roc-international-media-drive-19983/drive-systems-19984 , https://www.auto-motor-und-sport.de/tech-zukunft/alternative-antriebe/neues-vollhybrid-system-vw-golf-und-t-roc-2026/
- **VW Garantie** bestätigt (2 Jahre; HV-Batterie 8 Jahre/160.000 km, 70 %), keine Änderung. Quelle: https://www.volkswagen.de/idhub/content/dam/onehub_pkw/importers/de/fs/2026-01_Neuwagengarantie-Bedingungen_der_Volkswagen_AG_im_Markt_Deutschland.pdf
- **Audi Q4 e-tron**: auf Facelift 2026 umgestellt (bidirektional V2L/V2H, DC 160/185 kW, 578 km mit 82 kWh und Heckantrieb, 27 min beim quattro performance); nicht belegte alte Reichweiten und Ladeleistungen entfernt. Quelle: https://www.carwow.de/audi/q4-e-tron/auto-news/5627/audi-q4-e-tron-facelift-2026-technische-daten-bilder
- **Audi RS 5** (PHEV) neu: 2.9 V6 Biturbo 375 kW + E-Maschine 130 kW/460 Nm, System 470 kW, 25,9/22 kWh, 84 km. Quelle: https://www.meinauto.de/news/2026/02/audi-rs5-unter-strom-hochleistungs-hybrid-mit-639-ps
- **Škoda Epiq**: `planned` entfernt; Varianten 35/40/55 mit 38,5 kWh LFP (37 netto) bzw. 55 kWh NMC (51,7 netto), 441 km und DC 105 kW/24 min beim 55. Quellen: https://automobilsalon-bellemann.de/news/skoda-epiq-bestellstart-2026/ , https://ev-database.org/de/pkw/3622/Skoda-Epiq-55
- **Škoda Peaq**: `planned` entfernt; Varianten 60 (150 kW, 59/63 kWh, 456 km), 90 (210 kW, 86/91 kWh, 642 km), 90x (218 kW, 609 km). Quelle: https://www.skoda-auto.de/modelle/peaq/peaq
- **Cupra Born**: auf Facelift 2026 umgestellt (58 kWh LFP/140 kW/420 km, 79 kWh/170 kW/600 km, VZ 240 kW); alte Varianten entfernt. Quelle: https://www.heise.de/news/Vorstellung-Cupra-Born-Facelift-Vorgriff-auf-den-ueberarbeiteten-VW-ID-3-11200506.html
- **Cupra Raval**: vier Varianten (85/99/155/166 kW), Reichweiten 328/446/387 km, Ladezeiten 23/24 min; nicht belegte DC 130 kW entfernt. Quellen: https://www.cupraofficial.at/raval/raval-technische-daten , https://ev-database.org/de/pkw/3510/CUPRA-Raval-VZ
- **Porsche Cayenne Electric**: Cayenne S Electric ergänzt (400 kW, mit Overboost 490 kW, 653 km), Batterieaufbau (6 Module, 192 Zellen). Quelle: https://newsroom.porsche.com/en/2026/products/porsche-the-new-cayenne-s-electric-41864.html

### Offene Punkte

- vw-konzern.js nicht vollständig geprüft: MQB-/PPC-/MLB-Plug-in-Hybride, ID.7, ID. Buzz, ID.4/ID.5, Audi Q6/A6/e-tron GT, Porsche Taycan/Macan/Hybride, Bentley, Lamborghini sind weiterhin ungeprüftes Modellwissen.
- Widersprüchliche Angaben, daher weggelassen: Reichweite Audi A2 e-tron 170 kW (646–649 km, vorläufig); DC-Leistung Cupra Born 79 kWh (165/185 kW) und Škoda Epiq 35/40 (50/88/90 kW); Ladezeit ID. Cross 37 kWh; Reichweite BMW i3 50 xDrive (912 km laut BMW Group, anderswo 900/916 km).
- Audi Q4 e-tron: Variantennamen und Einzelreichweiten nach dem Facelift noch gegen die Audi-Preisliste prüfen.
- Noch nicht eingetragen (beim Lauf der jeweiligen Datei prüfen): BMW iX5 60 xDrive (Bestellstart Oktober 2026 erwartet), Mazda 6e 78 kWh, Geely E2, Renault Megane/Scenic mit neuen Batterien, MG IM5/IM6-Varianten, Smart #2 und weitere Premieren der Paris Motor Show (12.–18.10.2026).
- Mehrere Angaben stammen aus Fachmedien statt aus Hersteller-Datenblättern (Pressemappen teils nicht abrufbar).

## 2026-10-02 – Erstbefüllung

- 71 Marken, 336 Modelle, 591 Varianten angelegt.
- Quelle: Modellwissen des Assistenten (Stand Mitte 2026), nicht einzeln gegen Herstellerangaben geprüft.
- Bekannte Lücken: Dauerleistung (30 min), max. Drehzahl, Übersetzung und Motorhersteller sind nur bei einem Teil der Modelle gefüllt; Garantieangaben sind marktabhängig formuliert.
