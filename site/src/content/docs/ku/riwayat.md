---
title: "ڕیوایەت"
order: 7
anchor: "riwayat"
version: "6.0.1"
sourceHash: "ae58b7dc50df"
machine: true
---
<!-- ترجمة آلية للأصل الإنجليزي بـ scripts/translate.mjs. بعد مراجعتها غيّر machine إلى false. -->

| ڕیوایەت | `QuranRecitation` | ئایەت | دابەزاندن | ڕەنگی Banner |
| --- | --- | --- | --- | --- |
| Hafs ʿan ʿĀṣim (دیاریکراو) | `hafsMushafTajweed` | 6236 | لەگەڵ پاکێجەکەدا هەیە | ڕەنگی سەرەکی Theme |
| Warsh ʿan Nāfiʿ | `warsh` | 6214 | نزیکەی 60 MB | شین |
| Qālūn ʿan Nāfiʿ | `qalun` | 6214 | نزیکەی 77 MB | سوور |
| Shuʿbah ʿan ʿĀṣim | `shubah` | 6236 | نزیکەی 72 MB | مۆر |
| Al-Dūrī ʿan Abī ʿAmr | `douri` | 6218 | نزیکەی 70 MB | زەردی تۆخ |

هەر یەکێکیان موسحەفێکی تەواوی چاپکراوە لە 604 لاپەڕەیەک پێکدێت. بەکارهێنەران ڕیوایەتێک جارێک دابەزێنن لە ڕێگەی دوگمەکەی لە ناو فۆنت هەڵبژاردنەکەدا، یان تۆ دەتوانیت لە ڕێگەی کۆدەوە ئەوە بکەیت:

```dart
final ctrl = QuranCtrl.instance;
await ctrl.downloadRecitation(QuranRecitation.warsh);  // resumes if interrupted
await ctrl.selectRecitation(QuranRecitation.warsh);    // needs the download
ctrl.cancelRecitationDownload();
await ctrl.deleteRecitation(QuranRecitation.warsh);    // back to Hafs if shown

ctrl.state.recitationDownloadProgress;                 // RxDouble, 0.0-1.0
RiwayahFilesService.baseUrl = 'https://…/riwayat';     // your own server
```

هەڵبژاردنی ڕیوایەتێک تەواوی موسحەفەکە دەگۆڕێت: دەق، هێڵەکانی لاپەڕە، ژمارەی ئایەتەکان و قورئانخوێنەکان. شتەکان کە پێویستە بزانیت:

- **ژمارەی ئایەتەکان شوێن ڕیوایەتەکە دەکەون.** ژمارەکان جیاوازن، بۆیە `ayahUQNumber` هەمیشە ژمارەی Hafs نییە. `AyahModel.hafsFirstUQ`/`hafsLastUQ` ئەو ئایەتانەی Hafs دەگەیەنێت کە هاوتایە و `QuranCtrl.getAyahByHafsUq` بە پێچەوانەوە کار دەکات. تەفسیر، وەرگێڕانەکان و نیشانە (bookmark) پاشەکەوتکراوەکان بۆ تۆ ڕێکدەخرێن.
- **قورئانخوێنەکان بەپێی ڕیوایەت وەک خۆیانن.** لە [Reciters](../audio-playback/#reciters) لیست کراون.
- **هەر ڕیوایەتێک ڕەنگی banner تایبەت بە سوورەتەکەی خۆی هەیە،** بۆ ئەوەی بەکارهێنەران بتوانن بزانن کامەیان کراوەتەوە. `BannerStyle.svgBannerColor` هەموویان دەگۆڕێت، و `QuranCtrl.instance.currentRecitation.bannerColor` ڕەنگی ئێستا دەداتەوە.
- **لاپەڕەکانی Qālūn، Shuʿbah و al-Dūrī وێنەن،** چونکە Complexی پاشای فەهد فۆنتی لاپەڕەی بۆ ئەمانە نییە. هەڵبژاردن، نیشانەکان، ڕەنگەکان و dark mode وەک لاپەڕەکانی تر کار دەکەن. لاپەڕە گەورەکراوەکان، ئایەتە تاکەکان و تەفسیر دەقی ڕاستەقینە بە فۆنتی Complex بۆ ئەو ڕیوایەتە پیشان دەدەن.
- **تەنها بۆ Hafs:** ڕەنگ و یاساکانی تەجوید، تابی دە ساڵە قورئانەکان (ten qirāʾāt)، زانیاری وشە و Tasmeeʿ بۆ ڕیوایەتەکانی تر شاراوەتەوە.

---
