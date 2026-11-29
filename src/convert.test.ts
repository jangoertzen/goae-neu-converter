import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { convert, type Rule, type Cat } from './convert.ts';
import { parsePad, type Invoice } from './pad.ts';

const L = (nr: string, cent: number, text = '', date = '2026-10-01') => ({ date, nr, n: 1, faktor: 2.3, cent, einfachCent: 0, text });
const cat: Cat = { '1303': { t: 'Echo', euro: 112.65 }, '1': { t: 'B', euro: 14.11 } };
const rules: Rule[] = [
  { kind: 'kombi', wenn: ['424', '405', '406'], dann: [{ nr: '1303', menge: 1 }], s: 'hoch', h: '' },
  { kind: 'je', wenn: ['1'], dann: [{ nr: '1', menge: 1 }], s: 'hoch', h: '' },
  { kind: 'je', wenn: ['401'], dann: 'entfaellt', s: 'niedrig', h: '' },
];

test('Kombi verbraucht Einheiten, Rest läuft durch Einzelregeln, Unbekanntes wird markiert', () => {
  const inv = [{ id: 'x', sumCent: 0, lines: [L('424', 9380), L('405', 1166), L('406', 1166), L('1', 1072), L('401', 2331), L('9999', 500)] }];
  const r = convert(inv, rules, cat);
  assert.equal(r.length, 4);
  assert.equal(r[0].neuCent, 11265); assert.equal(r[0].altCent, 9380 + 1166 + 1166);
  assert.equal(r[1].neuCent, 1411);
  assert.equal(r[2].neuCent, 0);
  assert.equal(r[3].s, 'ungemappt');
  assert.equal(r.reduce((a, i) => a + i.altCent, 0), 9380 + 1166 * 2 + 1072 + 2331 + 500); // nichts geht verloren
});

const f = process.env.PAD_FILE;
test('Echtdaten: jede alte Leistung landet in genau einem Item', { skip: !f }, () => {
  const inv = parsePad(fs.readFileSync(f!));
  const rl = JSON.parse(fs.readFileSync('src/data/rules.json', 'utf8')), c = JSON.parse(fs.readFileSync('src/data/goae-neu.json', 'utf8')).reduce((m: Cat, e: any) => ((m[e.nr] = e), m), {});
  const r = convert(inv, rl, c);
  const alt = r.reduce((a, i) => a + i.altCent, 0), neu = r.reduce((a, i) => a + i.neuCent, 0), ung = r.filter(i => i.s === 'ungemappt').reduce((a, i) => a + i.altCent, 0);
  console.log({ alt: alt / 100, neu: neu / 100, ungemappt: ung / 100 });
  assert.ok(Math.abs(alt - inv.reduce((a, v) => a + v.sumCent, 0)) <= inv.reduce((a, v) => a + v.lines.length, 0)); // Rundungstoleranz je Einheit
  assert.ok(ung / alt < 0.01);
});

const cat2: Cat = {
  '1200': { t: 'Teiluntersuchung, je Sitzung Die Leistung nach Nummer 1200 ist bis zu dreimal je Sitzung berechnungsfähig.', euro: 21 },
  '1223': { t: 'Abdomen', euro: 80 }, '1303': { t: 'Echo', euro: 112.65 }, '1314': { t: 'Zuschlag', euro: 10.31 },
  '15': { t: 'Erst', euro: 14.36 }, '16': { t: 'Folge', euro: 12.08 }, '2': { t: 'Beratung Die Leistung nach Nummer 2 ist neben der Leistung nach Nummer 1 nicht berechnungsfähig.', euro: 21.21 }, '1': { t: 'Beratung', euro: 14.11 },
};
const R2: Rule[] = [
  { kind: 'tag', wenn: ['410', '420'], text: 'Leber|Niere|Milz', min: 3, dann: [{ nr: '1223', menge: 1 }], s: 'mittel', h: '' },
  { kind: 'je', wenn: ['410'], dann: [{ nr: '1200', menge: 1 }], s: 'niedrig', h: '' },
  { kind: 'je', wenn: ['420'], dann: [{ nr: '1200', menge: 1 }], s: 'niedrig', h: '' },
  { kind: 'je', wenn: ['5'], dann: [{ nr: '15', menge: 1 }], s: 'mittel', h: '' },
  { kind: 'je', wenn: ['404'], braucht: ['1303'], dann: [{ nr: '1314', menge: 1 }], s: 'mittel', h: '' },
  { kind: 'je', wenn: ['424'], dann: [{ nr: '1303', menge: 1 }], s: 'mittel', h: '' },
  { kind: 'je', wenn: ['1'], dann: [{ nr: '1', menge: 1 }], s: 'hoch', h: '' },
  { kind: 'je', wenn: ['3'], dann: [{ nr: '2', menge: 1 }], s: 'hoch', h: '' },
];
const sumNeu = (v: Invoice[]) => convert(v, R2, cat2).reduce((a, i) => a + i.neuCent, 0);
test('Abdomen nur ab 3 Organen, 1200 bis 3x je Sitzung, 404 nur mit Hauptleistung, 15 dann 16, 2 nicht neben 1', () => {
  const day = (lines: ReturnType<typeof L>[]) => [{ id: 'y', sumCent: 0, lines }];
  assert.equal(sumNeu(day([L('410', 0, 'Leber'), L('420', 0, 'Niere'), L('420', 0, 'Milz')])), 8000); // 3 Organe -> 1223
  assert.equal(sumNeu(day([L('410', 0, 'Leber'), L('420', 0, 'Niere'), L('420', 0, 'Pankreas'), L('420', 0, 'Wade'), L('420', 0, 'Knie')])), 3 * 2100); // < 3 Organe: 1200, max 3x
  assert.equal(sumNeu(day([L('404', 0)])), 0); // ohne Hauptleistung entfällt der Zuschlag
  assert.equal(sumNeu(day([L('424', 0), L('404', 0)])), 11265 + 1031);
  assert.equal(sumNeu(day([L('5', 0, '', '2026-10-01'), L('5', 0, '', '2026-10-02')])), 1436 + 1208);
  assert.equal(sumNeu(day([L('1', 0), L('3', 0)])), 1411); // 2 ist neben 1 nicht berechnungsfähig (Legende)
});
