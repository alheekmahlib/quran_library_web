---
title: "Mainan Audio"
order: 17
anchor: "audio-playback"
version: "6.0.0"
sourceHash: "5e4ea5ea8034"
machine: true
---
<!-- ترجمة آلية للأصل الإنجليزي بـ scripts/translate.mjs. بعد مراجعتها غيّر machine إلى false. -->

Mainan berjalan di latar belakang dengan kawalan media sistem (lihat [Platform Setup](../platform-setup/)).

## Mainan ayat {#ayah-playback}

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

### Bagaimana ayat surah dimainkan {#how-a-surahs-ayahs-are-played}

Apabila `playSingleAyah` adalah `false` dan surah tidak dimuat turun sepenuhnya, `AyahPlaybackMode` menentukan apa yang berlaku:

| Mod | Tingkah Laku |
|---|---|
| `downloadFirst` (lalai) | Membuka pengurus muat turun ayat pada surah tersebut. Mainan bermula secara automatik apabila muat turun selesai, atau serta-merta dengan penstriman menggunakan **Main sekarang tanpa memuat turun**. |
| `streamAndSave` | Bermula serta-merta, menstrim ayat yang hilang dan menyimpan 5 ayat seterusnya di latar belakang supaya surah tersedia secara luar talian. Penyimpanan pada data mudah alih adalah dimatikan melainkan diaktifkan. |
| `streamOnly` | Bermula serta-merta dengan penstriman; tiada apa yang disimpan. |

Pengguna memilih mod di bahagian atas pengurus muat turun ayat, dan pilihan tersebut disimpan. Pada web, setiap mod menggunakan penstriman.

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

## Mainan surah {#surah-playback}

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

Untuk memastikan muat turun berterusan apabila pengguna meninggalkan aplikasi, pasangkan perkhidmatan muat turun latar belakang: lihat [Custom downloader](../advanced/#custom-downloader-background-downloads).

## Sambung semula {#resume}

Kedudukan terakhir disimpan secara automatik.

```dart
int surah        = quran.currentAndLastSurahNumber;
String asText    = quran.formatLastPositionToTime;      // "05:23"
Duration asTime  = quran.formatLastPositionToDuration;
await quran.playLastPosition();
```

## Qari {#reciters}

Senarai qari mengikut riwayah yang dipaparkan.

### Hafs {#hafs}

| Ayat-demi-ayat (12) | Surah penuh (22) |
| --- | --- |
| Abdul Basit, Al-Minshawi, Al-Husary, Ahmed Al-Ajmi, Maher Al-Muaiqly, Saud Al-Shuraim, Abdullah Al-Juhany, Fares Abbad, Muhammad Ayyub, Maher Al-Muaiqly (Mujawwad), Yasser Al-Dosari (Mujawwad), Ali Jaber | Semua qari ayat, ditambah Saad Al-Ghamdi, Mustafa Al-Azzawi, Nasser Al-Qatami, Qader Al-Kurdi, Shirzad Taher, Abdulrahman Al-Ousi, Wadee Al-Yamani, Yasser Al-Dosari, Ahmed Al-Nufais (Mujawwad), Badr Al-Turki |

### Riwayat lain {#other-riwayat}

| Riwayah | Qari (ayat-demi-ayat dan surah penuh) |
| --- | --- |
| **Warsh** | Abdul Basit, Al-Qari' Yassen, Hicham Lharraz ¹, Laayoun El Kouchi, Ibrahim Al-Dosari, dan Al-Husary (surah penuh sahaja) |
| **Qālūn** | Al-Husary, Al-Dokali Mohammad Al-Alim, Al-Hudhaifi, Ahmad Al-Tarabulsi, Ibrahim Kshidan |
| **Shuʿbah** | Al-Hudhaifi, Ahmad Deban, Muftah Al-Sultani ² |
| **Al-Dūrī** | Al-Husary, Ahmad Deban, Al-Fateh Mohammad Al-Zubair, Muftah Al-Sultani |

¹ Tiada rakaman untuk surah 33. ² Surah 1 hingga 77 sahaja. `ReaderInfo.missingSurahs` menyenaraikan surah yang hilang; pemain akan meredupkan dan melangkau surah tersebut.

Kecuali Abdul Basit, ayat-ayat qari ini dipotong daripada fail surah, jadi setiap ayat dimuat turun sebelum ia dimainkan.

### Qari tersuai {#custom-reciters}

Pengguna memilih qari daripada pemain audio. Untuk menggunakan senarai anda sendiri bagi Hafs, tetapkannya **sebelum** membuka mana-mana skrin al-Quran:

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

Untuk riwayat lain, tukar senarai dalam `ReadersConstants.riwayahAyahReaders` dan `riwayahSurahReaders`. `index` bagi setiap qari adalah kedudukannya dalam senarai tersebut:

```dart
final warsh = ReadersConstants.riwayahSurahReaders[QuranRecitation.warsh]!;
warsh.add(ReaderInfo(
  index: warsh.length,
  name: 'My Reciter',
  readerNamePath: 'reciter_folder/', // 001.mp3 … 114.mp3
  url: 'https://example.com/quran/',
));
```

## Ikon notifikasi {#notification-icon}

Notifikasi mainan latar belakang (Android, iOS, macOS) memaparkan logo pakej secara lalai. Ia disertakan sekali, jadi ia berfungsi secara luar talian. Untuk memaparkan ikon anda sendiri, hantarkannya ke `init`, supaya ia digunakan tidak kira skrin mana yang memulakan audio:

```dart
await QuranLibrary.init(
  appIconPathForPlayAudioInBackground: 'assets/images/app_icon.png',
);
```

Skrin-skrin juga menerimanya: `appIconPathForPlayAudioInBackground` pada `QuranLibraryScreen`, atau `appIconUrlForPlayAudioInBackground` pada `QuranPagesScreen` dan `SurahDisplayScreen`. Ia hanya akan diaplikasikan selepas skrin tersebut dibuka, jadi audio yang dimulakan dari `SurahAudioScreen` atau pemain anda sendiri sebelum itu akan memaparkan logo pakej. Anda juga boleh menetapkannya melalui kod:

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

Jika ikon tidak dapat dimuatkan, logo pakej akan digunakan. Memanggil `updateAppIconUrl` sekali lagi dengan nilai yang sama tidak akan melakukan apa-apa.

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
