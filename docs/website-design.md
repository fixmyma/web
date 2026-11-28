# FixMyMA: Designbewertung und Neugestaltung

Bewertung und Umsetzung am 28.11.2026. Grundlage: `AGENTS.md`, React-Komponenten, Styles, Melde- und Clipboard-Logik sowie Screenshots des vorherigen und neuen Layouts. Ergänzend verwendet: [frontend-design von Anthropic](https://github.com/anthropics/skills/blob/main/skills/frontend-design/SKILL.md). Der frühere [Designreview](design-review.md) bleibt als historischer Stand erhalten.

## Bewertung des bisherigen Stands

Die technische Aufteilung ist für das MVP sinnvoll: Meldetext, Validierung, Kontaktquellen, Routing und Clipboard sind von der Oberfläche getrennt. Das Designproblem liegt überwiegend im Seitenaufbau.

- Der Header bestand aus zwei Texten ohne Navigation oder eigenständiges Markenzeichen.
- Der Footer lag innerhalb des schmalen Hauptbereichs und wirkte wie ein Formularhinweis.
- Ähnliche Schriftgewichte und ein durchgehend gleich breiter Inhalt machten die Hierarchie schwach.
- Kategorieauswahl und Hauptaktion waren bedienbar, hatten aber wenig visuelle Wiedererkennung.
- Die nächste Aktion in der Vorschau lag hinter der Erklärung des Meldewegs.

Die Regeln in `AGENTS.md` schützen den wesentlichen Produktablauf: verständliche Texte, mobile Bedienung, erhaltene Eingaben und ehrliche Aussagen zu Versand und Zuständigkeit. Dunkelblau und Lime geben eine passende Identität vor. Der Verzicht auf Marketing-Hero-Flächen und dekorative Karten erfordert keine Beschränkung auf ein unstrukturiertes Formular. Navigation, eigenständiger Footer und Typografie schaffen einen vollständigen Seitenrahmen, während die Eingaben im Mittelpunkt bleiben.

## Gestaltungsplan

Das visuelle Motiv kommt von Mannheims Quadraten: drei kleine Quadrate und ein Haken bilden das Logo. Die markante Wortmarke trägt die Wiedererkennung; die übrige Oberfläche bleibt ruhig. Ein blaues Favicon ersetzt das alte, ungenutzte Vite-Motiv.

| Token | Wert | Verwendung |
| --- | --- | --- |
| Ink | `#142b46` | Text, aktueller Schritt, Footer |
| Lime | `#d4ee47` | Hauptaktion, gewählte Kategorie, abgeschlossener Schritt |
| Canvas | `#f3f5f7` | Seitenhintergrund und Textvorschau |
| Muted | `#536376` | Hinweise und erklärende Texte |
| Line | `#dce2e8` | Strukturelle Trennlinien |
| Error | `#a12b29` | Validierungsfehler |

Manrope Variable ist die gemeinsame, lokal ausgelieferte Schrift. Die Hauptüberschrift ist deutlich größer und kräftiger als Abschnittstitel, Feldlabels und Hinweise. Eingaben verwenden mindestens 16 px, auch auf mobilen Geräten.

Der Header liegt über einem maximal 1.120 px breiten Hauptbereich. Desktop: Formular links, Ablaufhilfe rechts. Mobile: Formular zuerst, Ablaufhilfe darunter. Ein eigener dunkelblauer Footer schließt die Seite ab. Navigation und Aktionen erhalten konsistente SVG-Pfeile; die Kategorien passende SVG-Symbole. Nummern kennzeichnen tatsächliche Schritte im Meldeablauf.

```text
Desktop
┌───────────────────────────────────────────────┐
│ Logo       Navigation                Mannheim │
├───────────────────────────────────────────────┤
│ Schaden melden.                               │
│ ┌────────────────────────┐   Ablaufhilfe       │
│ │ Beschreiben → Prüfen   │   1. Beschreiben    │
│ │ Kategorie              │   2. Kopieren       │
│ │ Ort                    │   3. Weitergeben    │
│ │ Beschreibung           │                    │
│ │ Meldung vorbereiten →  │   Eingabehinweis    │
│ └────────────────────────┘                    │
├───────────────────────────────────────────────┤
│ FixMyMA / Über die Initiative    Weitere Links │
│                                 Nach oben ↑   │
└───────────────────────────────────────────────┘
```

Der Plan wurde vor der Umsetzung gegen den Auftrag und die Projektregeln geprüft. Auf dekorative Stadtgrafiken, zusätzliche Marketingbereiche und eine generische Sammlung gleichförmiger Karten wurde verzichtet. Das Formularpanel gruppiert eine tatsächliche Aufgabe; die Ablaufhilfe benötigt keine eigene Karte.

## Umsetzung

Tailwind CSS 4 ist mit dem offiziellen Vite-Plugin eingebunden. Gemeinsame Tokens stehen in `src/index.css`; Layout-, Auswahl- und Interaktionsstile liegen in der Komponentenebene von `src/App.css`. `src/components/Icon.tsx` bündelt SVG-Symbole und das Markenzeichen ohne zusätzliche Icon-Bibliothek.

Die Vorschau setzt den umbrechenden Meldetext und die Kopieraktion vor den Meldeweg. Der Erfolg erscheint als Status direkt beim Button; bei einem Fehler wird der Text fokussiert und vollständig zum manuellen Kopieren markiert. Der Wechsel zwischen Formular und Vorschau fokussiert die Überschrift und zeigt den Seitenanfang. Beim ersten Laden wird kein Fokuswechsel ausgelöst.

Die Kontaktzuordnung bleibt unverändert. Ein offizieller Meldeweg wird nur für den vorhandenen verifizierten Referenzfall gezeigt. Quellenstand und ungeklärte Wartungszuständigkeit bleiben sichtbar. Es gibt weiterhin keine Speicherung oder automatischen Versand.

## Prüfung

- `npm test`: sieben vorhandene Logiktests bestanden.
- `npm run lint` und `npm run build`: bestanden, einschließlich TypeScript-Prüfung. Ausgeführt mit lokalem Node.js 26.9.0; die bestehende CI verwendet Node.js 24.
- Chromium mit Playwright bei 390 und 1440 px: Validierung, Fehlerfokus, Vorschau, Bearbeiten ohne Datenverlust, echte Clipboard-Integration, simulierte Clipboard-Berechtigungsverweigerung mit markiertem Meldetext, Quellenanzeige, unbekannter Meldeweg und Navigation bestanden.
- Lange Beschreibung mit 2.000 Zeichen: Vorschau bricht um, kein horizontaler Überlauf; Eingabe bleibt beim Bearbeiten erhalten.
- Layoutbreiten 320, 390, 768, 1024 und 1440 px: kein horizontaler Überlauf. Screenshots auf Desktop und bei 390 px visuell geprüft. Kleine Texte wurden vergrößert und fehlende Wortabstände bei ausgeblendeten Zeilenumbrüchen korrigiert.
- Skip-Link, Radioauswahl mit Pfeiltaste und Tab zum Ortsfeld geprüft.
- Berechnete Textkontraste: Ink auf Weiß 14,35:1; Muted auf Canvas 5,63:1; Ink auf Lime 11,01:1; Fehler auf Fehlerhintergrund 6,60:1; Footertext auf Ink 9,29:1.

Offen: echte Mobilgeräte und Bildschirmtastatur, Safari/Firefox, Screenreader und vollständige Browserzoom-Prüfung. Die Clipboard-Verweigerung wurde simuliert; die erfolgreiche Clipboard-Integration wurde mit der tatsächlichen Browser-Zwischenablage geprüft.
