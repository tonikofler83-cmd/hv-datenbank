// Hyundai Motor Group: Hyundai, Kia, Genesis
(function () {
const EGMP = "E-GMP (800 V): Laden an 400-V-Säulen über die Motorwicklungen und den Inverter als Hochsetzsteller (kein separater Booster), SiC-Halbleiter im Heckinverter, V2L bis 3,6 kW, Batterie mit Pouchzellen in Standardmodulen, abkoppelbarer Frontmotor bei Allrad.";
const EGMP400 = "E-GMP-Ableitung mit 400 V und Frontantrieb; V2L bis 3,6 kW.";
const TMED = "parallel (P2, TMED): E-Maschine zwischen Trennkupplung und Getriebe, zusätzlicher Hochvolt-Startergenerator";
const E8 = { chem: "NMC", cellMaker: "SK On", motor: "PSM", motorMaker: "Hyundai Mobis", rpm: 15000, ac: 11, t: 18 };
const hev16t = (kwSys, layout) => ({ name: "Hybrid 1.6 T-GDI", type: "HEV", gross: 1.49, v: 270, chem: "Li-Ion-Polymer", layout: layout || "FWD", kw: 48, nm: 264, motor: "PSM", ice: "1.6 T-GDI, 132 kW", sysKw: kwSys, gearbox: "6-Gang-Automatik" });
const phev16t = (range, kwSys) => ({ name: "Plug-in-Hybrid 1.6 T-GDI 4WD", gross: 13.8, v: 360, chem: "Li-Ion-Polymer", range, layout: "AWD", kw: 72, nm: 304, motor: "PSM", ice: "1.6 T-GDI, 118–132 kW", sysKw: kwSys, gearbox: "6-Gang-Automatik", ac: 7.2 });

EVDB.brand({
  id: "hyundai", name: "Hyundai", country: "Südkorea", group: "Hyundai Motor Group",
  warranty: { vehicle: "5 Jahre ohne km-Begrenzung", hv: "8 Jahre / 160.000 km (mind. 70 % Kapazität)", rust: "12 Jahre" },
  models: [
    { name: "Inster", type: "BEV", seg: "Kleinstwagen", platform: "K1 (BEV-Ableitung)", since: 2024, arch: "400 V",
      d: { chem: "NMC", layout: "FWD", motor: "PSM", ac: 11, dc: 85, t: 30 },
      variants: [{ name: "42 kWh", price: 24650, net: 39, gross: 42, v: 266, range: 327, kw: 71, nm: 147, dc: 73 }, { name: "49 kWh", price: 26150, net: 46, gross: 49, v: 310, range: 370, kw: 85, nm: 147 }] },
    { name: "Kona Elektro", type: "BEV", seg: "Kleinwagen-SUV", platform: "K3", since: 2023, arch: "400 V", notes: "Für Europa in Nošovice (Tschechien) gebaut.",
      d: { chem: "NMC", layout: "FWD", motor: "PSM", ac: 11, t: 38.5 },
      variants: [{ name: "48,4 kWh", price: 38340, net: 48.4, v: 269, range: 380, kw: 99, nm: 255, dc: 74 }, { name: "65,4 kWh", price: 41340, net: 65.4, v: 358, range: 510, kw: 150, nm: 255, dc: 94 }] },
    { name: "IONIQ 5 / IONIQ 5 N", type: "BEV", seg: "Kompakt-Crossover", platform: "E-GMP", since: 2021, arch: "800 V", notes: EGMP, d: E8,
      variants: [
        { name: "63 kWh RWD", price: 45750, net: 63, v: 522, range: 440, layout: "RWD", kw: 125, nm: 350, dc: 195 },
        { name: "84 kWh RWD", price: 54100, net: 84, v: 697, range: 570, layout: "RWD", kw: 168, nm: 350, ratio: "10,65 : 1", dc: 260 },
        { name: "84 kWh AWD", price: 61650, net: 84, v: 697, range: 546, layout: "AWD", kw: 239, nm: 605, dc: 260 },
        { name: "IONIQ 5 N", price: 76500, net: 84, v: 697, range: 448, layout: "AWD", kw: 478, nm: 770, rpm: 21000, dc: 260 }
      ] },
    { name: "IONIQ 6 / IONIQ 6 N", type: "BEV", seg: "Mittelklasse-Limousine", platform: "E-GMP", since: 2022, arch: "800 V", notes: EGMP + " Facelift 2025 mit 63/84 kWh. IONIQ 6 N: 448 kW / 740 Nm, mit N Grin Boost 478 kW / 770 Nm.", d: E8,
      variants: [
        { name: "63 kWh RWD", price: 45750, net: 63, v: 522, range: 521, layout: "RWD", kw: 125, nm: 350, dc: 195 },
        { name: "84 kWh RWD", price: 55600, net: 84, v: 697, range: 680, layout: "RWD", kw: 168, nm: 350, dc: 260 },
        { name: "84 kWh AWD", price: 61650, net: 84, v: 697, range: 650, layout: "AWD", kw: 239, nm: 605, dc: 260 },
        { name: "IONIQ 6 N", price: 76500, net: 84, v: 697, range: 487, cons: 18.7, layout: "AWD", kw: 478, nm: 770, rpm: 21000, dc: 260 }
      ] },
    { name: "IONIQ 9", type: "BEV", seg: "Oberklasse-SUV (7-Sitzer)", platform: "E-GMP", since: 2025, arch: "800 V", notes: EGMP,
      d: Object.assign({}, E8, { net: 110.3, dc: 233, t: 24 }),
      variants: [
        { name: "RWD", price: 70850, range: 620, layout: "RWD", kw: 160, nm: 350 },
        { name: "AWD", price: 82850, range: 606, layout: "AWD", kw: 226, nm: 605 },
        { name: "AWD Performance", price: 88100, range: 600, layout: "AWD", kw: 315, nm: 700 }
      ] },
    { name: "IONIQ 3", type: "BEV", seg: "Kompaktklasse", platform: "E-GMP (400 V)", since: 2026, arch: "400 V",
      notes: "Serienversion der Studie Concept Three, Fertigung in der Türkei seit August 2026. In Deutschland seit Anfang September 2026 bestellbar (ab 28.950 €). DC-Laden je nach Version bis 110–119 kW, 10–80 % in 29–30 min; AC 11 kW (große Batterie optional 22 kW).",
      d: { layout: "FWD", ac: 11 },
      variants: [{ name: "42 kWh", price: 28950, net: 42, chem: "LFP", range: 344, kw: 108, dc: 119 }, { name: "61 kWh", price: 32950, gross: 61, chem: "NMC", range: 497, kw: 99, nm: 250, dc: 110, t: 30 }] },
    { name: "STARIA Elektro", type: "BEV", seg: "Van (bis 9 Sitze)", since: 2026, arch: "800 V",
      notes: "Bestellbar seit 03.09.2026 (ab 57.450 €). 800-V-Architektur, V2L (Adapter je nach Ausstattung). Parallel als Nutzfahrzeug STARIA Cargo Elektro (WLTP 450 km).",
      variants: [{ name: "84 kWh FWD", price: 57450, net: 80, gross: 84, chem: "NMC", pack: "Pouchzellen", range: 430, cons: 21.8, layout: "FWD", kw: 160, nm: 350, ac: 11, dc: 256, t: 20 }] },
    { name: "NEXO (2. Generation)", type: "FCEV", seg: "Mittelklasse-SUV", since: 2025, arch: "400 V",
      hybrid: "Brennstoffzellen-Hybrid: PEM-Stack lädt Pufferbatterie und versorgt E-Maschine; drei 700-bar-Tanks (6,69 kg H₂)",
      variants: [{ name: "NEXO", price: 69900, gross: 2.64, chem: "Li-Ion", range: 826, layout: "FWD", kw: 150, nm: 350, motor: "PSM", ice: "PEM-Brennstoffzelle, 110 kW (brutto)", port: "H₂ 700 bar (SAE J2601)" }] },
    { name: "Kona Hybrid", type: "HEV", seg: "Kleinwagen-SUV", platform: "K3", since: 2023, arch: "240 V", hybrid: TMED,
      variants: [{ name: "Hybrid 1.6 GDI", price: 33450, gross: 1.32, v: 240, chem: "Li-Ion-Polymer", layout: "FWD", kw: 32, nm: 170, motor: "PSM", ice: "1.6 GDI Sauger, 77 kW", sysKw: 102, gearbox: "6-Gang-DKG" }] },
    { name: "Tucson Hybrid / Plug-in-Hybrid", type: "PHEV", seg: "Kompakt-SUV", platform: "N3", since: 2021, arch: "400 V", hybrid: TMED, notes: "Modelljahr 2027: Systemleistung HEV 176 kW, PHEV 212 kW; PHEV auch mit Frontantrieb.",
      variants: [Object.assign(hev16t(176), { price: 41240, gross: 1.5, nm: 250 }),
        Object.assign(phev16t(70, 212), { name: "Plug-in-Hybrid 1.6 T-GDI", price: 45690, layout: "FWD", kw: 79, nm: 334 }),
        Object.assign(phev16t(63, 212), { price: 52300, kw: 79, nm: 334 })] },
    { name: "Santa Fe Hybrid / Plug-in-Hybrid", type: "PHEV", seg: "SUV (7-Sitzer)", platform: "N3", since: 2024, arch: "400 V", hybrid: TMED,
      variants: [Object.assign(hev16t(176, "AWD"), { price: 62750, nm: 250 }), Object.assign(phev16t(54, 212), { price: 65250, kw: 79, nm: 334, ac: 3.6 })] }
  ]
});

EVDB.brand({
  id: "kia", name: "Kia", country: "Südkorea", group: "Hyundai Motor Group",
  warranty: { vehicle: "7 Jahre / 150.000 km", hv: "7 Jahre / 150.000 km (neuere EV-Modelle: 8 Jahre / 160.000 km), mind. 70 % Kapazität", rust: "12 Jahre" },
  models: [
    { name: "EV2", type: "BEV", seg: "Kleinwagen-SUV", platform: "E-GMP (400 V)", since: 2026, arch: "400 V", notes: EGMP400 + " Gebaut in Žilina (Slowakei).",
      d: { layout: "FWD", motor: "PSM", ac: 11 },
      variants: [{ name: "Standard Range (42,2 kWh)", price: 26600, net: 41, gross: 42.2, v: 358, chem: "LFP", range: 317, kw: 108, nm: 250, dc: 115, t: 29 }, { name: "Long Range (61 kWh)", price: 33490, gross: 61, chem: "NMC", range: 448, kw: 100, nm: 250, t: 30 }] },
    { name: "EV3", type: "BEV", seg: "Kompakt-SUV", platform: "E-GMP (400 V)", since: 2024, arch: "400 V", notes: EGMP400,
      d: { chem: "NMC", cellMaker: "LG Energy Solution", layout: "FWD", kw: 150, nm: 283, motor: "PSM", ac: 11 },
      variants: [{ name: "58,3 kWh", price: 36190, net: 58.3, range: 436, dc: 101, t: 29 }, { name: "81,4 kWh", price: 41590, net: 81.4, range: 605, dc: 128, t: 31 },
        { name: "81,4 kWh AWD", price: 47080, net: 81.4, range: 572, layout: "AWD", kw: 195, nm: 385, motor: "PSM + ASM", dc: 128, t: 31 },
        { name: "EV3 GT (81,4 kWh AWD)", price: 53990, net: 81.4, range: 501, cons: 18.1, layout: "AWD", kw: 215, nm: 468, motor: "PSM + ASM", dc: 128, t: 31 }] },
    { name: "EV4 (Hatchback / Fastback)", type: "BEV", seg: "Kompaktklasse", platform: "E-GMP (400 V)", since: 2025, arch: "400 V", notes: EGMP400 + " Hatchback aus Žilina (Slowakei).",
      d: { chem: "NMC", layout: "FWD", kw: 150, nm: 283, motor: "PSM", ac: 11 },
      variants: [{ name: "58,3 kWh", price: 37590, net: 58.3, range: 440, dc: 101, t: 29 }, { name: "81,4 kWh", price: 43240, net: 81.4, range: 625, dc: 128, t: 31 },
        { name: "81,4 kWh AWD", price: 48730, net: 81.4, range: 560, layout: "AWD", kw: 195, nm: 385, motor: "PSM + ASM", dc: 128, t: 31 }] },
    { name: "EV5", type: "BEV", seg: "Kompakt-SUV", platform: "E-GMP (400 V)", since: 2025, arch: "400 V", notes: EGMP400,
      variants: [{ name: "81,4 kWh FWD", price: 45990, net: 81.4, chem: "NMC", range: 530, layout: "FWD", kw: 160, nm: 295, motor: "PSM", ac: 11, dc: 150, t: 30 },
        { name: "81,4 kWh AWD", price: 53290, net: 81.4, chem: "NMC", cons: 18.1, layout: "AWD", kw: 195, motor: "PSM + ASM", ac: 11, dc: 150, t: 30 }] },
    { name: "EV6 / EV6 GT", type: "BEV", seg: "Mittelklasse-Crossover", platform: "E-GMP", since: 2021, arch: "800 V", notes: EGMP, d: E8,
      variants: [
        { name: "63 kWh RWD", price: 44990, net: 63, v: 522, range: 428, layout: "RWD", kw: 125, nm: 350, dc: 195 },
        { name: "84 kWh RWD", price: 49990, net: 84, v: 697, range: 582, layout: "RWD", kw: 168, nm: 350, dc: 258 },
        { name: "84 kWh AWD", price: 53990, net: 84, v: 697, range: 546, layout: "AWD", kw: 239, nm: 605, dc: 258 },
        { name: "EV6 GT", price: 69990, net: 84, v: 697, range: 450, layout: "AWD", kw: 478, nm: 770, rpm: 21000, dc: 258 }
      ] },
    { name: "EV9", type: "BEV", seg: "Oberklasse-SUV (7-Sitzer)", platform: "E-GMP", since: 2023, arch: "800 V", notes: EGMP, d: Object.assign({}, E8, { t: 24 }),
      variants: [
        { name: "76,1 kWh RWD", price: 63690, net: 76.1, range: 443, layout: "RWD", kw: 160, nm: 350, dc: 210, t: 20 },
        { name: "99,8 kWh RWD", price: 66690, net: 99.8, v: 552, range: 563, layout: "RWD", kw: 150, nm: 350, dc: 210 },
        { name: "99,8 kWh AWD", price: 70690, net: 99.8, v: 552, range: 512, layout: "AWD", kw: 283, nm: 700, dc: 210 },
        { name: "EV9 GT", price: 90490, net: 99.8, v: 552, range: 510, layout: "AWD", kw: 374, nm: 740, dc: 210 }
      ] },
    { name: "PV5 (Passenger / Cargo)", type: "BEV", seg: "Van (PBV)", platform: "E-GMP.S", since: 2025, arch: "400 V", notes: "Preise: PV5 Passenger 5-Sitzer (Essential).",
      d: { layout: "FWD", nm: 250, motor: "PSM", ac: 11, dc: 150, t: 30 },
      variants: [{ name: "51,5 kWh", price: 38690, net: 51.5, chem: "NMC", range: 295, kw: 89 }, { name: "71,2 kWh", price: 42690, net: 71.2, chem: "NMC", range: 412, kw: 120 }] },
    { name: "Niro Hybrid", type: "HEV", seg: "Kompakt-Crossover", platform: "K3", since: 2022, arch: "240 V", hybrid: TMED, notes: "In Deutschland nur noch als Hybrid erhältlich (Plug-in-Hybrid seit Anfang 2026 nicht mehr im Programm).",
      variants: [
        { name: "Hybrid 1.6 GDI", price: 33690, gross: 1.32, v: 240, chem: "Li-Ion-Polymer", layout: "FWD", kw: 32, nm: 170, motor: "PSM", ice: "1.6 GDI Sauger, 75 kW", sysKw: 101.5, gearbox: "6-Gang-DKG" }
      ] },
    { name: "Sportage Hybrid / Plug-in-Hybrid", type: "PHEV", seg: "Kompakt-SUV", platform: "N3", since: 2022, arch: "400 V", hybrid: TMED, notes: "Modelljahr 2027: Systemleistung HEV 176 kW, PHEV 212 kW; PHEV auch mit Frontantrieb.",
      variants: [Object.assign(hev16t(176), { price: 38990, nm: 250 }),
        Object.assign(phev16t(66, 212), { name: "Plug-in-Hybrid 1.6 T-GDI", price: 43100, layout: "FWD", kw: 79, nm: 334 }),
        Object.assign(phev16t(66, 212), { price: 47600, kw: 79, nm: 334 })] },
    { name: "Sorento Hybrid / Plug-in-Hybrid", type: "PHEV", seg: "SUV (7-Sitzer)", platform: "N3", since: 2020, arch: "400 V", hybrid: TMED,
      variants: [Object.assign(hev16t(176, "AWD"), { price: 57190, nm: 250 }), Object.assign(phev16t(55, 212), { price: 61140, kw: 79, nm: 334 })] }
  ]
});

EVDB.brand({
  id: "genesis", name: "Genesis", country: "Südkorea", group: "Hyundai Motor Group",
  warranty: { vehicle: "5 Jahre ohne km-Begrenzung (inkl. Wartung, marktabhängig)", hv: "8 Jahre / 160.000 km" },
  models: [
    { name: "GV60", type: "BEV", seg: "Kompakt-Crossover", platform: "E-GMP", since: 2022, arch: "800 V", notes: EGMP, d: Object.assign({}, E8, { net: 84, v: 697, dc: 240 }),
      variants: [{ name: "RWD", price: 53500, range: 561, layout: "RWD", kw: 168, nm: 350 }, { name: "AWD", price: 63400, range: 512, layout: "AWD", kw: 234, nm: 605 }, { name: "Performance AWD", price: 73300, range: 481, layout: "AWD", kw: 360, nm: 700 },
        { name: "GV60 Magma", price: 85990, range: 425, cons: 21.5, layout: "AWD", kw: 478, nm: 790 }] },
    { name: "Electrified GV70", type: "BEV", seg: "Mittelklasse-SUV", platform: "M3 (Verbrenner-Ableitung)", since: 2022, arch: "800 V",
      variants: [{ name: "AWD (84 kWh)", price: 69050, net: 84, chem: "NMC", cellMaker: "SK On", range: 479, layout: "AWD", kw: 360, nm: 700, motor: "PSM", ac: 11, dc: 240, t: 19 }] },
    { name: "Electrified G80", type: "BEV", seg: "Obere Mittelklasse", platform: "M3 (Verbrenner-Ableitung)", since: 2022, arch: "800 V",
      variants: [{ name: "AWD (94,5 kWh)", net: 94.5, chem: "NMC", cellMaker: "SK On", range: 570, layout: "AWD", kw: 272, nm: 700, motor: "PSM", ac: 11, dc: 187, t: 25 }] }
  ]
});
})();
