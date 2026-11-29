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
const arr = [...out.values()];
fs.writeFileSync('src/data/goae-neu.json', JSON.stringify(arr));
console.log(arr.length, 'entries');
for (const n of ['400','1223','1224','1302','2900','15','1301']) console.log(JSON.stringify(out.get(n)));
