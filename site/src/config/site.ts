// إعدادات الموقع العامة. الإصدار يكتبه سكربت المزامنة (scripts/sync-package.mjs) — لا تعدّله يدويًا.
export const LIBRARY_VERSION = '5.0.1'

export const EMBED_PATH = `/embed/v${LIBRARY_VERSION}/`

export type Lang = 'ar' | 'en' | 'bn' | 'id' | 'ur' | 'tr' | 'ku' | 'ms' | 'es'

export interface LangInfo {
  code: Lang
  name: string // اسم اللغة بلغتها
  dir: 'rtl' | 'ltr'
  /** وسم اللغة في HTML (BCP 47)؛ يختلف عن الرمز في الكردية السورانية: ckb */
  tag: string
  /** لغة Intl لتنسيق الأرقام (أرقام عربية مشرقية في العربية والكردية) */
  locale: string
  /** هل نصوص الواجهة جاهزة؟ اللغة غير الجاهزة لا تُبنى لها صفحات. */
  ready: boolean
}

export const LANGS: LangInfo[] = [
  { code: 'ar', name: 'العربية', dir: 'rtl', tag: 'ar', locale: 'ar-u-nu-arab', ready: true },
  { code: 'en', name: 'English', dir: 'ltr', tag: 'en', locale: 'en', ready: true },
  { code: 'bn', name: 'বাংলা', dir: 'ltr', tag: 'bn', locale: 'bn', ready: true },
  { code: 'id', name: 'Bahasa Indonesia', dir: 'ltr', tag: 'id', locale: 'id', ready: true },
  { code: 'ur', name: 'اردو', dir: 'rtl', tag: 'ur', locale: 'ur', ready: true },
  { code: 'tr', name: 'Türkçe', dir: 'ltr', tag: 'tr', locale: 'tr', ready: true },
  // الكردية السورانية بالحرف العربي (ckb في معايير اللغات)
  { code: 'ku', name: 'کوردی', dir: 'rtl', tag: 'ckb', locale: 'ckb', ready: true },
  { code: 'ms', name: 'Bahasa Malaysia', dir: 'ltr', tag: 'ms', locale: 'ms', ready: true },
  { code: 'es', name: 'Español', dir: 'ltr', tag: 'es', locale: 'es', ready: true }
]

export const READY_LANGS = LANGS.filter(l => l.ready)
export const DEFAULT_LANG: Lang = 'ar'

export const langInfo = (code: string): LangInfo => LANGS.find(l => l.code === code) ?? LANGS[0]

/** وسم HTML للغة من رمزها */
export const langTag = (code: string) => langInfo(code).tag

export const LINKS = {
  github: 'https://github.com/alheekmahlib/quran_library',
  pub: 'https://pub.dev/packages/quran_library',
  changelog: 'https://pub.dev/packages/quran_library/changelog',
  readme: 'https://github.com/alheekmahlib/quran_library#readme'
}
