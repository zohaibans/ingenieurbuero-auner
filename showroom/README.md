# Showroom-Design — Ingenieurbüro Auner

Kompletter Seitenumzug im „Showroom“-Design (Variante B, BMW CI2020-angelehnt)
als **eigenständiger Ordner** `showroom/`. Die ursprünglichen Dateien im
Repo-Wurzelverzeichnis bleiben unverändert.

## Struktur

```text
showroom/
├── index.html        Startseite
├── leistungen.html   Leistungen
├── maschine.html     Die Grabenfräse
├── team.html         Über uns + Firmenprofil + Team
├── kontakt.html      Kontakt + Anfrage-Formular (mailto, kein Backend)
├── impressum.html    Impressum (§ 5 DDG)
├── datenschutz.html  Datenschutzerklärung (vollständig übernommen)
├── robots.txt
├── sitemap.xml
└── assets/
    ├── css/main.css  Showroom-Designsystem (eine Datei, keine Abhängigkeiten)
    ├── js/i18n.js    DE/EN-Wörterbücher (identisch zur Ursprungsseite) + Umschaltung
    ├── js/main.js    Navigation, Reveals, Zähler, Copy-Button, mailto-Formular
    ├── fonts/        DM Sans Variable (latin + latin-ext, 93 KB, selbst gehostet)
    └── img/          Emblem, 3D-Studie, Teamfotos (aus dem Original übernommen)
```

## Design

- **Farben:** Dunkelgrau `#262626` als Bühne, Weiß für Content-Flächen,
  Hellgrau `#f5f5f5` als „Podest“. BMW-artiges Blau `#1c69d4` ausschließlich
  für Interaktion (Buttons, aktive Navigation, Links).
- **Typografie:** DM Sans (Variable 100–1000, selbst gehostet — keine externen
  Requests, DSGVO-konform). Light 300 UPPERCASE für Display-Zeilen,
  900 für Navigation — die gewollte Spannung aus dem Vorbild.
- **Ecken:** 0 px Radius überall. Tiefe entsteht durch Hell/Dunkel-Rhythmus,
  nicht durch Schatten.
- **Maschinen-Podest:** Die 3D-Studie liegt auf hellgrauer Fläche;
  `mix-blend-mode: multiply` verschmilzt den hellen Render-Hintergrund
  mit dem Podest, dunkle Sockelleiste als „Bühnenkante“.

## Sprache

- Umschalter DE/EN oben rechts, Wahl bleibt pro Seite erhalten:
  localStorage **und** `?lang=en` an allen internen Links (doppelt
  abgesichert, funktioniert auch ohne Storage z. B. bei lokaler Vorschau).
- Wörterbücher 1:1 aus der Ursprungsseite übernommen (`assets/js/i18n.js`),
  ergänzt um die neuen Schlüssel `hero.title.2`, `workflow.step*`, `cards.c*.d`.
- Ohne JavaScript: deutsche Inhalte.

## Deployment

GitHub Pages: Repo-Inhalt von `showroom/` ins Wurzelverzeichnis legen
oder Pages auf den Ordner zeigen lassen — kein Build-Schritt.
