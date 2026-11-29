import fs from 'node:fs';
const lines = fs.readFileSync('data-src/neu.txt', 'utf8').split('\n');
const out = new Map(); let cur = null;
const flush = () => {
  if (!cur) return;
  const txt = cur.txt.join(' ').replace(/\s+/g, ' ').trim();
  const prices = [...txt.matchAll(/(\d{1,3}(?:\.\d{3})*,\d{2}) €/g)];
  if (prices.length && !out.has(cur.nr)) {
    const euro = +prices.at(-1)[1].replace(/\./g, '').replace(',', '.');
    out.set(cur.nr, { nr: cur.nr, t: txt.replace(/(\d{1,3}(?:\.\d{3})*,\d{2}) €/g, '').trim().slice(0, 800), euro });
  }
  cur = null;
};
for (const l of lines) {
  if (/^=====PAGE|Entwurf GOÄ +©/.test(l)) { flush(); continue; }
  const m = l.match(/^(\d{1,5}[a-z]?) {3}(\S.*)$/);
  if (m) { flush(); cur = { nr: m[1], txt: [m[2]] }; }
  else if (cur) cur.txt.push(l.trim());
}
flush();
// Wegegeld nach § 8 GOÄneu (Entwurf): Beträge stehen im Paragraphenteil, nicht im Gebührenverzeichnis
for (const [nr, t, euro] of [['WG1', 'Wegegeld bis 2 km', 7], ['WG1N', 'Wegegeld bis 2 km nachts', 14], ['WG2', 'Wegegeld 2-5 km', 13], ['WG2N', 'Wegegeld 2-5 km nachts', 20], ['WG3', 'Wegegeld 5-10 km', 20], ['WG3N', 'Wegegeld 5-10 km nachts', 30], ['WG4', 'Wegegeld 10-25 km', 30], ['WG4N', 'Wegegeld 10-25 km nachts', 50]]) out.set(nr, { nr, t: t + ' (§ 8 GOÄ)', euro });
const arr = [...out.values()];
fs.writeFileSync('src/data/goae-neu.json', JSON.stringify(arr));
console.log(arr.length, 'entries');
for (const n of ['400','1223','1224','1302','2900','15','1301']) console.log(JSON.stringify(out.get(n)));
