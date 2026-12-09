---
title: "Ses Oynatma"
order: 16
anchor: "audio-playback"
version: "5.2.0"
sourceHash: "db94006fab25"
machine: true
---
<!-- ترجمة آلية للأصل الإنجليزي بـ scripts/translate.mjs. بعد مراجعتها غيّر machine إلى false. -->

Oynatma, sistem medya kontrolleriyle arka planda çalışır (bkz. [Platform Kurulumu](../platform-setup/)).

## Ayet oynatma {#ayah-playback}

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

## Sure oynatma {#surah-playback}

```dart
await quran.playSurah(context: context, surahNumber: 18);
await quran.seekToNextSurah();      // after An-Nas, wraps around to Al-Fatihah
await quran.seekToPreviousSurah();  // before Al-Fatihah, wraps around to An-Nas
```

## Çevrimdışı indirmeler {#offline-downloads}

```dart
await quran.startDownloadSurah(surahNumber: 2); // plays it instead if already downloaded
quran.cancelDownloadSurah();                    // deletes the partial files
```

## Devam etme {#resume}

Son konum otomatik olarak kaydedilir.

```dart
int surah        = quran.currentAndLastSurahNumber;
String asText    = quran.formatLastPositionToTime;      // "05:23"
Duration asTime  = quran.formatLastPositionToDuration;
await quran.playLastPosition();
```

## Kâriler {#reciters}

| Ayet ayet (12) | Tam sure (22) |
| --- | --- |
| Abdul Basit, Al-Minshawi, Al-Husary, Ahmed Al-Ajmi, Maher Al-Muaiqly, Saud Al-Shuraim, Abdullah Al-Juhany, Fares Abbad, Muhammad Ayyub, Maher Al-Muaiqly (Mujawwad), Yasser Al-Dosari (Mujawwad), Ali Jaber | Tüm ayet kârileri, ayrıca Saad Al-Ghamdi, Mustafa Al-Azzawi, Nasser Al-Qatami, Qader Al-Kurdi, Shirzad Taher, Abdulrahman Al-Ousi, Wadee Al-Yamani, Yasser Al-Dosari, Ahmed Al-Nufais (Mujawwad), Badr Al-Turki |

Kullanıcılar kâriyi ses oynatıcıdan seçer. Kendi listenizi kullanmak için herhangi bir Kur'an ekranını açmadan **önce** ayarlayın:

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

## Bildirim simgesi {#notification-icon}

Arka plan oynatma bildirimi (Android, iOS, macOS) varsayılan olarak paket logosunu gösterir. Logo pakete dahildir, bu yüzden çevrimdışı çalışır. Kendi simgenizi göstermek için ekrana verin: `QuranLibraryScreen` üzerinde `appIconPathForPlayAudioInBackground`, `QuranPagesScreen` ve `SurahDisplayScreen` üzerinde `appIconUrlForPlayAudioInBackground`. Koddan da ayarlayabilirsiniz:

```dart
await AudioCtrl.instance.updateAppIconUrl('assets/images/app_icon.png');
await AudioCtrl.instance.resetAppIconToDefault();
```

Kabul edilen değerler:

| Biçim | Örnek |
| --- | --- |
| `pubspec.yaml` dosyanızda tanımlı herhangi bir varlık | `assets/images/app_icon.png`, `images/logo.png`, `packages/my_pkg/icon.png` |
| `http(s)` URL'si (internet gerekir) | `https://example.com/icon.png` |
| `file://` URI'si veya mutlak dosya yolu | `/data/user/0/…/icon.png` |

Simge yüklenemezse paket logosu kullanılır. `updateAppIconUrl` metodunu aynı değerle yeniden çağırmak hiçbir şey yapmaz.

## Ses stilleri {#audio-styles}

- `ayahStyle: AyahAudioStyle.defaults(...)`: ayet oynatıcı çubuğu ve kâri iletişim kutusu.
- `surahStyle: SurahAudioStyle.defaults(...)`: sure oynatıcı.
- `ayahDownloadManagerStyle: AyahDownloadManagerStyle.defaults(...)`: ayet indirme yöneticisi sayfası.

## Tam örnek {#complete-example}

<details>
<summary>Genişlet</summary>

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
