import fs from 'node:fs';
const c = JSON.parse(fs.readFileSync('src/data/goae-neu.json','utf8'));
const re = new RegExp(process.argv[2], 'i'); const lim=+(process.argv[3]||12);
let n=0; for (const e of c) if (re.test(e.t.slice(0,220))&&n++<lim) console.log(e.nr.padEnd(6), String(e.euro).padStart(7), e.t.slice(0,150));
