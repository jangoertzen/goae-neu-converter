# GOÄneu: Recherche-Grundlagen für den Konverter

Recherchestand: 2026-11-29. Methode: Web-Recherche plus Volltext-Auswertung der heruntergeladenen BÄK-PDFs.

Verlässlichkeits-Skala: **A** = Primärquelle (BÄK/PKV-Dokument, Verordnungstext), **B** = seriöse Sekundärquelle, die auf Primärquellen verweist, **C** = Blog/Abrechnungsdienstleister/Berater mit Eigeninteresse, **D** = widersprüchlich/ungeprüft. Alles, was nicht belegt ist, steht unter "Unsicher / nicht belegt".

---

## 1. Aktueller Status

**Kurzfassung:** Die GOÄneu ist **nicht beschlossen und nicht in Kraft**. Es gibt nur einen gemeinsamen Vorschlagsentwurf von BÄK und PKV-Verband (Beihilfe beteiligt). Ein Referentenentwurf des BMG ist nach meinen Funden bis 27.11.2026 **nicht veröffentlicht**. Bis zum Inkrafttreten gilt die GOÄ von 1996 unverändert.

| Datum | Ereignis | Quelle | Verlässlichkeit |
|---|---|---|---|
| 30.04.2025 | Kompromissentwurf BÄK/PKV-Verband (948 Seiten, "v5") | BÄK-PDF, siehe Abschnitt 3 | A |
| 29.05.2025 | 129. Deutscher Ärztetag stimmt zu (212 Ja / 19 Nein / 8 Enthaltungen laut Fachpresse) | https://www.arzt-wirtschaft.de/medas/die-neue-goae (Zahlen nur dort gefunden) | B/C |
| Juni 2025 | Übergabe an BMG | https://www.bundesaerztekammer.de/themen/aerzte/honorar/goae-novellierung | A |
| 12/2025 | BÄK-FAQ: BMG-Ministerin Warken kündigte an, den Prozess 2026 anzustoßen | https://www.bundesaerztekammer.de/fileadmin/user_upload/BAEK/Themen/Honorar/GOAE/FAQ_GOAE__12.2025.pdf | A |
| 15.07.2026 | Aktualisierter Entwurf "v6" (Stand 15.07.2026, 1.049 Seiten lt. Fachpresse, rund 5.500 Gebührennummern) | https://www.bundesaerztekammer.de/fileadmin/user_upload/BAEK/Themen/Honorar/GOAE/GOAe_v6.pdf | A |
| 31.07.2026 | BÄK-Verbändeschreiben: v6 an BMG übermittelt. Im BMG gibt es eine Projektgruppe und ein Gutachten zur Plausibilisierung der Folgenabschätzung. Das BMG will "noch in diesem Jahr" einen Referentenentwurf vorlegen. Inkrafttreten 01.01.2028 "möglich" | https://www.bundesaerztekammer.de/fileadmin/user_upload/BAEK/Themen/Honorar/GOAE/2026-07-31_Verbaendeschreiben_AktualGOAEneuEntwurf.pdf | A |
| 27.11.2026 | BMG-Sprecher (Hausärztliche Praxis): 01.01.2028 wird "angestrebt", Gesetzgebungs- und Verordnungsprozess soll Ende 2026 beginnen und Sommer 2027 abgeschlossen sein. Der konsentierte BÄK/PKV-Entwurf ist "fachliche Grundlage". Anhörung der Verbände/Fachgesellschaften ist geplant | https://www.hausaerztlichepraxis.digital/praxis/goae/neue-goae-soll-2028-in-die-praxen-kommen-190408.html | B |

**Wer hat was veröffentlicht**
- **BÄK** hostet Entwurf (PDF), Änderungsprotokoll, Rechtsteil, FAQ, Verbändeschreiben, Nummerierungs-Abgleich v5 zu v6. Übersichtsseite: https://www.bundesaerztekammer.de/themen/aerzte/honorar/goae-novellierung (A).
- **PKV-Verband** nennt die Prognose (+13,2 % Ausgabenvolumen, ca. 1,9 Mrd. EUR, erste 3 Jahre) und das Monitoring über die Gemeinsame Kommission: https://www.pkv.de/positionen/warum-sich-die-pkv-fuer-eine-neue-goae-einsetzt/ (A, Seite datiert 15.07.2026).
- **BMG**: kein eigenes Dokument gefunden, nur Aussagen (BÄK-Schreiben, Pressesprecher).
- **Rechtsform:** Rechtsverordnung mit Bundesratszustimmung. Zusätzlich sind Änderung von § 11 BÄO (neuer § 11a, Gemeinsame Kommission) und SGB-V-Anpassungen (Basis-/Standardtarif) nötig (BÄK-FAQ, A).
- **Maschinenlesbare Fassung:** BÄK schreibt im Verbändeschreiben ausdrücklich, dass die Entwürfe nur als PDF vorliegen. Wann der Entwurf "in maschinenlesbarer Form" zur Verfügung gestellt wird, "bleibt Sache des Gesetz- und Verordnungsgebers" (A).

