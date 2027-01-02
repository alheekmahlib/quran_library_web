---
title: "Reproducción de Audio"
order: 17
anchor: "audio-playback"
version: "6.0.0"
sourceHash: "5e4ea5ea8034"
machine: true
---
<!-- ترجمة آلية للأصل الإنجليزي بـ scripts/translate.mjs. بعد مراجعتها غيّر machine إلى false. -->

La reproducción se ejecuta en segundo plano con los controles de medios del sistema (ver [Configuración de la Plataforma](../platform-setup/)).

## Reproducción de aleya {#ayah-playback}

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

### Cómo se reproducen las aleyas de una sura {#how-a-surahs-ayahs-are-played}

Cuando `playSingleAyah` es `false` y la sura no se ha descargado por completo, `AyahPlaybackMode` decide qué sucede:

| Modo | Comportamiento |
|---|---|
| `downloadFirst` (por defecto) | Abre el gestor de descargas de aleyas de la sura. La reproducción comienza automáticamente cuando termina la descarga, o de inmediato mediante streaming con **Reproducir ahora sin descargar**. |
| `streamAndSave` | Comienza de inmediato, transmitiendo las aleyas faltantes y guardando las siguientes 5 en segundo plano para que la sura esté disponible sin conexión. El guardado con datos móviles está desactivado a menos que se habilite. |
| `streamOnly` | Comienza de inmediato mediante streaming; no se guarda nada. |

Los usuarios eligen el modo en la parte superior del gestor de descargas de aleyas, y la elección se guarda. En la web, todos los modos funcionan mediante streaming.

```dart
// Defaults for your app; users can still change them unless allowUserToChange is false.
quran.configureAyahPlayback(
  defaultMode: AyahPlaybackMode.streamAndSave,
  defaultSaveOnMobileData: false,
  allowUserToChange: true,
);

quran.setAyahPlaybackMode(AyahPlaybackMode.streamOnly); // e.g. from your settings screen
quran.setSaveAyahsOnMobileData(true);
await quran.showAyahDownloadManager(context);
```

## Reproducción de sura {#surah-playback}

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

Para mantener las descargas activas cuando el usuario sale de la aplicación, conecta un servicio de descarga en segundo plano: consulta [Descargador personalizado](../advanced/#custom-downloader-background-downloads).

## Reanudar {#resume}

La última posición se guarda automáticamente.

```dart
int surah        = quran.currentAndLastSurahNumber;
String asText    = quran.formatLastPositionToTime;      // "05:23"
Duration asTime  = quran.formatLastPositionToDuration;
await quran.playLastPosition();
```

## Recitadores {#reciters}

La lista de recitadores sigue la riwayah que se esté mostrando.

### Hafs {#hafs}

| Aleya por aleya (12) | Sura completa (22) |
| --- | --- |
| Abdul Basit, Al-Minshawi, Al-Husary, Ahmed Al-Ajmi, Maher Al-Muaiqly, Saud Al-Shuraim, Abdullah Al-Juhany, Fares Abbad, Muhammad Ayyub, Maher Al-Muaiqly (Mujawwad), Yasser Al-Dosari (Mujawwad), Ali Jaber | Todos los recitadores de aleyas, más Saad Al-Ghamdi, Mustafa Al-Azzawi, Nasser Al-Qatami, Qader Al-Kurdi, Shirzad Taher, Abdulrahman Al-Ousi, Wadee Al-Yamani, Yasser Al-Dosari, Ahmed Al-Nufais (Mujawwad), Badr Al-Turki |

### Otras riwayat {#other-riwayat}

| Riwayah | Recitadores (aleya por aleya y sura completa) |
| --- | --- |
| **Warsh** | Abdul Basit, Al-Qari' Yassen, Hicham Lharraz ¹, Laayoun El Kouchi, Ibrahim Al-Dosari, y Al-Husary (solo sura completa) |
| **Qālūn** | Al-Husary, Al-Dokali Mohammad Al-Alim, Al-Hudhaifi, Ahmad Al-Tarabulsi, Ibrahim Kshidan |
| **Shuʿbah** | Al-Hudhaifi, Ahmad Deban, Muftah Al-Sultani ² |
| **Al-Dūrī** | Al-Husary, Ahmad Deban, Al-Fateh Mohammad Al-Zubair, Muftah Al-Sultani |

¹ Sin grabación de la sura 33. ² Solo suras de la 1 a la 77. `ReaderInfo.missingSurahs` enumera las que faltan; el reproductor las atenúa y las salta.

Excepto por Abdul Basit, las aleyas de estos recitadores se extraen de los archivos de la sura, por lo que cada aleya se descarga antes de reproducirse.

### Recitadores personalizados {#custom-reciters}

Los usuarios eligen un recitador desde el reproductor de audio. Para usar tu propia lista para Hafs, configúrala **antes** de abrir cualquier pantalla del Corán:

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

Para las otras riwayat, cambia las listas en `ReadersConstants.riwayahAyahReaders` y `riwayahSurahReaders`. El `index` de cada recitador es su posición en su lista:

```dart
final warsh = ReadersConstants.riwayahSurahReaders[QuranRecitation.warsh]!;
warsh.add(ReaderInfo(
  index: warsh.length,
  name: 'My Reciter',
  readerNamePath: 'reciter_folder/', // 001.mp3 … 114.mp3
  url: 'https://example.com/quran/',
));
```

## Icono de notificación {#notification-icon}

La notificación de reproducción en segundo plano (Android, iOS, macOS) muestra el logo del paquete por defecto. Está incluido en el paquete, por lo que funciona sin conexión. Para mostrar tu propio icono, pásalo a `init`, para que se utilice independientemente de qué pantalla inicie el audio:

```dart
await QuranLibrary.init(
  appIconPathForPlayAudioInBackground: 'assets/images/app_icon.png',
);
```

Las pantallas también lo aceptan: `appIconPathForPlayAudioInBackground` en `QuranLibraryScreen`, o `appIconUrlForPlayAudioInBackground` en `QuranPagesScreen` y `SurahDisplayScreen`. Esto se aplica solo después de que esa pantalla haya sido abierta, por lo que el audio iniciado desde `SurahAudioScreen` o tu propio reproductor antes de eso mostrará el logo del paquete. También puedes configurarlo desde el código:

```dart
await AudioCtrl.instance.updateAppIconUrl('assets/images/app_icon.png');
await AudioCtrl.instance.resetAppIconToDefault();
```

Valores aceptados:

| Formato | Ejemplo |
| --- | --- |
| Cualquier asset declarado en tu `pubspec.yaml` | `assets/images/app_icon.png`, `images/logo.png`, `packages/my_pkg/icon.png` |
| URL `http(s)` (requiere internet) | `https://example.com/icon.png` |
| URI `file://` o ruta de archivo absoluta | `/data/user/0/…/icon.png` |

Si el icono no se puede cargar, se utiliza el logo del paquete. Llamar a `updateAppIconUrl` nuevamente con el mismo valor no hace nada.

## Estilos de audio {#audio-styles}

- `ayahStyle: AyahAudioStyle.defaults(...)`: la barra del reproductor de aleyas y el diálogo del recitador.
- `surahStyle: SurahAudioStyle.defaults(...)`: el reproductor de sura.
- `ayahDownloadManagerStyle: AyahDownloadManagerStyle.defaults(...)`: la hoja del gestor de descargas de aleyas.

## Ejemplo completo {#complete-example}

<details>
<summary>Expandir</summary>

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
