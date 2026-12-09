---
title: "Tema & Gaya"
order: 18
anchor: "theming--styles"
version: "5.2.0"
sourceHash: "235bd132cbad"
machine: true
---
<!-- ترجمة آلية للأصل الإنجليزي بـ scripts/translate.mjs. بعد مراجعتها غيّر machine إلى false. -->

Setiap permukaan visual mempunyai kelas gayanya sendiri. Setiap satu menawarkan `.defaults(isDark:, context:)`, yang menerbitkan gaya daripada `Theme` anda, dan `.copyWith(...)` untuk penggantian terpilih:

```dart
topBarStyle: QuranTopBarStyle.defaults(isDark: isDark, context: context)
    .copyWith(showTasmeeButton: true),
```

| Kelas gaya | Parameter `QuranLibraryScreen` | Menyesuaikan |
| --- | --- | --- |
| `QuranTopBarStyle` | `topBarStyle` | Bar atas, butang-butangnya dan label tab |
| `IndexTabStyle` | `indexTabStyle` | Indeks surah / juzuk |
| `SearchTabStyle` | `searchTabStyle` | Tab carian |
| `BookmarksTabStyle` | `bookmarksTabStyle` | Tab penanda buku |
| `TopBottomQuranStyle` | `topBottomQuranStyle` | Pengepala dan pengaki halaman (juzuk, hizb, sajdah, nombor halaman) |
| `BasmalaStyle` | `basmalaStyle` | Basmalah |
| `BannerStyle` | `bannerStyle` | Sepanduk surah (SVG atau imej) |
| `SurahNameStyle` | `surahNameStyle` | Nama surah dalam sepanduk |
| `SurahInfoStyle` | `surahInfoStyle` | Helaian bawah maklumat surah |
| `AyahMenuStyle` | `ayahMenuStyle` | Menu ayat tekan lama (dengan `customMenuItems`) |
| `TafsirStyle` | `tafsirStyle` | Helaian tafsir dan pemilih sumber |
| `TajweedMenuStyle` | `tajweedMenuStyle` | Menu hukum tajwid |
| `WordInfoBottomSheetStyle` | `wordInfoBottomSheetStyle` | Helaian maklumat perkataan |
| `AyahAudioStyle` | `ayahStyle` | Pemain audio ayat |
| `SurahAudioStyle` | `surahStyle` | Pemain audio surah |
| `AyahDownloadManagerStyle` | `ayahDownloadManagerStyle` | Pengurus muat turun ayat |
| `DisplayModeBarStyle` | `displayModeBarStyle` | Bar mod paparan |
| `QuranTafsirSideStyle` | `quranTafsirSideStyle` | Al-Quran dengan panel tafsir di sisi |
| `AyahTafsirInlineStyle` | `ayahTafsirInlineStyle` | Mod tafsir sebaris |
| `AutoScrollStyle` | `autoScrollStyle` | Kawalan tatal automatik |
| `SnackBarStyle` | `snackBarStyle` | Snack bar |
| `DownloadFontsDialogStyle` | `downloadFontsDialogStyle` | Dialog fon |
| `TasmeeStyle` | melalui `TasmeeTheme` | Antara muka Tasmeeʿ (lihat di bawah) |

> **Pengepala halaman dinamik:** `TopBottomQuranStyle.customChildBuilder(BuildContext, int pageIndex)` membolehkan anda membina widget atas anda sendiri untuk setiap halaman.

---
