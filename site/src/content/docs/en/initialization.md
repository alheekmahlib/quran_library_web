---
title: "Initialization"
order: 4
anchor: "initialization"
version: "6.0.3"
sourceHash: "0181c00d4bbe"
---
<!-- مولَّد من README quran_library 6.0.3 بـ scripts/sync-package.mjs — لا تعدّله هنا -->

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
| `userBookmarks` | `Map<int, List<BookmarkModel>>?` | Initial bookmarks, grouped by color code (see [Bookmarks](../bookmarks/)). |
| `overwriteBookmarks` | `bool` (default `false`) | If `true`, replaces the saved bookmarks with `userBookmarks`. |
| `numberConverter` | `NumberConverterCallback?` | A custom function that converts digits for display (see [Custom number conversion](../advanced/#custom-number-conversion)). |
| `appIconPathForPlayAudioInBackground` | `String?` | Your app icon for the media notification and lock screen (see [Notification icon](../audio-playback/#notification-icon)). |

`init` is idempotent. Calling it again has no effect.

---
