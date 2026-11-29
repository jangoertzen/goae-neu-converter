import type { Item } from './convert.ts';

export type Member = { nr: string; n: number; a: number; text: string };
export type Row = {
  grp: string; label: string; n: number; a: number; b: number; s: Item['s']; h: string;
  neu: string[]; text: string; members: Member[]; group: boolean; // group: mehrere alte Ziffern fallen kumuliert zusammen
};

const RANK: Item['s'][] = ['hoch', 'mittel', 'niedrig', 'ungemappt'];
const num = (a: string, b: string) => a.localeCompare(b, 'de', { numeric: true });

// Eine Zeile je alter Ziffer; fallen mehrere alte Ziffern in eine neue Leistung, zählt die Gruppe kumuliert.
export function ziffernRows(items: Item[]): Row[] {
  const g = new Map<string, Row & { m: Map<string, Member>; neuSet: Set<string> }>();
  for (const i of items) {
    const r = g.get(i.grp) ?? { grp: i.grp, label: '', n: 0, a: 0, b: 0, s: i.s, h: i.h, neu: [], text: i.text, members: [], group: i.alt.length > 1 || i.grp.includes('+') || i.grp.startsWith('tag:'), m: new Map(), neuSet: new Set() };
    r.n++; r.a += i.altCent; r.b += i.neuCent;
    if (RANK.indexOf(i.s) > RANK.indexOf(r.s)) r.s = i.s;
    i.neu.forEach(x => r.neuSet.add(x.nr));
    for (const a of i.alt) { const m = r.m.get(a.nr) ?? { nr: a.nr, n: 0, a: 0, text: i.text }; m.n++; m.a += a.cent; r.m.set(a.nr, m); }
    g.set(i.grp, r);
  }
  return [...g.values()].map(({ m, neuSet, ...r }) => {
    const members = [...m.values()].sort((x, y) => num(x.nr, y.nr));
    return { ...r, members, neu: [...neuSet].sort(num), label: members.map(x => x.nr).join(' + ') };
  });
}
