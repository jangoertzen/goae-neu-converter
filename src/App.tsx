import { Fragment, useMemo, useState } from 'react';
import { parsePad, type Invoice } from './pad.ts';
import { convert, type Cat, type Rule } from './convert.ts';
import { ziffernRows, type Row } from './ziffern.ts';
import { optimize, type OptRule } from './optimize.ts';
import catalog from './data/goae-neu.json';
import defaultRules from './data/rules.json';
import optRules from './data/optimize.json';

const cat: Cat = Object.fromEntries((catalog as { nr: string; t: string; euro: number }[]).map(e => [e.nr, e]));
const eur = (c: number) => (c / 100).toLocaleString('de-DE', { style: 'currency', currency: 'EUR' });
const sgn = (c: number) => (c > 0 ? '+' : c < 0 ? '−' : '') + eur(Math.abs(c));
const LS = 'goae-rules';
const loadRules = (): Rule[] => { try { return JSON.parse(localStorage.getItem(LS) ?? '') ?? defaultRules; } catch { return defaultRules as Rule[]; } };
const TABS = ['Befund', 'Ziffern', 'Optimierung', 'Zuordnung', 'Eingabe'] as const;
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
  const optRows = useMemo(() => (optRules as OptRule[]).filter(r => !off.includes(r.id)).map(r => {
    const m = sug.filter(x => x.rule === r.id); return { r, n: m.length, d: m.reduce((a, x) => a + x.deltaCent, 0) };
  }).filter(x => x.n), [sug, off]);

  async function load(files: FileList | null) {
    if (!files?.length) return;
    setErr('');
    try {
      const all: Invoice[] = [];
      for (const f of files) all.push(...parsePad(new Uint8Array(await f.arrayBuffer())));
      if (!all.length) throw new Error('Keine Rechnungen erkannt. Erwartet wird eine PAD-Datei mit den Satzarten 200 und 700.');
      setInvoices(all); setFileInfo([...files].map(f => f.name).join(', ')); setTab('Befund');
    } catch (e) { setErr(String((e as Error).message ?? e)); }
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

  const loaded = invoices.length > 0;
  return (
    <>
      <header className="top">
        <div><h1>GOÄ → GOÄneu</h1><p>Umsatzvergleich auf Basis des Entwurfs vom 15.07.2026. Alle Daten bleiben in diesem Browser.</p></div>
        <label className="file">Datei wählen<input type="file" multiple accept=".dat,.DAT,.txt" onChange={e => load(e.target.files)} /></label>
      </header>
      <nav className="tabs" role="tablist">
        {TABS.map(t => <button key={t} role="tab" aria-selected={tab === t} className={tab === t ? 'on' : ''} onClick={() => setTab(t)}>{t}</button>)}
      </nav>
      <main>
        {err && <p className="err" role="alert">{err}</p>}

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
            <p>Unsichere Zuordnung (niedrig, ungemappt) im nicht optimierten Ergebnis: <b className={unsicher < 0 ? 'neg' : 'pos'}>{sgn(unsicher)}</b>. Die Zuordnung alt → neu ist eine fachliche Einschätzung und gehört geprüft.</p>
          </div>
          <h2>Größte Abweichungen</h2>
          <ZifferTable list={[...rows].sort((x, y) => Math.abs(y.b - y.a) - Math.abs(x.b - x.a)).slice(0, 8)} />
        </> : (
          <section className="leer">
            <h2>Noch keine Daten</h2>
            <p>Wähle oben die PAD-Abrechnungsdatei aus Tomedo (zum Beispiel <code>….dat</code>). Du kannst mehrere Monate gleichzeitig laden.</p>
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
