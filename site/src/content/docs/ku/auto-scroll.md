---
title: "خشاندنی خۆکار"
order: 7
anchor: "auto-scroll"
version: "5.2.0"
sourceHash: "ee4723ed103e"
machine: true
---
<!-- ترجمة آلية للأصل الإنجليزي بـ scripts/translate.mjs. بعد مراجعتها غيّر machine إلى false. -->

خوێندنەوە بەبێ دەستلێدان کە موسحەف بە خێراییەکی گۆڕاو دەخشێنێت. بەکارهێنەران لە شریتی سەرەوە دەستی پێدەکەن. دەتوانیت لە کۆدیشەوە کۆنترۆڵی بکەیت:

```dart
final autoScroll = AutoScrollCtrl.instance; // available after QuranLibrary.init()

autoScroll.startAutoScroll(QuranLibrary().currentPageNumber);
autoScroll.togglePause();          // pause / resume
autoScroll.updateSpeed(0.5);       // minimum 0.05
autoScroll.updateStopCondition(AutoScrollStopCondition.nextJuz);
autoScroll.updateTargetPageCount(5); // used with AutoScrollStopCondition.pageCount
autoScroll.stopAutoScroll();
```

بەهاکانی `AutoScrollStopCondition`: `nextHizb`، `nextJuz`، `pageCount`، `manual`.

کۆنترۆڵەکان بە `autoScrollStyle: AutoScrollStyle.defaults(isDark: isDark, context: context)` تایبەت بکە.

---
