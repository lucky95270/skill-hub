#!/usr/bin/env node
// 校验器：技能结构、frontmatter、隐私扫描、feed 一致性
//
//   node tools/validate.mjs
import fs from 'node:fs'
import path from 'node:path'

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..')
const SKILLS_ROOT = path.join(ROOT, 'skills')
const errors = []
const warnings = []
const rows = []

// 禁止出现的个人信息模式（示例：设备序列号、具体机型、城市、联系人）
const FORBIDDEN = [
  [/2410DPN6CC/i, '设备序列号'],
  [/小米\s*15\s*Pro/i, '具体机型'],
  [/太原/, '具体城市（用户位置）'],
  [/浪潮-/, '联系人群名'],
  [/王怡峰|一马归一马/, '联系人/作者昵称'],
  [/1440×2956/, '设备分辨率指纹'],
]
const IMAGE_EXT = ['.png', '.jpg', '.jpeg', '.webp', '.gif', '.bmp', '.heic']

function walk (dir, visit) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name)
    if (entry.isDirectory()) walk(full, visit)
    else visit(full)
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
  const skills = []
  const walkDirs = (dir) => {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      if (!entry.isDirectory()) continue
      const full = path.join(dir, entry.name)
      if (entry.name.startsWith('mobile-') && fs.existsSync(path.join(full, 'SKILL.md'))) {
        skills.push({ name: entry.name, dir: full, category: path.relative(SKILLS_ROOT, path.dirname(full)).split(path.sep).join('/') })
      } else {
        walkDirs(full)
      }
    }
  }
  walkDirs(SKILLS_ROOT)
  return skills.sort((a, b) => a.name.localeCompare(b.name))
}

const skills = collect()
if (skills.length === 0) errors.push('skills/ 下没有 mobile-* 技能')

for (const skill of skills) {
  const file = path.join(skill.dir, 'SKILL.md')
  const fm = frontmatter(file)
  if (!fm.name) errors.push(`${skill.name}: 缺 frontmatter name`)
  else if (fm.name !== skill.name) errors.push(`${skill.name}: frontmatter name 与目录不一致（${fm.name}）`)
  if (!fm.description) errors.push(`${skill.name}: 缺 frontmatter description`)
  if (!fm.whenToUse && !fm['when-to-use']) warnings.push(`${skill.name}: 缺 whenToUse（建议补上）`)
  const body = fs.readFileSync(file, 'utf8')
  if (body.length > 24000) warnings.push(`${skill.name}: 正文较长（${body.length} 字符），建议拆分 references/`)
  rows.push({ category: skill.category, name: skill.name, bytes: body.length })
}

// 隐私与图片扫描
walk(ROOT, (file) => {
  const rel = path.relative(ROOT, file)
  if (rel.startsWith('.git/')) return
  if (rel === path.join('tools', 'validate.mjs')) return
  const ext = path.extname(file).toLowerCase()
  if (IMAGE_EXT.includes(ext)) errors.push(`仓库不应包含图片：${rel}`)
  if (['.md', '.json', '.mjs', '.yml', '.yaml', '.txt'].includes(ext)) {
    const text = fs.readFileSync(file, 'utf8')
    for (const [re, label] of FORBIDDEN) if (re.test(text)) errors.push(`${rel}: 发现${label}（${re}）`)
  }
})

// feed 与版本一致性
const readJson = (file, fallback) => { try { return JSON.parse(fs.readFileSync(file, 'utf8')) } catch { return fallback } }
const manifest = readJson(path.join(ROOT, 'manifest.json'), null)
const latest = readJson(path.join(ROOT, 'feed', 'latest.json'), null)
if (!manifest) errors.push('缺 manifest.json')
if (!latest) errors.push('缺 feed/latest.json（运行 node tools/publish-skills.mjs）')
if (manifest && latest) {
  if (manifest.version !== latest.version) errors.push(`版本不一致：manifest ${manifest.version} / feed ${latest.version}`)
  const names = new Set((manifest.skills || []).map((s) => s.name))
  for (const skill of skills) if (!names.has(skill.name)) errors.push(`manifest.json 缺技能 ${skill.name}`)
}
if (!fs.existsSync(path.join(ROOT, 'README.md'))) errors.push('缺 README.md')

console.table(rows)
if (warnings.length) console.warn('警告：\n' + warnings.map((w) => '  - ' + w).join('\n'))
if (errors.length) {
  console.error('校验失败：\n' + errors.map((e) => '  - ' + e).join('\n'))
  process.exit(1)
}
console.log(`校验通过：${skills.length} 个技能，feed v${latest.version}`)
