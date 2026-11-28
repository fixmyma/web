# FixMyMA: Designbewertung und Neugestaltung

Bewertung und Umsetzung am 28.11.2026. Grundlage: `AGENTS.md`, React-Komponenten, Styles, Melde- und Clipboard-Logik sowie Screenshots des vorherigen und neuen Layouts. Ergänzend verwendet: [frontend-design von Anthropic](https://github.com/anthropics/skills/blob/main/skills/frontend-design/SKILL.md). Der frühere [Designreview](design-review.md) bleibt als historischer Stand erhalten.

## Bewertung des bisherigen Stands

Die technische Aufteilung ist für das MVP sinnvoll: Meldetext, Validierung, Kontaktquellen, Routing und Clipboard sind von der Oberfläche getrennt. Das Designproblem liegt überwiegend im Seitenaufbau.

- Der Header bestand aus zwei Texten ohne Navigation oder eigenständiges Markenzeichen.
- Der Footer lag innerhalb des schmalen Hauptbereichs und wirkte wie ein Formularhinweis.
- Ähnliche Schriftgewichte und ein durchgehend gleich breiter Inhalt machten die Hierarchie schwach.
- Kategorieauswahl und Hauptaktion waren bedienbar, hatten aber wenig visuelle Wiedererkennung.
- Die nächste Aktion in der Vorschau lag hinter der Erklärung des Meldewegs.

Die Regeln in `AGENTS.md` schützen den wesentlichen Produktablauf: verständliche Texte, mobile Bedienung, erhaltene Eingaben und ehrliche Aussagen zu Versand und Zuständigkeit. Der Verzicht auf Marketing-Hero-Flächen und dekorative Karten erfordert keine Beschränkung auf ein unstrukturiertes Formular. Navigation, eigenständiger Footer und Typografie schaffen einen vollständigen Seitenrahmen, während die Eingaben im Mittelpunkt bleiben. Die aktualisierten Regeln halten zusätzlich regelmäßige Conventional Commits und die neue Farbverteilung fest.

## Gestaltungsplan

Das visuelle Motiv kommt von Mannheims Quadraten: drei kleine Quadrate und ein Haken bilden das Logo. Die markante Wortmarke trägt die Wiedererkennung; die übrige Oberfläche bleibt ruhig. Ein blaues Favicon ersetzt das alte, ungenutzte Vite-Motiv.

| Token | Wert | Verwendung |
| --- | --- | --- |
| Ink | `#142b46` | Text und Footer |
| Primary | `#2459d3` | Hauptaktion, aktueller Schritt und Fokus |
| Primary hover | `#1c48af` | Hauptaktion bei Hover |
| Selection | `#dceacb` | Gewählte Kategorie, abgeschlossener Schritt und Bestätigung |
| Success | `#3e643a` | Auswahlrahmen und Bestätigungstext |
| Canvas | `#f3f5f7` | Seitenhintergrund und Textvorschau |
| Muted | `#536376` | Hinweise und erklärende Texte |
| Line | `#dce2e8` | Strukturelle Trennlinien |
| Error | `#a12b29` | Validierungsfehler |

Manrope Variable ist die gemeinsame, lokal ausgelieferte Schrift. Die Hauptüberschrift ist deutlich größer und kräftiger als Abschnittstitel, Feldlabels und Hinweise. Eingaben verwenden mindestens 16 px, auch auf mobilen Geräten.

Der Header liegt über einem maximal 1.120 px breiten Hauptbereich. Desktop: Formular links, Live-Vorschau rechts. Mobile: Formular zuerst, Live-Vorschau darunter. Ein eigener dunkelblauer Footer schließt die Seite ab. Navigation und Aktionen erhalten konsistente SVG-Pfeile; die Kategorien passende SVG-Symbole. Nummern kennzeichnen tatsächliche Schritte im Meldeablauf. Die ausgewählte Kategorie erhält neben dem Radiozustand einen deutlichen grünen Rahmen und ein stärkeres Label.

```text
Desktop
┌───────────────────────────────────────────────┐
│ Logo       Navigation                Mannheim │
├───────────────────────────────────────────────┤
│ Schaden melden.                               │
│ ┌────────────────────────┐   Live-Vorschau     │
│ │ Beschreiben → Prüfen   │   Kategorie         │
│ │ Kategorie              │   Ort               │
│ │ Ort                    │   Beschreibung      │
│ │ Beschreibung           │   Bereit zum Prüfen  │
│ │ Meldung vorbereiten →  │   Hilfe aufklappen  │
│ └────────────────────────┘                    │
│                             Eingabehinweis     │
├───────────────────────────────────────────────┤
│ FixMyMA / Über die Initiative    Weitere Links │
│                                 Nach oben ↑   │
└───────────────────────────────────────────────┘
```

Der Plan wurde vor der Umsetzung gegen den Auftrag und die Projektregeln geprüft. Das Formularpanel gruppiert eine tatsächliche Aufgabe. Die zusätzliche Dokumentansicht zeigt die echte Eingabe und gibt unmittelbare Rückmeldung. Die Ablaufhilfe ist aufklappbar und benötigt keine eigene Karte. Das gedämpfte Grün ersetzt den Neonakzent; Blau kennzeichnet die nächste Handlung.

## Umsetzung

Tailwind CSS 4 ist mit dem offiziellen Vite-Plugin eingebunden. Gemeinsame Tokens stehen in `src/index.css`; Layout-, Auswahl- und Interaktionsstile liegen in der Komponentenebene von `src/App.css`. `src/components/Icon.tsx` bündelt SVG-Symbole und das Markenzeichen ohne zusätzliche Icon-Bibliothek.

`src/components/LiveReportPreview.tsx` zeigt Kategorie, Ort und Beschreibung während der Eingabe. Leere Angaben haben verständliche Platzhalter. Der Vollständigkeitsstatus verwendet dieselbe Validierung wie das Formular, sodass Leerzeichen oder zu kurze Angaben keine fertige Meldung vortäuschen. Nur der wechselnde Vollständigkeitsstatus ist eine Live-Region; einzelne Tastatureingaben werden nicht ständig angesagt. Die kompakte Beschreibung ist auf sechs Zeilen begrenzt, die vollständige Vorschau bleibt ungekürzt.

Die Sidebar zeigt nach dem Vorbereiten die nächste Handlung statt einer zweiten Kopie des Meldetexts. Header- und Footer-Links öffnen die aufklappbare Ablaufhilfe.

Die Vorschau setzt den umbrechenden Meldetext und die Kopieraktion vor den Meldeweg. Der Erfolg erscheint als Status direkt beim Button; bei einem Fehler wird der Text fokussiert und vollständig zum manuellen Kopieren markiert. Der Wechsel zwischen Formular und Vorschau fokussiert die Überschrift und zeigt den Seitenanfang. Beim ersten Laden wird kein Fokuswechsel ausgelöst.

`src/motion.css` ergänzt kurze, durch Nutzeraktionen ausgelöste Übergänge: Kategorieauswahl und Hover mit 140 ms, Formular-/Vorschauwechsel mit 180 ms, Kopierbestätigung mit 160 ms und das gezeichnete Häkchen mit 200 ms. Beim ersten Laden ist keine Eingangsanimation aktiv. `prefers-reduced-motion: reduce` deaktiviert sämtliche ergänzten Übergänge, Animationen und die Pfeilverschiebung. Eine Animationsbibliothek ist dafür nicht nötig.

Die Kontaktzuordnung bleibt unverändert. Ein offizieller Meldeweg wird nur für den vorhandenen verifizierten Referenzfall gezeigt. Quellenstand und ungeklärte Wartungszuständigkeit bleiben sichtbar. Es gibt weiterhin keine Speicherung oder automatischen Versand.

## Prüfung

- `npm test`: sieben vorhandene Logiktests bestanden.
- `npm run lint` und `npm run build`: bestanden, einschließlich TypeScript-Prüfung. Ausgeführt mit lokalem Node.js 26.9.0; die bestehende CI verwendet Node.js 24.
- Chromium mit Playwright bei 390 und 1440 px: Validierung, Fehlerfokus, Vorschau, Bearbeiten ohne Datenverlust, echte Clipboard-Integration, simulierte Clipboard-Berechtigungsverweigerung mit markiertem Meldetext, Quellenanzeige, unbekannter Meldeweg und Navigation bestanden.
- Lange Beschreibung mit 2.000 Zeichen: Vorschau bricht um, kein horizontaler Überlauf; Eingabe bleibt beim Bearbeiten erhalten.
- Live-Vorschau: leere Angaben, Leerzeichen und zu kurze Beschreibungen bleiben unvollständig; gültige Angaben erscheinen direkt und führen zu „Bereit zum Prüfen“. Der Eingabefokus bleibt erhalten.
- Aufklappbare Hilfe: Header und Footer öffnen den Bereich; Schließen und erneutes Öffnen funktionieren.
- Die Hauptabläufe wurden bei 390 und 1440 px jeweils mit normaler und reduzierter Bewegung geprüft. CSS-Animationen, Übergänge und der gezeichnete Kopierhaken entsprechen der Systemeinstellung. Beim ersten Laden ist keine Formularanimation aktiv.
- Layoutbreiten 320, 390, 768, 1024 und 1440 px: kein horizontaler Überlauf. Screenshots auf Desktop und bei 390 px visuell geprüft. Kleine Texte wurden vergrößert und fehlende Wortabstände bei ausgeblendeten Zeilenumbrüchen korrigiert.
- Skip-Link, Radioauswahl mit Pfeiltaste und Tab zum Ortsfeld geprüft.
- Lange Texte in der Live-Vorschau: auch bei 160 Zeichen im Ort und 2.000 Zeichen in der Beschreibung mit geöffneter Hilfe bleiben die Layouts bei allen fünf geprüften Breiten innerhalb des Bildschirms.
- Berechnete Textkontraste: Ink auf Weiß 14,35:1; Muted auf Canvas 5,63:1; Weiß auf Blau 6,10:1; Weiß auf Hover-Blau 8,09:1; Ink auf gedämpftem Grün 11,39:1; Bestätigungstext auf Grün 5,40:1; Fehler auf Fehlerhintergrund 6,60:1; Footertext auf Ink 9,29:1.

Offen: echte Mobilgeräte und Bildschirmtastatur, Safari/Firefox, Screenreader und vollständige Browserzoom-Prüfung. Die Clipboard-Verweigerung wurde simuliert; die erfolgreiche Clipboard-Integration wurde mit der tatsächlichen Browser-Zwischenablage geprüft.
