import type { Cat, Item } from './convert.ts';

export type OptRule = {
  id: string; name: string;
  typ: 'belegt' | 'potenzial'; // belegt: Leistung ergibt sich aus den Rechnungsdaten; potenzial: nur wenn tatsächlich erbracht
  op: 'add' | 'replace';
  scope?: 'tag' | 'rechnung';
  hat?: string[];       // diese GOÄneu-Ziffern müssen am Tag vorkommen
  altHat?: string[];    // mindestens eine dieser alten Ziffern kam am Tag vor
  nicht?: string[];     // keine dieser Ziffern darf am Tag vorkommen (Ausschlüsse)
  text?: string;        // Regex auf Leistungstexte des Tages
  textNicht?: string;   // Regex darf nicht passen
  ersetze?: string[];   // nur replace: diese Ziffern fallen weg
  dann: string[];       // Ziffer oder 'Ziffer?Regex' (nur wenn Regex auf den Tagestext passt)
  h: string;
};
export type Suggestion = { rule: string; inv: string; date: string; deltaCent: number; neu: string };

export function optimize(items: Item[], rules: OptRule[], cat: Cat, faktor = 1): Suggestion[] {
  const out: Suggestion[] = [];
  const price = (nr: string) => Math.round((cat[nr]?.euro ?? 0) * 100 * faktor);
  const days = new Map<string, Item[]>();
  for (const i of items) (days.get(i.inv + '|' + i.date) ?? days.set(i.inv + '|' + i.date, []).get(i.inv + '|' + i.date)!).push(i);
  const firstDay = new Map<string, string>(); // erster Tag je Rechnung (für scope "rechnung")
  for (const i of items) if (!firstDay.has(i.inv) || i.date < firstDay.get(i.inv)!) firstDay.set(i.inv, i.date);

  for (const day of days.values()) {
    const { inv, date } = day[0];
    const neuSet = new Set(day.flatMap(i => i.neu.map(n => n.nr)));
    const altSet = new Set(day.flatMap(i => i.alt.map(a => a.nr)));
    const text = day.map(i => i.text).join(' ');
    for (const r of rules) {
      if (r.scope === 'rechnung' && firstDay.get(inv) !== date) continue;
      if (r.hat?.some(n => !neuSet.has(n))) continue;
      if (r.altHat && !r.altHat.some(n => altSet.has(n))) continue;
      if (r.nicht?.some(n => neuSet.has(n))) continue;
      if (r.text && !new RegExp(r.text, 'i').test(text)) continue;
      if (r.textNicht && new RegExp(r.textNicht, 'i').test(text)) continue;
      const parts = r.dann.map(d => { const q = d.indexOf('?'); return q < 0 ? { nr: d, re: '' } : { nr: d.slice(0, q), re: d.slice(q + 1) }; })
        .filter(p => !neuSet.has(p.nr) && (!p.re || new RegExp(p.re, 'i').test(text)));
      if (!parts.length) continue;
      const gain = parts.reduce((a, p) => a + price(p.nr), 0) - (r.op === 'replace' ? (r.ersetze ?? []).reduce((a, n) => a + price(n), 0) : 0);
      if (gain <= 0) continue; // nur echte Verbesserungen
      out.push({ rule: r.id, inv, date, deltaCent: gain, neu: parts.map(p => p.nr).join('+') });
      parts.forEach(p => neuSet.add(p.nr)); r.ersetze?.forEach(n => neuSet.delete(n));
    }
  }
  return out;
}
