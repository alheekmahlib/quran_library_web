import { getCollection, type CollectionEntry } from 'astro:content'
import type { Lang } from '../config/site.ts'

export interface DocPage {
  /** '' للمقدمة، وإلا اسم القسم مثل 'utils' */
  slug: string
  /** مفتاح sync.ts: 'index' للمقدمة */
  key: string
  entry: CollectionEntry<'docs'>
  title: string
  order: number
  /** false إن عُرض النص الإنجليزي لعدم وجود ترجمة حديثة */
  translated: boolean
}

/** أقسام التوثيق بلغة ما، مرتبة. القسم غير المترجم (أو ترجمته أقدم من الأصل) يعود إلى الإنجليزية. */
export async function getDocs(lang: Lang): Promise<DocPage[]> {
  const all = await getCollection('docs')
  const english = all.filter(e => e.id.startsWith('en/'))
  return english
    .map(en => {
      const name = en.id.slice(3)
      const local = lang === 'en' ? en : all.find(e => e.id === `${lang}/${name}`)
      const fresh = local && local.data.sourceHash === en.data.sourceHash
      const entry = fresh ? local : en
      return {
        // overview.md هي صفحة /docs/ (اسم index.md يطويه محمّل المحتوى في اسم المجلد)
        slug: name === 'overview' ? '' : name,
        key: name === 'overview' ? 'index' : name,
        entry,
        title: entry.data.title,
        order: en.data.order,
        translated: Boolean(fresh)
      }
    })
    .sort((a, b) => a.order - b.order)
}
