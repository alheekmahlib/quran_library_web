---
title: "Descripción general"
order: 0
anchor: ""
version: "5.2.0"
sourceHash: "6720cdad13b1"
machine: true
---
<!-- ترجمة آلية للأصل الإنجليزي بـ scripts/translate.mjs. بعد مراجعتها غيّر machine إلى false. -->

# Quran Library {#quran-library}

Un paquete completo de Flutter para mostrar el Sagrado Corán, idéntico al Mushaf de Medina (Hafs ʿan ʿĀṣim), con tafsir, traducciones, recitación en audio, análisis palabra por palabra y verificación de la recitación con IA (tasmeeʿ).

---

## Funciones {#features}

| Área | Qué obtienes |
| --- | --- |
| **Mushaf** | Las 604 páginas renderizadas con las fuentes QPC v4 incluidas, con colores de tajwid. No hace falta descargar fuentes. |
| **Modos de visualización** | Páginas que se deslizan, una página con desplazamiento vertical, dos páginas lado a lado, Corán con panel lateral de tafsir y aleyas con tafsir debajo. |
| **Desplazamiento automático** | Lectura sin manos con velocidad ajustable. Se detiene en el siguiente hizb, el siguiente yuz, tras N páginas o manualmente. |
| **Pantallas listas** | `QuranLibraryScreen`, `QuranPagesScreen` (una página o un rango), `SurahDisplayScreen`, `GetSingleAyah`, `SurahAudioScreen`. |
| **Navegación e índice** | Salta a cualquier página, sura, yuz, hizb, aleya o marcador. Pestañas integradas de índice, búsqueda y marcadores. |
| **Búsqueda** | Búsqueda de aleyas y de suras (por nombre, número o página). |
| **Marcadores** | Marcadores agrupados por color, guardados automáticamente, con callbacks de marcadores personalizados. |
| **Tafsir y traducción** | Fuentes de tafsir y traducción descargables. En una hoja inferior, un panel lateral o en línea. |
| **Información de palabras** | Toca cualquier palabra para ver las lecturas (qirāʾāt), la morfología (taṣrīf), la gramática (iʿrāb) y los significados, descargados bajo demanda. |
| **Audio** | Reproducción aleya por aleya y de la sura completa, 12 recitadores de aleyas y 22 de suras, descargas sin conexión, controles en segundo plano y en la pantalla de bloqueo, y reanudación desde la última posición. |
| **Audio de palabras** | Reproduce una sola palabra o todas las palabras de una aleya en orden. |
| **Tasmeeʿ (IA)** | Verificación de la recitación en directo con detección de errores de tajwid, pronunciación y tashkeel. Funciona sin conexión o con un servidor. |
| **Temas** | Cada superficie tiene una clase de estilo con `.defaults(...)` y `.copyWith(...)`, además del modo oscuro. |

---
