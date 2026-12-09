---
title: "Penyelesaian Masalah"
order: 21
anchor: "troubleshooting"
version: "5.2.0"
sourceHash: "e7a15a3eaabe"
machine: true
---
<!-- ترجمة آلية للأصل الإنجليزي بـ scripts/translate.mjs. بعد مراجعتها غيّر machine إلى false. -->

| Masalah | Penyelesaian |
| --- | --- |
| Susun atur kelihatan tidak kena dengan Material 3 | Material 3 disokong sejak 3.2.0. Jika anda masih melihat masalah jarak dalam tema anda, cuba `ThemeData(useMaterial3: false)`, yang digunakan oleh aplikasi contoh. |
| Tiada pemberitahuan atau kawalan skrin kunci pada Android | Jadikan `MainActivity` mewarisi `AudioServiceActivity` ([persediaan Android](../platform-setup/#android)). |
| Audio berhenti apabila aplikasi ke latar belakang pada iOS | Tambah `UIBackgroundModes → audio` ke dalam `Info.plist`. |
| Permintaan rangkaian gagal pada macOS | Tambah `com.apple.security.network.client` ke dalam kedua-dua fail entitlements. |
| Butang Tasmeeʿ tiada | Ia disembunyikan di web secara sengaja. Pada platform lain, semak `QuranTopBarStyle.showTasmeeButton`. |
| Mikrofon tidak merakam | Tambah `NSMicrophoneUsageDescription` (iOS/macOS) dan `com.apple.security.device.audio-input` (macOS). |
| `jumpTo…` tidak melakukan apa-apa | Kaedah ini menerima nombor yang bermula dari 1. Apabila tiada skrin al-Quran dibuka, ia berkuat kuasa apabila skrin seterusnya dibuka. |
| `getTafsirOfAyah` memulangkan senarai kosong | Ia hanya mencari dalam tafsir yang dimuatkan. Panggil `fetchTafsir(pageNumber: …)` untuk halaman itu terlebih dahulu ([Tafsir](../tafsir-translation/)). |

---
