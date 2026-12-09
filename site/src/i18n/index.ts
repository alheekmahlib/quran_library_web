import ar from './ui/ar.json'
import bn from './ui/bn.json'
import en from './ui/en.json'
import es from './ui/es.json'
import id from './ui/id.json'
import ku from './ui/ku.json'
import ms from './ui/ms.json'
import tr from './ui/tr.json'
import ur from './ui/ur.json'
import type { Lang } from '../config/site.ts'

// الإنجليزية هي المرجع: مفتاح ناقص في لغة يأخذ نصه الإنجليزي (scripts/check-i18n.mjs يمنع ذلك في البناء)
const DICTS: Record<Lang, Record<string, string>> = { ar, bn, en, es, id, ku, ms, tr, ur }

export type UIKey = keyof typeof en

export function useT(lang: Lang) {
  const dict = DICTS[lang] ?? en
  return (key: UIKey): string => dict[key] ?? (en as Record<string, string>)[key] ?? key
}

/** نصوص الواجهة التي يحتاجها JavaScript في المتصفح */
export function clientStrings(lang: Lang, keys: UIKey[]): Record<string, string> {
  const t = useT(lang)
  return Object.fromEntries(keys.map(k => [k, t(k)]))
}
