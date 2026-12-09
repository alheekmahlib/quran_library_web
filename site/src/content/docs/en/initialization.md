---
title: "Initialization"
order: 4
anchor: "initialization"
version: "5.2.0"
sourceHash: "3766d0380659"
---
<!-- مولَّد من README quran_library 5.2.0 بـ scripts/sync-package.mjs — لا تعدّله هنا -->

Call `QuranLibrary.init()` once, before `runApp`:

```dart
Future<void> main() async {
  WidgetsFlutterBinding.ensureInitialized();

  await QuranLibrary.init();

  // Optional: enable word-by-word audio (call after init)
  QuranLibrary.initWordAudio();

  runApp(const MyApp());
}
```

`init` accepts these optional parameters:

| Parameter | Type | Description |
| --- | --- | --- |
| `userBookmarks` | `Map<int, List<BookmarkModel>>?` | Initial bookmarks, grouped by color code (see [Bookmarks](https://github.com/alheekmahlib/quran_library/blob/main/../bookmarks/)). |
| `overwriteBookmarks` | `bool` (default `false`) | If `true`, replaces the saved bookmarks with `userBookmarks`. |
| `numberConverter` | `NumberConverterCallback?` | A custom function that converts digits for display (see [Custom number conversion](https://github.com/alheekmahlib/quran_library/blob/main/../advanced/#custom-number-conversion)). |

`init` is idempotent. Calling it again has no effect.

---
