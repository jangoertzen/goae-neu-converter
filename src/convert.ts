import type { Invoice } from './pad.ts';

export type Rule = {
  kind: 'je' | 'kombi' | 'tag';
  wenn: string[];
  text?: string;       // Regex auf den Leistungstext
  min?: number;        // nur tag: mindestens so viele verschiedene Treffer von `text` am Tag
  volle?: string;      // nur tag: Regex, die `min` ersetzt (z. B. "Abdomen" = vollständige Untersuchung)
  sonst?: { nr: string; menge: number }[]; // nur je mit braucht: Ersatz, wenn die Hauptleistung fehlt (sonst entfällt die Leistung)
  braucht?: string[];  // nur je: gilt nur, wenn mindestens eine dieser GOÄneu-Ziffern am Tag vorkommt, sonst entfällt
  dann: { nr: string; menge: number }[] | 'entfaellt' | 'behalten';
  s: 'hoch' | 'mittel' | 'niedrig';
  h: string;
};
export type Cat = Record<string, { t: string; euro: number }>;
export type Fund = { typ: 'ausschluss' | 'kapitelB' | 'limit'; code: string; mit: string; cent: number }; // von der Umrechnung gestrichene Leistung
export type Item = {
  fund?: Fund[];
  inv: string; date: string; alt: { nr: string; cent: number }[]; neu: { nr: string; cent: number }[];
  altCent: number; neuCent: number; s: Rule['s'] | 'ungemappt'; h: string; key: string; text: string; grp: string; // grp: Zeilenschlüssel der Ziffernliste
};

const norm = (nr: string) => nr.replace(/H1$/, ''); // Laborzusatz H1 ignorieren
// Neben 116/117 sind andere Beratungs-, Gesprächs- und Untersuchungsleistungen des Kapitels B nicht berechnungsfähig.
const KAPITEL_B = new Set(['1', '2', '3', '4', '5', '6', '12', '13', '15', '16', '17', '18', '19', '20', '21']);
const COUNT: Record<string, number> = { zwei: 2, drei: 3, vier: 4, fünf: 5 };

// "Die Leistung nach Nummer A ist neben ... Nummer B oder C nicht berechnungsfähig" -> A: [B, C]
export function exclusions(cat: Cat): Record<string, string[]> {
  const out: Record<string, string[]> = {};
  for (const [nr, e] of Object.entries(cat)) {
    for (const m of e.t.matchAll(/(?:Die Leistung|Der Zuschlag) nach Nummer (\S+) ist neben ([^.]+?) nicht berechnungsfähig/g))
      if (m[1] === nr) out[nr] = [...(out[nr] ?? []), ...(m[2].match(/\b\d{1,5}[a-z]?\b/g) ?? []).filter(x => x !== nr)];
  }
  return out;
}

