import fs from 'node:fs';
const c = JSON.parse(fs.readFileSync('src/data/goae-neu.json','utf8'));
const re = new RegExp(process.argv[2], 'i'); const w = +(process.argv[3]||120);
for (const e of c) if (re.test(e.t.slice(0,160))) console.log(e.nr.padEnd(5), String(e.euro).padStart(7), e.t.slice(0,w));
