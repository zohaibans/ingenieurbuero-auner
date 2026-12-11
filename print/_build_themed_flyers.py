"""Generate 3 distinctly styled A4 landscape Z-fold flyers (DE & EN)
matching the 3 website themes (Showroom, Blueprint, Industrial),
render print-ready PDFs via Playwright + Edge, verify embedded fonts
and exact 2-page A4 geometry via PyMuPDF, and export PNG previews.
"""
from __future__ import annotations

import pathlib
import pymupdf
from playwright.sync_api import sync_playwright

PRINT_DIR = pathlib.Path(__file__).resolve().parent
PDF_DIR = PRINT_DIR / "pdf"
PREV_DIR = PRINT_DIR / "preview"
PDF_DIR.mkdir(exist_ok=True)
PREV_DIR.mkdir(exist_ok=True)

COPY = {
    "de": {
        "lang": "de",
        "banner_print": "A4 quer, Z-Falz (Doppelfalz) · 2 Seiten, beidseitig (Duplex, an langer Kante wenden), 100 % Skalierung.",
        "fold": "FALZ",
        "s1": "Seite 1 · Vorderseite",
        "s2": "Seite 2 · Rückseite",
        "p1": "P1 · Titelseite",
        "p6": "P6 · Rückseite",
        "brand_sub": "Maschinenbau · NRW",
        "eyebrow_cover": "Maschinenbau aus NRW",
        "display_1": "Wir schaufeln nicht –",
        "display_2": "wir fräsen.",
        "lead_cover": "Wir entwickeln Grabenfräsen für den Energie- und Versorgungsnetzausbau.",
        "frame_title": "3D-Studie der Grabenfräse",
        "frame_ref": "IBA-01 · Konzeptstudie",
        "chip_dev": "In Entwicklung",
        "chip_noproto": "Noch kein Prototyp",
        "tel": "0176 618 77 599",
        "addr": "Ingenieurbüro-Auner GmbH<br>Tulpenweg 12 · 41366 Schwalmtal",
        "footer_legal": "© 2026 Ingenieurbüro-Auner GmbH · Schwalmtal, NRW<br>Impressum &amp; Datenschutz: ingenieurbuero-auner.com",
        "eyebrow_machine": "Die Maschine",
        "h_machine": "Vier Module.<br>Ein Arbeitsgang.",
        "sub_machine": "Bodenabtrag und Materialtransport in einem kontinuierlichen Arbeitsgang gebündelt.",
        "mods": [
            ("01", "Fräsmodul", "Zwei Arme, gegenläufige Fräsköpfe"),
            ("02", "Aufnahmemodul", "Nimmt das gelöste Material auf"),
            ("03", "Fördermodul", "Kontinuierlicher Austrag, beidseitig"),
            ("04", "Antriebsmodul", "Energie, Hydraulik, Steuerung"),
        ],
        "remote_note": "AUF FERNSTEUERUNG AUSGELEGT",
        "eyebrow_metrics": "Kennzahlen",
        "metrics": [
            ("4", "Module in einem Arbeitsgang"),
            ("4", "Einsatzbereiche im Netzausbau"),
            ("3", "Köpfe im Kernteam"),
            ("1", "Prototyp als nächster Meilenstein"),
        ],
        "eyebrow_sectors": "Einsatzbereiche",
        "sectors": [
            ("Stromtrassen", "Erdkabel und Energieübertragung"),
            ("Wasserstoff &amp; Fernwärme", "Neue Leitungsnetze der Energiewende"),
            ("Wasser &amp; Abwasser", "Großformatige Versorgungsgräben"),
            ("Weitere Infrastruktur", "Gas-, Drainage- und Industrieleitungen"),
        ],
        "eyebrow_why": "Warum wir",
        "h_why": "Neue Netze brauchen leistungsfähigere Bauprozesse.",
        "goals": [
            ("01", "Schneller vorankommen", "Fräsen und Abfördern im selben Zug — ein durchgehender Arbeitsgang."),
            ("02", "Ressourcen effizient nutzen", "Eine Maschine statt unnötiger Fahr- und Schwenkbewegungen."),
            ("03", "Fachkräfte entlasten", "Fernsteuerung: seltener direkt im Gefahrenbereich stehen."),
        ],
        "partner_label": "Pilot- &amp; Entwicklungspartner gesucht",
        "eyebrow_dev": "Vom Entwurf zur Baustelle",
        "h_dev": "So entwickeln wir",
        "steps": [
            ("Anforderungen verstehen", "Einsatzbedingungen mit Anwendern aus Bau und Spezialtiefbau klären."),
            ("Konzept &amp; Konstruktion", "Module, Hydraulik, Steuerung — modular und fernsteuerbar ausgelegt."),
            ("Prototyp &amp; Fertigung", "Komponenten beschaffen, Prototyp mit Fertigungspartnern aufbauen."),
            ("Validierung &amp; Begleitung", "Erprobung auf der Baustelle: Leistung, Energie, Zuverlässigkeit, Sicherheit."),
        ],
        "status_line": "STATUS: KONZEPTSTUDIE · 3D-STUDIE · NOCH KEIN PROTOTYP",
        "bp_doc": "DOK: IBA-01 · REV 2026 · SCHWALMTAL",
        "bp_spec": "DATENBLATT",
        "bp_goal": "ZIEL",
    },
    "en": {
        "lang": "en",
        "banner_print": "A4 landscape, Z-fold · 2 pages, double-sided (duplex, flip on long edge), 100% scale.",
        "fold": "FOLD",
        "s1": "Sheet 1 · Front",
        "s2": "Sheet 2 · Back",
        "p1": "P1 · Front cover",
        "p6": "P6 · Back cover",
        "brand_sub": "Machinery · Germany",
        "eyebrow_cover": "Machinery engineering · NRW, Germany",
        "display_1": "We don't shovel.",
        "display_2": "We mill.",
        "lead_cover": "We develop trench milling machines for energy and utility network construction.",
        "frame_title": "3D study of the trench miller",
        "frame_ref": "IBA-01 · concept study",
        "chip_dev": "In development",
        "chip_noproto": "No prototype yet",
        "tel": "+49 176 618 77 599",
        "addr": "Ingenieurbüro-Auner GmbH<br>Tulpenweg 12 · 41366 Schwalmtal, Germany",
        "footer_legal": "© 2026 Ingenieurbüro-Auner GmbH · Schwalmtal, NRW<br>Imprint &amp; Privacy: ingenieurbuero-auner.com",
        "eyebrow_machine": "The machine",
        "h_machine": "Four modules.<br>One operation.",
        "sub_machine": "Soil removal and material transport combined in one continuous operation.",
        "mods": [
            ("01", "Milling module", "Two arms, counter-rotating milling heads"),
            ("02", "Pickup module", "Takes up the loosened material"),
            ("03", "Conveyor module", "Continuous discharge on both sides"),
            ("04", "Drive module", "Energy, hydraulics, control"),
        ],
        "remote_note": "ENGINEERED FOR REMOTE OPERATION",
        "eyebrow_metrics": "Key figures",
        "metrics": [
            ("4", "modules in one operation"),
            ("4", "sectors in network construction"),
            ("3", "people on the core team"),
            ("1", "prototype as next milestone"),
        ],
        "eyebrow_sectors": "Applications",
        "sectors": [
            ("Power lines", "Underground cables &amp; energy transmission"),
            ("Hydrogen &amp; district heating", "New pipelines for the energy transition"),
            ("Water &amp; wastewater", "Large-format utility trenches"),
            ("Other infrastructure", "Gas, drainage &amp; industrial routes"),
        ],
        "eyebrow_why": "Why us",
        "h_why": "New networks need more capable construction processes.",
        "goals": [
            ("01", "Move faster", "Milling and removing material in the same pass — one continuous operation."),
            ("02", "Use resources efficiently", "One machine instead of unnecessary travel and slewing movements."),
            ("03", "Relieve skilled workers", "Remote control: standing directly in the danger zone far less often."),
        ],
        "partner_label": "Pilot &amp; development partners welcome",
        "eyebrow_dev": "From draft to jobsite",
        "h_dev": "How we develop",
        "steps": [
            ("Understand requirements", "Clarify jobsite conditions with civil and specialist construction users."),
            ("Concept &amp; design", "Modules, hydraulics, control — engineered modular and remote-controlled."),
            ("Prototype &amp; manufacturing", "Procure components and build the prototype with manufacturing partners."),
            ("Validation &amp; support", "Jobsite testing: performance, energy use, reliability, occupational safety."),
        ],
        "status_line": "STATUS: CONCEPT STUDY · 3D STUDY · NO PROTOTYPE YET",
        "bp_doc": "DOC: IBA-01 · REV 2026 · GERMANY",
        "bp_spec": "DATASHEET",
        "bp_goal": "GOAL",
    },
}


