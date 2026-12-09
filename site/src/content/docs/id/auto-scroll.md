---
title: "Gulir Otomatis"
order: 7
anchor: "auto-scroll"
version: "5.2.0"
sourceHash: "ee4723ed103e"
machine: true
---
<!-- ترجمة آلية للأصل الإنجليزي بـ scripts/translate.mjs. بعد مراجعتها غيّر machine إلى false. -->

Membaca tanpa menyentuh layar dengan menggulir Mushaf pada kecepatan yang dapat diatur. Pengguna memulainya dari bilah atas. Anda juga dapat mengendalikannya dari kode:

```dart
final autoScroll = AutoScrollCtrl.instance; // available after QuranLibrary.init()

autoScroll.startAutoScroll(QuranLibrary().currentPageNumber);
autoScroll.togglePause();          // pause / resume
autoScroll.updateSpeed(0.5);       // minimum 0.05
autoScroll.updateStopCondition(AutoScrollStopCondition.nextJuz);
autoScroll.updateTargetPageCount(5); // used with AutoScrollStopCondition.pageCount
autoScroll.stopAutoScroll();
```

Nilai `AutoScrollStopCondition`: `nextHizb`, `nextJuz`, `pageCount`, `manual`.

Sesuaikan kontrolnya dengan `autoScrollStyle: AutoScrollStyle.defaults(isDark: isDark, context: context)`.

---
