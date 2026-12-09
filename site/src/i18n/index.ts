import ar from './ui/ar.json'
import en from './ui/en.json'
import type { Lang } from '../config/site.ts'

// اللغات غير المترجمة بعد تأخذ نصوص الإنجليزية (المرحلة 4 تكمل البقية)
const DICTS: Partial<Record<Lang, Record<string, string>>> = { ar, en }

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