def diagram_html(c: dict, stroke: str, dot_fill: str) -> str:
    m = c["mods"]
    return f"""<div class="print-diagram">
            <img src="../assets/img/fraese-clean.png" alt="{c['frame_title']}" width="1342" height="738">
            <svg class="print-diagram__svg" viewBox="0 0 1342 738" aria-hidden="true">
              <line x1="924" y1="570" x2="1040" y2="660" stroke="#fff" stroke-width="10" stroke-linecap="round" opacity="0.72"/>
              <line x1="924" y1="570" x2="1040" y2="660" stroke="{stroke}" stroke-width="5" stroke-linecap="round"/>
              <circle cx="924" cy="570" r="11" fill="{dot_fill}" stroke="#fff" stroke-width="4"/>

              <line x1="726" y1="515" x2="360" y2="590" stroke="#fff" stroke-width="10" stroke-linecap="round" opacity="0.72"/>
              <line x1="726" y1="515" x2="360" y2="590" stroke="{stroke}" stroke-width="5" stroke-linecap="round"/>
              <circle cx="726" cy="515" r="11" fill="{dot_fill}" stroke="#fff" stroke-width="4"/>

              <line x1="577" y1="128" x2="900" y2="78" stroke="#fff" stroke-width="10" stroke-linecap="round" opacity="0.72"/>
              <line x1="577" y1="128" x2="900" y2="78" stroke="{stroke}" stroke-width="5" stroke-linecap="round"/>
              <circle cx="577" cy="128" r="11" fill="{dot_fill}" stroke="#fff" stroke-width="4"/>

              <line x1="335" y1="210" x2="250" y2="112" stroke="#fff" stroke-width="10" stroke-linecap="round" opacity="0.72"/>
              <line x1="335" y1="210" x2="250" y2="112" stroke="{stroke}" stroke-width="5" stroke-linecap="round"/>
              <circle cx="335" cy="210" r="11" fill="{dot_fill}" stroke="#fff" stroke-width="4"/>
            </svg>
            <div class="print-diagram__tag print-diagram__tag--4"><span>04</span>{m[3][1]}</div>
            <div class="print-diagram__tag print-diagram__tag--3"><span>03</span>{m[2][1]}</div>
            <div class="print-diagram__tag print-diagram__tag--2"><span>02</span>{m[1][1]}</div>
            <div class="print-diagram__tag print-diagram__tag--1"><span>01</span>{m[0][1]}</div>
          </div>"""


