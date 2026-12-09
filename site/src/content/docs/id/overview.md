---
title: "Ikhtisar"
order: 0
anchor: ""
version: "5.2.0"
sourceHash: "6720cdad13b1"
machine: true
---
<!-- ترجمة آلية للأصل الإنجليزي بـ scripts/translate.mjs. بعد مراجعتها غيّر machine إلى false. -->

# Quran Library {#quran-library}

Paket Flutter lengkap untuk menampilkan Al-Qur'an Al-Karim, identik dengan Mushaf Madinah (Hafs ʿan ʿĀṣim), dengan tafsir, terjemahan, tilawah audio, analisis kata per kata, dan pemeriksaan bacaan berbasis AI (tasmeeʿ).

---

## Fitur {#features}

| Bidang | Yang Anda dapatkan |
| --- | --- |
| **Mushaf** | Seluruh 604 halaman dirender dengan font QPC v4 bawaan, lengkap dengan warna tajwid. Tidak perlu mengunduh font. |
| **Mode tampilan** | Halaman yang digeser, satu halaman yang digulir vertikal, dua halaman berdampingan, Al-Qur'an dengan panel tafsir di samping, dan ayat dengan tafsir di bawahnya. |
| **Gulir otomatis** | Membaca tanpa menyentuh layar dengan kecepatan yang dapat diatur. Berhenti di hizb berikutnya, juz berikutnya, setelah N halaman, atau secara manual. |
| **Layar siap pakai** | `QuranLibraryScreen`, `QuranPagesScreen` (satu halaman atau rentang), `SurahDisplayScreen`, `GetSingleAyah`, `SurahAudioScreen`. |
| **Navigasi & indeks** | Lompat ke halaman, surah, juz, hizb, ayat, atau penanda mana pun. Tab indeks, pencarian, dan penanda bawaan. |
| **Pencarian** | Pencarian ayat dan pencarian surah (berdasarkan nama, nomor, atau halaman). |
| **Penanda** | Penanda yang dikelompokkan per warna, disimpan otomatis, dengan callback penanda kustom. |
| **Tafsir & terjemahan** | Sumber tafsir dan terjemahan yang dapat diunduh. Di bottom sheet, panel samping, atau langsung di bawah ayat. |
| **Info kata** | Ketuk kata mana pun untuk melihat qiraat (qirāʾāt), morfologi (taṣrīf), tata bahasa (iʿrāb), dan makna, diunduh saat dibutuhkan. |
| **Audio** | Pemutaran ayat demi ayat dan surah lengkap, 12 qari ayat dan 22 qari surah, unduhan offline, kontrol latar belakang dan layar kunci, serta melanjutkan dari posisi terakhir. |
| **Audio kata** | Putar satu kata, atau semua kata dalam satu ayat secara berurutan. |
| **Tasmeeʿ (AI)** | Pemeriksaan tilawah secara langsung dengan deteksi kesalahan tajwid, pelafalan, dan harakat. Berfungsi offline atau dengan server. |
| **Tema** | Setiap permukaan memiliki kelas gaya dengan `.defaults(...)` dan `.copyWith(...)`, plus mode gelap. |

---
