# خطة موقع quran_library الجديد

> القرار: **المختبر** صفحةً رئيسية، و**التوثيق الحي** لكل التفاصيل. النموذجان المعتمدان في `prototypes-v2/site/a-playground.html` و`prototypes-v2/site/b-docs.html`.
> آخر تحديث: 8 ديسمبر 2026.

## 1. الهدف بجملة واحدة

موقع يعرض صفحة مصحف حية ترسمها `quran_library` نفسها، مع خيارات المكتبة الحقيقية وكود Dart المقابل لها، وتوثيق يُولَّد من README الإصدار المنشور. **لا يُحرَّر أي نص توثيق يدويًا داخل الموقع.**

## 2. كيف تتحرك البيانات

```
مستودع quran_library                         مستودع quran_library_web (هذا)
─────────────────────                        ──────────────────────────────
README.md ─┐                                  scripts/sync-package.mjs
CHANGELOG ─┼─► pub.dev (الإصدار المنشور) ───►   ├─ README  → src/content/docs/en/*.md
pubspec   ─┘         │                         ├─ CHANGELOG → src/content/changelog.md
                     │                         └─ الإصدار  → embed/pubspec.yaml
   نشر إصدار جديد ──► repository_dispatch ───►  scripts/translate.mjs (الأقسام المتغيرة فقط)
                                               flutter build web  → public/embed/v<الإصدار>/
                                               astro build + pagefind → dist/
                                               wrangler pages deploy → quran-library.vexaltech.dev
```

**مصدر الحقيقة هو الإصدار المنشور على pub.dev، لا الفرع `main`.** السبب: `main` اليوم على 5.1.1 بينما المنشور 5.0.1، والوسوم غير منتظمة (يوجد `v5.0.3` فقط). أرشيف pub.dev يحوي README وCHANGELOG كما نُشرا تمامًا، فيتطابق التوثيق والعرض الحي مع ما يثبّته المطوّر. أما `main` فيُبنى منه موقع معاينة منفصل (القسم 9).

## 3. التقنية

| الجزء | الاختيار | لماذا |
|---|---|---|
| الموقع | **Astro** (مولّد صفحات ثابتة) | صفحات HTML حقيقية تفهرسها محركات البحث، ودعم مدمج لـ Markdown وتعدد اللغات وRTL، وJavaScript فقط حيث يلزم (المختبر والهاتف). |
| البحث | **Pagefind** | فهرس ثابت يُبنى مع الموقع، بلا خادم، ويدعم العربية. |
| العرض الحي | تطبيق Flutter ويب من `quran_library` (الموجود في `prototypes-v2/embed`) | المكتبة الحقيقية، لا محاكاة. |
| الاتصال بالعرض | `postMessage` عبر `quran-embed.js` | يعمل الآن في النموذجين. |
| الاستضافة | Cloudflare Pages (المشروع الحالي `quran-library-web`) | الحدود: 20,000 ملف و25MB للملف. العرض الحي: 696 ملفًا وأكبر ملف 15MB. |

**لماذا لا يبقى الموقع كله Flutter:** نص التوثيق في Flutter ويب لا تفهرسه محركات البحث جيدًا، ولا يُحدَّد ويُنسخ بسهولة، ويحمّل نحو 11MB قبل ظهور أي نص. يبقى Flutter حيث يتفوق: رسم المصحف.

## 4. هيكل المستودع بعد التنفيذ

```
quran_library_web/
├─ site/                         مشروع Astro
│  ├─ src/pages/
│  │  ├─ [lang]/index.astro      المختبر (الصفحة الرئيسية)
│  │  ├─ [lang]/docs/[...slug].astro   صفحات التوثيق
│  │  └─ [lang]/changelog.astro
│  ├─ src/content/docs/<lang>/*.md     مولَّدة، لا تُحرَّر يدويًا
│  ├─ src/config/
│  │  ├─ sync.ts                 ربط أقسام README بحالة الهاتف (الملف اليدوي الوحيد للتوثيق)
│  │  ├─ playground.ts           خيارات المختبر ومولّد الكود
│  │  └─ site.ts                 اللغات، الروابط، الإصدار الحالي
│  ├─ src/i18n/ui/<lang>.json    نصوص الواجهة (تُنقل من lib/translations/languages/*.dart)
│  ├─ src/lib/quran-embed.ts     الجسر (من prototypes-v2/site/shared)
│  └─ public/_headers, _redirects
├─ embed/                        تطبيق Flutter (من prototypes-v2/embed)
├─ scripts/
│  ├─ sync-package.mjs           يجلب الإصدار من pub.dev ويقسّم README
│  ├─ translate.mjs              يترجم الأقسام المتغيرة فقط
│  └─ check-sync-map.mjs         يفشل إن اختفى قسم مذكور في sync.ts
├─ i18n/glossary.json            مصطلحات ثابتة لكل لغة (Mushaf، تفسير، QuranLibraryScreen…)
└─ .github/workflows/deploy.yml  سير عمل واحد بدل الاثنين الحاليين
```