**Unsicher:** Der Platzhalter im Verordnungstext lautet `xx.xx.xxxx` (§ 13 Abs. 1). Der Termin 01.01.2028 ist ein Ziel, kein Beschluss. Inhalte können sich im Verordnungsverfahren noch ändern (BÄK-FAQ).

---

## 2. Aufbau (belegt aus dem Entwurf v6, Stand 15.07.2026, Primärquelle)

### 2.1 Struktur
- Paragraphenteil §§ 1 bis 13 (inkl. § 6a), dann Kapitel A bis S (ohne Q) mit Gebührenverzeichnis, dann Anlage 2 (maschinenlesbares Rechnungsformular).
- **Kapitel A:** neue übergeordnete Allgemeine Bestimmungen (23 Punkte).
- **Kapitel B** Grundleistungen/Allgemeinmedizin (Beratung, Untersuchung, Besuche, Berichte, Zuschläge 500 bis 504), **C** nichtgebietsbezogene Sonderleistungen (Verbände, BE/Injektionen, Impfungen C.IV, Sonographie C.VI), **F** Innere Medizin (Kardiologie F.II mit EKG), **G** Neurologie/Psychiatrie, **M** Labor (M I Präsenzlabor, M II Basislabor, M III Speziallabor), **N**, **O** usw.
- Rund **5.500 Gebührennummern**. Einfache Regex-Zählung im Volltext ergibt ca. 5.550 Nummern inkl. Zuschläge (nur Plausibilitätswert). Die alte GOÄ hat ca. 2.900.
- **Ziffernformat:** rein numerisch, 1 bis 5 Stellen (z.B. `1`, `704`, `1223`, `2901`, `4300`, `11002`). Die Nummern des Labors liegen im Bereich 11000 und höher. In M II/M III kommen Kennzeichen **H1 bis H4** (Höchstwertkataloge) in der Nummer vor, Allg. Best. M Nr. 9. Die Ziffernstruktur ist NICHT mit der alten GOÄ vergleichbar. Gleiche Nummern können eine andere Leistung bedeuten (siehe Abschnitt 3).
- **Legendenaufbau** (Kap. A Nr. 2): Titel, Zusatz ("einschließlich" = obligatorisch, "ggf. einschließlich" = fakultativ), Abrechnungsbestimmung. Pro Leistung gibt es genau einen **festen Eurobetrag** ("Gebührensatz").

