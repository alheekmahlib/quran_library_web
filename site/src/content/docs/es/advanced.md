---
title: "Avanzado"
order: 20
anchor: "advanced"
version: "5.3.1+1"
sourceHash: "f1b38bb43fc6"
machine: true
---
<!-- ترجمة آلية للأصل الإنجليزي بـ scripts/translate.mjs. بعد مراجعتها غيّر machine إلى false. -->

## Conversión de números personalizada {#custom-number-conversion}

Por defecto, los dígitos se muestran según `appLanguageCode`. Para usar tu propia conversión:

```dart
await QuranLibrary.init(
  numberConverter: (text, {languageCode}) => myConvert(text, languageCode),
);
```

## Descargador personalizado (descargas en segundo plano) {#custom-downloader-background-downloads}

Los archivos de audio (suras y aleyas) y el modelo Tasmeeʿ se descargan con Dio por defecto, por lo que la descarga se detiene cuando la aplicación se suspende. Para mantener las descargas en segundo plano, proporciona a la librería tu propio descargador, por ejemplo, uno basado en un servicio de descarga en segundo plano.

Un descargador es una función que descarga completamente la `url` y devuelve la ruta del archivo descargado. La misma función funciona para ambos:

```dart
Future<String> Function(
  String url, {
  void Function(double progress)? onProgress, // 0.0 to 1.0
  CancelToken? cancelToken,                   // exported by quran_library
})
```

Configúralo una vez, antes de la primera reproducción o descarga del modelo:

```dart
QuranLibrary.audioDownloader = myDownloader;        // surah and ayah audio
TasmeeModelService.defaultDownloader = myDownloader; // Tasmeeʿ model
```

- Cada descarga de audio pasa por `audioDownloader`: el reproductor de suras, el gestor de descargas de aleyas, aleyas individuales y el guardado en segundo plano en `AyahPlaybackMode.streamAndSave`.
- La librería verifica el archivo devuelto y lo mueve a su lugar. Un archivo vacío (o, para el modelo, uno incompleto) se elimina y la descarga se considera fallida.
- Lanza una excepción cuando la descarga falle y detente cuando el `cancelToken` sea cancelado. Para el audio, un archivo devuelto tras una cancelación será eliminado.
- Guarda el modelo Tasmeeʿ en el mismo sistema de archivos que el directorio de soporte de la aplicación, ya que se mueve mediante un renombre. Los archivos de audio recurren a una copia.
- Si la aplicación se cierra durante una descarga, la siguiente descarga de ese archivo llamará a tu descargador con la misma URL. Devuelve el archivo que tu servicio haya terminado mientras tanto en lugar de descargarlo de nuevo.
- Establece cualquiera de los dos de nuevo en `null` para volver a usar Dio. Para usar un descargador solo para un `TasmeeModelService`, pásalo como `TasmeeModelService(downloader: ...)`.

Un ejemplo con el paquete [`background_downloader`](https://pub.dev/packages/background_downloader):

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

Sigue la configuración propia del servicio para cada plataforma (modos de segundo plano en iOS, notificaciones en Android).

## Caché {#cache}

`QuranLibrary` almacena en caché los resultados de búsqueda y las listas de nombres en memoria:

```dart
QuranLibrary().clearCache();          // clear everything
QuranLibrary().clearCache('allJoz');  // clear one key
```

## Controllers {#controllers}

El paquete utiliza GetX internamente. Estos singletons son públicos para casos de uso avanzados:

| Controller | Propósito |
| --- | --- |
| `QuranCtrl.instance` | Estado del Mushaf, páginas, modo de visualización |
| `AudioCtrl.instance` | Audio de aleya y sura |
| `AutoScrollCtrl.instance` | Auto-scroll |
| `TafsirCtrl.instance` | Tafsir y traducciones |
| `TasmeeCtrl.instance` | Tasmeeʿ |

---
