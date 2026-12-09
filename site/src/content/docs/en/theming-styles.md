---
title: "Theming & Styles"
order: 18
anchor: "theming--styles"
version: "5.2.0"
sourceHash: "235bd132cbad"
---
<!-- مولَّد من README quran_library 5.2.0 بـ scripts/sync-package.mjs — لا تعدّله هنا -->

Every visual surface has its own style class. Each one offers `.defaults(isDark:, context:)`, which derives the style from your `Theme`, and `.copyWith(...)` for selective overrides:

```dart
topBarStyle: QuranTopBarStyle.defaults(isDark: isDark, context: context)
    .copyWith(showTasmeeButton: true),
```

| Style class | `QuranLibraryScreen` parameter | Customizes |
| --- | --- | --- |
| `QuranTopBarStyle` | `topBarStyle` | Top bar, its buttons, and tab labels |
| `IndexTabStyle` | `indexTabStyle` | Surahs / juzʾ index |
| `SearchTabStyle` | `searchTabStyle` | Search tab |
| `BookmarksTabStyle` | `bookmarksTabStyle` | Bookmarks tab |
| `TopBottomQuranStyle` | `topBottomQuranStyle` | Page header and footer (juzʾ, hizb, sajda, page number) |
| `BasmalaStyle` | `basmalaStyle` | Basmala |
| `BannerStyle` | `bannerStyle` | Surah banner (SVG or image) |
| `SurahNameStyle` | `surahNameStyle` | Surah name in the banner |
| `SurahInfoStyle` | `surahInfoStyle` | Surah info bottom sheet |
| `AyahMenuStyle` | `ayahMenuStyle` | Long-press ayah menu (with `customMenuItems`) |
| `TafsirStyle` | `tafsirStyle` | Tafsir sheet and source picker |
| `TajweedMenuStyle` | `tajweedMenuStyle` | Tajweed rules menu |
| `WordInfoBottomSheetStyle` | `wordInfoBottomSheetStyle` | Word-info sheet |
| `AyahAudioStyle` | `ayahStyle` | Ayah audio player |
| `SurahAudioStyle` | `surahStyle` | Surah audio player |
| `AyahDownloadManagerStyle` | `ayahDownloadManagerStyle` | Ayah download manager |
| `DisplayModeBarStyle` | `displayModeBarStyle` | Display-mode bar |
| `QuranTafsirSideStyle` | `quranTafsirSideStyle` | Qur'an + tafsir side panel |
| `AyahTafsirInlineStyle` | `ayahTafsirInlineStyle` | Inline tafsir mode |
| `AutoScrollStyle` | `autoScrollStyle` | Auto-scroll controls |
| `SnackBarStyle` | `snackBarStyle` | Snack bars |
| `DownloadFontsDialogStyle` | `downloadFontsDialogStyle` | Fonts dialog |
| `TasmeeStyle` | via `TasmeeTheme` | Tasmeeʿ UI (see below) |

> **Dynamic page header:** `TopBottomQuranStyle.customChildBuilder(BuildContext, int pageIndex)` lets you build your own top widget for each page.

---
