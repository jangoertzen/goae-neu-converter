// PAD-Export (Tomedo): feste Satzlänge 128 Byte, CP850.
export type Line = { date: string; nr: string; n: number; faktor: number; cent: number; einfachCent: number; text: string };
export type Invoice = { id: string; lines: Line[]; sumCent: number };

const HI = 'ÇüéâäàåçêëèïîìÄÅÉæÆôöòûùÿÖÜø£Ø×ƒáíóúñÑªº¿®¬½¼¡«»░▒▓│┤ÁÂÀ©╣║╗╝¢¥┐└┴┬├─┼ãÃ╚╔╩╦╠═╬¤ðÐÊËÈıÍÎÏ┘┌█▄¦Ì▀ÓßÔÒõÕµþÞÚÛÙýÝ¯´­±‗¾¶§÷¸°¨·¹³²■ ';
const cp850 = (b: Uint8Array) => { let s = ''; for (const c of b) s += c < 128 ? String.fromCharCode(c) : HI[c - 128]; return s; };

export function parsePad(bytes: Uint8Array): Invoice[] {
  const s = cp850(bytes);
  const inv = new Map<string, Invoice>();
  for (let i = 0; i + 128 <= s.length; i += 128) {
    const r = s.slice(i, i + 128), id = r.slice(0, 10), type = r.slice(12, 15);
    if (type === '200') inv.set(id, { id, lines: [], sumCent: 0 });
    const v = inv.get(id);
    if (!v) continue;
    if (type === '900') v.sumCent = +r.slice(16, 24);
    if (type !== '700') continue;
    const nr = r.slice(21, 29).trim(), text = r.slice(73).trim();
    if (/\d/.test(nr) || +r.slice(42, 49) > 0) { // auch Buchstaben-Zuschläge (A–D)
      const d = r.slice(15, 21);
      v.lines.push({ date: `20${d.slice(4)}-${d.slice(2, 4)}-${d.slice(0, 2)}`, nr, n: +r.slice(29, 33), faktor: +r.slice(33, 36) / 10, cent: +r.slice(42, 49), einfachCent: +r.slice(50, 57), text });
    } else if (v.lines.length && text) v.lines.at(-1)!.text += ' ' + text; // Fortsetzungszeile
  }
  return [...inv.values()];
}