def build_showroom(c: dict) -> str:
    mods_html = "\n".join(
        f'<div class="sh-item"><p class="num">{n}</p><h3 class="h3">{t}</h3><p class="body muted">{d}</p></div>'
        for n, t, d in c["mods"]
    )
    metrics_html = "\n".join(
        f'<div class="sh-metric"><b>{v}</b><span>{lbl}</span></div>' for v, lbl in c["metrics"]
    )
    sectors_html = "\n".join(
        f'<div class="sh-row"><span class="num">0{i+1}</span><div><strong>{t}</strong><span>{d}</span></div></div>'
        for i, (t, d) in enumerate(c["sectors"])
    )
    goals_html = "\n".join(
        f'<div class="sh-item"><p class="num">{n}</p><h3 class="h3">{t}</h3><p class="body muted">{d}</p></div>'
        for n, t, d in c["goals"]
    )
    steps_html = "\n".join(
        f'<li><h3 class="h3">{t}</h3><p class="body muted">{d}</p></li>' for t, d in c["steps"]
    )
    return f"""<!doctype html>
<html lang="{c['lang']}">
<head>
  <meta charset="utf-8">
  <title>Flyer Showroom ({c['lang'].upper()}) · Ingenieurbüro Auner</title>
  <link rel="stylesheet" href="print-themes.css">
</head>
<body class="theme-showroom">
  <div class="screen-banner screen-only">
    <strong>Flyer · Theme 1: Showroom ({c['lang'].upper()})</strong> — {c['banner_print']}
  </div>

  <!-- SHEET 1: P6 | P2 | P3 -->
  <section class="sheet">
    <div class="fold fold--100"><span class="fold__label">{c['fold']} 100</span></div>
    <div class="fold fold--200"><span class="fold__label">{c['fold']} 200</span></div>
    <div class="fold fold--b fold--100"></div>
    <div class="fold fold--b fold--200"></div>
    <div class="panels">

      <article class="panel panel--100 p-charcoal">
        <span class="panel-tag screen-only">{c['p6']}</span>
        <span class="sheet-tag screen-only">{c['s1']}</span>
        <div class="brand">
          <img src="../assets/img/emblem.png" alt="">
          <span class="brand__name">Ingenieurbüro Auner<small>{c['brand_sub']}</small></span>
        </div>
        <p class="h2" style="margin-top:4mm;">{c['display_1']}<br>{c['display_2']}</p>
        <p class="sh-email">info@ingenieurbuero-auner.com</p>
        <div class="sh-contact">
          <span><b>TEL</b>{c['tel']}</span>
          <span><b>WEB</b>ingenieurbuero-auner.com</span>
          <span>{c['addr']}</span>
        </div>
        <div class="sh-status" style="margin-top:2mm;">
          <span><i></i>{c['chip_dev']}</span>
          <span><i class="o"></i>{c['chip_noproto']}</span>
        </div>
        <p class="footer-note">{c['footer_legal']}</p>
      </article>

      <article class="panel panel--100 p-white">
        <span class="panel-tag screen-only">P2</span>
        <p class="eyebrow">{c['eyebrow_machine']}</p>
        <h2 class="h2">{c['h_machine']}</h2>
        <p class="body muted">{c['sub_machine']}</p>
        <div class="sh-grid">{mods_html}</div>
        <p class="eyebrow" style="margin-top:auto; color:#1c69d4;">{c['remote_note']}</p>
      </article>

      <article class="panel panel--97 p-deep">
        <span class="panel-tag screen-only">P3</span>
        <p class="eyebrow">{c['eyebrow_metrics']}</p>
        <div class="sh-metrics">{metrics_html}</div>
        <p class="eyebrow" style="margin-top:2mm;">{c['eyebrow_sectors']}</p>
        <div class="sh-rows">{sectors_html}</div>
      </article>

    </div>
  </section>

  <!-- SHEET 2: P5 | P4 | P1 -->
  <section class="sheet">
    <div class="fold fold--100"><span class="fold__label">{c['fold']} 100</span></div>
    <div class="fold fold--200"><span class="fold__label">{c['fold']} 200</span></div>
    <div class="fold fold--b fold--100"></div>
    <div class="fold fold--b fold--200"></div>
    <div class="panels">

      <article class="panel panel--100 p-floor">
        <span class="panel-tag screen-only">P5</span>
        <span class="sheet-tag screen-only">{c['s2']}</span>
        <p class="eyebrow">{c['eyebrow_dev']}</p>
        <h2 class="h2">{c['h_dev']}</h2>
        <ol class="sh-steps">{steps_html}</ol>
        <p class="eyebrow" style="margin-top:auto; font-size:2.15mm;">{c['status_line']}</p>
      </article>

      <article class="panel panel--100 p-deep">
        <span class="panel-tag screen-only">P4</span>
        <p class="eyebrow">{c['eyebrow_why']}</p>
        <h2 class="h2">{c['h_why']}</h2>
        <div class="sh-stack">{goals_html}</div>
        <div class="sh-cta-box">
          <small>{c['partner_label']}</small>
          <strong>info@ingenieurbuero-auner.com</strong>
        </div>
      </article>

      <article class="panel panel--97 p-charcoal">
        <span class="panel-tag screen-only">{c['p1']}</span>
        <div class="brand">
          <img src="../assets/img/emblem.png" alt="">
          <span class="brand__name">Ingenieurbüro Auner<small>{c['brand_sub']}</small></span>
        </div>
        <p class="eyebrow" style="margin-top:1mm;">{c['eyebrow_cover']}</p>
        <h1 class="h-display">{c['display_1']}<br><span class="accent">{c['display_2']}</span></h1>
        <p class="lead">{c['lead_cover']}</p>
        <figure class="sh-podium" style="margin:0;">
          {diagram_html(c, "#262626", "#1c69d4")}
          <figcaption class="sh-podium__meta">
            <strong>{c['frame_title']}</strong>
            <span>{c['frame_ref']}</span>
          </figcaption>
        </figure>
        <div class="sh-status">
          <span><i></i>{c['chip_dev']}</span>
          <span><i class="o"></i>{c['chip_noproto']}</span>
        </div>
        <p class="footer-note">ingenieurbuero-auner.com</p>
      </article>

    </div>
  </section>
</body>
</html>
"""


