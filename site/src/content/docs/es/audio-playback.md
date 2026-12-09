---
title: "Reproducción de audio"
order: 16
anchor: "audio-playback"
version: "5.2.0"
sourceHash: "db94006fab25"
machine: true
---
<!-- ترجمة آلية للأصل الإنجليزي بـ scripts/translate.mjs. بعد مراجعتها غيّر machine إلى false. -->

La reproducción funciona en segundo plano con los controles multimedia del sistema (consulta [Configuración por plataforma](../platform-setup/)).

## Reproducción de aleyas {#ayah-playback}

```dart
final quran = QuranLibrary();

await quran.playAyah(
  context: context,
  currentAyahUniqueNumber: 1,
  playSingleAyah: true,   // false = keep playing the following ayahs
);

await quran.seekNextAyah(context: context, currentAyahUniqueNumber: 5);
await quran.seekPreviousAyah(context: context, currentAyahUniqueNumber: 10);
```

## Reproducción de suras {#surah-playback}

```dart
await quran.playSurah(context: context, surahNumber: 18);
await quran.seekToNextSurah();      // after An-Nas, wraps around to Al-Fatihah
await quran.seekToPreviousSurah();  // before Al-Fatihah, wraps around to An-Nas
```

## Descargas sin conexión {#offline-downloads}

```dart
await quran.startDownloadSurah(surahNumber: 2); // plays it instead if already downloaded
quran.cancelDownloadSurah();                    // deletes the partial files
```

## Reanudar {#resume}

La última posición se guarda automáticamente.

```dart
int surah        = quran.currentAndLastSurahNumber;
String asText    = quran.formatLastPositionToTime;      // "05:23"
Duration asTime  = quran.formatLastPositionToDuration;
await quran.playLastPosition();
```

## Recitadores {#reciters}

| Aleya por aleya (12) | Sura completa (22) |
| --- | --- |
| Abdul Basit, Al-Minshawi, Al-Husary, Ahmed Al-Ajmi, Maher Al-Muaiqly, Saud Al-Shuraim, Abdullah Al-Juhany, Fares Abbad, Muhammad Ayyub, Maher Al-Muaiqly (Mujawwad), Yasser Al-Dosari (Mujawwad), Ali Jaber | Todos los recitadores de aleyas, más Saad Al-Ghamdi, Mustafa Al-Azzawi, Nasser Al-Qatami, Qader Al-Kurdi, Shirzad Taher, Abdulrahman Al-Ousi, Wadee Al-Yamani, Yasser Al-Dosari, Ahmed Al-Nufais (Mujawwad), Badr Al-Turki |

Los usuarios eligen un recitador desde el reproductor de audio. Para usar tu propia lista, configúrala **antes** de abrir cualquier pantalla del Corán:

```dart
ReadersConstants.customAyahReaders = [
  const ReaderInfo(
    index: 0,
    name: 'My Reciter',
    readerNamePath: 'Reciter_Folder_128kbps', // path segment appended to url
    url: 'https://everyayah.com/data/',
  ),
];
ReadersConstants.customSurahReaders = [ /* … */ ];
```

## Icono de notificación {#notification-icon}

La notificación de reproducción en segundo plano (Android, iOS, macOS) muestra por defecto el logo del paquete. Está incluido, así que funciona sin conexión. Para mostrar tu propio icono, pásalo a la pantalla: `appIconPathForPlayAudioInBackground` en `QuranLibraryScreen`, o `appIconUrlForPlayAudioInBackground` en `QuranPagesScreen` y `SurahDisplayScreen`. También puedes configurarlo desde el código:

```dart
await AudioCtrl.instance.updateAppIconUrl('assets/images/app_icon.png');
await AudioCtrl.instance.resetAppIconToDefault();
```

Valores aceptados:

| Forma | Ejemplo |
| --- | --- |
| Cualquier asset declarado en tu `pubspec.yaml` | `assets/images/app_icon.png`, `images/logo.png`, `packages/my_pkg/icon.png` |
| URL `http(s)` (necesita internet) | `https://example.com/icon.png` |
| URI `file://` o ruta absoluta de archivo | `/data/user/0/…/icon.png` |

Si el icono no se puede cargar, se usa el logo del paquete. Llamar de nuevo a `updateAppIconUrl` con el mismo valor no hace nada.

## Estilos de audio {#audio-styles}

- `ayahStyle: AyahAudioStyle.defaults(...)`: la barra del reproductor de aleyas y el diálogo de recitadores.
- `surahStyle: SurahAudioStyle.defaults(...)`: el reproductor de suras.
- `ayahDownloadManagerStyle: AyahDownloadManagerStyle.defaults(...)`: la hoja del gestor de descargas de aleyas.

## Ejemplo completo {#complete-example}

<details>
<summary>Mostrar</summary>

```dart
class AudioControlExample extends StatelessWidget {
  const AudioControlExample({super.key});

  @override
  Widget build(BuildContext context) {
    final quran = QuranLibrary();
    return Scaffold(
      appBar: AppBar(title: const Text('Qur\'an Audio')),
      body: Column(
        children: [
          Text('Last surah: ${quran.currentAndLastSurahNumber}'),
          Text('Last position: ${quran.formatLastPositionToTime}'),
          Row(
            mainAxisAlignment: MainAxisAlignment.spaceEvenly,
            children: [
              IconButton(
                icon: const Icon(Icons.skip_previous),
                onPressed: quran.seekToPreviousSurah,
              ),
              ElevatedButton(
                onPressed: quran.playLastPosition,
                child: const Text('Resume'),
              ),
              ElevatedButton(
                onPressed: () => quran.playSurah(context: context, surahNumber: 1),
                child: const Text('Al-Fatihah'),
              ),
              IconButton(
                icon: const Icon(Icons.skip_next),
                onPressed: quran.seekToNextSurah,
              ),
            ],
          ),
          Row(
            mainAxisAlignment: MainAxisAlignment.spaceEvenly,
            children: [
              ElevatedButton(
                onPressed: () => quran.startDownloadSurah(surahNumber: 2),
                child: const Text('Download Al-Baqarah'),
              ),
              ElevatedButton(
                onPressed: quran.cancelDownloadSurah,
                child: const Text('Cancel'),
              ),
            ],
          ),
        ],
      ),
    );
  }
}
```

</details>

---
