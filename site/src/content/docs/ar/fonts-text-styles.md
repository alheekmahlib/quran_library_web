---
title: "الخطوط وأنماط النصوص {#}"
order: 18
anchor: "fonts--text-styles"
version: "6.0.1"
sourceHash: "a26467ca6b07"
machine: true
---
<!-- ترجمة آلية للأصل الإنجليزي بـ scripts/translate.mjs. بعد مراجعتها غيّر machine إلى false. -->

خطوط مصحف حفص (QPC v4 مع التجويد) **مدمجة مع المكتبة**. لا يلزم تحميل أي شيء، ويعمل المصحف دون اتصال بالإنترنت مباشرة. أما الروايات الأخرى فيتم تحميلها عند الطلب (راجع [Riwayat](../riwayat/)).

```dart
final quran = QuranLibrary();

int selected = quran.currentFontsSelected;   // 0 = Hafs Mushaf (QPC v4 + Tajweed)
await quran.switchFontType(fontIndex: 0);
quran.isFontsDownloaded;                     // fonts are ready to render
```

الدالتان `getFontsDownloadMethod()` و `getDeleteFontsMethod()` **مهجورتان (deprecated)** ولا تقومان بأي إجراء. لا تزال نافذة الخطوط والـ widget متاحين إذا كنت ترغب في إظهار منتقي الخطوط:

```dart
Widget dialog = quran.getFontsDownloadDialog(
  DownloadFontsDialogStyle.defaults(false, context), // (isDarkMode, context)
  'ar',
);
Widget picker = quran.getFontsDownloadWidget(context, languageCode: 'ar');
```

أنماط نصوص جاهزة تستخدم الخطوط المدمجة:

```dart
QuranLibrary().hafsStyle;   // Uthmanic Hafs: renders all Qur'anic marks correctly
QuranLibrary().naskhStyle;  // Noto Naskh Arabic
QuranLibrary().cairoStyle;  // Cairo
```

<img src="https://raw.githubusercontent.com/alheekmahlib/data/refs/heads/main/packages/quran_library/font_download_screen.png" width="320"/>

---