def build_blueprint(c: dict) -> str:
    spec_rows = "\n".join(
        f'<div class="bp-spec__row"><div class="bp-spec__idx">{n}</div><div class="bp-spec__cell"><h3 class="h3">{t}</h3><p class="body muted">{d}</p></div></div>'
        for n, t, d in c["mods"]
    )
    metrics_html = "\n".join(
        f'<div class="bp-metric"><b>{v}</b><span>{lbl}</span></div>' for v, lbl in c["metrics"]
    )
    sectors_html = "\n".join(
        f'<li><strong>{t}</strong> — {d}</li>' for t, d in c["sectors"]
    )
    goals_html = "\n".join(
        f'<div class="bp-goal"><p class="idx">{c["bp_goal"]} // {n}</p><h3 class="h3">{t}</h3><p class="body muted">{d}</p></div>'
        for n, t, d in c["goals"]
    )
    steps_html = "\n".join(
        f'<li><div><h3 class="h3">{t}</h3><p class="body muted">{d}</p></div></li>' for t, d in c["steps"]
    )
    return f"""<!doctype html>
<html lang="{c['lang']}">
<head>
  <meta charset="utf-8">
  <title>Flyer Blueprint ({c['lang'].upper()}) · Ingenieurbüro Auner</title>
  <link rel="stylesheet" href="print-themes.css">
</head>
<body class="theme-blueprint">
  <div class="screen-banner screen-only">
    <strong>Flyer · Theme 2: Blueprint / Prüfprotokoll ({c['lang'].upper()})</strong> — {c['banner_print']}
  </div>

  <!-- SHEET 1: P6 | P2 | P3 -->
  <section class="sheet">
    <div class="fold fold--100"><span class="fold__label">{c['fold']} 100</span></div>
    <div class="fold fold--200"><span class="fold__label">{c['fold']} 200</span></div>
    <div class="fold fold--b fold--100"></div>
    <div class="fold fold--b fold--200"></div>
    <div class="panels">

      <article class="panel panel--100 p-navy">
        <span class="panel-tag screen-only">{c['p6']}</span>
        <span class="sheet-tag screen-only">{c['s1']}</span>
        <div class="brand">
          <img src="../assets/img/emblem.png" alt="">
          <span class="brand__name">Ingenieurbüro Auner<small>{c['brand_sub']}</small></span>
        </div>
        <p class="h2" style="margin-top:3mm;">{c['display_1']}<br>{c['display_2']}</p>
        <p class="bp-email">info@ingenieurbuero-auner.com</p>
        <div class="bp-contact">
          <span><b>TEL</b>{c['tel']}</span>
          <span><b>WEB</b>ingenieurbuero-auner.com</span>
          <span>{c['addr']}</span>
        </div>
        <div class="bp-chips" style="margin-top:2mm;">
          <span class="bp-chip bp-chip--dev"><span class="bp-chip__dot"></span>{c['chip_dev']}</span>
          <span class="bp-chip">{c['chip_noproto']}</span>
        </div>
        <p class="footer-note">{c['footer_legal']}</p>
      </article>

      <article class="panel panel--100 p-white">
        <span class="panel-tag screen-only">P2</span>
        <p class="eyebrow">{c['eyebrow_machine']}</p>
        <h2 class="h2">{c['h_machine']}</h2>
        <p class="body muted">{c['sub_machine']}</p>
        <div class="bp-spec">{spec_rows}</div>
        <p class="mono" style="margin-top:auto; font-size:2.3mm; color:#0F62FE; letter-spacing:0.08em;">// {c['remote_note']}</p>
      </article>

      <article class="panel panel--97 p-navy">
        <span class="panel-tag screen-only">P3</span>
        <p class="eyebrow">{c['eyebrow_metrics']}</p>
        <div class="bp-metrics">{metrics_html}</div>
        <p class="eyebrow" style="margin-top:2mm;">{c['eyebrow_sectors']}</p>
        <ul class="bp-sectors">{sectors_html}</ul>
      </article>

    </div>
  </section>

  <!-- SHEET 2: P5 | P4 | P1 -->
  <section class="sheet">
    <div class="fold fold--100"><span class="fold__label">{c['fold']} 100</span></div>
    <div class="fold fold--200"><span class="fold__label">{c['fold']} 200</span></div>
    <div class="fold fold--b fold--100"></div>
    <div class="fold fold--b fold--200"></div>
    <div class="panels">

      <article class="panel panel--100 p-white">
        <span class="panel-tag screen-only">P5</span>
        <span class="sheet-tag screen-only">{c['s2']}</span>
        <p class="eyebrow">{c['eyebrow_dev']}</p>
        <h2 class="h2">{c['h_dev']}</h2>
        <ol class="bp-steps">{steps_html}</ol>
        <p class="mono" style="margin-top:auto; font-size:2.15mm; color:#475569; letter-spacing:0.06em;">{c['status_line']}</p>
      </article>

      <article class="panel panel--100 p-paper">
        <span class="panel-tag screen-only">P4</span>
        <p class="eyebrow">{c['eyebrow_why']}</p>
        <h2 class="h2">{c['h_why']}</h2>
        <div class="bp-goals">{goals_html}</div>
        <div class="bp-contact-box">
          <small>{c['partner_label']}</small>
          <strong>info@ingenieurbuero-auner.com</strong>
        </div>
      </article>

      <article class="panel panel--97 p-grid">
        <span class="panel-tag screen-only">{c['p1']}</span>
        <div class="bp-titleblock">
          <div>{c['bp_doc']}</div>
          <div>{c['bp_spec']}</div>
        </div>
        <div class="brand">
          <img src="../assets/img/emblem.png" alt="">
          <span class="brand__name">Ingenieurbüro Auner<small>{c['brand_sub']}</small></span>
        </div>
        <h1 class="h-display">{c['display_1']}<br><span class="accent">{c['display_2']}</span></h1>
        <p class="lead">{c['lead_cover']}</p>
        <figure class="bp-frame" style="margin:0;">
          <span class="bp-tick bp-tick--tl"></span>
          <span class="bp-tick bp-tick--tr"></span>
          <span class="bp-tick bp-tick--bl"></span>
          <span class="bp-tick bp-tick--br"></span>
          {diagram_html(c, "#0F172A", "#0F62FE")}
          <figcaption class="bp-frame__meta">
            <strong>{c['frame_title']}</strong>
            <span>{c['frame_ref']}</span>
          </figcaption>
        </figure>
        <div class="bp-chips">
          <span class="bp-chip bp-chip--dev"><span class="bp-chip__dot"></span>{c['chip_dev']}</span>
          <span class="bp-chip">{c['chip_noproto']}</span>
        </div>
        <p class="footer-note">ingenieurbuero-auner.com</p>
      </article>

    </div>
  </section>
</body>
</html>
"""


