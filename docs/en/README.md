# Skill Hub · Handbook (English)

Everything about installing, authoring, and keeping skills working.  
Other languages: [中文](../zh/README.md) · [Русский](../ru/README.md)

> Skill Hub ships **12 mobile skills** across 12 categories: `mobile-goal` (one-sentence orchestration), `mobile-control`, `mobile-start`, `mobile-wechat`, `mobile-douyin`, `mobile-12306`, `mobile-apps`, plus the general skills `mobile-transfer`, `mobile-search`, `mobile-note`, `mobile-notify`, `mobile-file`. The project README is available in 10 languages; each skill carries `i18n/en.md`, `i18n/ru.md` and (where available) `i18n/vi.md`.

---

## Contents

1. [Install & update](#install--update)
2. [How the skill format works](#how-the-skill-format-works)
3. [Authoring a skill](#authoring-a-skill)
4. [Safety](#safety)
5. [Versioning & release](#versioning--release)
6. [Roadmap](#roadmap)
7. [Contributing](#contributing)

---

## Install & update

### Requirements

| Component | Requirement |
|---|---|
| Agent runtime | DeepSeek Harness (`dsh`) or `dsh-go` with phone control enabled |
| Node.js | ≥ 18 (for the installer) |
| Phone skills | Android 14+ with accessibility permission granted to the host app |

### Install

```bash
git clone https://github.com/lucky95270/skill-hub.git
cd skill-hub
node tools/install.mjs install
```

The installer copies each `SKILL.md` folder to `~/.dsh/skills/<skill-name>`.

### Update

```bash
node tools/install.mjs check    # {"current":"2.0.0","latest":"2.0.0","newer":false}
node tools/install.mjs update   # download → sha256 → replace
```

Or use the dsh-go **Phone Deck** plugin: *Skill Pack → Check for updates*.

### Update feed

`https://github.com/lucky95270/skill-hub/releases/latest/download/latest.json`

The feed points at a **release asset** (`skill-hub-<version>.tar.gz`) because raw.githubusercontent.com is CDN-cached and can serve stale files.

### Uninstall

```bash
node tools/install.mjs uninstall
```

---

## How the skill format works

A skill is a directory with `SKILL.md` (the operating manual) and `i18n/en.md`, `i18n/ru.md` (summaries).

```text
skills/mobile/wechat/mobile-wechat/
├── SKILL.md        # canonical manual (Chinese, used by the agent)
└── i18n/
    ├── en.md       # English summary
    └── ru.md       # Russian summary
```

Frontmatter contract:

```yaml
---
name: mobile-wechat
description: One paragraph: what this skill covers and its environment.
whenToUse: When the agent should load this skill.
description-en: English one-liner (shown by the feed and GitHub).
description-ru: Русское описание в одну строку.
whenToUse-en: English trigger.
whenToUse-ru: Русский триггер.
platform: mobile
app: wechat
actions: [read, send, search]
tags: [wechat, messaging, android]
source: Origin/provenance note.
verified: How and when the screens were last verified.
---
```

Rules the validator enforces:

| Rule | Why |
|---|---|
| Required frontmatter fields | The feed and agents rely on them |
| `i18n/en.md` + `i18n/ru.md` exist | Multilingual summaries |
| Unified headings present | Predictable structure across skills |
| No images, no personal data | Privacy and portability |
| `name` matches directory | Loading by name |

---

## Authoring a skill

### 1. Pick the coordinates

```text
skills/<platform>/<app>/<platform>-<app>-<action>/
```

Examples: `skills/mobile/rail12306/mobile-12306-book/`, `skills/web/github/web-github-issues/`.

### 2. Explore the real app

Do the operation yourself on a device, writing down:

- page titles and element names exactly as the screen reader reports them;
- the package id;
- every popup that can appear;
- the visual state that proves success.

### 3. Write `SKILL.md`

Use this section order (the validator checks the required subset):

```markdown
---
name: ...
description: ...
whenToUse: ...
description-en: ...
description-ru: ...
whenToUse-en: ...
whenToUse-ru: ...
platform: mobile
app: example
actions: [read, send]
tags: [example]
source: Original write-up from real screen structure.
verified: 2026-12 device pass.
---

# Title

## 适用范围
## 页面地图
## 核心流程
## 验收标准
## 失败恢复
## 安全边界
## 失败与边界示例
## 关联技能
```

Write steps as commands to yourself: *“Tap the element named `bkk` (the composer), then type.”* Include the exact verification.

### 4. Add i18n summaries

`i18n/en.md` and `i18n/ru.md` carry frontmatter (`name`, `language`, `description`, `whenToUse`) plus: who it is for, key screens, core workflow, success check, recovery, boundaries, related skills.

### 5. Validate

```bash
node tools/validate.mjs
```

This checks structure, frontmatter, i18n presence, privacy patterns, and that the feed matches the catalog.

---

## Safety

| Area | Rule |
|---|---|
| Money | Payments, transfers, red packets, top-ups: stop before the action |
| Identity | Logins, codes, ID checks: stop |
| Public content | Moments, comments, posts, live: draft, then human approval |
| Ambiguous target | Same-name contacts, groups, unclear screens: stop and ask |
| Default | Read-only first; confirm the target before any write |

Skills must encode these as explicit **stop points**, not as advice in prose. When a stop point is reached the agent reports what it would do and hands control back.

---

## Versioning & release

`MAJOR.MINOR.PATCH`:

- new skill or new platform → **MINOR**
- content fix → **PATCH**
- breaking structure/naming → **MAJOR**

Release steps:

```bash
node tools/publish-skills.mjs --version 2.1.0 --notes "Add mobile-wechat-reply"
node tools/validate.mjs
node tools/publish-skills.mjs --check
git add -A && git commit -m "release: 2.1.0"
git push origin main
git tag v2.1.0 && git push origin v2.1.0   # CI creates the Release
```

The release workflow attaches `latest.json` and `skill-hub-<version>.tar.gz`.

---

## Roadmap

| Priority | Skill | Platform |
|---|---|---|
| P0 | `mobile-12306-book` | Android |
| P0 | `mobile-12306-grab` | Android |
| P0 | `mobile-wechat-reply` | Android |
| P1 | `mobile-wechat-send` / `mobile-wechat-read` | Android |
| P1 | `web-*` | Web |
| P1 | `desktop-*` | Desktop |

Propose one via the [skill request template](https://github.com/lucky95270/skill-hub/issues/new?template=skill-request.yml).

---

## Contributing

1. Fork and branch: `skill/<platform>-<app>-<action>`.
2. Add the skill + i18n summaries.
3. `node tools/validate.mjs` must pass.
4. Open a PR describing: app version, device/OS, what you verified, and what remains untested.

We review for **accuracy** first, then coverage. A precise skill for one screen beats a vague skill for ten.
