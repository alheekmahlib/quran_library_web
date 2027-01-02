---
title: "Overview"
order: 0
anchor: ""
version: "6.0.3"
sourceHash: "a824d1179224"
---
# Quran Library

A complete Flutter package for displaying the Holy Qur'an, identical to the Madinah Mushaf, in five riwayat (Hafs, Warsh, Qālūn, Shuʿbah and al-Dūrī), with tafsir, translations, audio recitation, word-by-word analysis, and AI-powered recitation checking (tasmeeʿ).

---

## Features

| Area | What you get |
| --- | --- |
| **Mushaf** | All 604 pages of Hafs ʿan ʿĀṣim rendered with the bundled QPC v4 fonts, with Tajweed colors. No font download needed. |
| **Riwayat** | Warsh and Qālūn ʿan Nāfiʿ, Shuʿbah ʿan ʿĀṣim and al-Dūrī ʿan Abī ʿAmr as full printed Mushafs, each with its own ayah numbers and reciters, downloaded on demand (see [Riwayat](./riwayat/)). |
| **Display modes** | Swipeable pages, a vertically scrolling page, two pages side by side, Qur'an + tafsir side panel, and ayahs with inline tafsir. |
| **Auto-scroll** | Hands-free reading with adjustable speed. Stops at the next hizb, the next juzʾ, after N pages, or manually. |
| **Ready-made screens** | `QuranLibraryScreen`, `QuranPagesScreen` (one page or a range), `SurahDisplayScreen`, `GetSingleAyah`, `SurahAudioScreen`. |
| **Navigation & index** | Jump to any page, surah, juzʾ, hizb, ayah, or bookmark. Built-in index, search, and bookmarks tabs. |
| **Search** | Ayah search and surah search (by name, number, or page). |
| **Bookmarks** | Color-grouped bookmarks, stored automatically, with custom bookmark callbacks. |
| **Tafsir & translation** | Downloadable tafsir and translation sources. Bottom sheet, side panel, or inline. |
| **Word info** | Tap any word for recitations (qirāʾāt), morphology (taṣrīf), grammar (iʿrāb), and meanings, downloaded on demand. |
| **Audio** | Ayah-by-ayah and full-surah playback, 12 ayah reciters and 22 surah reciters for Hafs and 3 to 6 for each other riwayah (see [Reciters](./audio-playback/#reciters)), offline downloads, background and lock-screen controls, and resume from the last position. |
| **Word audio** | Play a single word, or every word of an ayah in order. |
| **Tasmeeʿ (AI)** | Live recitation checking with tajweed, pronunciation, and tashkeel error detection. Works offline or with a server. |
| **Theming** | Every surface has a style class with `.defaults(...)` and `.copyWith(...)`, plus dark mode. |

---
