---
title: "Playback of Audio"
order: 17
anchor: "audio-playback"
version: "6.0.0"
sourceHash: "5e4ea5ea8034"
machine: true
---
<!-- ترجمة آلية للأصل الإنجليزي بـ scripts/translate.mjs. بعد مراجعتها غيّر machine إلى false. -->

خوێندنەوە لە پشتەوە کار دەکات لەگەڵ کۆنترۆڵەکانی میدیای سیستم (سەیری [Platform Setup](../platform-setup/) بکە).

## Playback of Ayah {#ayah-playback}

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

### چۆن ئایەتەکانی سوورەتەکە دەخوێندرێنەوە {#how-a-surahs-ayahs-are-played}

کاتێک `playSingleAyah` یەکێکە لە `false` و سوورەتەکە بە تەواوی دابەزیوە، `AyahPlaybackMode` بڕیار دەدات چی ڕوودەدات:

| شێواز (Mode) | ڕەفتار |
|---|---|
| `downloadFirst` (دیاریکراو) | بەڕێوەبەری دابەزاندنی ئایەت لەسەر سوورەتەکە دەکاتەوە. خوێندنەوە خۆکارانە دەست پێ دەکات کاتێک دابەزاندن تەواو دەبێت، یان ڕاستەوخۆ بە شێوازی streaming بە **Play now without downloading**. |
| `streamAndSave` | ڕاستەوخۆ دەست پێ دەکات، ئایەتە نەدابەزیووەکان بە شێوازی streaming دەخوێنێتەوە و ٥ ئایەتی داهاتوو لە پشتەوە دابەزی دەخات بۆ ئەوەی سوورەتەکە بەبێ ئینتەرنێت بەردەست بێت. پاشەکەوتکردن لەسەر داتا (mobile data) کار ناکات مەگەر چالاک کرابێت. |
| `streamOnly` | ڕاستەوخۆ بە شێوازی streaming دەست پێ دەکات؛ هیچ شتێک پاشەکەوت ناکرێت. |

بەکارهێنەران شێوازەکە لە سەرەوەی بەڕێوەبەری دابەزاندنی ئایەت هەڵدەبژێرن، و هەڵبژاردەکە پاشەکەوت دەکرێت. لە web هەموو شێوازەکان بە streaming کار دەکەن.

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

## Playback of Surah {#surah-playback}

```dart
await quran.playSurah(context: context, surahNumber: 18);
await quran.seekToNextSurah();      // after An-Nas, wraps around to Al-Fatihah
await quran.seekToPreviousSurah();  // before Al-Fatihah, wraps around to An-Nas
```

## دابەزاندنی Offline {#offline-downloads}

```dart
await quran.startDownloadSurah(surahNumber: 2); // plays it instead if already downloaded
quran.cancelDownloadSurah();                    // deletes the partial files
```

