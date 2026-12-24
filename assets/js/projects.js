/* ============================================================
   Promtech · projects.js
   ------------------------------------------------------------
   كل المشاريع اللي بتظهر في قسم «شغلنا» بتتقرا من الملف ده.

   عايز تضيف مشروع؟ انسخ أي عنصر من اللي تحت وحطه في أي مكان في
   اللستة، وغيّر البيانات بتاعته. خلاص. مفيش حاجة تانية تتعدل.

   To add a project: copy any entry below, paste it anywhere in the
   list, change its data. That is all.

   ملاحظات سريعة:
   - images: حط صورك في assets/img/ واكتب مسارها هنا. أول صورة هي
     اللي بتظهر، والتانية بتظهر لما الماوس ييجي على الكارت (اختيارية).
   - link: سيبها "" لو المشروع مش على النت، والزرار هيبقى شكله هادي
     ومش بيتداس.
   - tags: أي كلمة أو اتنين لكل تاج.
   ============================================================ */

window.PROMTECH_PROJECTS = [

  /* ---------- ١ ---------- */
  {
    title: "Promtech Store",
    category: { ar: "متجر أزياء", en: "Fashion store" },
    status:   { ar: "لايف", en: "Live" },
    summary: {
      ar: "٦ تصنيفات، بحث وفلاتر سعر، خصومات وسلة، والطلب بيكمّل على واتساب. ولوحة إدارة بتضيف وتعدّل المنتجات والتصنيفات وإعدادات المتجر من غير كود.",
      en: "Six categories, search and price filters, discounts and a cart, with the order completed on WhatsApp. An admin panel adds and edits products, categories and store settings with no code."
    },
    tags: {
      ar: ["لوحة إدارة", "عربي + إنجليزي", "واتساب"],
      en: ["Admin panel", "Arabic + English", "WhatsApp"]
    },
    images: ["assets/img/work-store-1.jpg", "assets/img/work-store-2.jpg"],
    link: "https://brand-store-ochre.vercel.app",
    cta: { ar: "زيارة الموقع", en: "Visit the site" }
  },

  /* ---------- ٢ ---------- */
  {
    title: "Eledara",
    category: { ar: "نظام محاسبة", en: "Accounting system" },
    status:   { ar: "ويندوز", en: "Windows" },
    summary: {
      ar: "١١ موديول في برنامج واحد: خزائن، عملاء، موردين، فواتير مبيعات ومشتريات بحالات دفع، مرتجعات، ومخزون بالجرد والسلة. الرئيسية بتجمع حركة كل خزينة وأرصدة العملاء والموردين في يوم واحد.",
      en: "Eleven modules in one program: cash boxes, customers, suppliers, sales and purchase invoices with payment states, returns, and stock with counting and a cart. The home screen pulls every cash movement and every customer and supplier balance for one day into one view."
    },
    tags: {
      ar: ["١١ موديول", "مخزون", "فواتير"],
      en: ["11 modules", "Stock", "Invoices"]
    },
    images: ["assets/img/work-eledara-2.jpg", "assets/img/work-eledara-1.jpg"],
    link: "https://ahmedsamaha0.github.io/Eledara",
    cta: { ar: "تفاصيل اكثر", en: "More details" }
  },

  /* ---------- ٣ ---------- */
  {
    title: "Menu Online",
    category: { ar: "منيو QR Code", en: "QR Code menu" },
    status:   { ar: "لايف", en: "Live" },
    summary: {
      ar: "منيو مطعم كامل بلغتين على نفس الصفحة: ٦ أقسام و٣٧ طبق، كل طبق بصورة ووصف وسعر، وشارات زي «الأكثر طلباً». الزائر بيضيف للسلة، والسلة بتبعت الطلب على واتساب المطعم في رسالة واحدة جاهزة فيها الأطباق والكميات والإجمالي. وزرار واحد بيبدّل بين العربي والإنجليزي، والصفحة بتقلب معاه من اليمين للشمال.",
      en: "A full bilingual menu on one page: six sections and 37 dishes, each with a photo, a description and a price, plus badges like Most ordered. The visitor adds to a cart, and the cart sends the order to the restaurant's WhatsApp as one ready message with the dishes, quantities and total. A single switch flips the whole page between Arabic and English, direction included."
    },
    tags: {
      ar: ["عربي + إنجليزي", "سلة", "واتساب"],
      en: ["Arabic + English", "Cart", "WhatsApp"]
    },
    images: ["assets/img/work-menu-1.jpg"],
    link: "https://menu-haret-el-sharq.vercel.app",
    cta: { ar: "زيارة الموقع", en: "Visit the site" }
  }

];
