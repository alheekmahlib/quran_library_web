---
title: "تشغيل الصوت"
order: 17
anchor: "audio-playback"
version: "6.0.0"
sourceHash: "5e4ea5ea8034"
machine: true
---
<!-- ترجمة آلية للأصل الإنجليزي بـ scripts/translate.mjs. بعد مراجعتها غيّر machine إلى false. -->

يعمل التشغيل في الخلفية مع عناصر تحكم الوسائط الخاصة بالنظام (راجع [إعداد المنصة](../platform-setup/)).

## تشغيل الآية {#ayah-playback}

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

### كيف يتم تشغيل آيات السورة {#how-a-surahs-ayahs-are-played}

عندما تكون قيمة `playSingleAyah` هي `false` ولم يتم تحميل السورة بالكامل، يحدد `AyahPlaybackMode` ما سيحدث:

| النمط | السلوك |
|---|---|
| `downloadFirst` (الافتراضي) | يفتح مدير تحميل الآيات الخاص بالسورة. يبدأ التشغيل تلقائياً عند انتهاء التحميل، أو فوراً عبر البث باستخدام **التشغيل الآن بدون تحميل**. |
| `streamAndSave` | يبدأ فوراً عبر بث الآيات المفقودة وحفظ الـ 5 آيات التالية في الخلفية لتصبح السورة متاحة دون اتصال بالإنترنت. يتم إيقاف الحفظ عبر بيانات الهاتف ما لم يتم تفعيله. |
| `streamOnly` | يبدأ فوراً عبر البث؛ ولا يتم حفظ أي شيء. |

يختار المستخدمون النمط من أعلى مدير تحميل الآيات، ويتم حفظ الاختيار. في الويب، يقوم كل نمط بالبث.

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

## تشغيل السورة {#surah-playback}

```dart
await quran.playSurah(context: context, surahNumber: 18);
await quran.seekToNextSurah();      // after An-Nas, wraps around to Al-Fatihah
await quran.seekToPreviousSurah();  // before Al-Fatihah, wraps around to An-Nas
```

## التحميلات دون اتصال بالإنترنت {#offline-downloads}

```dart
await quran.startDownloadSurah(surahNumber: 2); // plays it instead if already downloaded
quran.cancelDownloadSurah();                    // deletes the partial files
```

