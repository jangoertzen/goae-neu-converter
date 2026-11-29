// PAD-Export (Tomedo): feste Satzlänge 128 Byte, CP850.
export type Line = { date: string; nr: string; n: number; faktor: number; cent: number; einfachCent: number; text: string };
export type Invoice = { id: string; lines: Line[]; sumCent: number; closed?: boolean }; // closed: Summensatz 900 gelesen

const HI = 'ÇüéâäàåçêëèïîìÄÅÉæÆôöòûùÿÖÜø£Ø×ƒáíóúñÑªº¿®¬½¼¡«»░▒▓│┤ÁÂÀ©╣║╗╝¢¥┐└┴┬├─┼ãÃ╚╔╩╦╠═╬¤ðÐÊËÈıÍÎÏ┘┌█▄¦Ì▀ÓßÔÒõÕµþÞÚÛÙýÝ¯´­±‗¾¶§÷¸°¨·¹³²■ ';
const cp850 = (b: Uint8Array) => { let s = ''; for (const c of b) s += c < 128 ? String.fromCharCode(c) : HI[c - 128]; return s; };

// Manche Exporte setzen Zeilenumbrüche zwischen die 128-Byte-Sätze: entfernen.
const stripBreaks = (b: Uint8Array) => (b.length > 130 && (b[128] === 13 || b[128] === 10) ? b.filter(c => c !== 13 && c !== 10) : b);

export function parsePad(bytes: Uint8Array): Invoice[] {
  const s = cp850(stripBreaks(bytes));
  const inv = new Map<string, Invoice>();
  for (let i = 0; i + 128 <= s.length; i += 128) {
    const r = s.slice(i, i + 128), id = r.slice(0, 10), type = r.slice(12, 15);
    if (type === '200') inv.set(id, { id, lines: [], sumCent: 0 });
    const v = inv.get(id);
    if (!v) continue;
    if (type === '900') { v.sumCent = +r.slice(16, 24); v.closed = true; }
    if (type !== '700') continue;
    const nr = r.slice(21, 29).trim(), text = r.slice(73).trim();
    if (/\d/.test(nr) || +r.slice(42, 49) > 0) { // auch Buchstaben-Zuschläge (A–D)
      const d = r.slice(15, 21);
      v.lines.push({ date: `20${d.slice(4)}-${d.slice(2, 4)}-${d.slice(0, 2)}`, nr, n: +r.slice(29, 33), faktor: +r.slice(33, 36) / 10, cent: +r.slice(42, 49), einfachCent: +r.slice(50, 57), text });
    } else if (v.lines.length && text) v.lines.at(-1)!.text += ' ' + text; // Fortsetzungszeile
  }
  return [...inv.values()];
}

// Wie parsePad, aber mit Plausibilitätsprüfung: unvollständige Datei, fehlende oder abweichende Rechnungssummen.
export function parsePadChecked(bytes: Uint8Array): { invoices: Invoice[]; warnings: string[] } {
  const invoices = parsePad(bytes), warnings: string[] = [];
  const rest = stripBreaks(bytes).length % 128;
  if (rest) warnings.push(`Die Datei endet mitten in einem Satz (${rest} Byte überzählig). Möglicherweise wurde sie unvollständig kopiert.`);
  const bad = invoices.filter(v => !v.closed || v.lines.reduce((a, l) => a + l.cent, 0) !== v.sumCent).length;
  if (bad) warnings.push(`${bad} von ${invoices.length} Rechnungen stimmen nicht mit ihrer Rechnungssumme überein oder sind unvollständig. Die Datei ist vermutlich abgeschnitten, die Summen sind dann zu niedrig.`);
  return { invoices, warnings };
}
