/* Ingenieurbüro Auner · bilingual content (DE default in markup, EN applied on demand).
   Usage: data-i18n="key" for innerHTML, data-i18n-placeholder="key",
   data-i18n-aria="key" (aria-label), data-i18n-title="key" (document <title>). */
(function () {
  "use strict";

  var EMAIL = "info@ingenieurbuero-auner.com";

  var STRINGS = {
    de: {
      "meta.title.home": "Ingenieurbüro Auner · Grabenfräsen für den Energie- und Versorgungsnetzausbau",
      "meta.title.services": "Leistungen · Ingenieurbüro Auner",
      "meta.title.machine": "Die Grabenfräse · Ingenieurbüro Auner",
      "meta.title.team": "Team · Ingenieurbüro Auner",
      "meta.title.contact": "Kontakt · Ingenieurbüro Auner",
      "meta.title.impressum": "Impressum · Ingenieurbüro Auner",
      "meta.title.datenschutz": "Datenschutzerklärung · Ingenieurbüro Auner",
      "meta.title.legal": "Ingenieurbüro Auner",

      "skip.link": "Zum Inhalt springen",
      "nav.aria": "Hauptnavigation",
      "nav.home": "Start",
      "nav.services": "Leistungen",
      "nav.machine": "Maschine",
      "nav.team": "Team",
      "nav.contact": "Kontakt",
      "nav.menu": "Menü",
      "brand.sub": "Maschinenbau · NRW",
      "lang.aria": "Sprache wechseln",
      "lang.de": "Deutsch",
      "lang.en": "Englisch",

      "chip.dev": "In Entwicklung",
      "chip.noproto": "Noch kein Prototyp",

      "hero.eyebrow": "Maschinenbau aus NRW",
      "hero.title": "Wir schaufeln nicht – <span class=\"accent\">wir fräsen.</span>",
      "hero.sub": "Wir entwickeln Grabenfräsen für den Energie- und Versorgungsnetzausbau.",
      "hero.cta.services": "Leistungen entdecken",
      "hero.cta.machine": "Die Maschine ansehen",
      "hero.frame.title": "3D-Studie der Grabenfräse",
      "hero.frame.alt": "3D-Studie der Fräsmaschine mit Fräs-, Aufnahme-, Förder- und Antriebsmodul",
      "hero.frame.ref": "IBA-01 · Konzeptstudie",

      "machine.stage.enlarge": "Ansicht vergrößern",
      "machine.diagram.m4note": "Für breite und tief angelegte Infrastrukturgräben",
      "lightbox.close": "Schließen",

      "metrics.aria": "Kennzahlen",
      "metrics.1.label": "Module in einem Arbeitsgang",
      "metrics.2.label": "Einsatzbereiche im Netzausbau",
      "metrics.3.label": "Köpfe im Kernteam",
      "metrics.4.label": "Prototyp als nächster Meilenstein",

      "home.services.eyebrow": "Leistungen",
      "home.services.title": "Entwicklung von Spezialmaschinen",
      "home.services.sub": "Von der Konzeptstudie bis zur Validierung: Wir entwickeln Maschinen, die Bauprozesse im Energie- und Versorgungsnetzausbau leistungsfähiger machen.",
      "home.services.c1.t": "Spezialmaschinenentwicklung",
      "home.services.c1.d": "Konzept und Gesamtauslegung von Spezialmaschinen für den Tiefbau.",
      "home.services.c2.t": "Konstruktion & CAD",
      "home.services.c2.d": "Modulare Auslegung von Fräs-, Aufnahme-, Förder- und Antriebsmodul.",
      "home.services.c3.t": "Partner & Anwendung",
      "home.services.c3.d": "Gemeinsame Validierung mit Anwendern und Entwicklungspartnern.",
      "home.services.link": "Alle Leistungen ansehen",

      "home.machine.eyebrow": "Die Maschine",
      "home.machine.title": "Vier Module. Ein Arbeitsgang.",
      "home.machine.sub": "Die Maschine ist in Entwicklung. Vier Module sollen Bodenabtrag und Materialtransport in einem kontinuierlichen Arbeitsgang bündeln.",
      "home.machine.m1": "Fräsmodul",
      "home.machine.m1d": "Zwei Arme, gegenläufige Fräsköpfe",
      "home.machine.m2": "Aufnahmemodul",
      "home.machine.m2d": "Nimmt das gelöste Material auf",
      "home.machine.m3": "Fördermodul",
      "home.machine.m3d": "Kontinuierlicher Austrag, beidseitig",
      "home.machine.m4": "Antriebsmodul",
      "home.machine.m4d": "Energie, Hydraulik, Steuerung",
      "home.machine.link": "Zur Maschine",

      "home.sectors.eyebrow": "Einsatzbereiche",
      "home.sectors.title": "Entwickelt für den Energie- und Versorgungsnetzausbau",
      "sectors.s1.t": "Stromtrassen",
      "sectors.s1.d": "Erdkabel und Energieübertragung",
      "sectors.s2.t": "Wasserstoff & Fernwärme",
      "sectors.s2.d": "Neue Leitungsnetze der Energiewende",
      "sectors.s3.t": "Wasser & Abwasser",
      "sectors.s3.d": "Großformatige Versorgungsgräben",
      "sectors.s4.t": "Weitere Infrastruktur",
      "sectors.s4.d": "Gas-, Drainage- und industrielle Leitungstrassen",

      "home.workflow.eyebrow": "Vom Entwurf zur Baustelle",
      "home.workflow.title": "So entwickeln wir",
      "workflow.s1.t": "Anforderungen verstehen",
      "workflow.s1.d": "Gemeinsam mit Anwendern aus Bau und Spezialtiefbau klären wir Einsatzbedingungen und Baustellenanforderungen.",
      "workflow.s2.t": "Konzept & Konstruktion",
      "workflow.s2.d": "Auslegung der Module, der Hydraulik und der Steuerung: modular und fernsteuerbar.",
      "workflow.s3.t": "Prototyp & Fertigung",
      "workflow.s3.d": "Komponentenauswahl, Beschaffung und Aufbau des Prototyps mit unseren Fertigungspartnern.",
      "workflow.s4.t": "Validierung & Begleitung",
      "workflow.s4.d": "Erprobung von Aushubleistung, Energieverbrauch, Zuverlässigkeit und Arbeitssicherheit auf der Baustelle.",

      "home.team.eyebrow": "Team",
      "home.team.title": "Wer hinter der Grabenfräse steht",
      "home.team.sub": "Geschäftsführung, Einkauf und Technik entwickeln die Grabenfräse gemeinsam.",
      "home.team.link": "Team kennenlernen",

      "home.partners.eyebrow": "Partner gesucht",
      "home.partners.title": "Gemeinsam arbeiten",
      "home.partners.sub": "Wir entwickeln die Grabenfräse gemeinsam mit Partnern aus Bau und Industrie.",
      "partners.p1.t": "Anwender & Pilotpartner",
      "partners.p1.d": "Baustellenanforderungen und Einsatzbedingungen gemeinsam mit Anwendern validieren.",
      "partners.p1.cta": "Als Pilotpartner melden",
      "partners.p2.t": "Entwicklungspartner",
      "partners.p2.d": "Maschinenbau, Komponenten und Prototyp gemeinsam entwickeln und validieren.",
      "partners.p2.cta": "Als Entwicklungspartner melden",

      "band.cta.title": "Sie haben eine Baustelle, die unser Verfahren brauchen könnte?",
      "band.contact.cta": "Kontaktaufnahme",

      "services.visual.alt": "Mechanische Zahnräder und Antriebstechnik im Maschinenbau",
      "services.visual.cap": "Präzisionsmechanik · Konstruktion & Auslegung",
      "services.visual.tag": "Entwicklung im eigenen Büro · Schwalmtal, NRW",
      "sectors.s1.alt": "Hochspannungs-Stromtrasse für den Energie- und Netzausbau",
      "sectors.s2.alt": "Industrielle Rohrleitungen für Wasserstoff- und Fernwärmenetze",
      "sectors.s3.alt": "Großformatige Wasser- und Abwasserrohre für Versorgungsgräben",
      "sectors.s4.alt": "Tiefbau-Infrastruktur und Leitungstrasse auf einer Baustelle",
      "mailto.subject.machine": "Anfrage zur Grabenfräse",
      "page.services.eyebrow": "Leistungen",
      "page.services.title": "Ingenieurleistungen für den Energie- und Versorgungsnetzausbau",
      "page.services.sub": "Ingenieurbüro-Auner GmbH entwickelt Spezialmaschinen für den Energie- und Versorgungsnetzausbau. Unsere Zielgruppe sind Bau- und Spezialtiefbauunternehmen.",
      "page.services.section.eyebrow": "Aktuelle Arbeiten",
      "page.services.section.title": "Woran wir heute arbeiten",
      "page.services.work.sub": "Die Entwicklung der Grabenfräse ist unser laufendes Vorhaben. Diese Themen bearbeiten wir heute im Büro.",
      "services.c1.t": "Spezialmaschinenentwicklung",
      "services.c1.d": "Konzeptstudie und Gesamtauslegung der Grabenfräse, vollständig im eigenen Büro.",
      "services.c2.t": "Frästechnik & Bodenabtrag",
      "services.c2.d": "Verfahrensentwicklung für kontinuierlichen Bodenabtrag und Materialtransport im Graben: fräsen statt schaufeln.",
      "services.c3.t": "Konstruktion & CAD",
      "services.c3.d": "Konstruktion der vier Module, Auslegung von Antrieb, Hydraulik und Steuerung, auf Fernsteuerung ausgelegt.",
      "services.c4.t": "Partner & Anwendung",
      "services.c4.d": "Wir suchen Anwender aus dem Spezialtiefbau und Entwicklungspartner aus der Industrie für die gemeinsame Validierung.",
      "page.services.workflow.eyebrow": "Projektverlauf",
      "page.services.workflow.title": "Unser Weg von der Anfrage zur Baustelle",
      "page.services.quality.eyebrow": "Qualität & Sicherheit",
      "page.services.quality.title": "Woran wir uns messen lassen",
      "page.services.quality.sub": "Die Grabenfräse befindet sich in der Entwicklungsphase. Mit einem Prototyp wollen wir diese Ziele unter realen Einsatzbedingungen validieren.",
      "quality.q1.t": "Arbeitssicherheit",
      "quality.q1.d": "Die Maschine wird auf Fernsteuerung ausgelegt. Fachkräfte sollen seltener direkt im Gefahrenbereich stehen.",
      "quality.q2.t": "Ressourceneffizienz",
      "quality.q2.d": "Fräsen, Aufnehmen und Fördern in einer Maschine, ohne unnötige Fahr- und Schwenkbewegungen.",
      "quality.q3.t": "Zuverlässigkeit",
      "quality.q3.d": "Kontinuierlicher Arbeitsgang mit durchgehender Materialabfuhr statt einzelner Arbeitsschritte.",
      "quality.q4.t": "Praxisnähe",
      "quality.q4.d": "Künftige Erprobung unter realen Einsatzbedingungen, gemeinsam mit Anwendern von der Baustelle.",
      "page.services.status.eyebrow": "Stand der Entwicklung",
      "page.services.status.title": "Noch gibt es keinen Prototyp.",
      "page.services.status.lead": "Die Grabenfräse existiert bislang als Konzept und 3D-Studie. Alle Aussagen zu Verfahren und Leistung beschreiben Ziele, keine gebaute Maschine.",
      "page.services.status.today.t": "Heute vorhanden",
      "page.services.status.today.1": "Konzeptstudie der Grabenfräse",
      "page.services.status.today.2": "Aufteilung in vier Module",
      "page.services.status.today.3": "3D-Studie der Maschine",
      "page.services.status.today.4": "Ziele für Aushubleistung, Energieverbrauch, Zuverlässigkeit und Arbeitssicherheit",
      "page.services.status.planned.t": "Geplant, noch nicht begonnen",
      "page.services.status.planned.lead": "Erster Meilenstein ist ein Prototyp.",
      "page.services.status.planned.1": "Aufbau eines Prototyps mit Fertigungspartnern",
      "page.services.status.planned.2": "Beschaffung von Komponenten",
      "page.services.status.planned.3": "Erprobung unter realen Einsatzbedingungen auf der Baustelle",
      "page.services.status.planned.4": "Validierung mit Pilotpartnern aus dem Bau",

      "page.machine.eyebrow": "Die Maschine",
      "page.machine.title": "Die Grabenfräse",
      "page.machine.sub": "Die Maschine ist in Entwicklung. Vier Module sollen Bodenabtrag und Materialtransport in einem kontinuierlichen Arbeitsgang bündeln.",
      "page.machine.modules.eyebrow": "Verfahren",
      "page.machine.modules.title": "Vier Module, ein Arbeitsgang",
      "page.machine.goals.eyebrow": "Warum wir",
      "page.machine.goals.title": "Neue Netze brauchen leistungsfähigere Bauprozesse.",
      "page.machine.goals.sub": "Unsere Maschine ist in Entwicklung. Diese drei Ziele geben ihr die Richtung vor.",
      "goals.g1.t": "Schneller vorankommen",
      "goals.g1.d": "Ziel ist ein durchgehender Arbeitsgang, in dem die Maschine den Boden fräst und das Material im selben Zug abfördert.",
      "goals.g2.t": "Ressourcen effizient nutzen",
      "goals.g2.d": "Das Konzept bündelt Fräsen, Aufnehmen und Fördern in einer Maschine. Ziel ist, unnötige Fahr- und Schwenkbewegungen und zusätzliche Maschineneinsätze zu vermeiden.",
      "goals.g3.t": "Fachkräfte entlasten",
      "goals.g3.d": "Die Maschine wird auf Fernsteuerung und ineinandergreifende Arbeitsschritte ausgelegt. Ziel ist, dass Fachkräfte seltener direkt im Gefahrenbereich stehen und dort arbeiten, wo ihr Können gebraucht wird.",
      "page.machine.sectors.eyebrow": "Einsatzbereiche",
      "page.machine.sectors.title": "Entwickelt für den Energie- und Versorgungsnetzausbau",

      "page.team.eyebrow": "Über uns",
      "page.team.title": "Wer hinter der Grabenfräse steht",
      "page.team.sub": "Ingenieurbüro-Auner GmbH entwickelt Spezialmaschinen für den Energie- und Versorgungsnetzausbau. Unsere Zielgruppe sind Bau- und Spezialtiefbauunternehmen.",
      "page.team.about.t": "Über uns",
      "page.team.about.lead": "Die Grabenfräse befindet sich in der Entwicklungsphase.",
      "page.team.about.d": "Mit einem Prototyp wollen wir Aushubleistung, Energieverbrauch, Zuverlässigkeit und Arbeitssicherheit unter realen Einsatzbedingungen validieren.",
      "team.facts.title": "Firmenprofil",
      "team.facts.legal": "Rechtsform",
      "team.facts.legal.v": "GmbH",
      "team.facts.seat": "Sitz",
      "team.facts.seat.v": "Schwalmtal, NRW",
      "team.facts.register": "Register",
      "team.facts.register.v": "Mönchengladbach, HRB 23617",
      "team.facts.md": "Geschäftsführung",
      "team.facts.md.v": "Marcus Auner",
      "team.facts.audience": "Zielgruppe",
      "team.facts.audience.v": "Bau- und Spezialtiefbauunternehmen",
      "page.team.team.eyebrow": "Team",
      "page.team.team.title": "Geschäftsführung, Einkauf und Technik, gemeinsam an einer Maschine",
      "page.team.team.sub": "Geschäftsführung, Einkauf und Technik entwickeln die Grabenfräse gemeinsam.",
      "team.marcus.role": "Geschäftsführung",
      "team.marcus.d": "Ihr Ansprechpartner für Partnerschaften und Anfragen.",
      "team.klaus.role": "Einkauf",
      "team.klaus.d": "Zuständig für Beschaffung, Komponenten und die Begleitung unserer Fertigungspartner.",
      "team.jan.role": "Technischer Leiter",
      "team.jan.d": "Verantwortlich für die technische Entwicklung der Grabenfräse und ihrer vier Module.",

      "page.contact.eyebrow": "Kontakt",
      "page.contact.title": "Sprechen Sie direkt mit uns.",
      "page.contact.sub": "Lassen Sie uns über den Grabenaushub von morgen sprechen.",
      "contact.email.label": "Bevorzugter Kontaktweg",
      "contact.email.write": "E-Mail schreiben",
      "contact.email.copy": "E-Mail-Adresse kopieren",
      "contact.email.copied": "E-Mail-Adresse kopiert.",
      "contact.email.manual": "Adresse unten markiert und mit Strg+C kopieren (auf dem Mac mit ⌘+C) oder auf dem Handy gedrückt halten und „Kopieren“ wählen.",
      "contact.form.title": "Kontaktaufnahme",
      "contact.form.sub": "Schreiben Sie uns kurz zu Ihrem Vorhaben. Wir melden uns zeitnah.",
      "contact.form.name": "Name",
      "contact.form.company": "Unternehmen",
      "contact.form.optional": "(optional)",
      "contact.form.email": "E-Mail-Adresse",
      "contact.form.subject": "Anfragetyp",
      "contact.form.subject1": "Anfrage zur Grabenfräse",
      "contact.form.subject2": "Pilotpartnerschaft",
      "contact.form.subject3": "Entwicklungspartnerschaft",
      "contact.form.subject4": "Allgemeine Anfrage",
      "contact.form.message": "Nachricht",
      "contact.form.message.placeholder": "Worum geht es? Baustelle, Zeitrahmen, Anliegen …",
      "contact.form.consent": "Ich habe die <a href=\"datenschutz.html\">Datenschutzerklärung</a> gelesen und bin mit der Verarbeitung meiner Angaben zur Bearbeitung der Anfrage einverstanden.",
      "contact.form.submit": "Anfrage senden",
      "contact.form.note": "Der Versand öffnet Ihr E-Mail-Programm mit der vorbereiteten Nachricht. Ihre Daten werden nicht auf dieser Website gespeichert.",
      "contact.form.hint": "Ihr E-Mail-Programm wurde geöffnet. Falls nicht, erreichen Sie uns direkt unter " + EMAIL + ".",
      "contact.form.err.required": "Bitte ausfüllen.",
      "contact.form.err.email": "Bitte gültige E-Mail-Adresse angeben.",
      "contact.form.err.consent": "Bitte bestätigen Sie die Datenschutzerklärung.",
      "contact.phone.t": "Telefon",
      "contact.phone.d": "Rufen Sie uns an: Sie sprechen direkt mit der Geschäftsführung.",
      "contact.phone.hours": "Termine nach Vereinbarung",
      "contact.address.t": "Anschrift",
      "contact.visit": "Besuche nach Terminvereinbarung",
      "contact.person.t": "Ihr Ansprechpartner",

      "footer.pages": "Seiten",
      "footer.legal": "Rechtliches",
      "footer.contact": "Kontakt",
      "footer.tag": "Wir schaufeln nicht – wir fräsen.",
      "footer.rights": "Ingenieurbüro-Auner GmbH",
      "footer.imprint": "Impressum",
      "footer.privacy": "Datenschutz",
      "footer.back": "Zurück zur Startseite",

      "legal.note": "Hinweis: Rechtliche Angaben wie Impressum und Datenschutzerklärung sind nur auf Deutsch verfügbar.",
      "legal.back": "Zurück zur Startseite",

      "theme.aria": "Design-Theme wählen",
      "theme.label": "Design-Theme",
      "theme.showroom": "Showroom",
      "theme.blueprint": "Prüfprotokoll",
      "theme.industrial": "Teststrecke",

      "flyers.eyebrow": "Drucksachen & PDF",
      "flyers.title": "Flyer in drei Designsprachen",
      "flyers.sub": "Drei unterschiedlich gestaltete A4-Z-Falz-Flyer, passend zu den Website-Themes — druckfertig als 2-seitiges PDF zum Teilen oder Auslegen.",
      "flyers.active": "Aktives Theme",
      "flyers.showroom.t": "Showroom",
      "flyers.showroom.d": "Dunkle Bühne, Weißflächen, DM Sans Light UPPERCASE und klares Blau — passend zum Haupt-Design.",
      "flyers.blueprint.t": "Prüfprotokoll",
      "flyers.blueprint.d": "Helles technisches Datenblatt mit CAD-Raster, IBM Plex Sans/Mono, Spezifikationstabelle und 0-px-Kanten.",
      "flyers.industrial.t": "Teststrecke",
      "flyers.industrial.d": "Durchgehend dunkles Obsidian-Layout mit starker Typografie, Signal-Amber und hohem Kontrast.",
      "flyers.dl.de": "PDF (DE)",
      "flyers.dl.en": "PDF (EN)",
      "flyers.preview": "Theme testen"
    },

    en: {
      "meta.title.home": "Ingenieurbüro Auner · Trench milling machines for energy and utility network construction",
      "meta.title.services": "Services · Ingenieurbüro Auner",
      "meta.title.machine": "The Trench Milling Machine · Ingenieurbüro Auner",
      "meta.title.team": "Team · Ingenieurbüro Auner",
      "meta.title.contact": "Contact · Ingenieurbüro Auner",
      "meta.title.impressum": "Imprint · Ingenieurbüro Auner",
      "meta.title.datenschutz": "Privacy Policy · Ingenieurbüro Auner",
      "meta.title.legal": "Ingenieurbüro Auner",

      "skip.link": "Skip to content",
      "nav.aria": "Main navigation",
      "nav.home": "Home",
      "nav.services": "Services",
      "nav.machine": "Machine",
      "nav.team": "Team",
      "nav.contact": "Contact",
      "nav.menu": "Menu",
      "brand.sub": "Machinery · Germany",
      "lang.aria": "Switch language",
      "lang.de": "German",
      "lang.en": "English",

      "chip.dev": "In development",
      "chip.noproto": "No prototype yet",

      "hero.eyebrow": "Machinery engineering from NRW, Germany",
      "hero.title": "We don't shovel. <span class=\"accent\">We mill.</span>",
      "hero.sub": "We develop trench milling machines for energy and utility network construction.",
      "hero.cta.services": "Explore services",
      "hero.cta.machine": "See the machine",
      "hero.frame.title": "3D study of the trench milling machine",
      "hero.frame.alt": "3D study of the milling machine with milling, pickup, conveyor and drive module",
      "hero.frame.ref": "IBA-01 · concept study",

      "machine.stage.enlarge": "Enlarge view",
      "machine.diagram.m4note": "For wide and deep infrastructure trenches",
      "lightbox.close": "Close",

      "metrics.aria": "Key figures",
      "metrics.1.label": "modules in one operation",
      "metrics.2.label": "sectors in network construction",
      "metrics.3.label": "people on the core team",
      "metrics.4.label": "prototype as the next milestone",

      "home.services.eyebrow": "Services",
      "home.services.title": "Special machinery development",
      "home.services.sub": "From concept study to validation: we develop machines that make construction processes in energy and utility network building more capable.",
      "home.services.c1.t": "Special machinery development",
      "home.services.c1.d": "Concept and overall design of special machinery for civil engineering.",
      "home.services.c2.t": "Design & CAD",
      "home.services.c2.d": "Modular design of the milling, pickup, conveyor and drive modules.",
      "home.services.c3.t": "Partners & application",
      "home.services.c3.d": "Joint validation with users and development partners.",
      "home.services.link": "View all services",

      "home.machine.eyebrow": "The machine",
      "home.machine.title": "Four modules. One operation.",
      "home.machine.sub": "The machine is in development. Four modules are designed to combine soil removal and material transport in one continuous operation.",
      "home.machine.m1": "Milling module",
      "home.machine.m1d": "Two arms, counter-rotating milling heads",
      "home.machine.m2": "Pickup module",
      "home.machine.m2d": "Takes up the loosened material",
      "home.machine.m3": "Conveyor module",
      "home.machine.m3d": "Continuous discharge on both sides",
      "home.machine.m4": "Drive module",
      "home.machine.m4d": "Energy, hydraulics, control",
      "home.machine.link": "Explore the machine",

      "home.sectors.eyebrow": "Applications",
      "home.sectors.title": "Built for energy and utility network construction",
      "sectors.s1.t": "Power lines",
      "sectors.s1.d": "Underground cables and power transmission",
      "sectors.s2.t": "Hydrogen & district heating",
      "sectors.s2.d": "New pipeline networks for the energy transition",
      "sectors.s3.t": "Water & wastewater",
      "sectors.s3.d": "Large-format utility trenches",
      "sectors.s4.t": "Other infrastructure",
      "sectors.s4.d": "Gas, drainage and industrial pipeline routes",

      "home.workflow.eyebrow": "From draft to jobsite",
      "home.workflow.title": "How we develop",
      "workflow.s1.t": "Understand the requirements",
      "workflow.s1.d": "Together with users from civil and specialist construction we clarify jobsite conditions and requirements.",
      "workflow.s2.t": "Concept & design",
      "workflow.s2.d": "Design of the modules, hydraulics and control systems: modular and remote-controlled.",
      "workflow.s3.t": "Prototype & manufacturing",
      "workflow.s3.d": "Component selection, procurement and assembly of the prototype with our manufacturing partners.",
      "workflow.s4.t": "Validation & support",
      "workflow.s4.d": "Testing excavation performance, energy consumption, reliability and occupational safety on the jobsite.",

      "home.team.eyebrow": "Team",
      "home.team.title": "Who stands behind the trench miller",
      "home.team.sub": "Management, procurement and engineering develop the trench milling machine together.",
      "home.team.link": "Meet the team",

      "home.partners.eyebrow": "Partners welcome",
      "home.partners.title": "Work with us",
      "home.partners.sub": "We develop the trench milling machine together with partners from construction and industry.",
      "partners.p1.t": "Users & pilot partners",
      "partners.p1.d": "Validate jobsite requirements and operating conditions together with users.",
      "partners.p1.cta": "Register as a pilot partner",
      "partners.p2.t": "Development partners",
      "partners.p2.d": "Develop and validate machinery, components and prototype together.",
      "partners.p2.cta": "Register as a development partner",

      "band.cta.title": "Have a jobsite that could use our process?",
      "band.contact.cta": "Get in touch",

      "services.visual.alt": "Mechanical gears and drive engineering in machinery design",
      "services.visual.cap": "Precision mechanics · Engineering & design",
      "services.visual.tag": "In-house development · Schwalmtal, Germany",
      "sectors.s1.alt": "High-voltage power lines for energy grid expansion",
      "sectors.s2.alt": "Industrial steel pipelines for hydrogen and district heating networks",
      "sectors.s3.alt": "Large-format water and wastewater utility pipes",
      "sectors.s4.alt": "Civil engineering infrastructure and utility pipeline corridor",
      "mailto.subject.machine": "Inquiry about the trench milling machine",
      "page.services.eyebrow": "Services",
      "page.services.title": "Engineering services for energy and utility network construction",
      "page.services.sub": "Ingenieurbüro-Auner GmbH develops special machinery for energy and utility network construction. Our target group are civil engineering and specialist construction companies.",
      "page.services.section.eyebrow": "Current work",
      "page.services.section.title": "What we work on today",
      "page.services.work.sub": "Developing the trench milling machine is our ongoing project. These are the topics we work on today.",
      "services.c1.t": "Special machinery development",
      "services.c1.d": "Concept study and overall design of the trench milling machine, entirely in-house.",
      "services.c2.t": "Milling technology & soil removal",
      "services.c2.d": "Process development for continuous soil removal and material transport in the trench: milling instead of shoveling.",
      "services.c3.t": "Design & CAD",
      "services.c3.d": "Design of the four modules; layout of drive, hydraulics and control, engineered for remote operation.",
      "services.c4.t": "Partners & application",
      "services.c4.d": "We are looking for users from specialist construction and development partners from industry for joint validation.",
      "page.services.workflow.eyebrow": "Project flow",
      "page.services.workflow.title": "Our path from inquiry to jobsite",
      "page.services.quality.eyebrow": "Quality & safety",
      "page.services.quality.title": "What we measure ourselves against",
      "page.services.quality.sub": "The trench milling machine is in the development phase. With a prototype we want to validate these goals under real operating conditions.",
      "quality.q1.t": "Occupational safety",
      "quality.q1.d": "The machine is designed for remote operation. Skilled workers should rarely stand directly in the danger zone.",
      "quality.q2.t": "Resource efficiency",
      "quality.q2.d": "Milling, picking up and conveying in one machine, without unnecessary travel and slewing movements.",
      "quality.q3.t": "Reliability",
      "quality.q3.d": "One continuous operation with uninterrupted material removal instead of separate work steps.",
      "quality.q4.t": "Practical relevance",
      "quality.q4.d": "Future testing under real jobsite conditions, together with users from construction.",
      "page.services.status.eyebrow": "Status of development",
      "page.services.status.title": "There is no prototype yet.",
      "page.services.status.lead": "So far the trench milling machine exists as a concept and a 3D study. All statements about the process and its performance describe goals, not a built machine.",
      "page.services.status.today.t": "Available today",
      "page.services.status.today.1": "Concept study of the trench milling machine",
      "page.services.status.today.2": "Division into four modules",
      "page.services.status.today.3": "3D study of the machine",
      "page.services.status.today.4": "Goals for excavation performance, energy consumption, reliability and occupational safety",
      "page.services.status.planned.t": "Planned, not started yet",
      "page.services.status.planned.lead": "The first milestone is a prototype.",
      "page.services.status.planned.1": "Building a prototype with manufacturing partners",
      "page.services.status.planned.2": "Procurement of components",
      "page.services.status.planned.3": "Testing under real jobsite conditions",
      "page.services.status.planned.4": "Validation with pilot partners from construction",

      "page.machine.eyebrow": "The machine",
      "page.machine.title": "The trench milling machine",
      "page.machine.sub": "The machine is in development. Four modules are designed to combine soil removal and material transport in one continuous operation.",
      "page.machine.modules.eyebrow": "Method",
      "page.machine.modules.title": "Four modules, one operation",
      "page.machine.goals.eyebrow": "Why us",
      "page.machine.goals.title": "New networks need more capable construction processes.",
      "page.machine.goals.sub": "Our machine is in development. These three goals set its direction.",
      "goals.g1.t": "Move faster",
      "goals.g1.d": "The goal is one continuous operation in which the machine mills the soil and removes the material in the same pass.",
      "goals.g2.t": "Use resources efficiently",
      "goals.g2.d": "The concept combines milling, pickup and conveying in one machine. The goal is to avoid unnecessary travel, slewing movements and additional machine deployments.",
      "goals.g3.t": "Relieve skilled workers",
      "goals.g3.d": "The machine is designed for remote control and interlocking work steps. The goal: skilled workers should rarely stand directly in the danger zone and work where their skills are needed.",
      "page.machine.sectors.eyebrow": "Applications",
      "page.machine.sectors.title": "Built for energy and utility network construction",

      "page.team.eyebrow": "About us",
      "page.team.title": "Who stands behind the trench miller",
      "page.team.sub": "Ingenieurbüro-Auner GmbH develops special machinery for energy and utility network construction. Our target group are civil engineering and specialist construction companies.",
      "page.team.about.t": "About us",
      "page.team.about.lead": "The trench milling machine is in the development phase.",
      "page.team.about.d": "With a prototype we want to validate excavation performance, energy consumption, reliability and occupational safety under real operating conditions.",
      "team.facts.title": "Company profile",
      "team.facts.legal": "Legal form",
      "team.facts.legal.v": "GmbH",
      "team.facts.seat": "Registered office",
      "team.facts.seat.v": "Schwalmtal, NRW",
      "team.facts.register": "Register",
      "team.facts.register.v": "Mönchengladbach, HRB 23617",
      "team.facts.md": "Managing Director",
      "team.facts.md.v": "Marcus Auner",
      "team.facts.audience": "Target group",
      "team.facts.audience.v": "Civil engineering and specialist construction companies",
      "page.team.team.eyebrow": "Team",
      "page.team.team.title": "Management, procurement and engineering, one machine, one team",
      "page.team.team.sub": "Management, procurement and engineering develop the trench milling machine together.",
      "team.marcus.role": "Managing Director",
      "team.marcus.d": "Your contact for partnerships and inquiries.",
      "team.klaus.role": "Procurement",
      "team.klaus.d": "Responsible for procurement, components and supporting our manufacturing partners.",
      "team.jan.role": "Head of Engineering",
      "team.jan.d": "Responsible for the technical development of the trench milling machine and its four modules.",

      "page.contact.eyebrow": "Contact",
      "page.contact.title": "Talk to us directly.",
      "page.contact.sub": "Let's talk about the trench excavation of tomorrow.",
      "contact.email.label": "Preferred channel",
      "contact.email.write": "Write an email",
      "contact.email.copy": "Copy email address",
      "contact.email.copied": "Email address copied.",
      "contact.email.manual": "Address marked below, copy with Ctrl+C (on Mac with ⌘+C) or press and hold on mobile and choose “Copy”.",
      "contact.form.title": "Get in touch",
      "contact.form.sub": "Tell us briefly about your project. We will get back to you promptly.",
      "contact.form.name": "Name",
      "contact.form.company": "Company",
      "contact.form.optional": "(optional)",
      "contact.form.email": "Email address",
      "contact.form.subject": "Inquiry type",
      "contact.form.subject1": "Inquiry about the trench milling machine",
      "contact.form.subject2": "Pilot partnership",
      "contact.form.subject3": "Development partnership",
      "contact.form.subject4": "General inquiry",
      "contact.form.message": "Message",
      "contact.form.message.placeholder": "What is it about? Jobsite, timeframe, your concern …",
      "contact.form.consent": "I have read the <a href=\"datenschutz.html\">privacy policy</a> (German) and agree to my details being processed to handle this inquiry.",
      "contact.form.submit": "Send inquiry",
      "contact.form.note": "Submitting opens your email program with the prepared message. Your data is not stored on this website.",
      "contact.form.hint": "Your email program has been opened. If not, you can reach us directly at " + EMAIL + ".",
      "contact.form.err.required": "Please fill in this field.",
      "contact.form.err.email": "Please enter a valid email address.",
      "contact.form.err.consent": "Please confirm the privacy policy.",
      "contact.phone.t": "Phone",
      "contact.phone.d": "Give us a call: you speak directly with the management.",
      "contact.phone.hours": "By appointment",
      "contact.address.t": "Office",
      "contact.visit": "Visits by appointment",
      "contact.person.t": "Your contact",

      "footer.pages": "Pages",
      "footer.legal": "Legal",
      "footer.contact": "Contact",
      "footer.tag": "We don't shovel. We mill.",
      "footer.rights": "Ingenieurbüro-Auner GmbH",
      "footer.imprint": "Imprint",
      "footer.privacy": "Privacy policy",
      "footer.back": "Back to home",

      "legal.note": "Note: legal information such as the imprint and privacy policy is available in German only.",
      "legal.back": "Back to home",

      "theme.aria": "Choose design theme",
      "theme.label": "Design theme",
      "theme.showroom": "Showroom",
      "theme.blueprint": "Blueprint",
      "theme.industrial": "Industrial",

      "flyers.eyebrow": "Print & PDF",
      "flyers.title": "Flyers in three design languages",
      "flyers.sub": "Three distinctly styled A4 Z-fold flyers matching the website themes — print-ready 2-page PDFs ready to share or hand out.",
      "flyers.active": "Active theme",
      "flyers.showroom.t": "Showroom",
      "flyers.showroom.d": "Dark charcoal stage, crisp white surfaces, DM Sans Light UPPERCASE, and clean interaction blue — matching the main site.",
      "flyers.blueprint.t": "Blueprint",
      "flyers.blueprint.d": "Bright technical specification sheet with CAD grid, IBM Plex Sans/Mono, tabular module spec, and sharp 0 px geometry.",
      "flyers.industrial.t": "Industrial",
      "flyers.industrial.d": "Full-dark obsidian editorial layout with bold uppercase typography, high-visibility signal amber, and high contrast.",
      "flyers.dl.de": "PDF (DE)",
      "flyers.dl.en": "PDF (EN)",
      "flyers.preview": "Try theme"
    }
  };

  var STORAGE_KEY = "auner-lang";
  var current = "de";

  function t(key, lang) {
    var dict = STRINGS[lang || current];
    return dict && Object.prototype.hasOwnProperty.call(dict, key) ? dict[key] : null;
  }

  /* Carry the chosen language through internal navigation.
     localStorage can be unavailable or partitioned (e.g. file:// preview),
     so every internal page link gets (or loses) a ?lang= parameter. */
  function propagate(lang) {
    if (typeof URL === "undefined") return;
    document.querySelectorAll("a[href]").forEach(function (a) {
      var raw = a.getAttribute("href");
      if (!raw || raw.charAt(0) === "#") return;
      if (/^(mailto:|tel:|javascript:)/i.test(raw)) return;
      var u;
      try { u = new URL(a.href, location.href); } catch (e) { return; }
      var isPage = /\.html(\?|#|$)/i.test(u.pathname);
      if (!isPage || u.origin !== location.origin) return;
      if (lang !== "de") u.searchParams.set("lang", lang);
      else u.searchParams.delete("lang");
      a.href = u.href;
    });
  }

  function apply(lang) {
    current = STRINGS[lang] ? lang : "de";
    document.documentElement.setAttribute("lang", current);
    var dict = STRINGS[current];

    var els = document.querySelectorAll("[data-i18n], [data-i18n-placeholder], [data-i18n-aria], [data-i18n-alt], [data-i18n-title], [data-i18n-mailto]");
    els.forEach(function (el) {
      var key = el.getAttribute("data-i18n");
      if (key && dict[key] != null) el.innerHTML = dict[key];
      key = el.getAttribute("data-i18n-placeholder");
      if (key && dict[key] != null) el.setAttribute("placeholder", dict[key]);
      key = el.getAttribute("data-i18n-aria");
      if (key && dict[key] != null) el.setAttribute("aria-label", dict[key]);
      key = el.getAttribute("data-i18n-alt");
      if (key && dict[key] != null) el.setAttribute("alt", dict[key]);
      key = el.getAttribute("data-i18n-title");
      if (key && dict[key] != null) document.title = dict[key];
      key = el.getAttribute("data-i18n-mailto");
      if (key && dict[key] != null) el.setAttribute("href", "mailto:" + EMAIL + "?subject=" + encodeURIComponent(dict[key]));
    });

    document.querySelectorAll("[data-lang-set]").forEach(function (btn) {
      btn.setAttribute("aria-pressed", String(btn.getAttribute("data-lang-set") === current));
    });
    document.querySelectorAll(".lang").forEach(function (wg) {
      wg.setAttribute("data-lang", current);
    });

    propagate(current);

    try { localStorage.setItem(STORAGE_KEY, current); } catch (e) { /* private mode */ }
    document.dispatchEvent(new CustomEvent("auner:lang", { detail: { lang: current } }));
  }

  function init() {
    /* URL parameter wins (shareable English links), then stored preference */
    var fromUrl = null;
    try {
      fromUrl = new URLSearchParams(window.location.search).get("lang");
    } catch (e) { /* ignore */ }
    if (fromUrl && STRINGS[fromUrl]) {
      apply(fromUrl);
    } else {
      var stored = null;
      try { stored = localStorage.getItem(STORAGE_KEY); } catch (e) { /* ignore */ }
      if (stored && STRINGS[stored] && stored !== "de") apply(stored);
    }

    document.querySelectorAll("[data-lang-set]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        apply(btn.getAttribute("data-lang-set"));
      });
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }

  window.AunerI18n = { t: t, apply: apply, current: function () { return current; }, EMAIL: EMAIL };
})();
