---
title: "خودکار اسکرول"
order: 7
anchor: "auto-scroll"
version: "5.2.0"
sourceHash: "ee4723ed103e"
machine: true
---
<!-- ترجمة آلية للأصل الإنجليزي بـ scripts/translate.mjs. بعد مراجعتها غيّر machine إلى false. -->

ہاتھ لگائے بغیر پڑھنا، جو مصحف کو قابلِ تبدیل رفتار سے اسکرول کرتا ہے۔ صارفین اسے اوپری بار سے شروع کرتے ہیں۔ آپ اسے کوڈ سے بھی کنٹرول کر سکتے ہیں:

```dart
final autoScroll = AutoScrollCtrl.instance; // available after QuranLibrary.init()

autoScroll.startAutoScroll(QuranLibrary().currentPageNumber);
autoScroll.togglePause();          // pause / resume
autoScroll.updateSpeed(0.5);       // minimum 0.05
autoScroll.updateStopCondition(AutoScrollStopCondition.nextJuz);
autoScroll.updateTargetPageCount(5); // used with AutoScrollStopCondition.pageCount
autoScroll.stopAutoScroll();
```

`AutoScrollStopCondition` کی قدریں: `nextHizb`، `nextJuz`، `pageCount`، `manual`۔

کنٹرولز کو `autoScrollStyle: AutoScrollStyle.defaults(isDark: isDark, context: context)` سے حسبِ ضرورت بنائیں۔

---
