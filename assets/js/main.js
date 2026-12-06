/* Ingenieurbüro Auner · UI interactions
   Nav state, mobile menu, active link, scroll reveals, counters,
   machine stage (tilt + lightbox), email copy, mailto inquiry form.
   No dependencies, no tracking. */
(function () {
  "use strict";

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  var canHover = window.matchMedia("(hover: hover)").matches;

  /* ---------- Header state ---------- */
  /* (header is solid dark chrome; kept for potential future effects) */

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

  /* ---------- Active nav link ---------- */
  var page = (location.pathname.split("/").pop() || "index.html");
  if (page.indexOf(".") === -1) page = "index.html"; /* directory URLs */
  document.querySelectorAll(".nav__link").forEach(function (a) {
    var href = a.getAttribute("href");
    if (href === page || (page === "index.html" && (href === "./" || href === "."))) {
      a.setAttribute("aria-current", "page");
    }
  });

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
    }, { threshold: 0.15, rootMargin: "0px 0px -6% 0px" });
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

  /* ---------- Machine stage: lightbox ---------- */
  var lb = null, lbImg = null, lbCapLeft = null, lastFocus = null;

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
      '  <img alt="">' +
      '  <figcaption class="lightbox__caption"><strong></strong><span></span></figcaption>' +
      '</figure>';
    document.body.appendChild(lb);
    lbImg = lb.querySelector("img");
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

  function openLightbox(src, alt, caption) {
    ensureLightbox();
    lastFocus = document.activeElement;
    lbImg.src = src;
    lbImg.alt = alt || "";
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
      var img = btn.querySelector("img");
      if (!img) return;
      var stage = btn.closest("[data-lightbox]");
      var cap = stage ? stage.querySelector("[data-lightbox-caption]") : null;
      openLightbox(img.currentSrc || img.src, img.alt, cap ? cap.textContent : "");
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

  /* ---------- Contact form → mailto ---------- */
  var form = document.querySelector("[data-inquiry-form]");
  if (form) {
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
