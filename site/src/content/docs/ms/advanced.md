---
title: "Lanjutan"
order: 20
anchor: "advanced"
version: "5.3.0"
sourceHash: "f1b38bb43fc6"
machine: true
---
<!-- ترجمة آلية للأصل الإنجليزي بـ scripts/translate.mjs. بعد مراجعتها غيّر machine إلى false. -->

## Penukaran nombor tersuai {#custom-number-conversion}

Secara lalai, digit dipaparkan mengikut `appLanguageCode`. Untuk menggunakan penukaran anda sendiri:

```dart
await QuranLibrary.init(
  numberConverter: (text, {languageCode}) => myConvert(text, languageCode),
);
```

## Downloader tersuai (muat turun latar belakang) {#custom-downloader-background-downloads}

Fail audio (surah dan ayat) dan model Tasmeeʿ dimuat turun menggunakan Dio secara lalai, jadi muat turun akan terhenti apabila aplikasi digantung. Untuk memastikan muat turun terus berjalan di latar belakang, berikan pustaka anda downloader anda sendiri, contohnya yang dibina berasaskan perkhidmatan muat turun latar belakang.

Downloader ialah satu fungsi yang memuat turun `url` sepenuhnya dan mengembalikan laluan fail yang dimuat turun. Fungsi yang sama berfungsi untuk kedua-duanya:

```dart
Future<String> Function(
  String url, {
  void Function(double progress)? onProgress, // 0.0 to 1.0
  CancelToken? cancelToken,                   // exported by quran_library
})
```

Tetapkannya sekali, sebelum pembacaan pertama atau muat turun model:

```dart
QuranLibrary.audioDownloader = myDownloader;        // surah and ayah audio
TasmeeModelService.defaultDownloader = myDownloader; // Tasmeeʿ model
```

- Setiap muat turun audio melalui `audioDownloader`: pemain surah, pengurus muat turun ayat, ayat tunggal, dan penyimpanan latar belakang dalam `AyahPlaybackMode.streamAndSave`.
- Pustaka akan menyemak fail yang dikembalikan dan memindahkannya ke tempat yang sepatutnya. Fail kosong (atau, untuk model, fail yang tidak lengkap) akan dipadamkan dan muat turun dianggap gagal.
- Lontarkan ralat (throw) apabila muat turun gagal, dan berhenti apabila `cancelToken` dibatalkan. Untuk audio, fail yang dikembalikan selepas pembatalan akan dipadamkan.
- Simpan model Tasmeeʿ pada sistem fail yang sama dengan direktori sokongan aplikasi, kerana ia dipindahkan dengan penamaan semula. Fail audio akan menggunakan salinan sebagai sandaran.
- Jika aplikasi ditutup semasa muat turun, muat turun fail tersebut yang seterusnya akan memanggil downloader anda dengan URL yang sama. Kembalikan fail yang telah disiapkan oleh perkhidmatan anda dalam masa tersebut daripada memuat turunnya semula.
- Tetapkan salah satu kembali kepada `null` untuk menggunakan Dio semula. Untuk menggunakan downloader bagi satu `TasmeeModelService` sahaja, hantarkannya sebagai `TasmeeModelService(downloader: ...)`.

Contoh dengan pakej [`background_downloader`](https://pub.dev/packages/background_downloader):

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

Ikuti tetapan perkhidmatan itu sendiri untuk setiap platform (mod latar belakang pada iOS, pemberitahuan pada Android).

## Cache {#cache}

`QuranLibrary` menyimpan cache keputusan carian dan senarai nama dalam memori:

```dart
QuranLibrary().clearCache();          // clear everything
QuranLibrary().clearCache('allJoz');  // clear one key
```

## Controllers {#controllers}

Pakej ini menggunakan GetX secara dalaman. Singleton ini adalah awam untuk kes penggunaan lanjutan:

| Controller | Tujuan |
| --- | --- |
| `QuranCtrl.instance` | Keadaan Mushaf, halaman, mod paparan |
| `AudioCtrl.instance` | Audio ayat dan surah |
| `AutoScrollCtrl.instance` | Skrol automatik |
| `TafsirCtrl.instance` | Tafsir dan terjemahan |
| `TasmeeCtrl.instance` | Tasmeeʿ |

---
