# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users
Praxisinhaber:in einer Arztpraxis (Privatabrechnung nach GOÄ). Nutzt die App gelegentlich: lädt 1–3 Monatsdateien aus Tomedo (PAD-Export), prüft die Zahlen und entscheidet, ob und wie die Praxis auf die GOÄneu umstellt. Arbeitet allein am Schreibtisch, kein Zeitdruck, aber hoher Anspruch an Nachvollziehbarkeit, weil die Zahlen eine wirtschaftliche Entscheidung tragen.

## Product Purpose
Aus echten GOÄ-Rechnungen berechnen, wie viel Umsatz die Praxis nach Umstellung auf die GOÄneu (Entwurf BÄK/PKV, Stand 15.07.2026) voraussichtlich macht. Phase 2: regelbasiert optimieren (andere/neue Ziffernkombinationen) und beide Ergebnisse – nicht optimiert und optimiert – nebeneinander zeigen. Erfolg: Die Inhaberin versteht, woher jeder Euro Differenz kommt, und kann jede Zuordnung prüfen.

## Positioning
Läuft vollständig im Browser, Patientendaten verlassen den Rechner nie (Gesundheitsdaten nach Art. 9 DSGVO). Rechnet auf den echten Rechnungsdaten der eigenen Praxis statt mit Durchschnittswerten.

## Operating Context
Eingabe: PAD-/Tomedo-Abrechnungsdateien (128-Byte-Sätze, CP850). Katalog: 5.580 GOÄneu-Ziffern mit Eurobeträgen aus dem BÄK-PDF. Die Zuordnung alt → neu ist eine fachliche Einschätzung des Entwicklers, keine offizielle Konkordanz; Sicherheitsstufen hoch/mittel/niedrig/ungemappt machen das sichtbar.

## Capabilities and Constraints
- Ziffernauswertung nach alten Ziffern; wenn mehrere alte Ziffern in einer neuen zusammenfallen (z. B. 424 + 405 + 406 → 1303), wird kumuliert: Summe der alten Beträge gegen den neuen Betrag, Mitglieder aufklappbar.
- Optimierungsvorschläge einzeln an-/abschaltbar; Art „belegt“ (aus Rechnungsdaten) vs. „Potenzial“ (nur wenn tatsächlich erbracht).
- Regeln als JSON editierbar, lokal gespeichert; CSV-Export; manuelle Rechnungseingabe.
- Kein Backend, keine Telemetrie. Deutsche Oberfläche, Eurobeträge im deutschen Format.
- GOÄneu ist ein Entwurf, kein geltendes Recht; Inkrafttreten frühestens 2027.

## Evidence on Hand
Eine echte Monatsdatei, nur lokal, nicht im Repo. Keine Fremdbelege oder Referenzkunden vorhanden.

## Product Principles
- Nachvollziehbarkeit vor Eleganz: jede Zahl lässt sich bis zur Ziffer zurückverfolgen.
- Unsicherheit sichtbar machen, nie wegrechnen (Sicherheitsstufen, „unsicher“-Summe).
- Optimierung nur auf Erbrachtem; Potenzial klar getrennt von Belegtem.
- Datenschutz ist Produktmerkmal: nichts verlässt den Browser.

## Accessibility & Inclusion
Keine produktspezifische Anforderung festgelegt; WCAG-AA-Kontraste und Tastaturbedienung als Basis.
