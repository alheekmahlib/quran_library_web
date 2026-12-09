---
title: "ڕووکار و ستایلەکان"
order: 18
anchor: "theming--styles"
version: "5.2.0"
sourceHash: "235bd132cbad"
machine: true
---
<!-- ترجمة آلية للأصل الإنجليزي بـ scripts/translate.mjs. بعد مراجعتها غيّر machine إلى false. -->

هەر بەشێکی بینراو پۆلی ستایلی تایبەتی خۆی هەیە. هەر یەکێکیان `.defaults(isDark:, context:)` دابین دەکات کە ستایل لە `Theme`ـەکەتەوە وەردەگرێت، و `.copyWith(...)` بۆ گۆڕینی بەشە دیاریکراوەکان:

```dart
topBarStyle: QuranTopBarStyle.defaults(isDark: isDark, context: context)
    .copyWith(showTasmeeButton: true),
```

| پۆلی ستایل | پارامیتەری `QuranLibraryScreen` | چی تایبەت دەکات |
| --- | --- | --- |
| `QuranTopBarStyle` | `topBarStyle` | شریتی سەرەوە، دوگمەکانی و ناونیشانی تابەکان |
| `IndexTabStyle` | `indexTabStyle` | پێڕستی سوورەت / جوزء |
| `SearchTabStyle` | `searchTabStyle` | تابی گەڕان |
| `BookmarksTabStyle` | `bookmarksTabStyle` | تابی نیشانەکان |
| `TopBottomQuranStyle` | `topBottomQuranStyle` | سەردێڕ و ژێردێڕی لاپەڕە (جوزء، حیزب، سەجدە، ژمارەی لاپەڕە) |
| `BasmalaStyle` | `basmalaStyle` | بیسمیللا |
| `BannerStyle` | `bannerStyle` | بانەری سوورەت (SVG یان وێنە) |
| `SurahNameStyle` | `surahNameStyle` | ناوی سوورەت لە بانەرەکەدا |
| `SurahInfoStyle` | `surahInfoStyle` | پەڕەی خوارەوەی زانیاریی سوورەت |
| `AyahMenuStyle` | `ayahMenuStyle` | لیستی ئایەت بە پەنجەداگرتنی درێژ (لەگەڵ `customMenuItems`) |
| `TafsirStyle` | `tafsirStyle` | پەڕەی تەفسیر و هەڵبژێری سەرچاوە |
| `TajweedMenuStyle` | `tajweedMenuStyle` | لیستی حوکمەکانی تەجوید |
| `WordInfoBottomSheetStyle` | `wordInfoBottomSheetStyle` | پەڕەی زانیاریی وشە |
| `AyahAudioStyle` | `ayahStyle` | لێدەری دەنگی ئایەت |
| `SurahAudioStyle` | `surahStyle` | لێدەری دەنگی سوورەت |
| `AyahDownloadManagerStyle` | `ayahDownloadManagerStyle` | بەڕێوەبەری داگرتنی ئایەتەکان |
| `DisplayModeBarStyle` | `displayModeBarStyle` | شریتی شێوازی پیشاندان |
| `QuranTafsirSideStyle` | `quranTafsirSideStyle` | قورئان لەگەڵ پانێڵی تەفسیر لە لاتەنیشت |
| `AyahTafsirInlineStyle` | `ayahTafsirInlineStyle` | شێوازی تەفسیر لە ژێر ئایەت |
| `AutoScrollStyle` | `autoScrollStyle` | کۆنترۆڵەکانی خشاندنی خۆکار |
| `SnackBarStyle` | `snackBarStyle` | پەیامە کورتەکان (snack bar) |
| `DownloadFontsDialogStyle` | `downloadFontsDialogStyle` | پەنجەرەی فۆنت |
| `TasmeeStyle` | لە ڕێگەی `TasmeeTheme` | ڕووکاری تەسمیع (بڕوانە خوارەوە) |

> **سەردێڕی جووڵاوی لاپەڕە:** `TopBottomQuranStyle.customChildBuilder(BuildContext, int pageIndex)` ڕێگەت پێدەدات بۆ هەر لاپەڕەیەک ویجێتی سەرەوەی خۆت دروست بکەیت.

---
