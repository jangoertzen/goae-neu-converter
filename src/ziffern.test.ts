import test from 'node:test';
import assert from 'node:assert/strict';
import { ziffernRows } from './ziffern.ts';
import type { Item } from './convert.ts';

const it = (grp: string, alt: [string, number][], neu: [string, number][], s: Item['s'] = 'hoch'): Item => ({
  inv: 'a', date: 'd', alt: alt.map(([nr, cent]) => ({ nr, cent })), neu: neu.map(([nr, cent]) => ({ nr, cent })),
  altCent: alt.reduce((x, [, c]) => x + c, 0), neuCent: neu.reduce((x, [, c]) => x + c, 0), s, h: '', key: '', text: '', grp,
});

test('Zusammenfallende Ziffern werden kumuliert, Einzelziffern bleiben je Zeile', () => {
  const rows = ziffernRows([
    it('424+405+406', [['424', 9380], ['405', 1166], ['406', 1166]], [['1303', 11265]]),
    it('424+405+406', [['424', 9380], ['405', 1166], ['406', 1166]], [['1303', 11265]]),
    it('1', [['1', 1072]], [['1', 1411]]), it('1', [['1', 1072]], [['1', 1411]], 'mittel'),
  ]);
  const e = rows.find(r => r.grp === '424+405+406')!, b = rows.find(r => r.grp === '1')!;
  assert.deepEqual([e.group, e.n, e.a, e.b, e.members.length, e.label], [true, 2, 23424, 22530, 3, '405 + 406 + 424']);
  assert.deepEqual([b.group, b.n, b.a, b.b, b.s], [false, 2, 2144, 2822, 'mittel']);
  assert.equal(rows.reduce((x, r) => x + r.a, 0), 23424 + 2144); // nichts geht verloren
});
