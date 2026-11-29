// Erzeugt src/data/rules.json: Zuordnung alte GOÄ -> GOÄneu (Entwurf 15.07.2026). Fachliche Einschätzung, bitte prüfen!
import fs from 'node:fs';
const R = [];
const mk = (kind, wenn, neu, s, h = '', text) => R.push({ kind, wenn, text, dann: neu.map(n => ({ nr: n, menge: 1 })), s, h });
const kombi = (wenn, neu, s, h) => mk('kombi', wenn, neu, s, h);
const kombiM = (wenn, dann, s, h) => R.push({ kind: 'kombi', wenn, dann, s, h });
const braucht = (alt, neu, braucht, s, h) => R.push({ kind: 'je', wenn: [alt], braucht, dann: neu.map(n => ({ nr: n, menge: 1 })), s, h });
const tag = (wenn, text, neu, s, h) => mk('tag', wenn, neu, s, h, text);

// Check-up + Hautkrebsscreening (vor der Einzelregel 29)
mk('je', ['29'], ['116', '117'], 'hoch', 'Check-up + Hautkrebsscreening', 'Hautkrebs');
// Kombinationen (größte zuerst)
kombi(['424', '405', '406'], ['1303'], 'hoch', 'Echo 2D + cw-Doppler + Farbe = farbkodierte Doppler-Echo (inkl. 1301/1302)');
kombi(['424', '406'], ['1303'], 'mittel', 'Echo + Farbdoppler');
kombi(['424', '405'], ['1301', '1302'], 'niedrig', 'Echo + Doppler (liegt über 1303, Einstufung vorsichtig)');
kombiM(['605', '605a', '609'], [{ nr: '3504', menge: 2 }, { nr: '3515', menge: 1 }], 'hoch', 'Spirographie + Reversibilitätstest: 3504 bis zu 2x je Sitzung mit Zuschlag 3515');
kombiM(['605', '609'], [{ nr: '3504', menge: 2 }, { nr: '3515', menge: 1 }], 'hoch', 'Spirographie + Reversibilitätstest: 3504 bis zu 2x je Sitzung mit Zuschlag 3515');
kombi(['605', '605a'], ['3504'], 'hoch', 'Spirographie inkl. Flussvolumenkurve');
kombi(['417', '401'], ['1208', '1214'], 'mittel', 'Schilddrüsen-Sono mit Duplex = 1208 + Farbdoppler-Zuschlag 1214');
kombi(['A714', 'A608'], ['1514'], 'niedrig', 'Polygraphie-Bestandteile');
// Tagesregel: alle Abdomen-Sonos eines Tages -> einmal 1223
tag(['410', '411', '412', '413', '414', '415', '416', '418', '420'], 'Leber|Niere|Milz|Pankreas|Gallen|Aorta|Blase|Darm|Abdomen|Retroperit|Magen|Prostata', ['1223'], 'mittel', 'Abdomen-Sono je Tag einmal, nur bei mindestens drei Organen (1223 verlangt Leber, Gallenwege, Pankreas, Milz, Nieren, Aorta); sonst 1200 je Organ');
R[R.length - 1].text = 'Leber|Gallen|Pankreas|Milz|Nier|Aorta|cava|Magen|Darm|Blase|Prostata|Abdomen'; R[R.length - 1].min = 3; R[R.length - 1].volle = 'Abdomen';

