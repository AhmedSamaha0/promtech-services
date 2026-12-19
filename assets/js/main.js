/* ============================================================
   Promtech · main.js
   أقل جافاسكريبت ممكن: تعبئة الأسعار وبيانات التواصل، روابط واتساب،
   قائمة الموبايل، وظهور تدريجي للأقسام. الصفحة شغالة وكاملة حتى لو
   الملف ده ما اتحمّلش (الأسعار المكتوبة في HTML هي القيم الاحتياطية).
   ============================================================ */
(function () {
  "use strict";

  var cfg = window.PROMTECH || {};
  var LANG = (document.documentElement.lang || "ar").toLowerCase().indexOf("en") === 0 ? "en" : "ar";
  var whatsapp = String(cfg.whatsappNumber || "").replace(/\D/g, "");
  var tel = String(cfg.phone || cfg.whatsappNumber || "").replace(/\D/g, "");

  /* القيم اللي ليها نسخة عربي ونسخة إنجليزي */
  function pick(v) {
    if (v && typeof v === "object" && !Array.isArray(v)) {
      return v[LANG] != null ? v[LANG] : (v.ar != null ? v.ar : "");
    }
    return v;
  }

  var T = LANG === "en"
    ? { open: "Open menu", close: "Close menu" }
    : { open: "فتح القائمة", close: "إغلاق القائمة" };

  /* ---------- ١) الأسعار والعملة ---------- */
  document.querySelectorAll("[data-price]").forEach(function (el) {
    var key = el.getAttribute("data-price");
    var val = cfg.prices && cfg.prices[key];
    if (val) el.textContent = val;
  });
  var currency = pick(cfg.currency);
  if (currency) {
    document.querySelectorAll("[data-currency]").forEach(function (el) {
      el.textContent = currency;
    });
  }

  /* ---------- ٢) بيانات التواصل ---------- */
  if (tel) {
    document.querySelectorAll("[data-tel]").forEach(function (a) {
      a.setAttribute("href", "tel:+" + tel);
    });
  }
  document.querySelectorAll("[data-tel-text]").forEach(function (el) {
    var kind = el.getAttribute("data-tel-text");
    var val = kind === "local" ? cfg.phoneLocal : cfg.phoneDisplay;
    if (val) el.textContent = val;
  });
  if (cfg.email) {
    document.querySelectorAll("[data-mail]").forEach(function (a) {
      a.setAttribute("href", "mailto:" + cfg.email);
      a.textContent = cfg.email;
    });
  }

  /* ---------- ٣) روابط واتساب ---------- */
  var fallbackMsg = pick(cfg.defaultWhatsappMessage) || "";
  document.querySelectorAll("a[data-wa], a[href*='wa.me']").forEach(function (a) {
    var msg = a.getAttribute("data-wa") || fallbackMsg;
    if (!whatsapp) return;
    a.setAttribute("href", "https://wa.me/" + whatsapp + (msg ? "?text=" + encodeURIComponent(msg) : ""));
    a.setAttribute("target", "_blank");
    a.setAttribute("rel", "noopener");
  });

  /* ---------- ٤) عرض أول ٣ عملاء: يتشال بضغطة من config.js ---------- */
  if (cfg.launchOffer && cfg.launchOffer.enabled === false) {
    var offerBlock = document.getElementById("offer");
    if (offerBlock) offerBlock.remove();
  }

  /* ---------- ٥) اختيار اللغة بيفضل محفوظ ---------- */
  document.querySelectorAll("[data-set-lang]").forEach(function (a) {
    a.addEventListener("click", function () {
      try { localStorage.setItem("promtech_lang", a.getAttribute("data-set-lang")); } catch (e) {}
    });
  });

  /* ---------- ٦) تمييز الأماكن الفاضية [ ] ---------- */
  document.querySelectorAll("main *, footer *").forEach(function (el) {
    if (el.children.length) return;
    var t = el.textContent || "";
    if (t.indexOf("[") === -1) return;
    el.classList.add("is-placeholder");
  });

  /* ---------- ٧) قائمة الموبايل ---------- */
  var toggle = document.getElementById("navToggle");
  var nav = document.getElementById("nav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      toggle.setAttribute("aria-label", open ? T.close : T.open);
    });
    nav.addEventListener("click", function (e) {
      if (e.target.tagName === "A") {
        nav.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
      }
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && nav.classList.contains("is-open")) {
        nav.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
        toggle.focus();
      }
    });
  }

  /* ---------- ٨) هيدر بيتحرك مع السكرول ---------- */
  var header = document.getElementById("siteHeader");
  if (header) {
    var onScroll = function () {
      header.classList.toggle("is-scrolled", window.scrollY > 8);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  /* ---------- ٩) ظهور تدريجي ---------- */
  var items = document.querySelectorAll("[data-reveal]");
  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!("IntersectionObserver" in window) || reduce) {
    items.forEach(function (el) { el.classList.add("is-in"); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-in");
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    items.forEach(function (el) { io.observe(el); });
  }

  /* ---------- ١٠) سنة الفوتر ---------- */
  var year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();
})();
