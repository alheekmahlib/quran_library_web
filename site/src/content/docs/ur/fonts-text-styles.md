---
title: "فونٹس اور متن کے اسٹائلز"
order: 17
anchor: "fonts--text-styles"
version: "5.2.0"
sourceHash: "a9a5a501d6cd"
machine: true
---
<!-- ترجمة آلية للأصل الإنجليزي بـ scripts/translate.mjs. بعد مراجعتها غيّر machine إلى false. -->

مصحف کے فونٹس (تجوید کے ساتھ QPC v4) **پیکیج میں شامل ہیں**۔ کچھ بھی ڈاؤن لوڈ کرنے کی ضرورت نہیں، اور مصحف فوراً آف لائن کام کرتا ہے۔

```dart
final quran = QuranLibrary();

int selected = quran.currentFontsSelected;   // 0 = Hafs Mushaf (QPC v4 + Tajweed)
await quran.switchFontType(fontIndex: 0);
quran.isFontsDownloaded;                     // fonts are ready to render
```

`getFontsDownloadMethod()` اور `getDeleteFontsMethod()` **متروک** ہیں اور کچھ نہیں کرتے۔ اگر آپ فونٹ چننے کا آپشن دکھانا چاہیں تو فونٹ ڈائیلاگ اور ویجٹ اب بھی دستیاب ہیں:

```dart
Widget dialog = quran.getFontsDownloadDialog(
  DownloadFontsDialogStyle.defaults(false, context), // (isDarkMode, context)
  'ar',
);
Widget picker = quran.getFontsDownloadWidget(context, languageCode: 'ar');
```

پیکیج میں شامل فونٹس استعمال کرنے والے تیار متن کے اسٹائلز:

```dart
QuranLibrary().hafsStyle;   // Uthmanic Hafs: renders all Qur'anic marks correctly
QuranLibrary().naskhStyle;  // Noto Naskh Arabic
QuranLibrary().cairoStyle;  // Cairo
```

<img src="https://raw.githubusercontent.com/alheekmahlib/data/refs/heads/main/packages/quran_library/font_download_screen.png" width="320"/>

---
