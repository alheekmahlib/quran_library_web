// يترجم أقسام التوثيق الإنجليزية (المولّدة من README) إلى بقية لغات الموقع.
// لا يترجم إلا القسم الذي لا ترجمة له أو تغيّرت بصمة أصله (sourceHash).
//
//   node scripts/translate.mjs                    ترجمة آلية بـ Cloudflare Workers AI (CLOUDFLARE_ACCOUNT_ID + CLOUDFLARE_API_TOKEN)
//   node scripts/translate.mjs --lang ar,tr       لغات بعينها
//   node scripts/translate.mjs --check            يعدّ الأقسام القديمة، ويخرج بـ 1 إن وُجدت
//   node scripts/translate.mjs --export DIR       يكتب النصوص المطلوبة إلى DIR/<lang>/<name>.md لترجمتها يدويًا
//   node scripts/translate.mjs --import DIR       يتحقق من ترجمات DIR/<lang>/<name>.md ويكتبها في الموقع
//   --section license,tafsir                      أقسام بعينها
//   --force                                       أعد الترجمة حتى إن كانت حديثة
//   --budget 60                                   لا يبدأ قسمًا جديدًا بعد 60 دقيقة (يحفظ ما اكتمل، ويكمل التشغيل التالي)
//   TRANSLATE_MODEL=@cf/...                        نموذج آخر من كتالوج Workers AI (الافتراضي Gemma 4)
//   TRANSLATE_CONCURRENCY=4                        عدد اللغات التي تُترجم في الوقت نفسه
//
// كتل الكود لا تُرسل للترجمة: تُستبدل بعلامة <!--code:N--> ثم تُعاد كما هي.
// العناوين تحمل معرّفاتها الإنجليزية {#id} حتى تبقى الروابط وجدول المحتويات ومزامنة الهاتف واحدة في كل اللغات.
import { existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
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
    section: { type: 'string' },
    check: { type: 'boolean', default: false },
    export: { type: 'string' },
    import: { type: 'string' },
    force: { type: 'boolean', default: false },
    budget: { type: 'string' }
  }
})
const deadline = args.budget ? Date.now() + Number(args.budget) * 60_000 : Infinity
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

const only = args.section?.split(',').map(s => s.trim())

function sections() {
  return readdirSync(join(docsDir, 'en'))
    .filter(f => f.endsWith('.md') && (!only || only.includes(f.slice(0, -3))))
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

// Gemma 4 متاح في خطة Workers المجانية (10,000 Neuron يوميًا). التحديثات العادية تمس قسمًا أو قسمين.
const MODEL = process.env.TRANSLATE_MODEL || '@cf/google/gemma-4-26b-a4b-it'
const CONCURRENCY = Math.max(1, Number(process.env.TRANSLATE_CONCURRENCY) || 4)

/**
 * سقف الإخراج بنسبة من حجم الأصل: الترجمة إلى البنغالية أو الأردية تأخذ رموزًا أكثر من الإنجليزية،
 * لكنها لا تبلغ أضعاف الأصل. السقف يمنع النموذج من الاسترسال حتى 16 ألف رمز إن علق في تكرار.
 */
const maxTokensFor = source => Math.min(16000, Math.max(2048, Math.ceil(source.length * 1.2) + 1024))

/** يستخرج نص الرد أيًّا كان شكل استجابة النموذج */
function replyText(result) {
  if (typeof result?.response === 'string') return result.response
  const choice = result?.choices?.[0]
  if (choice) {
    if (choice.finish_reason === 'length') throw new Error('انقطع الرد عند حد الطول')
    return choice.message?.content ?? ''
  }
  if (typeof result?.output_text === 'string') return result.output_text
  throw new Error(`شكل رد غير متوقع: ${JSON.stringify(result).slice(0, 200)}`)
}

/** يزيل سياج ```markdown الذي تلف به بعض النماذج الرد كله */
const unfence = text => text.trim().replace(/^```(?:markdown|md)?\n([\s\S]*?)\n```$/, '$1')

async function runModel(account, token, system, user) {
  for (let attempt = 1; ; attempt++) {
    const res = await fetch(`https://api.cloudflare.com/client/v4/accounts/${account}/ai/run/${MODEL}`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        messages: [{ role: 'system', content: system }, { role: 'user', content: user }],
        max_tokens: maxTokensFor(user),
        temperature: 0.2,
        // Gemma 4 يفكّر قبل الإجابة افتراضيًا: دقائق ورموز لا تحتاجها الترجمة، وكانت تنتهي بمهلة 408
        chat_template_kwargs: { enable_thinking: false }
      })
    })
    const json = await res.json().catch(() => ({}))
    if (res.ok && json.success !== false) return unfence(replyText(json.result))
    const detail = json.errors?.map(e => `${e.code} ${e.message}`).join('؛ ') || res.statusText
    // ازدحام أو مهلة مؤقتة: أعد المحاولة. نفاد الحصة اليومية أو خطأ في الطلب: توقف.
    const transient = res.status === 429 || res.status === 408 || res.status >= 500
    if (transient && !/neuron|daily|quota/i.test(detail) && attempt < (res.status === 408 ? 2 : 4)) {
      await new Promise(r => setTimeout(r, attempt * 15000))
      continue
    }
    throw new Error(`${res.status} ${detail}`)
  }
}

