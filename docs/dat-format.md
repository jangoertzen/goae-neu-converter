# Format der TOMEDO-/PVS-Abrechnungsdatei (`*.dat`)

Reverse-engineert aus einer echten Monatsdatei (422 Rechnungen, 15 538 Sätze); entspricht dem
**PAD**-Format ("Privatabrechnung auf Diskette", 1987, seit ca. 2007 eingefroren; Nachfolger PADneXt = XML).
Die offizielle Satzbeschreibung war per Websuche nicht auffindbar, alle Angaben unten sind aus den Daten
abgeleitet und durch Summen-/Satzzahl-Abgleich verifiziert (422/422 Rechnungen konsistent).

Implementierung: `src/lib/parseDat.ts` · Test: `src/lib/parseDat.test.ts` · Statistik: `docs/dat-statistik.md`

## Allgemein

- **Feste Satzlänge 128 Byte**, kein Zeilenumbruch, keine Trennzeichen. Dateigröße = 128 × Sätze.
- **Encoding CP850** (nicht CP437): 0x81 ü, 0x84 ä, 0x94 ö, 0x8E Ä, 0x99 Ö, 0x9A Ü, 0xE1 ß, 0x82 é, 0xF8 °, **0xF5 §** (in CP437 wäre 0xF5 ein Klammerzeichen).
  Alle Offsets sind byte-/zeichengenau (1 Byte = 1 Zeichen), Offsets 0-basiert.
- Zahlen sind ASCII-Ziffern mit führenden Nullen; Beträge in **Cent**; Faktor in Hundertsteln.
- Alle Sätze beginnen mit dem gleichen Kopf:

| Offset | Länge | Inhalt |
|---|---|---|
| 0 | 6 | Absender-/Abrechnungsnummer (hier konstant `217968`, = Teil des Dateinamens `PV217968.DAT`) |
| 6 | 6 | Rechnungsnummer, linksbündig, blank aufgefüllt (z. B. `2396  `); Header `000000`, Trailer `999999` |
| 12 | 3 | **Satzart** |
| 15 | 113 | Nutzdaten (je Satzart) |

## Dateistruktur

```
000                      Dateikopf (1x)
 { 200 300 500 500 600* 700+ 900 }   je Rechnung
990                      Dateiende (1x)
```

## Satzarten

### 000 Dateikopf
| Offset | Len | Inhalt |
|---|---|---|
| 17 | 9 | `123456789` (konstant, vermutlich Platzhalter/Kundennr.) |
| 26 | 12 | Dateiname `PV217968.DAT` |
| 38 | 6 | Erstellungsdatum `ddmmyy` |
| 44 | 4 | Uhrzeit `hhmm` (Annahme; plausibel 08:23) |
| 48 | 6 | `201406` – unklar, vermutlich Formatversion (2014-06) |
| 54 | 10 | Software `TOMEDO` |
| 64 | 3 | Währung `EUR` |

### 200 Rechnungskopf / Patient
| Offset | Len | Inhalt |
|---|---|---|
| 15 | 6 | Kürzel `A-XX01` (XX = 2 Buchstaben, 5 Varianten; letzte 2 Ziffern 01/20/30; teils leer). Bedeutung unklar (Behandler/Konto, Zahlungsziel?) |
| 22 | 1 | `F` / `H` / `O` (vermutlich Frau / Herr / Organisation) |
| 23 | 50 | Name (personenbezogen) |
| 73 | 30 | Straße (personenbezogen) |
| 103 | 23 | Ziffernblock, meist nur Nullen; sonst Muster `0004xxx` + weitere Zahl (Telefon-/Konto-ähnlich?). Bedeutung unklar, wird nicht ausgewertet |

### 300 Adresse / Stammdaten
| Offset | Len | Inhalt |
|---|---|---|
| 15 | ~30 | `D ` + PLZ + Ort (6 Fälle ohne `D `, PLZ dann ab 15) |
| 40/45 | ~40 | optional abweichender Rechnungsempfänger |
| 85 | 8 | Geburtsdatum `ddmmyyyy` (personenbezogen) |
| 93 | 14 | Nullen |
| 108 | 3 | `000` |
| 111 | 1 | `V` (1x `I`) – unklar (Versicherungsstatus?) |
| 115 | 1 | Geschlecht `w` / `m` |
| 116 | 3 | `EUR` |

### 500 Standardtext (2 Sätze je Rechnung)
Freitext "Für die in unserer Praxis durchgeführte Behandlung stellen wir Ihnen nach der Gebührenordnung für Ärzte folgende Leistungen in Rechnung:" ab Offset 15. Ohne Datenwert.

