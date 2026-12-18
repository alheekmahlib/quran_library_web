---
title: "Ses Çalma"
order: 16
anchor: "audio-playback"
version: "5.3.0"
sourceHash: "bf69ff391692"
machine: true
---
<!-- ترجمة آلية للأصل الإنجليزي بـ scripts/translate.mjs. بعد مراجعتها غيّر machine إلى false. -->

Çalma işlemi, sistem medya kontrolleri ile arka planda çalışır (bkz. [Platform Kurulumu](../platform-setup/)).

## Ayet çalma {#ayah-playback}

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

### Bir surenin ayetlerinin nasıl çalındığı {#how-a-surahs-ayahs-are-played}

`playSingleAyah` değeri `false` olduğunda ve sure tam olarak indirilmemişse, `AyahPlaybackMode` ne olacağına karar verir:

| Mod | Davranış |
|---|---|
| `downloadFirst` (varsayılan) | Sure üzerinde ayet indirme yöneticisini açar. İndirme bittiğinde çalma kendiliğinden başlar veya **İndirmeden hemen oynat** seçeneği ile akış (streaming) yoluyla hemen başlar. |
| `streamAndSave` | Eksik ayetleri akış yoluyla oynatarak hemen başlar ve surenin çevrimdışı kullanılabilmesi için sonraki 5 ayeti arka planda kaydeder. Etkinleştirilmediği sürece mobil veri üzerinden kaydetme kapalıdır. |
| `streamOnly` | Akış yoluyla hemen başlar; hiçbir şey kaydedilmez. |

Kullanıcılar modu ayet indirme yöneticisinin üst kısmından seçer ve seçim kaydedilir. Web üzerinde her mod akış yoluyla çalışır.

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

## Sure çalma {#surah-playback}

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

Kullanıcı uygulamadan ayrıldığında indirmelerin devam etmesini sağlamak için bir arka plan indirme servisi bağlayın: bkz. [Özel downloader](../advanced/#custom-downloader-background-downloads).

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

Kullanıcılar ses oynatıcıdan bir kâri seçer. Kendi listenizi kullanmak için, herhangi bir Kur'an ekranını açmadan **önce** ayarlayın:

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

## Bildirim ikonu {#notification-icon}

Arka plan çalma bildirimi (Android, iOS, macOS) varsayılan olarak paket logosunu gösterir. Paket içine dahil edilmiştir, bu nedenle çevrimdışı çalışır. Kendi ikonunuzu göstermek için bunu ekrana iletin: `QuranLibraryScreen` üzerinde `appIconPathForPlayAudioInBackground` veya `QuranPagesScreen` ve `SurahDisplayScreen` üzerinde `appIconUrlForPlayAudioInBackground`. Ayrıca kod üzerinden de ayarlayabilirsiniz:

```dart
await AudioCtrl.instance.updateAppIconUrl('assets/images/app_icon.png');
await AudioCtrl.instance.resetAppIconToDefault();
```

Kabul edilen değerler:

| Form | Örnek |
| --- | --- |
| `pubspec.yaml` dosyanızda tanımlanmış herhangi bir asset | `assets/images/app_icon.png`, `images/logo.png`, `packages/my_pkg/icon.png` |
| `http(s)` URL (internet gerektirir) | `https://example.com/icon.png` |
| `file://` URI veya mutlak dosya yolu | `/data/user/0/…/icon.png` |

İkon yüklenemezse paket logosu kullanılır. `updateAppIconUrl` metodunu aynı değerle tekrar çağırmak bir işlem yapmaz.

## Ses stilleri {#audio-styles}

- `ayahStyle: AyahAudioStyle.defaults(...)`: ayet oynatıcı çubuğu ve kâri diyaloğu.
- `surahStyle: SurahAudioStyle.defaults(...)`: sure oynatıcısı.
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
