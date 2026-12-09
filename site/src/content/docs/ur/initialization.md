---
title: "آغاز"
order: 4
anchor: "initialization"
version: "5.2.0"
sourceHash: "3766d0380659"
machine: true
---
<!-- ترجمة آلية للأصل الإنجليزي بـ scripts/translate.mjs. بعد مراجعتها غيّر machine إلى false. -->

`runApp` سے پہلے ایک بار `QuranLibrary.init()` کال کریں:

```dart
Future<void> main() async {
  WidgetsFlutterBinding.ensureInitialized();

  await QuranLibrary.init();

  // Optional: enable word-by-word audio (call after init)
  QuranLibrary.initWordAudio();

  runApp(const MyApp());
}
```

`init` یہ اختیاری پیرامیٹرز قبول کرتا ہے:

| پیرامیٹر | قسم | وضاحت |
| --- | --- | --- |
| `userBookmarks` | `Map<int, List<BookmarkModel>>?` | ابتدائی بک مارکس، رنگ کوڈ کے لحاظ سے گروپ کیے ہوئے (دیکھیں [بک مارکس](../bookmarks/))۔ |
| `overwriteBookmarks` | `bool` (پہلے سے `false`) | اگر `true` ہو تو محفوظ بک مارکس کو `userBookmarks` سے بدل دیتا ہے۔ |
| `numberConverter` | `NumberConverterCallback?` | ایک حسبِ ضرورت فنکشن جو دکھانے کے لیے ہندسوں کو تبدیل کرتا ہے (دیکھیں [ہندسوں کی حسبِ ضرورت تبدیلی](../advanced/#custom-number-conversion))۔ |

`init` کو دوبارہ کال کرنے کا کوئی اثر نہیں ہوتا۔

---
