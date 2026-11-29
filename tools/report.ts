import fs from 'node:fs';
import { parsePad } from '../src/pad.ts';
import { convert } from '../src/convert.ts';
const inv = parsePad(fs.readFileSync(process.argv[2]));
const rl = JSON.parse(fs.readFileSync('src/data/rules.json', 'utf8')), c = JSON.parse(fs.readFileSync('src/data/goae-neu.json', 'utf8')).reduce((m: any, e: any) => ((m[e.nr] = e), m), {});
const g = new Map<string, { n: number; a: number; b: number; s: string }>();
for (const i of convert(inv, rl, c)) { const o = g.get(i.key) ?? { n: 0, a: 0, b: 0, s: i.s }; o.n++; o.a += i.altCent; o.b += i.neuCent; g.set(i.key, o); }
for (const [k, o] of [...g].sort((x, y) => Math.abs(y[1].b - y[1].a) - Math.abs(x[1].b - x[1].a)).slice(0, 25))
  console.log(k.padEnd(22), String(o.n).padStart(4), (o.a / 100).toFixed(0).padStart(7), (o.b / 100).toFixed(0).padStart(7), ((o.b - o.a) / 100).toFixed(0).padStart(7), o.s);
