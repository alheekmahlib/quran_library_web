// عرض حي لمكتبة quran_library داخل الموقع.
// الموقع يضع هذا التطبيق في iframe ويتحكم به عبر postMessage،
// والتطبيق يرسل الأحداث (تغيّر الصفحة، الضغط المطوّل على آية) إلى الموقع.
//
// معاملات الرابط: ?page=42&dark=0&lang=ar&chrome=full|page&mode=defaultMode
// الرسائل الواردة: {type:'setPage',page} {type:'setDark',value} {type:'setMode',mode}
//   {type:'setTajweed',value} {type:'setChrome',value:'full'|'page'} {type:'setLang',value:'ar'|'en'}
//   {type:'jumpToSurah',surah} {type:'highlight',ranges:['2:255-2:257']}
//   {type:'playAyah',surah,ayah} {type:'stopAudio'}
import 'dart:convert';
import 'dart:js_interop';

import 'package:flutter/material.dart';
import 'package:flutter_localizations/flutter_localizations.dart';
import 'package:quran_library/quran_library.dart';
import 'package:web/web.dart' as web;

Future<void> main() async {
  WidgetsFlutterBinding.ensureInitialized();
  await QuranLibrary.init();
  runApp(const EmbedApp());
}

final _query = Uri.base.queryParameters;

class EmbedApp extends StatefulWidget {
  const EmbedApp({super.key});

  @override
  State<EmbedApp> createState() => _EmbedAppState();
}

class _EmbedAppState extends State<EmbedApp> {
  late bool dark = _query['dark'] == '1';
  late String lang = _query['lang'] ?? 'ar';
  late String chrome = _query['chrome'] ?? 'full';
  late int startPage = int.tryParse(_query['page'] ?? '') ?? 1;
  List<String> highlights = const [];
  int generation = 0; // يُعاد بناء الشاشة عند تغيير خيار لا يتغير وقت التشغيل

  @override
  void initState() {
    super.initState();
    web.window.addEventListener('message', _onMessage.toJS);
    final mode = _query['mode'];
    WidgetsBinding.instance.addPostFrameCallback((_) {
      if (mode != null) _setMode(mode);
      if (_query['tajweed'] != null) {
        QuranCtrl.instance.state.isTajweedEnabled.value =
            _query['tajweed'] == '1';
      }
      _send({'type': 'ready', 'v': 1, 'page': startPage});
    });
  }

  void _onMessage(web.MessageEvent event) {
    final raw = event.data;
    if (raw == null || !raw.isA<JSString>()) return;
    final Map<String, dynamic> msg;
    try {
      msg = jsonDecode((raw as JSString).toDart) as Map<String, dynamic>;
    } catch (_) {
      return;
    }
    switch (msg['type']) {
      case 'setPage':
        currentPage = (msg['page'] as num).toInt();
        // إن كانت إعادة بناء جارية فهذه هي الصفحة التي يجب أن تعود إليها
        if (_restorePage != null) _restorePage = currentPage;
        QuranLibrary().jumpToPage(currentPage);
        // إن كانت الصفحة مفتوحة أصلًا فلن يُستدعى onPageChanged، فنرسلها بأنفسنا
        Future.delayed(
          const Duration(milliseconds: 400),
          () => _sendPage(currentPage),
        );
      case 'jumpToSurah':
        QuranLibrary().jumpToSurah((msg['surah'] as num).toInt());
      case 'setDark':
        _rebuild(() => dark = msg['value'] == true);
      case 'setLang':
        _rebuild(() => lang = msg['value'] as String);
      case 'setChrome':
        _rebuild(() => chrome = msg['value'] as String);
      case 'setMode':
        _setMode(msg['mode'] as String);
      case 'setTajweed':
        QuranCtrl.instance.state.isTajweedEnabled.value = msg['value'] == true;
        QuranCtrl.instance.update();
      case 'highlight':
        _rebuild(() => highlights = List<String>.from(msg['ranges'] as List));
      case 'playAyah':
        _play((msg['surah'] as num).toInt(), (msg['ayah'] as num).toInt());
      case 'stopAudio':
        AudioCtrl.instance.pausePlayer();
    }
  }

  // playSingleAyah: false على الويب يبني قائمة بكل آيات السورة دفعة واحدة
  // (286 مصدرًا للبقرة) فتتجمّد الصفحة في 5.0.1؛ نشغّل آية واحدة.
  void _play(int surah, int ayah) {
    final ctx = _navKey.currentContext;
    if (ctx == null) return;
    final uq = QuranCtrl.instance.getAyahUQBySurahAndAyah(surah, ayah);
    if (uq == null) return;
    QuranLibrary().playAyah(
      context: ctx,
      currentAyahUniqueNumber: uq,
      playSingleAyah: true,
      isDarkMode: dark,
    );
  }

