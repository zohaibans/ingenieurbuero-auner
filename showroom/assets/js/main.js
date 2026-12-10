/* ============================================================
   Ingenieurbüro Auner — „Showroom" · main.js
   Navigation (mobil), Reveal on Scroll, Kennzahlen-Zähler,
   E-Mail kopieren, mailto-Formular (kein Backend).
   ============================================================ */
(function () {
  'use strict';

  /* ---------- Mobile Navigation ---------- */
  var toggle = document.querySelector('.nav__toggle');
  var menu = document.getElementById('navmenu');
  if (toggle && menu) {
    toggle.addEventListener('click', function () {
      var open = toggle.getAttribute('aria-expanded') === 'true';
      toggle.setAttribute('aria-expanded', String(!open));
      menu.hidden = open;
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
        toggle.setAttribute('aria-expanded', 'false');
        menu.hidden = true;
        toggle.focus();
      }
    });
  }

  /* ---------- Reveal on Scroll ---------- */
  var revealEls = document.querySelectorAll('[data-reveal]');
  if ('IntersectionObserver' in window && revealEls.length) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          en.target.classList.add('is-in');
          io.unobserve(en.target);
        }
      });
    }, { threshold: 0.12 });
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add('is-in'); });
  }

  /* ---------- Interactive Machine Diagram ---------- */
  document.querySelectorAll('[data-diagram]').forEach(function (diagram) {
    var fig = diagram.closest('figure');
    var legendItems = fig ? fig.querySelectorAll('[data-callout-target]') : [];
    function setActive(id) {
      if (id) diagram.setAttribute('data-active', id);
      else diagram.removeAttribute('data-active');
      legendItems.forEach(function (item) {
        item.classList.toggle('is-active', item.getAttribute('data-callout-target') === id);
      });
    }
    diagram.querySelectorAll('[data-callout]').forEach(function (el) {
      var id = el.getAttribute('data-callout');
      el.addEventListener('mouseenter', function () { setActive(id); });
      el.addEventListener('mouseleave', function () { setActive(null); });
      el.addEventListener('focus', function () { setActive(id); });
      el.addEventListener('blur', function () { setActive(null); });
      el.addEventListener('click', function () { setActive(diagram.getAttribute('data-active') === id ? null : id); });
    });
    legendItems.forEach(function (item) {
      var id = item.getAttribute('data-callout-target');
      item.addEventListener('mouseenter', function () { setActive(id); });
      item.addEventListener('mouseleave', function () { setActive(null); });
      item.addEventListener('click', function () { setActive(diagram.getAttribute('data-active') === id ? null : id); });
    });
    if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      var dio = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) { diagram.classList.add('is-animated'); dio.unobserve(diagram); }
        });
      }, { threshold: 0.2 });
      dio.observe(diagram);
    } else {
      diagram.classList.add('is-animated');
    }
  });

  /* ---------- Kennzahlen-Zähler ---------- */
  var counters = document.querySelectorAll('[data-count-to]');
  if ('IntersectionObserver' in window && counters.length) {
    var cio = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        var el = en.target;
        cio.unobserve(el);
        var target = parseInt(el.getAttribute('data-count-to'), 10) || 0;
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
          el.textContent = String(target);
          return;
        }
        var start = null, dur = 900;
        function tick(ts) {
          if (!start) start = ts;
          var p = Math.min((ts - start) / dur, 1);
          el.textContent = String(Math.round(target * (1 - Math.pow(1 - p, 3))));
          if (p < 1) requestAnimationFrame(tick);
        }
        requestAnimationFrame(tick);
      });
    }, { threshold: 0.4 });
    counters.forEach(function (el) { cio.observe(el); });
  }

  /* ---------- E-Mail kopieren ---------- */
  var copyBtn = document.querySelector('[data-copy-email]');
  if (copyBtn) {
    var feedback = document.querySelector(copyBtn.getAttribute('data-copy-email'));
    copyBtn.addEventListener('click', function () {
      var addr = 'info@ingenieurbuero-auner.com';
      function done() {
        if (!feedback) return;
        feedback.hidden = false;
        feedback.textContent = (window.I18N_FEEDBACK && window.I18N_FEEDBACK.copied) || 'E-Mail-Adresse kopiert.';
      }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(addr).then(done).catch(function () { fallback(); });
      } else { fallback(); }
      function fallback() {
        var ta = document.createElement('textarea');
        ta.value = addr;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        try { document.execCommand('copy'); done(); } catch (e) {}
        document.body.removeChild(ta);
      }
    });
  }

  /* ---------- Formular → mailto (kein Backend) ---------- */
  var form = document.querySelector('[data-inquiry-form]');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var hint = form.querySelector('.form__hint');
      var invalid = false;
      // Pflichtfelder prüfen
      form.querySelectorAll('[required]').forEach(function (f) {
        var field = f.closest('.field');
        var ok = true;
        if (f.type === 'checkbox') ok = f.checked;
        else if (f.type === 'email') ok = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.value.trim());
        else ok = f.value.trim().length > 0;
        if (field) field.classList.toggle('invalid', !ok);
        else if (f.type === 'checkbox' && !ok) {
          var cField = f.closest('.field') || f.parentElement;
          if (cField) cField.classList.add('invalid');
        }
        if (!ok) invalid = true;
      });
      if (invalid) {
        if (hint) hint.textContent = '';
        return;
      }
      var d = new FormData(form);
      var subjectMap = {
        maschine: 'Anfrage zur Grabenfräse',
        pilot: 'Pilotpartnerschaft',
        entwicklung: 'Entwicklungspartnerschaft',
        allgemein: 'Allgemeine Anfrage'
      };
      var subject = subjectMap[d.get('subject')] || 'Anfrage';
      var body =
        'Name: ' + (d.get('name') || '') + '\n' +
        'Unternehmen: ' + (d.get('company') || '-') + '\n' +
        'E-Mail: ' + (d.get('email') || '') + '\n' +
        'Anfragetyp: ' + subject + '\n\n' +
        (d.get('message') || '');
      var mailto = 'mailto:info@ingenieurbuero-auner.com'
        + '?subject=' + encodeURIComponent('[' + subject + '] ' + (d.get('name') || 'Anfrage'))
        + '&body=' + encodeURIComponent(body);
      if (hint) {
        hint.textContent = (window.I18N_FEEDBACK && window.I18N_FEEDBACK.hint) || 'Ihr E-Mail-Programm wurde geöffnet.';
      }
      window.location.href = mailto;
    });
  }
})();
