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