بۆ ئەوەی دابەزاندنەکە بەردەوام بێت کاتێک بەکارهێنەر بەرەو دەرەوە لە ئەپەکە دەچێت، خزمەتگوزارییەکی دابەزاندنی لە پشتەوە (background download service) دابین بکە: سەیری [Custom downloader](../advanced/#custom-downloader-background-downloads) بکە.

## Resume {#resume}

دوایین شوێن (position) بە شێوەیەکی خۆکار پاشەکەوت دەکرێت.

```dart
int surah        = quran.currentAndLastSurahNumber;
String asText    = quran.formatLastPositionToTime;      // "05:23"
Duration asTime  = quran.formatLastPositionToDuration;
await quran.playLastPosition();
```

## قورئانخوێنەکان {#reciters}

لیستی قورئانخوێنەکان بەپێی ریوایەتەکە دەگۆڕێت کە پیشان دەدرێت.

### Hafs {#hafs}

| ئایەت بە ئایەت (12) | سوورەتی تەواو (22) |
| --- | --- |
| Abdul Basit, Al-Minshawi, Al-Husary, Ahmed Al-Ajmi, Maher Al-Muaiqly, Saud Al-Shuraim, Abdullah Al-Juhany, Fares Abbad, Muhammad Ayyub, Maher Al-Muaiqly (Mujawwad), Yasser Al-Dosari (Mujawwad), Ali Jaber | هەموو قورئانخوێنەکانی ئایەت، لەگەڵ Saad Al-Ghamdi, Mustafa Al-Azzawi, Nasser Al-Qatami, Qader Al-Kurdi, Shirzad Taher, Abdulrahman Al-Ousi, Wadee Al-Yamani, Yasser Al-Dosari, Ahmed Al-Nufais (Mujawwad), Badr Al-Turki |

### Riwayatەکانی تر {#other-riwayat}

| Riwayah | قورئانخوێنەکان (ئایەت بە ئایەت و سوورەتی تەواو) |
| --- | --- |
| **Warsh** | Abdul Basit, Al-Qari' Yassen, Hicham Lharraz ¹, Laayoun El Kouchi, Ibrahim Al-Dosari, و Al-Husary (تەنها سوورەتی تەواو) |
| **Qālūn** | Al-Husary, Al-Dokali Mohammad Al-Alim, Al-Hudhaifi, Ahmad Al-Tarabulsi, Ibrahim Kshidan |
| **Shuʿbah** | Al-Hudhaifi, Ahmad Deban, Muftah Al-Sultani ² |
| **Al-Dūrī** | Al-Husary, Ahmad Deban, Al-Fateh Mohammad Al-Zubair, Muftah Al-Sultani |

¹ تۆمارکردنی سوورەتی ٣٣ نییە. ² تەنها سوورەتەکانی ١ بۆ ٧٧. `ReaderInfo.missingSurahs` ئەو سوورەتانە دەخاتە ڕیزبەندی کە نەماون؛ پلەیەرەکە ڕەنگەکەی کەم دەکاتەوە و دەچێتە سەر ئەوان.

بەجگە لە Abdul Basit، ئایەتەکانی ئەم قورئانخوێنانە لە فایلەکانی سوورەتەکە بڕدراون، بۆیە هەر ئایەتێک پێش ئەوەی بخوێندرێتەوە دابەزی دەکرێت.

### قورئانخوێنەکان بە شێوەی تایبەت {#custom-reciters}

بەکارهێنەران قورئانخوێنێک لە پلەیەری دەنگەکە هەڵدەبژێرن. بۆ بەکارهێنانی لیستی خۆت بۆ Hafs، پێش ئەوەی هەر شاشەیەکی قورئان بکەیتەوە ڕێکی بخە:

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

بۆ ریوایەتەکانی تر، لیستی ناو `ReadersConstants.riwayahAyahReaders` و `riwayahSurahReaders` بگۆڕە. `index`ی هەر قورئانخوێنێک پێگەیەتی لە لیستی خۆیدا:

```dart
final warsh = ReadersConstants.riwayahSurahReaders[QuranRecitation.warsh]!;
warsh.add(ReaderInfo(
  index: warsh.length,
  name: 'My Reciter',
  readerNamePath: 'reciter_folder/', // 001.mp3 … 114.mp3
  url: 'https://example.com/quran/',
));
```

## ئایکۆنی ئاگادارکردنەوە {#notification-icon}

ئاگادارکردنەوەی Playback لە پشتەوە (Android, iOS, macOS) بە شێوەیەکی دیاریکراو لۆگۆی پاکێجەکە نیشان دەدات. ئەمە بەناو pakkagedا کراوە، بۆیە بەبێ ئینتەرنێت کار دەکات. بۆ نیشاندانی ئایکۆنی خۆت، ئەوەی بۆ `init` دەنێریت بەکاربهێنە، تاوەکو لە هەر شاشەیەکەوە دەنگەکە دەست پێ بکات بەکاربهێنان:

```dart
await QuranLibrary.init(
  appIconPathForPlayAudioInBackground: 'assets/images/app_icon.png',
);
```

شاشەکانیش وەک وەرگر (accept) دەیانبینێت: `appIconPathForPlayAudioInBackground` لە `QuranLibraryScreen`دا، یان `appIconUrlForPlayAudioInBackground` لە `QuranPagesScreen` و `SurahDisplayScreen`دا. دواتر تەنها دوای ئەوەی ئەو شاشەیە کراوەتەوە کار دەکات، بۆیە ئەگەر دەنگ لە `SurahAudioScreen` یان پلەیەری خۆتەوە دەست پێ بکات پێش ئەوەی ئەو شاشەیە بکرێتەوە، لۆگۆی پاکێجەکە نیشان دەدات. دەتوانیت لە ڕێگەی کۆدەوەشی ڕێکی بخەیت:

```dart
await AudioCtrl.instance.updateAppIconUrl('assets/images/app_icon.png');
await AudioCtrl.instance.resetAppIconToDefault();
```

بەهاکانی وەرگیراو:

| شێواز | نموونە |
| --- | --- |
| هەر assetێک کە لە `pubspec.yaml` دەی ڕایگەیەندیت | `assets/images/app_icon.png`, `images/logo.png`, `packages/my_pkg/icon.png` |
| URL بە شێوازی `http(s)` (ئینتەرنەت دەوێت) | `https://example.com/icon.png` |
| URI بە شێوازی `file://` یان ڕێگەی تەواوی فایل (absolute path) | `/data/user/0/…/icon.png` |

ئەگەر ئایکۆکە نەتوانرێت باربکرێت، لۆگۆی پاکێجەکە بەکاردێت. بانگکردنەوەی دووبارەی `updateAppIconUrl` بە هەمان بەها هیچ کارێکی ناکات.

## شێوازەکانی دەنگ {#audio-styles}

- `ayahStyle: AyahAudioStyle.defaults(...)`: شری ئایەت و دیالۆگی قورئانخوێن.
- `surahStyle: SurahAudioStyle.defaults(...)`: پلەیەری سوورەت.
- `ayahDownloadManagerStyle: AyahDownloadManagerStyle.defaults(...)`: پەڕەی بەڕێوەبەری دابەزاندنی ئایەت.

## نموونەیەکی تەواو {#complete-example}

<details>
<summary>زیاتر بینە</summary>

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
