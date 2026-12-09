// يتأكد أن كل كود يولّده المختبر يُبنى فعلًا مع quran_library.
// يولّد تركيبات من الخيارات، ويكتبها في embed/tool/playground_snippets.g.dart، ثم يشغّل flutter analyze عليها.
// الاستخدام: node scripts/check-playground-code.mjs   (يحتاج Node 23.6+ لاستيراد ملفات .ts مباشرة)
import { execFileSync } from 'node:child_process'
import { mkdirSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { DEFAULT_STATE, MODES, generateCode, toPlain } from '../site/src/config/playground.ts'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const out = join(root, 'embed', 'tool', 'playground_snippets.g.dart')
const comments = { tajweed: 'tajweed', navigate: 'navigate', audio: 'audio' }

const states = []
for (const { id: mode } of MODES)
  for (const dark of [false, true])
    for (const tajweed of [false, true])
      for (const chrome of [false, true])
        for (const highlight of ['', '2:255-2:257, 18:1-18:10'])
          for (const extra of [{}, { surah: 18 }, { play: [2, 255] }])
            states.push({ ...DEFAULT_STATE, mode, dark, tajweed, chrome, highlight, libLang: dark ? 'en' : 'ar', ...extra })

const indent = (text, pad) => text.split('\n').map(l => (l ? pad + l : l)).join('\n')
const body = states.map((state, i) => {
  const code = generateCode(state, comments)
  const plain = part => toPlain(code[part].map(l => l.html).join('\n'))
  return `
class Snippet${i} extends StatelessWidget {
  const Snippet${i}({super.key});

  @override
  Widget build(BuildContext context) {
${indent(plain('setup'), '    ')}
    return ${indent(plain('widget'), '    ').trimStart()};
  }
}

Future<void> after${i}(BuildContext context) async {
${indent(plain('after'), '  ')}
}
`
}).join('')

mkdirSync(dirname(out), { recursive: true })
writeFileSync(out, `// مولَّد من scripts/check-playground-code.mjs — لا تعدّله.
// ignore_for_file: use_build_context_synchronously, unused_element, unused_local_variable
import 'package:flutter/material.dart';
import 'package:quran_library/quran_library.dart';
${body}`)

console.log(`كُتبت ${states.length} تركيبة في ${out}`)
try {
  execFileSync('flutter', ['analyze', '--no-fatal-infos', 'tool/playground_snippets.g.dart'], { cwd: join(root, 'embed'), stdio: 'inherit' })
  console.log('✓ كل الكود المولَّد يُبنى')
} catch {
  console.error('✗ بعض الكود المولَّد لا يُبنى — راجع الأخطاء أعلاه')
  process.exit(1)
}
