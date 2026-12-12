#!/usr/bin/env node
// 发布器：把 skills/ 下的技能打成发布包并生成 feed/latest.json
//
//   node tools/publish-skills.mjs --version 1.2.0 --notes "本次更新内容"
//   node tools/publish-skills.mjs --check            # 校验 feed 与版本一致（CI 用）
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import crypto from 'node:crypto'
import { spawnSync } from 'node:child_process'

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..')
const FEED = path.join(ROOT, 'feed')
const MANIFEST = path.join(ROOT, 'manifest.json')
const REPO = 'lucky95270/skill-hub'
const RELEASE = `https://github.com/${REPO}/releases/latest/download`

const args = process.argv.slice(2)
const opt = (name, fallback) => {
  const i = args.indexOf(name)
  return i >= 0 && args[i + 1] ? args[i + 1] : fallback
}
const flag = (name) => args.includes(name)

const readJson = (file, fallback) => {
  try { return JSON.parse(fs.readFileSync(file, 'utf8')) } catch { return fallback }
}
const writeJson = (file, value) => fs.writeFileSync(file, JSON.stringify(value, null, 2) + '\n')

function collect () {
  const root = path.join(ROOT, 'skills')
  const found = []
  const scan = (dir) => {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      if (!entry.isDirectory()) continue
      const full = path.join(dir, entry.name)
      if (fs.existsSync(path.join(full, 'SKILL.md'))) {
        const rel = path.relative(root, full).split(path.sep)
        found.push({
          name: entry.name,
          dir: full,
          platform: rel[0],
          category: rel.slice(0, -1).join('/'),
        })
      } else {
        scan(full)
      }
    }
  }
  scan(root)
  return found.sort((a, b) => a.name.localeCompare(b.name))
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

function build () {
  const skills = collect()
  if (skills.length === 0) throw new Error('skills/ 下没有技能')
  const version = opt('--version', readJson(MANIFEST, {}).version || '0.0.0')
  const notes = opt('--notes', '')
  if (!notes || !String(notes).trim()) {
    throw new Error('发布必须填写 --notes：简要说明本次新增/优化/修改了什么（不允许静默打包）')
  }
  const stage = fs.mkdtempSync(path.join(os.tmpdir(), 'skill-hub-stage-'))
  fs.mkdirSync(path.join(stage, 'skills'), { recursive: true })
  for (const skill of skills) fs.cpSync(skill.dir, path.join(stage, 'skills', skill.name), { recursive: true })
  fs.writeFileSync(path.join(stage, 'README.md'), fs.readFileSync(path.join(ROOT, 'README.md')))

  fs.mkdirSync(FEED, { recursive: true })
  const archive = path.join(FEED, `skill-hub-${version}.tar.gz`)
  const r = spawnSync('tar', ['-czf', archive, '-C', stage, '.'], { encoding: 'utf8' })
  if (r.status !== 0) throw new Error('打包失败：' + String(r.stderr || '').slice(0, 120))
  fs.rmSync(stage, { recursive: true, force: true })
  const buf = fs.readFileSync(archive)
  const sha256 = crypto.createHash('sha256').update(buf).digest('hex')

  const entries = skills.map((sk) => {
    const fm = frontmatter(path.join(sk.dir, 'SKILL.md'))
    const viFile = path.join(sk.dir, 'i18n', 'vi.md')
    const viFm = fs.existsSync(viFile) ? frontmatter(viFile) : {}
    return {
      name: sk.name,
      platform: sk.platform,
      category: sk.category,
      app: fm.app || '',
      description: {
        zh: fm.description || '',
        en: fm['description-en'] || '',
        ru: fm['description-ru'] || '',
        vi: viFm.description || '',
      },
      actions: (fm.actions || '').replace(/^\[|\]$/g, '').split(',').map((x) => x.trim()).filter(Boolean),
      tags: (fm.tags || '').replace(/^\[|\]$/g, '').split(',').map((x) => x.trim()).filter(Boolean),
      i18n: {
        en: fs.existsSync(path.join(sk.dir, 'i18n', 'en.md')),
        ru: fs.existsSync(path.join(sk.dir, 'i18n', 'ru.md')),
        vi: fs.existsSync(path.join(sk.dir, 'i18n', 'vi.md')),
      },
    }
  })
  const manifest = {
    name: 'skill-hub',
    version,
    notes,
    updatedAt: new Date().toISOString(),
    url: `${RELEASE}/skill-hub-${version}.tar.gz`,
    sha256,
    languages: ['zh', 'en', 'ru', 'vi', 'es', 'pt', 'fr', 'de', 'ja', 'ko'],
    platforms: [...new Set(skills.map((s) => s.platform))],
    count: skills.length,
    skills: entries,
  }
  writeJson(path.join(FEED, 'latest.json'), manifest)

  // 发布说明：版本、日期、变更摘要 + CHANGELOG 对应段落
  let changelog = ''
  try {
    const text = fs.readFileSync(path.join(ROOT, 'CHANGELOG.md'), 'utf8')
    const start = text.indexOf(`## ${version}`)
    if (start >= 0) {
      const next = text.indexOf('\n## ', start + 3)
      changelog = text.slice(start, next > 0 ? next : undefined).trim()
    }
  } catch {}
  const releaseNotes = [
    `# skill-hub v${version}`,
    '',
    `Released: ${new Date().toISOString().slice(0, 10)}`,
    '',
    `## 本次说明`,
    '',
    notes,
    '',
    changelog ? `## 变更明细\n\n${changelog}` : '',
  ].filter((x) => x !== undefined && x !== null).join('\n') + '\n'
  fs.writeFileSync(path.join(FEED, 'RELEASE_NOTES.md'), releaseNotes)

  const repoManifest = readJson(MANIFEST, {})
  writeJson(MANIFEST, {
    ...repoManifest,
    version,
    updatedAt: manifest.updatedAt,
    skills: entries.map((e) => ({
      name: e.name,
      platform: e.platform,
      category: e.category,
      app: e.app,
      description: e.description,
      actions: e.actions,
      tags: e.tags,
      i18n: e.i18n,
      path: `skills/${e.category}/${e.name}`,
    })),
  })
  return { archive, manifest }
}

function check () {
  const manifest = readJson(MANIFEST, null)
  const latest = readJson(path.join(FEED, 'latest.json'), null)
  const errors = []
  if (!manifest) errors.push('缺 manifest.json')
  if (!latest) errors.push('缺 feed/latest.json')
  if (manifest && latest && manifest.version !== latest.version) errors.push(`版本不一致：manifest ${manifest.version} / feed ${latest.version}`)
  if (latest) {
    const archive = path.join(FEED, `skill-hub-${latest.version}.tar.gz`)
    if (!fs.existsSync(archive)) errors.push(`缺发布包 ${path.basename(archive)}`)
    else {
      const sha = crypto.createHash('sha256').update(fs.readFileSync(archive)).digest('hex')
      if (latest.sha256 !== sha) errors.push('发布包 sha256 与 latest.json 不一致')
    }
    if (!String(latest.url || '').includes(`/skill-hub-${latest.version}.tar.gz`)) errors.push('latest.json 的 url 不是当前版本')
  }
  if (errors.length) {
    console.error(errors.join('\n'))
    process.exit(1)
  }
  console.log(`feed OK：v${latest.version}，${(latest.skills || []).length} 个技能`)
}

if (flag('--check')) {
  check()
} else {
  const out = build()
  console.log(JSON.stringify({ ok: true, version: out.manifest.version, file: out.archive, sha256: out.manifest.sha256, skills: out.manifest.skills }, null, 2))
}
