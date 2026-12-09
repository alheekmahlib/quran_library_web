---
title: "ফন্ট ডাউনলোড"
order: 5
anchor: "fonts-download"
version: "5.0.1"
sourceHash: "999d0f6ea139"
machine: true
---
<!-- ترجمة آلية للأصل الإنجليزي بـ scripts/translate.mjs. بعد مراجعتها غيّر machine إلى false. -->

## কুরআনের ফন্ট ডাউনলোড করতে আপনার দুটি বিকল্প আছে: {#to-download-quran-fonts-you-have-two-options}
## ডিফল্ট ডায়ালগ ব্যবহার করলে এর স্টাইল বদলাতে পারেন। {#as-for-using-the-default-dialog-you-can-modify-the-style-in-it}
## অথবা ফন্ট ডাউনলোডের সব ফাংশন ব্যবহার করে নিজের ডিজাইন তৈরি করতে পারেন। {#or-you-can-create-your-own-design-using-all-the-functions-for-downloading-fonts}

## নেটওয়ার্কে প্রবেশের জন্য macOS-এ একটি নির্দিষ্ট entitlement চাইতে হয়। {#macos-needs-you-to-request-a-specific-entitlement-in-order-to-access-the-network}
## এ জন্য macos/Runner/DebugProfile.entitlements খুলে নিচের key-value জোড়াটি যোগ করুন। {#to-do-that-open-macosrunnerdebugprofileentitlements-and-add-the-following-key-value-pair}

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
