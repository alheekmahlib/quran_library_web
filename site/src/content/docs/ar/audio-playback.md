---
title: "تشغيل الصوت"
order: 16
anchor: "audio-playback"
version: "5.2.0"
sourceHash: "db94006fab25"
machine: true
---
<!-- ترجمة آلية للأصل الإنجليزي بـ scripts/translate.mjs. بعد مراجعتها غيّر machine إلى false. -->

يعمل التشغيل في الخلفية مع أدوات التحكم في الوسائط من النظام (انظر [إعداد المنصات](../platform-setup/)).

## تشغيل الآيات {#ayah-playback}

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

## تشغيل السور {#surah-playback}

```dart
await quran.playSurah(context: context, surahNumber: 18);
await quran.seekToNextSurah();      // after An-Nas, wraps around to Al-Fatihah
await quran.seekToPreviousSurah();  // before Al-Fatihah, wraps around to An-Nas
```

## التنزيل للاستماع دون اتصال {#offline-downloads}

```dart
await quran.startDownloadSurah(surahNumber: 2); // plays it instead if already downloaded
quran.cancelDownloadSurah();                    // deletes the partial files
```

## الاستئناف {#resume}

يُحفظ آخر موضع تلقائيًا.

```dart
int surah        = quran.currentAndLastSurahNumber;
String asText    = quran.formatLastPositionToTime;      // "05:23"
Duration asTime  = quran.formatLastPositionToDuration;
await quran.playLastPosition();
```

## القرّاء {#reciters}

| آيةً آية (12) | السورة كاملة (22) |
| --- | --- |
| عبد الباسط، المنشاوي، الحصري، أحمد العجمي، ماهر المعيقلي، سعود الشريم، عبد الله الجهني، فارس عباد، محمد أيوب، ماهر المعيقلي (مجوَّد)، ياسر الدوسري (مجوَّد)، علي جابر | قرّاء الآيات كلهم، ومعهم سعد الغامدي، مصطفى العزاوي، ناصر القطامي، قادر الكردي، شيرزاد طاهر، عبد الرحمن العوسي، وديع اليمني، ياسر الدوسري، أحمد النفيس (مجوَّد)، بدر التركي |

يختار المستخدمون القارئ من مشغّل الصوت. ولاستخدام قائمتك الخاصة، اضبطها **قبل** فتح أي شاشة قرآن:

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

## أيقونة الإشعار {#notification-icon}

إشعار التشغيل في الخلفية (Android وiOS وmacOS) يعرض شعار المكتبة افتراضيًا. وهو مضمَّن، فيعمل دون اتصال. لعرض أيقونتك، مرّرها إلى الشاشة: `appIconPathForPlayAudioInBackground` في `QuranLibraryScreen`، أو `appIconUrlForPlayAudioInBackground` في `QuranPagesScreen` و`SurahDisplayScreen`. ويمكنك أيضًا ضبطها من الكود:

```dart
await AudioCtrl.instance.updateAppIconUrl('assets/images/app_icon.png');
await AudioCtrl.instance.resetAppIconToDefault();
```

القيم المقبولة:

| الصيغة | مثال |
| --- | --- |
| أي ملف أصول مُعلَن في `pubspec.yaml` | `assets/images/app_icon.png`، `images/logo.png`، `packages/my_pkg/icon.png` |
| رابط `http(s)` (يحتاج إلى اتصال) | `https://example.com/icon.png` |
| رابط `file://` أو مسار ملف مطلق | `/data/user/0/…/icon.png` |

إن تعذّر تحميل الأيقونة استُخدم شعار المكتبة. واستدعاء `updateAppIconUrl` مرة أخرى بالقيمة نفسها لا يفعل شيئًا.

## تنسيقات الصوت {#audio-styles}

- `ayahStyle: AyahAudioStyle.defaults(...)`: شريط مشغّل الآيات ونافذة اختيار القارئ.
- `surahStyle: SurahAudioStyle.defaults(...)`: مشغّل السور.
- `ayahDownloadManagerStyle: AyahDownloadManagerStyle.defaults(...)`: لوحة إدارة تنزيل الآيات.

## مثال كامل {#complete-example}

<details>
<summary>عرض</summary>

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
