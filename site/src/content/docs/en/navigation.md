---
title: "Navigation"
order: 8
anchor: "navigation"
version: "5.2.0"
sourceHash: "459a7662a354"
---
<!-- مولَّد من README quran_library 5.2.0 بـ scripts/sync-package.mjs — لا تعدّله هنا -->

All navigation methods take **numbers starting at 1, not indexes**. If you call them while no Qur'an screen is open, the next Qur'an screen opens at that position.

```dart
final quran = QuranLibrary();

quran.jumpToPage(50);                 // page 1–604
quran.jumpToSurah(18);                // surah 1–114
quran.jumpToJoz(30);                  // juzʾ 1–30
quran.jumpToHizb(10);                 // hizb 1–60
quran.jumpToAyah(293, 2140);          // (pageNumber, ayahUniqueNumber): highlights it for 3 seconds
quran.jumpToBookmark(bookmark);       // BookmarkModel

int current = quran.currentPageNumber; // the page currently shown
```

<img src="https://raw.githubusercontent.com/alheekmahlib/thegarlanded/master/Photos/Packages/quran_library/archive_screen.png" width="320"/>

---
