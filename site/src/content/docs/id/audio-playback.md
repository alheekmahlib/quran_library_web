---
title: "Pemutaran Audio"
order: 17
anchor: "audio-playback"
version: "6.0.0"
sourceHash: "5e4ea5ea8034"
machine: true
---
<!-- ترجمة آلية للأصل الإنجليزي بـ scripts/translate.mjs. بعد مراجعتها غيّر machine إلى false. -->

Pemutaran berjalan di latar belakang dengan kontrol media sistem (lihat [Platform Setup](../platform-setup/)).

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

### Bagaimana ayat-ayat surah diputar {#how-a-surahs-ayahs-are-played}

Ketika `playSingleAyah` bernilai `false` dan surah belum diunduh sepenuhnya, `AyahPlaybackMode` menentukan apa yang terjadi:

| Mode | Perilaku |
|---|---|
| `downloadFirst` (default) | Membuka pengelola unduhan ayat pada surah tersebut. Pemutaran dimulai secara otomatis saat unduhan selesai, atau segera dengan streaming menggunakan **Putar sekarang tanpa mengunduh**. |
| `streamAndSave` | Dimulai seketika, melakukan streaming pada ayat yang belum ada dan menyimpan 5 ayat berikutnya di latar belakang agar surah tersedia secara offline. Penyimpanan pada data seluler dimatikan kecuali jika diaktifkan. |
| `streamOnly` | Dimulai seketika dengan streaming; tidak ada yang disimpan. |

Pengguna memilih mode di bagian atas pengelola unduhan ayat, dan pilihan tersebut akan disimpan. Pada web, setiap mode menggunakan streaming.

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

Untuk menjaga unduhan tetap berjalan saat pengguna meninggalkan aplikasi, pasang layanan unduhan latar belakang: lihat [Custom downloader](../advanced/#custom-downloader-background-downloads).

## Melanjutkan {#resume}

Posisi terakhir disimpan secara otomatis.

```dart
int surah        = quran.currentAndLastSurahNumber;
String asText    = quran.formatLastPositionToTime;      // "05:23"
Duration asTime  = quran.formatLastPositionToDuration;
await quran.playLastPosition();
```

## Qari {#reciters}

Daftar qari mengikuti riwayah yang sedang ditampilkan.

### Hafs {#hafs}

| Ayat-per-ayat (12) | Surah lengkap (22) |
| --- | --- |
| Abdul Basit, Al-Minshawi, Al-Husary, Ahmed Al-Ajmi, Maher Al-Muaiqly, Saud Al-Shuraim, Abdullah Al-Juhany, Fares Abbad, Muhammad Ayyub, Maher Al-Muaiqly (Mujawwad), Yasser Al-Dosari (Mujawwad), Ali Jaber | Semua qari ayat, ditambah Saad Al-Ghamdi, Mustafa Al-Azzawi, Nasser Al-Qatami, Qader Al-Kurdi, Shirzad Taher, Abdulrahman Al-Ousi, Wadee Al-Yamani, Yasser Al-Dosari, Ahmed Al-Nufais (Mujawwad), Badr Al-Turki |

### Riwayat lainnya {#other-riwayat}

| Riwayah | Qari (ayat-per-ayat dan surah lengkap) |
| --- | --- |
| **Warsh** | Abdul Basit, Al-Qari' Yassen, Hicham Lharraz ¹, Laayoun El Kouchi, Ibrahim Al-Dosari, dan Al-Husary (hanya surah lengkap) |
| **Qālūn** | Al-Husary, Al-Dokali Mohammad Al-Alim, Al-Hudhaifi, Ahmad Al-Tarabulsi, Ibrahim Kshidan |
| **Shuʿbah** | Al-Hudhaifi, Ahmad Deban, Muftah Al-Sultani ² |
| **Al-Dūrī** | Al-Husary, Ahmad Deban, Al-Fateh Mohammad Al-Zubair, Muftah Al-Sultani |

¹ Tidak ada rekaman untuk surah 33. ² Hanya surah 1 sampai 77. `ReaderInfo.missingSurahs` mencantumkan surah yang hilang; pemutar akan meredupkan dan melompati surah tersebut.

Kecuali untuk Abdul Basit, ayat-ayat dari qari ini dipotong dari file surah, sehingga setiap ayat diunduh sebelum diputar.

### Qari kustom {#custom-reciters}

Pengguna memilih qari dari pemutar audio. Untuk menggunakan daftar Anda sendiri untuk Hafs, atur **sebelum** membuka layar Al-Qur'an apa pun:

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

Untuk riwayat lainnya, ubah daftar di `ReadersConstants.riwayahAyahReaders` dan `riwayahSurahReaders`. `index` dari setiap qari adalah posisinya dalam daftar tersebut:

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

Notifikasi pemutaran latar belakang (Android, iOS, macOS) menampilkan logo paket secara default. Ini dibundel, sehingga berfungsi secara offline. Untuk menampilkan ikon Anda sendiri, kirimkan ke `init`, sehingga digunakan oleh layar mana pun yang memulai audio:

```dart
await QuranLibrary.init(
  appIconPathForPlayAudioInBackground: 'assets/images/app_icon.png',
);
```

Layar-layar juga menerimanya: `appIconPathForPlayAudioInBackground` pada `QuranLibraryScreen`, atau `appIconUrlForPlayAudioInBackground` pada `QuranPagesScreen` dan `SurahDisplayScreen`. Ikon tersebut kemudian hanya diterapkan setelah layar tersebut dibuka, sehingga audio yang dimulai dari `SurahAudioScreen` atau pemutar Anda sendiri sebelum itu akan menampilkan logo paket. Anda juga dapat mengaturnya dari kode:

```dart
await AudioCtrl.instance.updateAppIconUrl('assets/images/app_icon.png');
await AudioCtrl.instance.resetAppIconToDefault();
```

Nilai yang diterima:

| Bentuk | Contoh |
| --- | --- |
| Asset apa pun yang dideklarasikan di `pubspec.yaml` Anda | `assets/images/app_icon.png`, `images/logo.png`, `packages/my_pkg/icon.png` |
| URL `http(s)` (membutuhkan internet) | `https://example.com/icon.png` |
| URI `file://` atau jalur file absolut | `/data/user/0/…/icon.png` |

Jika ikon tidak dapat dimuat, logo paket akan digunakan. Memanggil `updateAppIconUrl` lagi dengan nilai yang sama tidak akan melakukan apa pun.

## Gaya audio {#audio-styles}

- `ayahStyle: AyahAudioStyle.defaults(...)`: bilah pemutar ayat dan dialog qari.
- `surahStyle: SurahAudioStyle.defaults(...)`: pemutar surah.
- `ayahDownloadManagerStyle: AyahDownloadManagerStyle.defaults(...)`: lembar pengelola unduhan ayat.

## Contoh lengkap {#complete-example}

<details>
<summary>Perluas</summary>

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
