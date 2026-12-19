<div dir="rtl">

# Promtech · موقع الخدمة

**برومتيك** بتصمم وتبني مواقع إلكترونية للشركات والمشاريع الصغيرة في مصر: صفحة هبوط، موقع تعريفي، أو متجر أونلاين.

الريبو ده هو الكود المصدري لموقع الخدمة نفسه. مكتوب HTML و CSS و JavaScript على بعض، من غير framework ومن غير build step: الملفات زي ما هي وبتشتغل.

![لقطة من الموقع](screenshot.png)

---

## اللغتين

في نسختين كاملتين، كل واحدة صفحة لوحدها:

| اللغة | الملف | الاتجاه |
|---|---|---|
| عربي | `index.html` | `dir=rtl` |
| إنجليزي | `en/index.html` | `dir=ltr` |

مفيش ترجمة وقت التشغيل ولا ملفات ترجمة منفصلة. كل نسخة مكتوبة بنصوصها جوه الـ HTML بتاعها، والتصميم ملف واحد مشترك.

**إزاي الزائر بيتحدد له لغة؟** بالترتيب ده، والكود كله سكربت صغير جوه `<head>`:

1. **اختيار يدوي**: لو الزائر داس على زرار اللغة قبل كده، الاختيار محفوظ في `localStorage` باسم `promtech_lang`، وبيغلب أي حاجة تانية على طول من أول زيارة جاية.
2. **لغة المتصفح عربي**: يفتح العربي على طول، من غير انتظار ولا طلب خارجي.
3. **لغة المتصفح مش عربي**: بيسأل على بلد الزائر من `ipwho.is`، ولو فشلت من `ipapi.co`، بمهلة ٠.٩ ثانية. بلد عربي → العربي. غير كده → الإنجليزي.
4. **لو الخدمتين وقعوا أو اتأخروا**: بيمشي على لغة المتصفح.
5. في كل الحالات الصفحة بتظهر بعد ١.٨ ثانية كحد أقصى، حتى لو السكربت اتعلق.

**مفيش وميض بلغة غلط:** الصفحة مستخبية لحد ما اللغة تتحدد، وبتظهر لما وسم `html` ياخد كلاس `lang-ready`. ولو الجافاسكريبت مقفول عند الزائر، `<noscript>` بيوريها على طول.

التحديد التلقائي بيتحفظ للجلسة بس في `sessionStorage` باسم `promtech_lang_auto`، عشان ميعملش طلب شبكة مع كل صفحة.

اللي بيتغير مع اللغة: النصوص، و`dir` و `lang`، ورمز العملة (`ج.م` / `EGP`). اللي مش بيتغير: التصميم في `assets/css/styles.css` واحد للاتنين، والأسعار نفس الأرقام.

كل صفحة ليها `title` و `description` و `canonical` و Open Graph خاصين بيها، وفي `<link rel="alternate" hreflang>` بيربط العربي بالإنجليزي والعكس ومعاهم `x-default`، عشان جوجل يعرف إنهم نسختين لنفس المحتوى.

---

## قسم "شغلنا"

تلات مشاريع حقيقية، وكل كارت مكتوب عليه حالته الحقيقية من غير تجميل:

| المشروع | إيه هو | حالته |
|---|---|---|
| **Promtech Store** | متجر أزياء أونلاين عربي/إنجليزي بلوحة إدارة، والطلب بيكمل على واتساب | لايف على النت |
| **eledara** | نظام محاسبة ومخزون: خزائن، عملاء، موردين، فواتير مبيعات ومشتريات، مرتجعات، وجرد | تطبيق ويندوز، مش على النت |
| **Market** | واجهة متجر بقالة إنجليزي بالسلة والتصنيفات | نسخة محلية، مش منشورة |

كل كارت فيه صورتين من الشغل الحقيقي: واحدة ظاهرة، والتانية بتظهر لما تقف بالماوس. الصور في `assets/img/work-*.jpg`، مقصوصة على محتوى الشاشة بس من غير أي شريط متصفح أو نافذة.

---

## تشغيله محليًا

