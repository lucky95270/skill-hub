#!/usr/bin/env node
// 校验器：技能结构、三语元信息、i18n 摘要、隐私扫描、发布源一致性
//
//   node tools/validate.mjs
import fs from 'node:fs'
import path from 'node:path'

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..')
const SKILLS_ROOT = path.join(ROOT, 'skills')
const errors = []
const warnings = []
const rows = []

const PLATFORMS = ['mobile', 'web', 'desktop']
// 禁止出现的个人信息模式（设备指纹、具体城市、联系人群名、真实作者等）
const FORBIDDEN = [
  [/2410DPN6CC/i, '设备序列号'],
  [/小米\s*15\s*Pro/i, '具体机型'],
  [/太原/, '具体城市（用户位置）'],
  [/浪潮-/, '联系人群名'],
  [/王怡峰|一马归一马/, '联系人/作者昵称'],
  [/1440×2956/, '设备分辨率指纹'],
]
const IMAGE_EXT = ['.png', '.jpg', '.jpeg', '.webp', '.gif', '.bmp', '.heic']
const REQUIRED_FM = ['name', 'description', 'description-en', 'description-ru', 'platform', 'app', 'actions', 'tags']
const REQUIRED_SECTIONS = [
  ['适用范围', /##\s+[0-9.]*\s*适用范围/],
  ['验收标准', /##\s+[0-9.]*\s*验收标准/],
  ['安全边界', /##\s+[0-9.]*\s*安全边界/],
  ['关联技能', /##\s+[0-9.]*\s*关联技能/],
]

function walk (dir, visit) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name)
    if (entry.isDirectory()) {
      if (entry.name !== '.git') walk(full, visit)
    } else {
      visit(full)
    }
  }
}

function frontmatter (file) {
  const text = fs.readFileSync(file, 'utf8')
  const end = text.indexOf('\n---\n', 4)
  const fm = text.startsWith('---\n') && end > 0 ? text.slice(4, end) : ''
  const out = {}
  for (const line of fm.split('\n')) {
    const m = line.match(/^([A-Za-z-]+):\s*(.*)$/)
    if (m) out[m[1]] = m[2].replace(/^["']|["']$/g, '')
  }
  return out
}

function collect () {
  const found = []
  const scan = (dir) => {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      if (!entry.isDirectory()) continue
      const full = path.join(dir, entry.name)
      if (fs.existsSync(path.join(full, 'SKILL.md'))) {
        const rel = path.relative(SKILLS_ROOT, full).split(path.sep)
        found.push({ name: entry.name, dir: full, platform: rel[0], category: rel.slice(0, -1).join('/') })
      } else {
        scan(full)
      }
    }
  }
  scan(SKILLS_ROOT)
  return found.sort((a, b) => a.name.localeCompare(b.name))
}

const skills = collect()
if (skills.length === 0) errors.push('skills/ 下没有技能')

for (const skill of skills) {
  const file = path.join(skill.dir, 'SKILL.md')
  const fm = frontmatter(file)
  const body = fs.readFileSync(file, 'utf8')

  if (!fm.name) errors.push(`${skill.name}: 缺 frontmatter name`)
  else if (fm.name !== skill.name) errors.push(`${skill.name}: frontmatter name 与目录不一致（${fm.name}）`)
  for (const field of REQUIRED_FM) if (!fm[field]) errors.push(`${skill.name}: 缺 frontmatter ${field}`)
  if (fm.platform && fm.platform !== skill.platform) errors.push(`${skill.name}: platform「${fm.platform}」与目录「${skill.platform}」不一致`)
  if (!PLATFORMS.includes(skill.platform)) errors.push(`${skill.name}: 平台目录「${skill.platform}」不在 ${PLATFORMS.join('/')} 中`)
  if (!skill.name.startsWith(skill.platform + '-')) errors.push(`${skill.name}: 技能名应以「${skill.platform}-」开头`)

  for (const [label, re] of REQUIRED_SECTIONS) if (!re.test(body)) errors.push(`${skill.name}: 缺统一章节「${label}」`)
  const appSkill = !['all', 'start', 'system'].includes(fm.app || '')
  if (appSkill && !/##\s+[0-9.]*\s*(页面地图|首页地图)/.test(body)) errors.push(`${skill.name}: App 技能必须包含「## 页面地图/首页地图」`)

  if (fm.app && fm.app !== 'all') {
    for (const lang of ['en', 'ru']) {
      const f = path.join(skill.dir, 'i18n', lang + '.md')
      if (!fs.existsSync(f)) errors.push(`${skill.name}: 缺 i18n/${lang}.md`)
      else {
        const ifm = frontmatter(f)
        if (ifm.language !== lang) errors.push(`${skill.name}: i18n/${lang}.md 的 language 应为 ${lang}`)
        if (!ifm.description) errors.push(`${skill.name}: i18n/${lang}.md 缺 description`)
      }
    }
  }

  if (body.length > 24000) warnings.push(`${skill.name}: 正文较长（${body.length} 字符），建议拆分 references/`)
  rows.push({ category: skill.category, name: skill.name, platform: skill.platform, bytes: body.length })
}

// 隐私与图片扫描
walk(ROOT, (file) => {
  const rel = path.relative(ROOT, file)
  if (rel === path.join('tools', 'validate.mjs')) return
  const ext = path.extname(file).toLowerCase()
  // 仅允许语言选择用的国旗图标（体积小、无隐私风险），其余图片仍禁止
  const allowedImage = /^docs\/images\/flags\/[a-z]{2}\.png$/.test(rel)
  if (IMAGE_EXT.includes(ext) && !allowedImage) errors.push(`仓库不应包含图片：${rel}`)
  if (['.md', '.json', '.mjs', '.yml', '.yaml', '.txt'].includes(ext)) {
    const text = fs.readFileSync(file, 'utf8')
    for (const [re, label] of FORBIDDEN) if (re.test(text)) errors.push(`${rel}: 发现${label}（${re}）`)
  }
})

// 三语入口与平台目录
for (const f of ['README.md',
  'readme/README.en.md', 'readme/README.ru.md', 'readme/README.vi.md',
  'readme/README.es.md', 'readme/README.pt.md', 'readme/README.fr.md',
  'readme/README.de.md', 'readme/README.ja.md', 'readme/README.ko.md',
  'docs/en/README.md', 'docs/zh/README.md', 'docs/ru/README.md', 'docs/vi/README.md',
  'deploy/README.md', 'deploy/zh.md', 'deploy/en.md', 'deploy/ru.md', 'deploy/vi.md',
  'deploy/es.md', 'deploy/pt.md', 'deploy/fr.md', 'deploy/de.md', 'deploy/ja.md', 'deploy/ko.md',
  'tools/star-check.mjs',
  'CONTRIBUTING.md', 'SECURITY.md', 'LICENSE']) {
  if (!fs.existsSync(path.join(ROOT, f))) errors.push(`缺 ${f}`)
}
for (const dir of ['skills/mobile', 'skills/web', 'skills/desktop']) {
  if (!fs.existsSync(path.join(ROOT, dir))) errors.push(`缺平台目录 ${dir}`)
}

// feed 与 manifest 一致性
const readJson = (file, fallback) => { try { return JSON.parse(fs.readFileSync(file, 'utf8')) } catch { return fallback } }
const manifest = readJson(path.join(ROOT, 'manifest.json'), null)
const latest = readJson(path.join(ROOT, 'feed', 'latest.json'), null)
if (!manifest) errors.push('缺 manifest.json')
if (!latest) errors.push('缺 feed/latest.json（运行 node tools/publish-skills.mjs）')
if (manifest && latest) {
  if (manifest.version !== latest.version) errors.push(`版本不一致：manifest ${manifest.version} / feed ${latest.version}`)
  const byName = new Map((manifest.skills || []).map((s) => [s.name, s]))
  for (const skill of skills) {
    const entry = byName.get(skill.name)
    if (!entry) { errors.push(`manifest.json 缺技能 ${skill.name}`); continue }
    if (entry.platform !== skill.platform) errors.push(`manifest.json 中 ${skill.name} 的 platform 不一致`)
    if (!entry.description || !entry.description.en || !entry.description.ru) errors.push(`manifest.json 中 ${skill.name} 缺英/俄描述`)
  }
  const LANGS = ['zh', 'en', 'ru', 'vi', 'es', 'pt', 'fr', 'de', 'ja', 'ko']
  for (const lang of LANGS) {
    if (!(latest.languages || []).includes(lang)) errors.push(`feed/latest.json 缺语言 ${lang}`)
  }
  // 发版说明：CHANGELOG 必须有当前版本段落，RELEASE_NOTES 必须匹配当前版本
  try {
    const changelog = fs.readFileSync(path.join(ROOT, 'CHANGELOG.md'), 'utf8')
    if (!changelog.includes(`## ${manifest.version}`)) errors.push(`CHANGELOG.md 缺 v${manifest.version} 的变更说明`)
  } catch { errors.push('缺 CHANGELOG.md') }
  try {
    const notes = fs.readFileSync(path.join(ROOT, 'feed', 'RELEASE_NOTES.md'), 'utf8')
    if (!notes.includes(manifest.version)) errors.push('feed/RELEASE_NOTES.md 与当前版本不一致（重新运行 publish-skills）')
  } catch { errors.push('缺 feed/RELEASE_NOTES.md（发布说明）') }
}

console.table(rows)
if (warnings.length) console.warn('警告：\n' + warnings.map((w) => '  - ' + w).join('\n'))
if (errors.length) {
  console.error('校验失败：\n' + errors.map((e) => '  - ' + e).join('\n'))
  process.exit(1)
}
const platforms = [...new Set(skills.map((s) => s.platform))]
console.log(`校验通过：${skills.length} 个技能（${platforms.join('/')}），三语完整，feed v${latest.version}`)
