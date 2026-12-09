---
title: "স্ক্রিন ও উইজেট"
order: 5
anchor: "screens--widgets"
version: "5.2.0"
sourceHash: "94868d6f7319"
machine: true
---
<!-- ترجمة آلية للأصل الإنجليزي بـ scripts/translate.mjs. بعد مراجعتها غيّر machine إلى false. -->

## QuranLibraryScreen — পূর্ণ মুসহাফ {#quranlibraryscreen--the-full-mushaf}

প্রধান উইজেট। এতে আছে মুসহাফ, সূচি, অনুসন্ধান ও বুকমার্ক ট্যাবসহ উপরের বার, অডিও প্লেয়ার, তাফসীর, শব্দের তথ্য, প্রদর্শন মোড, স্বয়ংক্রিয় স্ক্রল ও তাসমী।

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

### সাধারণ প্যারামিটার {#common-parameters}

| প্যারামিটার | ডিফল্ট | বিবরণ |
| --- | --- | --- |
| `parentContext` | **আবশ্যক** | প্যারেন্ট `BuildContext`। অভ্যন্তরীণভাবে `MediaQuery`, `Theme` ও নেভিগেশনের জন্য ব্যবহৃত হয়। |
| `isDark` | `false` | ডার্ক মোড। |
| `appLanguageCode` | ডিভাইসের ভাষা | অঙ্ক ও লেবেলের ভাষা (`'ar'`, `'en'`, …)। |
| `withPageView` | `true` | সোয়াইপযোগ্য `PageView` দেখায়। `false` হলে শুধু `pageIndex`-এর পৃষ্ঠা দেখায়। |
| `pageIndex` | `0` | `withPageView`-এর মান `false` হলে যে পৃষ্ঠা দেখানো হয়। |
| `initialDisplayMode` | `null` | স্ক্রিন খোলার সময় প্রদর্শন মোড। সংরক্ষিত মোডের চেয়ে অগ্রাধিকার পায় এবং সংরক্ষিত হয় না (দেখুন [প্রদর্শন মোড](../display-modes/))। |
| `useDefaultAppBar` | `true` | অন্তর্নির্মিত উপরের বার দেখায়। |
| `appBar` | `null` | ডিফল্টের পরিবর্তে কাস্টম অ্যাপ বার। |
| `isShowTabBar` | `true` | সূচি, অনুসন্ধান ও বুকমার্ক ট্যাব দেখায়। |
| `isShowAudioSlider` | `true` | নিচের অডিও প্লেয়ার দেখায়। |
| `isShowDisplayModeBar` | `true` | প্রদর্শন মোড নির্বাচনের বার দেখায়। |
| `isShowTasmeeControl` | `true` | অন্তর্নির্মিত তাসমী নিয়ন্ত্রণ বার দেখায়। নিজের বার বানালে এটি `false` করুন। |
| `enableWordSelection` | `true` | শব্দে ট্যাপ করলে সেটি নির্বাচিত হয় এবং শব্দের তথ্যের শিট খোলে। |
| `showAyahBookmarkedIcon` | `true` | বুকমার্ক করা আয়াতের পাশে বুকমার্ক আইকন দেখায়। |
| `backgroundColor`, `textColor` | থিম | পৃষ্ঠার পটভূমি ও কুরআনের লেখার রঙ। |
| `ayahSelectedBackgroundColor`, `ayahSelectedFontColor`, `ayahIconColor` | থিম | নির্বাচিত আয়াতের রঙ। |
| `bookmarksColor` | থিম | বুকমার্ক হাইলাইটের রঙ। |
| `customBookmarksColor` | `null` | `Color? Function(AyahModel)`: প্রতিটি আয়াতের বুকমার্কের রঙ। |
| `ayahBookmarked` | `[]` | যেসব আয়াত বুকমার্ক করা দেখাবে তাদের অনন্য নম্বর। |
| `isAyahBookmarked` | `null` | `bool Function(AyahModel)`: বুকমার্কের অবস্থা নির্ধারণ করে। `ayahBookmarked` ও অভ্যন্তরীণ বুকমার্কের চেয়ে অগ্রাধিকার পায়। |
| `appIconPathForPlayAudioInBackground` | লাইব্রেরির লোগো | সিস্টেম মিডিয়া নোটিফিকেশনে দেখানো আইকন (দেখুন [নোটিফিকেশন আইকন](../audio-playback/#notification-icon))। |
| `circularProgressWidget` | `null` | কাস্টম লোডিং নির্দেশক। |

### কলব্যাক {#callbacks}

| কলব্যাক | সিগনেচার | কখন চলে |
| --- | --- | --- |
| `onPageChanged` | `Function(int pageIndex)` | দৃশ্যমান পৃষ্ঠা বদলালে। **শূন্য-ভিত্তিক** ইনডেক্স পাঠায়: পৃষ্ঠা 1 আসে `0` হিসেবে, তাই পৃষ্ঠা নম্বর হলো `pageIndex + 1`। |
| `onPagePress` | `VoidCallback` | ব্যবহারকারী পৃষ্ঠায় ট্যাপ করলে। |
| `onAyahLongPress` | `void Function(LongPressStartDetails, AyahModel)` | ব্যবহারকারী কোনো আয়াতে দীর্ঘক্ষণ চাপলে। ডিফল্ট আয়াত মেনুর জায়গা নেয়। |
| `onSurahBannerPress` | `void Function(SurahNamesModel)` | ব্যবহারকারী সূরার ব্যানারে ট্যাপ করলে। |

### সম্পূর্ণ কাস্টমাইজড উদাহরণ {#fully-customized-example}

<details>
<summary>প্রসারিত করুন</summary>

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

## QuranPagesScreen — একটি পৃষ্ঠা বা একটি পরিসর {#quranpagesscreen--one-page-or-a-range}

একটি পৃষ্ঠা অথবা দুই প্রান্তসহ পৃষ্ঠার একটি পরিসর দেখায়। হয় `page` দিন, নয়তো `startPage` + `endPage`।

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

### প্রোগ্রামের মাধ্যমে হাইলাইট {#programmatic-highlighting}

আপনি এই সব ইনপুট একসাথে ব্যবহার করতে পারেন। এগুলো অভ্যন্তরীণভাবে একত্র হয় এবং ব্যবহারকারীর হাতে করা নির্বাচনের জায়গা নেয় না।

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

মাল্টি-সিলেক্ট চালু করুন যাতে দীর্ঘক্ষণ চাপলে একাধিক আয়াত নির্বাচিত থাকে:

```dart
QuranPagesScreen(parentContext: context, page: 6, enableMultiSelect: true)
```

`QuranPagesScreen`-ও `QuranLibraryScreen`-এর বেশিরভাগ স্টাইল ও কলব্যাক প্যারামিটার গ্রহণ করে।

---

## SurahDisplayScreen — একটি সূরা {#surahdisplayscreen--a-single-surah}

একটি সূরা তার নিজস্ব পৃষ্ঠাবিন্যাসে দেখায়।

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

## GetSingleAyah — একটি আয়াত {#getsingleayah--a-single-ayah}

মুসহাফের ফন্টে একটি আয়াত দেখায়। এটি যেকোনো জায়গায় বসাতে পারেন: কার্ড, তালিকা বা দৈনিক আয়াতের উইজেট।

```dart
GetSingleAyah(
  surahNumber: 2,   // 1–114
  ayahNumber: 255,  // Ayat al-Kursi
  fontSize: 22,
  textColor: Colors.brown,
  isDark: false,
)
```

| প্যারামিটার | ডিফল্ট | বিবরণ |
| --- | --- | --- |
| `surahNumber`, `ayahNumber` | **আবশ্যক** | যে আয়াত দেখানো হবে। |
| `fontSize` | স্বয়ংক্রিয় | ফন্টের আকার। |
| `textColor` | থিম | লেখার রঙ। |
| `isDark` | `false` | ডার্ক মোড। |
| `isBold` | `true` | মোটা লেখা। |
| `textAlign` | মাঝখানে | লেখার সারিবদ্ধতা। |
| `textHeight` | স্বয়ংক্রিয় | লাইনের উচ্চতা। |
| `showAyahNumber` | `true` | আয়াতের শেষের নম্বরের অলংকরণ দেখায়। |
| `enabledTajweed` | বর্তমান সেটিং | তাজবীদের রঙ জোর করে চালু বা বন্ধ করে। |
| `enableWordSelection` | `false` | শব্দগুলোকে ট্যাপযোগ্য করে। |
| `onWordTap` | `null` | `Function(WordRef)`: শব্দে ট্যাপ করলে কল হয়। |
| `selectedWordColor` | থিম | নির্বাচিত শব্দের হাইলাইট রঙ। |
| `externalSelectedWordRef` | `null` | উইজেটের বাইরে থেকে একটি শব্দ নির্বাচন করে। |
| `selectedWordsRange` | `null` | `({int fromWord, int toWord})`: শব্দের একটি পরিসর হাইলাইট করে। |
| `showAyahBookmarkedIcon` | `false` | বুকমার্ক আইকন দেখায়। |
| `onAyahLongPress` | `null` | দীর্ঘ চাপের কলব্যাক। |

<details>
<summary>উদাহরণ: তালিকায় GetSingleAyah</summary>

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

## SurahAudioScreen — সূরা প্লেয়ার {#surahaudioscreen--surah-player}

একটি স্বতন্ত্র, পূর্ণ-স্ক্রিন সূরা অডিও প্লেয়ার, যাতে আছে সূরার তালিকা, ক্বারী নির্বাচন, ডাউনলোড, পুনরাবৃত্তি ও শেষ শোনা অবস্থান।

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
