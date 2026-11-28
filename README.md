![FixMyMA – Web-App](docs/fixmyma-web-banner.webp)

# FixMyMA Web

Mit FixMyMA kannst du einen Schaden in Mannheim beschreiben, den passenden Meldeweg prüfen und einen Meldetext zum Weitergeben vorbereiten. Die Web-App verwendet React, TypeScript und Vite. Sie läuft im Browser und versendet keine Meldungen automatisch.

[Ablauf](#ablauf) · [Lokal starten](#lokal-starten) · [Meldewege](#meldewege-und-quellen) · [Organisation](https://github.com/fixmyma)

Die Oberfläche verwendet Tailwind CSS 4 über das Vite-Plugin, gemeinsame Farb- und Schrifttokens sowie ergänzende Komponentenstile. Manrope wird lokal mit der App ausgeliefert; dafür ist kein externer Fontabruf nötig. Header und Footer bieten Sprungnavigation. Hauptaktionen sind blau, Auswahl und Bestätigung gedämpft grün. Kurze Übergänge respektieren die Systemeinstellung für reduzierte Bewegung. Die [Designbewertung und Gestaltungsrichtung](docs/website-design.md) halten die Entscheidungen und Prüfungen fest.

## Ablauf

Kategorie, Ort und Beschreibung eingeben. Die Live-Vorschau zeigt die Angaben während des Schreibens: auf Desktop neben dem Formular, auf kleinen Bildschirmen darunter. „Bereit zum Prüfen“ erscheint erst, wenn alle drei Angaben die Formularprüfung erfüllen. Lange Beschreibungen werden in dieser kompakten Ansicht nach sechs Zeilen gekürzt dargestellt.

Mit „Meldung vorbereiten“ den vollständigen Meldetext prüfen und kopieren. „Angaben bearbeiten“ erhält alle Eingaben. Die Hilfe „So funktioniert’s“ ist aufklappbar; Header- und Footer-Links öffnen sie direkt. Ohne Clipboard-Zugriff wird der vollständige Text zum manuellen Kopieren markiert. Die Angaben liegen nur im React-Speicher; ein Neuladen verwirft sie. Keine Daten werden automatisch an eine Meldestelle übertragen.

## Lokal starten

```sh
npm ci
npm run dev
```

Unter Windows bei gesperrten PowerShell-Skripten `npm.cmd` verwenden.

## Prüfungen

```sh
npm run lint
npm run build
npm test
```

Die TypeScript-Logiktests in `tests/report.test.ts` laufen mit Vitest (geprüft mit Node 24). Sie prüfen Validierung, die begrenzte Zuordnung, Meldetext und Clipboard-Erfolg/Fehler mit einem Test-Clipboard. `npm test` führt sie einmal aus; `npm run test:watch` startet den Watch-Modus. `npm run build` prüft auch die Typen der Tests. Sie ersetzen keinen Browser- oder Gerätetest.

## Meldewege und Quellen

- `src/contacts.ts`: offizielle Kontakte und Quellenstand.
- `src/routing.ts`: bewusste, enge Zuordnung unabhängig von der Oberfläche.
- `src/report.ts`: Kategorien, Validierung und Meldetext.
- `src/clipboard.ts`: Kopieren mit erkennbarem Fehlerfall.

Referenzfall: Kategorie „Haltestelle“, Ort „Waldhof Nord“, kaputte Glasscheibe am Wartehäuschen.

Die offizielle rnv-Seite [Schreiben Sie uns](https://www.rnv-online.de/unternehmen/kontakt/schreiben-sie-uns/) nennt rnv Scout in der Start.Info-App für Schäden an Fahrzeugen oder Haltestellen und bietet ein Kontaktformular an (geprüft am 22.11.2026). FixMyMA verlinkt dieses Formular als offiziellen Kontaktweg. Daraus folgt keine bestätigte Eigentümerschaft oder Wartungszuständigkeit für die konkrete Glasscheibe. Die App macht diese Grenze ausdrücklich sichtbar. Für andere Orte oder Kategorien zeigt sie die ungeklärte Zuständigkeit ohne erfundenen Kontakt an.

## GitHub-Prüfungen und Updates

GitHub Actions führt bei Pull Requests und Pushes auf `main` mit Node.js 24 automatisch `npm ci`, Lint, Build und die Logiktests aus. Der Workflow kann zusätzlich unter **Actions → CI → Run workflow** manuell gestartet werden.

Dependabot prüft npm-Abhängigkeiten und GitHub Actions montags um 09:00 Uhr (Europe/Berlin). Minor- und Patch-Updates für npm werden gruppiert; Major-Updates bleiben einzeln prüfbar. Sicherheitsupdates sind separat aktiviert und nicht auf diesen Wochenplan beschränkt. Updates werden als PR vorbereitet und nicht automatisch gemergt.

CodeQL verwendet GitHubs Default Setup für JavaScript/TypeScript. Ergebnisse stehen unter **Security → Code scanning**; Dependabot-Hinweise unter **Security → Dependabot**.

## Browserprüfung und offene Gerätetests

Am 28.11.2026 mit Playwright in Chromium bei 390 px und 1440 px geprüft: leeres Formular mit Fehlerzuordnung und Fokus, Haltestelle / Waldhof Nord / Glasschaden, Vorschau, Bearbeiten ohne Datenverlust, echtes Schreiben und Lesen der Zwischenablage, manuelles Kopieren nach simuliertem Clipboard-Berechtigungsfehler, unbekannte Meldewege, 2.000 Zeichen ohne horizontalen Überlauf sowie Header-/Footer-Sprungnavigation. Skip-Link, Radioauswahl per Pfeiltaste und Tab zum Ortsfeld wurden ebenfalls geprüft. Layouts bei 320, 390, 768, 1024 und 1440 px blieben innerhalb der Bildschirmbreite.

Die Live-Vorschau wurde mit vollständigen, leeren und zu kurzen Angaben geprüft. Header-/Footer-Links öffnen die Ablaufhilfe, die sich wieder schließen lässt. Der vollständige Meldetext enthält auch bei 2.000 Zeichen die gesamte Beschreibung. Alle Hauptabläufe wurden zusätzlich mit `prefers-reduced-motion: reduce` geprüft: ergänzte Animationen und Übergänge sind dann deaktiviert. Beim ersten Laden des Formulars gibt es keine Eingangsanimation.

Offen bleiben echte Mobilgeräte und Bildschirmtastatur, Safari/Firefox, Screenreader sowie eine vollständige Prüfung bei Browserzoom. Die Browserprüfung ersetzt diese Gerätetests nicht.
