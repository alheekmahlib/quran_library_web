---
title: "Riwayat"
order: 7
anchor: "riwayat"
version: "6.0.3"
sourceHash: "ae58b7dc50df"
---
<!-- مولَّد من README quran_library 6.0.3 بـ scripts/sync-package.mjs — لا تعدّله هنا -->

| Riwayah | `QuranRecitation` | Ayahs | Download | Banner color |
| --- | --- | --- | --- | --- |
| Hafs ʿan ʿĀṣim (default) | `hafsMushafTajweed` | 6236 | Bundled | Theme's primary color |
| Warsh ʿan Nāfiʿ | `warsh` | 6214 | About 60 MB | Blue |
| Qālūn ʿan Nāfiʿ | `qalun` | 6214 | About 77 MB | Red |
| Shuʿbah ʿan ʿĀṣim | `shubah` | 6236 | About 72 MB | Purple |
| Al-Dūrī ʿan Abī ʿAmr | `douri` | 6218 | About 70 MB | Ochre |

Each one is a full printed Mushaf of 604 pages. Users download a riwayah once with its button in the font picker, or you do it from code:

```dart
final ctrl = QuranCtrl.instance;
await ctrl.downloadRecitation(QuranRecitation.warsh);  // resumes if interrupted
await ctrl.selectRecitation(QuranRecitation.warsh);    // needs the download
ctrl.cancelRecitationDownload();
await ctrl.deleteRecitation(QuranRecitation.warsh);    // back to Hafs if shown

ctrl.state.recitationDownloadProgress;                 // RxDouble, 0.0-1.0
RiwayahFilesService.baseUrl = 'https://…/riwayat';     // your own server
```

Choosing a riwayah changes the whole Mushaf: text, page lines, ayah numbers and reciters. Things to know:

- **Ayah numbers follow the riwayah.** The counts differ, so `ayahUQNumber` is not always the Hafs number. `AyahModel.hafsFirstUQ`/`hafsLastUQ` give the matching Hafs ayahs and `QuranCtrl.getAyahByHafsUq` goes the other way. Tafsir, translations and saved bookmarks are matched for you.
- **Reciters are per riwayah.** They are listed in [Reciters](../audio-playback/#reciters).
- **Each riwayah has its own surah banner color,** so users can tell which one is open. `BannerStyle.svgBannerColor` replaces them all, and `QuranCtrl.instance.currentRecitation.bannerColor` gives the current one.
- **The pages of Qālūn, Shuʿbah and al-Dūrī are drawings,** because the King Fahd Complex has no page fonts for them. Selection, bookmarks, colors and dark mode work as on the other pages. Zoomed pages, single ayahs and tafsir show the real text in the Complex's font for that riwayah.
- **Hafs only:** Tajweed colors and rules, the ten qirāʾāt tab, word info and Tasmeeʿ are hidden for other riwayat.

---
