---
title: "Tema & Gaya"
order: 18
anchor: "theming--styles"
version: "5.2.0"
sourceHash: "235bd132cbad"
machine: true
---
<!-- ترجمة آلية للأصل الإنجليزي بـ scripts/translate.mjs. بعد مراجعتها غيّر machine إلى false. -->

Setiap permukaan visual memiliki kelas gayanya sendiri. Masing-masing menyediakan `.defaults(isDark:, context:)`, yang menurunkan gaya dari `Theme` Anda, dan `.copyWith(...)` untuk penggantian selektif:

```dart
topBarStyle: QuranTopBarStyle.defaults(isDark: isDark, context: context)
    .copyWith(showTasmeeButton: true),
```

| Kelas gaya | Parameter `QuranLibraryScreen` | Menyesuaikan |
| --- | --- | --- |
| `QuranTopBarStyle` | `topBarStyle` | Bilah atas, tombol-tombolnya, dan label tab |
| `IndexTabStyle` | `indexTabStyle` | Indeks surah / juz |
| `SearchTabStyle` | `searchTabStyle` | Tab pencarian |
| `BookmarksTabStyle` | `bookmarksTabStyle` | Tab penanda |
| `TopBottomQuranStyle` | `topBottomQuranStyle` | Kepala dan kaki halaman (juz, hizb, sajdah, nomor halaman) |
| `BasmalaStyle` | `basmalaStyle` | Basmalah |
| `BannerStyle` | `bannerStyle` | Banner surah (SVG atau gambar) |
| `SurahNameStyle` | `surahNameStyle` | Nama surah di banner |
| `SurahInfoStyle` | `surahInfoStyle` | Bottom sheet info surah |
| `AyahMenuStyle` | `ayahMenuStyle` | Menu ayat saat tekan lama (dengan `customMenuItems`) |
| `TafsirStyle` | `tafsirStyle` | Lembar tafsir dan pemilih sumber |
| `TajweedMenuStyle` | `tajweedMenuStyle` | Menu hukum tajwid |
| `WordInfoBottomSheetStyle` | `wordInfoBottomSheetStyle` | Lembar info kata |
| `AyahAudioStyle` | `ayahStyle` | Pemutar audio ayat |
| `SurahAudioStyle` | `surahStyle` | Pemutar audio surah |
| `AyahDownloadManagerStyle` | `ayahDownloadManagerStyle` | Pengelola unduhan ayat |
| `DisplayModeBarStyle` | `displayModeBarStyle` | Bilah mode tampilan |
| `QuranTafsirSideStyle` | `quranTafsirSideStyle` | Al-Qur'an dengan panel tafsir di samping |
| `AyahTafsirInlineStyle` | `ayahTafsirInlineStyle` | Mode tafsir di bawah ayat |
| `AutoScrollStyle` | `autoScrollStyle` | Kontrol gulir otomatis |
| `SnackBarStyle` | `snackBarStyle` | Snack bar |
| `DownloadFontsDialogStyle` | `downloadFontsDialogStyle` | Dialog font |
| `TasmeeStyle` | melalui `TasmeeTheme` | Antarmuka Tasmeeʿ (lihat di bawah) |

> **Kepala halaman dinamis:** `TopBottomQuranStyle.customChildBuilder(BuildContext, int pageIndex)` memungkinkan Anda membuat widget atas sendiri untuk setiap halaman.

---
