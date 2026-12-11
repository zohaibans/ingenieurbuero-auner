/* Ingenieurbüro Auner · UI interactions
   Nav state, mobile menu, active link, scroll reveals, counters,
   machine stage (tilt + lightbox), email copy, mailto inquiry form.
   No dependencies, no tracking. */
(function () {
  "use strict";

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  var canHover = window.matchMedia("(hover: hover)").matches;

  /* ---------- Header scroll elevation ---------- */
  var header = document.querySelector(".header");
  if (header) {
    var onScroll = function () {
      header.classList.toggle("is-scrolled", window.scrollY > 12);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  /* ---------- Mobile menu ---------- */
  var toggle = document.querySelector(".nav__toggle");
  var menu = document.querySelector(".nav__menu");
  function setMenu(open) {
    if (!toggle || !menu) return;
    toggle.setAttribute("aria-expanded", String(open));
    menu.classList.toggle("is-open", open);
    document.body.style.overflow = open ? "hidden" : "";
  }
  if (toggle && menu) {
    toggle.addEventListener("click", function () {
      setMenu(toggle.getAttribute("aria-expanded") !== "true");
    });
    menu.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", function () { setMenu(false); });
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") setMenu(false);
    });
    window.addEventListener("resize", function () {
      if (window.innerWidth >= 1024) setMenu(false);
    });
  }

  /* ---------- Active nav link (ignores ?lang / ?theme query params) ---------- */
  var page = (location.pathname.split("/").pop() || "index.html");
  if (page.indexOf(".") === -1) page = "index.html"; /* directory URLs */
  document.querySelectorAll(".nav__link").forEach(function (a) {
    var raw = (a.getAttribute("href") || "").split("?")[0].split("#")[0];
    var target = raw.split("/").pop() || "index.html";
    if (target === page || (page === "index.html" && (raw === "./" || raw === "."))) {
      a.setAttribute("aria-current", "page");
    }
  });

  /* ---------- Theme switcher (showroom | blueprint | industrial) ---------- */
  var THEME_KEY = "auner-theme";
  var THEMES = {
    showroom: "#262626",
    blueprint: "#F8FAFC",
    industrial: "#09090B"
  };
  var currentTheme = "showroom";

  function propagateTheme(theme) {
    if (typeof URL === "undefined") return;
    document.querySelectorAll("a[href]").forEach(function (a) {
      var raw = a.getAttribute("href");
      if (!raw || raw.charAt(0) === "#") return;
      if (/^(mailto:|tel:|javascript:)/i.test(raw)) return;
      var u;
      try { u = new URL(a.href, location.href); } catch (e) { return; }
      var isPage = /\.html(\?|#|$)/i.test(u.pathname);
      if (!isPage || u.origin !== location.origin) return;
      if (theme !== "showroom") u.searchParams.set("theme", theme);
      else u.searchParams.delete("theme");
      a.href = u.href;
    });
  }

  function applyTheme(theme) {
    currentTheme = Object.prototype.hasOwnProperty.call(THEMES, theme) ? theme : "showroom";
    if (currentTheme === "showroom") {
      document.documentElement.removeAttribute("data-theme");
    } else {
      document.documentElement.setAttribute("data-theme", currentTheme);
    }
    var metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) metaTheme.setAttribute("content", THEMES[currentTheme]);

    document.querySelectorAll("[data-theme-set]").forEach(function (btn) {
      if (btn.classList.contains("theme-switch__btn")) {
        btn.setAttribute("aria-pressed", String(btn.getAttribute("data-theme-set") === currentTheme));
      }
    });
    document.querySelectorAll("[data-flyer-theme]").forEach(function (card) {
      card.classList.toggle("is-active-theme", card.getAttribute("data-flyer-theme") === currentTheme);
    });

    propagateTheme(currentTheme);
    try { localStorage.setItem(THEME_KEY, currentTheme); } catch (e) { /* private mode */ }
  }

  (function initTheme() {
    var fromUrl = null;
    try { fromUrl = new URLSearchParams(window.location.search).get("theme"); } catch (e) { /* ignore */ }
    if (fromUrl && Object.prototype.hasOwnProperty.call(THEMES, fromUrl)) {
      applyTheme(fromUrl);
    } else {
      var stored = null;
      try { stored = localStorage.getItem(THEME_KEY); } catch (e) { /* ignore */ }
      applyTheme(stored && Object.prototype.hasOwnProperty.call(THEMES, stored) ? stored : "showroom");
    }

    document.querySelectorAll("[data-theme-set]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        applyTheme(btn.getAttribute("data-theme-set"));
      });
    });

    document.addEventListener("auner:lang", function () {
      propagateTheme(currentTheme);
    });
  })();

  /* ---------- Scroll reveals with stagger ---------- */
  var revealEls = document.querySelectorAll("[data-reveal]");
  revealEls.forEach(function (el) {
    var siblings = el.parentElement
      ? Array.prototype.filter.call(el.parentElement.children, function (c) { return c.hasAttribute && c.hasAttribute("data-reveal"); })
      : [];
    var idx = siblings.indexOf(el);
    el.style.setProperty("--reveal-i", String(Math.max(0, idx)));
  });

  if ("IntersectionObserver" in window && !reduceMotion.matches) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          io.unobserve(entry.target);
          entry.target.querySelectorAll("[data-count-to]").forEach(animateCount);
          if (entry.target.hasAttribute("data-count-to")) animateCount(entry.target);
        }
      });
    }, { threshold: 0.05, rootMargin: "0px 0px -2% 0px" });
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add("is-visible"); });
    document.querySelectorAll("[data-count-to]").forEach(function (el) {
      el.textContent = el.getAttribute("data-count-to");
    });
  }

  /* ---------- Animated counters ---------- */
  function animateCount(el) {
    if (el.__counted) return;
    el.__counted = true;
    var target = parseInt(el.getAttribute("data-count-to"), 10) || 0;
    if (reduceMotion.matches || !isFinite(target)) { el.textContent = String(target); return; }
    var dur = 1000, start = null;
    function stepFn(ts) {
      if (start === null) start = ts;
      var p = Math.min(1, (ts - start) / dur);
      var eased = 1 - Math.pow(1 - p, 3);
      el.textContent = String(Math.round(eased * target));
      if (p < 1) requestAnimationFrame(stepFn);
    }
    requestAnimationFrame(stepFn);
  }

  /* ---------- Machine stage: tilt ---------- */
  if (canHover && !reduceMotion.matches) {
    document.querySelectorAll("[data-tilt]").forEach(function (stage) {
      var frame = stage.querySelector(".frame");
      if (!frame) return;
      var raf = null;
      stage.addEventListener("mousemove", function (e) {
        if (raf) return;
        raf = requestAnimationFrame(function () {
          raf = null;
          var r = stage.getBoundingClientRect();
          var x = (e.clientX - r.left) / r.width - 0.5;
          var y = (e.clientY - r.top) / r.height - 0.5;
          frame.style.setProperty("--ry", (x * 3).toFixed(2) + "deg");
          frame.style.setProperty("--rx", (-y * 2.2).toFixed(2) + "deg");
        });
      });
      stage.addEventListener("mouseleave", function () {
        frame.style.setProperty("--rx", "0deg");
        frame.style.setProperty("--ry", "0deg");
      });
    });
  }

  /* ---------- Machine diagram: animated callouts & hover inspection ---------- */
  function bindDiagram(diagram, legendRoot) {
    if (!diagram || diagram.__bound) return;
    diagram.__bound = true;

    var legendItems = legendRoot ? legendRoot.querySelectorAll("[data-callout-target]") : [];

    function setActive(id) {
      if (id) diagram.setAttribute("data-active", id);
      else diagram.removeAttribute("data-active");
      legendItems.forEach(function (item) {
        item.classList.toggle("is-active", item.getAttribute("data-callout-target") === id);
      });
    }

    diagram.querySelectorAll("[data-callout]").forEach(function (el) {
      var id = el.getAttribute("data-callout");
      el.addEventListener("mouseenter", function () { setActive(id); });
      el.addEventListener("mouseleave", function () { setActive(null); });
      el.addEventListener("focus", function () { setActive(id); });
      el.addEventListener("blur", function () { setActive(null); });
      el.addEventListener("click", function (e) {
        e.stopPropagation();
        setActive(diagram.getAttribute("data-active") === id ? null : id);
      });
    });

    legendItems.forEach(function (item) {
      var id = item.getAttribute("data-callout-target");
      item.addEventListener("mouseenter", function () { setActive(id); });
      item.addEventListener("mouseleave", function () { setActive(null); });
      item.addEventListener("click", function () {
        setActive(diagram.getAttribute("data-active") === id ? null : id);
      });
    });
  }

  var diagrams = document.querySelectorAll("[data-diagram]");
  diagrams.forEach(function (diagram) {
    var frame = diagram.closest(".frame");
    bindDiagram(diagram, frame);
    if ("IntersectionObserver" in window && !reduceMotion.matches) {
      var dio = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            diagram.classList.add("is-animated");
            dio.unobserve(diagram);
          }
        });
      }, { threshold: 0.2 });
      dio.observe(diagram);
    } else {
      diagram.classList.add("is-animated");
    }
  });

  /* ---------- Machine stage: lightbox ---------- */
  var lb = null, lbStage = null, lbCapLeft = null, lastFocus = null;

  function ensureLightbox() {
    if (lb) return lb;
    lb = document.createElement("div");
    lb.className = "lightbox";
    lb.setAttribute("role", "dialog");
    lb.setAttribute("aria-modal", "true");
    lb.hidden = true;
    lb.innerHTML =
      '<div class="lightbox__backdrop" data-close></div>' +
      '<figure class="lightbox__panel">' +
      '  <button type="button" class="lightbox__close" data-close>' +
      '    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M4 4l16 16M20 4 4 20"/></svg>' +
      '    <span class="lightbox__close-label"></span>' +
      '  </button>' +
      '  <div class="lightbox__stage"></div>' +
      '  <figcaption class="lightbox__caption"><strong></strong><span></span></figcaption>' +
      '</figure>';
    document.body.appendChild(lb);
    lbStage = lb.querySelector(".lightbox__stage");
    lbCapLeft = lb.querySelector(".lightbox__caption strong");
    lb.querySelector(".lightbox__caption span").setAttribute("data-i18n", "hero.frame.ref");
    lb.querySelector(".lightbox__close-label").setAttribute("data-i18n", "lightbox.close");
    /* apply current language to the dynamically created nodes */
    var lang = (window.AunerI18n && window.AunerI18n.current()) || "de";
    ["hero.frame.ref", "lightbox.close"].forEach(function (key) {
      var txt = window.AunerI18n && window.AunerI18n.t(key, lang);
      if (!txt) return;
      if (key === "lightbox.close") lb.querySelector(".lightbox__close-label").textContent = txt;
      else lb.querySelector(".lightbox__caption span").textContent = txt;
    });
    lb.querySelectorAll("[data-close]").forEach(function (el) {
      el.addEventListener("click", closeLightbox);
    });
    return lb;
  }

  function openLightbox(stageEl, caption) {
    ensureLightbox();
    lastFocus = document.activeElement;
    lbStage.innerHTML = "";
    var srcDiagram = stageEl ? stageEl.querySelector("[data-diagram]") : null;
    if (srcDiagram) {
      var clone = srcDiagram.cloneNode(true);
      clone.classList.add("is-animated");
      clone.removeAttribute("data-active");
      /* disable nested lightbox trigger inside lightbox */
      var trig = clone.querySelector("[data-lightbox-open]");
      if (trig) {
        trig.removeAttribute("data-lightbox-open");
        trig.setAttribute("tabindex", "-1");
      }
      lbStage.appendChild(clone);
      bindDiagram(clone, null);
    } else if (stageEl) {
      var img = stageEl.querySelector("img");
      if (img) {
        var newImg = document.createElement("img");
        newImg.src = img.currentSrc || img.src;
        newImg.alt = img.alt || "";
        lbStage.appendChild(newImg);
      }
    }
    lbCapLeft.textContent = caption || "";
    lb.hidden = false;
    document.body.style.overflow = "hidden";
    lb.querySelector(".lightbox__close").focus();
    document.addEventListener("keydown", onLbKey);
  }

  function closeLightbox() {
    if (!lb || lb.hidden) return;
    lb.hidden = true;
    document.body.style.overflow = "";
    document.removeEventListener("keydown", onLbKey);
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }

  function onLbKey(e) {
    if (e.key === "Escape") closeLightbox();
  }

  document.querySelectorAll("[data-lightbox-open]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var stage = btn.closest("[data-lightbox]");
      var cap = stage ? stage.querySelector("[data-lightbox-caption]") : null;
      openLightbox(stage, cap ? cap.textContent : "");
    });
  });

  /* ---------- Copy email ---------- */
  document.querySelectorAll("[data-copy-email]").forEach(function (btn) {
    var feedback = document.querySelector(btn.getAttribute("data-copy-email") || "");
    btn.addEventListener("click", function () {
      var email = (window.AunerI18n && window.AunerI18n.EMAIL) || "info@ingenieurbuero-auner.com";
      var show = function (msg) {
        btn.classList.add("is-copied");
        if (feedback) {
          feedback.textContent = msg;
          feedback.hidden = false;
          clearTimeout(btn.__t);
          btn.__t = setTimeout(function () {
            btn.classList.remove("is-copied");
            feedback.hidden = true;
          }, 3500);
        }
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(email).then(function () {
          show((window.AunerI18n && window.AunerI18n.t("contact.email.copied")) || "Kopiert.");
        }, function () { legacyCopy(email, show); });
      } else {
        legacyCopy(email, show);
      }
    });
  });

  function legacyCopy(text, done) {
    var ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    var ok = false;
    try { ok = document.execCommand("copy"); } catch (e) { ok = false; }
    document.body.removeChild(ta);
    if (done) {
      done(ok
        ? ((window.AunerI18n && window.AunerI18n.t("contact.email.copied")) || "Kopiert.")
        : ((window.AunerI18n && window.AunerI18n.t("contact.email.manual")) || ""));
    }
  }

  /* ---------- Contact form → mailto + query param pre-selection ---------- */
  var form = document.querySelector("[data-inquiry-form]");
  if (form) {
    /* Pre-select inquiry type if navigated from partner CTAs (?type=pilot / ?type=entwicklung) */
    try {
      var qType = new URLSearchParams(window.location.search).get("type");
      if (qType && form.elements.subject) {
        var opt = form.elements.subject.querySelector('option[value="' + qType + '"]');
        if (opt) form.elements.subject.value = qType;
      }
    } catch (e) { /* ignore */ }
    var hint = form.querySelector(".form__hint");
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var lang = (window.AunerI18n && window.AunerI18n.current()) || "de";
      var dict = {
        de: { name: "Name", company: "Unternehmen", email: "E-Mail", message: "Nachricht" },
        en: { name: "Name", company: "Company", email: "Email", message: "Message" }
      }[lang];

      var name = form.elements.name, company = form.elements.company,
          email = form.elements.email, subject = form.elements.subject,
          message = form.elements.message, consent = form.elements.consent;
      var valid = true;

      function mark(field, ok) {
        var wrap = field.closest(".field");
        if (wrap) wrap.classList.toggle("is-invalid", !ok);
        if (!ok) valid = false;
      }

      mark(name, !!name.value.trim());
      mark(email, /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.value.trim()));
      mark(message, !!message.value.trim());
      var consentWrap = consent.closest(".field");
      if (consentWrap) consentWrap.classList.toggle("is-invalid", !consent.checked);
      if (!consent.checked) valid = false;

      if (!valid) return;

      var emailAddr = (window.AunerI18n && window.AunerI18n.EMAIL) || "info@ingenieurbuero-auner.com";
      var subjectText = subject.options[subject.selectedIndex] ? subject.options[subject.selectedIndex].text : subject.value;
      var lines = [
        subjectText,
        "",
        dict.name + ": " + name.value.trim(),
        company.value.trim() ? dict.company + ": " + company.value.trim() : null,
        dict.email + ": " + email.value.trim(),
        "",
        dict.message + ":",
        message.value.trim()
      ].filter(function (l) { return l !== null; });

      var mailto = "mailto:" + emailAddr +
        "?subject=" + encodeURIComponent(subjectText) +
        "&body=" + encodeURIComponent(lines.join("\n"));
      window.location.href = mailto;
      if (hint) {
        hint.textContent = (window.AunerI18n && window.AunerI18n.t("contact.form.hint")) || "";
        hint.classList.add("is-shown");
      }
    });

    /* live re-validation */
    form.addEventListener("input", function (e) {
      var wrap = e.target.closest(".field");
      if (wrap) wrap.classList.remove("is-invalid");
    });
  }

  /* ---------- Footer year ---------- */
  document.querySelectorAll("[data-year]").forEach(function (el) {
    el.textContent = String(new Date().getFullYear());
  });
})();
