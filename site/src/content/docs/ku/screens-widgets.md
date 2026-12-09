---
title: "شاشەکان و ویجێتەکان"
order: 5
anchor: "screens--widgets"
version: "5.2.0"
sourceHash: "94868d6f7319"
machine: true
---
<!-- ترجمة آلية للأصل الإنجليزي بـ scripts/translate.mjs. بعد مراجعتها غيّر machine إلى false. -->

## QuranLibraryScreen — موسحەفی تەواو {#quranlibraryscreen--the-full-mushaf}

ویجێتی سەرەکی. موسحەف، شریتی سەرەوە لەگەڵ تابەکانی پێڕست، گەڕان و نیشانەکان، لێدەری دەنگ، تەفسیر، زانیاریی وشە، شێوازەکانی پیشاندان، خشاندنی خۆکار و تەسمیع لەخۆدەگرێت.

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

### پارامیتەرە باوەکان {#common-parameters}

| پارامیتەر | بنەڕەت | وەسف |
| --- | --- | --- |
| `parentContext` | **پێویست** | `BuildContext`ی باوان. لە ناوەوە بۆ `MediaQuery`، `Theme` و گەشتکردن بەکاردێت. |
| `isDark` | `false` | دۆخی تاریک. |
| `appLanguageCode` | زمانی ئامێر | زمانی ژمارە و ناونیشانەکان (`'ar'`، `'en'`، …). |
| `withPageView` | `true` | `PageView`ی خلیسکێنەر پیشان دەدات. ئەگەر `false` بێت تەنها لاپەڕەی `pageIndex` پیشان دەدات. |
| `pageIndex` | `0` | ئەو لاپەڕەیەی پیشان دەدرێت کاتێک `withPageView` بەهاکەی `false`ە. |
| `initialDisplayMode` | `null` | شێوازی پیشاندان کاتی کردنەوەی شاشەکە. پێش شێوازی پاشەکەوتکراو دەکەوێت و پاشەکەوت ناکرێت (بڕوانە [شێوازەکانی پیشاندان](../display-modes/)). |
| `useDefaultAppBar` | `true` | شریتی سەرەوەی ناوخۆیی پیشان دەدات. |
| `appBar` | `null` | شریتی ئەپی تایبەت لە جیاتی بنەڕەتییەکە. |
| `isShowTabBar` | `true` | تابەکانی پێڕست، گەڕان و نیشانەکان پیشان دەدات. |
| `isShowAudioSlider` | `true` | لێدەری دەنگی خوارەوە پیشان دەدات. |
| `isShowDisplayModeBar` | `true` | شریتی هەڵبژاردنی شێوازی پیشاندان پیشان دەدات. |
| `isShowTasmeeControl` | `true` | شریتی کۆنترۆڵی تەسمیعی ناوخۆیی پیشان دەدات. ئەگەر هی خۆت دروست دەکەیت بیکە بە `false`. |
| `enableWordSelection` | `true` | کرتەکردن لە وشەیەک هەڵیدەبژێرێت و پەڕەی زانیاریی وشە دەکاتەوە. |
| `showAyahBookmarkedIcon` | `true` | ئایکۆنی نیشانە لە تەنیشت ئایەتە نیشانەکراوەکان پیشان دەدات. |
| `backgroundColor`، `textColor` | ڕووکار | باکگراوندی لاپەڕە و ڕەنگی دەقی قورئان. |
| `ayahSelectedBackgroundColor`، `ayahSelectedFontColor`، `ayahIconColor` | ڕووکار | ڕەنگەکانی ئایەتە هەڵبژێردراوەکان. |
| `bookmarksColor` | ڕووکار | ڕەنگی دیارکردنی نیشانە. |
| `customBookmarksColor` | `null` | `Color? Function(AyahModel)`: ڕەنگێک بۆ نیشانەی هەر ئایەتێک. |
| `ayahBookmarked` | `[]` | ژمارە تاکەکانی ئەو ئایەتانەی وەک نیشانەکراو پیشان دەدرێن. |
| `isAyahBookmarked` | `null` | `bool Function(AyahModel)`: باری نیشانە دیاری دەکات. پێش `ayahBookmarked` و نیشانە ناوخۆییەکان دەکەوێت. |
| `appIconPathForPlayAudioInBackground` | لۆگۆی کتێبخانە | ئەو ئایکۆنەی لە ئاگادارکردنەوەی میدیای سیستەمدا پیشان دەدرێت (بڕوانە [ئایکۆنی ئاگادارکردنەوە](../audio-playback/#notification-icon)). |
| `circularProgressWidget` | `null` | نیشاندەری بارکردنی تایبەت. |

### Callbackـەکان {#callbacks}

| Callback | واژۆ | کەی کار دەکات |
| --- | --- | --- |
| `onPageChanged` | `Function(int pageIndex)` | کاتێک لاپەڕەی دیار دەگۆڕێت. ئیندێکسی **لە سفرەوە دەستپێکردوو** دەنێرێت: لاپەڕەی 1 وەک `0` دێت، بۆیە ژمارەی لاپەڕە `pageIndex + 1`ە. |
| `onPagePress` | `VoidCallback` | کاتێک بەکارهێنەر کرتە لە لاپەڕەکە دەکات. |
| `onAyahLongPress` | `void Function(LongPressStartDetails, AyahModel)` | کاتێک بەکارهێنەر ماوەیەکی درێژ پەنجە لەسەر ئایەتێک دادەگرێت. شوێنی لیستی بنەڕەتیی ئایەت دەگرێتەوە. |
| `onSurahBannerPress` | `void Function(SurahNamesModel)` | کاتێک بەکارهێنەر کرتە لە بانەری سوورەتێک دەکات. |

### نموونەی بە تەواوی تایبەتکراو {#fully-customized-example}

<details>
<summary>کردنەوە</summary>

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

## QuranPagesScreen — یەک لاپەڕە یان مەودایەک {#quranpagesscreen--one-page-or-a-range}

یەک لاپەڕە یان مەودایەکی لاپەڕە (بە هەردوو سەرەوە) پیشان دەدات. یان `page` بنێرە، یان `startPage` + `endPage`.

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

### دیارکردن بە پرۆگرام {#programmatic-highlighting}

دەتوانیت هەموو ئەم داخڵکراوانە پێکەوە بەکاربهێنیت. لە ناوەوە تێکەڵ دەکرێن و شوێنی هەڵبژاردنی دەستیی بەکارهێنەر ناگرنەوە.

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

هەڵبژاردنی فرە چالاک بکە بۆ ئەوەی پەنجەداگرتنی درێژ چەند ئایەتێک بە هەڵبژێردراوی بهێڵێتەوە:

```dart
QuranPagesScreen(parentContext: context, page: 6, enableMultiSelect: true)
```

`QuranPagesScreen` یش زۆربەی پارامیتەرەکانی ستایل و callbackـی `QuranLibraryScreen` وەردەگرێت.

---

## SurahDisplayScreen — یەک سوورەت {#surahdisplayscreen--a-single-surah}

یەک سوورەت بە لاپەڕەبەندیی تایبەتی خۆی پیشان دەدات.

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

## GetSingleAyah — یەک ئایەت {#getsingleayah--a-single-ayah}

یەک ئایەت بە فۆنتی موسحەف پیشان دەدات. دەتوانیت لە هەر شوێنێک دایبنێیت: کارت، لیست یان ویجێتی ئایەتی ڕۆژ.

```dart
GetSingleAyah(
  surahNumber: 2,   // 1–114
  ayahNumber: 255,  // Ayat al-Kursi
  fontSize: 22,
  textColor: Colors.brown,
  isDark: false,
)
```

| پارامیتەر | بنەڕەت | وەسف |
| --- | --- | --- |
| `surahNumber`، `ayahNumber` | **پێویست** | ئەو ئایەتەی پیشان دەدرێت. |
| `fontSize` | خۆکار | قەبارەی فۆنت. |
| `textColor` | ڕووکار | ڕەنگی دەق. |
| `isDark` | `false` | دۆخی تاریک. |
| `isBold` | `true` | دەقی ئەستوور. |
| `textAlign` | ناوەڕاست | ڕیزبەندیی دەق. |
| `textHeight` | خۆکار | بەرزیی دێڕ. |
| `showAyahNumber` | `true` | ڕازاندنەوەی ژمارەی کۆتایی ئایەت پیشان دەدات. |
| `enabledTajweed` | ڕێکخستنی ئێستا | ڕەنگەکانی تەجوید بە زۆر هەڵدەکات یان دەیانکوژێنێتەوە. |
| `enableWordSelection` | `false` | وشەکان دەکات بە کرتەکراو. |
| `onWordTap` | `null` | `Function(WordRef)`: کاتی کرتەکردن لە وشەیەک بانگ دەکرێت. |
| `selectedWordColor` | ڕووکار | ڕەنگی دیارکردنی وشەی هەڵبژێردراو. |
| `externalSelectedWordRef` | `null` | وشەیەک لە دەرەوەی ویجێتەکە هەڵدەبژێرێت. |
| `selectedWordsRange` | `null` | `({int fromWord, int toWord})`: مەودایەک وشە دیار دەکات. |
| `showAyahBookmarkedIcon` | `false` | ئایکۆنی نیشانە پیشان دەدات. |
| `onAyahLongPress` | `null` | callbackـی پەنجەداگرتنی درێژ. |

<details>
<summary>نموونە: GetSingleAyah لە لیستێکدا</summary>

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

## SurahAudioScreen — لێدەری سوورەت {#surahaudioscreen--surah-player}

لێدەرێکی دەنگیی سەربەخۆ و پڕ شاشەی سوورەت، لەگەڵ لیستی سوورەتەکان، هەڵبژاردنی قورئانخوێن، داگرتن، دووبارەکردنەوە و دوایین شوێنی گوێگرتن.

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
