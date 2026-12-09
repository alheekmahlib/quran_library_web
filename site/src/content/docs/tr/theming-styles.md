---
title: "Temalar ve Stiller"
order: 18
anchor: "theming--styles"
version: "5.2.0"
sourceHash: "235bd132cbad"
machine: true
---
<!-- ترجمة آلية للأصل الإنجليزي بـ scripts/translate.mjs. بعد مراجعتها غيّر machine إلى false. -->

Her görsel yüzeyin kendi stil sınıfı vardır. Her biri, stili `Theme` nesnenizden türeten `.defaults(isDark:, context:)` ve seçici değişiklikler için `.copyWith(...)` sunar:

```dart
topBarStyle: QuranTopBarStyle.defaults(isDark: isDark, context: context)
    .copyWith(showTasmeeButton: true),
```

| Stil sınıfı | `QuranLibraryScreen` parametresi | Özelleştirdiği |
| --- | --- | --- |
| `QuranTopBarStyle` | `topBarStyle` | Üst çubuk, düğmeleri ve sekme etiketleri |
| `IndexTabStyle` | `indexTabStyle` | Sure / cüz fihristi |
| `SearchTabStyle` | `searchTabStyle` | Arama sekmesi |
| `BookmarksTabStyle` | `bookmarksTabStyle` | Yer imleri sekmesi |
| `TopBottomQuranStyle` | `topBottomQuranStyle` | Sayfa üst ve alt bilgisi (cüz, hizb, secde, sayfa numarası) |
| `BasmalaStyle` | `basmalaStyle` | Besmele |
| `BannerStyle` | `bannerStyle` | Sure başlığı (SVG veya görsel) |
| `SurahNameStyle` | `surahNameStyle` | Başlıktaki sure adı |
| `SurahInfoStyle` | `surahInfoStyle` | Sure bilgisi alt sayfası |
| `AyahMenuStyle` | `ayahMenuStyle` | Uzun basma ayet menüsü (`customMenuItems` ile) |
| `TafsirStyle` | `tafsirStyle` | Tefsir sayfası ve kaynak seçici |
| `TajweedMenuStyle` | `tajweedMenuStyle` | Tecvid kuralları menüsü |
| `WordInfoBottomSheetStyle` | `wordInfoBottomSheetStyle` | Kelime bilgisi sayfası |
| `AyahAudioStyle` | `ayahStyle` | Ayet ses oynatıcı |
| `SurahAudioStyle` | `surahStyle` | Sure ses oynatıcı |
| `AyahDownloadManagerStyle` | `ayahDownloadManagerStyle` | Ayet indirme yöneticisi |
| `DisplayModeBarStyle` | `displayModeBarStyle` | Görünüm modu çubuğu |
| `QuranTafsirSideStyle` | `quranTafsirSideStyle` | Kur'an + yan tefsir paneli |
| `AyahTafsirInlineStyle` | `ayahTafsirInlineStyle` | Ayet altı tefsir modu |
| `AutoScrollStyle` | `autoScrollStyle` | Otomatik kaydırma kontrolleri |
| `SnackBarStyle` | `snackBarStyle` | Snack bar'lar |
| `DownloadFontsDialogStyle` | `downloadFontsDialogStyle` | Yazı tipi iletişim kutusu |
| `TasmeeStyle` | `TasmeeTheme` aracılığıyla | Tasmeeʿ arayüzü (aşağıya bakın) |

> **Dinamik sayfa üst bilgisi:** `TopBottomQuranStyle.customChildBuilder(BuildContext, int pageIndex)` her sayfa için kendi üst widget'ınızı oluşturmanızı sağlar.

---
