---
title: "الشاشات والويدجتات"
order: 5
anchor: "screens--widgets"
version: "5.2.0"
sourceHash: "94868d6f7319"
machine: true
---
<!-- ترجمة آلية للأصل الإنجليزي بـ scripts/translate.mjs. بعد مراجعتها غيّر machine إلى false. -->

## QuranLibraryScreen — المصحف كاملًا {#quranlibraryscreen--the-full-mushaf}

الويدجت الرئيسي. يضم المصحف، والشريط العلوي بتبويبات الفهرس والبحث والعلامات المرجعية، ومشغّل الصوت، والتفسير، ومعلومات الكلمة، وأنماط العرض، والتمرير التلقائي، والتسميع.

```dart
class MyQuranPage extends StatelessWidget {
  const MyQuranPage({super.key});

  @override
  Widget build(BuildContext context) {
    return QuranLibraryScreen(
      parentContext: context, // required
    );
  }
}
```

### المعاملات الشائعة {#common-parameters}

| المعامل | الافتراضي | الوصف |
| --- | --- | --- |
| `parentContext` | **مطلوب** | `BuildContext` الأب. يُستخدم داخليًا لـ `MediaQuery` و`Theme` والتنقل. |
| `isDark` | `false` | الوضع الداكن. |
| `appLanguageCode` | لغة الجهاز | اللغة المستخدمة للأرقام والتسميات (`'ar'` و`'en'` و…). |
| `withPageView` | `true` | يعرض `PageView` الذي يُقلَّب بالسحب. إن كان `false` عرض الصفحة `pageIndex` وحدها. |
| `pageIndex` | `0` | الصفحة المعروضة حين يكون `withPageView` بقيمة `false`. |
| `initialDisplayMode` | `null` | نمط العرض عند فتح الشاشة. يتقدّم على النمط المحفوظ ولا يُحفظ (انظر [أنماط العرض](../display-modes/)). |
| `useDefaultAppBar` | `true` | يعرض الشريط العلوي المدمج. |
| `appBar` | `null` | شريط تطبيق مخصص يحل محل الافتراضي. |
| `isShowTabBar` | `true` | يعرض تبويبات الفهرس والبحث والعلامات المرجعية. |
| `isShowAudioSlider` | `true` | يعرض مشغّل الصوت السفلي. |
| `isShowDisplayModeBar` | `true` | يعرض شريط اختيار نمط العرض. |
| `isShowTasmeeControl` | `true` | يعرض شريط التحكم المدمج في التسميع. اجعله `false` إن بنيت شريطك الخاص. |
| `enableWordSelection` | `true` | النقر على كلمة يحددها ويفتح لوحة معلومات الكلمة. |
| `showAyahBookmarkedIcon` | `true` | يعرض أيقونة العلامة المرجعية بجانب الآيات المعلَّمة. |
| `backgroundColor`، `textColor` | السمة | خلفية الصفحة ولون نص القرآن. |
| `ayahSelectedBackgroundColor`، `ayahSelectedFontColor`، `ayahIconColor` | السمة | ألوان الآيات المحددة. |
| `bookmarksColor` | السمة | لون تمييز العلامة المرجعية. |
| `customBookmarksColor` | `null` | `Color? Function(AyahModel)`: لون العلامة المرجعية لكل آية. |
| `ayahBookmarked` | `[]` | الأرقام الفريدة للآيات التي تُعرض معلَّمة. |
| `isAyahBookmarked` | `null` | `bool Function(AyahModel)`: يحدد حالة العلامة المرجعية. يتقدّم على `ayahBookmarked` وعلى العلامات المرجعية الداخلية. |
| `appIconPathForPlayAudioInBackground` | شعار المكتبة | الأيقونة المعروضة في إشعار الوسائط من النظام (انظر [أيقونة الإشعار](../audio-playback/#notification-icon)). |
| `circularProgressWidget` | `null` | مؤشر تحميل مخصص. |

### دوال الاستدعاء {#callbacks}

| الدالة | التوقيع | تُستدعى عندما |
| --- | --- | --- |
| `onPageChanged` | `Function(int pageIndex)` | تتغير الصفحة الظاهرة. تمرّر فهرسًا **يبدأ من صفر**: الصفحة 1 تصل `0`، فرقم الصفحة هو `pageIndex + 1`. |
| `onPagePress` | `VoidCallback` | ينقر المستخدم على الصفحة. |
| `onAyahLongPress` | `void Function(LongPressStartDetails, AyahModel)` | يضغط المستخدم مطوّلًا على آية. تحل محل قائمة الآية الافتراضية. |
| `onSurahBannerPress` | `void Function(SurahNamesModel)` | ينقر المستخدم على شريط اسم السورة. |

### مثال مخصص بالكامل {#fully-customized-example}

<details>
<summary>عرض</summary>

```dart
QuranLibraryScreen(
  parentContext: context,
  isDark: isDark,
  appLanguageCode: 'ar',
  withPageView: true,
  useDefaultAppBar: true,
  isShowAudioSlider: true,
  showAyahBookmarkedIcon: false,
  backgroundColor: Theme.of(context).colorScheme.surface,
  textColor: isDark ? Colors.white : Colors.black,
  ayahSelectedBackgroundColor:
      Theme.of(context).colorScheme.primary.withValues(alpha: .2),
  ayahIconColor: Theme.of(context).colorScheme.primary,
  onPageChanged: (index) => debugPrint('Page: ${index + 1}'), // zero-based index

  basmalaStyle: BasmalaStyle(
    verticalPadding: 0.0,
    basmalaColor: isDark ? Colors.white70 : Colors.black87,
  ),
  surahInfoStyle: SurahInfoStyle.defaults(isDark: isDark, context: context)
      .copyWith(
    ayahCount: 'Ayahs',
    firstTabText: 'Surah names',
    secondTabText: 'About the surah',
    bottomSheetWidth: 500,
  ),
  ayahStyle: AyahAudioStyle.defaults(isDark: isDark, context: context)
      .copyWith(
    dialogWidth: 300,
    readersTabText: 'Reciters',
  ),
  topBarStyle: QuranTopBarStyle.defaults(isDark: isDark, context: context)
      .copyWith(
    showAudioButton: true,
    showFontsButton: false,
    tabIndexLabel: 'Index',
    tabBookmarksLabel: 'Bookmarks',
    tabSearchLabel: 'Search',
  ),
  indexTabStyle: IndexTabStyle.defaults(isDark: isDark, context: context)
      .copyWith(
    tabSurahsLabel: 'Surahs',
    tabJozzLabel: 'Juz',
  ),
  searchTabStyle: SearchTabStyle.defaults(isDark: isDark, context: context)
      .copyWith(searchHintText: 'Search'),
  bookmarksTabStyle:
      BookmarksTabStyle.defaults(isDark: isDark, context: context).copyWith(
    emptyStateText: 'No bookmarks yet',
    greenGroupText: 'Green',
    yellowGroupText: 'Yellow',
    redGroupText: 'Red',
  ),
  ayahMenuStyle: AyahMenuStyle.defaults(isDark: isDark, context: context)
      .copyWith(
    copySuccessMessage: 'Ayah copied',
    showPlayAllButton: false,
  ),
  tafsirStyle: TafsirStyle.defaults(isDark: isDark, context: context).copyWith(
    widthOfBottomSheet: 500,
    heightOfBottomSheet: MediaQuery.sizeOf(context).height * 0.9,
    changeTafsirDialogHeight: MediaQuery.sizeOf(context).height * 0.9,
    changeTafsirDialogWidth: 400,
    tafsirName: 'Tafsir',
    translateName: 'Translation',
    tafsirIsEmptyNote: 'Download the tafsir first',
    footnotesName: 'Footnotes',
  ),
  topBottomQuranStyle:
      TopBottomQuranStyle.defaults(isDark: isDark, context: context).copyWith(
    hizbName: 'Hizb',
    juzName: 'Juz',
    sajdaName: 'Sajda',
  ),
)
```

</details>

---

## QuranPagesScreen — صفحة واحدة أو مدى من الصفحات {#quranpagesscreen--one-page-or-a-range}

يعرض صفحة واحدة أو مدى من الصفحات يشمل طرفيه. مرّر `page`، أو `startPage` مع `endPage`.

```dart
// A single page
QuranPagesScreen(parentContext: context, page: 6)

// A range of pages (inclusive)
QuranPagesScreen(parentContext: context, startPage: 6, endPage: 11)

// A static view, without PageView
QuranPagesScreen(
  parentContext: context,
  startPage: 6,
  endPage: 7,
  withPageView: false,
)
```

### التمييز برمجيًا {#programmatic-highlighting}

يمكنك الجمع بين هذه المدخلات كلها. تُدمج داخليًا ولا تحل محل ما يحدده المستخدم يدويًا.

```dart
QuranPagesScreen(
  parentContext: context,
  startPage: 6,
  endPage: 11,

  // By surah → ayah numbers
  highlightedAyahNumbersBySurah: {
    18: [1, 5, 10], // Al-Kahf: ayahs 1, 5, 10
    36: [3],        // Ya-Sin: ayah 3
  },

  // By page range → ayah numbers within those pages
  highlightedAyahNumbersInPages: [
    (start: 6, end: 11, ayahs: [1, 3, 5]),
  ],

  // By surah:ayah ranges (records)
  highlightedRanges: [
    (startSurah: 2, startAyah: 15, endSurah: 2, endAyah: 25),
  ],

  // By text ranges "surah:ayah-surah:ayah" (Arabic digits are accepted too)
  highlightedRangesText: ['2:30-2:35'],

  // By unique ayah numbers (1–6236)
  highlightedAyahs: [1023, 1024, 1025],
)
```

فعّل التحديد المتعدد ليبقى الضغط المطوّل محدِّدًا لعدة آيات:

```dart
QuranPagesScreen(parentContext: context, page: 6, enableMultiSelect: true)
```

يقبل `QuranPagesScreen` أيضًا معظم معاملات التنسيق ودوال الاستدعاء في `QuranLibraryScreen`.

---

## SurahDisplayScreen — سورة واحدة {#surahdisplayscreen--a-single-surah}

يعرض سورة واحدة بترقيم صفحات خاص بها.

```dart
SurahDisplayScreen(
  parentContext: context, // required
  surahNumber: 1,         // required: 1–114
  isDark: false,
  onPageChanged: (pageIndex) => debugPrint('Surah page: $pageIndex'), // zero-based, within the surah
  basmalaStyle: BasmalaStyle(
    basmalaColor: Colors.black,
    basmalaFontSize: 24,
  ),
  bannerStyle: BannerStyle.defaults(isDark: false).copyWith(
    isImage: false,
    bannerSvgHeight: 40.0,
    bannerSvgWidth: 150.0,
  ),
)
```

---

## GetSingleAyah — آية واحدة {#getsingleayah--a-single-ayah}

يعرض آية واحدة بخط المصحف. يمكنك تضمينه في أي مكان: البطاقات والقوائم وويدجتات آية اليوم.

```dart
GetSingleAyah(
  surahNumber: 2,   // 1–114
  ayahNumber: 255,  // Ayat al-Kursi
  fontSize: 22,
  textColor: Colors.brown,
  isDark: false,
)
```

| المعامل | الافتراضي | الوصف |
| --- | --- | --- |
| `surahNumber`، `ayahNumber` | **مطلوب** | الآية المعروضة. |
| `fontSize` | تلقائي | حجم الخط. |
| `textColor` | السمة | لون النص. |
| `isDark` | `false` | الوضع الداكن. |
| `isBold` | `true` | نص عريض. |
| `textAlign` | وسط | محاذاة النص. |
| `textHeight` | تلقائي | ارتفاع السطر. |
| `showAyahNumber` | `true` | يعرض زخرفة رقم نهاية الآية. |
| `enabledTajweed` | الإعداد الحالي | يفرض تشغيل ألوان التجويد أو إيقافها. |
| `enableWordSelection` | `false` | يجعل الكلمات قابلة للنقر. |
| `onWordTap` | `null` | `Function(WordRef)`: تُستدعى عند النقر على كلمة. |
| `selectedWordColor` | السمة | لون تمييز الكلمة المحددة. |
| `externalSelectedWordRef` | `null` | يحدد كلمة من خارج الويدجت. |
| `selectedWordsRange` | `null` | `({int fromWord, int toWord})`: يميّز مدى من الكلمات. |
| `showAyahBookmarkedIcon` | `false` | يعرض أيقونة العلامة المرجعية. |
| `onAyahLongPress` | `null` | دالة الضغط المطوّل. |

<details>
<summary>مثال: GetSingleAyah في قائمة</summary>

```dart
class SingleAyahExample extends StatelessWidget {
  const SingleAyahExample({super.key});

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('Selected Ayahs')),
      body: ListView(
        padding: const EdgeInsets.all(16),
        children: [
          Card(
            child: Padding(
              padding: const EdgeInsets.all(16),
              child: GetSingleAyah(surahNumber: 2, ayahNumber: 255, fontSize: 20),
            ),
          ),
          const SizedBox(height: 16),
          // The whole of Al-Fatihah
          ...List.generate(
            7,
            (i) => GetSingleAyah(surahNumber: 1, ayahNumber: i + 1, fontSize: 18),
          ),
        ],
      ),
    );
  }
}
```

</details>

---

## SurahAudioScreen — مشغّل السور {#surahaudioscreen--surah-player}

مشغّل صوتي مستقل للسور بملء الشاشة، فيه قائمة السور واختيار القارئ والتنزيلات والتكرار وآخر موضع استماع.

```dart
Navigator.of(context).push(MaterialPageRoute(
  builder: (_) => SurahAudioScreen(
    isDark: false,
    languageCode: 'ar',
    style: SurahAudioStyle.defaults(isDark: false, context: context),
  ),
));
```

<img src="https://raw.githubusercontent.com/alheekmahlib/thegarlanded/master/Photos/Packages/quran_library/play_surahs_screen.png" width="320"/>

---
