// يترجم أقسام التوثيق الإنجليزية (المولّدة من README) إلى بقية لغات الموقع.
// لا يترجم إلا القسم الذي لا ترجمة له أو تغيّرت بصمة أصله (sourceHash).
//
//   node scripts/translate.mjs                    ترجمة آلية بـ Claude API (ANTHROPIC_API_KEY)
//   node scripts/translate.mjs --lang ar,tr       لغات بعينها
//   node scripts/translate.mjs --check            يعدّ الأقسام القديمة، ويخرج بـ 1 إن وُجدت
//   node scripts/translate.mjs --export DIR       يكتب النصوص المطلوبة إلى DIR/<lang>/<name>.md لترجمتها يدويًا
//   node scripts/translate.mjs --import DIR       يتحقق من ترجمات DIR/<lang>/<name>.md ويكتبها في الموقع
//   --force                                       أعد الترجمة حتى إن كانت حديثة
//
// كتل الكود لا تُرسل للترجمة: تُستبدل بعلامة <!--code:N--> ثم تُعاد كما هي.
// العناوين تحمل معرّفاتها الإنجليزية {#id} حتى تبقى الروابط وجدول المحتويات ومزامنة الهاتف واحدة في كل اللغات.
import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { parseArgs } from 'node:util'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const docsDir = join(root, 'site', 'src', 'content', 'docs')
const siteRequire = createRequire(join(root, 'site', 'package.json'))
const GitHubSlugger = siteRequire('github-slugger').default ?? siteRequire('github-slugger')
const glossary = JSON.parse(readFileSync(join(root, 'i18n', 'glossary.json'), 'utf8'))

const LANGUAGES = {
  ar: 'Modern Standard Arabic (فصحى)',
  bn: 'Bengali (বাংলা)',
  id: 'Indonesian (Bahasa Indonesia)',
  ur: 'Urdu (اردو)',
  tr: 'Turkish (Türkçe)',
  ku: 'Central Kurdish / Sorani, Arabic script (کوردی)',
  ms: 'Malay (Bahasa Malaysia)',
  es: 'Spanish (Español)'
}

const { values: args } = parseArgs({
  options: {
    lang: { type: 'string' },
    check: { type: 'boolean', default: false },
    export: { type: 'string' },
    import: { type: 'string' },
    force: { type: 'boolean', default: false }
  }
})
const langs = args.lang ? args.lang.split(',').map(s => s.trim()) : Object.keys(LANGUAGES)
for (const l of langs) if (!LANGUAGES[l]) throw new Error(`لغة غير معروفة: ${l}`)

// ———————————————————————— قراءة الأصل وتجهيزه ————————————————————————

function parseFile(path) {
  const text = readFileSync(path, 'utf8')
  const m = text.match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/)
  if (!m) throw new Error(`لا رأس في ${path}`)
  const data = {}
  for (const line of m[1].split('\n')) {
    const kv = line.match(/^(\w+):\s*(.*)$/)
    if (kv) data[kv[1]] = kv[2].startsWith('"') ? JSON.parse(kv[2]) : kv[2] === 'true' ? true : kv[2] === 'false' ? false : /^\d+$/.test(kv[2]) ? Number(kv[2]) : kv[2]
  }
  return { data, body: m[2] }
}

/** نص العنوان كما يراه Astro قبل توليد معرّفه */
const headingText = md => md
  .replace(/!\[[^\]]*\]\([^)]*\)/g, '')
  .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
  .replace(/<[^>]+>/g, '')
  .replace(/[`*_~]/g, '')
  .trim()

/** يستبدل كتل الكود بعلامات ويضيف معرّف كل عنوان */
function mask(body) {
  const lines = body.replace(/^<!--.*?-->\n/, '').split('\n')
  const blocks = []
  const out = []
  const ids = []
  const slugger = new GitHubSlugger()
  for (let i = 0; i < lines.length; i++) {
    const fence = lines[i].match(/^(\s*)(`{3,}|~{3,})/)
    if (fence) {
      const start = i
      const close = new RegExp(`^\\s*${fence[2][0]}{${fence[2].length},}\\s*$`)
      i++
      while (i < lines.length && !close.test(lines[i])) i++
      blocks.push(lines.slice(start, i + 1).join('\n'))
      out.push(`${fence[1]}<!--code:${blocks.length}-->`)
      continue
    }
    const h = lines[i].match(/^(#{1,6})\s+(.+?)\s*$/)
    if (h) {
      const id = slugger.slug(headingText(h[2]))
      ids.push(id)
      out.push(`${h[1]} ${h[2]} {#${id}}`)
      continue
    }
    out.push(lines[i])
  }
  return { text: out.join('\n').trim(), blocks, ids }
}

