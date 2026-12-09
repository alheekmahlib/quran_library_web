---
title: "الخطوط وتنسيقات النص"
order: 17
anchor: "fonts--text-styles"
version: "5.2.0"
sourceHash: "a9a5a501d6cd"
machine: true
---
<!-- ترجمة آلية للأصل الإنجليزي بـ scripts/translate.mjs. بعد مراجعتها غيّر machine إلى false. -->

خطوط المصحف (QPC v4 مع التجويد) **مضمّنة في المكتبة**. لا شيء يحتاج إلى تنزيل، والمصحف يعمل دون اتصال فورًا.

```dart
final quran = QuranLibrary();

int selected = quran.currentFontsSelected;   // 0 = Hafs Mushaf (QPC v4 + Tajweed)
await quran.switchFontType(fontIndex: 0);
quran.isFontsDownloaded;                     // fonts are ready to render
```

الدالتان `getFontsDownloadMethod()` و`getDeleteFontsMethod()` **مهملتان** ولا تفعلان شيئًا. ونافذة الخطوط والويدجت ما زالا متاحين إن أردت عرض أداة اختيار الخط:

```dart
Widget dialog = quran.getFontsDownloadDialog(
  DownloadFontsDialogStyle.defaults(false, context), // (isDarkMode, context)
  'ar',
);
Widget picker = quran.getFontsDownloadWidget(context, languageCode: 'ar');
```

تنسيقات نص جاهزة تستخدم الخطوط المضمّنة:

```dart
QuranLibrary().hafsStyle;   // Uthmanic Hafs: renders all Qur'anic marks correctly
QuranLibrary().naskhStyle;  // Noto Naskh Arabic
QuranLibrary().cairoStyle;  // Cairo
```

<img src="https://raw.githubusercontent.com/alheekmahlib/data/refs/heads/main/packages/quran_library/font_download_screen.png" width="320"/>

---
