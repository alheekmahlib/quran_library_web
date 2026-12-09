---
title: "دەستپێکردن"
order: 4
anchor: "initialization"
version: "5.2.0"
sourceHash: "3766d0380659"
machine: true
---
<!-- ترجمة آلية للأصل الإنجليزي بـ scripts/translate.mjs. بعد مراجعتها غيّر machine إلى false. -->

`QuranLibrary.init()` یەک جار پێش `runApp` بانگ بکە:

```dart
Future<void> main() async {
  WidgetsFlutterBinding.ensureInitialized();

  await QuranLibrary.init();

  // Optional: enable word-by-word audio (call after init)
  QuranLibrary.initWordAudio();

  runApp(const MyApp());
}
```

`init` ئەم پارامیتەرە ئارەزوومەندانانە وەردەگرێت:

| پارامیتەر | جۆر | وەسف |
| --- | --- | --- |
| `userBookmarks` | `Map<int, List<BookmarkModel>>?` | نیشانە سەرەتاییەکان، ڕێکخراو بە پێی کۆدی ڕەنگ (بڕوانە [نیشانەکان](../bookmarks/)). |
| `overwriteBookmarks` | `bool` (بنەڕەت `false`) | ئەگەر `true` بێت، نیشانە پاشەکەوتکراوەکان بە `userBookmarks` دەگۆڕێت. |
| `numberConverter` | `NumberConverterCallback?` | فەنکشنێکی تایبەت کە ژمارەکان بۆ پیشاندان دەگۆڕێت (بڕوانە [گۆڕینی تایبەتی ژمارەکان](../advanced/#custom-number-conversion)). |

بانگکردنەوەی `init` هیچ کاریگەرییەکی نییە.

---