def build_industrial(c: dict) -> str:
    mods_html = "\n".join(
        f'<div class="ind-mod"><span class="ind-mod__bg">{n}</span><h3 class="h3">{t}</h3><p class="body">{d}</p></div>'
        for n, t, d in c["mods"]
    )
    metrics_html = "\n".join(
        f'<div class="ind-metric"><b>{v}</b><span>{lbl}</span></div>' for v, lbl in c["metrics"]
    )
    sectors_html = "\n".join(
        f'<li><strong>{t}</strong>{d}</li>' for t, d in c["sectors"]
    )
    goals_html = "\n".join(
        f'<div class="ind-mod"><span class="ind-mod__bg">{n}</span><h3 class="h3">{t}</h3><p class="body">{d}</p></div>'
        for n, t, d in c["goals"]
    )
    steps_html = "\n".join(
        f'<li><h3 class="h3">{t}</h3><p class="body">{d}</p></li>' for t, d in c["steps"]
    )
    return f"""<!doctype html>
<html lang="{c['lang']}">
<head>
  <meta charset="utf-8">
  <title>Flyer Industrial ({c['lang'].upper()}) · Ingenieurbüro Auner</title>
  <link rel="stylesheet" href="print-themes.css">
</head>
<body class="theme-industrial">
  <div class="screen-banner screen-only">
    <strong>Flyer · Theme 3: Industrial / Teststrecke ({c['lang'].upper()})</strong> — {c['banner_print']}
  </div>

  <!-- SHEET 1: P6 | P2 | P3 -->
  <section class="sheet">
    <div class="fold fold--100"><span class="fold__label">{c['fold']} 100</span></div>
    <div class="fold fold--200"><span class="fold__label">{c['fold']} 200</span></div>
    <div class="fold fold--b fold--100"></div>
    <div class="fold fold--b fold--200"></div>
    <div class="panels">

      <article class="panel panel--100 p-obs">
        <div class="ind-trim"></div>
        <span class="panel-tag screen-only">{c['p6']}</span>
        <span class="sheet-tag screen-only">{c['s1']}</span>
        <div class="brand" style="margin-top:1.5mm;">
          <img src="../assets/img/emblem.png" alt="">
          <span class="brand__name">Ingenieurbüro Auner<small>{c['brand_sub']}</small></span>
        </div>
        <p class="h2" style="margin-top:4mm;">{c['display_1']}<br><span style="color:#F59E0B;">{c['display_2']}</span></p>
        <div class="ind-contact" style="margin-top:2mm;">
          <span><b>TEL</b>{c['tel']}</span>
          <span><b>WEB</b>ingenieurbuero-auner.com</span>
          <span>{c['addr']}</span>
        </div>
        <div class="ind-chips" style="margin-top:2mm;">
          <span class="ind-chip ind-chip--amber"><span class="ind-chip__dot"></span>{c['chip_dev']}</span>
          <span class="ind-chip">{c['chip_noproto']}</span>
        </div>
        <span class="ind-pill-cta">info@ingenieurbuero-auner.com</span>
        <p class="footer-note">{c['footer_legal']}</p>
      </article>

      <article class="panel panel--100 p-dark">
        <span class="panel-tag screen-only">P2</span>
        <p class="eyebrow">{c['eyebrow_machine']}</p>
        <h2 class="h2">{c['h_machine']}</h2>
        <p class="body">{c['sub_machine']}</p>
        <div class="ind-mods">{mods_html}</div>
        <p class="eyebrow" style="margin-top:auto;">// {c['remote_note']}</p>
      </article>

      <article class="panel panel--97 p-obs">
        <span class="panel-tag screen-only">P3</span>
        <p class="eyebrow">{c['eyebrow_metrics']}</p>
        <div class="ind-metrics">{metrics_html}</div>
        <p class="eyebrow" style="margin-top:2mm;">{c['eyebrow_sectors']}</p>
        <ul class="ind-sectors">{sectors_html}</ul>
      </article>

    </div>
  </section>

  <!-- SHEET 2: P5 | P4 | P1 -->
  <section class="sheet">
    <div class="fold fold--100"><span class="fold__label">{c['fold']} 100</span></div>
    <div class="fold fold--200"><span class="fold__label">{c['fold']} 200</span></div>
    <div class="fold fold--b fold--100"></div>
    <div class="fold fold--b fold--200"></div>
    <div class="panels">

      <article class="panel panel--100 p-dark">
        <span class="panel-tag screen-only">P5</span>
        <span class="sheet-tag screen-only">{c['s2']}</span>
        <p class="eyebrow">{c['eyebrow_dev']}</p>
        <h2 class="h2">{c['h_dev']}</h2>
        <ol class="ind-steps">{steps_html}</ol>
        <p class="eyebrow" style="margin-top:auto; font-size:2.1mm; color:#A1A1AA;">{c['status_line']}</p>
      </article>

      <article class="panel panel--100 p-obs">
        <span class="panel-tag screen-only">P4</span>
        <p class="eyebrow">{c['eyebrow_why']}</p>
        <h2 class="h2">{c['h_why']}</h2>
        <div class="ind-mods">{goals_html}</div>
        <div style="margin-top:auto; display:flex; flex-direction:column; gap:2mm;">
          <p class="eyebrow">{c['partner_label']}</p>
          <span class="ind-pill-cta" style="margin-top:0;">info@ingenieurbuero-auner.com</span>
        </div>
      </article>

      <article class="panel panel--97 p-obs">
        <div class="ind-trim"></div>
        <span class="panel-tag screen-only">{c['p1']}</span>
        <div class="brand" style="margin-top:1.5mm;">
          <img src="../assets/img/emblem.png" alt="">
          <span class="brand__name">Ingenieurbüro Auner<small>{c['brand_sub']}</small></span>
        </div>
        <p class="eyebrow">{c['eyebrow_cover']}</p>
        <h1 class="h-display">{c['display_1']}<br><span class="accent">{c['display_2']}</span></h1>
        <p class="lead">{c['lead_cover']}</p>
        <figure class="ind-plate" style="margin:0;">
          {diagram_html(c, "#F59E0B", "#F59E0B")}
          <figcaption class="ind-plate__meta">
            <strong>{c['frame_title']}</strong>
            <span>{c['frame_ref']}</span>
          </figcaption>
        </figure>
        <div class="ind-chips">
          <span class="ind-chip ind-chip--amber"><span class="ind-chip__dot"></span>{c['chip_dev']}</span>
          <span class="ind-chip">{c['chip_noproto']}</span>
        </div>
        <p class="footer-note">ingenieurbuero-auner.com</p>
      </article>

    </div>
  </section>
</body>
</html>
"""