يُحفظ الموقع القديم في فرع `legacy-flutter-site` ثم تُحذف ملفاته من `main` (`lib/`، `web/`، `assets/content/`، `pubspec.yaml` الجذري).

## 5. الصفحات والمسارات

| المسار | المحتوى |
|---|---|
| `/` | يحوّل إلى `/ar/` أو لغة المتصفح إن كانت من اللغات التسع |
| `/<lang>/` | **المختبر**: خيارات، جهاز حي (هاتف/لوحي/سطح مكتب)، كود Dart، سجل الأحداث، ثم «البدء في ثلاث خطوات» |
| `/<lang>/docs/` | فهرس التوثيق مع الهاتف الحي |
| `/<lang>/docs/<قسم>/` | قسم واحد من README لكل صفحة (`display-modes`، `navigation`…)، مع الهاتف المتزامن وأزرار Run |
| `/<lang>/changelog/` | من CHANGELOG الإصدار |
| `/embed/v<الإصدار>/` | العرض الحي، بمسار يحمل الإصدار |

اللغات التسع الحالية تبقى: `ar en bn id ur tr ku ms es`. الواجهة RTL تلقائيًا لـ `ar ur ku`.

**قسم واحد لكل صفحة** بدل صفحة واحدة طويلة كما في النموذج: روابط قابلة للمشاركة، وبحث أدق، وتحميل أخف. يبقى التنقل بين الأقسام فوريًا عبر View Transitions في Astro دون إعادة تحميل الهاتف.

## 6. خط التوثيق من README

`scripts/sync-package.mjs`:

1. يقرأ `https://pub.dev/api/packages/quran_library` ← الإصدار الأخير ورابط الأرشيف. (أو إصدارًا محددًا: `--version 5.0.1`.)
2. ينزّل الأرشيف ويستخرج `README.md` و`CHANGELOG.md` و`pubspec.yaml`.
3. يحذف ما قبل `## Features` (الشعارات وروابط اللغات) و`## Table of Contents`.
4. يقسّم عند كل `##` إلى ملف `src/content/docs/en/<slug>.md`، مع رأس فيه: `title`، `order`، `version`، `sourceHash` (بصمة نص القسم).
5. يحوّل الروابط النسبية والصور إلى GitHub، والروابط الداخلية `#bookmarks` إلى `/<lang>/docs/bookmarks/`.
6. يكتب الإصدار في `site/src/config/site.ts` و`embed/pubspec.yaml`.

**أزرار Run** تُكتشف تلقائيًا من الكود كما في النموذج (`jumpToPage(50)`، `setDisplayMode(...)`، `highlightedRangesText`…)، فلا تحتاج صيانة. **الربط القسم ← حالة الهاتف** هو الشيء اليدوي الوحيد، في `sync.ts`، وسكربت `check-sync-map.mjs` يُفشل البناء إن أعادت المكتبة تسمية قسم مذكور فيه، حتى لا ينكسر بصمت.

## 7. الترجمة

- **المصدر الإنجليزي هو الأصل.** لكل لغة ملف لكل قسم في `src/content/docs/<lang>/`، وفي رأسه `sourceHash` للنسخة الإنجليزية التي تُرجم منها.
- `scripts/translate.mjs` يترجم **فقط** الأقسام التي تغيّرت بصمتها، بالترجمة الآلية (مثل Claude API)، مع `i18n/glossary.json` للمصطلحات، ودون لمس كتل الكود وأسماء الأصناف والمعاملات.
- الترجمات تصل **كطلب دمج (PR)** للمراجعة، لا مباشرة إلى الإنتاج. تراجع العربية بنفسك، وبقية اللغات بمن يتطوع أو كما هي.
- قسم لم يُترجم بعد، أو ترجمته أقدم من الأصل: يُعرض بالإنجليزية مع شريط «هذا القسم لم يُترجم بعد إلى العربية».
- نصوص الواجهة (أزرار المختبر، القوائم) في `src/i18n/ui/<lang>.json`، تُنقل مرة واحدة من ملفات `lib/translations/languages/*.dart` الحالية.

