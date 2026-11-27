/* Vince Largavista — Portfolio interactions */
(function () {
  "use strict";

  var prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var TO_TOP_THRESHOLD = 600;

  /* ---------- Header scroll state ---------- */
  var header = document.getElementById("header");
  var toTop = document.getElementById("toTop");

  function onScroll() {
    var y = window.scrollY || window.pageYOffset;
    header.classList.toggle("is-scrolled", y > 24);
    toTop.classList.toggle("is-visible", y > TO_TOP_THRESHOLD);
    toTop.hidden = y <= TO_TOP_THRESHOLD;
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  toTop.addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: prefersReducedMotion ? "auto" : "smooth" });
  });

  /* ---------- Mobile navigation ---------- */
  var navToggle = document.getElementById("navToggle");
  var nav = document.getElementById("nav");

  function setMenu(open) {
    nav.classList.toggle("is-open", open);
    navToggle.setAttribute("aria-expanded", String(open));
    navToggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    document.body.style.overflow = open ? "hidden" : "";
  }

  navToggle.addEventListener("click", function () {
    setMenu(navToggle.getAttribute("aria-expanded") !== "true");
  });

  nav.addEventListener("click", function (event) {
    if (event.target.closest("a")) setMenu(false);
  });

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && nav.classList.contains("is-open")) {
      setMenu(false);
      navToggle.focus();
    }
  });

  window.addEventListener("resize", function () {
    if (window.innerWidth > 860) setMenu(false);
  });

  /* ---------- Scrollspy ---------- */
  var navLinks = Array.prototype.slice.call(document.querySelectorAll("[data-nav]"));
  var sections = navLinks
    .map(function (link) { return document.querySelector(link.getAttribute("href")); })
    .filter(Boolean);

  if ("IntersectionObserver" in window && sections.length) {
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var id = "#" + entry.target.id;
        navLinks.forEach(function (link) {
          link.classList.toggle("is-active", link.getAttribute("href") === id);
        });
      });
    }, { rootMargin: "-40% 0px -55% 0px" });
    sections.forEach(function (section) { spy.observe(section); });
  }

  /* ---------- Reveal on scroll ---------- */
  var revealEls = Array.prototype.slice.call(document.querySelectorAll(".reveal"));

  if (prefersReducedMotion || !("IntersectionObserver" in window)) {
    revealEls.forEach(function (el) { el.classList.add("is-visible"); });
  } else {
    var revealObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    revealEls.forEach(function (el) { revealObserver.observe(el); });
  }

  /* ---------- Hero photo fallback ---------- */
  var heroPhoto = document.querySelector(".hero__photo");
  if (heroPhoto) {
    heroPhoto.addEventListener("error", function () {
      heroPhoto.hidden = true;
    });
  }

  /* ---------- Footer year ---------- */
  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  /* ---------- Contact form (demo: opens email client) ---------- */
  var form = document.getElementById("contactForm");
  var status = document.getElementById("formStatus");
  var RECIPIENT = "vince.largavista@example.com"; // placeholder — replace with real address

  function setFieldState(field, invalid) {
    var control = field.querySelector("input, textarea");
    field.classList.toggle("is-invalid", invalid);
    if (control) control.setAttribute("aria-invalid", String(invalid));
    return !invalid;
  }

  function validate() {
    var nameOk = setFieldState(form.elements.name.closest(".field"), form.elements.name.value.trim() === "");
    var emailOk = setFieldState(
      form.elements.email.closest(".field"),
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.elements.email.value.trim())
    );
    var msgOk = setFieldState(form.elements.message.closest(".field"), form.elements.message.value.trim() === "");
    return nameOk && emailOk && msgOk;
  }

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    status.classList.remove("is-error");

    if (!validate()) {
      status.textContent = "Please fill in all fields with a valid email.";
      status.classList.add("is-error");
      return;
    }

    var subject = encodeURIComponent("Portfolio message from " + form.elements.name.value.trim());
    var body = encodeURIComponent(
      form.elements.message.value.trim() +
      "\n\n— " + form.elements.name.value.trim() + " (" + form.elements.email.value.trim() + ")"
    );
    window.location.href = "mailto:" + RECIPIENT + "?subject=" + subject + "&body=" + body;

    status.textContent = "Opening your email app…";
    form.reset();
  });

  Array.prototype.forEach.call(form.querySelectorAll("input, textarea"), function (control) {
    control.addEventListener("input", function () {
      var field = control.closest(".field");
      if (field && field.classList.contains("is-invalid")) setFieldState(field, false);
      if (status.textContent) status.textContent = "";
    });
  });
})();