BUILDERS = {
    "showroom": build_showroom,
    "blueprint": build_blueprint,
    "industrial": build_industrial,
}


def main() -> None:
    html_files: list[tuple[str, pathlib.Path]] = []
    for theme, fn in BUILDERS.items():
        for lang in ("de", "en"):
            slug = f"flyer-{theme}-{lang}"
            out_html = PRINT_DIR / f"{slug}.html"
            out_html.write_text(fn(COPY[lang]), encoding="utf-8")
            html_files.append((slug, out_html))
            print(f"Wrote {out_html.name}")

    with sync_playwright() as p:
        browser = p.chromium.launch(channel="msedge", headless=True)
        page = browser.new_page()
        for slug, html_path in html_files:
            pdf_path = PDF_DIR / f"{slug}.pdf"
            page.goto(html_path.as_uri(), wait_until="networkidle")
            page.evaluate("() => document.fonts.ready")
            page.pdf(
                path=str(pdf_path),
                prefer_css_page_size=True,
                print_background=True,
            )
            doc = pymupdf.open(pdf_path)
            fonts = set()
            for pg in doc:
                for f in pg.get_fonts(full=True):
                    fonts.add((f[3], f[1]))
            unembedded = [f for f in fonts if not f[1]]
            w, h = doc[0].rect.width, doc[0].rect.height
            print(
                f"PDF {pdf_path.name}: pages={len(doc)} size={w:.1f}x{h:.1f}pt "
                f"fonts={len(fonts)} unembedded={len(unembedded)}"
            )
            if slug.endswith("-de"):
                for idx in range(len(doc)):
                    pix = doc[idx].get_pixmap(dpi=150)
                    prev_path = PREV_DIR / f"{slug}-p{idx+1}.png"
                    pix.save(prev_path)
            doc.close()
        browser.close()
    print("All themed flyers built and previews exported.")


if __name__ == "__main__":
    main()