async function translateWithWorkersAI(todo) {
  const account = process.env.CLOUDFLARE_ACCOUNT_ID
  const token = process.env.CLOUDFLARE_API_TOKEN
  if (!account || !token) {
    console.error('ضع CLOUDFLARE_ACCOUNT_ID وCLOUDFLARE_API_TOKEN (بصلاحية Workers AI Read) في البيئة، أو ترجم يدويًا بـ --export ثم --import')
    process.exit(1)
  }
  const total = todo.reduce((n, [, list]) => n + list.length, 0)
  console.log(`النموذج: ${MODEL}، ${total} قسمًا، ${Math.min(CONCURRENCY, todo.length)} لغات في الوقت نفسه`)
  let done = 0, failed = 0, skipped = 0, quotaOut = false

  // كل عامل يأخذ لغة كاملة؛ الأقسام داخل اللغة تُترجم بالترتيب
  const queue = [...todo]
  async function worker() {
    for (let item = queue.shift(); item; item = queue.shift()) {
      const [lang, list] = item
      const system = systemPrompt(lang)
      for (const section of list) {
        if (quotaOut || Date.now() > deadline) { skipped++; continue }
        const started = Date.now()
        try {
          // محاولة ثانية إن خالف الرد بنية الأصل: النماذج الصغيرة تخطئ أحيانًا في علامة أو معرّف
          let problems = []
          for (let attempt = 1; attempt <= 2; attempt++) {
            const text = await runModel(account, token, system, sourceFor(section))
            problems = validate(section, text)
            if (!problems.length) { write(section, lang, text); break }
          }
          if (problems.length) throw new Error(problems.join('؛ '))
          done++
          console.log(`${lang}/${section.name} ✓ ${Math.round((Date.now() - started) / 1000)}ث`)
        } catch (err) {
          failed++
          console.log(`${lang}/${section.name} ✗ ${err.message}`)
          // الحصة اليومية نفدت: لا فائدة من بقية الأقسام اليوم
          if (/neuron|daily|quota|4006/i.test(err.message)) quotaOut = true
        }
      }
    }
  }
  await Promise.all(Array.from({ length: Math.min(CONCURRENCY, todo.length) }, worker))

  console.log(`ترجم ${done}، فشل ${failed}، أُجّل ${skipped}`)
  if (quotaOut) console.error('نفدت حصة Workers AI المجانية لليوم؛ يكمل التشغيل التالي ما بقي.')
  else if (skipped) console.error(`انتهت المهلة (${args.budget} دقيقة)؛ يكمل التشغيل التالي ما بقي.`)
  if (failed || skipped) process.exit(1)
}

// ———————————————————————— التشغيل ————————————————————————

const all = sections()
const todo = langs.map(l => [l, all.filter(s => pending(s, l))]).filter(([, list]) => list.length)

// ترجمات بقيت بعد أن حُذف قسمها أو أُعيدت تسميته في README: لا تُعرض، وتُحذف عند الترجمة
const english = new Set(readdirSync(join(docsDir, 'en')))
const orphans = only ? [] : langs.flatMap(l => existsSync(join(docsDir, l))
  ? readdirSync(join(docsDir, l)).filter(f => f.endsWith('.md') && !english.has(f)).map(f => join(l, f))
  : [])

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
  if (orphans.length) console.log(`بلا أصل: ${orphans.join(', ')}`)
  if (!todo.length) console.log('✓ كل الترجمات حديثة')
  process.exit(todo.length ? 1 : 0)
} else {
  for (const f of orphans) { rmSync(join(docsDir, f)); console.log(`حُذف ${f} (لا أصل له)`) }
  if (!todo.length) console.log('✓ كل الترجمات حديثة')
  else await translateWithWorkersAI(todo)
}
