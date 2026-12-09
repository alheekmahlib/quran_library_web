---
title: "Desplazamiento automático"
order: 7
anchor: "auto-scroll"
version: "5.2.0"
sourceHash: "ee4723ed103e"
machine: true
---
<!-- ترجمة آلية للأصل الإنجليزي بـ scripts/translate.mjs. بعد مراجعتها غيّر machine إلى false. -->

Lectura sin manos que desplaza el Mushaf a una velocidad ajustable. Los usuarios lo inician desde la barra superior. También puedes controlarlo desde el código:

```dart
final autoScroll = AutoScrollCtrl.instance; // available after QuranLibrary.init()

autoScroll.startAutoScroll(QuranLibrary().currentPageNumber);
autoScroll.togglePause();          // pause / resume
autoScroll.updateSpeed(0.5);       // minimum 0.05
autoScroll.updateStopCondition(AutoScrollStopCondition.nextJuz);
autoScroll.updateTargetPageCount(5); // used with AutoScrollStopCondition.pageCount
autoScroll.stopAutoScroll();
```

Valores de `AutoScrollStopCondition`: `nextHizb`, `nextJuz`, `pageCount`, `manual`.

Personaliza los controles con `autoScrollStyle: AutoScrollStyle.defaults(isDark: isDark, context: context)`.

---