  void _setMode(String name) {
    final mode = QuranDisplayMode.values
        .where((m) => m.name == name)
        .firstOrNull;
    if (mode != null) QuranCtrl.instance.setDisplayMode(mode);
  }

  int currentPage = 1;

  /// الصفحة التي تعود إليها الشاشة بعد إعادة البناء (null إن لم تكن إعادة بناء جارية)
  int? _restorePage;

  void _rebuild(VoidCallback change) {
    _restorePage = currentPage;
    // المكتبة تقرأ primaryFocus.context.widget بعد كل إطار؛ إن بقي التركيز على عنصر من
    // الشاشة القديمة رُمي Null check. فننقل التركيز إلى عقدة ثابتة فوق الشاشة، وننتظر
    // إطارًا حتى يُطبَّق النقل، ثم نعيد البناء.
    _stableFocus.requestFocus();
    _lastSent = null;
    WidgetsBinding.instance.endOfFrame.then((_) {
      if (!mounted) return;
      setState(() {
        change();
        generation++;
      });
    });
    WidgetsBinding.instance.scheduleFrame();
    // الشاشة الجديدة تبدأ من أول المصحف، فنعيدها إلى الصفحة التي كان عليها القارئ
    Future.delayed(const Duration(milliseconds: 350), () {
      final page = _restorePage;
      _restorePage = null;
      if (page != null) QuranLibrary().jumpToPage(page);
    });
  }

  void _send(Map<String, Object?> data) {
    web.window.parent?.postMessage(jsonEncode(data).toJS, '*'.toJS);
  }

  // onPageChanged في المكتبة يعطي فهرسًا يبدأ من صفر
  void _onPage(int index) {
    currentPage = index + 1;
    _sendPage(currentPage);
  }

  int? _lastSent;
  void _sendPage(int page) {
    if (page == _lastSent) return;
    _lastSent = page;
    final q = QuranLibrary();
    final surahs = q.getAllSurahInPageByPageNumber(pageNumber: page);
    final ayahs = q.getPageAyahsByPageNumber(pageNumber: page);
    _send({
      'type': 'page',
      'page': page,
      'surahs': [
        for (final s in surahs)
          {'n': s.surahNumber, 'ar': s.arabicName, 'en': s.englishName},
      ],
      'juz': ayahs.isEmpty ? null : ayahs.first.juz,
      'hizb': ayahs.isEmpty ? null : ayahs.first.hizb,
    });
  }

  final _navKey = GlobalKey<NavigatorState>();
  final _stableFocus = FocusNode(
    debugLabel: 'embed-stable',
    skipTraversal: true,
  );

  @override
  Widget build(BuildContext context) {
    final page = chrome == 'page';
    return MaterialApp(
      navigatorKey: _navKey,
      debugShowCheckedModeBanner: false,
      locale: Locale(lang),
      supportedLocales: const [Locale('ar'), Locale('en')],
      localizationsDelegates: const [
        GlobalMaterialLocalizations.delegate,
        GlobalWidgetsLocalizations.delegate,
        GlobalCupertinoLocalizations.delegate,
      ],
      theme: ThemeData(
        brightness: dark ? Brightness.dark : Brightness.light,
        colorSchemeSeed: const Color(0xFF145261),
        useMaterial3: true,
      ),
      builder: (context, child) => MediaQuery(
        data: MediaQuery.of(context).copyWith(textScaler: TextScaler.noScaling),
        child: child!,
      ),
      home: Scaffold(
        body: Builder(
          builder: (context) => Focus(
            focusNode: _stableFocus,
            child: KeyedSubtree(
              key: ValueKey(generation),
              child: highlights.isNotEmpty
                  ? QuranPagesScreen(
                      parentContext: context,
                      isDark: dark,
                      appLanguageCode: lang,
                      startPage: 1,
                      endPage: 604,
                      highlightedRangesText: highlights,
                      useDefaultAppBar: !page,
                      isShowAudioSlider: !page,
                      onPageChanged: _onPage,
                    )
                  : QuranLibraryScreen(
                      parentContext: context,
                      isDark: dark,
                      appLanguageCode: lang,
                      useDefaultAppBar: !page,
                      isShowTabBar: !page,
                      isShowAudioSlider: !page,
                      isShowDisplayModeBar: !page,
                      onPageChanged: _onPage,
                      onAyahLongPress: (details, ayah) => _send({
                        'type': 'ayah',
                        'surah': ayah.surahNumber,
                        'ayah': ayah.ayahNumber,
                        'page': ayah.page,
                        'text': ayah.ayaTextEmlaey,
                      }),
                    ),
            ),
          ),
        ),
      ),
    );
  }
}
