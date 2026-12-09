---
title: "Genel Bakış"
order: 0
anchor: ""
version: "5.2.0"
sourceHash: "6720cdad13b1"
machine: true
---
<!-- ترجمة آلية للأصل الإنجليزي بـ scripts/translate.mjs. بعد مراجعتها غيّر machine إلى false. -->

# Quran Library {#quran-library}

Kur'an-ı Kerim'i Medine Mushafı ile birebir aynı şekilde (Hafs ʿan ʿĀṣim) gösteren eksiksiz bir Flutter paketi: tefsir, mealler, sesli tilavet, kelime kelime analiz ve yapay zekâ destekli tilavet kontrolü (tasmeeʿ) içerir.

---

## Özellikler {#features}

| Alan | Neler sunar |
| --- | --- |
| **Mushaf** | 604 sayfanın tamamı, pakete dahil QPC v4 yazı tipleriyle ve tecvid renkleriyle çizilir. Yazı tipi indirmeye gerek yoktur. |
| **Görünüm modları** | Kaydırılarak çevrilen sayfalar, dikey kaydırılan tek sayfa, yan yana iki sayfa, Kur'an + yan tefsir paneli ve tefsiri altında ayetler. |
| **Otomatik kaydırma** | Ayarlanabilir hızla, ele dokunmadan okuma. Sonraki hizbde, sonraki cüzde, N sayfa sonra ya da elle durur. |
| **Hazır ekranlar** | `QuranLibraryScreen`, `QuranPagesScreen` (tek sayfa veya bir aralık), `SurahDisplayScreen`, `GetSingleAyah`, `SurahAudioScreen`. |
| **Gezinme ve fihrist** | Herhangi bir sayfaya, sureye, cüze, hizbe, ayete veya yer imine atlayın. Yerleşik fihrist, arama ve yer imleri sekmeleri. |
| **Arama** | Ayet arama ve sure arama (ada, numaraya veya sayfaya göre). |
| **Yer imleri** | Renge göre gruplanan, otomatik kaydedilen yer imleri ve özel yer imi geri çağırmaları. |
| **Tefsir ve meal** | İndirilebilir tefsir ve meal kaynakları. Alt sayfada, yan panelde veya ayetin hemen altında. |
| **Kelime bilgisi** | Herhangi bir kelimeye dokunarak kıraatleri (qirāʾāt), sarfı (taṣrīf), i'rabı (iʿrāb) ve anlamları görün; gerektiğinde indirilir. |
| **Ses** | Ayet ayet ve tam sure dinleme, 12 ayet kârisi ve 22 sure kârisi, çevrimdışı indirme, arka plan ve kilit ekranı kontrolleri ve son konumdan devam. |
| **Kelime sesi** | Tek bir kelimeyi ya da bir ayetin bütün kelimelerini sırayla çalın. |
| **Tasmeeʿ (yapay zekâ)** | Tecvid, telaffuz ve hareke hatalarını yakalayan canlı tilavet kontrolü. Çevrimdışı veya bir sunucuyla çalışır. |
| **Temalar** | Her yüzeyin `.defaults(...)` ve `.copyWith(...)` sunan bir stil sınıfı vardır; karanlık mod da desteklenir. |

---
