import fs from 'node:fs';
import * as pdfjs from 'pdfjs-dist/legacy/build/pdf.mjs';
const [,, src, out] = process.argv;
const doc = await pdfjs.getDocument({ data: new Uint8Array(fs.readFileSync(src)), useSystemFonts: true }).promise;
const lines = [];
for (let p = 1; p <= doc.numPages; p++) {
  const tc = await (await doc.getPage(p)).getTextContent();
  let y = null, cur = [];
  for (const it of tc.items) {
    const ny = Math.round(it.transform[5]);
    if (y !== null && Math.abs(ny - y) > 2) { lines.push(cur.join(' ')); cur = []; }
    y = ny; cur.push(it.str);
  }
  lines.push(cur.join(' '));
  lines.push(`=====PAGE ${p}`);
}
fs.writeFileSync(out, lines.join('\n'));
console.log(doc.numPages, 'pages');
