---
title: "Yazı tipi indirme"
order: 5
anchor: "fonts-download"
version: "5.0.1"
sourceHash: "999d0f6ea139"
machine: true
---
<!-- ترجمة آلية للأصل الإنجليزي بـ scripts/translate.mjs. بعد مراجعتها غيّر machine إلى false. -->

## Kur'an yazı tiplerini indirmek için iki seçeneğiniz var: {#to-download-quran-fonts-you-have-two-options}
## Varsayılan iletişim kutusunu kullanırsanız stilini değiştirebilirsiniz. {#as-for-using-the-default-dialog-you-can-modify-the-style-in-it}
## Ya da yazı tipi indirmeye yönelik tüm fonksiyonları kullanarak kendi tasarımınızı oluşturabilirsiniz. {#or-you-can-create-your-own-design-using-all-the-functions-for-downloading-fonts}

## macOS, ağa erişmek için belirli bir yetki (entitlement) istemenizi gerektirir. {#macos-needs-you-to-request-a-specific-entitlement-in-order-to-access-the-network}
## Bunun için macos/Runner/DebugProfile.entitlements dosyasını açın ve şu anahtar-değer çiftini ekleyin. {#to-do-that-open-macosrunnerdebugprofileentitlements-and-add-the-following-key-value-pair}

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
