---
title: "Permulaan {#}"
order: 4
anchor: "initialization"
version: "6.0.1"
sourceHash: "0181c00d4bbe"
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

| Parameter | Jenis | Penerangan |
| --- | --- | --- |
| `userBookmarks` | `Map<int, List<BookmarkModel>>?` | Penanda buku awal, dikumpulkan mengikut kod warna (lihat [Penanda buku](../bookmarks/)). |
| `overwriteBookmarks` | `bool` (lalai `false`) | Jika `true`, menggantikan penanda buku yang disimpan dengan `userBookmarks`. |
| `numberConverter` | `NumberConverterCallback?` | Fungsi tersuai yang menukar digit untuk paparan (lihat [Penukaran nombor tersuai](../advanced/#custom-number-conversion)). |
| `appIconPathForPlayAudioInBackground` | `String?` | Ikon aplikasi anda untuk pemberitahuan media dan skrin kunci (lihat [Ikon pemberitahuan](../audio-playback/#notification-icon)). |

`init` adalah idempotent. Memanggilnya semula tidak memberi sebarang kesan.

---
