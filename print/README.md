# Print: Flyer & Broschüre (A4 quer, Z-Falz / Doppelfalz)

Zwei druckfertige HTML-Dateien, Gestaltung wie die Website (Ink `#0F172A`, Stahlblau `#2563EB`, Amber nur für Status-Chips, IBM Plex Sans/Mono selbst gehostet, 1px-Rahmen, Nummern statt Icons). Deutschsprachig, passend zur Zielgruppe Bau- und Spezialtiefbau.

| Datei | Inhalt | Umfang |
|---|---|---|
| `flyer-showroom-de.html` / `flyer-showroom-en.html` | **Theme 1: Showroom** (DE / EN) — BMW CI2020 Gallery: DM Sans Light UPPERCASE, `#262626` / `#ffffff` / `#1c69d4`, Podest | 6 Panel, 1 Blatt |
| `flyer-blueprint-de.html` / `flyer-blueprint-en.html` | **Theme 2: Prüfprotokoll / Blueprint** (DE / EN) — CAD-Datenblatt: IBM Plex Sans/Mono, helles CAD-Raster, Spezifikationstabelle, `#0F62FE` / `#D97706` | 6 Panel, 1 Blatt |
| `flyer-industrial-de.html` / `flyer-industrial-en.html` | **Theme 3: Teststrecke / Industrial** (DE / EN) — Obsidian Dark Editorial: DM Sans 900 UPPERCASE + Mono, `#09090B` / Signal-Amber `#F59E0B` | 6 Panel, 1 Blatt |
| `flyer-a4-z-falz.html` / `flyer-a4-z-falz-en.html` | Klassischer Kurz-Flyer (DE / EN): Maschine, Kennzahlen, Workflow, Ziele, Kontakt | 6 Panel, 1 Blatt |
| `broschuere-a4-z-falz.html` / `broschuere-a4-z-falz-en.html` | Broschüre (DE / EN): Leistungen, Maschine, Team, Firmenprofil, Partner, Kontakt | 6 Panel, 1 Blatt |
| `partner-flyer-a4-z-falz.html` / `partner-flyer-a4-z-falz-en.html` | Partner-Pitch (DE / EN): Problem, Lösung, zwei Partner-Wege, Ablauf, Kontakt | 6 Panel, 1 Blatt |

## Fertige PDFs (druckfertig)

In `pdf/` liegen die druckfertigen PDFs (DE & EN) — jeweils **2 Seiten A4 quer (297 × 210 mm)**, Seite 1 = Vorderseite, Seite 2 = Rückseite, randabfallend ohne Anschnitt, Schriften eingebettet:

| PDF | Einsatzzweck |
|---|---|
| `pdf/flyer-a4-z-falz.pdf` / `pdf/flyer-a4-z-falz-en.pdf` | Kurz-Flyer fürs Auslegen / Weitergeben (170–200 g/m²) |
| `pdf/broschuere-a4-z-falz.pdf` / `pdf/broschuere-a4-z-falz-en.pdf` | Ausführliche Broschüre für Messen / Kundengespräche (200–250 g/m²) |
| `pdf/partner-flyer-a4-z-falz.pdf` / `pdf/partner-flyer-a4-z-falz-en.pdf` | Pitch an Bauunternehmen & Entwicklungspartner (170–200 g/m²) |

Erzeugt mit headless Edge (Playwright `page.pdf`, `prefer_css_page_size`, `print_background`, `@page { size: A4 landscape; margin: 0 }`). Vorschau-Renderings der PDFs liegen in `preview/`.

Beide Dateien enthalten **2 A4-quer-Seiten** (Seite 1 = Vorderseite, Seite 2 = Rückseite), je dreigeteilt: **100 mm | 100 mm | 97 mm**, Falzlinien bei **100 mm und 200 mm** sind eingezeichnet.

## Panel-Auslage (Z-Falz, Lesefolge P1 → P6)

```text
Seite 1 (Vorderseite)  links → rechts:   P6 | P2 | P3
Seite 2 (Rückseite)    links → rechts:   P5 | P4 | P1   (Titel außen)
```

Aufgefaltet liest sich: **P1 Titel → P2 | P3 → P4 | P5 → P6 Rückseite**.

## Druckanleitung

1. HTML im Browser öffnen (Chrome/Edge), **Drucken → "Als PDF speichern"** oder direkt auf Drucker.
2. **Beidseitig (Duplex), an langer Kante wenden**, Format **A4 quer**, Skalierung **100 %** (nicht "an Seite anpassen").
3. Papier: **170–250 g/m²** (Flyer 170–200, Broschüre 200–250), matt.
4. Falzen: rechte Seite nach innen falten (200 mm), dann linke Seite herum (100 mm) → Z-Falz. Endformat **99 × 210 mm**.
5. Panel-Nummern (P1–P6) und der blaue Hinweisbalken sind reine Vorschau-Hilfen und drucken nicht mit (`@media print`).

## Für die Druckerei (optional)

- Aktuell randabfallend ohne Anschnitt (Seite = exakt 297 × 210 mm). Mit Anschnitt: Seite auf **303 × 216 mm** skalieren (3 mm umlaufend) und Falzlinien bei 103 / 203 mm wählen.
- Farbraum: sRGB, Hausfarben siehe `print.css` (`:root`).
- Status-Chip „In Entwicklung / Noch kein Prototyp" beibehalten, solange kein Prototyp existiert (siehe Website).

## Anpassen

- Texte direkt im HTML (deutsch); englische Version auf Anfrage über das i18n-Wörterbuch der Website abstimmen.
- Farben/Typografie: `print.css` (Tokens oben). Bilder: `../assets/img/` (Emblem, `fraese-fallback.png`, Teamfotos).
