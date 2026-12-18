---
title: "Advanced"
order: 20
anchor: "advanced"
version: "5.3.1"
sourceHash: "f1b38bb43fc6"
---
<!-- مولَّد من README quran_library 5.3.1 بـ scripts/sync-package.mjs — لا تعدّله هنا -->

## Custom number conversion

By default, digits are shown according to `appLanguageCode`. To use your own conversion:

```dart
await QuranLibrary.init(
  numberConverter: (text, {languageCode}) => myConvert(text, languageCode),
);
```

## Custom downloader (background downloads)

Audio files (surahs and ayahs) and the Tasmeeʿ model are downloaded with Dio by default, so a download stops when the app is suspended. To keep downloads going in the background, give the library your own downloader, for example one built on a background download service.

A downloader is a function that downloads `url` completely and returns the path of the downloaded file. The same function works for both:

```dart
Future<String> Function(
  String url, {
  void Function(double progress)? onProgress, // 0.0 to 1.0
  CancelToken? cancelToken,                   // exported by quran_library
})
```

Set it once, before the first playback or model download:

```dart
QuranLibrary.audioDownloader = myDownloader;        // surah and ayah audio
TasmeeModelService.defaultDownloader = myDownloader; // Tasmeeʿ model
```

- Every audio download goes through `audioDownloader`: the surah player, the ayah download manager, single ayahs, and background saving in `AyahPlaybackMode.streamAndSave`.
- The library checks the returned file and moves it into place. An empty file (or, for the model, an incomplete one) is deleted and the download counts as failed.
- Throw when the download fails, and stop when `cancelToken` is cancelled. For audio, a file returned after cancellation is deleted.
- Save the Tasmeeʿ model on the same filesystem as the app's support directory, because it is moved with a rename. Audio files fall back to a copy.
- If the app is closed during a download, the next download of that file calls your downloader with the same URL. Return the file your service finished in the meantime instead of downloading it again.
- Set either one back to `null` to use Dio again. To use a downloader for one `TasmeeModelService` only, pass it as `TasmeeModelService(downloader: ...)`.

An example with the [`background_downloader`](https://pub.dev/packages/background_downloader) package:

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

Follow the service's own setup for each platform (background modes on iOS, notifications on Android).

## Cache

`QuranLibrary` caches search results and name lists in memory:

```dart
QuranLibrary().clearCache();          // clear everything
QuranLibrary().clearCache('allJoz');  // clear one key
```

## Controllers

The package uses GetX internally. These singletons are public for advanced use cases:

| Controller | Purpose |
| --- | --- |
| `QuranCtrl.instance` | Mushaf state, pages, display mode |
| `AudioCtrl.instance` | Ayah and surah audio |
| `AutoScrollCtrl.instance` | Auto-scroll |
| `TafsirCtrl.instance` | Tafsir and translations |
| `TasmeeCtrl.instance` | Tasmeeʿ |

---