للحفاظ على استمرار التحميلات عند مغادرة المستخدم للتطبيق، قم بتوصيل خدمة تحميل في الخلفية: راجع [المُحمل المخصص](../advanced/#custom-downloader-background-downloads).

## الاستئناف {#resume}

يتم حفظ آخر موضع تلقائياً.

```dart
int surah        = quran.currentAndLastSurahNumber;
String asText    = quran.formatLastPositionToTime;      // "05:23"
Duration asTime  = quran.formatLastPositionToDuration;
await quran.playLastPosition();
```

## القراء {#reciters}

تتبع قائمة القراء الرواية المعروضة.

### حفص {#hafs}

| آية بآية (12) | سورة كاملة (22) |
| --- | --- |
| عبد الباسط، المنشاوي، الحصري، أحمد العجمي، ماهر المعيقلي، سعود الشريم، عبد الله الجهني، فارس عباد، محمد أيوب، ماهر المعيقلي (مجود)، ياسر الدوسري (مجود)، علي جابر | جميع قراء الآيات، بالإضافة إلى سعد الغامدي، مصطفى العزاوي، ناصر القطامي، قادر الكردي، شيرزاد طاهر، عبد الرحمن الأوسي، وديع اليمني، ياسر الدوسري، أحمد النفيس (مجود)، بدر التركي |

### الروايات الأخرى {#other-riwayat}

| الرواية | القراء (آية بآية وسورة كاملة) |
| --- | --- |
| **ورش** | عبد الباسط، القارئ ياسين، هشام لحراز ¹، لايون الكوشي، إبراهيم الدوسري، والحصري (سورة كاملة فقط) |
| **قالون** | الحصري، الدكالي محمد العليم، الحذيفي، أحمد الترابلسي، إبراهيم خضيدان |
| **شعبة** | الحذيفي، أحمد دبان، مفتاح السلطاني ² |
| **الدوري** | الحصري، أحمد دبان، الفاتح محمد الزبير، مفتاح السلطاني |

¹ لا يوجد تسجيل للسورة 33. ² السور من 1 إلى 77 فقط. تسرد `ReaderInfo.missingSurahs` السور المفقودة؛ ويقوم المشغل بتعتيمها وتخطيها.

باستثناء عبد الباسط، يتم قص آيات هؤلاء القراء من ملفات السور، لذا يتم تحميل كل آية قبل تشغيلها.

### القراء المخصصون {#custom-reciters}

يختار المستخدمون القارئ من مشغل الصوت. لاستخدام قائمتك الخاصة لرواية حفص، قم بتعيينها **قبل** فتح أي شاشة للقرآن:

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

بالنسبة للروايات الأخرى، قم بتغيير القوائم في `ReadersConstants.riwayahAyahReaders` و `riwayahSurahReaders`. يمثل الـ `index` لكل قارئ موقعه في قائمته:

```dart
final warsh = ReadersConstants.riwayahSurahReaders[QuranRecitation.warsh]!;
warsh.add(ReaderInfo(
  index: warsh.length,
  name: 'My Reciter',
  readerNamePath: 'reciter_folder/', // 001.mp3 … 114.mp3
  url: 'https://example.com/quran/',
));
```

## أيقونة الإشعارات {#notification-icon}

يظهر إشعار التشغيل في الخلفية (Android, iOS, macOS) شعار المكتبة بشكل افتراضي. وهو مدمج، لذا يعمل دون اتصال بالإنترنت. لإظهار أيقونتك الخاصة، قم بتمريرها إلى `init` ليتم استخدامها بغض النظر عن الشاشة التي تبدأ الصوت:

```dart
await QuranLibrary.init(
  appIconPathForPlayAudioInBackground: 'assets/images/app_icon.png',
);
```

تقبل الشاشات ذلك أيضاً: `appIconPathForPlayAudioInBackground` في `QuranLibraryScreen` ، أو `appIconUrlForPlayAudioInBackground` في `QuranPagesScreen` و `SurahDisplayScreen`. يتم تطبيق ذلك فقط بعد فتح تلك الشاشة، لذا فإن الصوت الذي يبدأ من `SurahAudioScreen` أو مشغلك الخاص قبل ذلك سيظهر شعار المكتبة. يمكنك أيضاً ضبطه من الكود:

```dart
await AudioCtrl.instance.updateAppIconUrl('assets/images/app_icon.png');
await AudioCtrl.instance.resetAppIconToDefault();
```

القيم المقبولة:

| الصيغة | مثال |
| --- | --- |
| أي asset مُعلن في `pubspec.yaml` الخاص بك | `assets/images/app_icon.png`, `images/logo.png`, `packages/my_pkg/icon.png` |
| رابط `http(s)` URL (يتطلب إنترنت) | `https://example.com/icon.png` |
| معرف `file://` URI أو مسار ملف مطلق | `/data/user/0/…/icon.png` |

إذا تعذر تحميل الأيقونة، يتم استخدام شعار المكتبة. استدعاء `updateAppIconUrl` مرة أخرى بنفس القيمة لن يؤدي إلى أي تغيير.

## أنماط الصوت {#audio-styles}

- `ayahStyle: AyahAudioStyle.defaults(...)`: شريط مشغل الآية وحوار القارئ.
- `surahStyle: SurahAudioStyle.defaults(...)`: مشغل السورة.
- `ayahDownloadManagerStyle: AyahDownloadManagerStyle.defaults(...)`: ورقة مدير تحميل الآيات.

## مثال كامل {#complete-example}

<details>
<summary>توسيع</summary>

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
