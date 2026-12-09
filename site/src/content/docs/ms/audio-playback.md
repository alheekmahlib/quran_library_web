---
title: "Main Balik Audio"
order: 16
anchor: "audio-playback"
version: "5.2.0"
sourceHash: "db94006fab25"
machine: true
---
<!-- ترجمة آلية للأصل الإنجليزي بـ scripts/translate.mjs. بعد مراجعتها غيّر machine إلى false. -->

Main balik berjalan di latar belakang dengan kawalan media sistem (lihat [Persediaan Platform](../platform-setup/)).

## Main balik ayat {#ayah-playback}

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

## Main balik surah {#surah-playback}

```dart
await quran.playSurah(context: context, surahNumber: 18);
await quran.seekToNextSurah();      // after An-Nas, wraps around to Al-Fatihah
await quran.seekToPreviousSurah();  // before Al-Fatihah, wraps around to An-Nas
```

## Muat turun luar talian {#offline-downloads}

```dart
await quran.startDownloadSurah(surahNumber: 2); // plays it instead if already downloaded
quran.cancelDownloadSurah();                    // deletes the partial files
```

## Sambung semula {#resume}

Kedudukan terakhir disimpan secara automatik.

```dart
int surah        = quran.currentAndLastSurahNumber;
String asText    = quran.formatLastPositionToTime;      // "05:23"
Duration asTime  = quran.formatLastPositionToDuration;
await quran.playLastPosition();
```

## Qari {#reciters}

| Ayat demi ayat (12) | Surah penuh (22) |
| --- | --- |
| Abdul Basit, Al-Minshawi, Al-Husary, Ahmed Al-Ajmi, Maher Al-Muaiqly, Saud Al-Shuraim, Abdullah Al-Juhany, Fares Abbad, Muhammad Ayyub, Maher Al-Muaiqly (Mujawwad), Yasser Al-Dosari (Mujawwad), Ali Jaber | Semua qari ayat, serta Saad Al-Ghamdi, Mustafa Al-Azzawi, Nasser Al-Qatami, Qader Al-Kurdi, Shirzad Taher, Abdulrahman Al-Ousi, Wadee Al-Yamani, Yasser Al-Dosari, Ahmed Al-Nufais (Mujawwad), Badr Al-Turki |

Pengguna memilih qari dari pemain audio. Untuk menggunakan senarai anda sendiri, tetapkannya **sebelum** membuka mana-mana skrin al-Quran:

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

## Ikon pemberitahuan {#notification-icon}

Pemberitahuan main balik latar belakang (Android, iOS, macOS) memaparkan logo pakej secara lalai. Logo ini disertakan, jadi ia berfungsi di luar talian. Untuk memaparkan ikon anda sendiri, hantarkannya kepada skrin: `appIconPathForPlayAudioInBackground` pada `QuranLibraryScreen`, atau `appIconUrlForPlayAudioInBackground` pada `QuranPagesScreen` dan `SurahDisplayScreen`. Anda juga boleh menetapkannya dari kod:

```dart
await AudioCtrl.instance.updateAppIconUrl('assets/images/app_icon.png');
await AudioCtrl.instance.resetAppIconToDefault();
```

Nilai yang diterima:

| Bentuk | Contoh |
| --- | --- |
| Mana-mana aset yang diisytiharkan dalam `pubspec.yaml` anda | `assets/images/app_icon.png`, `images/logo.png`, `packages/my_pkg/icon.png` |
| URL `http(s)` (memerlukan internet) | `https://example.com/icon.png` |
| URI `file://` atau laluan fail mutlak | `/data/user/0/…/icon.png` |

Jika ikon tidak dapat dimuatkan, logo pakej digunakan. Memanggil `updateAppIconUrl` sekali lagi dengan nilai yang sama tidak melakukan apa-apa.

## Gaya audio {#audio-styles}

- `ayahStyle: AyahAudioStyle.defaults(...)`: bar pemain ayat dan dialog qari.
- `surahStyle: SurahAudioStyle.defaults(...)`: pemain surah.
- `ayahDownloadManagerStyle: AyahDownloadManagerStyle.defaults(...)`: helaian pengurus muat turun ayat.

## Contoh lengkap {#complete-example}

<details>
<summary>Kembangkan</summary>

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
