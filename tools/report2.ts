import fs from 'node:fs';
import { parsePad } from '../src/pad.ts';
import { convert } from '../src/convert.ts';
import { optimize } from '../src/optimize.ts';
const inv = parsePad(fs.readFileSync(process.argv[2]));
const rl = JSON.parse(fs.readFileSync('src/data/rules.json', 'utf8')), ol = JSON.parse(fs.readFileSync('src/data/optimize.json', 'utf8'));
const c = JSON.parse(fs.readFileSync('src/data/goae-neu.json', 'utf8')).reduce((m: any, e: any) => ((m[e.nr] = e), m), {});
const it = convert(inv, rl, c), s = optimize(it, ol, c);
console.log('alt', it.reduce((a, i) => a + i.altCent, 0) / 100, 'neu', it.reduce((a, i) => a + i.neuCent, 0) / 100);
const g: Record<string, [number, number]> = {};
for (const x of s) { (g[x.rule] ??= [0, 0]); g[x.rule][0]++; g[x.rule][1] += x.deltaCent / 100; }
console.log(g);
