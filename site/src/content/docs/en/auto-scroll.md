---
title: "Auto-Scroll"
order: 7
anchor: "auto-scroll"
version: "5.2.0"
sourceHash: "ee4723ed103e"
---
<!-- مولَّد من README quran_library 5.2.0 بـ scripts/sync-package.mjs — لا تعدّله هنا -->

Hands-free reading that scrolls the Mushaf at an adjustable speed. Users start it from the top bar. You can also control it from code:

```dart
final autoScroll = AutoScrollCtrl.instance; // available after QuranLibrary.init()

autoScroll.startAutoScroll(QuranLibrary().currentPageNumber);
autoScroll.togglePause();          // pause / resume
autoScroll.updateSpeed(0.5);       // minimum 0.05
autoScroll.updateStopCondition(AutoScrollStopCondition.nextJuz);
autoScroll.updateTargetPageCount(5); // used with AutoScrollStopCondition.pageCount
autoScroll.stopAutoScroll();
```

`AutoScrollStopCondition` values: `nextHizb`, `nextJuz`, `pageCount`, `manual`.

Customize the controls with `autoScrollStyle: AutoScrollStyle.defaults(isDark: isDark, context: context)`.

---
