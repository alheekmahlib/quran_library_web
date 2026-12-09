---
title: "থিমিং ও স্টাইল"
order: 18
anchor: "theming--styles"
version: "5.2.0"
sourceHash: "235bd132cbad"
machine: true
---
<!-- ترجمة آلية للأصل الإنجليزي بـ scripts/translate.mjs. بعد مراجعتها غيّر machine إلى false. -->

প্রতিটি দৃশ্যমান অংশের নিজস্ব স্টাইল ক্লাস আছে। প্রতিটি ক্লাস দেয় `.defaults(isDark:, context:)`, যা আপনার `Theme` থেকে স্টাইল তৈরি করে, এবং নির্বাচিত পরিবর্তনের জন্য `.copyWith(...)`:

```dart
topBarStyle: QuranTopBarStyle.defaults(isDark: isDark, context: context)
    .copyWith(showTasmeeButton: true),
```

| স্টাইল ক্লাস | `QuranLibraryScreen` প্যারামিটার | যা কাস্টমাইজ করে |
| --- | --- | --- |
| `QuranTopBarStyle` | `topBarStyle` | উপরের বার, এর বোতাম ও ট্যাবের লেবেল |
| `IndexTabStyle` | `indexTabStyle` | সূরা / পারার সূচি |
| `SearchTabStyle` | `searchTabStyle` | অনুসন্ধান ট্যাব |
| `BookmarksTabStyle` | `bookmarksTabStyle` | বুকমার্ক ট্যাব |
| `TopBottomQuranStyle` | `topBottomQuranStyle` | পৃষ্ঠার হেডার ও ফুটার (পারা, হিযব, সিজদা, পৃষ্ঠা নম্বর) |
| `BasmalaStyle` | `basmalaStyle` | বিসমিল্লাহ |
| `BannerStyle` | `bannerStyle` | সূরার ব্যানার (SVG বা ছবি) |
| `SurahNameStyle` | `surahNameStyle` | ব্যানারে সূরার নাম |
| `SurahInfoStyle` | `surahInfoStyle` | সূরার তথ্যের নিচের শিট |
| `AyahMenuStyle` | `ayahMenuStyle` | দীর্ঘ চাপে আয়াত মেনু (`customMenuItems` সহ) |
| `TafsirStyle` | `tafsirStyle` | তাফসীর শিট ও উৎস নির্বাচক |
| `TajweedMenuStyle` | `tajweedMenuStyle` | তাজবীদ বিধানের মেনু |
| `WordInfoBottomSheetStyle` | `wordInfoBottomSheetStyle` | শব্দের তথ্যের শিট |
| `AyahAudioStyle` | `ayahStyle` | আয়াত অডিও প্লেয়ার |
| `SurahAudioStyle` | `surahStyle` | সূরা অডিও প্লেয়ার |
| `AyahDownloadManagerStyle` | `ayahDownloadManagerStyle` | আয়াত ডাউনলোড ম্যানেজার |
| `DisplayModeBarStyle` | `displayModeBarStyle` | প্রদর্শন মোড বার |
| `QuranTafsirSideStyle` | `quranTafsirSideStyle` | কুরআন ও পাশে তাফসীর প্যানেল |
| `AyahTafsirInlineStyle` | `ayahTafsirInlineStyle` | আয়াতের সাথে তাফসীর মোড |
| `AutoScrollStyle` | `autoScrollStyle` | স্বয়ংক্রিয় স্ক্রলের নিয়ন্ত্রণ |
| `SnackBarStyle` | `snackBarStyle` | স্ন্যাক বার |
| `DownloadFontsDialogStyle` | `downloadFontsDialogStyle` | ফন্ট ডায়ালগ |
| `TasmeeStyle` | `TasmeeTheme`-এর মাধ্যমে | তাসমীর ইন্টারফেস (নিচে দেখুন) |

> **গতিশীল পৃষ্ঠা হেডার:** `TopBottomQuranStyle.customChildBuilder(BuildContext, int pageIndex)` দিয়ে প্রতিটি পৃষ্ঠার জন্য নিজের উপরের উইজেট তৈরি করতে পারেন।

---
