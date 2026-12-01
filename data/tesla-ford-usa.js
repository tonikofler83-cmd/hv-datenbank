// US-Hersteller: Tesla, Ford, Cadillac, Lucid
(function () {
const TESLA = "Eigenentwickelte Antriebseinheiten: Hinterachse PSM (IPM-SynRM, SiC-Inverter), Frontmotor bei Allrad als ASM. Batterie als Strukturbauteil im Unterboden, Oktoventil-Wärmepumpe. Europa-Fahrzeuge aus Grünheide (Model Y) bzw. Shanghai (Model 3).";

EVDB.brand({
  id: "tesla", name: "Tesla", country: "USA", group: "Tesla, Inc.",
  warranty: { vehicle: "4 Jahre / 80.000 km", hv: "Batterie und Antriebseinheit: 8 Jahre / 160.000 km (Hinterradantrieb) bzw. 192.000 km (Long Range / Performance), Model S/X 240.000 km; mind. 70 % Kapazität", rust: "12 Jahre" },
  models: [
    { name: "Model 3", type: "BEV", seg: "Mittelklasse", since: 2019, arch: "400 V", notes: TESLA,
      d: { motor: "PSM", motorMaker: "Tesla", ratio: "9 : 1", ac: 11 },
      variants: [
        { name: "Hinterradantrieb", price: 37970, net: 60, gross: 64, v: 340, chem: "LFP", cellMaker: "CATL", range: 572, layout: "RWD", kw: 208, nm: 420, dc: 175, t: 24 },
        { name: "Long Range Hinterradantrieb", price: 45970, net: 75, gross: 79, v: 355, chem: "NMC", cellMaker: "LG Energy Solution", range: 702, layout: "RWD", kw: 235, nm: 450, dc: 250, t: 28 },
        { name: "Long Range Allrad", price: 50970, net: 75, gross: 79, v: 355, chem: "NMC", cellMaker: "LG Energy Solution", range: 660, layout: "AWD", kw: 366, nm: 493, motor: "PSM + ASM", dc: 250, t: 27 },
        { name: "Performance", price: 59470, net: 75, gross: 79, v: 355, chem: "NMC", cellMaker: "LG Energy Solution", range: 528, layout: "AWD", kw: 338, nm: 723, motor: "PSM + ASM", dc: 250, t: 28 }
      ] },
    { name: "Model Y (Überarbeitung 2025)", type: "BEV", seg: "Mittelklasse-SUV", since: 2021, arch: "400 V", notes: TESLA,
      d: { motor: "PSM", motorMaker: "Tesla", ratio: "9 : 1", ac: 11 },
      variants: [
        { name: "Hinterradantrieb", net: 60, v: 340, chem: "LFP", cellMaker: "CATL / BYD", range: 500, layout: "RWD", kw: 220, dc: 175 },
        { name: "Standard Hinterradantrieb (60 kWh)", price: 40970, net: 60, gross: 64, chem: "LFP", range: 534, cons: 13.1, layout: "RWD", kw: 227, dc: 175, t: 24 },
        { name: "Standard Long Range Hinterradantrieb (75 kWh)", price: 46990, net: 75, range: 657, cons: 12.7, layout: "RWD", kw: 220, dc: 250 },
        { name: "Long Range Hinterradantrieb", price: 51970, net: 75, v: 355, chem: "NMC", cellMaker: "LG Energy Solution", range: 622, layout: "RWD", kw: 250, dc: 250 },
        { name: "Long Range Allrad", price: 54970, net: 75, v: 355, chem: "NMC", cellMaker: "LG Energy Solution", range: 586, layout: "AWD", kw: 378, nm: 493, motor: "PSM + ASM", dc: 250, t: 27 },
        { name: "Performance", price: 63970, net: 79, gross: 82, chem: "NMC", cellMaker: "LG Energy Solution", range: 580, layout: "AWD", kw: 343, nm: 741, motor: "PSM + ASM", dc: 250 }
      ] }
  ]
});

const MEBF = "Basis ist der Modulare E-Antriebs-Baukasten (MEB) von Volkswagen; gebaut in Köln.";
EVDB.brand({
  id: "ford", name: "Ford", country: "USA", group: "Ford Motor Company",
  warranty: { vehicle: "2 Jahre ohne km-Begrenzung (Ford Protect bis 7 Jahre optional)", hv: "8 Jahre / 160.000 km auf HV-Komponenten (Batterie mind. 70 %)", rust: "12 Jahre" },
  models: [
    { name: "Puma Gen-E", type: "BEV", seg: "Kleinwagen-SUV", platform: "Global B (BEV-Umbau)", since: 2025, arch: "400 V", notes: "Antriebseinheit aus Halewood (UK), gebaut in Craiova (Rumänien).",
      variants: [{ name: "Gen-E", price: 36900, net: 46.8, gross: 53, chem: "NMC", cellMaker: "SK On", range: 376, layout: "FWD", kw: 124, nm: 290, motor: "PSM", motorMaker: "Ford (Halewood)", ac: 11, dc: 100, t: 26 }] },
    { name: "Explorer (Elektro) / Capri", type: "BEV", seg: "Kompakt-SUV / SUV-Coupé", platform: "MEB (Volkswagen)", since: 2024, arch: "400 V", notes: MEBF,
      d: { chem: "NMC", motor: "PSM", ac: 11 },
      variants: [
        { name: "Explorer Standard Range RWD (58 kWh LFP)", price: 39900, net: 58, chem: "LFP", range: 444, layout: "RWD", kw: 140, nm: 350, dc: 110, t: 28 },
        { name: "Explorer Extended Range RWD (79 kWh)", price: 48900, net: 79, gross: 84, range: 602, layout: "RWD", kw: 210, kwCont: 89, nm: 545, motorMaker: "VW Kassel, APP550", dc: 183, t: 29 },
        { name: "Explorer Extended Range AWD (79 kWh)", price: 52900, net: 79, range: 566, layout: "AWD", kw: 250, nm: 545, motor: "PSM + ASM", dc: 185, t: 26 }
      ] },
    { name: "Mustang Mach-E", type: "BEV", seg: "Mittelklasse-SUV", platform: "GE1", since: 2021, arch: "400 V", notes: "Gebaut in Cuautitlán (Mexiko). Standard-Range seit 2023 mit LFP.",
      d: { motor: "PSM", ac: 11 },
      variants: [
        { name: "Standard Range RWD", price: 56500, net: 73, chem: "LFP", cellMaker: "CATL", range: 470, layout: "RWD", kw: 198, nm: 430, dc: 115 },
        { name: "Extended Range RWD", price: 59200, net: 88, chem: "NMC", cellMaker: "LG Energy Solution", range: 600, layout: "RWD", kw: 216, nm: 430, dc: 150 },
        { name: "GT (AWD)", price: 78000, net: 88, chem: "NMC", cellMaker: "LG Energy Solution", range: 515, layout: "AWD", kw: 358, nm: 950, dc: 150 }
      ] },
    { name: "E-Tourneo Courier / E-Tourneo Custom", type: "BEV", seg: "Hochdachkombi / Van", since: 2024, arch: "400 V",
      variants: [
        { name: "E-Tourneo Courier", price: 36830, net: 43, chem: "NMC", range: 320, layout: "FWD", kw: 100, kwCont: 52, nm: 290, motor: "PSM", ac: 11, dc: 100, t: 23 },
        { name: "E-Tourneo Custom 160 kW", net: 64, chem: "NMC", range: 325, layout: "RWD", kw: 160, nm: 415, motor: "PSM", ac: 11, dc: 125 }
      ] },
    { name: "Kuga Hybrid / Plug-in-Hybrid", type: "PHEV", seg: "Kompakt-SUV", platform: "C2", since: 2020, arch: "400 V",
      hybrid: "leistungsverzweigt (Power-Split, e-CVT mit Planetengetriebe, Ford HF45)",
      d: { chem: "NMC", motor: "PSM", ice: "2.5 Vierzylinder (Atkinson)", gearbox: "e-CVT (Planetengetriebe)" },
      variants: [
        { name: "2.5 FHEV", type: "HEV", gross: 1.1, layout: "FWD", sysKw: 132 },
        { name: "2.5 PHEV", price: 45500, gross: 14.4, range: 69, layout: "FWD", kw: 97, sysKw: 179, ac: 3.6 }
      ] },
    { name: "Ranger Plug-in-Hybrid", type: "PHEV", seg: "Pick-up", platform: "T6", since: 2025, arch: "400 V", hybrid: "parallel (P2): E-Maschine im 10-Gang-Automatikgetriebe, mechanischer Allrad mit Untersetzung",
      notes: "Pro Power Onboard: bis 6,9 kW Wechselstrom an Bordsteckdosen (V2L).",
      variants: [{ name: "2.3 EcoBoost PHEV", price: 53181, net: 11.8, chem: "NMC", range: 43, layout: "AWD", kw: 75, motor: "PSM", ice: "2.3 Vierzylinder-Turbo", sysKw: 207, gearbox: "10-Gang-Automatik (Modular Hybrid)", ac: 3.5 }] }
  ]
});

EVDB.brand({
  id: "cadillac", name: "Cadillac", country: "USA", group: "General Motors",
  warranty: { vehicle: "k. A. (marktabhängig)", hv: "8 Jahre / 160.000 km" },
  note: "Direktvertrieb in ausgewählten Märkten (u. a. Schweiz, Deutschland, Frankreich, Schweden).",
  models: [
    { name: "Lyriq", type: "BEV", seg: "Oberklasse-SUV", platform: "BEV3 (Ultium)", since: 2023, arch: "400 V", notes: "Ultium-Batterie mit großformatigen Pouchzellen (NCMA) und drahtlosem Batteriemanagement.",
      d: { net: 102, chem: "NCMA", cellMaker: "Ultium Cells (GM / LG Energy Solution)", layout: "AWD", motor: "PSM", ac: 11, dc: 190 },
      variants: [{ name: "Lyriq AWD", range: 530, kw: 388, nm: 610 }, { name: "Lyriq-V", range: 460, kw: 458, nm: 880 }] },
    { name: "Optiq", type: "BEV", seg: "Mittelklasse-SUV", platform: "BEV3 (Ultium)", since: 2025, arch: "400 V",
      variants: [{ name: "Optiq AWD", price: 65000, net: 85, chem: "NCMA", range: 425, layout: "AWD", kw: 224, nm: 480, motor: "PSM", ac: 11, dc: 150 }] },
    { name: "Vistiq", type: "BEV", seg: "Oberklasse-SUV (3 Sitzreihen)", platform: "BEV3 (Ultium)", since: 2025, arch: "400 V",
      variants: [{ name: "Vistiq AWD", price: 99640, net: 102, chem: "NCMA", range: 460, layout: "AWD", kw: 459, nm: 880, motor: "PSM", ac: 11, dc: 190 }] }
  ]
});

EVDB.brand({
  id: "lucid", name: "Lucid", country: "USA", group: "Lucid Group (Mehrheitseigner PIF, Saudi-Arabien)",
  warranty: { vehicle: "4 Jahre / 80.000 km", hv: "8 Jahre / 160.000 km (mind. 70 % Kapazität)" },
  models: [
    { name: "Air", type: "BEV", seg: "Luxuslimousine", platform: "LEAP", since: 2022, arch: "900 V",
      notes: "Systemspannung über 900 V (Grand Touring, 22 Module); kleinere Batterien mit entsprechend weniger Modulen und niedrigerer Spannung. Extrem kompakte Antriebseinheit (ca. 74 kg) mit bis zu 20.000/min, „Wunderbox“ als Boost-Lader für 400-/500-V-Säulen, bidirektional vorbereitet.",
      d: { chem: "NMC", cellMaker: "Samsung SDI / LG Energy Solution / Panasonic (Rundzelle 2170)", motor: "PSM", motorMaker: "Lucid", rpm: 20000, ac: 22 },
      variants: [
        { name: "Pure (RWD)", net: 84, range: 747, layout: "RWD", kw: 325, nm: 550, dc: 210 },
        { name: "Touring", net: 92, range: 725, layout: "AWD", kw: 462, nm: 1200, dc: 250 },
        { name: "Grand Touring", net: 117, v: 924, range: 960, layout: "AWD", kw: 611, nm: 1200, dc: 300 },
        { name: "Sapphire (3 Motoren)", net: 118, v: 924, range: 687, layout: "AWD", kw: 920, nm: 1940, dc: 300 }
      ] },
    { name: "Gravity", type: "BEV", seg: "Luxus-SUV (bis 7 Sitze)", platform: "LEAP", since: 2026, arch: "900 V", notes: "Europa-Auslieferungen 2026 gestartet bzw. angekündigt.",
      variants: [
        { name: "Touring", price: 94900, range: 545, layout: "AWD", kw: 418, motor: "PSM", motorMaker: "Lucid" },
        { name: "Grand Touring", price: 119900, net: 123, v: 926, chem: "NMC", cellMaker: "Panasonic (Rundzelle 2170)", range: 748, layout: "AWD", kw: 618, nm: 1232, motor: "PSM", motorMaker: "Lucid", ac: 22, dc: 400 }
      ] }
  ]
});
})();
