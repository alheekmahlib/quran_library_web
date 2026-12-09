---
title: "স্বয়ংক্রিয় স্ক্রল"
order: 7
anchor: "auto-scroll"
version: "5.2.0"
sourceHash: "ee4723ed103e"
machine: true
---
<!-- ترجمة آلية للأصل الإنجليزي بـ scripts/translate.mjs. بعد مراجعتها غيّر machine إلى false. -->

হাত না লাগিয়ে পড়া, যা সমন্বয়যোগ্য গতিতে মুসহাফ স্ক্রল করে। ব্যবহারকারীরা উপরের বার থেকে এটি চালু করেন। আপনি কোড থেকেও এটি নিয়ন্ত্রণ করতে পারেন:

```dart
final autoScroll = AutoScrollCtrl.instance; // available after QuranLibrary.init()

autoScroll.startAutoScroll(QuranLibrary().currentPageNumber);
autoScroll.togglePause();          // pause / resume
autoScroll.updateSpeed(0.5);       // minimum 0.05
autoScroll.updateStopCondition(AutoScrollStopCondition.nextJuz);
autoScroll.updateTargetPageCount(5); // used with AutoScrollStopCondition.pageCount
autoScroll.stopAutoScroll();
```

`AutoScrollStopCondition`-এর মান: `nextHizb`, `nextJuz`, `pageCount`, `manual`।

`autoScrollStyle: AutoScrollStyle.defaults(isDark: isDark, context: context)` দিয়ে নিয়ন্ত্রণগুলো কাস্টমাইজ করুন।

---
