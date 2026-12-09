---
title: "ফন্ট ও লেখার স্টাইল"
order: 17
anchor: "fonts--text-styles"
version: "5.2.0"
sourceHash: "a9a5a501d6cd"
machine: true
---
<!-- ترجمة آلية للأصل الإنجليزي بـ scripts/translate.mjs. بعد مراجعتها غيّر machine إلى false. -->

মুসহাফের ফন্ট (তাজবীদসহ QPC v4) **প্যাকেজের সাথেই অন্তর্ভুক্ত**। কিছুই ডাউনলোড করতে হয় না, এবং মুসহাফ সাথে সাথে অফলাইনে কাজ করে।

```dart
final quran = QuranLibrary();

int selected = quran.currentFontsSelected;   // 0 = Hafs Mushaf (QPC v4 + Tajweed)
await quran.switchFontType(fontIndex: 0);
quran.isFontsDownloaded;                     // fonts are ready to render
```

`getFontsDownloadMethod()` ও `getDeleteFontsMethod()` **অপ্রচলিত** এবং কিছুই করে না। ফন্ট নির্বাচক দেখাতে চাইলে ফন্ট ডায়ালগ ও উইজেট এখনও পাওয়া যায়:

```dart
Widget dialog = quran.getFontsDownloadDialog(
  DownloadFontsDialogStyle.defaults(false, context), // (isDarkMode, context)
  'ar',
);
Widget picker = quran.getFontsDownloadWidget(context, languageCode: 'ar');
```

অন্তর্ভুক্ত ফন্ট ব্যবহারকারী প্রস্তুত লেখার স্টাইল:

```dart
QuranLibrary().hafsStyle;   // Uthmanic Hafs: renders all Qur'anic marks correctly
QuranLibrary().naskhStyle;  // Noto Naskh Arabic
QuranLibrary().cairoStyle;  // Cairo
```

<img src="https://raw.githubusercontent.com/alheekmahlib/data/refs/heads/main/packages/quran_library/font_download_screen.png" width="320"/>

---
