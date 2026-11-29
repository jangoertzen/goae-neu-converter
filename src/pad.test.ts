import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { parsePad } from './pad.ts';

const f = process.env.PAD_FILE;
test('PAD: Kontrollsummen', { skip: !f }, () => {
  const inv = parsePad(fs.readFileSync(f!));
  assert.ok(inv.length > 0);
  for (const v of inv) assert.equal(v.lines.reduce((a, l) => a + l.cent, 0), v.sumCent, v.id);
});

test('PAD: Prüfung erkennt abgeschnittene Dateien und Zeilenumbrüche', { skip: !f }, async () => {
  const { parsePadChecked } = await import('./pad.ts');
  const raw = fs.readFileSync(f!);
  assert.deepEqual(parsePadChecked(raw).warnings, []);
  assert.ok(parsePadChecked(raw.subarray(0, 128 * 60 + 17)).warnings.length >= 1); // abgeschnitten
  const crlf = Buffer.concat(Array.from({ length: 60 }, (_, i) => Buffer.concat([raw.subarray(i * 128, i * 128 + 128), Buffer.from('\r\n')])));
  assert.equal(parsePadChecked(crlf).invoices.length, parsePadChecked(raw.subarray(0, 128 * 60)).invoices.length); // CRLF wird toleriert
});
