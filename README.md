# Ingenieurbüro Auner — Website

Neuauflage der Website [ingenieurbuero-auner.com](https://ingenieurbuero-auner.com/)
als statische, mehrseitige Seite mit DE/EN-Sprachumschaltung.
Der Nachfolger des bisherigen One-Pagers (Vite/React SPA, GitHub Pages).

## Struktur

```text
index.html        Startseite (Hero, Maschinen-Bühne, Kennzahlen, Leistungs-/Team-Preview, Partner)
leistungen.html   Leistungen & Kompetenzen, Qualität & Sicherheit
maschine.html     Die Grabenfräse: Maschinen-Bühne, vier Module, Ziele, Einsatzbereiche
team.html         Über uns + Firmenprofil + Team (Marcus Auner, Klaus Auner, Jan Hönninger)
kontakt.html      E-Mail im Fokus, Kontaktaufnahme-Formular, Telefon, Anschrift
impressum.html    Impressum (§ 5 DDG)
datenschutz.html  Datenschutzerklärung (vollständig übernommen)
assets/css/       Design-System (eine CSS-Datei, keine Abhängigkeiten)
assets/js/i18n.js DE/EN-Wörterbuch + Sprachumschaltung
assets/js/main.js Navigation, Reveals, Zähler, Maschinen-Bühne (Tilt + Lightbox), Formular
assets/fonts/     IBM Plex Sans & IBM Plex Mono, selbst gehostet (75 KB, DSGVO-sicher)
assets/img/       Optimierte Bilder (WebP + PNG-Fallback)
robots.txt, sitemap.xml
```

## Design (Stand der Überarbeitung)

- **Farben (invertiert):** helle Bereiche (Hero, Kennzahlen, Footer) auf dunklem
  Raster. Tiefschwarzblau `#0F172A` + Weißtöne, Stahlblau `#2563EB` für Zahlen,
  Links und Fokus, Amber `#D97706` nur für den Status „In Entwicklung“.
  Kontraste geprüft (WCAG AA).
- **Typografie:** IBM Plex Sans (Variable Font, 400 bis 700) + IBM Plex Mono für
  Labels und Nummern. Selbst gehostet, keine externen Requests.
- **Maschinen-Bühne:** große Darstellung der 3D-Studie über die volle Breite,
  mit der Maus neigbar (Tilt) und per Klick als Lightbox vergrößerbar.
- **Kein Zierrat:** keine Verläufe, Glows, Glass-Effekte oder Puls-Animationen;
  Karten mit 1-Pixel-Rahmen, Nummern statt Icon-Chips.

## Sprache & Texte

- Umschalter oben rechts. Die Wahl bleibt auf allen Seiten erhalten, doppelt
  abgesichert: per localStorage **und** automatisch an alle internen Links
  gehängt (`?lang=en`), damit sie auch ohne Speicher (z. B. lokale Vorschau
  über Dateiöffnen) beim Navigieren erhalten bleibt. Zurück auf DE räumt die
  Parameter wieder weg. Teilbar per URL, z. B. `kontakt.html?lang=en`.
  Ohne JavaScript: deutsche Inhalte.
- Deutsche Texte ohne Anglizismen. Rechtstexte nur auf Deutsch (mit Hinweis im EN-Modus).
- **Formular ohne Backend**: Absenden öffnet das E-Mail-Programm mit vorbereiteter
  Nachricht (mailto). Es werden keine Daten auf der Website gespeichert oder versendet.
- **Bilder**: WebP mit PNG-Fallback; Maschinen-Rendering von 1,5 MB auf ~115 KB verkleinert.

## Bearbeiten

- **Texte ändern**: DE-Texte stehen direkt im HTML; EN-Texte in `assets/js/i18n.js`
  (Schlüssel wie `hero.title`). Neue Texte: Key im HTML (`data-i18n="key"`) + Einträge
  in beiden Wörterbüchern ergänzen.
- **Öffnungszeiten/Erreichbarkeit**: Derzeit „Termine nach Vereinbarung“
  (Schlüssel `contact.phone.hours` in `i18n.js` und Text in `kontakt.html`).
- **Farben**: CSS-Variablen am Anfang von `assets/css/main.css`
  (hell in `:root`, dunkel unter `.section--ink`).

## Deployment (GitHub Pages)

1. Repo mit diesen Dateien ins Wurzelverzeichnis (oder `docs/` bzw. Branch `gh-pages`).
2. In den Repository-Settings unter *Pages* Quelle wählen.
3. Fertig — kein Build-Schritt nötig.

Bilder-Quellen: Original-Assets der bisherigen Seite (`/img/*`) wurden übernommen
und nur neu komprimiert (Emblem, 3D-Studie, Teamfotos).