الموقع ملفات ثابتة، تقدر تفتح `index.html` بالدبل كليك وهو شغال. الأفضل تشغله على سيرفر محلي عشان تحديد البلد يشتغل زي ما هو على النت:

<pre dir="ltr"><code>python3 -m http.server 8000</code></pre>

أو لو عندك Node:

<pre dir="ltr"><code>npx serve .</code></pre>

وبعدين افتح `http://localhost:8000`.

---

## النشر

مفيش build ولا dependencies ولا خطوة تجهيز. الفولدر زي ما هو هو الموقع.

**Vercel:** New Project → اختار الريبو → Framework Preset: `Other` → Build Command: سيبها فاضية → Output Directory: `.` → Deploy.

**Netlify:** إما تسحب الفولدر على `app.netlify.com/drop`، أو تربط الريبو وتخلي Build Command فاضية و Publish directory `.`.

حاجات لازم تتأكد منها:

- فولدر `en/` لازم يترفع مع الـ root، وإلا اللينك الإنجليزي هيبوظ.
- لو الريبو جواه فولدر أب، خلي **Root Directory** في Vercel أو Netlify على الفولدر اللي فيه `index.html`.
- الدومين لسه مش متحدد. الكود فيه `example.com` كعلامة مؤقتة في ٨ أماكن في كل صفحة (canonical و Open Graph و JSON-LD)، وكمان في `sitemap.xml` و `robots.txt`. دي مش لينكات حقيقية، ولازم تتغيّر قبل ما الموقع يبقى لايف: استبدل `example.com` بالدومين الحقيقي في الملفات دي كلها.

---

## التعديل

### الأسعار وبيانات التواصل

كلها في ملف واحد: `assets/js/config.js`. مش محتاج تلمس HTML خالص، والتغيير بيتطبق على العربي والإنجليزي مع بعض.

| المفتاح | إيه ده |
|---|---|
| `prices.landing` | سعر صفحة الهبوط |
| `prices.company` | سعر الموقع التعريفي (٥ صفحات) |
| `prices.store` | سعر المتجر |
| `prices.maintenance` | الصيانة الشهرية |
| `prices.offer` | سعر عرض أول ٣ عملاء |
| `launchOffer.enabled` | `false` بيشيل بلوك العرض من الموقع بالكامل |
| `whatsappNumber` | رقم الواتساب بالصيغة الدولية، من غير + ومن غير مسافات |
| `phone` / `phoneDisplay` / `phoneLocal` | نفس الرقم بأشكاله في اللينكات والزرار والفوتر |
| `email` | الإيميل |
| `currency` | رمز العملة في اللغتين |
| `defaultWhatsappMessage` | الرسالة اللي بتتكتب لوحدها في واتساب |

الأسعار أرقام واحدة للغتين، اللي بيتغير شكل العملة بس.

### الصور

كلها في `assets/img/` بأسماء ومقاسات ثابتة. تبدّل صورة بإنك تحط صورة جديدة بنفس الاسم ونفس المقاس، ومش بتلمس كود:

| الملف | المقاس | فين بيظهر |
|---|---|---|
| `logo.png` | 256x256 | اللوجو في الهيدر والفوتر |
| `logo-128.png` | 128x128 | نسخة أصغر |
| `og-image.png` | 1200x630 | الصورة اللي بتظهر لما اللينك يتشارك |
| `work-store-1.jpg` / `work-store-2.jpg` | 1270x600 | كارت Promtech Store |
| `work-eledara-1.jpg` / `work-eledara-2.jpg` | 1270x600 | كارت eledara |
| `work-market-1.jpg` / `work-market-2.jpg` | 1270x600 | كارت Market |
| `favicon.ico` + `favicon-16/32/48.png` + `icon-192/512.png` | — | أيقونات التاب والموبايل |

### الآراء

سكشن `.reviews` فيه كارتين فاضيين مكتوب فيهم `[ اسم العميل ]`. عشان تحط رأي حقيقي: امسح كلاس `is-empty` من وسم `figure` اللي عليه كلاس `review`، واملا الاسم ونوع النشاط والرأي. نفس الحاجة في `index.html` و `en/index.html`.

