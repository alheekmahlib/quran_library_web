---
title: "Pemecahan Masalah"
order: 21
anchor: "troubleshooting"
version: "5.2.0"
sourceHash: "e7a15a3eaabe"
machine: true
---
<!-- ترجمة آلية للأصل الإنجليزي بـ scripts/translate.mjs. بعد مراجعتها غيّر machine إلى false. -->

| Masalah | Solusi |
| --- | --- |
| Tata letak terlihat tidak pas dengan Material 3 | Material 3 didukung sejak 3.2.0. Jika masih ada masalah jarak di tema Anda, coba `ThemeData(useMaterial3: false)`, yang digunakan aplikasi contoh. |
| Tidak ada notifikasi atau kontrol layar kunci di Android | Buat `MainActivity` mewarisi `AudioServiceActivity` ([pengaturan Android](../platform-setup/#android)). |
| Audio berhenti saat aplikasi masuk ke latar belakang di iOS | Tambahkan `UIBackgroundModes → audio` ke `Info.plist`. |
| Permintaan jaringan gagal di macOS | Tambahkan `com.apple.security.network.client` ke kedua file entitlements. |
| Tombol Tasmeeʿ tidak ada | Tombol ini sengaja disembunyikan di web. Di platform lain, periksa `QuranTopBarStyle.showTasmeeButton`. |
| Mikrofon tidak merekam | Tambahkan `NSMicrophoneUsageDescription` (iOS/macOS) dan `com.apple.security.device.audio-input` (macOS). |
| `jumpTo…` tidak melakukan apa-apa | Metode ini menerima nomor yang dimulai dari 1. Saat tidak ada layar Al-Qur'an yang terbuka, efeknya berlaku saat layar berikutnya dibuka. |
| `getTafsirOfAyah` mengembalikan daftar kosong | Metode ini hanya mencari di tafsir yang sudah dimuat. Panggil `fetchTafsir(pageNumber: …)` untuk halaman itu terlebih dahulu ([Tafsir](../tafsir-translation/)). |

---
