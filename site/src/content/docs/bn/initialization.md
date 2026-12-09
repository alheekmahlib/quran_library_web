---
title: "আরম্ভ করা"
order: 4
anchor: "initialization"
version: "5.2.0"
sourceHash: "3766d0380659"
machine: true
---
<!-- ترجمة آلية للأصل الإنجليزي بـ scripts/translate.mjs. بعد مراجعتها غيّر machine إلى false. -->

`runApp`-এর আগে একবার `QuranLibrary.init()` কল করুন:

```dart
Future<void> main() async {
  WidgetsFlutterBinding.ensureInitialized();

  await QuranLibrary.init();

  // Optional: enable word-by-word audio (call after init)
  QuranLibrary.initWordAudio();

  runApp(const MyApp());
}
```

`init` এই ঐচ্ছিক প্যারামিটারগুলো গ্রহণ করে:

| প্যারামিটার | ধরন | বিবরণ |
| --- | --- | --- |
| `userBookmarks` | `Map<int, List<BookmarkModel>>?` | প্রাথমিক বুকমার্ক, রঙের কোড অনুযায়ী দলবদ্ধ (দেখুন [বুকমার্ক](../bookmarks/))। |
| `overwriteBookmarks` | `bool` (ডিফল্ট `false`) | `true` হলে সংরক্ষিত বুকমার্কগুলো `userBookmarks` দিয়ে প্রতিস্থাপন করে। |
| `numberConverter` | `NumberConverterCallback?` | প্রদর্শনের জন্য অঙ্ক রূপান্তরের একটি কাস্টম ফাংশন (দেখুন [কাস্টম সংখ্যা রূপান্তর](../advanced/#custom-number-conversion))। |

`init` আবার কল করলে কোনো প্রভাব পড়ে না।

---
