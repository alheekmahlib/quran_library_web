---
title: "فونٹس اور ٹیکسٹ اسٹائلز {#Fonts & Text Styles}"
order: 18
anchor: "fonts--text-styles"
version: "6.0.0"
sourceHash: "a26467ca6b07"
machine: true
---
<!-- ترجمة آلية للأصل الإنجليزي بـ scripts/translate.mjs. بعد مراجعتها غيّر machine إلى false. -->

حفص مصحف فونٹس (Tajweed کے ساتھ QPC v4) **پیکیج کے ساتھ شامل ہیں**۔ کچھ بھی ڈاؤن لوڈ کرنے کی ضرورت نہیں ہے، اور مصحف فوری طور پر آف لائن کام کرتا ہے۔ دیگر روایتیں ضرورت پڑنے پر ڈاؤن لوڈ کی جاتی ہیں (دیکھیں [Riwayat](../riwayat/))۔

```dart
final quran = QuranLibrary();

int selected = quran.currentFontsSelected;   // 0 = Hafs Mushaf (QPC v4 + Tajweed)
await quran.switchFontType(fontIndex: 0);
quran.isFontsDownloaded;                     // fonts are ready to render
```

`getFontsDownloadMethod()` اور `getDeleteFontsMethod()` اب **استعمال کے قابل نہیں (deprecated)** ہیں اور یہ کچھ نہیں کرتے۔ اگر آپ فونٹ منتخب کرنے والا ڈائیلاگ دکھانا چاہتے ہیں تو فونٹ ڈائیلاگ اور ویجٹ اب بھی دستیاب ہیں:

```dart
Widget dialog = quran.getFontsDownloadDialog(
  DownloadFontsDialogStyle.defaults(false, context), // (isDarkMode, context)
  'ar',
);
Widget picker = quran.getFontsDownloadWidget(context, languageCode: 'ar');
```

تیار شدہ ٹیکسٹ اسٹائلز جو شامل فونٹس کا استعمال کرتے ہیں:

```dart
QuranLibrary().hafsStyle;   // Uthmanic Hafs: renders all Qur'anic marks correctly
QuranLibrary().naskhStyle;  // Noto Naskh Arabic
QuranLibrary().cairoStyle;  // Cairo
```

<img src="https://raw.githubusercontent.com/alheekmahlib/data/refs/heads/main/packages/quran_library/font_download_screen.png" width="320"/>

---