function sections() {
  return readdirSync(join(docsDir, 'en'))
    .filter(f => f.endsWith('.md'))
    .map(f => {
      const name = f.slice(0, -3)
      const { data, body } = parseFile(join(docsDir, 'en', f))
      return { name, data, ...mask(body) }
    })
}

function pending(section, lang) {
  if (args.force) return true
  const path = join(docsDir, lang, `${section.name}.md`)
  return !existsSync(path) || parseFile(path).data.sourceHash !== section.data.sourceHash
}

/** النص الذي يُترجم: العنوان ثم المتن المقنّع */
const sourceFor = section => `# ${section.data.title}\n\n${section.text}\n`

// ———————————————————————— التحقق والكتابة ————————————————————————

const links = text => [...text.matchAll(/\]\(([^)\s]+)[^)]*\)/g)].map(m => m[1]).sort()
const markers = text => [...text.matchAll(/<!--code:(\d+)-->/g)].map(m => Number(m[1]))
const headingIds = text => [...text.matchAll(/^#{1,6} .*\{#([\w-]+)\}\s*$/gm)].map(m => m[1])

function validate(section, translated) {
  const problems = []
  const want = section.blocks.map((_, i) => i + 1)
  const got = markers(translated).sort((a, b) => a - b)
  if (got.join() !== want.join()) problems.push(`علامات الكود: المتوقع ${want.join(',') || 'لا شيء'}، الموجود ${got.join(',') || 'لا شيء'}`)
  const ids = headingIds(translated)
  if (ids.join() !== section.ids.join()) problems.push(`معرّفات العناوين لا تطابق الأصل (${ids.length}/${section.ids.length})`)
  const a = links(sourceFor(section)).join('\n')
  const b = links(translated).join('\n')
  if (a !== b) problems.push('الروابط تغيّرت')
  if (!/^# .+/.test(translated.trim())) problems.push('لا عنوان في السطر الأول')
  return problems
}

function write(section, lang, translated) {
  const lines = translated.trim().split('\n')
  const title = lines[0].replace(/^#\s+/, '').replace(/\s*\{#[\w-]+\}$/, '').trim()
  let body = lines.slice(1).join('\n').trim()
  // أعد كتل الكود الأصلية بمسافاتها
  body = body.replace(/^[ \t]*<!--code:(\d+)-->[ \t]*$/gm, (_, n) => section.blocks[Number(n) - 1])
  const front = [
    `title: ${JSON.stringify(title)}`,
    `order: ${section.data.order}`,
    `anchor: ${JSON.stringify(section.data.anchor)}`,
    `version: ${JSON.stringify(section.data.version)}`,
    `sourceHash: ${JSON.stringify(section.data.sourceHash)}`,
    'machine: true'
  ]
  const note = '<!-- ترجمة آلية للأصل الإنجليزي بـ scripts/translate.mjs. بعد مراجعتها غيّر machine إلى false. -->'
  mkdirSync(join(docsDir, lang), { recursive: true })
  writeFileSync(join(docsDir, lang, `${section.name}.md`), `---\n${front.join('\n')}\n---\n${note}\n\n${body}\n`)
}

// ———————————————————————— الترجمة الآلية ————————————————————————

function systemPrompt(lang) {
  const terms = Object.entries(glossary.terms).map(([en, t]) => `- ${en} → ${t[lang]}`).join('\n')
  return `You translate the documentation of quran_library, a Flutter package that renders the Holy Quran (Mushaf pages, tafsir, recitation audio, tajweed colors). Readers are Flutter developers.

Translate the Markdown the user sends from English into ${LANGUAGES[lang]}. Reply with the translated Markdown only: no preface, no closing remark, no code fence around the whole answer.

Keep the document's structure exactly:
- Keep every line of the form <!--code:N--> unchanged and in place. They stand for code blocks.
- Keep the {#id} at the end of each heading unchanged. Translate only the heading text before it.
- Keep heading levels, list structure, tables, HTML tags and their attributes, image syntax, and every link target (the part in parentheses) unchanged. Translate link text.
- Keep inline code (text between backticks), class, method and parameter names, file names, package names and version numbers unchanged.
- Leave these words untranslated: ${glossary.keep.join(', ')}.

Use these terms for this language:
${terms}

Write natural, plain technical prose a developer would expect in ${LANGUAGES[lang]}. Keep the meaning complete; do not add explanations that are not in the source.`
}

async function translateWithClaude(todo) {
  if (!process.env.ANTHROPIC_API_KEY && !process.env.ANTHROPIC_AUTH_TOKEN) {
    console.error('ضع ANTHROPIC_API_KEY في البيئة، أو ترجم يدويًا بـ --export ثم --import')
    process.exit(1)
  }
  const { default: Anthropic } = await import(siteRequire.resolve('@anthropic-ai/sdk'))
  const client = new Anthropic()
  let failed = 0
  for (const [lang, list] of todo) {
    const system = systemPrompt(lang)
    for (const section of list) {
      process.stdout.write(`${lang}/${section.name} … `)
      try {
        const stream = client.beta.messages.stream({
          model: 'claude-opus-5-5',
          max_tokens: 64000,
          output_config: { effort: 'high' },
          // إن رفضت مصنّفات الأمان طلبًا، يعيده الخادم على نموذج بديل في الاستدعاء نفسه
          betas: ['server-side-fallback-2026-07-01'],
          fallbacks: 'default',
          // تعليمات اللغة ثابتة لكل أقسامها، فتُخزَّن مؤقتًا بين الطلبات
          system: [{ type: 'text', text: system, cache_control: { type: 'ephemeral' } }],
          messages: [{ role: 'user', content: sourceFor(section) }]
        })
        const message = await stream.finalMessage()
        if (message.stop_reason === 'refusal') throw new Error('رفض الطلب')
        if (message.stop_reason === 'max_tokens') throw new Error('انقطع الرد عند حد الطول')
        const text = message.content.filter(b => b.type === 'text').map(b => b.text).join('')
        const problems = validate(section, text)
        if (problems.length) throw new Error(problems.join('؛ '))
        write(section, lang, text)
        console.log('✓')
      } catch (err) {
        failed++
        console.log(`✗ ${err instanceof Anthropic.APIError ? `${err.status ?? ''} ${err.message}` : err.message}`)
      }
    }
  }
  if (failed) process.exit(1)
}

// ———————————————————————— التشغيل ————————————————————————

const all = sections()
const todo = langs.map(l => [l, all.filter(s => pending(s, l))]).filter(([, list]) => list.length)

if (args.import) {
  let failed = 0
  for (const lang of langs) {
    for (const section of all) {
      const path = join(args.import, lang, `${section.name}.md`)
      if (!existsSync(path)) continue
      const text = readFileSync(path, 'utf8')
      const problems = validate(section, text)
      if (problems.length) { failed++; console.log(`✗ ${lang}/${section.name}: ${problems.join('؛ ')}`); continue }
      write(section, lang, text)
      console.log(`✓ ${lang}/${section.name}`)
    }
  }
  process.exit(failed ? 1 : 0)
} else if (args.export) {
  for (const [lang, list] of todo) {
    mkdirSync(join(args.export, lang), { recursive: true })
    for (const s of list) writeFileSync(join(args.export, lang, `${s.name}.md`), sourceFor(s))
  }
  console.log(`كُتب ${todo.reduce((n, [, l]) => n + l.length, 0)} قسمًا في ${args.export}`)
} else if (args.check) {
  for (const [lang, list] of todo) console.log(`${lang}: ${list.map(s => s.name).join(', ')}`)
  if (!todo.length) console.log('✓ كل الترجمات حديثة')
  process.exit(todo.length ? 1 : 0)
} else if (!todo.length) {
  console.log('✓ كل الترجمات حديثة')
} else {
  await translateWithClaude(todo)
}
