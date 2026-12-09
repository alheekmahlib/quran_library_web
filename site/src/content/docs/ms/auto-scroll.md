---
title: "Tatal Automatik"
order: 7
anchor: "auto-scroll"
version: "5.2.0"
sourceHash: "ee4723ed103e"
machine: true
---
<!-- ترجمة آلية للأصل الإنجليزي بـ scripts/translate.mjs. بعد مراجعتها غيّر machine إلى false. -->

Bacaan tanpa sentuhan yang menatal Mushaf pada kelajuan boleh laras. Pengguna memulakannya dari bar atas. Anda juga boleh mengawalnya dari kod:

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

Suaikan kawalannya dengan `autoScrollStyle: AutoScrollStyle.defaults(isDark: isDark, context: context)`.

---
