---
title: "নেভিগেশন"
order: 8
anchor: "navigation"
version: "5.2.0"
sourceHash: "459a7662a354"
machine: true
---
<!-- ترجمة آلية للأصل الإنجليزي بـ scripts/translate.mjs. بعد مراجعتها غيّر machine إلى false. -->

সব নেভিগেশন মেথড **1 থেকে শুরু হওয়া নম্বর নেয়, ইনডেক্স নয়**। কোনো কুরআন স্ক্রিন খোলা না থাকা অবস্থায় কল করলে পরবর্তী কুরআন স্ক্রিন সেই অবস্থানে খুলবে।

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
