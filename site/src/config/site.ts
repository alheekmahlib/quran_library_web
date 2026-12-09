// إعدادات الموقع العامة. الإصدار يكتبه سكربت المزامنة (scripts/sync-package.mjs) — لا تعدّله يدويًا.
export const LIBRARY_VERSION = '5.0.1'

export const EMBED_PATH = `/embed/v${LIBRARY_VERSION}/`

export type Lang = 'ar' | 'en' | 'bn' | 'id' | 'ur' | 'tr' | 'ku' | 'ms' | 'es'

export interface LangInfo {
  code: Lang
  name: string // اسم اللغة بلغتها
  dir: 'rtl' | 'ltr'
  /** هل نصوص الواجهة جاهزة؟ اللغات غير الجاهزة لا تُبنى لها صفحات بعد (المرحلة 4). */
  ready: boolean
}

export const LANGS: LangInfo[] = [
  { code: 'ar', name: 'العربية', dir: 'rtl', ready: true },
  { code: 'en', name: 'English', dir: 'ltr', ready: true },
  { code: 'bn', name: 'বাংলা', dir: 'ltr', ready: false },
  { code: 'id', name: 'Bahasa Indonesia', dir: 'ltr', ready: false },
  { code: 'ur', name: 'اردو', dir: 'rtl', ready: false },
  { code: 'tr', name: 'Türkçe', dir: 'ltr', ready: false },
  { code: 'ku', name: 'Kurdî', dir: 'rtl', ready: false },
  { code: 'ms', name: 'Bahasa Malaysia', dir: 'ltr', ready: false },
  { code: 'es', name: 'Español', dir: 'ltr', ready: false }
]

export const READY_LANGS = LANGS.filter(l => l.ready)
export const DEFAULT_LANG: Lang = 'ar'

export const langInfo = (code: string): LangInfo => LANGS.find(l => l.code === code) ?? LANGS[0]

export const LINKS = {
  github: 'https://github.com/alheekmahlib/quran_library',
  pub: 'https://pub.dev/packages/quran_library',
  changelog: 'https://pub.dev/packages/quran_library/changelog',
  readme: 'https://github.com/alheekmahlib/quran_library#readme'
}
