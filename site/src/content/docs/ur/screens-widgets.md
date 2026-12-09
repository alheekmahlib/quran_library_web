---
title: "اسکرینیں اور ویجٹس"
order: 5
anchor: "screens--widgets"
version: "5.2.0"
sourceHash: "94868d6f7319"
machine: true
---
<!-- ترجمة آلية للأصل الإنجليزي بـ scripts/translate.mjs. بعد مراجعتها غيّر machine إلى false. -->

## QuranLibraryScreen — مکمل مصحف {#quranlibraryscreen--the-full-mushaf}

مرکزی ویجٹ۔ اس میں مصحف، فہرست، تلاش اور بک مارکس کے ٹیبز والی اوپری بار، آڈیو پلیئر، تفسیر، لفظ کی معلومات، ڈسپلے موڈز، خودکار اسکرول اور تسمیع شامل ہیں۔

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

### عام پیرامیٹرز {#common-parameters}

| پیرامیٹر | پہلے سے طے شدہ | وضاحت |
| --- | --- | --- |
| `parentContext` | **لازمی** | والد `BuildContext`۔ اندرونی طور پر `MediaQuery`، `Theme` اور نیویگیشن کے لیے استعمال ہوتا ہے۔ |
| `isDark` | `false` | ڈارک موڈ۔ |
| `appLanguageCode` | ڈیوائس کی زبان | ہندسوں اور لیبلز کی زبان (`'ar'`، `'en'`، …)۔ |
| `withPageView` | `true` | سوائپ ہونے والا `PageView` دکھاتا ہے۔ اگر `false` ہو تو صرف `pageIndex` والا صفحہ دکھاتا ہے۔ |
| `pageIndex` | `0` | جب `withPageView` کی قدر `false` ہو تو دکھایا جانے والا صفحہ۔ |
| `initialDisplayMode` | `null` | اسکرین کھلنے پر ڈسپلے موڈ۔ محفوظ شدہ موڈ پر ترجیح رکھتا ہے اور محفوظ نہیں ہوتا (دیکھیں [ڈسپلے موڈ](../display-modes/))۔ |
| `useDefaultAppBar` | `true` | بلٹ اِن اوپری بار دکھاتا ہے۔ |
| `appBar` | `null` | حسبِ ضرورت ایپ بار جو پہلے سے طے شدہ کی جگہ لیتی ہے۔ |
| `isShowTabBar` | `true` | فہرست، تلاش اور بک مارکس کے ٹیبز دکھاتا ہے۔ |
| `isShowAudioSlider` | `true` | نیچے کا آڈیو پلیئر دکھاتا ہے۔ |
| `isShowDisplayModeBar` | `true` | ڈسپلے موڈ منتخب کرنے کی بار دکھاتا ہے۔ |
| `isShowTasmeeControl` | `true` | بلٹ اِن تسمیع کنٹرول بار دکھاتا ہے۔ اگر آپ اپنی بار بنائیں تو اسے `false` کر دیں۔ |
| `enableWordSelection` | `true` | لفظ پر ٹیپ کرنے سے وہ منتخب ہوتا ہے اور لفظ کی معلومات کی شیٹ کھلتی ہے۔ |
| `showAyahBookmarkedIcon` | `true` | بک مارک شدہ آیات کے ساتھ بک مارک کا آئیکن دکھاتا ہے۔ |
| `backgroundColor`، `textColor` | تھیم | صفحے کا پس منظر اور قرآن کے متن کا رنگ۔ |
| `ayahSelectedBackgroundColor`، `ayahSelectedFontColor`، `ayahIconColor` | تھیم | منتخب آیات کے رنگ۔ |
| `bookmarksColor` | تھیم | بک مارک کو نمایاں کرنے کا رنگ۔ |
| `customBookmarksColor` | `null` | `Color? Function(AyahModel)`: ہر آیت کے بک مارک کا رنگ۔ |
| `ayahBookmarked` | `[]` | ان آیات کے منفرد نمبر جنہیں بک مارک شدہ دکھانا ہے۔ |
| `isAyahBookmarked` | `null` | `bool Function(AyahModel)`: بک مارک کی حالت طے کرتا ہے۔ `ayahBookmarked` اور اندرونی بک مارکس پر ترجیح رکھتا ہے۔ |
| `appIconPathForPlayAudioInBackground` | لائبریری کا لوگو | سسٹم میڈیا نوٹیفکیشن میں دکھایا جانے والا آئیکن (دیکھیں [نوٹیفکیشن آئیکن](../audio-playback/#notification-icon))۔ |
| `circularProgressWidget` | `null` | حسبِ ضرورت لوڈنگ انڈیکیٹر۔ |

### کال بیکس {#callbacks}

| کال بیک | دستخط | کب چلتا ہے |
| --- | --- | --- |
| `onPageChanged` | `Function(int pageIndex)` | جب نظر آنے والا صفحہ بدلے۔ **صفر سے شروع ہونے والا** انڈیکس بھیجتا ہے: صفحہ 1 بطور `0` آتا ہے، لہٰذا صفحہ نمبر `pageIndex + 1` ہے۔ |
| `onPagePress` | `VoidCallback` | جب صارف صفحے پر ٹیپ کرے۔ |
| `onAyahLongPress` | `void Function(LongPressStartDetails, AyahModel)` | جب صارف کسی آیت کو دیر تک دبائے۔ پہلے سے طے شدہ آیت مینو کی جگہ لیتا ہے۔ |
| `onSurahBannerPress` | `void Function(SurahNamesModel)` | جب صارف سورت کے بینر پر ٹیپ کرے۔ |

### مکمل حسبِ ضرورت مثال {#fully-customized-example}

<details>
<summary>کھولیں</summary>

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

## QuranPagesScreen — ایک صفحہ یا صفحات کی حد {#quranpagesscreen--one-page-or-a-range}

ایک صفحہ یا دونوں سروں سمیت صفحات کی ایک حد دکھاتا ہے۔ یا تو `page` دیں، یا `startPage` + `endPage`۔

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

### پروگرام کے ذریعے نمایاں کرنا {#programmatic-highlighting}

آپ یہ تمام ان پٹس ایک ساتھ استعمال کر سکتے ہیں۔ یہ اندرونی طور پر ملا دیے جاتے ہیں اور صارف کے دستی انتخاب کی جگہ نہیں لیتے۔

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

ملٹی سلیکٹ آن کریں تاکہ دیر تک دبانے سے کئی آیات منتخب رہیں:

```dart
QuranPagesScreen(parentContext: context, page: 6, enableMultiSelect: true)
```

`QuranPagesScreen` بھی `QuranLibraryScreen` کے زیادہ تر اسٹائل اور کال بیک پیرامیٹرز قبول کرتا ہے۔

---

## SurahDisplayScreen — ایک سورت {#surahdisplayscreen--a-single-surah}

ایک سورت کو اس کی اپنی صفحہ بندی کے ساتھ دکھاتا ہے۔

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

## GetSingleAyah — ایک آیت {#getsingleayah--a-single-ayah}

ایک آیت کو مصحف کے فونٹ میں دکھاتا ہے۔ آپ اسے کہیں بھی لگا سکتے ہیں: کارڈز، فہرستیں یا روزانہ آیت کے ویجٹس۔

```dart
GetSingleAyah(
  surahNumber: 2,   // 1–114
  ayahNumber: 255,  // Ayat al-Kursi
  fontSize: 22,
  textColor: Colors.brown,
  isDark: false,
)
```

| پیرامیٹر | پہلے سے طے شدہ | وضاحت |
| --- | --- | --- |
| `surahNumber`، `ayahNumber` | **لازمی** | دکھائی جانے والی آیت۔ |
| `fontSize` | خودکار | فونٹ کا سائز۔ |
| `textColor` | تھیم | متن کا رنگ۔ |
| `isDark` | `false` | ڈارک موڈ۔ |
| `isBold` | `true` | موٹا متن۔ |
| `textAlign` | درمیان | متن کی سیدھ۔ |
| `textHeight` | خودکار | سطر کی اونچائی۔ |
| `showAyahNumber` | `true` | آیت کے اختتام کے نمبر کی زینت دکھاتا ہے۔ |
| `enabledTajweed` | موجودہ سیٹنگ | تجوید کے رنگ زبردستی آن یا آف کرتا ہے۔ |
| `enableWordSelection` | `false` | الفاظ کو ٹیپ کے قابل بناتا ہے۔ |
| `onWordTap` | `null` | `Function(WordRef)`: لفظ پر ٹیپ ہونے پر کال ہوتا ہے۔ |
| `selectedWordColor` | تھیم | منتخب لفظ کو نمایاں کرنے کا رنگ۔ |
| `externalSelectedWordRef` | `null` | ویجٹ کے باہر سے کوئی لفظ منتخب کرتا ہے۔ |
| `selectedWordsRange` | `null` | `({int fromWord, int toWord})`: الفاظ کی ایک حد کو نمایاں کرتا ہے۔ |
| `showAyahBookmarkedIcon` | `false` | بک مارک کا آئیکن دکھاتا ہے۔ |
| `onAyahLongPress` | `null` | دیر تک دبانے کا کال بیک۔ |

<details>
<summary>مثال: فہرست میں GetSingleAyah</summary>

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

## SurahAudioScreen — سورت پلیئر {#surahaudioscreen--surah-player}

ایک خود مختار، فل اسکرین سورت آڈیو پلیئر، جس میں سورتوں کی فہرست، قاری کا انتخاب، ڈاؤن لوڈز، دہرانا اور آخری سنا ہوا مقام شامل ہیں۔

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
