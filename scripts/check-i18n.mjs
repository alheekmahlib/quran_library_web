// يتحقق من نصوص الواجهة: كل لغة فيها مفاتيح الإنجليزية كلها ولا شيء غيرها، ولا نص فارغ.
import { readdirSync, readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const dir = join(dirname(fileURLToPath(import.meta.url)), '..', 'site', 'src', 'i18n', 'ui')
const en = JSON.parse(readFileSync(join(dir, 'en.json'), 'utf8'))
let failed = false
for (const file of readdirSync(dir).filter(f => f.endsWith('.json'))) {
  const dict = JSON.parse(readFileSync(join(dir, file), 'utf8'))
  const missing = Object.keys(en).filter(k => !dict[k]?.trim())
  const extra = Object.keys(dict).filter(k => !(k in en))
  if (missing.length || extra.length) {
    failed = true
    if (missing.length) console.error(`✗ ${file}: ناقص ${missing.join(', ')}`)
    if (extra.length) console.error(`✗ ${file}: زائد ${extra.join(', ')}`)
  }
}
if (failed) process.exit(1)
console.log(`✓ نصوص الواجهة كاملة في ${readdirSync(dir).filter(f => f.endsWith('.json')).length} لغات`)
