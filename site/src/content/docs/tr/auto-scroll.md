---
title: "Otomatik Kaydırma"
order: 7
anchor: "auto-scroll"
version: "5.2.0"
sourceHash: "ee4723ed103e"
machine: true
---
<!-- ترجمة آلية للأصل الإنجليزي بـ scripts/translate.mjs. بعد مراجعتها غيّر machine إلى false. -->

Mushafı ayarlanabilir bir hızla kaydıran, ele dokunmadan okuma. Kullanıcılar bunu üst çubuktan başlatır. Koddan da kontrol edebilirsiniz:

```dart
final autoScroll = AutoScrollCtrl.instance; // available after QuranLibrary.init()

autoScroll.startAutoScroll(QuranLibrary().currentPageNumber);
autoScroll.togglePause();          // pause / resume
autoScroll.updateSpeed(0.5);       // minimum 0.05
autoScroll.updateStopCondition(AutoScrollStopCondition.nextJuz);
autoScroll.updateTargetPageCount(5); // used with AutoScrollStopCondition.pageCount
autoScroll.stopAutoScroll();
```

`AutoScrollStopCondition` değerleri: `nextHizb`, `nextJuz`, `pageCount`, `manual`.

Kontrolleri `autoScrollStyle: AutoScrollStyle.defaults(isDark: isDark, context: context)` ile özelleştirin.

---
