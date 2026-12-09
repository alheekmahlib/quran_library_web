---
title: "Pemutaran Audio"
order: 16
anchor: "audio-playback"
version: "5.2.0"
sourceHash: "db94006fab25"
machine: true
---
<!-- ترجمة آلية للأصل الإنجليزي بـ scripts/translate.mjs. بعد مراجعتها غيّر machine إلى false. -->

Pemutaran berjalan di latar belakang dengan kontrol media sistem (lihat [Pengaturan Platform](../platform-setup/)).

## Pemutaran ayat {#ayah-playback}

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

## Pemutaran surah {#surah-playback}

```dart
await quran.playSurah(context: context, surahNumber: 18);
await quran.seekToNextSurah();      // after An-Nas, wraps around to Al-Fatihah
await quran.seekToPreviousSurah();  // before Al-Fatihah, wraps around to An-Nas
```

## Unduhan offline {#offline-downloads}

```dart
await quran.startDownloadSurah(surahNumber: 2); // plays it instead if already downloaded
quran.cancelDownloadSurah();                    // deletes the partial files
```

## Melanjutkan {#resume}

Posisi terakhir disimpan otomatis.

```dart
int surah        = quran.currentAndLastSurahNumber;
String asText    = quran.formatLastPositionToTime;      // "05:23"
Duration asTime  = quran.formatLastPositionToDuration;
await quran.playLastPosition();
```

## Qari {#reciters}

| Ayat demi ayat (12) | Surah lengkap (22) |
| --- | --- |
| Abdul Basit, Al-Minshawi, Al-Husary, Ahmed Al-Ajmi, Maher Al-Muaiqly, Saud Al-Shuraim, Abdullah Al-Juhany, Fares Abbad, Muhammad Ayyub, Maher Al-Muaiqly (Mujawwad), Yasser Al-Dosari (Mujawwad), Ali Jaber | Semua qari ayat, ditambah Saad Al-Ghamdi, Mustafa Al-Azzawi, Nasser Al-Qatami, Qader Al-Kurdi, Shirzad Taher, Abdulrahman Al-Ousi, Wadee Al-Yamani, Yasser Al-Dosari, Ahmed Al-Nufais (Mujawwad), Badr Al-Turki |

Pengguna memilih qari dari pemutar audio. Untuk menggunakan daftar Anda sendiri, setel **sebelum** membuka layar Al-Qur'an apa pun:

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

## Ikon notifikasi {#notification-icon}

Notifikasi pemutaran latar belakang (Android, iOS, macOS) menampilkan logo paket secara bawaan. Logo ini sudah disertakan, jadi berfungsi secara offline. Untuk menampilkan ikon Anda sendiri, berikan ke layar: `appIconPathForPlayAudioInBackground` pada `QuranLibraryScreen`, atau `appIconUrlForPlayAudioInBackground` pada `QuranPagesScreen` dan `SurahDisplayScreen`. Anda juga dapat menyetelnya dari kode:

```dart
await AudioCtrl.instance.updateAppIconUrl('assets/images/app_icon.png');
await AudioCtrl.instance.resetAppIconToDefault();
```

Nilai yang diterima:

| Bentuk | Contoh |
| --- | --- |
| Aset apa pun yang dideklarasikan di `pubspec.yaml` Anda | `assets/images/app_icon.png`, `images/logo.png`, `packages/my_pkg/icon.png` |
| URL `http(s)` (memerlukan internet) | `https://example.com/icon.png` |
| URI `file://` atau path file absolut | `/data/user/0/…/icon.png` |

Jika ikon tidak dapat dimuat, logo paket yang digunakan. Memanggil `updateAppIconUrl` lagi dengan nilai yang sama tidak melakukan apa-apa.

## Gaya audio {#audio-styles}

- `ayahStyle: AyahAudioStyle.defaults(...)`: bilah pemutar ayat dan dialog qari.
- `surahStyle: SurahAudioStyle.defaults(...)`: pemutar surah.
- `ayahDownloadManagerStyle: AyahDownloadManagerStyle.defaults(...)`: lembar pengelola unduhan ayat.

## Contoh lengkap {#complete-example}

<details>
<summary>Tampilkan</summary>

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
