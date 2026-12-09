---
title: "ڈسپلے موڈ"
order: 6
anchor: "display-modes"
version: "5.2.0"
sourceHash: "87fe0baf1585"
machine: true
---
<!-- ترجمة آلية للأصل الإنجليزي بـ scripts/translate.mjs. بعد مراجعتها غيّر machine إلى false. -->

`QuranLibraryScreen` پانچ ڈسپلے موڈز کو سپورٹ کرتا ہے۔ صارفین ڈسپلے موڈ بار سے ان کے درمیان تبدیلی کرتے ہیں، اور آخری انتخاب محفوظ ہو جاتا ہے۔

| `QuranDisplayMode` | وضاحت | سمت |
| --- | --- | --- |
| `defaultMode` | سوائپ ہونے والے صفحات (چوڑی اسکرینوں پر دو صفحات)۔ | کوئی بھی |
| `singleScrollable` | عمودی اسکرول ہونے والا ایک صفحہ؛ صفحہ بدلنے کے لیے دائیں بائیں سوائپ کریں۔ | کوئی بھی |
| `dualPage` | ساتھ ساتھ دو مکمل صفحات۔ | لینڈ اسکیپ / بڑی اسکرینیں |
| `quranWithTafsirSide` | قرآن کا صفحہ تفسیر کے پینل کے ساتھ۔ | لینڈ اسکیپ |
| `ayahWithTafsirInline` | ہر آیت کے بعد اس کی تفسیر۔ | کوئی بھی |

`initialDisplayMode` کے ذریعے اسکرین کو کسی خاص موڈ میں کھولیں۔ یہ محفوظ شدہ موڈ پر ترجیح رکھتا ہے اور خود محفوظ نہیں ہوتا، اس لیے صارفین بار سے پھر بھی تبدیلی کر سکتے ہیں:

```dart
QuranLibraryScreen(
  parentContext: context,
  initialDisplayMode: QuranDisplayMode.singleScrollable,
)
```

کوڈ سے موڈ بدلیں (یہ محفوظ ہوتا ہے):

```dart
QuranCtrl.instance.setDisplayMode(QuranDisplayMode.ayahWithTafsirInline);
```

انہیں `displayModeBarStyle`، `quranTafsirSideStyle` اور `ayahTafsirInlineStyle` سے حسبِ ضرورت بنائیں، یا `isShowDisplayModeBar: false` سے بار چھپا دیں۔

---
