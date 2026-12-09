---
title: "Navegación"
order: 8
anchor: "navigation"
version: "5.2.0"
sourceHash: "459a7662a354"
machine: true
---
<!-- ترجمة آلية للأصل الإنجليزي بـ scripts/translate.mjs. بعد مراجعتها غيّر machine إلى false. -->

Todos los métodos de navegación reciben **números que empiezan en 1, no índices**. Si los llamas sin ninguna pantalla del Corán abierta, la siguiente pantalla del Corán se abre en esa posición.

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
