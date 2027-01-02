---
title: "ফন্ট এবং টেক্সট স্টাইল {#}"
order: 18
anchor: "fonts--text-styles"
version: "6.0.0"
sourceHash: "a26467ca6b07"
machine: true
---
<!-- ترجمة آلية للأصل الإنجليزي بـ scripts/translate.mjs. بعد مراجعتها غيّر machine إلى false. -->

হাফস মুসহাফ ফন্টগুলো (তাজবীদ সহ QPC v4) **প্যাকেজের সাথেই দেওয়া আছে**। আলাদা করে কিছু ডাউনলোড করার প্রয়োজন নেই এবং মুসহাফটি সাথে সাথেই অফলাইনে কাজ করবে। অন্যান্য রিওয়ায়াতগুলো প্রয়োজন অনুযায়ী ডাউনলোড করা হয় (দেখুন [Riwayat](../riwayat/))।

```dart
final quran = QuranLibrary();

int selected = quran.currentFontsSelected;   // 0 = Hafs Mushaf (QPC v4 + Tajweed)
await quran.switchFontType(fontIndex: 0);
quran.isFontsDownloaded;                     // fonts are ready to render
```

`getFontsDownloadMethod()` এবং `getDeleteFontsMethod()` এখন **deprecated** এবং এগুলো কোনো কাজ করে না। আপনি যদি ফন্ট পিকার দেখাতে চান, তবে ফন্ট ডায়ালগ এবং উইজেট এখনও উপলব্ধ আছে:

```dart
Widget dialog = quran.getFontsDownloadDialog(
  DownloadFontsDialogStyle.defaults(false, context), // (isDarkMode, context)
  'ar',
);
Widget picker = quran.getFontsDownloadWidget(context, languageCode: 'ar');
```

রেডিমেড টেক্সট স্টাইল যা বান্ডেল করা ফন্টগুলো ব্যবহার করে:

```dart
QuranLibrary().hafsStyle;   // Uthmanic Hafs: renders all Qur'anic marks correctly
QuranLibrary().naskhStyle;  // Noto Naskh Arabic
QuranLibrary().cairoStyle;  // Cairo
```

<img src="https://raw.githubusercontent.com/alheekmahlib/data/refs/heads/main/packages/quran_library/font_download_screen.png" width="320"/>

---
