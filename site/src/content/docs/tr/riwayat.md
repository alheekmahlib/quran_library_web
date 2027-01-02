---
title: "Riwayat"
order: 7
anchor: "riwayat"
version: "6.0.0"
sourceHash: "ae58b7dc50df"
machine: true
---
<!-- ترجمة آلية للأصل الإنجليزي بـ scripts/translate.mjs. بعد مراجعتها غيّر machine إلى false. -->

| Riwayah | `QuranRecitation` | Ayetler | İndirme | Banner rengi |
| --- | --- | --- | --- | --- |
| Hafs ʿan ʿĀṣim (varsayılan) | `hafsMushafTajweed` | 6236 | Pakete dahil | Temanın ana rengi |
| Warsh ʿan Nāfiʿ | `warsh` | 6214 | Yaklaşık 60 MB | Mavi |
| Qālūn ʿan Nāfiʿ | `qalun` | 6214 | Yaklaşık 77 MB | Kırmızı |
| Shuʿbah ʿan ʿĀṣim | `shubah` | 6236 | Yaklaşık 72 MB | Mor |
| Al-Dūrī ʿan Abī ʿAmr | `douri` | 6218 | Yaklaşık 70 MB | Hardal |

Her biri 604 sayfalık tam basılı bir Mushaf'tır. Kullanıcılar bir riwayah'ı yazı tipi seçicindeki butonu kullanarak bir kez indirirler veya siz bunu kod ile yapabilirsiniz:

```dart
final ctrl = QuranCtrl.instance;
await ctrl.downloadRecitation(QuranRecitation.warsh);  // resumes if interrupted
await ctrl.selectRecitation(QuranRecitation.warsh);    // needs the download
ctrl.cancelRecitationDownload();
await ctrl.deleteRecitation(QuranRecitation.warsh);    // back to Hafs if shown

ctrl.state.recitationDownloadProgress;                 // RxDouble, 0.0-1.0
RiwayahFilesService.baseUrl = 'https://…/riwayat';     // your own server
```

Bir riwayah seçmek tüm Mushaf'ı değiştirir: metin, sayfa satırları, ayet numaraları ve kâri'ler. Bilinmesi gerekenler:

- **Ayet numaraları riwayah'ı takip eder.** Sayımlar farklılık gösterir, bu nedenle `ayahUQNumber` her zaman Hafs numarası değildir. `AyahModel.hafsFirstUQ`/`hafsLastUQ` eşleşen Hafs ayetlerini verir ve `QuranCtrl.getAyahByHafsUq` ise tersini yapar. Tefsir, mealler ve kaydedilen yer imleri sizin için eşleştirilir.
- **Kâri'ler riwayah bazlıdır.** [Reciters](../audio-playback/#reciters) listesinde yer alırlar.
- **Her riwayah'ın kendi sure banner rengi vardır,** böylece kullanıcılar hangisinin açık olduğunu anlayabilir. `BannerStyle.svgBannerColor` hepsinin yerine geçer ve `QuranCtrl.instance.currentRecitation.bannerColor` mevcut olanı verir.
- **Qālūn, Shuʿbah ve al-Dūrī sayfaları çizimdir,** çünkü King Fahd Complex'in bunlar için sayfa yazı tipleri bulunmamaktadır. Seçim, yer imleri, renkler ve karanlık mod diğer sayfalardaki gibi çalışır. Yakınlaştırılmış sayfalar, tekil ayetler ve tefsir, o riwayah için Complex'in yazı tipiyle gerçek metni gösterir.
- **Sadece Hafs için:** Tecvid renkleri ve kuralları, on kıraat sekmesi, kelime bilgisi ve Tasmeeʿ diğer riwayat'lar için gizlenir.

---
