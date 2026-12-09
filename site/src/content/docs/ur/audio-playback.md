---
title: "آڈیو پلے بیک"
order: 16
anchor: "audio-playback"
version: "5.2.0"
sourceHash: "db94006fab25"
machine: true
---
<!-- ترجمة آلية للأصل الإنجليزي بـ scripts/translate.mjs. بعد مراجعتها غيّر machine إلى false. -->

پلے بیک سسٹم میڈیا کنٹرولز کے ساتھ بیک گراؤنڈ میں چلتا ہے (دیکھیں [پلیٹ فارم سیٹ اپ](../platform-setup/))۔

## آیات کا پلے بیک {#ayah-playback}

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

## سورت کا پلے بیک {#surah-playback}

```dart
await quran.playSurah(context: context, surahNumber: 18);
await quran.seekToNextSurah();      // after An-Nas, wraps around to Al-Fatihah
await quran.seekToPreviousSurah();  // before Al-Fatihah, wraps around to An-Nas
```

## آف لائن ڈاؤن لوڈز {#offline-downloads}

```dart
await quran.startDownloadSurah(surahNumber: 2); // plays it instead if already downloaded
quran.cancelDownloadSurah();                    // deletes the partial files
```

## دوبارہ شروع کرنا {#resume}

آخری مقام خودکار طور پر محفوظ ہوتا ہے۔

```dart
int surah        = quran.currentAndLastSurahNumber;
String asText    = quran.formatLastPositionToTime;      // "05:23"
Duration asTime  = quran.formatLastPositionToDuration;
await quran.playLastPosition();
```

## قاری {#reciters}

| آیت بہ آیت (12) | مکمل سورت (22) |
| --- | --- |
| عبدالباسط، المنشاوی، الحصری، احمد العجمی، ماہر المعیقلی، سعود الشریم، عبداللہ الجہنی، فارس عباد، محمد ایوب، ماہر المعیقلی (مجوّد)، یاسر الدوسری (مجوّد)، علی جابر | آیات کے تمام قاری، اور ان کے علاوہ سعد الغامدی، مصطفیٰ العزاوی، ناصر القطامی، قادر الکردی، شیرزاد طاہر، عبدالرحمٰن العوسی، ودیع الیمانی، یاسر الدوسری، احمد النفیس (مجوّد)، بدر الترکی |

صارفین آڈیو پلیئر سے قاری منتخب کرتے ہیں۔ اپنی فہرست استعمال کرنے کے لیے اسے کوئی بھی قرآن اسکرین کھولنے سے **پہلے** سیٹ کریں:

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

## نوٹیفکیشن آئیکن {#notification-icon}

بیک گراؤنڈ پلے بیک کا نوٹیفکیشن (Android، iOS، macOS) پہلے سے پیکیج کا لوگو دکھاتا ہے۔ یہ پیکیج میں شامل ہے، اس لیے آف لائن کام کرتا ہے۔ اپنا آئیکن دکھانے کے لیے اسے اسکرین کو دیں: `QuranLibraryScreen` پر `appIconPathForPlayAudioInBackground`، یا `QuranPagesScreen` اور `SurahDisplayScreen` پر `appIconUrlForPlayAudioInBackground`۔ آپ اسے کوڈ سے بھی سیٹ کر سکتے ہیں:

```dart
await AudioCtrl.instance.updateAppIconUrl('assets/images/app_icon.png');
await AudioCtrl.instance.resetAppIconToDefault();
```

قابلِ قبول قدریں:

| شکل | مثال |
| --- | --- |
| آپ کی `pubspec.yaml` میں درج کوئی بھی asset | `assets/images/app_icon.png`، `images/logo.png`، `packages/my_pkg/icon.png` |
| `http(s)` URL (انٹرنیٹ درکار) | `https://example.com/icon.png` |
| `file://` URI یا فائل کا مکمل پاتھ | `/data/user/0/…/icon.png` |

اگر آئیکن لوڈ نہ ہو سکے تو پیکیج کا لوگو استعمال ہوتا ہے۔ `updateAppIconUrl` کو اسی قدر کے ساتھ دوبارہ کال کرنے سے کچھ نہیں ہوتا۔

## آڈیو اسٹائلز {#audio-styles}

- `ayahStyle: AyahAudioStyle.defaults(...)`: آیت پلیئر کی بار اور قاری کا ڈائیلاگ۔
- `surahStyle: SurahAudioStyle.defaults(...)`: سورت پلیئر۔
- `ayahDownloadManagerStyle: AyahDownloadManagerStyle.defaults(...)`: آیات کے ڈاؤن لوڈ مینیجر کی شیٹ۔

## مکمل مثال {#complete-example}

<details>
<summary>کھولیں</summary>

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
