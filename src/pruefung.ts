import type { Cat, Item } from './convert.ts';

// Ergebnis der Prüfung: gestrichene Leistungen (verbotene Kombinationen, Höchstzahlen) und mögliche Lücken.
export type Befund = {
  typ: 'ausschluss' | 'kapitelB' | 'limit' | 'luecke';
  code: string;   // betroffene GOÄneu-Ziffer
  mit: string;    // Gegenstück (Ausschlussziffer, Basisleistung, Höchstzahl)
  inv: string; date: string; cent: number; // cent: gestrichener bzw. möglicher Betrag
  text: string;
};
export const TYP: Record<Befund['typ'], string> = {
  ausschluss: 'Verbotene Kombination (nicht nebeneinander berechnungsfähig)',
  kapitelB: 'Kapitel-B-Leistung neben Check-up 116/117',
  limit: 'Höchstzahl je Sitzung überschritten',
  luecke: 'Mögliche Lücke: Zuschlag fehlt',
};

// Basisleistungen eines Zuschlags aus der Legende: "Zuschlag zu der Leistung nach Nummer A, B oder C für …"
export function basisLeistungen(cat: Cat): Record<string, string[]> {
  const out: Record<string, string[]> = {};
  for (const [nr, e] of Object.entries(cat)) {
    const m = e.t.match(/^Zuschlag zu (?:der Leistung|den Leistungen|dem Zuschlag) nach Nummer (.+?) (?:für|bei|je|zur)\b/);
    if (m) out[nr] = m[1].match(/\b\d{1,5}[a-z]?\b/g) ?? [];
  }
  return out;
}

export function pruefen(items: Item[], cat: Cat, opt = { minFaelle: 5, minAnteil: 0.6 }): Befund[] {
  const out: Befund[] = [];
  for (const i of items) for (const f of i.fund ?? []) out.push({ typ: f.typ, code: f.code, mit: f.mit, inv: i.inv, date: i.date, cent: f.cent, text: i.h });

  // Lücken: Zuschlag Z wird in den eigenen Daten regelmäßig zu Basisleistung B abgerechnet, fehlt aber an anderen Tagen mit B.
  const basis = basisLeistungen(cat);
  const days = new Map<string, Set<string>>();
  for (const i of items) if (i.s !== 'ungemappt') { const k = i.inv + '|' + i.date; const s = days.get(k) ?? days.set(k, new Set()).get(k)!; i.neu.forEach(n => s.add(n.nr)); }
  const baseDays = new Map<string, number>(), co = new Map<string, number>();
  for (const s of days.values()) for (const z of s) for (const b of basis[z] ?? []) if (s.has(b)) { co.set(b + '>' + z, (co.get(b + '>' + z) ?? 0) + 1); }
  for (const s of days.values()) for (const b of s) baseDays.set(b, (baseDays.get(b) ?? 0) + 1);
  for (const [k, n] of co) {
    const [b, z] = k.split('>'), total = baseDays.get(b) ?? 0;
    if (n < opt.minFaelle || n / total < opt.minAnteil || n === total) continue;
    for (const [day, s] of days) {
      if (!s.has(b) || s.has(z)) continue;
      const [inv, date] = day.split('|');
      out.push({ typ: 'luecke', code: z, mit: b, inv, date, cent: Math.round((cat[z]?.euro ?? 0) * 100),
        text: `Zuschlag ${z} wird in Ihren Daten in ${Math.round((n / total) * 100)} % der Tage mit ${b} berechnet (${n} von ${total}), fehlt hier. Prüfen, ob die Voraussetzung erfüllt war.` });
    }
  }
  return out;
}