// [alt, neu | 'entfaellt' | 'behalten', Sicherheit, Hinweis]
const L = [
  ['1', ['1'], 'hoch', 'Beratung <10 min'], ['3', ['2'], 'mittel', '10 min Beratung'], ['2', ['14'], 'mittel', 'Kurze Information / Wiederholungsrezept'],
  ['4', ['13'], 'hoch', 'Fremdanamnese'], ['5', ['15'], 'mittel', 'symptombezogene Untersuchung (erste im Behandlungsfall 15, weitere 16)'], ['7', ['18'], 'hoch', 'Organsystem-Untersuchung'],
  ['34', ['2', '2'], 'mittel', 'Erörterung Lebensveränderung: 27 verlangt mind. 4 chronische Erkrankungen und 5 Medikamente, daher 2x Beratung je 10 min'], ['A70', ['24'], 'hoch', 'Medikationsplan'], ['70', ['300'], 'hoch', 'Kurzbescheinigung / AU'],
  ['A1', ['4'], 'mittel', 'Beratung per E-Mail'], ['50', ['202'], 'hoch', 'Hausbesuch'], ['52', ['203'], 'niedrig', 'Personalbesuch / weiterer Patient'], ['60', ['207'], 'mittel', 'Konsilium'],
  ['75', ['301'], 'hoch', 'Befundbericht'], ['800', ['4300'], 'mittel', 'neurologische Untersuchung'], ['804', ['4400'], 'mittel', 'psychiatrische Untersuchung'],
  ['375', ['1000'], 'hoch', 'Schutzimpfung'], ['377', ['1000'], 'hoch', 'Parallelimpfung = je Gabe'], ['250', ['700'], 'hoch', 'Blutentnahme Vene'],
  ['252', ['704'], 'hoch', 'Injektion s.c./i.m.'], ['253', ['710'], 'hoch', 'Injektion i.v.'], ['271', ['744'], 'mittel', 'Infusion bis 30 min'], ['272', ['747'], 'mittel', 'Infusion >30 min'],
  ['285', ['778'], 'hoch', 'Aderlass'], ['200', ['600'], 'hoch', 'Verband'], ['2000', ['5900'], 'mittel', 'kleine Wunde ohne Verschluss'], ['2001', ['5901'], 'mittel', 'kleine Wunde mit Naht'],
  ['2007', ['6300'], 'hoch', 'Fäden/Klammern entfernen'], ['298', ['787'], 'hoch', 'Abstrich mikrobiologisch'], ['750', ['4117'], 'mittel', 'Dermatoskopie'], ['A612', ['4119'], 'hoch', 'Videosystem-gestützte Untersuchung von Muttermalen'],
  ['838', ['4328'], 'mittel', 'EMG'], ['3051', ['13504'], 'mittel', 'Hirnperfusion (szintigraphisch)'],
  // Sonographie / Echo / Doppler
  ['410', ['1200'], 'niedrig', 'Organ-Sono (nicht Abdomen)'], ['420', ['1200'], 'niedrig', 'Folge-Sono Organ (nicht Abdomen)'], ['417', ['1208'], 'hoch', 'Schilddrüsen-Sono'],
  ['424', ['1302'], 'mittel', 'Echokardiographie 2D'], ['645', ['1244'], 'mittel', 'CW-Doppler hirnversorgende Gefäße'],
  // Funktionsdiagnostik
  ['651', ['2901'], 'hoch', 'EKG'], ['652', ['2903'], 'hoch', 'Belastungs-EKG'], ['659', ['2905'], 'hoch', 'Langzeit-EKG'], ['654', ['2922'], 'hoch', 'Langzeit-RR'],
  ['657', ['2901'], 'hoch', 'Vektorkardiographie ist in 2901 enthalten'], ['A658', 'entfaellt', 'niedrig', 'Cardisiographie: kein Katalogpendant. Ruhe-EKG und Vektorkardiographie sind in 2901 enthalten; als besondere Ausführung einer gelisteten Leistung (§ 4 Abs. 2a) wäre sie nicht gesondert berechnungsfähig. Nur als eigenständige Analogleistung (§ 6 Abs. 2, Vorab-Information in Textform) denkbar, siehe Optimierungsvorschlag'],
  ['605', ['3504'], 'hoch', 'Spirographie'], ['605a', ['3504'], 'mittel', 'Flussvolumenkurve (in 3504 enthalten)'], ['603', ['3503'], 'hoch', 'Atemwegswiderstand'],
  ['609', 'entfaellt', 'niedrig', 'Bronchospasmolysetest: kein eigenes Pendant'], ['602', 'entfaellt', 'niedrig', 'Oxymetrie: kein eigenes Pendant für Erwachsene'],
  ['635', ['2816'], 'hoch', 'Photoplethysmographie an mindestens vier Punkten'], ['636', ['13914'], 'mittel', 'Rechnungstext: analog Herzfrequenzvariabilität; neben EKG 2900/2901 ausgeschlossen'], ['A636', ['13914'], 'mittel', 'HRV; neben EKG 2900/2901 ausgeschlossen'],
  ['637', ['2824'], 'hoch', 'Pulswellenlaufzeit'], ['638', ['2813'], 'mittel', 'Arterien-/Venenpuls (Oszillographie)'], ['A638', ['2813'], 'niedrig', 'analog 638'], ['643', ['1283'], 'mittel', 'Knöchel-Arm-Index (Arteriendruckmessung aller 4 Extremitäten)'],
  ['A714', ['1514'], 'niedrig', 'Lagesensor (Polygraphie)'], ['A608', ['1514'], 'niedrig', 'Atemanstrengung (Polygraphie)'], ['A3732', ['11016'], 'hoch', 'Troponin-Schnelltest'],
  ['401', 'entfaellt', 'niedrig', 'Duplexzuschlag: neu nur in bestimmten Ziffern enthalten/zuschlagsfähig - prüfen'], ['405', 'entfaellt', 'niedrig', 'cw-Doppler-Zuschlag'], ['406', 'entfaellt', 'niedrig', 'Farbzuschlag'],
  ['29', ['116'], 'hoch', 'Erwachsenen-Vorsorge (Check-up)'],
  // Labor
  ['3550', ['11090'], 'hoch', 'Blutbild'], ['3551', ['11091'], 'hoch', 'Leukozyten-Diff.'], ['3501', ['11000'], 'hoch', 'BSG'], ['3511', ['11751'], 'mittel', 'Urin-Teststreifen'],
  ['3560', ['11065'], 'hoch', 'Glukose'], ['3561', ['11068'], 'hoch', 'HbA1c'], ['3555', ['11056'], 'hoch', 'Calcium'], ['3556', ['11057'], 'hoch', 'Chlorid'], ['3557', ['11072'], 'hoch', 'Kalium'], ['3558', ['11078'], 'hoch', 'Natrium'],
  ['3562', ['11058'], 'hoch', 'Cholesterin'], ['3563', ['11071'], 'hoch', 'HDL'], ['3564', ['11075'], 'hoch', 'LDL'], ['3565', ['11083'], 'hoch', 'Triglyzeride'], ['3570', ['11051'], 'hoch', 'Albumin'],
  ['3571', ['12661', '12663', '12664'], 'hoch', 'IgA + IgG + IgM je Immunglobulin'], ['3572', ['12699'], 'hoch', 'IgE'], ['3573', ['11064'], 'hoch', 'Gesamteiweiß'], ['3574', ['11080'], 'hoch', 'Eiweißelektrophorese'],
  ['3580', ['11079'], 'hoch', 'Phosphat'], ['3581', ['11055'], 'hoch', 'Bilirubin ges.'], ['3583', ['11069'], 'hoch', 'Harnsäure'], ['3584', ['11070'], 'hoch', 'Harnstoff'], ['3585', ['11073'], 'hoch', 'Kreatinin'],
  ['3587', ['11052'], 'hoch', 'AP'], ['3588', ['11053'], 'hoch', 'Amylase'], ['3590', ['11060'], 'hoch', 'CK'], ['3591', ['11061'], 'hoch', 'CK-MB'], ['3592', ['11063'], 'hoch', 'GGT'], ['3593', ['12930'], 'hoch', 'GLDH'],
  ['3594', ['11066'], 'hoch', 'GOT'], ['3595', ['11067'], 'hoch', 'GPT'], ['3597', ['11074'], 'hoch', 'LDH'], ['3598', ['11076'], 'hoch', 'Lipase'], ['3605', ['11100'], 'hoch', 'PTT'], ['3606', ['11101'], 'hoch', 'Thrombinzeit'],
  ['3607', ['11102'], 'hoch', 'Quick'], ['3621', ['11077'], 'hoch', 'Magnesium'],
  // aus den weiteren Abrechnungsdateien ergänzt
  ['15', ['22'], 'mittel', 'Einleitung/Koordination therapeutischer und sozialer Maßnahmen (1x je Kalenderhalbjahr)'], ['33', ['100'], 'mittel', 'Patientenschulung'],
  ['48', ['202'], 'niedrig', 'Heimbesuch'], ['510', ['2000'], 'mittel', 'Übungsbehandlung'],
  ['801', ['4400'], 'niedrig', 'psychiatrische Untersuchung: 4400 gilt nur bis 15 Minuten, bei längerer Dauer 4401 je 15 Minuten (37,56 €); Dauer prüfen'], ['857', ['1400'], 'niedrig', 'Testverfahren bis 15 Minuten; bei Fragebogenverfahren eher 1402'],
  ['2003', ['5904'], 'mittel', 'große Wunde ohne Verschluss'], ['2004', ['5905'], 'mittel', 'große Wunde mit Naht'], ['2006', ['5910'], 'mittel', 'Wunddebridement'],
  ['A34', ['2', '2'], 'niedrig', 'Beratung zur Patientenverfügung (analog 34): 2x Beratung je 10 min'],
  ['3937', ['11003'], 'mittel', 'D-Dimer qualitativ (Schnelltest Vollblut); quantitativ am Gerät wäre 11899 (21,34 €)'], ['3552', ['11092'], 'hoch', 'Retikulozyten'], ['3582', ['11054'], 'hoch', 'Bilirubin direkt'], ['3620', ['11062'], 'hoch', 'Eisen'],
  ['3530', ['11102'], 'mittel', 'Thromboplastinzeit (Citratplasma); als Kapillar-Quick/Schnelltest wäre 11015 (6,46 €) zu prüfen'], ['3741', ['12656'], 'mittel', 'CRP Serum; als Schnelltest (Vollblut) wäre 11002 (6,16 €) niedriger bewertet'], ['3531', ['11037'], 'hoch', 'Urinsediment'],
   
   ['porto1', 'behalten', 'hoch', 'Porto/Auslagen unverändert'],
  ['A', 'behalten', 'niedrig', 'Zuschlag A: GOÄneu hat andere Zuschlagslogik (500–504) - hier unverändert angenommen'],
];
braucht('404', ['1314'], ['1301', '1303', '1204', '1217', '1222', '1243', '1245', '1250', '1257', '1263', '1265', '1266', '1272', '1304', '1330', '1230'], 'mittel', 'Spektralanalyse-Zuschlag 1314 nur zusammen mit Doppler-/Echo-Hauptleistung am selben Tag, sonst kein Pendant');
R.push({ kind: 'je', wenn: ['424A'], braucht: ['1200', '1202', '1208', '1217', '1223', '1231', '1232', '1234', '1235', '1237', '1238', '1239', '1240', '1292', '1293', '1294', '1295', '1297'], dann: [{ nr: '1298', menge: 1 }], sonst: [{ nr: '1200', menge: 1 }, { nr: '1298', menge: 1 }], s: 'mittel', h: 'UGFF = Ultraschall-Leberfettquantifizierung: Zuschlag 1298 (Elastographie/Attenuation Imaging) zur Sono-Basis 1200/1223 am selben Tag; ohne Basis 1200 + 1298. 3246 wäre neben 1298 ausgeschlossen. Als Analogleistung entfällt, da im Katalog benannt.' });
R.push({ kind: 'je', wenn: ['56'], dann: [{ nr: '206', menge: 2 }], s: 'niedrig', h: 'Verweilgebühr je 30 min = 2x Nr. 206 je 15 min' });
R.push({ kind: 'je', wenn: ['644'], dann: [{ nr: '1266', menge: 1 }, { nr: '1314', menge: 1 }], s: 'niedrig', h: 'Duplex Extremitätenarterien mit Frequenzanalyse: 1266 + Zuschlag 1314; bei Venen zusätzlich 1272 und je Extremität, Anzahl prüfen' });
for (const [w, g] of [['W1', 'WG1'], ['W1N', 'WG1N'], ['W2', 'WG2'], ['W2N', 'WG2N'], ['W3', 'WG3'], ['W3N', 'WG3N'], ['W4', 'WG4'], ['W4N', 'WG4N']]) R.push({ kind: 'je', wenn: [w], dann: [{ nr: g, menge: 1 }], s: 'hoch', h: 'Wegegeld nach § 8 GOÄneu mit den neuen Beträgen (mehrere Patienten im selben Heim: nur einmal und anteilig)' });
for (const [alt, neu, s, h] of L) {
  if (Array.isArray(neu)) mk('je', [alt], neu, s, h);
  else R.push({ kind: 'je', wenn: [alt], dann: neu, s, h });
}
fs.writeFileSync('src/data/rules.json', JSON.stringify(R, null, 1));

const cat = new Set(JSON.parse(fs.readFileSync('src/data/goae-neu.json', 'utf8')).map(e => e.nr));
const miss = R.flatMap(r => (Array.isArray(r.dann) ? r.dann.map(d => d.nr) : [])).filter(n => !cat.has(n));
console.log(R.length, 'Regeln; fehlende Katalog-Nr:', [...new Set(miss)]);
const old = JSON.parse(fs.readFileSync('data-src/old-codes.json', 'utf8'));
const have = new Set(R.flatMap(r => r.wenn));
const strip = n => n.replace(/H1$/, '');
console.log('ungemappt:', old.filter(o => !have.has(o.nr) && !have.has(strip(o.nr))).map(o => `${o.nr}:${(o.cent / 100).toFixed(0)}`).join(' '));
