---
title: "Permulaan"
order: 4
anchor: "initialization"
version: "5.2.0"
sourceHash: "3766d0380659"
machine: true
---
<!-- ترجمة آلية للأصل الإنجليزي بـ scripts/translate.mjs. بعد مراجعتها غيّر machine إلى false. -->

Panggil `QuranLibrary.init()` sekali, sebelum `runApp`:

```dart
Future<void> main() async {
  WidgetsFlutterBinding.ensureInitialized();

  await QuranLibrary.init();

  // Optional: enable word-by-word audio (call after init)
  QuranLibrary.initWordAudio();

  runApp(const MyApp());
}
```

`init` menerima parameter pilihan berikut:

| Parameter | Jenis | Keterangan |
| --- | --- | --- |
| `userBookmarks` | `Map<int, List<BookmarkModel>>?` | Penanda buku awal, dikumpulkan mengikut kod warna (lihat [Penanda Buku](../bookmarks/)). |
| `overwriteBookmarks` | `bool` (lalai `false`) | Jika `true`, menggantikan penanda buku yang disimpan dengan `userBookmarks`. |
| `numberConverter` | `NumberConverterCallback?` | Fungsi tersuai yang menukar digit untuk paparan (lihat [Penukaran nombor tersuai](../advanced/#custom-number-conversion)). |

`init` bersifat idempoten. Memanggilnya sekali lagi tidak memberi kesan.

---
