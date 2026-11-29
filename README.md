# GOÄ → GOÄneu Umsatzvergleich

Webapp, die GOÄ-Rechnungen aus einer PAD-/Tomedo-Abrechnungsdatei einliest, auf den Entwurf der GOÄneu (BÄK/PKV, Stand 15.07.2026) umrechnet und zeigt, wie sich der Umsatz einer Praxis voraussichtlich ändert – nicht optimiert und optimiert.

> **Keine Gewähr, keine Haftung.** Die Ergebnisse sind eine Prognose auf Basis eines Entwurfs, der kein geltendes Recht ist. Die Zuordnung alter zu neuen Ziffern ist eine fachliche Einschätzung, keine offizielle Konkordanz, und kann Fehler enthalten. Die Optimierungsvorschläge ersetzen weder eine Abrechnungsprüfung noch Rechtsberatung. Abgerechnet werden darf nur, was tatsächlich erbracht wurde. Die Nutzung erfolgt auf eigene Verantwortung (siehe [LICENSE](LICENSE)).

## Funktionen

- Einlesen von PAD-Dateien (auch nacheinander hinzufügen, Drag-and-drop), Prüfung auf unvollständige Dateien und doppelte Rechnungen, manuelle Rechnungseingabe
- Tab „Prüfung“: verbotene Kombinationen und Höchstzahlen laut Katalog sowie mögliche Lücken (Zuschläge, die in den eigenen Daten sonst regelmäßig berechnet werden)
- Tab „Rechnungen“: Gewinn oder Verlust je Rechnung mit allen Positionen, einzelne Rechnungen oder alle Daten entfernen
- Vergleich alt gegen neu: Kennzahlen, Jahreshochrechnung, Aufstellung je alter Ziffer
- Zusammenfallende Ziffern (z. B. 424 + 405 + 406 → 1303) als aufklappbare Gruppe mit kumulierter Differenz
- Regelbasierte Optimierung mit einzeln schaltbaren Vorschlägen („belegt“ gegenüber „Potenzial“)
- Sicherheitsstufen je Zuordnung (hoch / mittel / niedrig), editierbare Zuordnungsregeln (JSON), CSV-Export

## Datenschutz

Die App läuft vollständig im Browser. Es gibt kein Backend, keinen Upload und keine Telemetrie. Abrechnungsdateien enthalten Gesundheitsdaten: Lege `.dat`-Dateien nicht ins Repository (sie stehen in der `.gitignore`).

## Installation für Einsteiger (ohne Vorkenntnisse)

Du brauchst dafür keine Programmierkenntnisse. Plane etwa 15 Minuten ein. Die App läuft danach auf deinem eigenen Computer, deine Abrechnungsdatei wird nirgendwohin gesendet.

### Einmalig: Node.js installieren

Node.js ist das kostenlose Programm, das die App ausführt.

1. Öffne https://nodejs.org und lade die Version mit der Beschriftung **LTS** herunter.
2. Starte die heruntergeladene Datei und klicke dich mit „Weiter“ bzw. „Next“ durch die Installation. Die vorgeschlagenen Einstellungen sind richtig.
3. Starte den Computer danach einmal neu.

### Einmalig: App herunterladen

1. Öffne https://github.com/jangoertzen/goae-neu-converter im Browser.
2. Klicke auf den grünen Knopf **Code** und dann auf **Download ZIP**.
3. Entpacke die ZIP-Datei: Rechtsklick auf die Datei, dann „Alle extrahieren“ (Windows) bzw. Doppelklick (Mac). Merke dir den Ordner, zum Beispiel `Dokumente\goae-neu-converter-main`.

### Einmalig: Programme der App einrichten

1. Öffne den entpackten Ordner im Explorer (Windows) bzw. Finder (Mac).
2. **Windows:** Klicke oben in die Adressleiste, schreibe `cmd` und drücke die Eingabetaste. Es öffnet sich ein schwarzes Fenster. **Mac:** Rechtsklick auf den Ordner, dann „Neues Terminal beim Ordner“.
3. Tippe in das Fenster `npm install` und drücke die Eingabetaste. Das dauert ein bis zwei Minuten. Gelbe Warnungen (`warn`) kannst du ignorieren. Es ist fertig, wenn du wieder eine Eingabezeile siehst.

### App starten (jedes Mal)

1. Öffne wie oben das schwarze Fenster im App-Ordner.
2. Tippe `npm run dev` und drücke die Eingabetaste.
3. Es erscheint eine Zeile mit `http://localhost:5173/`. Öffne diese Adresse in deinem Browser (Chrome, Edge, Firefox oder Safari).
4. Klicke oben rechts auf **Datei wählen** und wähle die Abrechnungsdatei aus Tomedo. Sie hat die Endung `.dat`. Du kannst mehrere Monate gleichzeitig auswählen.
5. Zum Beenden: Schließe den Browser-Tab und drücke im schwarzen Fenster `Strg` + `C` (Mac: `control` + `C`).

### Wenn etwas nicht klappt

- **„npm wird nicht erkannt“ oder „command not found“:** Node.js ist nicht richtig installiert. Starte den Computer neu und versuche es erneut, oder installiere Node.js noch einmal.
- **Die Seite lässt sich nicht öffnen:** Läuft das schwarze Fenster noch? Wenn nicht, `npm run dev` erneut starten. Das Fenster muss offen bleiben, solange du die App benutzt.
- **„Keine Rechnungen erkannt“:** Es muss die PAD-Abrechnungsdatei aus Tomedo sein, nicht die PDF-Rechnung.
- **Wo bekomme ich die Datei?** Das Exportieren der Abrechnungsdatei (PAD) findest du in Tomedo im Abrechnungs- bzw. Privatliquidationsbereich. Frage bei Bedarf deine Abrechnungskraft oder den Tomedo-Support.

Bitte beachte die Hinweise zu Gewähr und Haftung am Anfang dieser Datei: Die Zahlen sind eine Prognose, keine Abrechnungsberatung.

## Für Entwickler: Start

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
