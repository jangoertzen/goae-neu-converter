import { Fragment, useEffect, useMemo, useRef, useState } from 'react';
import { parsePadChecked, type Invoice } from './pad.ts';
import { convert, type Cat, type Rule } from './convert.ts';
import { ziffernRows, type Row } from './ziffern.ts';
import { optimize, type OptRule } from './optimize.ts';
import { pruefen, TYP, type Befund } from './pruefung.ts';
import catalog from './data/goae-neu.json';
import defaultRules from './data/rules.json';
import optRules from './data/optimize.json';

const cat: Cat = Object.fromEntries((catalog as { nr: string; t: string; euro: number }[]).map(e => [e.nr, e]));
const eur = (c: number) => (c / 100).toLocaleString('de-DE', { style: 'currency', currency: 'EUR' });
const sgn = (c: number) => (c > 0 ? '+' : c < 0 ? '−' : '') + eur(Math.abs(c));
const LS = 'goae-rules';
const loadRules = (): Rule[] => { try { return JSON.parse(localStorage.getItem(LS) ?? '') ?? defaultRules; } catch { return defaultRules as Rule[]; } };
const TABS = ['Befund', 'Ziffern', 'Rechnungen', 'Prüfung', 'Optimierung', 'Zuordnung', 'Eingabe'] as const;
type Tab = (typeof TABS)[number];
type Sort = 'd' | 'a' | 'b' | 'n';

const Arrow = ({ d, plain }: { d: number; plain?: boolean }) => (
  <svg className={'arrow ' + (plain ? '' : d > 0 ? 'pos' : d < 0 ? 'neg' : '')} width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
    {d > 0 ? <path d="M7 12V3M3 6.5 7 2.5l4 4" /> : d < 0 ? <path d="M7 2v9M3 7.5 7 11.5l4-4" /> : <path d="M2.5 7h9" />}
  </svg>
);
const Chevron = ({ open }: { open: boolean }) => (
  <svg className={'chev' + (open ? ' open' : '')} width="12" height="12" viewBox="0 0 12 12" aria-hidden="true"><path d="M4 2.5 8 6l-4 3.5" /></svg>
);
const Bar = ({ v, max }: { v: number; max: number }) => (
  <span className="bar" role="img" aria-label={`Abweichung ${sgn(v)}`}>
    <i className={v < 0 ? 'neg' : 'pos'} style={{ width: max ? Math.min(50, (Math.abs(v) / max) * 50) + '%' : 0, [v < 0 ? 'right' : 'left']: '50%' }} />
  </span>
);

