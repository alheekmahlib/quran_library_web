// جسر بين صفحة الموقع وعرض quran_library الحي (تطبيق Flutter داخل iframe).
// الاستخدام:
//   const q = new QuranEmbed(document.querySelector('#host'), { page: 50, chrome: 'page' })
//   q.on('page', e => console.log(e.page, e.surahs))
//   q.setPage(255); q.setDark(true); q.setMode('dualPage'); q.setTajweed(true)
export class QuranEmbed {
  constructor(host, options = {}) {
    this.options = { src: 'embed/', page: 1, dark: false, lang: 'ar', chrome: 'full', ...options }
    this.listeners = {}
    this.queue = []
    this.ready = false
    const params = new URLSearchParams({
      page: this.options.page,
      dark: this.options.dark ? 1 : 0,
      lang: this.options.lang,
      chrome: this.options.chrome
    })
    if (this.options.mode) params.set('mode', this.options.mode)
    if (this.options.tajweed != null) params.set('tajweed', this.options.tajweed ? 1 : 0)
    const frame = (this.frame = document.createElement('iframe'))
    frame.src = `${this.options.src}?${params}`
    frame.title = this.options.title || 'عرض حي لمكتبة quran_library'
    frame.allow = 'autoplay; clipboard-write'
    frame.className = 'quran-embed-frame'
    host.append(frame)
    window.addEventListener('message', event => {
      if (event.source !== frame.contentWindow) return
      let data
      try { data = typeof event.data === 'string' ? JSON.parse(event.data) : event.data } catch { return }
      if (!data?.type) return
      if (data.type === 'ready') {
        this.ready = true
        for (const message of this.queue.splice(0)) this.post(message)
        // انتقال أولي لضمان الصفحة المطلوبة حتى لو حفظت المكتبة صفحة سابقة
        this.post({ type: 'setPage', page: this.options.page })
      }
      for (const handler of this.listeners[data.type] || []) handler(data)
    })
  }

  on(type, handler) { (this.listeners[type] ||= []).push(handler); return this }

  post(message) {
    if (!this.ready) { this.queue.push(message); return }
    this.frame.contentWindow?.postMessage(JSON.stringify(message), '*')
  }

  setPage(page) { this.post({ type: 'setPage', page: Math.min(604, Math.max(1, page | 0)) }) }
  jumpToSurah(surah) { this.post({ type: 'jumpToSurah', surah }) }
  setDark(value) { this.post({ type: 'setDark', value: !!value }) }
  setMode(mode) { this.post({ type: 'setMode', mode }) }
  setTajweed(value) { this.post({ type: 'setTajweed', value: !!value }) }
  setChrome(value) { this.post({ type: 'setChrome', value }) }
  highlight(ranges) { this.post({ type: 'highlight', ranges }) }
  playAyah(surah, ayah) { this.post({ type: 'playAyah', surah, ayah }) }
  stopAudio() { this.post({ type: 'stopAudio' }) }
}

// أسماء السور لقوائم الانتقال (رقم السورة → الاسم وصفحة البداية).
export const SURAHS = [
  ['الفاتحة', 1], ['البقرة', 2], ['آل عمران', 50], ['النساء', 77], ['المائدة', 106], ['الأنعام', 128], ['الأعراف', 151], ['الأنفال', 177], ['التوبة', 187], ['يونس', 208], ['هود', 221], ['يوسف', 235], ['الرعد', 249], ['إبراهيم', 255], ['الحجر', 262], ['النحل', 267], ['الإسراء', 282], ['الكهف', 293], ['مريم', 305], ['طه', 312], ['الأنبياء', 322], ['الحج', 332], ['المؤمنون', 342], ['النور', 350], ['الفرقان', 359], ['الشعراء', 367], ['النمل', 377], ['القصص', 385], ['العنكبوت', 396], ['الروم', 404], ['لقمان', 411], ['السجدة', 415], ['الأحزاب', 418], ['سبأ', 428], ['فاطر', 434], ['يس', 440], ['الصافات', 446], ['ص', 453], ['الزمر', 458], ['غافر', 467], ['فصلت', 477], ['الشورى', 483], ['الزخرف', 489], ['الدخان', 496], ['الجاثية', 499], ['الأحقاف', 502], ['محمد', 507], ['الفتح', 511], ['الحجرات', 515], ['ق', 518], ['الذاريات', 520], ['الطور', 523], ['النجم', 526], ['القمر', 528], ['الرحمن', 531], ['الواقعة', 534], ['الحديد', 537], ['المجادلة', 542], ['الحشر', 545], ['الممتحنة', 549], ['الصف', 551], ['الجمعة', 553], ['المنافقون', 554], ['التغابن', 556], ['الطلاق', 558], ['التحريم', 560], ['الملك', 562], ['القلم', 564], ['الحاقة', 566], ['المعارج', 568], ['نوح', 570], ['الجن', 572], ['المزمل', 574], ['المدثر', 575], ['القيامة', 577], ['الإنسان', 578], ['المرسلات', 580], ['النبأ', 582], ['النازعات', 583], ['عبس', 585], ['التكوير', 586], ['الانفطار', 587], ['المطففين', 587], ['الانشقاق', 589], ['البروج', 590], ['الطارق', 591], ['الأعلى', 591], ['الغاشية', 592], ['الفجر', 593], ['البلد', 594], ['الشمس', 595], ['الليل', 595], ['الضحى', 596], ['الشرح', 596], ['التين', 597], ['العلق', 597], ['القدر', 598], ['البينة', 598], ['الزلزلة', 599], ['العاديات', 599], ['القارعة', 600], ['التكاثر', 600], ['العصر', 601], ['الهمزة', 601], ['الفيل', 601], ['قريش', 602], ['الماعون', 602], ['الكوثر', 602], ['الكافرون', 603], ['النصر', 603], ['المسد', 603], ['الإخلاص', 604], ['الفلق', 604], ['الناس', 604]
]