## 8. العرض الحي (embed)

ما هو موجود ويعمل: `prototypes-v2/embed/lib/main.dart` يعرض `QuranLibraryScreen` أو `QuranPagesScreen` (عند التمييز)، ويستقبل الأوامر ويرسل الأحداث.

### البروتوكول (يُوثَّق ويُرقَّم بـ `v: 1`)

| من الموقع إلى المكتبة | من المكتبة إلى الموقع |
|---|---|
| `setPage {page}` · `jumpToSurah {surah}` | `ready {page}` |
| `setDark {value}` · `setMode {mode}` · `setTajweed {value}` | `page {page, surahs, juz, hizb}` |
| `setChrome {full\|page}` · `highlight {ranges}` | `ayah {surah, ayah, page, text}` |
| `playAyah {surah, ayah}` · `stopAudio` | `error {message}` (يُضاف) |

### أعمال التقوية قبل الإطلاق

1. **مسار بالإصدار** `/embed/v5.0.1/` مع `Cache-Control: immutable` لكل ملفاته، فلا يحتاج المتصفح إعادة تنزيل محرك Flutter بين الزيارات، ولا تختلط نسختان بعد التحديث.
2. **تحميل مؤجل وصورة بديلة:** يظهر للزائر فورًا صورة ثابتة للصفحة (تُلتقط أثناء البناء)، ويبدأ تحميل Flutter بعد ظهور الصفحة. يحل مشكلة الثواني الأولى الفارغة.
3. **حالة خطأ:** إن لم يصل `ready` خلال 25 ثانية، رسالة واضحة وزر إعادة المحاولة.
4. **تثبيت إصدار Flutter** في `embed/.flutter-version` على الإصدار المختبَر (بُني النموذج بـ 3.50.1؛ سير العمل الحالي على 3.41.9).
5. **إبقاء الالتفافين الحاليين** إلى أن تُصلح المكتبة: ضبط `DISPLAY_MODE` و`last_page` من الرابط قبل التشغيل، وإلغاء التركيز قبل إعادة البناء (القسم 11).
6. اختبار آلي بـ Playwright: يفتح المختبر، يرسل كل أمر، ويتحقق من حدث `page` ومن خلو وحدة التحكم من الأخطاء.

**ما نُفّذ (المرحلة 3):**

- غلاف التحميل في `site/src/lib/quran-embed.ts` و`site/src/styles/embed.css`: صورة ثابتة إن طابق الإعداد الافتراضي، وإلا خلفية ورقية؛ يبدأ تنزيل Flutter بعد حدث `load`؛ رسالة خطأ وزر «أعد المحاولة» بعد 25 ثانية بلا `ready`.
- `scripts/capture-posters.mjs` يلتقط `playground-p50.jpg` و`docs-p1.jpg` إلى `embed/v<الإصدار>/posters/`، ويستدعيه `build-embed.sh` في آخره.
- حُذف service worker: `embed/web/flutter_bootstrap.js` يستدعي `_flutter.loader.load()` فقط، لأن المسار ذو الإصدار يكفي للتخزين.
- `embed/.flutter-version` = 3.50.1، و`build-embed.sh` ينبّه إن اختلف Flutter المثبّت.
- `scripts/static-server.mjs` لمعاينة الموقع المبني واختباراته، لأن `astro preview` يتجاهل إضافات Vite ويرسل ملفات ‎.gz مع `Content-Encoding` فتتعطل المكتبة.
- `npm run test:e2e` (في `site/`): 10 اختبارات Playwright للمختبر والتوثيق والبحث والجوال وحالة الخطأ والأداء. الأخطاء المسموح بها محصورة في Null check المعروف (القسم 11، البند 1).
- القياس على 4G (Fast 4G، بلا ذاكرة مؤقتة): أول محتوى مرئي ≈ 0.5 ث في المختبر والتوثيق، والصورة الثابتة تظهر خلال أقل من ثانية.
- إصلاح في `embed/lib/main.dart`: أمر `setPage` أثناء إعادة البناء كانت تلغيه العودة إلى الصفحة القديمة؛ صار يحدّث الصفحة المستعادة.

## 9. كيف يُحدَّث الموقع بسهولة