export function App() {
  const [invoices, setInvoices] = useState<Invoice[]>([]);
  const [fileInfo, setFileInfo] = useState('');
  const [rules, setRules] = useState<Rule[]>(loadRules);
  const [rulesTxt, setRulesTxt] = useState(() => JSON.stringify(loadRules(), null, 1));
  const [faktor, setFaktor] = useState(1);
  const [monate, setMonate] = useState(1);
  const [tab, setTab] = useState<Tab>('Befund');
  const [filter, setFilter] = useState('alle');
  const [sort, setSort] = useState<Sort>('d');
  const [desc, setDesc] = useState(true);
  const [view, setView] = useState<'neu' | 'opt'>('opt');
  const [open, setOpen] = useState<string[]>([]);
  const [off, setOff] = useState<string[]>((optRules as OptRule[]).filter(r => r.typ === 'potenzial').map(r => r.id));
  const [manual, setManual] = useState('');
  const [err, setErr] = useState('');
  const [notices, setNotices] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const [dragging, setDragging] = useState(false);
  const [openInv, setOpenInv] = useState<string[]>([]);
  const [openFund, setOpenFund] = useState<string[]>([]);
  type InvKey = 'id' | 'd1' | 'n' | 'a' | 'b' | 'dn' | 'bo' | 'do';
  const [invSort, setInvSort] = useState<{ key: InvKey; desc: boolean }>({ key: 'do', desc: false }); // Standard: größte Verluste zuerst
  const [onlyLoss, setOnlyLoss] = useState(false);
  const loadRef = useRef<(f: File[]) => void>(() => {});

  const items = useMemo(() => convert(invoices, rules, cat, faktor), [invoices, rules, faktor]);
  const sugAll = useMemo(() => optimize(items, optRules as OptRule[], cat, faktor), [items, faktor]);
  const sug = sugAll.filter(x => !off.includes(x.rule));
  const rows = useMemo(() => ziffernRows(items), [items]);
  const alt = rows.reduce((a, r) => a + r.a, 0), base = rows.reduce((a, r) => a + r.b, 0);
  const gain = sug.reduce((a, x) => a + x.deltaCent, 0);
  const pct = (c: number) => (alt ? ((c / alt) * 100).toFixed(1).replace('.', ',') : '0') + ' %';
  const unsicher = rows.filter(r => r.s === 'niedrig' || r.s === 'ungemappt').reduce((a, r) => a + r.b - r.a, 0);

  const shown = useMemo(() => {
    const k = (r: Row) => (sort === 'd' ? Math.abs(r.b - r.a) : sort === 'a' ? r.a : sort === 'b' ? r.b : r.n);
    return rows.filter(r => filter === 'alle' || r.s === filter).sort((x, y) => (desc ? k(y) - k(x) : k(x) - k(y)));
  }, [rows, filter, sort, desc]);
  const max = Math.max(1, ...rows.map(r => Math.abs(r.b - r.a)), ...sug.map(x => x.deltaCent));
  const invRows = useMemo(() => {
    const m = new Map<string, { id: string; n: number; a: number; b: number; opt: number; d1: string; d2: string; items: typeof items; sug: typeof sug }>();
    for (const i of items) {
      const r = m.get(i.inv) ?? { id: i.inv, n: 0, a: 0, b: 0, opt: 0, d1: i.date, d2: i.date, items: [], sug: [] };
      r.n += i.alt.length; r.a += i.altCent; r.b += i.neuCent; r.items.push(i);
      if (i.date < r.d1) r.d1 = i.date; if (i.date > r.d2) r.d2 = i.date;
      m.set(i.inv, r);
    }
    for (const s of sug) { const r = m.get(s.inv); if (r) { r.opt += s.deltaCent; r.sug.push(s); } }
    return [...m.values()];
  }, [items, sug]);
  const shownInv = useMemo(() => {
    const val = (r: (typeof invRows)[0]): number | string => ({ id: r.id, d1: r.d1, n: r.n, a: r.a, b: r.b, dn: r.b - r.a, bo: r.b + r.opt, do: r.b + r.opt - r.a })[invSort.key];
    const v = invRows.filter(r => !onlyLoss || r.b + r.opt < r.a);
    return v.sort((x, y) => {
      const p = val(x), q = val(y), c = typeof p === 'string' ? p.localeCompare(q as string) : (p as number) - (q as number);
      return (invSort.desc ? -c : c) || x.id.localeCompare(y.id);
    });
  }, [invRows, invSort, onlyLoss]);
  const maxInv = Math.max(1, ...invRows.map(r => Math.abs(r.b + r.opt - r.a)));
  const befunde = useMemo(() => pruefen(items, cat), [items]);
  const fundGroups = useMemo(() => {
    const g = new Map<string, { key: string; typ: Befund['typ']; code: string; mit: string; list: Befund[]; cent: number }>();
    for (const b of befunde) { const k = b.typ + '|' + b.code + '|' + b.mit; const o = g.get(k) ?? { key: k, typ: b.typ, code: b.code, mit: b.mit, list: [], cent: 0 }; o.list.push(b); o.cent += b.cent; g.set(k, o); }
    return [...g.values()].sort((x, y) => y.cent - x.cent);
  }, [befunde]);
  const zeitraum = useMemo(() => {
    const d = items.map(i => i.date).sort();
    if (!d.length) return null;
    const mo = (s: string) => +s.slice(0, 4) * 12 + +s.slice(5, 7);
    return { von: d[0], bis: d.at(-1)!, monate: Math.max(1, mo(d.at(-1)!) - mo(d[0]) + 1) };
  }, [items]);
  const invHead = (key: InvKey, t: string, cls = '') => (
    <th className={cls} aria-sort={invSort.key === key ? (invSort.desc ? 'descending' : 'ascending') : 'none'}>
      <button className="th" onClick={() => setInvSort(s => (s.key === key ? { key, desc: !s.desc } : { key, desc: key === 'a' || key === 'b' || key === 'bo' || key === 'n' }))}>{t}{invSort.key === key && <Arrow d={invSort.desc ? -1 : 1} plain />}</button>
    </th>
  );
  const dDate = (s: string) => s.split('-').reverse().join('.');
  const optRows = useMemo(() => (optRules as OptRule[]).filter(r => !off.includes(r.id)).map(r => {
    const m = sug.filter(x => x.rule === r.id); return { r, n: m.length, d: m.reduce((a, x) => a + x.deltaCent, 0) };
  }).filter(x => x.n), [sug, off]);

  async function load(list: FileList | File[] | null) {
    const files = list ? [...list] : [];
    if (!files.length) return;
    setErr(''); setNotices([]); setLoading(true);
    try {
      const all = new Map<string, Invoice>(invoices.map(v => [v.id, v])), warn: string[] = []; // neue Dateien werden zu den geladenen hinzugefügt
      let dup = 0;
      for (const f of files) {
        const { invoices: inv, warnings } = parsePadChecked(new Uint8Array(await f.arrayBuffer()));
        if (!inv.length) throw new Error(`„${f.name}“ enthält keine Rechnungen. Erwartet wird die PAD-Abrechnungsdatei aus Tomedo (Satzarten 200 und 700), keine PDF- oder Textdatei.`);
        warnings.forEach(w => warn.push(files.length > 1 ? `${f.name}: ${w}` : w));
        for (const v of inv) { if (all.has(v.id)) dup++; else all.set(v.id, v); }
      }
      if (dup) warn.push(`${dup} doppelte Rechnungen (gleiche Rechnungsnummer schon geladen) wurden nur einmal gezählt.`);
      setInvoices([...all.values()]); setFileInfo(prev => [prev, ...files.map(f => f.name)].filter(Boolean).join(', ')); setNotices(warn); setTab('Befund');
    } catch (e) {
      // Bisherige Daten bleiben bestehen; die Meldung sagt das ausdrücklich.
      setErr(String((e as Error).message ?? e) + (invoices.length ? ' Die zuvor geladenen Daten bleiben unverändert.' : ''));
    } finally { setLoading(false); }
  }
  function addManual() {
    const lines = manual.split('\n').map(l => l.trim().split(/[;\t]/)).filter(c => c[0]).map(c => ({
      date: new Date().toISOString().slice(0, 10), nr: c[0].trim(), n: +(c[2] || 1), faktor: 0, cent: Math.round(+(c[1] ?? '').replace(',', '.') * 100), einfachCent: 0, text: '',
    }));
    if (!lines.length || lines.some(l => !isFinite(l.cent))) return setErr('Format je Zeile: Ziffer;Betrag in € (;Anzahl), zum Beispiel 7;21,45');
    setErr(''); setInvoices(v => [...v, { id: 'manuell-' + (v.length + 1), lines, sumCent: lines.reduce((a, l) => a + l.cent, 0) }]); setManual('');
  }
  function applyRules() {
    try { const r = JSON.parse(rulesTxt); if (!Array.isArray(r)) throw 0; setRules(r); localStorage.setItem(LS, JSON.stringify(r)); setErr(''); } catch { setErr('Die Regeln sind kein gültiges JSON. Prüfe Klammern und Anführungszeichen.'); }
  }
  const csv = () => {
    const out = ['Alt;Neu;Anzahl;Alt EUR;Neu EUR;Differenz EUR;Sicherheit;Hinweis', ...shown.map(g => [g.label, g.neu.join('+') || '–', g.n, g.a / 100, g.b / 100, (g.b - g.a) / 100, g.s, g.h].join(';').replace(/\./g, ','))];
    const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob(['﻿' + out.join('\n')], { type: 'text/csv' })); a.download = 'goae-vergleich.csv'; a.click();
  };
  const head = (k: Sort, t: string, cls = '') => (
    <th className={cls} aria-sort={sort === k ? (desc ? 'descending' : 'ascending') : 'none'}>
      <button className="th" onClick={() => (sort === k ? setDesc(!desc) : (setSort(k), setDesc(true)))}>{t}{sort === k && <Arrow d={desc ? -1 : 1} plain />}</button>
    </th>
  );

  const ZifferTable = ({ list }: { list: Row[] }) => (
    <div className="tw"><table className="zt">
      <thead><tr><th>Alte Ziffer</th><th>Neu</th>{head('n', 'Anz.', 'n')}{head('a', 'Alt €', 'n')}{head('b', 'Neu €', 'n')}{head('d', 'Δ €', 'n')}<th className="bars">Abweichung</th><th>Sicherheit</th></tr></thead>
      <tbody>
        {list.map(r => {
          const d = r.b - r.a, isOpen = open.includes(r.grp);
          const title = r.group ? r.h : r.text.replace(/\s+/g, ' ');
          return (
            <Fragment key={r.grp}>
              <tr className={r.group ? 'grp' : ''}>
                <td>{r.group
                  ? <button className="tog" aria-expanded={isOpen} onClick={() => setOpen(o => (isOpen ? o.filter(x => x !== r.grp) : [...o, r.grp]))}><Chevron open={isOpen} />{r.label}</button>
                  : <span className="nr">{r.label}</span>}
                  <span className="sub" title={r.group ? r.h : r.text}>{title}</span><span className="mob"><span className={'tag ' + r.s}>{r.s}</span> Neu: {r.neu.join(' + ') || 'entfällt'} · {eur(r.b)}</span></td>
                <td className="neu" title={r.neu.map(n => `${n}: ${(cat[n]?.t ?? '').slice(0, 100)}`).join('\n')}>{r.neu.join(' + ') || 'entfällt'}</td>
                <td className="n">{r.n}</td><td className="n">{eur(r.a)}</td><td className="n">{eur(r.b)}</td>
                <td className={'n ' + (d < 0 ? 'neg' : d > 0 ? 'pos' : '')}><Arrow d={d} />{sgn(d)}</td>
                <td className="bars"><Bar v={d} max={max} /></td><td><span className={'tag ' + r.s}>{r.s}</span></td>
              </tr>
              {r.group && isOpen && r.members.map(m => (
                <tr key={r.grp + m.nr} className="mem"><td><span className="nr">{m.nr}</span><span className="sub">{m.text.replace(/\s+/g, ' ')}</span></td><td /><td className="n">{m.n}</td><td className="n">{eur(m.a)}</td><td /><td /><td /><td /></tr>
              ))}
            </Fragment>
          );
        })}
        {!list.length && <tr><td colSpan={8} className="empty">Keine Ziffern mit dieser Sicherheit.</td></tr>}
      </tbody>
    </table></div>
  );

  loadRef.current = load;
  useEffect(() => { // Datei ins Fenster ziehen: sonst öffnet der Browser sie und die App geht verloren
    const stop = (e: DragEvent) => { if (e.dataTransfer?.types.includes('Files')) { e.preventDefault(); setDragging(e.type !== 'drop' && e.type !== 'dragleave'); } };
    const drop = (e: DragEvent) => { stop(e); if (e.dataTransfer?.files.length) loadRef.current([...e.dataTransfer.files]); };
    const leave = (e: DragEvent) => { if (!e.relatedTarget) setDragging(false); };
    addEventListener('dragover', stop); addEventListener('dragenter', stop); addEventListener('drop', drop); addEventListener('dragleave', leave);
    return () => { removeEventListener('dragover', stop); removeEventListener('dragenter', stop); removeEventListener('drop', drop); removeEventListener('dragleave', leave); };
  }, []);
  const loaded = invoices.length > 0;
  return (
    <>
      {dragging && <div className="drop" aria-hidden="true">Datei hier loslassen</div>}
      <header className="top">
        <div><h1>GOÄ → GOÄneu</h1><p>Umsatzvergleich auf Basis des Entwurfs vom 15.07.2026. Alle Daten bleiben in diesem Browser.</p></div>
        <div className="hbtns">{loaded && <button className="ghost" onClick={() => { if (!confirm(`Alle ${invoices.length} geladenen Rechnungen aus dieser Sitzung entfernen? Die Dateien selbst bleiben unverändert.`)) return; setInvoices([]); setFileInfo(''); setNotices([]); setErr(''); setOpen([]); setOpenInv([]); }}>Alle entfernen</button>}
        <label className="file">{loaded ? 'Dateien hinzufügen' : 'Datei wählen'}<input type="file" multiple accept=".dat,.DAT,.txt" onChange={e => { load(e.target.files); e.target.value = ''; }} /></label></div>
      </header>
      <nav className="tabs" role="tablist">
        {TABS.map(t => <button key={t} role="tab" aria-selected={tab === t} className={tab === t ? 'on' : ''} onClick={() => setTab(t)}>{t}</button>)}
      </nav>
      <main>
        {loading && <p className="note" role="status">Datei wird gelesen …</p>}
        {err && <p className="err" role="alert">{err}</p>}
        {notices.map((w, i) => <p key={i} className="warn" role="alert">{w}</p>)}

        {tab === 'Befund' && (loaded ? <>
          <section className="befund" aria-label="Befundkopf">
            <div><span>GOÄ alt</span><b>{eur(alt)}</b><small>{invoices.length} Rechnungen · {fileInfo || 'manuelle Eingabe'}</small></div>
            <div><span>GOÄneu nicht optimiert</span><b className={base < alt ? 'neg' : 'pos'}><Arrow d={base - alt} />{eur(base)}</b><small className={base < alt ? 'neg' : 'pos'}>{sgn(base - alt)} ({pct(base - alt)}) · Jahr {sgn(((base - alt) * 12) / monate)}</small></div>
            <div><span>GOÄneu optimiert</span><b className={base + gain < alt ? 'neg' : 'pos'}><Arrow d={base + gain - alt} />{eur(base + gain)}</b><small className={base + gain < alt ? 'neg' : 'pos'}>{sgn(base + gain - alt)} ({pct(base + gain - alt)}) · Jahr {sgn(((base + gain - alt) * 12) / monate)}</small></div>
            <div><span>Optimierungsgewinn</span><b className="pos"><Arrow d={gain} />{sgn(gain)}</b><small>{sug.length} Vorschläge aktiv</small></div>
          </section>
          <div className="settings">
            <label>Faktor auf GOÄneu-Satz (Vereinbarung §2)<input type="number" step="0.1" min="1" value={faktor} onChange={e => setFaktor(+e.target.value || 1)} /></label>
            <label>Monate in den Daten<input type="number" min="1" value={monate} onChange={e => setMonate(Math.max(1, +e.target.value || 1))} /></label>
            {zeitraum && <p>Leistungstage von {dDate(zeitraum.von)} bis {dDate(zeitraum.bis)} (etwa {zeitraum.monate} Kalendermonate). Einzelne Leistungstage können weit zurückliegen; stelle die Monate nach den abgerechneten Zeiträumen ein. <button className="mini" onClick={() => setMonate(zeitraum.monate)}>{zeitraum.monate} Monate übernehmen</button></p>}
            <p>Unsichere Zuordnung (niedrig, ungemappt) im nicht optimierten Ergebnis: <b className={unsicher < 0 ? 'neg' : 'pos'}>{sgn(unsicher)}</b>. Die Zuordnung alt → neu ist eine fachliche Einschätzung und gehört geprüft.</p>
          </div>
          <h2>Größte Abweichungen</h2>
          <ZifferTable list={[...rows].sort((x, y) => Math.abs(y.b - y.a) - Math.abs(x.b - x.a)).slice(0, 8)} />
        </> : (
          <section className="leer">
            <h2>Noch keine Daten</h2>
            <p>Wähle oben die PAD-Abrechnungsdatei aus Tomedo (zum Beispiel <code>….dat</code>) oder ziehe sie in dieses Fenster. Du kannst mehrere Monate gleichzeitig laden.</p>
            <p>Die Datei wird nur in diesem Browser gelesen. Es gibt kein Backend und keinen Upload. Alternativ gibst du Rechnungen im Tab Eingabe von Hand ein.</p>
          </section>
        ))}

        {tab === 'Ziffern' && (loaded ? <>
          <div className="controls">
            <label>Ansicht<select value={view} onChange={e => setView(e.target.value as 'neu' | 'opt')}><option value="neu">nicht optimiert</option><option value="opt">optimiert</option></select></label>
            <label>Sicherheit<select value={filter} onChange={e => setFilter(e.target.value)}>{['alle', 'hoch', 'mittel', 'niedrig', 'ungemappt'].map(s => <option key={s}>{s}</option>)}</select></label>
            <button onClick={() => setOpen(open.length ? [] : rows.filter(r => r.group).map(r => r.grp))}>{open.length ? 'Alle zuklappen' : 'Alle aufklappen'}</button>
            <button onClick={csv}>CSV exportieren</button>
          </div>
          <ZifferTable list={shown} />
          {view === 'opt' && <>
            <h2>Optimierungsschicht</h2>
            <p className="note">Liegt über dem Ergebnis oben und verändert es nicht. Zeigt nur aktive Vorschläge.</p>
            <div className="tw"><table className="os"><thead><tr><th>Vorschlag</th><th>Art</th><th className="n">Treffer</th><th className="n">Δ €</th><th className="bars">Abweichung</th></tr></thead>
              <tbody>{optRows.map(({ r, n, d }) => <tr key={r.id}><td>{r.name}</td><td><span className="tag">{r.typ}</span></td><td className="n">{n}</td><td className="n pos"><Arrow d={d} />{sgn(d)}</td><td className="bars"><Bar v={d} max={max} /></td></tr>)}
                {!optRows.length && <tr><td colSpan={5} className="empty">Kein Vorschlag aktiv.</td></tr>}</tbody></table></div>
          </>}
          <p className="sum">Summe {view === 'opt' ? 'optimiert' : 'nicht optimiert'}: Alt {eur(alt)} · Neu {eur(view === 'opt' ? base + gain : base)} · <b className={(view === 'opt' ? base + gain : base) < alt ? 'neg' : 'pos'}>{sgn((view === 'opt' ? base + gain : base) - alt)}</b></p>
        </> : <p className="empty">Lade zuerst eine Datei im Kopfbereich.</p>)}

        {tab === 'Rechnungen' && (loaded ? <>
          <p className="note">Jede geladene Rechnung mit ihrem Gewinn oder Verlust. Die Rechnungen sind nur über die Rechnungsnummer erkennbar, Namen und Diagnosen liest die App nicht ein. Über „Entfernen“ nimmst du eine Rechnung aus der Auswertung (die Datei bleibt unverändert).</p>
          <div className="controls">
            <label className="chk"><input type="checkbox" checked={onlyLoss} onChange={e => setOnlyLoss(e.target.checked)} />Nur Rechnungen mit Verlust</label>
            <button onClick={() => setOpenInv(openInv.length ? [] : shownInv.map(r => r.id))}>{openInv.length ? 'Alle zuklappen' : 'Alle aufklappen'}</button>
            <span className="count">{shownInv.length} von {invRows.length} Rechnungen</span>
          </div>
          <div className="tw"><table className="rt">
            <thead><tr>{invHead('id', 'Rechnung')}{invHead('d1', 'Leistungstage')}{invHead('n', 'Pos.', 'n')}{invHead('a', 'Alt €', 'n')}{invHead('b', 'Neu €', 'n')}{invHead('dn', 'Δ nicht opt.', 'n')}{invHead('bo', 'Neu optimiert €', 'n')}{invHead('do', 'Δ optimiert', 'n')}<th className="bars">Abweichung</th><th></th></tr></thead>
            <tbody>{shownInv.map(r => {
              const d1 = r.b - r.a, d2 = r.b + r.opt - r.a, isOpen = openInv.includes(r.id);
              return (
                <Fragment key={r.id}>
                  <tr>
                    <td><button className="tog" aria-expanded={isOpen} onClick={() => setOpenInv(o => (isOpen ? o.filter(x => x !== r.id) : [...o, r.id]))}><Chevron open={isOpen} />{r.id}</button></td>
                    <td>{r.d1 === r.d2 ? dDate(r.d1) : dDate(r.d1) + ' – ' + dDate(r.d2)}</td><td className="n">{r.n}</td>
                    <td className="n">{eur(r.a)}</td><td className="n">{eur(r.b)}</td>
                    <td className={'n ' + (d1 < 0 ? 'neg' : d1 > 0 ? 'pos' : '')}><Arrow d={d1} />{sgn(d1)}</td>
                    <td className="n">{eur(r.b + r.opt)}</td>
                    <td className={'n ' + (d2 < 0 ? 'neg' : d2 > 0 ? 'pos' : '')}><Arrow d={d2} />{sgn(d2)}</td>
                    <td className="bars"><Bar v={d2} max={maxInv} /></td>
                    <td><button className="mini" aria-label={'Rechnung ' + r.id + ' entfernen'} onClick={() => setInvoices(v => v.filter(x => x.id !== r.id))}>Entfernen</button></td>
                  </tr>
                  {isOpen && <tr className="detail"><td colSpan={10}>
                    <table className="dt"><thead><tr><th>Tag</th><th>Alt</th><th>Neu</th><th className="n">Alt €</th><th className="n">Neu €</th><th className="n">Δ €</th><th>Sicherheit</th></tr></thead>
                      <tbody>
                        {[...r.items].sort((x, y) => x.date.localeCompare(y.date)).map((i, k) => (
                          <tr key={k}><td>{dDate(i.date)}</td><td>{i.alt.map(x => x.nr).join(' + ')}<span className="sub">{i.text.replace(/\s+/g, ' ')}</span></td>
                            <td>{i.neu.map(x => x.nr).join(' + ') || 'entfällt'}{i.h && <span className="sub">{i.h}</span>}</td>
                            <td className="n">{eur(i.altCent)}</td><td className="n">{eur(i.neuCent)}</td>
                            <td className={'n ' + (i.neuCent < i.altCent ? 'neg' : i.neuCent > i.altCent ? 'pos' : '')}>{sgn(i.neuCent - i.altCent)}</td><td><span className={'tag ' + i.s}>{i.s}</span></td></tr>
                        ))}
                        {r.sug.map((s, k) => <tr key={'o' + k} className="optrow"><td>{dDate(s.date)}</td><td>Optimierung</td><td>{s.neu}<span className="sub">{(optRules as OptRule[]).find(o => o.id === s.rule)?.name}</span></td><td /><td /><td className="n pos">{sgn(s.deltaCent)}</td><td><span className="tag">optimiert</span></td></tr>)}
                      </tbody></table>
                  </td></tr>}
                </Fragment>
              );
            })}
            {!shownInv.length && <tr><td colSpan={10} className="empty">Keine Rechnungen entsprechen dem Filter.</td></tr>}</tbody>
          </table></div>
        </> : <p className="empty">Lade zuerst eine Datei im Kopfbereich.</p>)}

        {tab === 'Prüfung' && (loaded ? <>
          <p className="note">Prüft die umgerechneten Rechnungen auf verbotene Kombinationen und Höchstzahlen laut Katalog (diese Leistungen sind in der Umrechnung bereits gestrichen) und sucht Lücken: Zuschläge, die in deinen eigenen Daten regelmäßig zu einer Leistung berechnet werden, aber an anderen Tagen fehlen. Je mehr Rechnungen geladen sind, desto aussagekräftiger sind die Lücken.</p>
          <p className="sum">Gestrichen: <b className="neg">{eur(befunde.filter(b => b.typ !== 'luecke').reduce((s, b) => s + b.cent, 0))}</b> in {befunde.filter(b => b.typ !== 'luecke').length} Fällen · Mögliche Lücken: <b className="pos">{eur(befunde.filter(b => b.typ === 'luecke').reduce((s, b) => s + b.cent, 0))}</b> in {befunde.filter(b => b.typ === 'luecke').length} Fällen</p>
          <div className="tw"><table className="ft">
            <thead><tr><th>Befund</th><th>Ziffer</th><th>Gegenstück</th><th className="n">Fälle</th><th className="n">Betrag</th><th>Erläuterung</th></tr></thead>
            <tbody>{fundGroups.map(g => { const isOpen = openFund.includes(g.key); return (
              <Fragment key={g.key}>
                <tr>
                  <td><button className="tog" aria-expanded={isOpen} onClick={() => setOpenFund(o => (isOpen ? o.filter(x => x !== g.key) : [...o, g.key]))}><Chevron open={isOpen} />{TYP[g.typ]}</button></td>
                  <td className="nr">{g.code}</td><td>{g.mit}</td><td className="n">{g.list.length}</td>
                  <td className={'n ' + (g.typ === 'luecke' ? 'pos' : 'neg')}>{g.typ === 'luecke' ? '+' : '−'}{eur(g.cent)}</td>
                  <td className="why">{g.list[0].text.replace(/\s+/g, ' ').slice(0, 160)}</td>
                </tr>
                {isOpen && <tr className="detail"><td colSpan={6}><table className="dt"><thead><tr><th>Rechnung</th><th>Tag</th><th className="n">Betrag</th></tr></thead>
                  <tbody>{g.list.slice(0, 200).map((b, i) => <tr key={i}><td>{b.inv}</td><td>{dDate(b.date)}</td><td className="n">{eur(b.cent)}</td></tr>)}{g.list.length > 200 && <tr><td colSpan={3} className="empty">… und {g.list.length - 200} weitere</td></tr>}</tbody></table></td></tr>}
              </Fragment>); })}
              {!fundGroups.length && <tr><td colSpan={6} className="empty">Keine Auffälligkeiten gefunden.</td></tr>}</tbody>
          </table></div>
        </> : <p className="empty">Lade zuerst eine Datei im Kopfbereich.</p>)}

        {tab === 'Optimierung' && (loaded ? <>
          <p className="note">Regelbasiert. „belegt“ ergibt sich aus den Rechnungsdaten. „potenzial“ gilt nur, wenn die Leistung tatsächlich erbracht wird, und ist deshalb zunächst aus.</p>
          <div className="tw"><table className="ot"><thead><tr><th>An</th><th>Vorschlag</th><th>Art</th><th className="n">Treffer</th><th className="n">Gewinn</th><th className="why">Begründung</th></tr></thead>
            <tbody>{(optRules as OptRule[]).map(r => { const m = sugAll.filter(x => x.rule === r.id); return (
              <tr key={r.id}><td><input type="checkbox" aria-label={r.name} checked={!off.includes(r.id)} onChange={e => setOff(o => (e.target.checked ? o.filter(x => x !== r.id) : [...o, r.id]))} /></td>
                <td>{r.name}</td><td><span className="tag">{r.typ}</span></td><td className="n">{m.length}</td><td className="n pos">{sgn(m.reduce((a, x) => a + x.deltaCent, 0))}</td><td className="why">{r.h}</td></tr>); })}</tbody></table></div>
        </> : <p className="empty">Lade zuerst eine Datei im Kopfbereich.</p>)}

        {tab === 'Zuordnung' && <>
          <p className="note">kind: je = je Leistung, kombi = Ziffern gemeinsam, tag = alle Treffer eines Tages einmal. dann: Liste neuer Ziffern, „entfaellt“ oder „behalten“. Änderungen werden nur in diesem Browser gespeichert.</p>
          <textarea value={rulesTxt} onChange={e => setRulesTxt(e.target.value)} spellCheck={false} aria-label="Zuordnungsregeln als JSON" />
          <div className="controls"><button className="primary" onClick={applyRules}>Anwenden</button>
            <button onClick={() => { localStorage.removeItem(LS); setRules(defaultRules as Rule[]); setRulesTxt(JSON.stringify(defaultRules, null, 1)); }}>Auf Standard zurücksetzen</button></div>
        </>}

        {tab === 'Eingabe' && <>
          <p className="note">Eine Zeile je Leistung: <code>Ziffer;Betrag alt in €;Anzahl</code>, zum Beispiel <code>7;21,45</code> oder <code>A658;59,66</code>.</p>
          <textarea value={manual} onChange={e => setManual(e.target.value)} aria-label="Leistungen der Rechnung" />
          <div className="controls"><button className="primary" onClick={addManual}>Als Rechnung hinzufügen</button></div>
        </>}
      </main>
      <footer>{loaded ? `Befund aus ${fileInfo || 'manueller Eingabe'} · ${invoices.length} Rechnungen · ` : ''}Grundlage: Entwurf GOÄneu BÄK/PKV, Stand 15.07.2026, kein geltendes Recht</footer>
    </>
  );
}
