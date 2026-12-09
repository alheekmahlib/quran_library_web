---
title: "التمرير التلقائي"
order: 7
anchor: "auto-scroll"
version: "5.2.0"
sourceHash: "ee4723ed103e"
machine: true
---
<!-- ترجمة آلية للأصل الإنجليزي بـ scripts/translate.mjs. بعد مراجعتها غيّر machine إلى false. -->

قراءة دون لمس تمرّر المصحف بسرعة قابلة للضبط. يبدؤها المستخدمون من الشريط العلوي، ويمكنك أيضًا التحكم فيها من الكود:

```dart
final autoScroll = AutoScrollCtrl.instance; // available after QuranLibrary.init()

autoScroll.startAutoScroll(QuranLibrary().currentPageNumber);
autoScroll.togglePause();          // pause / resume
autoScroll.updateSpeed(0.5);       // minimum 0.05
autoScroll.updateStopCondition(AutoScrollStopCondition.nextJuz);
autoScroll.updateTargetPageCount(5); // used with AutoScrollStopCondition.pageCount
autoScroll.stopAutoScroll();
```

قيم `AutoScrollStopCondition`: ‏`nextHizb` و`nextJuz` و`pageCount` و`manual`.

خصّص أدوات التحكم بـ `autoScrollStyle: AutoScrollStyle.defaults(isDark: isDark, context: context)`.

---
