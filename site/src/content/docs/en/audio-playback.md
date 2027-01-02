---
title: "Audio Playback"
order: 17
anchor: "audio-playback"
version: "6.0.3"
sourceHash: "5e4ea5ea8034"
---
<!-- مولَّد من README quran_library 6.0.3 بـ scripts/sync-package.mjs — لا تعدّله هنا -->

Playback runs in the background with system media controls (see [Platform Setup](../platform-setup/)).

## Ayah playback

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

### How a surah's ayahs are played

When `playSingleAyah` is `false` and the surah is not fully downloaded, `AyahPlaybackMode` decides what happens:

| Mode | Behavior |
|---|---|
| `downloadFirst` (default) | Opens the ayah download manager on the surah. Playback starts by itself when the download finishes, or right away by streaming with **Play now without downloading**. |
| `streamAndSave` | Starts at once, streaming missing ayahs and saving the next 5 in the background so the surah becomes available offline. Saving on mobile data is off unless enabled. |
| `streamOnly` | Starts at once by streaming; nothing is saved. |

Users pick the mode at the top of the ayah download manager, and the choice is saved. On web every mode streams.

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

## Surah playback

```dart
await quran.playSurah(context: context, surahNumber: 18);
await quran.seekToNextSurah();      // after An-Nas, wraps around to Al-Fatihah
await quran.seekToPreviousSurah();  // before Al-Fatihah, wraps around to An-Nas
```

## Offline downloads

```dart
await quran.startDownloadSurah(surahNumber: 2); // plays it instead if already downloaded
quran.cancelDownloadSurah();                    // deletes the partial files
```

To keep downloads going when the user leaves the app, plug in a background download service: see [Custom downloader](../advanced/#custom-downloader-background-downloads).

## Resume

The last position is saved automatically.

```dart
int surah        = quran.currentAndLastSurahNumber;
String asText    = quran.formatLastPositionToTime;      // "05:23"
Duration asTime  = quran.formatLastPositionToDuration;
await quran.playLastPosition();
```

## Reciters

The reciter list follows the riwayah being shown.

### Hafs

| Ayah-by-ayah (12) | Full surah (22) |
| --- | --- |
| Abdul Basit, Al-Minshawi, Al-Husary, Ahmed Al-Ajmi, Maher Al-Muaiqly, Saud Al-Shuraim, Abdullah Al-Juhany, Fares Abbad, Muhammad Ayyub, Maher Al-Muaiqly (Mujawwad), Yasser Al-Dosari (Mujawwad), Ali Jaber | All ayah reciters, plus Saad Al-Ghamdi, Mustafa Al-Azzawi, Nasser Al-Qatami, Qader Al-Kurdi, Shirzad Taher, Abdulrahman Al-Ousi, Wadee Al-Yamani, Yasser Al-Dosari, Ahmed Al-Nufais (Mujawwad), Badr Al-Turki |

### Other riwayat

| Riwayah | Reciters (ayah-by-ayah and full surah) |
| --- | --- |
| **Warsh** | Abdul Basit, Al-Qari' Yassen, Hicham Lharraz ¹, Laayoun El Kouchi, Ibrahim Al-Dosari, and Al-Husary (full surah only) |
| **Qālūn** | Al-Husary, Al-Dokali Mohammad Al-Alim, Al-Hudhaifi, Ahmad Al-Tarabulsi, Ibrahim Kshidan |
| **Shuʿbah** | Al-Hudhaifi, Ahmad Deban, Muftah Al-Sultani ² |
| **Al-Dūrī** | Al-Husary, Ahmad Deban, Al-Fateh Mohammad Al-Zubair, Muftah Al-Sultani |

¹ No recording of surah 33. ² Surahs 1 to 77 only. `ReaderInfo.missingSurahs` lists the missing ones; the player dims and skips them.

Except for Abdul Basit, the ayahs of these reciters are cut from the surah files, so each ayah is downloaded before it plays.

### Custom reciters

Users pick a reciter from the audio player. To use your own list for Hafs, set it **before** opening any Qur'an screen:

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

For the other riwayat, change the lists in `ReadersConstants.riwayahAyahReaders` and `riwayahSurahReaders`. The `index` of each reciter is its position in its list:

```dart
final warsh = ReadersConstants.riwayahSurahReaders[QuranRecitation.warsh]!;
warsh.add(ReaderInfo(
  index: warsh.length,
  name: 'My Reciter',
  readerNamePath: 'reciter_folder/', // 001.mp3 … 114.mp3
  url: 'https://example.com/quran/',
));
```

## Notification icon

The background-playback notification (Android, iOS, macOS) shows the package logo by default. It is bundled, so it works offline. To show your own icon, pass it to `init`, so it is used whichever screen starts the audio:

```dart
await QuranLibrary.init(
  appIconPathForPlayAudioInBackground: 'assets/images/app_icon.png',
);
```

The screens accept it too: `appIconPathForPlayAudioInBackground` on `QuranLibraryScreen`, or `appIconUrlForPlayAudioInBackground` on `QuranPagesScreen` and `SurahDisplayScreen`. It then applies only after that screen has been opened, so audio started from `SurahAudioScreen` or your own player before that shows the package logo. You can also set it from code:

```dart
await AudioCtrl.instance.updateAppIconUrl('assets/images/app_icon.png');
await AudioCtrl.instance.resetAppIconToDefault();
```

Accepted values:

| Form | Example |
| --- | --- |
| Any asset declared in your `pubspec.yaml` | `assets/images/app_icon.png`, `images/logo.png`, `packages/my_pkg/icon.png` |
| `http(s)` URL (needs internet) | `https://example.com/icon.png` |
| `file://` URI or absolute file path | `/data/user/0/…/icon.png` |

If the icon can't be loaded, the package logo is used. Calling `updateAppIconUrl` again with the same value does nothing.

## Audio styles

- `ayahStyle: AyahAudioStyle.defaults(...)`: the ayah player bar and reciter dialog.
- `surahStyle: SurahAudioStyle.defaults(...)`: the surah player.
- `ayahDownloadManagerStyle: AyahDownloadManagerStyle.defaults(...)`: the ayah download manager sheet.

## Complete example

<details>
<summary>Expand</summary>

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
