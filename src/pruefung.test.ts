import test from 'node:test';
import assert from 'node:assert/strict';
import { pruefen, basisLeistungen } from './pruefung.ts';
import type { Cat, Item } from './convert.ts';

const cat: Cat = { '1208': { t: 'Schilddrüse', euro: 39.55 }, '1214': { t: 'Zuschlag zu der Leistung nach Nummer 1205, 1208 oder 1212 für Farbdoppler', euro: 23.23 } };
const it = (inv: string, neu: string[], fund?: Item['fund']): Item => ({ inv, date: '2026-10-01', alt: [], neu: neu.map(nr => ({ nr, cent: 0 })), altCent: 0, neuCent: 0, s: 'hoch', h: '', key: '', text: '', grp: '', fund });

test('Basisleistungen des Zuschlags werden aus der Legende gelesen', () => {
  assert.deepEqual(basisLeistungen(cat)['1214'], ['1205', '1208', '1212']);
});
test('Lücke: Zuschlag fehlt an einem Tag, obwohl er sonst regelmäßig berechnet wird; Funde der Umrechnung werden übernommen', () => {
  const items = [...Array.from({ length: 6 }, (_, k) => it('a' + k, ['1208', '1214'])), it('x', ['1208']),
    it('y', [], [{ typ: 'ausschluss', code: '13914', mit: '2901', cent: 2319 }])];
  const b = pruefen(items, cat, { minFaelle: 5, minAnteil: 0.6 });
  assert.deepEqual(b.filter(x => x.typ === 'luecke').map(x => [x.inv, x.code, x.cent]), [['x', '1214', 2323]]);
  assert.equal(b.filter(x => x.typ === 'ausschluss').length, 1);
  assert.equal(pruefen(items.slice(0, 6), cat).length, 0); // überall berechnet: keine Lücke
});