export function convert(invoices: Invoice[], rules: Rule[], cat: Cat, faktor = 1): Item[] {
  const out: Item[] = [];
  const excl = exclusions(cat);
  const maxPerDay = (nr: string, day: Set<string>) => {
    const t = cat[nr]?.t ?? '';
    if (nr === '3504' && day.has('3515')) return 2; // in Verbindung mit Reversibilitätstest
    const m = t.match(/bis zu (zwei|drei|vier|fünf)mal je Sitzung/);
    return m ? COUNT[m[1]] : /je Sitzung/.test(t) ? 1 : Infinity;
  };

  for (const inv of invoices) {
    const days = new Map<string, { nr: string; cent: number; text: string; used: boolean }[]>();
    for (const l of inv.lines) {
      const u = Math.max(1, l.n), per = Math.round(l.cent / u);
      for (let i = 0; i < u; i++) (days.get(l.date) ?? days.set(l.date, []).get(l.date)!).push({ nr: norm(l.nr), cent: per, text: l.text, used: false });
    }
    const invItems: Item[] = [];
    for (const [date, units] of [...days].sort((a, b) => a[0].localeCompare(b[0]))) {
      const dayItems: Item[] = [];
      const emit = (used: typeof units, r: Rule, dann: Rule['dann'] = r.dann) => {
        const alt = used.map(u => ({ nr: u.nr, cent: u.cent }));
        const altCent = alt.reduce((a, x) => a + x.cent, 0);
        const neu = dann === 'behalten' ? alt : dann === 'entfaellt' ? [] :
          dann.map(d => ({ nr: d.nr, cent: Math.round((cat[d.nr]?.euro ?? 0) * 100 * d.menge * faktor) }));
        dayItems.push({ inv: inv.id, date, alt, neu, altCent, neuCent: neu.reduce((a, x) => a + x.cent, 0), s: r.s, h: r.h, key: alt.map(a => a.nr).sort().join('+'), text: used.map(u => u.text).join(' '), grp: r.kind === 'je' ? alt[0].nr : r.kind === 'kombi' ? r.wenn.join('+') : 'tag:' + r.wenn[0] });
      };
      const run = (r: Rule) => {
        const re = r.text ? new RegExp(r.text, 'i') : null;
        const free = (nr: string) => units.filter(u => !u.used && u.nr === nr && (!re || re.test(u.text)));
        if (r.kind === 'kombi') {
          for (;;) {
            const pick = r.wenn.map(nr => free(nr)[0]);
            if (pick.some(p => !p)) break;
            pick.forEach(p => (p.used = true)); emit(pick, r);
          }
        } else if (r.kind === 'tag') {
          const all = r.wenn.flatMap(free);
          if (!all.length) return;
          if (r.min) {
            const txt = all.map(u => u.text).join(' ');
            const n = new Set((txt.match(new RegExp(r.text!, 'gi')) ?? []).map(x => x.toLowerCase())).size;
            if (n < r.min && !(r.volle && new RegExp(r.volle, 'i').test(txt))) return;
          }
          all.forEach(p => (p.used = true)); emit(all, r);
        } else for (const u of free(r.wenn[0])) {
          if (r.braucht) { // Zuschläge: nur mit passender Hauptleistung am selben Tag
            const have = new Set(dayItems.flatMap(i => i.neu.map(n => n.nr)));
            u.used = true; emit([u], r, r.braucht.some(n => have.has(n)) ? r.dann : (r.sonst ?? 'entfaellt')); continue;
          }
          u.used = true; emit([u], r);
        }
      };
      rules.filter(r => !r.braucht).forEach(run);
      rules.filter(r => r.braucht).forEach(run);
      for (const u of units) if (!u.used)
        dayItems.push({ inv: inv.id, date, alt: [{ nr: u.nr, cent: u.cent }], neu: [{ nr: u.nr, cent: u.cent }], altCent: u.cent, neuCent: u.cent, s: 'ungemappt', h: 'Keine Zuordnung – als unverändert angenommen', key: u.nr, text: u.text, grp: u.nr });
      limits(dayItems, excl, maxPerDay);
      invItems.push(...dayItems);
    }
    // Symptombezogene Untersuchung: 15 einmal je Behandlungsfall (hier: Rechnung), danach 16
    let seen15 = false;
    for (const i of invItems) for (const n of i.neu) if (n.nr === '15') {
      if (!seen15) { seen15 = true; continue; }
      n.nr = '16'; n.cent = Math.round((cat['16']?.euro ?? 0) * 100 * faktor); i.neuCent = i.neu.reduce((a, x) => a + x.cent, 0); i.h += ' (weitere Untersuchung im Behandlungsfall: 16 statt 15)';
    }
    out.push(...invItems);
  }
  return out;
}

// Abrechnungsgrenzen je Tag: Höchstzahl je Sitzung, Ausschlüsse ("nicht neben") und Kapitel-B-Sperre bei 116/117.
// Gestrichene Leistungen werden als Fund am Item vermerkt (Tab "Prüfung").
function limits(day: Item[], excl: Record<string, string[]>, maxPerDay: (nr: string, day: Set<string>) => number) {
  const drop = (i: Item, why: (n: { nr: string }) => { typ: Fund['typ']; mit: string; text: string } | null) => {
    const keep: Item['neu'] = [];
    for (const n of i.neu) {
      const w = why(n);
      if (!w) { keep.push(n); continue; }
      (i.fund ??= []).push({ typ: w.typ, code: n.nr, mit: w.mit, cent: n.cent });
      i.h += ` (${w.text})`;
    }
    if (keep.length !== i.neu.length) { i.neu = keep; i.neuCent = keep.reduce((a, x) => a + x.cent, 0); }
  };
  const present = () => new Set(day.filter(i => i.s !== 'ungemappt').flatMap(i => i.neu.map(n => n.nr)));
  const have = present();
  const check = have.has('116') ? '116' : have.has('117') ? '117' : '';
  if (check) for (const i of day) drop(i, n => (KAPITEL_B.has(n.nr) ? { typ: 'kapitelB', mit: check, text: `neben ${check} nicht berechnungsfähig` } : null));
  for (const i of day) { // Ausschlüsse nach den Legenden
    if (i.s === 'ungemappt') continue;
    const now = present();
    drop(i, n => { const hit = (excl[n.nr] ?? []).filter(x => now.has(x)); return hit.length ? { typ: 'ausschluss', mit: hit.join(', '), text: 'laut Legende neben anderer Leistung nicht berechnungsfähig' } : null; });
  }
  const count = new Map<string, number>(), dayCodes = present();
  for (const i of day) {
    if (i.s === 'ungemappt') continue;
    drop(i, n => { const c = (count.get(n.nr) ?? 0) + 1; count.set(n.nr, c); return c <= maxPerDay(n.nr, dayCodes) ? null : { typ: 'limit', mit: String(maxPerDay(n.nr, dayCodes)) + 'x je Sitzung', text: 'je Sitzung begrenzt' }; });
  }
}
