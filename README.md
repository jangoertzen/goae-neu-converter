# GOÄ → GOÄneu Umsatzvergleich

Webapp, die GOÄ-Rechnungen aus einer PAD-/Tomedo-Abrechnungsdatei einliest, auf den Entwurf der GOÄneu (BÄK/PKV, Stand 15.07.2026) umrechnet und zeigt, wie sich der Umsatz einer Praxis voraussichtlich ändert – nicht optimiert und optimiert.

> **Keine Gewähr, keine Haftung.** Die Ergebnisse sind eine Prognose auf Basis eines Entwurfs, der kein geltendes Recht ist. Die Zuordnung alter zu neuen Ziffern ist eine fachliche Einschätzung, keine offizielle Konkordanz, und kann Fehler enthalten. Die Optimierungsvorschläge ersetzen weder eine Abrechnungsprüfung noch Rechtsberatung. Abgerechnet werden darf nur, was tatsächlich erbracht wurde. Die Nutzung erfolgt auf eigene Verantwortung (siehe [LICENSE](LICENSE)).

## Funktionen

- Einlesen von PAD-Dateien (mehrere Monate gleichzeitig), manuelle Rechnungseingabe
- Vergleich alt gegen neu: Kennzahlen, Jahreshochrechnung, Aufstellung je alter Ziffer
- Zusammenfallende Ziffern (z. B. 424 + 405 + 406 → 1303) als aufklappbare Gruppe mit kumulierter Differenz
- Regelbasierte Optimierung mit einzeln schaltbaren Vorschlägen („belegt“ gegenüber „Potenzial“)
- Sicherheitsstufen je Zuordnung (hoch / mittel / niedrig), editierbare Zuordnungsregeln (JSON), CSV-Export

## Datenschutz

Die App läuft vollständig im Browser. Es gibt kein Backend, keinen Upload und keine Telemetrie. Abrechnungsdateien enthalten Gesundheitsdaten: Lege `.dat`-Dateien nicht ins Repository (sie stehen in der `.gitignore`).

## Start

Voraussetzung: Node.js 22 oder neuer.

```
npm install
npm run dev      # Entwicklungsserver
npm run build    # statischer Build nach dist/
npm test         # Tests (mit Echtdaten: PAD_FILE=pfad/zur/datei.dat npm test)
```

## Katalog neu erzeugen

Der GOÄneu-Katalog stammt aus dem öffentlichen PDF der Bundesärztekammer. Zum Neuerzeugen das PDF als `data-src/goae-neu.pdf` ablegen und ausführen:

```
node tools/pdf2txt.mjs data-src/goae-neu.pdf data-src/neu.txt
node tools/build-catalog.mjs      # schreibt src/data/goae-neu.json
node tools/make-rules.mjs         # schreibt src/data/rules.json (Zuordnung alt → neu)
```

## Aufbau

- `src/pad.ts` – Parser (128-Byte-Sätze, CP850)
- `src/convert.ts` – Umrechnung, Höchstzahlen und Ausschlüsse nach den Legenden
- `src/optimize.ts`, `src/data/optimize.json` – Optimierungsregeln
- `src/ziffern.ts` – Ziffernliste mit kumulierten Gruppen
- `DESIGN.md`, `PRODUCT.md` – Design- und Produktbeschreibung

## Lizenz

MIT, siehe [LICENSE](LICENSE). Der Katalog in `src/data/goae-neu.json` ist ein Auszug aus dem BÄK-Entwurf; dessen Rechte liegen bei den jeweiligen Rechteinhabern.
