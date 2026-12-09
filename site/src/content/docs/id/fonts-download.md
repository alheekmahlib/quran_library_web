---
title: "Unduh font"
order: 5
anchor: "fonts-download"
version: "5.0.1"
sourceHash: "999d0f6ea139"
machine: true
---
<!-- ترجمة آلية للأصل الإنجليزي بـ scripts/translate.mjs. بعد مراجعتها غيّر machine إلى false. -->

## Untuk mengunduh font Al-Qur'an, Anda punya dua pilihan: {#to-download-quran-fonts-you-have-two-options}
## Jika menggunakan dialog bawaan, Anda dapat mengubah gayanya. {#as-for-using-the-default-dialog-you-can-modify-the-style-in-it}
## Atau Anda dapat membuat desain sendiri menggunakan semua fungsi pengunduhan font. {#or-you-can-create-your-own-design-using-all-the-functions-for-downloading-fonts}

## macOS mengharuskan Anda meminta entitlement khusus untuk mengakses jaringan. {#macos-needs-you-to-request-a-specific-entitlement-in-order-to-access-the-network}
## Caranya: buka macos/Runner/DebugProfile.entitlements dan tambahkan pasangan kunci-nilai berikut. {#to-do-that-open-macosrunnerdebugprofileentitlements-and-add-the-following-key-value-pair}

```xml
<key>com.apple.security.network.client</key>
<true/>
```

```dart
///
/// to get the fonts download dialog just call [getFontsDownloadDialog]
///
/// and pass the language code to translate the number if you want,
/// the default language code is 'ar' [languageCode]
/// and style [DownloadFontsDialogStyle] is optional.
QuranLibrary().getFontsDownloadDialog(downloadFontsDialogStyle, languageCode);

/// to get the fonts download widget just call [getFontsDownloadWidget]
Widget getFontsDownloadWidget(context, {downloadFontsDialogStyle, languageCode});

/// to get the fonts download method just call [fontsDownloadMethod]
QuranLibrary().fontsDownloadMethod;
```

<img src="https://raw.githubusercontent.com/alheekmahlib/data/refs/heads/main/packages/quran_library/font_download_screen.png" width="320"/>