### 2.2 Bewertungssystem (wichtig für den Rechenkern)
- **Kein Punktwert, keine Punkte, kein Steigerungsfaktor-Rahmen.** § 5: "Der Gebührensatz ist der im Gebührenverzeichnis jeder Leistung zugeordnete Eurobetrag". § 4 Abs. 1: Die Gebühr entspricht dem "nicht unterschreitbaren Gebührensatz". In der Volltextsuche des Entwurfs gibt es keinen Treffer für Punktwert, Schwellenwert oder Höchstsatz. Das bestätigt die BÄK-FAQ: "keinen streitanfälligen Gebührenrahmen (Steigerung) mehr".
- **Altes System zum Vergleich (A, § 5 GOÄ, https://www.gesetze-im-internet.de/go__1982/__5.html):** Punktwert 5,82873 Cent. Faktorrahmen 1,0 bis 3,5 (Regelhöchstsatz 2,3). Abschnitte A, E, O: 1,0 bis 2,5 (Regel 1,8). Nr. 437 und Abschnitt M: 1,0 bis 1,3 (Regel 1,15).
- **Ersatz für Steigern:**
  1. Erschwerniszuschläge mit Festbetrag. Laut BÄK-FAQ ca. 25 % des Verzeichnisses sind Zuschläge.
  2. Zeittaktung (z.B. Nr. 2 "je vollendete 10 Minuten").
  3. Abschließender Katalog, wo 1,5fache oder 2fache Gebühr zulässig ist. Laut FAQ: BMI ≥ 40, verdoppelte Schnitt-Naht-Zeit bei Gerinnungsstörung, Frühgeborene, fetoskopische Eingriffe. Beispiel in der Sono: BMI ≥ 40 gibt 1,5fache Gebühr, Zuschläge ausgenommen (C.VI Allg. Best. Nr. 3).
  4. **Abweichende Vereinbarung** (§ 2): höhere Gebühr per Faktor, schriftlich, vor Leistung. Ausgeschlossen für Kapitel E, M, N, O.
- **Rundung** (Kap. A Nr. 23): Cent-Bruchteile unter 0,5 ab, ab 0,5 auf.
- **Zuschläge** Kap. B VI: Nr. 500 bis 504 nur mit einfachem Gebührensatz. 500: 25,00 EUR (dringender Besuch). 501: 20,00 EUR (20 bis 22 und 6 bis 8 Uhr). 502: 40,00 EUR (22 bis 6 Uhr). 503: 25,00 EUR (Sa/So/Feiertag; in der Sprechstunde samstags halber Satz). 504: 10,00 EUR. Je Sitzung einmal.
- **Wegegeld** § 8: radiusbasiert, 7 bis 30 EUR tags, 14 bis 50 EUR nachts. **Reiseentschädigung** § 9: 0,50 EUR/km, Tagegeld 100/200 EUR. Doctario (C) nennt Steigerungen von 54 bis 79 % ggü. heute (nicht selbst geprüft).
- **Dynamisierung / Budget:** Es gibt **kein Budget**. BÄK-FAQ: "In der Privatliquidation wird es auch weiterhin keine Budgetierung geben". Die Faktencheck-Erläuterung der BÄK: "Ein festgelegtes Volumen oder ein Budget gibt es aber ausdrücklich nicht". Es gibt aber einen **Prognoserahmen +13,2 %** (PKV-Ausgabenvolumen, erste drei Jahre), dessen Einhaltung durch die Datenstelle der Gemeinsamen Kommission überwacht wird (siehe unten). Ein automatischer Inflationsindex ist im Entwurf nicht belegt. Eine laufende Anpassung soll über die Gemeinsame Kommission empfohlen werden.
- **Gemeinsame Kommission (§ 11a BÄO-Entwurf, Rechtsteil, A):** paritätisch BÄK vs. Kostenträger (PKV, Beihilfe). Rechtsaufsicht BMG. Beschlüsse einstimmig, kein Schlichter. Bei Nichteinigung Vorlage ans BMG, das binnen 6 Monaten mitteilt, ob die GOÄ geändert wird. Aufgaben: Anpassung an medizinischen Fortschritt, Beseitigung von Über-/Unterbewertungen, Analog-Empfehlungen, Auslegung. Eine Datenstelle macht mindestens halbjährliche Analysen mit anonymisierten PKV-/Beihilfe-Daten.
- **Analogbewertung** (§ 6 Abs. 2): bleibt, für Leistungen, die noch nicht im Verzeichnis stehen. Patient vorab in Textform informieren. Empfehlungen der Gemeinsamen Kommission sind zu beachten. Rechnung: Präfix "A", Nummer und Bezeichnung der Vergleichsleistung (§ 12). Es gelten alle Rahmenbedingungen der Vergleichsleistung inkl. Zuschläge (Kap. A Nr. 18). Die BÄK-FAQ (12/2025) nennt eine **Stichtagsregelung**. Im Wortlaut v6 § 6 finde ich keinen Stichtag. Doctario (C) schreibt, der Stichtag 01.01.2018 entfalle. Das ist **widersprüchlich/ungeklärt**.
- **Stationäre Minderung** § 6a: 25 % (Belegärzte/Niedergelassene 15 %). Für die ambulante Praxis nicht relevant.
- **Rechnung** § 12: Verwendung des maschinenlesbaren Formulars Anlage 2 ist Fälligkeitsvoraussetzung. Pflichtangaben u.a. Diagnose (ICD), Leistungsnummer, Legendentitel, Eurobetrag, Dauer/Uhrzeit/Begründung wo gefordert. Präfixe: V (Verlangen), F (Früherkennung), E (Auslagen), W (Wegegeld), R (Reise), A (Analog). Das ist relevant für das Ausgabeformat der Webapp.
- **Übergang** § 13 Abs. 2: Alte GOÄ gilt für vor Inkrafttreten erbrachte oder begonnene Leistungen. Eine Rechnung nach neuer GOÄ darf **keine** Altleistungen enthalten (kein Mischen auf einer Rechnung).

### 2.3 Abrechnungsausschlüsse / Zielleistungsprinzip (Optimierungsrelevant)
- **§ 4 Abs. 3:** Bestandteile, besondere Ausführungen und methodisch notwendige Einzelschritte einer Leistung sind nicht neben dieser berechenbar. Das Zielleistungsprinzip bleibt formal erhalten.
- **Kap. A Nr. 8 und 9:** Ausschlüsse in der Legende gelten je **Sitzung**. Leistungen, die zugleich selbstständig und obligater/fakultativer Bestandteil einer anderen sind, sind in einer Sitzung nicht nebeneinander berechenbar. Gleiche *fakultative* Bestandteile schließen Nebeneinanderberechnung nicht aus.
- **Kap. A Nr. 7:** Sitzung = Arzt-Patienten-Kontakt. Mehrere Sitzungen pro Tag nur bei medizinischer Erforderlichkeit und anderer Leistung zu anderem Zeitpunkt.
- **Kap. A Nr. 10 bis 15:** Mindestdauer-Überschreitung berechtigt nicht zur Mehrfachberechnung. Verknüpfung "und" = alle Bestandteile nötig, "oder" = mehrfach berechenbar je erbrachter Variante, "und/oder" = einmal.
- **Kap. A Nr. 17:** Dokumentation immer Bestandteil, nicht gesondert berechenbar.
- **Kap. B Allg. Best. Nr. 2 und 3:** Beratungs-/Gesprächsleistungen sind nicht neben Leistungen mit diesen als Teilleistung berechenbar. Beratung **vor oder nach** einer anderen Leistung ist aber berechenbar. Untersuchungen analog.
- **Kap. B Allg. Best. Nr. 1:** Nr. 1 oder 4 und/oder 15 bis 19 mehrfach am selben Tag nur bei medizinischer Gebotenheit, dann Uhrzeit angeben.
- **BÄK-FAQ:** "zukünftig keine Abrechnungsausschlüsse zwischen Beratungs- und Untersuchungsleistungen mehr". Das deckt sich mit dem Wortlaut, ist aber **nicht vollständig geprüft**. Es gibt weiterhin viele Einzelausschlüsse in den Legenden (z.B. Nr. 1 neben 2, 4 neben 5, 16 neben 15, 1200 neben 1225/1228, 2903 neben 2900). Die Ausschlussregeln müssen daher je Ziffer aus den Legendentexten extrahiert werden (Muster: "ist neben der Leistung nach Nummer X nicht berechnungsfähig").
- Laut FAQ in der Radiologie keine Höchstwertregelung mehr. Im **Labor bleiben Höchstwerte H1 bis H4** (z.B. Nr. 11050 = 14,61 EUR für H1-Basislabor-Leistungen).

---

## 3. Überleitungs-/Gegenüberstellungstabelle alt zu neu

**Ergebnis: Eine öffentliche, maschinenlesbare oder PDF-basierte Überleitungstabelle GOÄ alt zu GOÄneu habe ich NICHT gefunden.** Sie existiert wahrscheinlich nur intern.

- BÄK-FAQ und LMU-Foliensatz (PKV, 06.07.2026) bestätigen eine interne **"Transkodierungsmatrix"** (GOÄalt-Rechnung zu GOÄneu-Nummern mit Mengenanteilen), erarbeitet mit den Berufsverbänden. Sie ist Grundlage der Folgenabschätzung, aber **nicht veröffentlicht**. Quelle: https://cms-cdn.lmu.de/media/16-finmath/workgroup-finmath/teaching/2026-07-06_die-neue-goae-wenn-ein-etabliertes-regelwerk-neu-gedacht-wird_biederbick.pdf (A/B). Der BÄK-Foliensatz https://www.bundesaerztekammer.de/fileadmin/user_upload/BAEK/Themen/Honorar/GOAE/2025-05-09_Novellierung_GOAE_Paesentation.pdf nennt die Transkodierung als Arbeitsschritt (nicht heruntergeladen).
- Die BÄK warnt selbst: Einzelne Leistungen seien "nicht einfach 1:1 vergleichbar", man dürfe "nicht einzelne Rechnungen übersetzen", sondern müsse Behandlungsfälle vergleichen (BÄK-FAQ, A). Das ist eine zentrale **fachliche Einschränkung** für den Konverter.
- Doctario (C): nur ca. jede fünfte Altposition (19,2 %) lasse sich anhand der Rechnung eindeutig einer neuen Ziffer zuordnen. 2.225 von 5.378 fortgeführten Nummern (41 %) bezeichneten jetzt eine andere Leistung. Nicht selbst geprüft.
- Eine Datei, die manche Quellen als "vollständige Gegenüberstellung alt/neu" bezeichnen, ist vermutlich die BÄK-Datei **"Neue Nummerierung des Gebührenverzeichnisses (Stand 07/26)"**. Sie ist **keine** Altes-GOÄ-Mapping. Sie ordnet **Entwurf v5 (04/2025) zu Entwurf v6 (07/2026)** zu (117 Seiten, 2 Spalten "Nummer v5 / Nummer v6", z.B. v5 Nr. 6,5 zu v6 Nr. 7; v5 Nr. 14 (Wiederholungsrezept) zu v6 Nr. 15; v5 Nr. 1701,5 zu v6 Nr. 13949). Wichtig, weil Blogs/Artikel aus 2025 v5-Nummern nennen.

### Heruntergeladene Dateien (alle von bundesaerztekammer.de, als untrusted behandelt, nur mit pdftotext gelesen, nichts ausgeführt)

Basis: `C:\Repos\goae-neu-converter\data\goaeneu\`

| Unterverzeichnis | Datei | Größe | Inhalt |
|---|---|---|---|
| `baek-entwurf-v6\` | `GOAe_v6.pdf` | 4,6 MB | **Entwurf GOÄneu v6, Stand 15.07.2026**, ca. 1.049 Seiten, A4 quer, Textebene vorhanden. Paragraphenteil, Kapitel A bis S, Anlage 2. Gebührenverzeichnis als Tabelle Nummer / Titel-Zusatz-Abrechnungsbestimmung / Gebührensatz (EUR) |
| `baek-entwurf-v6\` | `GOAe_v6_AE.pdf` | 4,9 MB | Änderungsprotokoll: v6 mit Markierung der Änderungen gegenüber Fassung 30.04.2025 (Markierungsart nicht ausgewertet) |
| `baek-entwurf-v5-20250430\` | `GOAe_20250430_print_only.pdf` | 8,3 MB | Entwurf Fassung 30.04.2025 (v5, Ärztetagsversion), identische Datei auch bei pkv.de |
| `baek-neue-nummerierung-v6\` | `Neue_Nummerierung_Gebuehrenverzeichnis_v6_20260715_.pdf` | 0,3 MB | Nummern-Mapping v5 zu v6, 117 Seiten (kein Alt-GOÄ-Mapping) |
| `baek-rechtsteil-20260709\` | `2026-07-09_Rechtsteil_GOAE-Entwurf.pdf` | 0,3 MB | Rechtsteil inkl. § 11a BÄO (Gemeinsame Kommission), Rechnungsformular |
| `baek-verbaendeschreiben-20260731\` | `2026-07-31_Verbaendeschreiben_AktualGOAEneuEntwurf.pdf` | 0,1 MB | BÄK-Schreiben vom 31.07.2026 (Sachstand) |
| `baek-faq-122025\` | `FAQ_GOAE__12.2025.pdf` | 0,5 MB | BÄK-FAQ, Stand Dezember 2025 |
| `baek-faktencheck-20250524\` | `2025-05-24_Erlaeuterung_zum_Faktencheck_.pdf` | 0,2 MB | BÄK-Erwiderung auf Kritikergruppe "GOÄneu - So nicht" (parteiisch, nur für Prognoserahmen-Aussagen genutzt) |
| `baek-erlaeuterungen-rechtsrahmen-20250307\` | `2025-03-07_Erlaeuterungen_Rechtsrahmen.pdf` | 0,2 MB | Erläuterungen Rechtsrahmen (nicht ausgewertet) |

SHA-256-Präfixe zur Nachverfolgung: v6 `49e7265e172ee2f1`, v6_AE `ca7d39e9ed482e01`, v5 `2e1efe88f01e539d`, Nummerierung `2a609d1a5c10815e`.

Nicht heruntergeladen, aber auf der BÄK-Seite verlinkt: `2026-07-09_Rechtsteil_GOAE-Entwurf_Vergleich_zu_Version_DAET2025.pdf`, `2025-05-09_Novellierung_GOAE_Paesentation.pdf`, Tätigkeitsberichte.

### Maschinelle Extrahierbarkeit des Gebührenverzeichnisses
- Tool: Xpdf `pdftotext` 4.06 ist installiert (Git-Bash-PATH `/ucrt64/bin`). **`pdftotext -enc UTF-8 -table`** liefert die Gebührentabelle zeilenweise sauber (Nummer, Titel, Betrag in der gleichen Zeile). `-layout` verschiebt bei mehrzeiligen Zellen die Beträge (Beispiel Nr. 1 bis 7), `-raw` verliert die Spalten.
- Der Titel ist mehrzeilig, die Abrechnungsbestimmungen stehen darunter. Beträge stehen als `14,11 €` am Zeilenende, teils mit Leerzeichen vor dem Eurozeichen (`80,21         €`). Nummern in Spalte 1, ab Spalte 14 Text.
- Ein Parser muss: Kapitel/Abschnitt (Überschriften), Nummer, Titel, Betrag, Ausschlussregeln ("neben der Leistung nach Nummer X nicht berechnungsfähig", auch "Nummern 1, 2, 4 oder 8"), Mengenregeln ("je Kalendertag bis zu fünfmal", "im Kalenderjahr einmal"), Zuschlagsbezüge ("Zuschlag zu der Leistung nach Nummer ...") extrahieren. Die Seitenzahl im PDF ist gedruckte Seite plus 1.
- Stichproben von mir gelesen (alle Werte aus `GOAe_v6.pdf`, A): siehe Abschnitt 4.

---

## 4. Folgen für typische Praxisleistungen

### 4.1 Gegenüberstellung ausgewählter Ziffern (v6, Einfach = fester Betrag)

Neue Werte: direkt aus dem Entwurf v6 (A). Alte Punktzahlen: aus https://www.gesetze-im-internet.de/go__1982/anlage.html (A, aber per WebFetch-Zusammenfassung gelesen, **vor Produktivnutzung gegen den Originaltext prüfen**). Alte Euro-Werte sind **von mir berechnet**: Punkte × 5,82873 Cent × Faktor. Annahme Faktor 2,3 (Regelhöchstsatz), die Abschnittszuordnung zum Faktorrahmen habe ich nicht für jede Nummer verifiziert. Das ist **keine** Überleitung, sondern eine Orientierung.

| Leistung | Alt (GOÄ) | Alt 1,0x | Alt 2,3x (berechnet) | Neu (v6) | Bemerkung |
|---|---|---|---|---|---|
| Beratung < 10 min | Nr. 1, 80 P | 4,66 | 10,72 | **Nr. 1: 14,11** | neu zeitgestaffelt |
| Beratung, je vollendete 10 min | Nr. 3 (150 P), nur "eingehend", > 10 min | 8,74 | 20,11 | **Nr. 2: 21,21 je 10 min**, bis 5x/Tag | Nr. 1 und 2 nicht nebeneinander |
| Telefon/elektr. Beratung | alt: Nr. 1 "auch telefonisch" | 4,66 | 10,72 | **Nr. 4: 14,01** (bis 10 min), **Nr. 5: 19,26** (> 10 min, Telefon) | neu |
| Symptombezogene Untersuchung | Nr. 5, 80 P | 4,66 | 10,72 | **Nr. 15: 14,36** (Erst, 1x je Behandlungsfall = 1 Monat), **Nr. 16: 12,08** (Folge) | |
| Blutentnahme venös | Nr. 250, 40 P | 2,33 | 5,36 | **Nr. 700: 5,29** (je Sitzung) | Kinder bis 8 J: Nr. 701 17,47 |
| Injektion s.c./i.m. | Nr. 252, 40 P | 2,33 | 5,36 | **Nr. 704: 9,41** | i.v. Nr. 710: 13,62 |
| Schutzimpfung | Nr. 375, 80 P | 4,66 | 10,72 | **Nr. 1000: 14,28** je Gabe (inkl. Impfpass-Eintrag, Auftragung und Nachbeobachtung am Tag laut C.IV Allg. Best. Nr. 1) | Reisemed. Beratung inkl. Impfgespräch: Nr. 8 (6,90) / 9 (21,69 je 10 min) |
| Sono, ein Organ | Nr. 410, 200 P | 11,66 | 26,81 | **Nr. 1200: 21,00** je Sitzung (bis 3x je Sitzung) | |
| Sono Abdomen | Nr. 410 plus 3x Nr. 420 (80 P) | ca. 25,65 | ca. 58,99 | **Nr. 1223: 80,00** plus Nr. 1224 (27,00) je weiteres Organ | Schilddrüse neu Nr. 1208: 39,55; Harntrakt Nr. 1227: 50,14 |
| Ruhe-EKG 12 Abl. | Nr. 651, 253 P | 14,75 | 33,93 | **Nr. 2901: 29,00** | ggf. Faktor/Abschnitt alt prüfen. EKG < 12 Abl.: Nr. 2900 12,51 |
| Belastungs-EKG | | | | Nr. 2903: 62,93 | |
| Langzeit-EKG (18 bis 36 h) | | | | Nr. 2905: 50,00 | |
| Neurolog. Untersuchung | | | | Nr. 4300 (30,35, mind. 3 Bereiche), 4301 (41,47, 5 Bereiche), 4302 (56,56, 7 Bereiche); EEG 4306 (75,74), 4307 (100,74) | |
| Labor CRP Präsenz | | | | Nr. 11002: 6,16 (M I, Ergebnis spätestens 30 min nach Probennahme) | |
| Labor Basislabor | | | | z.B. Nr. 11051 Albumin 0,69; 11058 Cholesterin 1,01; 11065 Glukose 0,89; H1-Höchstwert Nr. 11050: 14,61 | |

Rechenbeispiel zur Einordnung (mein eigener Rechengang, keine Quelle): Eine Impfung ist nach neuer Bewertung 14,28 EUR gegenüber 10,72 EUR (Alt, 2,3x), Beratung < 10 min 14,11 gegenüber 10,72. Ruhe-EKG (29,00) liegt dagegen unter dem 2,3fachen Altsatz (ca. 33,93), aber über dem 1,8fachen (ca. 26,55). Ob der Altsatz 2,3 oder 1,8 war, hängt an der Abschnittszuordnung und an der Praxis (Steigerungsverhalten!). Hier hängt das Ergebnis stark vom bisherigen individuellen Faktor ab. Für den Konverter heißt das: **Der Faktor aus der Altrechnung ist die zentrale Eingabe für den Umsatzeffekt**, weil der Neu-Betrag fix ist.

### 4.2 Strukturelle Effekte
- **Wegfall der Steigerungsfaktoren:** Rechnungen nach GOÄneu enthalten keinen Faktor (außer § 2-Vereinbarung und die genannten 1,5x/2x-Sonderfälle). Der Honorareffekt je Praxis ergibt sich aus dem Verhältnis Neu-Festbetrag zu bisher realisiertem Betrag (Einfachsatz × durchschnittlicher Faktor).
- **Zeitbasierte Beratung:** Nr. 2 je vollendete 10 min bis 5x/Tag, Nr. 12 Folgeanamnese (mind. 30 min, 73,89, bis 6x/Jahr), Nr. 10 Erstanamnese (60 min, 128,12, 1x/Jahr) plus Zuschlag Nr. 11 (57,02 je 30 min, 2x/Jahr). Die Dauer muss in der Rechnung angegeben werden.
- **Neu abrechenbar (Entwurfsaussage):** Koordinations-/Betreuungsleistungen, Befundsichtung, DiGA-Beratung (Nr. 7: 43,41), Vitalparameter-/App-Beratung (Nr. 6: 25,00), Telefon/Video, Wegegeld stark angehoben (BÄK-FAQ A; Doctario C).
- **Zuschläge ersetzen Steigerungen:** Kinderzuschläge (Kap. A Nr. 19: je Sitzung nur einer, Mindestrechnungshöhe 10 EUR), Nacht/Wochenende (501 bis 503).
- **Labor Kapitel M:** feste Euro-Beträge, Höchstwerte H1 bis H4 bleiben. Präsenzlabor (M I) nur bei Ergebnis ≤ 30 min (BSG 90 min) in der eigenen Praxis. Speziallabor-Beziehbarkeit aus Laborgemeinschaft wird laut ALM (Stellungnahme 09/2026) auf Basislabor M II beschränkt (ALM wertet die Formulierung als noch unscharf). Der ALM-Verband (Interessenvertretung der Fachlabore) beziffert den Honorarverlust für Facharztlabore auf **ca. 34,3 % (Entwurf 04/2025) bzw. 33,8 % (Entwurf 07/2026)** (C, Eigeninteresse). Quelle: https://www.alm-ev.de/wp-content/uploads/2026/09/2609-ALM-Stellungnahme-GOAe.pdf. Für eine Hausarzt-/Neurologenpraxis mit Praxislabor ist das **nicht direkt übertragbar**.
- **Mehrere Sonographien je Sitzung** abrechenbar (BÄK-FAQ). Verzeichnis zeigt z.B. Nr. 1200 bis zu 3x je Sitzung.

### 4.3 Umsatzeffekte laut Quellen (insgesamt, nicht praxisspezifisch)
| Aussage | Quelle | Verlässlichkeit |
|---|---|---|
| PKV-Ausgabenvolumen +13,2 % (ca. 1,9 Mrd. EUR) in den ersten 3 Jahren, bei Verabschiedung wie vorliegend | PKV-Verband (https://www.pkv.de/positionen/warum-sich-die-pkv-fuer-eine-neue-goae-einsetzt/), BÄK-Faktencheck, LMU-Foliensatz | A |
| Prognose beruht auf Transkodierung GOÄalt zu GOÄneu in Abstimmung mit Berufsverbänden. Der Ärztetag 2017 hatte nur +5,8 % Preiseffekt akzeptiert, jetzt höherer Rahmen vereinbart. Kein Budget | BÄK-Faktencheck (parteiisch gegenüber Kritikern) | A (BÄK-Position) |
| Bewertung "erstmals betriebswirtschaftlich kalkuliert", sprechende Medizin aufgewertet, Beratung/Untersuchung ohne Ausschlüsse | BÄK-FAQ | A (Eigendarstellung) |
| Summe aller Gebührensätze +5,6 %: 4.876 Preise unverändert, 398 höher, 104 niedriger (Vergleich zwischen Fassungen, nicht zur alten GOÄ) | Doctario | C, **nicht verifiziert**, Bezug ungeklärt |
| Hausärzte/Internisten +12 bis +18 % (Orientierungswert) | https://blog.aerzteversichert.de/daten/goae-reform-2026-honorarauswirkungen-nach-fachgruppe/ (13.04.2026, Berater, selbst als "Orientierungswerte/Schätzungen" bezeichnet, nennt IGES nicht, spricht fälschlich von "in Kraft") | **C/D, nicht verwenden ohne Primärbeleg** |
| Einzelne Fachgruppen befürchten bis zu -30 %, Technik/Radiologie/Labor Verlierer | Medas/arzt-wirtschaft, ALM | C |
| Hausärzteverband: höhere Honorare in Kap. B und Geriatrie durchgesetzt | Hausärztliche Praxis 27.11.2026 | B |

**Neurologie:** Keine belastbare fachgruppenspezifische Zahl gefunden.
**Internistisch-hausärztlich:** Nur qualitative Richtung (Aufwertung Beratung/Untersuchung), Prozentwerte nur aus Quellen mit Eigeninteresse.
Die amtliche Folgenabschätzung (BÄK/PKV-Modell, IGES-Gutachten im BMG) ist **nicht öffentlich**.

---

## 5. Größte Lücken / Unsicherheiten

1. **Keine Überleitungstabelle alt zu neu öffentlich.** Die Transkodierungsmatrix ist intern. Für den Konverter muss ein eigenes Mapping gebaut und fachlich kuratiert werden (Alt-Nummer zu Neu-Nummer(n), Komplexleistungen = n:1 und 1:n, neue Leistungen ohne Alt-Pendant). Die BÄK sagt selbst, ein 1:1-Übersetzen einzelner Rechnungen sei nicht sachgerecht. Die Webapp sollte das als Hinweis ausweisen und Ergebnisse als Szenario/Orientierung kennzeichnen.
2. **Nur PDF, keine maschinenlesbare Fassung.** BÄK verweist auf den Verordnungsgeber für die maschinenlesbare Form. Parser auf `pdftotext -table` ist machbar, die Ausschluss-/Mengenregeln stecken in Freitext.
3. **Entwurf kann sich ändern** (Referentenentwurf, Verbändeanhörung, Bundesrat). Nummern wurden schon zwischen v5 und v6 umnummeriert. Die App braucht Versionierung (v6 = 15.07.2026) und sollte die Version im Ergebnis ausweisen.
4. **Alte GOÄ-Daten:** Punktzahlen der Alt-Nummern müssen noch vollständig und verifiziert beschafft werden (gesetze-im-internet.de, Anlage). Meine Stichprobe stammt aus einer gekürzten WebFetch-Zusammenfassung. Abschnittsspezifische Faktorrahmen und alte Ausschlüsse müssen je Nummer geprüft werden.
5. **Analog-Stichtag** und Analogregeln widersprüchlich in den Quellen (FAQ vs. Entwurfstext vs. Doctario).
6. **Keine Fachgruppen-Folgenabschätzung öffentlich.** Prozentzahlen aus Blogs sind nicht belastbar. Praxiseffekt muss aus den eigenen Rechnungsdaten berechnet werden.
7. **Nicht ausgewertet:** Änderungsprotokoll im Detail, Kinder-/Alterszuschläge in B/F/G, vollständige Legenden zu Impfungen (Nr. 1001 ff.), Neurologie-Kap. G (EMG/NLG etc.) und Kap. M Speziallabor. Die kardiologischen Leistungen außer EKG (Echo, Ergometrie-Details) wurden nur stichprobenartig geprüft.

## 6. Quellenverzeichnis (kompakt)

- BÄK-Themenseite GOÄ-Novellierung: https://www.bundesaerztekammer.de/themen/aerzte/honorar/goae-novellierung (A)
- Entwurf v6: https://www.bundesaerztekammer.de/fileadmin/user_upload/BAEK/Themen/Honorar/GOAE/GOAe_v6.pdf (A)
- Änderungsprotokoll: .../GOAe_v6_AE.pdf (A)
- Entwurf 30.04.2025: .../GOAe_20250430_print_only.pdf (A, auch https://www.pkv.de/fileadmin/user_upload/PKV/3_PDFs/GOAE-GOZ/GOAe_20250430_print_only.pdf)
- Nummerierung v5 zu v6: .../Neue_Nummerierung_Gebuehrenverzeichnis_v6_20260715_.pdf (A)
- Rechtsteil: .../2026-07-09_Rechtsteil_GOAE-Entwurf.pdf (A)
- Verbändeschreiben 31.07.2026: .../2026-07-31_Verbaendeschreiben_AktualGOAEneuEntwurf.pdf (A)
- BÄK-FAQ 12/2025: .../FAQ_GOAE__12.2025.pdf (A)
- BÄK-Faktencheck-Erläuterung: .../2025-05-24_Erlaeuterung_zum_Faktencheck_.pdf (A, parteiisch)
- PKV-Verband: https://www.pkv.de/positionen/warum-sich-die-pkv-fuer-eine-neue-goae-einsetzt/ (A)
- LMU/PKV-Vortrag 06.07.2026: https://cms-cdn.lmu.de/media/16-finmath/workgroup-finmath/teaching/2026-07-06_die-neue-goae-wenn-ein-etabliertes-regelwerk-neu-gedacht-wird_biederbick.pdf (A/B)
- Hausärztliche Praxis 27.11.2026: https://www.hausaerztlichepraxis.digital/praxis/goae/neue-goae-soll-2028-in-die-praxen-kommen-190408.html (B)
- Alte GOÄ: https://www.gesetze-im-internet.de/go__1982/__5.html und .../anlage.html (A)
- ALM-Stellungnahme 09/2026: https://www.alm-ev.de/wp-content/uploads/2026/09/2609-ALM-Stellungnahme-GOAe.pdf (C, Eigeninteresse Labor)
- Sekundär (C): https://www.arzt-wirtschaft.de/medas/die-neue-goae, https://www.koelner-abrechnungsdienst.de/blog/goae-entwurf-2026-aktualisiert, https://doctario.de/whitepaper/goae-neu/, https://www.bdc.de/goae/, https://blog.aerzteversichert.de/daten/goae-reform-2026-honorarauswirkungen-nach-fachgruppe/
