# Ingenieurbüro Auner — Website

Neuauflage der Website [ingenieurbuero-auner.com](https://ingenieurbuero-auner.com/)
als statische, mehrseitige Seite mit DE/EN-Sprachumschaltung.
Der Nachfolger des bisherigen One-Pagers (Vite/React SPA, GitHub Pages).

## Struktur

```text
index.html        Startseite (Hero, Kennzahlen, Leistungen/Maschine/Team-Preview, Partner, CTA)
leistungen.html   Leistungen & Kompetenzen, Projektverlauf, Qualität & Sicherheit
maschine.html     Die Grabenfräse: vier Module, Ziele, Einsatzbereiche
team.html         Über uns + Team (Marcus Auner, Klaus Auner, Jan Hönninger)
kontakt.html      E-Mail im Fokus, Projektanfrage-Formular, Telefon, Anschrift
impressum.html    Impressum (§ 5 DDG)
datenschutz.html  Datenschutzerklärung (vollständig übernommen)
assets/css/       Design-System (eine CSS-Datei, keine Abhängigkeiten)
assets/js/i18n.js DE/EN-Wörterbuch + Sprachumschaltung
assets/js/main.js Navigation, Scroll-Reveals, Zähler, Copy-Button, Formular
assets/img/       Optimierte Bilder (WebP + PNG-Fallback)
robots.txt, sitemap.xml
```

## Features

- **Zweisprachig DE/EN**: Umschalter oben rechts. Wahl wird pro Besucher gespeichert
  (localStorage); teilbar per URL-Parameter, z. B. `kontakt.html?lang=en`.
  Standard ohne JavaScript: deutsche Inhalte (Suchmaschinen-noch-JS-freundlich).
- **Design**: Tiefschwarzblau `#0F172A` + Off-White `#F8FAFC`, Akzent Stahlblau `#2563EB`,
  sparsames Signal-Amber `#D97706` für den Status „In Entwicklung“.
  System-Schriftarten (schnell, keine externen Requests, DSGVO-sicher).
  Kontraste geprüft (WCAG AA).
- **Motion**: gestaffelte Hero-Animation, Scroll-Reveals, Hover-Microinteractions,
  animierte Kennzahlen — alles deaktivierbar über `prefers-reduced-motion`.
- **Formular ohne Backend**: Absenden öffnet das E-Mail-Programm mit vorbereiteter
  Nachricht (mailto). Es werden keine Daten auf der Website gespeichert oder versendet.
- **Bilder**: WebP mit PNG-Fallback; Maschinen-Rendering von 1,5 MB auf ~115 KB verkleinert.

## Bearbeiten

- **Texte ändern**: DE-Texte stehen direkt im HTML; EN-Texte in `assets/js/i18n.js`
  (Schlüssel wie `hero.title`). Neue Texte: Key im HTML (`data-i18n="key"`) + Einträge
  in beiden Wörterbüchern ergänzen.
- **Öffnungszeiten/Erreichbarkeit**: Derzeit „Termine nach Vereinbarung“
  (Schlüssel `contact.phone.hours` in `i18n.js` und Text in `kontakt.html`).
- **Farben**: CSS-Variablen am Anfang von `assets/css/main.css`.

## Deployment (GitHub Pages)

1. Repo mit diesen Dateien ins Wurzelverzeichnis (oder `docs/` bzw. Branch `gh-pages`).
2. In den Repository-Settings unter *Pages* Quelle wählen.
3. Fertig — kein Build-Schritt nötig.

Bilder-Quellen: Original-Assets der bisherigen Seite (`/img/*`) wurden übernommen
und nur neu komprimiert (Emblem, 3D-Studie, Teamfotos).
