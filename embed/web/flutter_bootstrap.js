{{flutter_js}}
{{flutter_build_config}}

// بلا service worker: ملفات العرض الحي في مسار يحمل رقم الإصدار وتُخزَّن بلا انتهاء،
// وservice worker الذي يولّده Flutter أصبح قالبًا يلغي تسجيل نفسه فقط.
_flutter.loader.load();
