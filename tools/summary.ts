import fs from 'node:fs';
import { parsePad } from '../src/pad.ts';
const inv = parsePad(fs.readFileSync(process.argv[2]));
const z = new Map<string, { n: number; cent: number; e: number; t: string }>();
for (const v of inv) for (const l of v.lines) {
  const o = z.get(l.nr) ?? { n: 0, cent: 0, e: l.einfachCent, t: l.text }; o.n += l.n; o.cent += l.cent; z.set(l.nr, o);
}
fs.writeFileSync('data-src/old-codes.json', JSON.stringify([...z].map(([nr, o]) => ({ nr, ...o })).sort((a, b) => b.cent - a.cent)));
for (const [nr, o] of [...z].sort((a, b) => b[1].cent - a[1].cent)) console.log(nr.padEnd(6), String(o.n).padStart(4), (o.cent / 100).toFixed(0).padStart(6), (o.e / 100).toFixed(2).padStart(7), o.t.slice(0, 90));
