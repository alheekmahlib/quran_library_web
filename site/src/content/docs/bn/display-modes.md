---
title: "প্রদর্শন মোড"
order: 6
anchor: "display-modes"
version: "5.2.0"
sourceHash: "87fe0baf1585"
machine: true
---
<!-- ترجمة آلية للأصل الإنجليزي بـ scripts/translate.mjs. بعد مراجعتها غيّر machine إلى false. -->

`QuranLibraryScreen` পাঁচটি প্রদর্শন মোড সমর্থন করে। ব্যবহারকারীরা প্রদর্শন মোড বার থেকে এগুলোর মধ্যে বদল করেন, এবং শেষ পছন্দটি সংরক্ষিত হয়।

| `QuranDisplayMode` | বিবরণ | দিক |
| --- | --- | --- |
| `defaultMode` | সোয়াইপযোগ্য পৃষ্ঠা (চওড়া স্ক্রিনে দুটি পৃষ্ঠা)। | যেকোনো |
| `singleScrollable` | উল্লম্বভাবে স্ক্রল হওয়া একটি পৃষ্ঠা; পৃষ্ঠা বদলাতে পাশে সোয়াইপ করুন। | যেকোনো |
| `dualPage` | পাশাপাশি দুটি পূর্ণ পৃষ্ঠা। | ল্যান্ডস্কেপ / বড় স্ক্রিন |
| `quranWithTafsirSide` | তাফসীর প্যানেলের পাশে কুরআনের পৃষ্ঠা। | ল্যান্ডস্কেপ |
| `ayahWithTafsirInline` | প্রতিটি আয়াতের পরে তার তাফসীর। | যেকোনো |

`initialDisplayMode` দিয়ে স্ক্রিনটি নির্দিষ্ট মোডে খুলুন। এটি সংরক্ষিত মোডের চেয়ে অগ্রাধিকার পায় এবং নিজে সংরক্ষিত হয় না, তাই ব্যবহারকারীরা বার থেকে এখনও বদল করতে পারেন:

```dart
QuranLibraryScreen(
  parentContext: context,
  initialDisplayMode: QuranDisplayMode.singleScrollable,
)
```

কোড থেকে মোড বদলান (এটি সংরক্ষিত হয়):

```dart
QuranCtrl.instance.setDisplayMode(QuranDisplayMode.ayahWithTafsirInline);
```

`displayModeBarStyle`, `quranTafsirSideStyle` ও `ayahTafsirInlineStyle` দিয়ে এগুলো কাস্টমাইজ করুন, অথবা `isShowDisplayModeBar: false` দিয়ে বারটি লুকান।

---
