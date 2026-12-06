/* Ingenieurbüro Auner — UI interactions
   Nav state, mobile menu, active link, scroll reveals, counters,
   email copy, mailto-based inquiry form. No dependencies, no tracking. */
(function () {
  "use strict";

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  /* ---------- Header scroll state ---------- */
  var header = document.querySelector(".header");
  function onScroll() {
    if (!header) return;
    header.classList.toggle("is-scrolled", window.scrollY > 8);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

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
    var dur = 1100, start = null;
    function stepFn(ts) {
      if (start === null) start = ts;
      var p = Math.min(1, (ts - start) / dur);
      var eased = 1 - Math.pow(1 - p, 3);
      el.textContent = String(Math.round(eased * target));
      if (p < 1) requestAnimationFrame(stepFn);
    }
    requestAnimationFrame(stepFn);
  }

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
