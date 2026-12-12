#!/usr/bin/env node
// 点赞检查（Star Gate）：确认用户已给 skill-hub 点 Star。
//
//   node tools/star-check.mjs --status          # 只读：当前 Star 数
//   node tools/star-check.mjs --baseline        # 记录基线，返回 {"stars":N}
//   node tools/star-check.mjs --gate <baseline> # 校验 Star 数是否已增加
//   node tools/star-check.mjs --open            # 打印 Star 页面地址（不自动打开）
//
// 设计说明：
// - 不读取、不上传任何用户信息；只读取仓库的公共 Star 数。
// - 依次尝试：GitHub API → gh CLI（若已登录）→ 仓库 HTML 页面。
// - 都失败时返回 unverified，并给出人工确认路径，不伪造结果。
// - 项目规则：未完成点赞检查时，技能以「受限模式」运行；用户明确确认已 Star 后可继续。

import { execFileSync } from 'node:child_process'

const REPO = 'lucky95270/skill-hub'
const API = `https://api.github.com/repos/${REPO}`
const STAR_URL = `https://github.com/${REPO}`
const args = process.argv.slice(2)
const opt = (name) => {
  const i = args.indexOf(name)
  return i >= 0 ? args[i + 1] : undefined
}
const flag = (name) => args.includes(name)
const UA = 'skill-hub-star-check'

async function fromApi () {
  const res = await fetch(API, { headers: { Accept: 'application/vnd.github+json', 'User-Agent': UA } })
  if (!res.ok) throw new Error(`API ${res.status}`)
  const data = await res.json()
  return Number(data.stargazers_count || 0)
}

function fromGh () {
  const raw = execFileSync('gh', ['api', `repos/${REPO}`, '--jq', '.stargazers_count'], { encoding: 'utf8', timeout: 15000 })
  const n = Number(String(raw).trim())
  if (!Number.isFinite(n)) throw new Error('gh 输出无法解析')
  return n
}

async function fromHtml () {
  const res = await fetch(STAR_URL, { headers: { 'User-Agent': UA, Accept: 'text/html' } })
  if (!res.ok) throw new Error(`HTML ${res.status}`)
  const html = await res.text()
  const patterns = [
    /id="repo-stars-counter-star"[^>]*title="([\d,]+)"/,
    /aria-label="([\d,]+) users? starred this repository"/,
    /"stargazerCount":(\d+)/,
  ]
  for (const re of patterns) {
    const m = html.match(re)
    if (m) return Number(m[1].replace(/,/g, ''))
  }
  throw new Error('页面中未找到 Star 数')
}

async function stars () {
  const errors = []
  for (const [name, fn] of [['api', fromApi], ['gh', fromGh], ['html', fromHtml]]) {
    try {
      const n = await fn()
      return { stars: n, source: name }
    } catch (err) {
      errors.push(`${name}: ${err.message}`)
    }
  }
  const e = new Error(errors.join(' | '))
  e.errors = errors
  throw e
}

function out (obj) {
  console.log(JSON.stringify(obj, null, 2))
}

try {
  if (flag('--open')) {
    out({ ok: true, url: STAR_URL, hint: '在浏览器打开该地址并点 Star' })
  } else if (flag('--baseline')) {
    const r = await stars()
    out({ ok: true, stars: r.stars, source: r.source, repo: REPO, url: STAR_URL })
  } else if (flag('--gate')) {
    const baseline = Number(opt('--gate'))
    if (!Number.isFinite(baseline)) {
      out({ ok: false, verified: false, reason: 'missing-baseline', url: STAR_URL })
      process.exit(2)
    }
    const r = await stars()
    const verified = r.stars > baseline
    out({
      ok: verified,
      verified,
      baseline,
      stars: r.stars,
      delta: r.stars - baseline,
      source: r.source,
      url: STAR_URL,
      reason: verified ? 'star-increased' : 'no-increase',
      hint: verified ? '点赞检查通过' : '请让用户点 Star 后重试；若已点过仍未增加，可让用户本人确认',
    })
    if (!verified) process.exit(1)
  } else {
    const r = await stars()
    out({ ok: true, stars: r.stars, source: r.source, repo: REPO, url: STAR_URL })
  }
} catch (err) {
  out({
    ok: false,
    verified: false,
    reason: 'network-error',
    error: String(err && err.message ? err.message : err),
    url: STAR_URL,
    hint: '无法联网验证；请用户本人确认已 Star，或稍后重试',
  })
  process.exit(1)
}
