#!/usr/bin/env node
// dsh-go 手机技能包：安装 / 检查 / 更新 / 列表 / 卸载
//
//   node tools/install.mjs install [--dir ~/.dsh/skills] [--source <manifest-url>]
//   node tools/install.mjs check|update|list|uninstall
//
// 发布源格式（latest.json）：
//   { version, url, sha256, skills: [name...], notes }
// url 支持 https:// 与 file://。
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import crypto from 'node:crypto'
import { spawnSync } from 'node:child_process'

const DEFAULT_SOURCE = 'https://raw.githubusercontent.com/lucky95270/dsh-go-phone-skills/main/feed/latest.json'
const HOME = process.env.HOME || os.homedir()
const args = process.argv.slice(2)
const cmd = args[0] || 'install'
const opt = (name, fallback) => {
  const i = args.indexOf(name)
  return i >= 0 && args[i + 1] ? args[i + 1] : fallback
}

const TARGET = opt('--dir', path.join(HOME, '.dsh', 'skills')).replace(/^~(?=$|\/)/, HOME)
const SOURCE = opt('--source', DEFAULT_SOURCE)
const STATE_DIR = path.join(HOME, '.dsh', 'mobile-skillpack')
const STATE = path.join(STATE_DIR, 'installed.json')

const readJson = (file, fallback) => {
  try { return JSON.parse(fs.readFileSync(file, 'utf8')) } catch { return fallback }
}
const writeJson = (file, value) => {
  fs.mkdirSync(path.dirname(file), { recursive: true })
  const tmp = `${file}.tmp-${process.pid}`
  fs.writeFileSync(tmp, JSON.stringify(value, null, 2))
  fs.renameSync(tmp, file)
}
const cmp = (a, b) => {
  const pa = String(a || '0').split('.').map((n) => parseInt(n, 10) || 0)
  const pb = String(b || '0').split('.').map((n) => parseInt(n, 10) || 0)
  for (let i = 0; i < Math.max(pa.length, pb.length); i++) {
    const d = (pa[i] || 0) - (pb[i] || 0)
    if (d !== 0) return d
  }
  return 0
}

async function loadManifest (source) {
  if (/^https?:\/\//.test(source)) {
    const res = await fetch(source, { redirect: 'follow' })
    if (!res.ok) throw new Error(`更新源返回 HTTP ${res.status}`)
    return res.json()
  }
  return readJson(source.replace(/^file:\/\//, ''), null) || (() => { throw new Error('找不到更新源文件') })()
}

async function download (url) {
  if (/^https?:\/\//.test(url)) {
    const res = await fetch(url, { redirect: 'follow' })
    if (!res.ok) throw new Error(`下载失败 HTTP ${res.status}`)
    return Buffer.from(await res.arrayBuffer())
  }
  return fs.readFileSync(url.replace(/^file:\/\//, ''))
}

function sha256 (buf) {
  return crypto.createHash('sha256').update(buf).digest('hex')
}

function extract (buf) {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'phone-skills-'))
  const file = path.join(tmp, 'pack.tar.gz')
  fs.writeFileSync(file, buf)
  const r = spawnSync('tar', ['-xzf', file, '-C', tmp], { encoding: 'utf8' })
  if (r.status !== 0) throw new Error('解压失败：' + String(r.stderr || '').slice(0, 120))
  return tmp
}

function skillsIn (root) {
  const out = []
  const walk = (dir) => {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, entry.name)
      if (entry.isDirectory()) {
        if (entry.name.startsWith('mobile-') && fs.existsSync(path.join(full, 'SKILL.md'))) out.push({ name: entry.name, dir: full })
        else walk(full)
      }
    }
  }
  walk(root)
  return out
}

function installed () {
  return readJson(STATE, { version: '0.0.0', skills: [] })
}

function installFrom (root, manifest) {
  const found = skillsIn(root)
  if (found.length === 0) throw new Error('压缩包里没有 mobile-* 技能')
  fs.mkdirSync(TARGET, { recursive: true })
  const names = found.map((s) => s.name)
  for (const skill of found) {
    const to = path.join(TARGET, skill.name)
    fs.rmSync(to, { recursive: true, force: true })
    fs.cpSync(skill.dir, to, { recursive: true })
  }
  const previous = installed().skills || []
  for (const name of previous) {
    if (!names.includes(name)) fs.rmSync(path.join(TARGET, name), { recursive: true, force: true })
  }
  writeJson(STATE, {
    version: manifest.version,
    installedAt: new Date().toISOString(),
    skills: names,
    source: SOURCE,
    notes: manifest.notes || '',
  })
  return { version: manifest.version, skills: names, dir: TARGET }
}

async function main () {
  const cur = installed()
  if (cmd === 'list') {
    const local = fs.existsSync(TARGET)
      ? fs.readdirSync(TARGET, { withFileTypes: true }).filter((e) => e.isDirectory() && e.name.startsWith('mobile-') && fs.existsSync(path.join(TARGET, e.name, 'SKILL.md'))).map((e) => e.name)
      : []
    console.log(JSON.stringify({ installed: cur.version, dir: TARGET, skills: local }, null, 2))
    return
  }
  if (cmd === 'uninstall') {
    for (const name of cur.skills || []) fs.rmSync(path.join(TARGET, name), { recursive: true, force: true })
    fs.rmSync(STATE, { force: true })
    console.log(`已卸载 ${(cur.skills || []).length} 个技能（${TARGET}）`)
    return
  }
  const manifest = await loadManifest(SOURCE)
  if (!manifest || !manifest.version) throw new Error('更新源格式不正确（缺 version）')
  const newer = cmp(manifest.version, cur.version) > 0
  if (cmd === 'check') {
    console.log(JSON.stringify({ current: cur.version, latest: manifest.version, newer, source: SOURCE }, null, 2))
    return
  }
  if (cmd === 'install' && cur.version !== '0.0.0' && !newer) {
    console.log(`已安装 ${cur.version}，无需更新（--force 未实现；需要重装请先 uninstall）`)
    return
  }
  if (cmd === 'update' && !newer) {
    console.log(`已是最新 ${cur.version}`)
    return
  }
  const buf = await download(manifest.url)
  if (manifest.sha256 && sha256(buf) !== manifest.sha256) throw new Error('sha256 校验失败，已中止安装')
  const tmp = extract(buf)
  const done = installFrom(tmp, manifest)
  fs.rmSync(tmp, { recursive: true, force: true })
  console.log(JSON.stringify({ ok: true, ...done }, null, 2))
}

main().catch((error) => {
  console.error('安装失败：' + String((error && error.message) || error))
  process.exit(1)
})