ولو لسه مفيش آراء حقيقية، امسح عنصر `reviews` كله من النسختين. أنضف من إنه يفضل فاضي.

### إضافة مشروع رابع

انسخ عنصر `article` كامل اللي عليه كلاس `work-card` في `index.html`، وغيّر الصور والنصوص، واعمل نفس الحاجة في النسخة الإنجليزي. الصور الجديدة تحطها في `assets/img/` بنفس مقاس 1270x600.

---

## شكل الملفات

<pre dir="ltr"><code>.
├── index.html              الصفحة العربية (RTL) وكل نصوصها
├── en/index.html           الصفحة الإنجليزية (LTR)
├── screenshot.png          الصورة اللي فوق في الـ README
├── assets/
│   ├── css/styles.css      كل التصميم، ملف واحد للغتين
│   ├── js/config.js        الأسعار وبيانات التواصل، الملف الوحيد اللي تعدّل منه
│   ├── js/main.js          واتساب، زرار اللغة، القوائم، الحركات
│   ├── fonts/              IBM Plex Sans Arabic + لاتيني، مستضافة محليًا
│   └── img/                اللوجو، الأيقونات، صورة المشاركة، وصور المشاريع
├── site.webmanifest        بيانات الموقع لما يتضاف على شاشة الموبايل
├── robots.txt              تعليمات محركات البحث
└── sitemap.xml             خريطة الموقع</code></pre>

---

## اللي محتاج يتحدد

- **الدومين الحقيقي** بدل `example.com`: ٨ أماكن في كل صفحة، وكمان `sitemap.xml` و `robots.txt`.
- **رأيين عملاء حقيقيين**، أو مسح سكشن الآراء بالكامل.
- **لينك Market** لو هينشر، عشان يتحول من "نسخة محلية" لـ "لايف".
- **الترخيص**: لسه مش محدد. لو الكود هيبقى مفتوح، اختار ترخيص (MIT أو Apache-2.0 مثلاً) وحدده هنا. لو مش مفتوح، اكتب "كل الحقوق محفوظة" وسيب الريبو من غير ملف ترخيص.

---

## التواصل

- واتساب / تليفون: [<bdi>+20 102 187 5669</bdi>](https://wa.me/201021875669)
- إيميل: [ahmed.samaha212@gmail.com](mailto:ahmed.samaha212@gmail.com)
- الإسماعيلية، مصر

</div>

---

## English

**Promtech** designs and builds websites for companies and small businesses in Egypt: landing pages, company sites and online stores. This repository is the source of the Promtech service website itself — hand-written HTML, CSS and JavaScript, with no framework and no build step.

**Two full languages.** Arabic at `/` (RTL) and English at `/en/` (LTR), each a complete page with its own copy, SEO tags and Open Graph data, linked by `hreflang`. A manual language choice is stored in `localStorage` and always wins. Otherwise the browser language decides; if that is not Arabic, the page asks a geo API for the visitor's country (Arabic countries get Arabic) with a 0.9s timeout and falls back to the browser language. The page stays hidden until the language is settled, so there is no flash of the wrong one.

**Work section.** Three real projects, each labelled with its honest status: Promtech Store (live), eledara (Windows desktop app, not online), Market (local build, not published). Each card shows two real screenshots, the second on hover.

**Run it.** Static files, no dependencies:

<pre dir="ltr"><code>python3 -m http.server 8000</code></pre>

Then open `http://localhost:8000`. Opening `index.html` directly also works.

**Deploy it.** Drag the folder into Vercel or Netlify: framework preset `Other`, no build command, output directory `.`. Keep the `en/` folder at the root.

**Edit it.** Prices and contact details all live in `assets/js/config.js` and apply to both languages. Images live in `assets/img/` under fixed names and sizes; replace a file with one of the same name and size and no code changes are needed. Testimonials are the two `.review` figures in each HTML file.

**Before going live.** Replace the `example.com` placeholders (canonical, Open Graph, JSON-LD, `sitemap.xml`, `robots.txt`) with the real domain, and either fill or remove the testimonial slots.

**Licence.** To be chosen by the owner.
