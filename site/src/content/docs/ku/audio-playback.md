---
title: "لێدانی دەنگ"
order: 16
anchor: "audio-playback"
version: "5.2.0"
sourceHash: "db94006fab25"
machine: true
---
<!-- ترجمة آلية للأصل الإنجليزي بـ scripts/translate.mjs. بعد مراجعتها غيّر machine إلى false. -->

لێدان لە پاشبنەمادا لەگەڵ کۆنترۆڵەکانی میدیای سیستەم کار دەکات (بڕوانە [ڕێکخستنی پلاتفۆرمەکان](../platform-setup/)).

## لێدانی ئایەت {#ayah-playback}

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

## لێدانی سوورەت {#surah-playback}

```dart
await quran.playSurah(context: context, surahNumber: 18);
await quran.seekToNextSurah();      // after An-Nas, wraps around to Al-Fatihah
await quran.seekToPreviousSurah();  // before Al-Fatihah, wraps around to An-Nas
```

## داگرتن بۆ بێ ئینتەرنێت {#offline-downloads}

```dart
await quran.startDownloadSurah(surahNumber: 2); // plays it instead if already downloaded
quran.cancelDownloadSurah();                    // deletes the partial files
```

## درێژەدان {#resume}

دوایین شوێن بە خۆکاری پاشەکەوت دەکرێت.

```dart
int surah        = quran.currentAndLastSurahNumber;
String asText    = quran.formatLastPositionToTime;      // "05:23"
Duration asTime  = quran.formatLastPositionToDuration;
await quran.playLastPosition();
```

## قورئانخوێنەکان {#reciters}

| ئایەت بە ئایەت (12) | سوورەتی تەواو (22) |
| --- | --- |
| عەبدولباسیت، مینشاوی، حوسەری، ئەحمەد عەجمی، ماهیر موعەیقلی، سعوود شوڕەیم، عەبدوڵا جوهەنی، فارس عەبباد، محەممەد ئەییووب، ماهیر موعەیقلی (موجەووەد)، یاسر دۆسەری (موجەووەد)، عەلی جابر | هەموو قورئانخوێنانی ئایەت، لەگەڵ سەعد غامیدی، مستەفا عەززاوی، ناسر قەتامی، قادر کوردی، شێرزاد تاهیر، عەبدولڕەحمان عووسی، وەدیع یەمانی، یاسر دۆسەری، ئەحمەد نوفەیس (موجەووەد)، بەدر تورکی |

بەکارهێنەران لە لێدەری دەنگەوە قورئانخوێن هەڵدەبژێرن. بۆ بەکارهێنانی لیستی خۆت، **پێش** کردنەوەی هەر شاشەیەکی قورئان دایبنێ:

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

## ئایکۆنی ئاگادارکردنەوە {#notification-icon}

ئاگادارکردنەوەی لێدانی پاشبنەما (Android، iOS، macOS) بە بنەڕەت لۆگۆی پاکێج پیشان دەدات. لەناو پاکێجدایە، بۆیە بێ ئینتەرنێت کار دەکات. بۆ پیشاندانی ئایکۆنی خۆت، بینێرە بۆ شاشەکە: `appIconPathForPlayAudioInBackground` لەسەر `QuranLibraryScreen`، یان `appIconUrlForPlayAudioInBackground` لەسەر `QuranPagesScreen` و `SurahDisplayScreen`. دەتوانیت لە کۆدیشەوە دایبنێیت:

```dart
await AudioCtrl.instance.updateAppIconUrl('assets/images/app_icon.png');
await AudioCtrl.instance.resetAppIconToDefault();
```

بەها پەسەندکراوەکان:

| شێوە | نموونە |
| --- | --- |
| هەر assetـێک کە لە `pubspec.yaml`ـەکەتدا ناسێنراوە | `assets/images/app_icon.png`، `images/logo.png`، `packages/my_pkg/icon.png` |
| بەستەری `http(s)` (پێویستی بە ئینتەرنێتە) | `https://example.com/icon.png` |
| URIـی `file://` یان ڕێڕەوی تەواوی فایل | `/data/user/0/…/icon.png` |

ئەگەر ئایکۆنەکە بار نەکرێت، لۆگۆی پاکێج بەکاردێت. بانگکردنەوەی `updateAppIconUrl` بە هەمان بەها هیچ ناکات.

## ستایلەکانی دەنگ {#audio-styles}

- `ayahStyle: AyahAudioStyle.defaults(...)`: شریتی لێدەری ئایەت و پەنجەرەی هەڵبژاردنی قورئانخوێن.
- `surahStyle: SurahAudioStyle.defaults(...)`: لێدەری سوورەت.
- `ayahDownloadManagerStyle: AyahDownloadManagerStyle.defaults(...)`: پەڕەی بەڕێوەبەری داگرتنی ئایەتەکان.

## نموونەی تەواو {#complete-example}

<details>
<summary>کردنەوە</summary>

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
