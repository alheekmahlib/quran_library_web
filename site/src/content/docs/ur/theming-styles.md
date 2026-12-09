---
title: "تھیمنگ اور اسٹائلز"
order: 18
anchor: "theming--styles"
version: "5.2.0"
sourceHash: "235bd132cbad"
machine: true
---
<!-- ترجمة آلية للأصل الإنجليزي بـ scripts/translate.mjs. بعد مراجعتها غيّر machine إلى false. -->

ہر بصری حصے کی اپنی اسٹائل کلاس ہے۔ ہر کلاس `.defaults(isDark:, context:)` فراہم کرتی ہے، جو آپ کی `Theme` سے اسٹائل اخذ کرتا ہے، اور منتخب تبدیلیوں کے لیے `.copyWith(...)`:

```dart
topBarStyle: QuranTopBarStyle.defaults(isDark: isDark, context: context)
    .copyWith(showTasmeeButton: true),
```

| اسٹائل کلاس | `QuranLibraryScreen` کا پیرامیٹر | کیا حسبِ ضرورت بناتی ہے |
| --- | --- | --- |
| `QuranTopBarStyle` | `topBarStyle` | اوپری بار، اس کے بٹن اور ٹیبز کے لیبل |
| `IndexTabStyle` | `indexTabStyle` | سورتوں / پاروں کی فہرست |
| `SearchTabStyle` | `searchTabStyle` | تلاش کا ٹیب |
| `BookmarksTabStyle` | `bookmarksTabStyle` | بک مارکس کا ٹیب |
| `TopBottomQuranStyle` | `topBottomQuranStyle` | صفحے کا ہیڈر اور فوٹر (پارہ، حزب، سجدہ، صفحہ نمبر) |
| `BasmalaStyle` | `basmalaStyle` | بسملہ |
| `BannerStyle` | `bannerStyle` | سورت کا بینر (SVG یا تصویر) |
| `SurahNameStyle` | `surahNameStyle` | بینر میں سورت کا نام |
| `SurahInfoStyle` | `surahInfoStyle` | سورت کی معلومات کی نیچے کی شیٹ |
| `AyahMenuStyle` | `ayahMenuStyle` | دیر تک دبانے پر آیت کا مینو (`customMenuItems` کے ساتھ) |
| `TafsirStyle` | `tafsirStyle` | تفسیر کی شیٹ اور ذریعہ منتخب کرنا |
| `TajweedMenuStyle` | `tajweedMenuStyle` | تجوید کے احکام کا مینو |
| `WordInfoBottomSheetStyle` | `wordInfoBottomSheetStyle` | لفظ کی معلومات کی شیٹ |
| `AyahAudioStyle` | `ayahStyle` | آیات کا آڈیو پلیئر |
| `SurahAudioStyle` | `surahStyle` | سورت کا آڈیو پلیئر |
| `AyahDownloadManagerStyle` | `ayahDownloadManagerStyle` | آیات کا ڈاؤن لوڈ مینیجر |
| `DisplayModeBarStyle` | `displayModeBarStyle` | ڈسپلے موڈ بار |
| `QuranTafsirSideStyle` | `quranTafsirSideStyle` | قرآن کے ساتھ تفسیر کا سائیڈ پینل |
| `AyahTafsirInlineStyle` | `ayahTafsirInlineStyle` | آیت کے ساتھ تفسیر کا موڈ |
| `AutoScrollStyle` | `autoScrollStyle` | خودکار اسکرول کے کنٹرولز |
| `SnackBarStyle` | `snackBarStyle` | اسنیک بارز |
| `DownloadFontsDialogStyle` | `downloadFontsDialogStyle` | فونٹس کا ڈائیلاگ |
| `TasmeeStyle` | `TasmeeTheme` کے ذریعے | تسمیع کا انٹرفیس (نیچے دیکھیں) |

> **متحرک صفحہ ہیڈر:** `TopBottomQuranStyle.customChildBuilder(BuildContext, int pageIndex)` آپ کو ہر صفحے کے لیے اپنا اوپری ویجٹ بنانے دیتا ہے۔

---