### الحالات الشائعة

| تريد أن… | تفعل | ما يحدث تلقائيًا |
|---|---|---|
| تعدّل شرحًا في التوثيق | تعدّل README في مستودع المكتبة | يظهر على موقع المعاينة فورًا، وعلى الموقع الرئيسي مع النشر التالي على pub.dev |
| تنشر إصدارًا جديدًا | `dart pub publish` كالمعتاد | مستودع المكتبة يرسل `repository_dispatch` ← الموقع: يرفع الإصدار، يسحب README، يبني العرض الحي بالإصدار الجديد، يفتح PR الترجمة، وينشر |
| تضيف قسمًا جديدًا في README | `## عنوان` جديد | صفحة جديدة وعنصر في القائمة. (اختياري: سطر في `sync.ts` ليتحرك الهاتف معه) |
| تضيف خيارًا للمختبر | سطر في `playground.ts` (الاسم، الأمر، سطر الكود) | يظهر الخيار ويُولَّد كوده |
| تعدّل التصميم | PR عادي على هذا المستودع | Cloudflare يبني معاينة لكل PR برابط مستقل |

### القنوات الثلاث

- **الإنتاج** `quran-library.vexaltech.dev`: آخر إصدار على pub.dev.
- **المعاينة** `next.quran-library-web.pages.dev`: من `main` في مستودع المكتبة، تُبنى عند كل دفع إلى README. ترى فيها التوثيق قبل النشر.
- **معاينة كل PR** في هذا المستودع.

### صمّامات أمان

- مهمة ليلية تقارن إصدار pub.dev بالإصدار المنشور على الموقع، وتعيد البناء إن اختلفا (لو فشل `repository_dispatch`).
- تشغيل يدوي من تبويب Actions مع حقل اختياري لإصدار محدد.

## 10. سير العمل في CI

ملف واحد `.github/workflows/deploy.yml` يحل محل `deploy_cloudflare_pages.yml` و`deploy_pages.yml`:

| المهمة | تعمل على | الخطوات |
|---|---|---|
| `sync` | Node | `sync-package.mjs` ← `check-sync-map.mjs` |
| `embed` | Flutter (مع تخزين مؤقت حسب الإصدار) | `flutter build web --release --base-href /embed/v$VER/` ← لا يُعاد البناء إن لم يتغير الإصدار |
| `site` | Node | `astro build` ← `pagefind` ← دمج ناتج embed |
| `deploy` | wrangler | `pages deploy dist --project-name=quran-library-web --branch=<main\|next>` |
| `translate` | Node (عند تغيّر البصمات فقط) | `translate.mjs` ← فتح PR |

المشغّلات: `push` إلى `main`، و`repository_dispatch` بنوعيه (`library-release`، `library-readme`)، و`schedule` ليلي، و`workflow_dispatch`.

الأسرار: `CLOUDFLARE_API_TOKEN` و`CLOUDFLARE_ACCOUNT_ID` (موجودان)، و`TRANSLATION_API_KEY` (جديد). وفي مستودع المكتبة: `SITE_DISPATCH_TOKEN` (رمز دقيق الصلاحيات على `quran_library_web` بصلاحية Contents: read & write).

## 11. ما يلزم في مستودع quran_library

