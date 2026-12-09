---
title: "Inisialisasi"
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

`init` menerima parameter opsional berikut:

| Parameter | Tipe | Deskripsi |
| --- | --- | --- |
| `userBookmarks` | `Map<int, List<BookmarkModel>>?` | Penanda awal, dikelompokkan berdasarkan kode warna (lihat [Penanda](../bookmarks/)). |
| `overwriteBookmarks` | `bool` (bawaan `false`) | Jika `true`, mengganti penanda yang tersimpan dengan `userBookmarks`. |
| `numberConverter` | `NumberConverterCallback?` | Fungsi kustom yang mengonversi angka untuk ditampilkan (lihat [Konversi angka kustom](../advanced/#custom-number-conversion)). |

`init` bersifat idempoten. Memanggilnya lagi tidak berpengaruh.

---