### 600 Diagnose (0..n je Rechnung)
Freitext ab Offset 15 (Länge bis 113), eine Diagnose je Satz, teils mit ICD-Code. Sensibel; Parser zählt nur.

### 700 Leistungsposition (1..n)
| Offset | Len | Inhalt |
|---|---|---|
| 15 | 6 | Leistungsdatum `ddmmyy` |
| 21 | 1 | **Flag**: ` ` Leistung bzw. Fortsetzungszeile, `T` Text/Begründung, `B` Bemerkung, `L` Auslage |
| 22 | 1 | Blank |
| 23 | 6 | Ziffer, rechtsbündig (`     1`, `3585H1`, `605a`, `A658`, `porto1`, `W1`); bei Text-/Fortsetzungszeilen blank |
| 29 | 4 | Anzahl |
| 33 | 4 | Faktor × 100 (`0230` = 2,3; `0115` = 1,15) |
| 37 | 4 | `0000` (immer, reserviert) |
| 41 | 1 | Blank |
| 42 | 7 | **Betrag** (Honorar der Position, Cent) |
| 50 | 7 | **Einfachsatz** (Cent, gerundet; Betrag = Einfachsatz × Faktor × Anzahl ± 1 Cent) |
| 58 | 7 | immer `0000000` (reserviert) |
| 66 | 7 | **Auslagen** (Cent; nur bei Flag `L`) |
| 73 | 55 | Text (Leistungslegende / Begründung / Bemerkung) |
Zwischen den Beträgen je 1 Blank (49, 57, 65).

Zeilentypen:
- `' '` + Ziffer → neue Position.
- `' '` ohne Ziffer, alle Zahlen 0 → Fortsetzung der Leistungslegende der vorigen Position.
- `T` → Begründungs-/Zusatztext zur vorigen Position. Tritt nur bei überschrittenem Schwellenwert bzw. Mehrorgan-Sonographie auf (z. B. 3,5-fach: 353 von 408).
- `B` → freie Bemerkung (z. B. Impfstoff, Charge, Zählung).
- `L` → eigenständige Auslagenzeile (z. B. "Porto Standardbrief"), Anzahl 1, Betrag nur im Auslagenfeld (Offset 66), Ziffer leer.

Ziffernarten (aus Daten): reine Zahl = GOÄ (`1`, `420`, `3550`); Suffix `a` klein = echte GOÄ-Ziffer (`605a`);
`...H1` = Labor-Höchstwertgruppe H1; `A<nr>` bzw. `<nr>A` = **Analogziffer** (Text enthält meist "Analog"); Einzelbuchstabe `A` = Zuschlag
(Betrag 4,08 €, "außerhalb der Sprechstunde"); `W1` = Wegegeld; `porto…` = Porto als Gebührenzeile (Betrag im Feld 42).

**Höchstwert-Kürzung Labor (H1)**: je Rechnung und Tag werden alle `…H1`-Positionen auf 32,16 € gedeckelt; überzählige Positionen haben Betrag `0000000` oder einen Restbetrag (347 Nullpositionen, 392 Positionen weichen vom Produkt ab). Der Betrag der Datei ist maßgeblich, nicht das Produkt.

### 900 Rechnungssumme
| Offset | Len | Inhalt |
|---|---|---|
| 16 | 8 | **Honorarsumme** (Cent) = Σ Betrag aller 700-Sätze (inkl. Gebührenzeile `porto`/`W`) |
| 25 | 8 | `00000000` (reserviert) |
| 34 | 8 | **Auslagensumme** (Cent) = Σ Offset 66 aller `L`-Zeilen |
| 43 | 8 | `00000000` (reserviert) |
| 52 | 13 | Anzahl Sätze der Rechnung von 200 bis 900 einschließlich |
Gesamtbetrag der Rechnung = Honorar + Auslagen.

### 990 Dateiende
| Offset | Len | Inhalt |
|---|---|---|
| 15 | 6 | Gesamtzahl Sätze der Datei (inkl. 000 und 990) |
| 21 | 6 | Anzahl Rechnungen |

## Offene Punkte
- Bedeutung von 200/15 (Kürzel), 200/103 (Ziffernblock), 300/111, Header 44..53 nicht belegt.
- Rechnungsdatum ist **nicht** je Rechnung enthalten (nur Leistungsdaten + Erstellungsdatum im Kopf).
- Flag `T` vs. `B` aus Korrelation abgeleitet (T nur bei Faktor über Schwelle bzw. Mehrorgan-Zusatz).
- Spezifikation nicht verifiziert (nur Daten); Dateien anderer Software-Versionen/Verrechnungsstellen können abweichen. Der Parser meldet Abweichungen in `warnings`.
