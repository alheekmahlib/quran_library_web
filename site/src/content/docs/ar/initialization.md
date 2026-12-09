---
title: "التهيئة"
order: 4
anchor: "initialization"
version: "5.2.0"
sourceHash: "3766d0380659"
machine: true
---
<!-- ترجمة آلية للأصل الإنجليزي بـ scripts/translate.mjs. بعد مراجعتها غيّر machine إلى false. -->

استدعِ `QuranLibrary.init()` مرة واحدة قبل `runApp`:

```dart
Future<void> main() async {
  WidgetsFlutterBinding.ensureInitialized();

  await QuranLibrary.init();

  // Optional: enable word-by-word audio (call after init)
  QuranLibrary.initWordAudio();

  runApp(const MyApp());
}
```

يقبل `init` هذه المعاملات الاختيارية:

| المعامل | النوع | الوصف |
| --- | --- | --- |
| `userBookmarks` | `Map<int, List<BookmarkModel>>?` | العلامات المرجعية الأولية، مجمّعة برمز اللون (انظر [العلامات المرجعية](../bookmarks/)). |
| `overwriteBookmarks` | `bool` (الافتراضي `false`) | إن كان `true` استُبدلت العلامات المرجعية المحفوظة بـ `userBookmarks`. |
| `numberConverter` | `NumberConverterCallback?` | دالة مخصصة تحوّل الأرقام عند العرض (انظر [تحويل الأرقام المخصص](../advanced/#custom-number-conversion)). |

استدعاء `init` أكثر من مرة لا يغيّر شيئًا.

---
