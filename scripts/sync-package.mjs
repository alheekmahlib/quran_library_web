// يجلب إصدار quran_library المنشور على pub.dev ويولّد منه التوثيق.
//
//   node scripts/sync-package.mjs              ← آخر إصدار منشور
//   node scripts/sync-package.mjs --version 5.0.1
//   node scripts/sync-package.mjs --local ~/.pub-cache/hosted/pub.dev/quran_library-5.0.1   ← بلا شبكة
//   node scripts/sync-package.mjs --ref main   ← README من فرع في GitHub قبل نشره (قناة المعاينة next)
//
// مع --ref يُولَّد التوثيق وحده: العرض الحي يبقى على آخر إصدار منشور، لأن الفرع قد يحمل رقمًا لم يُنشر بعد.
//
// الناتج (لا يُحرَّر يدويًا):
//   site/src/content/docs/en/<slug>.md   قسم لكل عنصر رئيسي في فهرس README
//   site/src/content/docs/en/overview.md المقدمة (صفحة /docs/)
//   site/src/content/changelog.md
//   site/src/generated/docs-meta.json    الإصدار، ترتيب الأقسام، وكل عنوان ← صفحته (يقرؤه sync.ts وفحصه)
//   site/src/config/site.ts و embed/pubspec.yaml   رقم الإصدار
import { execFileSync } from 'node:child_process'
import { createHash } from 'node:crypto'
import { mkdirSync, mkdtempSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import { tmpdir } from 'node:os'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const site = join(root, 'site')
const GitHubSlugger = createRequire(join(site, 'package.json'))('github-slugger').default ?? createRequire(join(site, 'package.json'))('github-slugger')
const REPO = 'https://github.com/alheekmahlib/quran_library'
const RAW = 'https://raw.githubusercontent.com/alheekmahlib/quran_library/main'

// ── 1. الحصول على ملفات الإصدار ───────────────────────────────────

const args = process.argv.slice(2)
const arg = name => { const i = args.indexOf(name); return i >= 0 ? args[i + 1] : undefined }

async function obtainPackage() {
  const ref = arg('--ref')
  if (ref) {
    const dir = mkdtempSync(join(tmpdir(), 'quran_library-'))
    for (const file of ['README.md', 'CHANGELOG.md', 'pubspec.yaml']) {
      const res = await fetch(`https://raw.githubusercontent.com/alheekmahlib/quran_library/${encodeURIComponent(ref)}/${file}`)
      if (!res.ok) throw new Error(`تعذّر جلب ${file} من ${ref}: ${res.status}`)
      writeFileSync(join(dir, file), await res.text())
    }
    return { dir, version: readVersion(dir), ref, cleanup: () => rmSync(dir, { recursive: true, force: true }) }
  }
  const local = arg('--local')
  if (local) {
    const dir = local.replace(/^~/, process.env.HOME)
    return { dir, version: readVersion(dir) }
  }
  const info = await (await fetch('https://pub.dev/api/packages/quran_library')).json()
  const wanted = arg('--version') ?? info.latest.version
  const entry = info.versions.find(v => v.version === wanted)
  if (!entry) throw new Error(`الإصدار ${wanted} غير منشور على pub.dev`)
  const dir = mkdtempSync(join(tmpdir(), 'quran_library-'))
  const archive = join(dir, 'package.tar.gz')
  writeFileSync(archive, Buffer.from(await (await fetch(entry.archive_url)).arrayBuffer()))
  execFileSync('tar', ['-xzf', archive, '-C', dir, 'README.md', 'CHANGELOG.md', 'pubspec.yaml'])
  return { dir, version: wanted, cleanup: () => rmSync(dir, { recursive: true, force: true }) }
}

const readVersion = dir => readFileSync(join(dir, 'pubspec.yaml'), 'utf8').match(/^version:\s*(\S+)/m)[1]

// ── 2. تقسيم README ──────────────────────────────────────────────

const hash = text => createHash('sha256').update(text).digest('hex').slice(0, 12)
/** اسم ملف ASCII من رابط الفهرس: "ai-recitation-checking-التسميع" ← "ai-recitation-checking" */
const fileSlug = anchor => anchor.replace(/[^a-z0-9-]/g, '').replace(/-+/g, '-').replace(/^-|-$/g, '')

function splitReadme(readme) {
  // أسطر "#" الفارغة فواصل بصرية في README
  const lines = readme.replace(/\r\n/g, '\n').split('\n').filter(l => !/^#\s*$/.test(l))

  // الأقسام = العناصر الرئيسية في "Table of Contents" (بلا مسافة بادئة)
  const tocStart = lines.findIndex(l => /^##\s+Table of Contents/i.test(l))
  const sectionAnchors = []
  if (tocStart >= 0) {
    for (let i = tocStart + 1; i < lines.length && !/^##\s/.test(lines[i]); i++) {
      const m = lines[i].match(/^- \[([^\]]+)\]\(#([^)]+)\)/)
      if (m) sectionAnchors.push(m[2])
    }
  }

  // نمرّ على العناوين بمسمّي GitHub نفسه لنعرف رابط كل عنوان كما في README
  const slugger = new GitHubSlugger()
  let inFence = false
  const headings = lines.map((line, index) => {
    if (/^\s*```/.test(line)) inFence = !inFence
    // تُعدّ أيضًا العناوين داخل نقاط القوائم ("* ### …")، وهي كثيرة في README
    const m = !inFence && line.match(/^(?:\s*[*-]\s+)?(#{1,6})\s+(.+?)\s*#*\s*$/)
    return m ? { index, level: m[1].length, text: m[2], anchor: slugger.slug(m[2]) } : null
  }).filter(Boolean)

  const isSection = h => h.level === 2 && (sectionAnchors.length ? sectionAnchors.includes(h.anchor) : !/table of contents/i.test(h.text))
  const starts = headings.filter(isSection)
  if (starts.length === 0) throw new Error('لم يُعثر على أي قسم في README')

  const preambleEnd = tocStart >= 0 ? tocStart : starts[0].index
  const sections = starts.map((h, i) => {
    const end = i + 1 < starts.length ? starts[i + 1].index : lines.length
    return { title: h.text, anchor: h.anchor, slug: fileSlug(h.anchor) || `section-${i + 1}`, order: i + 1, from: h.index, to: end }
  })

  // كل عنوان في README ← صفحته ورابطه داخلها. Astro يرقّم الروابط المكررة لكل صفحة على حدة،
  // بينما GitHub يرقّمها على مستوى README كله، فنحسب رابط الصفحة بمسمٍّ جديد لكل قسم.
  const anchorToPage = {}
  const headingIndex = []
  for (const s of sections) {
    anchorToPage[s.anchor] = { page: s.slug, id: '' }
    const pageSlugger = new GitHubSlugger()
    for (const h of headings.filter(h => h.index > s.from && h.index < s.to)) {
      const id = pageSlugger.slug(h.text)
      anchorToPage[h.anchor] = { page: s.slug, id }
      headingIndex.push({ id, text: h.text, page: s.slug })
    }
  }

  return { lines, preambleEnd, sections, anchorToPage, headingIndex }
}

/** يحوّل نص قسم إلى Markdown صالح لصفحة مستقلة */
function transformBody(body, anchorToPage, linkPrefix) {
  let inFence = false
  return body.split('\n').map(line => {
    if (/^\s*```/.test(line)) { inFence = !inFence; return line }
    if (inFence) return line
    // "* ### عنوان" ← "### عنوان" (عنوان داخل نقطة قائمة)
    line = line.replace(/^\s*[*-]\s+(#{2,6}\s)/, '$1')
    // العنوان الرئيسي للصفحة هو title؛ نرفع العناوين الداخلية درجة (### ← ##)
    const h = line.match(/^(#{3,6})(\s.*)$/)
    if (h) line = h[1].slice(1) + h[2]
    return line
      // روابط وصور نسبية ← GitHub (قبل الروابط الداخلية، وإلا عُدّ ../<قسم>/ الناتج عنها مسارًا نسبيًا)
      .replace(/(!?)\]\((?!https?:|#|mailto:|\/)([^)\s]+)\)/g, (all, bang, p) => `${bang}](${bang ? RAW : `${REPO}/blob/main`}/${p.replace(/^\.\//, '')})`)
      .replace(/(src|href)="(?!https?:|#|mailto:|\/)([^"]+)"/g, (all, attr, p) => `${attr}="${attr === 'src' ? RAW : `${REPO}/blob/main`}/${p.replace(/^\.\//, '')}"`)
      // روابط داخلية: (#bookmarks) ← صفحة القسم الذي يحويه
      .replace(/\]\(#([^)\s]+)\)/g, (all, a) => {
        const target = anchorToPage[decodeURIComponent(a)]
        return target ? `](${linkPrefix}${target.page}/${target.id ? `#${target.id}` : ''})` : all
      })
  }).join('\n').trim()
}

/** المقدمة بلا الشعار والشارات وروابط لغات الموقع القديم */
function cleanPreamble(text) {
  return text
    .replace(/<p align="center">[\s\S]*?<\/p>/g, '')
    .replace(/<!--[\s\S]*?-->/g, '')
    .replace(/^##\s+Quran Library\s*$/m, '')
    .replace(/\n{3,}/g, '\n\n')
    .trim()
}

const yaml = value => JSON.stringify(value) // JSON نص صالح في YAML

// ── 3. الكتابة ───────────────────────────────────────────────────

const pkg = await obtainPackage()
try {
  const { version } = pkg
  const readme = readFileSync(join(pkg.dir, 'README.md'), 'utf8')
  const changelog = readFileSync(join(pkg.dir, 'CHANGELOG.md'), 'utf8')
  const { lines, preambleEnd, sections, anchorToPage, headingIndex } = splitReadme(readme)

  const out = join(site, 'src', 'content', 'docs', 'en')
  rmSync(out, { recursive: true, force: true })
  mkdirSync(out, { recursive: true })

  for (const s of sections) {
    const raw = lines.slice(s.from + 1, s.to).join('\n')
    const front = [`title: ${yaml(s.title)}`, `order: ${s.order}`, `anchor: ${yaml(s.anchor)}`, `version: ${yaml(version)}`, `sourceHash: ${yaml(hash(raw))}`]
    writeFileSync(join(out, `${s.slug}.md`), `---\n${front.join('\n')}\n---\n<!-- مولَّد من README quran_library ${version} بـ scripts/sync-package.mjs — لا تعدّله هنا -->\n\n${transformBody(raw, anchorToPage, '../')}\n`)
  }

  const preamble = cleanPreamble(lines.slice(0, preambleEnd).join('\n'))
  writeFileSync(join(out, 'overview.md'), `---\ntitle: "Overview"\norder: 0\nanchor: ""\nversion: ${yaml(version)}\nsourceHash: ${yaml(hash(preamble))}\n---\n${transformBody(preamble, anchorToPage, './')}\n`)

  writeFileSync(join(site, 'src', 'content', 'changelog.md'), `---\nversion: ${yaml(version)}\n---\n${changelog.replace(/^#\s+.*\n/, '').trim()}\n`)

  mkdirSync(join(site, 'src', 'generated'), { recursive: true })
  writeFileSync(join(site, 'src', 'generated', 'docs-meta.json'), JSON.stringify({
    version,
    source: pkg.ref ? `${REPO}/blob/${pkg.ref}/README.md` : `https://pub.dev/packages/quran_library/versions/${version}`,
    sections: sections.map(({ slug, title, anchor, order }) => ({ slug, title, anchor, order })),
    headings: headingIndex
  }, null, 2) + '\n')

  // رقم الإصدار في الموقع والعرض الحي (ليس مع --ref: العرض الحي يحتاج إصدارًا منشورًا)
  if (!pkg.ref) {
  const siteTs = join(site, 'src', 'config', 'site.ts')
  writeFileSync(siteTs, readFileSync(siteTs, 'utf8').replace(/LIBRARY_VERSION = '[^']*'/, `LIBRARY_VERSION = '${version}'`))
  const pubspec = join(root, 'embed', 'pubspec.yaml')
  writeFileSync(pubspec, readFileSync(pubspec, 'utf8').replace(/^(\s+quran_library:\s*).*$/m, `$1${version}`))
  }

  console.log(`✓ quran_library ${version}: ${sections.length} أقسام، ${headingIndex.length} عنوانًا`)
  for (const s of sections) console.log(`  ${String(s.order).padStart(2)}. ${s.slug}  ←  ${s.title}`)
  const stale = readdirSync(out).length - sections.length - 1
  if (stale) console.warn(`تنبيه: ${stale} ملفات زائدة`)
} finally {
  pkg.cleanup?.()
}
