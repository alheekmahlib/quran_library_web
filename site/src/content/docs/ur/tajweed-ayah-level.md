---
title: "تجوید (آیت کی سطح پر)"
order: 15
anchor: "tajweed-ayah-level"
version: "5.2.0"
sourceHash: "f4608a9aec0d"
machine: true
---
<!-- ترجمة آلية للأصل الإنجليزي بـ scripts/translate.mjs. بعد مراجعتها غيّر machine إلى false. -->

ہر آیت کے تجوید کے احکام تفسیر کی نیچے کی شیٹ میں ایک اختیاری ٹیب کے طور پر نظر آتے ہیں۔ ڈیٹا ضرورت پر ڈاؤن لوڈ ہوتا ہے:

```dart
final quran = QuranLibrary();

if (!quran.isTajweedAyahDownloaded) {
  await quran.downloadTajweedAyah();
}

quran.isPreparingDownloadTajweedAyah;
quran.isDownloadingTajweedAyah;
quran.tajweedAyahDownloadProgress; // 0.0 – 1.0
```

مصحف کے صفحے پر تجوید کے رنگ پیکیج میں شامل فونٹس سے آتے ہیں۔ صارفین انہیں اوپری بار سے آن یا آف کر سکتے ہیں، اور `tajweedMenuStyle` تجوید کے احکام کے مینو کا اسٹائل طے کرتا ہے۔ آپ انہیں کوڈ سے بھی بدل سکتے ہیں؛ انتخاب اوپری بار کے بٹن کی طرح محفوظ ہو جاتا ہے:

```dart
QuranLibrary().setTajweedEnabled(true);
QuranLibrary().isTajweedEnabled; // true
```

---
