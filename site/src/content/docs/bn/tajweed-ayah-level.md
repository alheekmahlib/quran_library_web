---
title: "তাজবীদ (আয়াত পর্যায়ে)"
order: 15
anchor: "tajweed-ayah-level"
version: "5.2.0"
sourceHash: "f4608a9aec0d"
machine: true
---
<!-- ترجمة آلية للأصل الإنجليزي بـ scripts/translate.mjs. بعد مراجعتها غيّر machine إلى false. -->

প্রতিটি আয়াতের তাজবীদের বিধান তাফসীরের নিচের শিটে একটি ঐচ্ছিক ট্যাব হিসেবে দেখা যায়। ডেটা প্রয়োজনমতো ডাউনলোড হয়:

```dart
final quran = QuranLibrary();

if (!quran.isTajweedAyahDownloaded) {
  await quran.downloadTajweedAyah();
}

quran.isPreparingDownloadTajweedAyah;
quran.isDownloadingTajweedAyah;
quran.tajweedAyahDownloadProgress; // 0.0 – 1.0
```

মুসহাফ পৃষ্ঠার তাজবীদের রঙ আসে প্যাকেজে অন্তর্ভুক্ত ফন্ট থেকে। ব্যবহারকারীরা উপরের বার থেকে এগুলো চালু বা বন্ধ করতে পারেন, এবং `tajweedMenuStyle` তাজবীদ বিধানের মেনুর স্টাইল নির্ধারণ করে। কোড থেকেও বদলাতে পারেন; পছন্দটি উপরের বারের বোতামের মতোই সংরক্ষিত হয়:

```dart
QuranLibrary().setTajweedEnabled(true);
QuranLibrary().isTajweedEnabled; // true
```

---
