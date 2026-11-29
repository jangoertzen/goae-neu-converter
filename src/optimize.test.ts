import test from 'node:test';
import assert from 'node:assert/strict';
import { optimize, type OptRule } from './optimize.ts';
import type { Item, Cat } from './convert.ts';

const cat: Cat = { '1208': { t: '', euro: 39.55 }, '1214': { t: '', euro: 23.23 }, '1244': { t: '', euro: 66.26 }, '1245': { t: '', euro: 64.33 }, '1246': { t: '', euro: 12.23 } };
const it = (neu: string[], alt: string[], text = ''): Item => ({ inv: 'a', date: 'd', alt: alt.map(nr => ({ nr, cent: 0 })), neu: neu.map(nr => ({ nr, cent: 0 })), altCent: 0, neuCent: 0, s: 'hoch', h: '', key: '', text, grp: '' });
const rules: OptRule[] = [
  { id: 'z', name: '', typ: 'belegt', op: 'add', hat: ['1208'], altHat: ['401'], nicht: ['1214'], dann: ['1214'], h: '' },
  { id: 'c', name: '', typ: 'belegt', op: 'replace', hat: ['1244'], ersetze: ['1244'], dann: ['1245', '1246'], h: '' },
];
test('add nur mit Bedingung, replace nur bei Gewinn, nichts doppelt', () => {
  assert.equal(optimize([it(['1208'], ['417'])], rules, cat).length, 0);
  const s = optimize([it(['1208'], ['417', '401'])], rules, cat);
  assert.deepEqual(s.map(x => [x.rule, x.deltaCent]), [['z', 2323]]);
  assert.equal(optimize([it(['1208', '1214'], ['401'])], rules, cat).length, 0);
  assert.equal(optimize([it(['1244'], ['645'])], rules, cat)[0].deltaCent, 6433 + 1223 - 6626);
});
