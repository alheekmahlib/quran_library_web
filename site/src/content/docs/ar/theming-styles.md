---
title: "السمات والتنسيقات"
order: 18
anchor: "theming--styles"
version: "5.2.0"
sourceHash: "235bd132cbad"
machine: true
---
<!-- ترجمة آلية للأصل الإنجليزي بـ scripts/translate.mjs. بعد مراجعتها غيّر machine إلى false. -->

لكل واجهة مرئية فئة تنسيق خاصة بها. وكل فئة توفر `.defaults(isDark:, context:)` التي تشتق التنسيق من `Theme` في تطبيقك، و`.copyWith(...)` لتغيير ما تريد فقط:

```dart
topBarStyle: QuranTopBarStyle.defaults(isDark: isDark, context: context)
    .copyWith(showTasmeeButton: true),
```

| فئة التنسيق | معامل `QuranLibraryScreen` | ما تخصّصه |
| --- | --- | --- |
| `QuranTopBarStyle` | `topBarStyle` | الشريط العلوي وأزراره وتسميات التبويبات |
| `IndexTabStyle` | `indexTabStyle` | فهرس السور / الأجزاء |
| `SearchTabStyle` | `searchTabStyle` | تبويب البحث |
| `BookmarksTabStyle` | `bookmarksTabStyle` | تبويب العلامات المرجعية |
| `TopBottomQuranStyle` | `topBottomQuranStyle` | رأس الصفحة وتذييلها (الجزء والحزب والسجدة ورقم الصفحة) |
| `BasmalaStyle` | `basmalaStyle` | البسملة |
| `BannerStyle` | `bannerStyle` | شريط اسم السورة (SVG أو صورة) |
| `SurahNameStyle` | `surahNameStyle` | اسم السورة في الشريط |
| `SurahInfoStyle` | `surahInfoStyle` | لوحة معلومات السورة السفلية |
| `AyahMenuStyle` | `ayahMenuStyle` | قائمة الآية عند الضغط المطوّل (مع `customMenuItems`) |
| `TafsirStyle` | `tafsirStyle` | لوحة التفسير واختيار المصدر |
| `TajweedMenuStyle` | `tajweedMenuStyle` | قائمة أحكام التجويد |
| `WordInfoBottomSheetStyle` | `wordInfoBottomSheetStyle` | لوحة معلومات الكلمة |
| `AyahAudioStyle` | `ayahStyle` | مشغّل صوت الآيات |
| `SurahAudioStyle` | `surahStyle` | مشغّل صوت السور |
| `AyahDownloadManagerStyle` | `ayahDownloadManagerStyle` | إدارة تنزيل الآيات |
| `DisplayModeBarStyle` | `displayModeBarStyle` | شريط أنماط العرض |
| `QuranTafsirSideStyle` | `quranTafsirSideStyle` | القرآن مع لوحة التفسير الجانبية |
| `AyahTafsirInlineStyle` | `ayahTafsirInlineStyle` | نمط التفسير تحت الآية |
| `AutoScrollStyle` | `autoScrollStyle` | أدوات التحكم في التمرير التلقائي |
| `SnackBarStyle` | `snackBarStyle` | الرسائل المنبثقة |
| `DownloadFontsDialogStyle` | `downloadFontsDialogStyle` | نافذة الخطوط |
| `TasmeeStyle` | عبر `TasmeeTheme` | واجهة التسميع (انظر أدناه) |

> **رأس صفحة ديناميكي:** يتيح لك `TopBottomQuranStyle.customChildBuilder(BuildContext, int pageIndex)` بناء ويدجت علوي خاص بك لكل صفحة.

---
