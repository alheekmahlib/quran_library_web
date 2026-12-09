---
title: "فونٹ ڈاؤن لوڈ"
order: 5
anchor: "fonts-download"
version: "5.0.1"
sourceHash: "999d0f6ea139"
machine: true
---
<!-- ترجمة آلية للأصل الإنجليزي بـ scripts/translate.mjs. بعد مراجعتها غيّر machine إلى false. -->

## قرآن کے فونٹس ڈاؤن لوڈ کرنے کے لیے آپ کے پاس دو آپشن ہیں: {#to-download-quran-fonts-you-have-two-options}
## اگر آپ ڈیفالٹ ڈائیلاگ استعمال کریں تو اس کا انداز بدل سکتے ہیں۔ {#as-for-using-the-default-dialog-you-can-modify-the-style-in-it}
## یا فونٹ ڈاؤن لوڈ کرنے کے تمام فنکشنز استعمال کر کے اپنا ڈیزائن بنا سکتے ہیں۔ {#or-you-can-create-your-own-design-using-all-the-functions-for-downloading-fonts}

## macOS پر نیٹ ورک تک رسائی کے لیے ایک مخصوص entitlement مانگنا ضروری ہے۔ {#macos-needs-you-to-request-a-specific-entitlement-in-order-to-access-the-network}
## اس کے لیے macos/Runner/DebugProfile.entitlements کھولیں اور درج ذیل key-value جوڑا شامل کریں۔ {#to-do-that-open-macosrunnerdebugprofileentitlements-and-add-the-following-key-value-pair}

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
