// يتأكد أن كل مفتاح في site/src/config/sync.ts ما زال موجودًا في README بعد آخر مزامنة.
// إن أعادت المكتبة تسمية قسم، يفشل البناء هنا بدل أن يتوقف الهاتف عن التزامن بصمت.
import { readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { SYNC } from '../site/src/config/sync.ts'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const meta = JSON.parse(readFileSync(join(root, 'site/src/generated/docs-meta.json'), 'utf8'))

const valid = new Set(['index', ...meta.sections.map(s => s.slug), ...meta.headings.map(h => `${h.page}#${h.id}`)])
const missing = Object.keys(SYNC).filter(key => !valid.has(key))

if (missing.length) {
  console.error(`✗ مفاتيح في sync.ts لم تعد موجودة في README ${meta.version}:`)
  for (const key of missing) console.error(`  - ${key}`)
  console.error('حدّثها من site/src/generated/docs-meta.json')
  process.exit(1)
}
console.log(`✓ كل مفاتيح sync.ts (${Object.keys(SYNC).length}) موجودة في README ${meta.version}`)
