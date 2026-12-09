---
title: "أنماط العرض"
order: 6
anchor: "display-modes"
version: "5.2.0"
sourceHash: "87fe0baf1585"
machine: true
---
<!-- ترجمة آلية للأصل الإنجليزي بـ scripts/translate.mjs. بعد مراجعتها غيّر machine إلى false. -->

يدعم `QuranLibraryScreen` خمسة أنماط عرض. يتنقل المستخدمون بينها من شريط أنماط العرض، ويُحفظ آخر اختيار.

| `QuranDisplayMode` | الوصف | الاتجاه |
| --- | --- | --- |
| `defaultMode` | صفحات تُقلَّب بالسحب (صفحتان على الشاشات العريضة). | أي اتجاه |
| `singleScrollable` | صفحة واحدة تُمرَّر عموديًا؛ اسحب جانبيًا لتغيير الصفحة. | أي اتجاه |
| `dualPage` | صفحتان كاملتان متجاورتان. | أفقي / الشاشات الكبيرة |
| `quranWithTafsirSide` | صفحة القرآن بجانب لوحة التفسير. | أفقي |
| `ayahWithTafsirInline` | كل آية يتبعها تفسيرها. | أي اتجاه |

افتح الشاشة بنمط محدد عبر `initialDisplayMode`. يتقدّم على النمط المحفوظ ولا يُحفظ هو، فيبقى بوسع المستخدمين التبديل من الشريط:

```dart
QuranLibraryScreen(
  parentContext: context,
  initialDisplayMode: QuranDisplayMode.singleScrollable,
)
```

بدّل النمط من الكود (وهذا يُحفظ):

```dart
QuranCtrl.instance.setDisplayMode(QuranDisplayMode.ayahWithTafsirInline);
```

خصّصها بـ `displayModeBarStyle` و`quranTafsirSideStyle` و`ayahTafsirInlineStyle`، أو أخفِ الشريط بـ `isShowDisplayModeBar: false`.

---