1. **إصلاح خلل التركيز** في ثلاثة مواضع: `lib/src/pages/quran_library_screen.dart:447` و`quran_pages_screen.dart:328` و`surah_display_screen.dart:321`. الكود يقرأ `pf?.context?.widget` بعد كل إطار، فيرمي Null check في كل إطار إذا أُعيد بناء الشاشة والتركيز على عنصر أُزيل. الحل: التحقق من `pf?.context?.mounted == true` قبل قراءة `widget`. ويتصل به أمر ثانٍ: كل الشاشات تطلب التركيز على عقدة واحدة مشتركة في المتحكم (`quranCtrl.state.quranPageRLFocusNode`)، فعند الانتقال من `QuranLibraryScreen` إلى `QuranPagesScreen` تطلب الشاشة الجديدة التركيز على عقدة ما زالت مرتبطة بالشاشة المحذوفة، فيُرمى الخطأ مرة واحدة. الحل: عقدة تركيز لكل شاشة، أو التحقق من `node.context?.mounted` قبل طلب التركيز.
2. **تجمّد الصفحة عند تشغيل سورة طويلة على الويب:** `playAyah(playSingleAyah: false)` يبني على الويب قائمة تشغيل بكل آيات السورة دفعة واحدة (286 مصدرًا للبقرة، 7 للفاتحة)، فتتوقف الصفحة. المختبر يستخدم `playSingleAyah: true` إلى أن تُبنى القائمة تدريجيًا.
3. **تصحيح التوثيق:** README يصف `onPageChanged` بأنه `Function(int pageNumber)`، والفعلي أنه يمرّر فهرسًا يبدأ من صفر (الصفحة 50 تصل 49).
4. **واجهة عامة للتجويد:** `QuranLibrary().setTajweedEnabled(bool)` بدل `QuranCtrl.instance.state.isTajweedEnabled.value`، لأن المختبر سيعرض هذا السطر للمطوّرين ليُنسخ.
5. **احترام النمط المطلوب برمجيًا عند الفتح:** معامل `initialDisplayMode` يتقدّم على المحفوظ في GetStorage، فيُلغى الالتفاف الأول في القسم 8.
6. **سير عمل** `.github/workflows/notify-site.yml`: عند `release` أو دفع يغيّر `README.md`، يرسل `repository_dispatch` إلى هذا المستودع.
7. **تحديث روابط اللغات في README** من `alheekmahlib.github.io/quran_library_web/#/ar` إلى `quran-library.vexaltech.dev/ar/docs/`.

## 12. الروابط القديمة

- الموقع الحالي يستخدم مسارات بعلامة `#`: `/#/ar` و`/#/ar/section/<id>` و`/#/ar/admin`. هذه لا يراها الخادم، فيعالجها سطر JavaScript في `/`: `#/ar` ← `/ar/`، و`#/ar/section/x` ← `/ar/docs/`.
- نشر GitHub Pages (`alheekmahlib.github.io/quran_library_web/`) يُستبدل بصفحة تحويل واحدة إلى النطاق الرئيسي مع الحفاظ على اللغة، لأن README المنشور على pub.dev يشير إليه حتى يصدر إصدار جديد.
- صفحة الإدارة (`/admin`) تُلغى: المحتوى صار من README.

## 13. المراحل

| # | المرحلة | الناتج | يُعتبر منتهيًا حين |
|---|---|---|---|
| 0 | التجهيز | فرع `legacy-flutter-site`، نقل `embed/`، هيكل Astro فارغ | `astro build` ينجح ويُنشر على معاينة |
| 1 | المختبر | الصفحة الرئيسية بالعربية والإنجليزية من النموذج A، `playground.ts`، رموز التصميم | كل خيار يغيّر العرض ويولّد كودًا يُبنى فعلًا في تطبيق تجريبي |
| 2 | التوثيق الحي | `sync-package.mjs`، صفحات الأقسام، الهاتف المتزامن، Run، البحث، سجل التغييرات | كل أقسام README 5.0.1 ظاهرة، والبحث يجد `jumpToSurah` |
| 3 ✅ | تقوية العرض الحي | مسار بالإصدار، صورة بديلة، حالة خطأ، اختبار Playwright | أول محتوى مرئي خلال ثانيتين على 4G، وصفر أخطاء في وحدة التحكم |
| 4 | اللغات | `translate.mjs`، المسرد، نصوص الواجهة للغات التسع | العربية مراجعة كاملة، والبقية مترجمة آليًا مع شريط التنبيه |
| 5 | النشر والتحويلات | `deploy.yml`، القنوات الثلاث، تحويل الروابط القديمة، صفحة GitHub Pages | نشر إصدار تجريبي من المكتبة يحدّث الموقع دون أي تدخل |
| 6 | مستودع المكتبة | طلبات الدمج للبنود 1–7 في القسم 11 | الالتفافان في embed محذوفان، والروابط في README جديدة |

المرحلتان 4 و6 مستقلتان عن غيرهما ويمكن العمل عليهما بالتوازي بعد المرحلة 2.

## 14. قرارات تحتاج تأكيدك

1. **اللغة الافتراضية** عند فتح `/`: العربية (كالموقع الحالي) أم لغة المتصفح؟ الخطة تفترض: لغة المتصفح إن كانت من التسع، وإلا العربية.
2. **الترجمة الآلية مع مراجعة** للغات غير العربية، أم الاكتفاء بالعربية والإنجليزية في البداية؟
3. **الإنتاج يتبع pub.dev** و`main` للمعاينة فقط: موافق؟
4. **إلغاء صفحة الإدارة** ونشر GitHub Pages المستقل: موافق؟
