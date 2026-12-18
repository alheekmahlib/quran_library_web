---
title: "Lanjutan"
order: 20
anchor: "advanced"
version: "5.3.0"
sourceHash: "f1b38bb43fc6"
machine: true
---
<!-- ترجمة آلية للأصل الإنجليزي بـ scripts/translate.mjs. بعد مراجعتها غيّر machine إلى false. -->

## Konversi angka kustom {#custom-number-conversion}

Secara default, angka ditampilkan sesuai dengan `appLanguageCode`. Untuk menggunakan konversi Anda sendiri:

```dart
await QuranLibrary.init(
  numberConverter: (text, {languageCode}) => myConvert(text, languageCode),
);
```

## Downloader kustom (unduhan latar belakang) {#custom-downloader-background-downloads}

File audio (surah dan ayat) serta model Tasmeeʿ diunduh menggunakan Dio secara default, sehingga unduhan akan berhenti saat aplikasi ditangguhkan. Untuk menjaga unduhan tetap berjalan di latar belakang, berikan downloader Anda sendiri ke library ini, misalnya downloader yang dibangun di atas layanan unduhan latar belakang.

Downloader adalah sebuah fungsi yang mengunduh `url` secara lengkap dan mengembalikan path dari file yang diunduh. Fungsi yang sama bekerja untuk keduanya:

```dart
Future<String> Function(
  String url, {
  void Function(double progress)? onProgress, // 0.0 to 1.0
  CancelToken? cancelToken,                   // exported by quran_library
})
```

Atur satu kali, sebelum pemutaran pertama atau pengunduhan model:

```dart
QuranLibrary.audioDownloader = myDownloader;        // surah and ayah audio
TasmeeModelService.defaultDownloader = myDownloader; // Tasmeeʿ model
```

- Setiap unduhan audio melalui `audioDownloader`: pemutar surah, manajer unduhan ayat, ayat tunggal, dan penyimpanan latar belakang dalam `AyahPlaybackMode.streamAndSave`.
- Library memeriksa file yang dikembalikan dan memindahkannya ke tempat yang tepat. File kosong (atau, untuk model, file yang tidak lengkap) akan dihapus dan unduhan dianggap gagal.
- Lemparkan error (throw) saat unduhan gagal, dan berhenti saat `cancelToken` dibatalkan. Untuk audio, file yang dikembalikan setelah pembatalan akan dihapus.
- Simpan model Tasmeeʿ pada filesystem yang sama dengan direktori support aplikasi, karena file tersebut dipindahkan dengan melakukan rename. File audio akan menggunakan cadangan berupa salinan (copy).
- Jika aplikasi ditutup selama pengunduhan, pengunduhan file tersebut berikutnya akan memanggil downloader Anda dengan URL yang sama. Kembalikan file yang telah diselesaikan oleh layanan Anda sementara waktu alih-alih mengunduhnya lagi.
- Atur salah satunya kembali ke `null` untuk menggunakan Dio lagi. Untuk menggunakan downloader hanya pada satu `TasmeeModelService`, masukkan sebagai `TasmeeModelService(downloader: ...)`.

Contoh dengan paket [`background_downloader`](https://pub.dev/packages/background_downloader):

```dart
import 'package:background_downloader/background_downloader.dart';
import 'package:flutter/widgets.dart';
import 'package:quran_library/quran_library.dart';

Future<String> backgroundDownload(
  String url, {
  void Function(double progress)? onProgress,
  CancelToken? cancelToken,
}) async {
  final task = DownloadTask(
    url: url,
    // A stable name per URL: several reciters use the same file names.
    filename: Uri.parse(url).pathSegments.join('_'),
    directory: 'quran_downloads',
    baseDirectory: BaseDirectory.applicationSupport,
    updates: Updates.statusAndProgress,
  );
  cancelToken?.whenCancel
      .then((_) => FileDownloader().cancelTaskWithId(task.taskId));

  final result = await FileDownloader().download(
    task,
    // Negative values report states such as failed or paused, not progress.
    onProgress: (p) {
      if (p >= 0) onProgress?.call(p);
    },
  );
  if (result.status != TaskStatus.complete) {
    throw Exception('Download ${result.status.name}: $url');
  }
  return task.filePath();
}

void main() async {
  WidgetsFlutterBinding.ensureInitialized();
  QuranLibrary.audioDownloader = backgroundDownload;
  TasmeeModelService.defaultDownloader = backgroundDownload;
  await QuranLibrary.init();
  runApp(const MyApp());
}
```

Ikuti pengaturan layanan itu sendiri untuk setiap platform (mode latar belakang pada iOS, notifikasi pada Android).

## Cache {#cache}

`QuranLibrary` menyimpan cache hasil pencarian dan daftar nama di dalam memori:

```dart
QuranLibrary().clearCache();          // clear everything
QuranLibrary().clearCache('allJoz');  // clear one key
```

## Controller {#controllers}

Paket ini menggunakan GetX secara internal. Singleton ini bersifat publik untuk kasus penggunaan tingkat lanjut:

| Controller | Tujuan |
| --- | --- |
| `QuranCtrl.instance` | State Mushaf, halaman, mode tampilan |
| `AudioCtrl.instance` | Audio ayat dan surah |
| `AutoScrollCtrl.instance` | Auto-scroll |
| `TafsirCtrl.instance` | Tafsir dan terjemahan |
| `TasmeeCtrl.instance` | Tasmeeʿ |

---
