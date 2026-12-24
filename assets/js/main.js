/* ============================================================
   Promtech · main.js
   أقل جافاسكريبت ممكن: تعبئة بيانات التواصل والعملة، روابط واتساب،
   قائمة الموبايل، وظهور تدريجي للأقسام. الصفحة شغالة وكاملة حتى لو
   الملف ده ما اتحمّلش (بيانات التواصل المكتوبة في HTML هي القيم الاحتياطية).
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

  /* ---------- ١) العملة (نافذة طلب الباقة) ---------- */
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

  /* ---------- ٤.٤) لينك البورتفوليو: بيظهر بس لو محطوط في config.js ---------- */
  var portfolio = String(cfg.portfolio || "").trim();
  document.querySelectorAll("[data-portfolio]").forEach(function (a) {
    if (!portfolio) { a.remove(); return; }
    a.setAttribute("href", portfolio);
    a.setAttribute("target", "_blank");
    a.setAttribute("rel", "noopener noreferrer");
    a.removeAttribute("hidden");
  });

  /* ---------- ٤.٥) المشاريع بتتبني من projects.js ---------- */
  var grid = document.getElementById("workGrid");
  var projects = window.PROMTECH_PROJECTS;
  if (grid && Array.isArray(projects)) {
    var assetBase = LANG === "en" ? "../" : "";
    grid.textContent = "";

    projects.forEach(function (p) {
      if (!p || !p.title) return;

      var card = document.createElement("article");
      card.className = "wcard";
      card.setAttribute("data-reveal", "");

      /* التاب اللي فوق */
      var tab = document.createElement("span");
      tab.className = "wcard-tab";
      tab.textContent = pick(p.category) || pick(p.status) || "";
      card.appendChild(tab);

      /* الصور */
      var media = document.createElement("div");
      media.className = "wcard-media";
      var imgs = p.images || [];
      imgs.slice(0, 2).forEach(function (src, i) {
        if (!src) return;
        var img = document.createElement("img");
        img.className = i === 0 ? "shot" : "shot shot-alt";
        img.src = assetBase + src;
        img.alt = i === 0 ? p.title : "";
        if (i > 0) img.setAttribute("aria-hidden", "true");
        img.loading = "lazy";
        img.decoding = "async";
        media.appendChild(img);
      });
      card.appendChild(media);

      /* الاسم + الحالة */
      var head = document.createElement("div");
      head.className = "wcard-head";
      var h3 = document.createElement("h3");
      h3.textContent = p.title;
      head.appendChild(h3);
      var status = pick(p.status);
      if (status) {
        var pill = document.createElement("span");
        pill.className = "wcard-pill" + (p.link ? " is-live" : "");
        pill.textContent = status;
        head.appendChild(pill);
      }
      card.appendChild(head);

      /* الوصف */
      var desc = pick(p.summary);
      if (desc) {
        var dp = document.createElement("p");
        dp.className = "wcard-desc";
        dp.textContent = desc;
        card.appendChild(dp);
      }

      /* التاجات */
      var tags = p.tags ? pick(p.tags) : null;
      if (tags && tags.length) {
        var ul = document.createElement("ul");
        ul.className = "wcard-tags";
        tags.forEach(function (t) {
          if (!t) return;
          var li = document.createElement("li");
          li.textContent = t;
          ul.appendChild(li);
        });
        card.appendChild(ul);
      }

      /* الزرار */
      var label = pick(p.cta) || (p.link ? "زيارة الموقع" : "");
      if (label) {
        var cta;
        if (p.link) {
          cta = document.createElement("a");
          cta.href = p.link;
          cta.target = "_blank";
          cta.rel = "noopener noreferrer";
          cta.className = "wcard-btn";
        } else {
          cta = document.createElement("span");
          cta.className = "wcard-btn is-muted";
        }
        cta.textContent = label;
        if (p.link) {
          var arrow = document.createElement("span");
          arrow.className = "wcard-btn-arrow";
          arrow.setAttribute("aria-hidden", "true");
          arrow.textContent = "\u2197";
          cta.appendChild(arrow);
        }
        card.appendChild(cta);
      }

      grid.appendChild(card);
    });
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

  /* ---------- ١٠) نافذة طلب الباقة ---------- */
  var modal = document.getElementById("planModal");
  if (modal) {
    var nameOut = document.getElementById("planModalName");
    var detailsEl = document.getElementById("planDetails");
    var priceEl = document.getElementById("planPrice");
    var errEl = document.getElementById("planErr");
    var planForm = document.getElementById("planForm");
    var tpl = modal.getAttribute("data-wa-template") || "";
    var currentPlan = "";
    var lastFocus = null;

    var openModal = function (plan, trigger) {
      currentPlan = plan || "";
      lastFocus = trigger || null;
      if (nameOut) nameOut.textContent = currentPlan;
      if (errEl) errEl.hidden = true;
      modal.hidden = false;
      document.body.classList.add("modal-open");
      window.setTimeout(function () {
        if (detailsEl) detailsEl.focus();
      }, 80);
    };

    var closeModal = function () {
      modal.hidden = true;
      document.body.classList.remove("modal-open");
      if (lastFocus && lastFocus.focus) lastFocus.focus();
    };

    document.querySelectorAll("[data-plan]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        openModal(btn.getAttribute("data-plan"), btn);
      });
    });

    modal.querySelectorAll("[data-close]").forEach(function (el) {
      el.addEventListener("click", closeModal);
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && !modal.hidden) closeModal();
    });

    if (planForm) {
      planForm.addEventListener("submit", function (e) {
        e.preventDefault();
        var details = (detailsEl && detailsEl.value ? detailsEl.value : "").trim();
        var price = (priceEl && priceEl.value ? priceEl.value : "").trim();
        if (!details) {
          if (errEl) errEl.hidden = false;
          if (detailsEl) detailsEl.focus();
          return;
        }
        if (errEl) errEl.hidden = true;
        var msg = tpl
          .replace(/\{plan\}/g, currentPlan)
          .replace(/\{details\}/g, details)
          .replace(/\{price\}/g, price || "—");
        if (!whatsapp) return;
        window.open("https://wa.me/" + whatsapp + "?text=" + encodeURIComponent(msg), "_blank", "noopener");
        closeModal();
        planForm.reset();
      });
    }
  }

  /* ---------- ١٠.٥) الموك المصغر بيميل مع الماوس ---------- */
  (function () {
    var visual = document.querySelector(".hero-visual");
    var mock = visual && visual.querySelector(".mock");
    if (!mock) return;
    if (!window.matchMedia("(pointer: fine)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    var frame = null;
    visual.addEventListener("mousemove", function (e) {
      var r = visual.getBoundingClientRect();
      if (!r.width || !r.height) return;
      var px = (e.clientX - r.left) / r.width - 0.5;
      var py = (e.clientY - r.top) / r.height - 0.5;
      if (frame) cancelAnimationFrame(frame);
      frame = requestAnimationFrame(function () {
        mock.style.transform =
          "perspective(1100px) rotateY(" + (px * 8).toFixed(2) + "deg) rotateX(" +
          (-py * 8).toFixed(2) + "deg)";
      });
    });
    visual.addEventListener("mouseleave", function () {
      if (frame) cancelAnimationFrame(frame);
      mock.style.transform = "";
    });
  })();

  /* ---------- ١١) سنة الفوتر ---------- */
  var year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();
})();
