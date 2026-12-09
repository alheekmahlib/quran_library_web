---
title: "Screens & Widgets"
order: 5
anchor: "screens--widgets"
version: "5.2.0"
sourceHash: "94868d6f7319"
---
<!-- مولَّد من README quran_library 5.2.0 بـ scripts/sync-package.mjs — لا تعدّله هنا -->

## QuranLibraryScreen — the full Mushaf

The main widget. It includes the Mushaf, the top bar with the index, search, and bookmarks tabs, the audio player, tafsir, word info, display modes, auto-scroll, and Tasmeeʿ.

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

### Common parameters

| Parameter | Default | Description |
| --- | --- | --- |
| `parentContext` | **required** | The parent `BuildContext`. Used internally for `MediaQuery`, `Theme`, and navigation. |
| `isDark` | `false` | Dark mode. |
| `appLanguageCode` | device locale | Language used for digits and labels (`'ar'`, `'en'`, …). |
| `withPageView` | `true` | Show the swipeable `PageView`. If `false`, shows only the page at `pageIndex`. |
| `pageIndex` | `0` | Page shown when `withPageView` is `false`. |
| `initialDisplayMode` | `null` | Display mode when the screen opens. Takes precedence over the saved mode and is not saved (see [Display Modes](https://github.com/alheekmahlib/quran_library/blob/main/../display-modes/)). |
| `useDefaultAppBar` | `true` | Show the built-in top bar. |
| `appBar` | `null` | Custom app bar that replaces the default one. |
| `isShowTabBar` | `true` | Show the index, search, and bookmarks tabs. |
| `isShowAudioSlider` | `true` | Show the bottom audio player. |
| `isShowDisplayModeBar` | `true` | Show the display-mode selector bar. |
| `isShowTasmeeControl` | `true` | Show the built-in Tasmeeʿ control bar. Set it to `false` if you build your own. |
| `enableWordSelection` | `true` | Tapping a word selects it and opens the word-info sheet. |
| `showAyahBookmarkedIcon` | `true` | Show the bookmark icon next to bookmarked ayahs. |
| `backgroundColor`, `textColor` | theme | Page background and Qur'an text color. |
| `ayahSelectedBackgroundColor`, `ayahSelectedFontColor`, `ayahIconColor` | theme | Colors for selected ayahs. |
| `bookmarksColor` | theme | Bookmark highlight color. |
| `customBookmarksColor` | `null` | `Color? Function(AyahModel)`: a color for each ayah's bookmark. |
| `ayahBookmarked` | `[]` | Unique ayah numbers to show as bookmarked. |
| `isAyahBookmarked` | `null` | `bool Function(AyahModel)`: decides the bookmark state. Overrides `ayahBookmarked` and the internal bookmarks. |
| `appIconPathForPlayAudioInBackground` | library logo | Icon shown in the system media notification (see [Notification icon](https://github.com/alheekmahlib/quran_library/blob/main/../audio-playback/#notification-icon)). |
| `circularProgressWidget` | `null` | Custom loading indicator. |

### Callbacks

| Callback | Signature | Fired when |
| --- | --- | --- |
| `onPageChanged` | `Function(int pageIndex)` | The visible page changes. Passes the **zero-based** index: page 1 arrives as `0`, so the page number is `pageIndex + 1`. |
| `onPagePress` | `VoidCallback` | The user taps the page. |
| `onAyahLongPress` | `void Function(LongPressStartDetails, AyahModel)` | The user long-presses an ayah. Replaces the default ayah menu. |
| `onSurahBannerPress` | `void Function(SurahNamesModel)` | The user taps a surah banner. |

### Fully customized example

<details>
<summary>Expand</summary>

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

## QuranPagesScreen — one page or a range

Shows a single page or an inclusive range of pages. Pass either `page`, or `startPage` + `endPage`.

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

### Programmatic highlighting

You can combine all of these inputs. They are merged internally and don't replace the user's manual selection.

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

Turn on multi-select so that long-pressing keeps several ayahs selected:

```dart
QuranPagesScreen(parentContext: context, page: 6, enableMultiSelect: true)
```

`QuranPagesScreen` also accepts most of the styling and callback parameters of `QuranLibraryScreen`.

---

## SurahDisplayScreen — a single surah

Shows one surah with its own pagination.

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

## GetSingleAyah — a single ayah

Renders one ayah with the Mushaf font. You can embed it anywhere: cards, lists, or daily-ayah widgets.

```dart
GetSingleAyah(
  surahNumber: 2,   // 1–114
  ayahNumber: 255,  // Ayat al-Kursi
  fontSize: 22,
  textColor: Colors.brown,
  isDark: false,
)
```

| Parameter | Default | Description |
| --- | --- | --- |
| `surahNumber`, `ayahNumber` | **required** | The ayah to render. |
| `fontSize` | auto | Font size. |
| `textColor` | theme | Text color. |
| `isDark` | `false` | Dark mode. |
| `isBold` | `true` | Bold text. |
| `textAlign` | center | Text alignment. |
| `textHeight` | auto | Line height. |
| `showAyahNumber` | `true` | Show the ayah-end number ornament. |
| `enabledTajweed` | current setting | Force Tajweed colors on or off. |
| `enableWordSelection` | `false` | Make the words tappable. |
| `onWordTap` | `null` | `Function(WordRef)`: called when a word is tapped. |
| `selectedWordColor` | theme | Highlight color for a selected word. |
| `externalSelectedWordRef` | `null` | Selects a word from outside the widget. |
| `selectedWordsRange` | `null` | `({int fromWord, int toWord})`: highlights a range of words. |
| `showAyahBookmarkedIcon` | `false` | Show the bookmark icon. |
| `onAyahLongPress` | `null` | Long-press callback. |

<details>
<summary>Example: GetSingleAyah in a list</summary>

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

## SurahAudioScreen — surah player

A standalone, full-screen surah audio player with a surah list, reciter picker, downloads, repeat, and last-listened position.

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
