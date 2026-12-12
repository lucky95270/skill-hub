<div align="center">

# Skill Hub

### The cross-platform skill library that teaches AI agents to actually operate real apps.

**Android today · Web & Desktop next · One skill = one operation.**

[English](README.md) · [中文](README.zh-CN.md) · [Русский](README.ru-RU.md)

[![License: MIT](https://img.shields.io/badge/License-MIT-2ea44f.svg)](LICENSE)
[![Skills](https://img.shields.io/badge/skills-6-3D6FD6.svg)](#-skill-catalog)
[![Platforms](https://img.shields.io/badge/platforms-Android%20·%20Web%20·%20Desktop-6f42c1.svg)](#-platform-matrix)
[![i18n](https://img.shields.io/badge/i18n-EN%20·%20ZH%20·%20RU-orange.svg)](docs/en/README.md)
[![Release](https://img.shields.io/badge/release-v2.0.0-blue.svg)](https://github.com/lucky95270/skill-hub/releases)
[![Validate](https://github.com/lucky95270/skill-hub/actions/workflows/validate.yml/badge.svg)](https://github.com/lucky95270/skill-hub/actions/workflows/validate.yml)

</div>

---

## Why Skill Hub?

AI agents are smart. They still fail at real apps — because they do not know **where the button is, what it is called, or what “done” looks like**.

Skill Hub is a library of **operating manuals for software**, written for AI agents:

- **One skill = one operation.** `mobile-wechat-send`, `mobile-12306-book`, `mobile-wechat-reply` — install only what you need.
- **Ground truth, not vibes.** Every skill ships a real screen map, element names, step-by-step flow, and a *success test* you can check on screen.
- **Safety by design.** Money, identity, and public posting stop before the action and hand control back to a human.
- **Multilingual.** Every skill has English and Russian summaries; the hub speaks English, Chinese, and Russian.

> Built for [DeepSeek Harness](https://github.com/lucky95270/skill-hub) and `dsh-go`, usable by any MCP-capable agent.

## Platform Matrix

| Platform | Status | What it covers | Entry point |
|---|---|---|---|
| **Mobile · Android** | ✅ Shipped | WeChat, Douyin, China Railway 12306, Alipay, Amap, system apps | `skills/mobile/` |
| **Web** | 🚧 Planned | Browser automation, site logins, generic web forms | `skills/web/` |
| **Desktop** | 🚧 Planned | Desktop apps, terminal & file workflows | `skills/desktop/` |

Skills are named `<platform>-<app>-<action>`; adding a platform never breaks the existing layout.

## Skill Catalog

| Skill | Platform | What you can do | Verify by |
|---|---|---|---|
| [`mobile-start`](skills/mobile/start/mobile-start/SKILL.md) | Android | 7-level beginner path: read screen → send safely → read data → confirm target → run a task → know limits | Complete each level's success test |
| [`mobile-control`](skills/mobile/control/mobile-control/SKILL.md) | Android | The operating loop: read → locate → act → verify → recover, multi-step plans, popup matrix, sensitive-action rules | Screen elements match the expected map |
| [`mobile-wechat`](skills/mobile/wechat/mobile-wechat/SKILL.md) | Android | Identify a chat, send text/emoji/images, read unread, groups, search, read-only Moments | New bubble appears; input cleared |
| [`mobile-douyin`](skills/mobile/douyin/mobile-douyin/SKILL.md) | Android | Read feed/video stats, search, like/save, comment screen boundaries | UI state shows the interaction |
| [`mobile-12306`](skills/mobile/rail12306/mobile-12306/SKILL.md) | Android | Search trains, read times/prices/seats, order flow **up to payment** | Results page data matches query |
| [`mobile-apps`](skills/mobile/apps/mobile-apps/SKILL.md) | Android | Alipay bills (read-only), Amap, Settings, camera/gallery, system intents | Reflected in the target app |

Each skill also ships `i18n/en.md` and `i18n/ru.md` summaries.

## How It Works

```text
        ┌─────────────────────────────┐
        │  You: “Read my unread      │
        │  WeChat chats.”            │
        └──────────────┬──────────────┘
                       ▼
        ┌─────────────────────────────┐        ┌──────────────────────────┐
        │  Agent loads a SKILL        │───────▶│  Skill: screen map,       │
        │  (e.g. mobile-wechat)       │        │  element names, steps,    │
        └──────────────┬──────────────┘        │  success test, boundaries │
                       ▼                       └──────────────────────────┘
        ┌─────────────────────────────┐
        │  Reads the device screen    │  every action returns a fresh
        │  (accessibility tree)       │  screen — no blind tapping
        └──────────────┬──────────────┘
                       ▼
        ┌─────────────────────────────┐
        │  Acts → verifies on screen  │
        │  → reports what really      │
        │    happened                 │
        └─────────────────────────────┘
```

No computer vision required, no root, no screen recording. Skills describe the UI as text, which is exactly what a screen reader sees.

## Quick Start

### 1) Install as a skill pack

```bash
git clone https://github.com/lucky95270/skill-hub.git
cd skill-hub

node tools/install.mjs install     # installs to ~/.dsh/skills
node tools/install.mjs check       # { current, latest, newer }
node tools/install.mjs update      # download → sha256 verify → replace
node tools/install.mjs list
```

### 2) Or update through dsh-go

If you use the `dsh-go` Android app with the **Local Phone Deck** plugin: open **Phone Deck → Skill Pack → Check for updates**. The plugin reads the same release feed.

### 3) Or copy manually

```bash
mkdir -p ~/.dsh/skills
cp -r skills/mobile/wechat/mobile-wechat ~/.dsh/skills/
cp -r skills/mobile/rail12306/mobile-12306 ~/.dsh/skills/
```

Then ask your agent: *“Load mobile-wechat and read my unread chats.”*

## What a Skill Looks Like

Every skill follows the same contract, so agents behave predictably:

| Section | Purpose |
|---|---|
| Frontmatter | `name`, `description`, `whenToUse`, plus `description-en`, `description-ru`, `platform`, `app`, `actions`, `tags` |
| Screen map | Pages, titles, element names, package ids |
| Core workflow | Numbered steps with the exact element to touch |
| Success test | How to prove the operation really happened |
| Failure recovery | Backstack, black screens, popups, keyboard traps |
| Safety boundaries | What stops and goes back to the human |
| Related skills | Cross-links to the next operation |

Read the authoring guide: [docs/en/README.md#authoring](docs/en/README.md#authoring-a-skill).

## Auto-Update Feed

```json
{
  "name": "skill-hub",
  "version": "2.0.0",
  "url": "https://github.com/lucky95270/skill-hub/releases/latest/download/skill-hub-2.0.0.tar.gz",
  "sha256": "…",
  "skills": ["mobile-start", "mobile-control", "mobile-wechat", "…"]
}
```

Feed: `https://github.com/lucky95270/skill-hub/releases/latest/download/latest.json`

> Use the **release asset**, not the raw file — raw.githubusercontent.com is CDN-cached and can serve stale versions.

## Safety Principles

| Area | Rule |
|---|---|
| 💳 Money | Payments, transfers, red packets, top-ups: human only |
| 🔐 Identity | Logins, SMS codes, ID verification: human only |
| 📣 Public content | Moments, comments, video posts, live streams: draft first, human approves |
| 🎯 Ambiguous target | Same-name contacts, groups, unclear screens: stop and ask |
| 📖 Default | Read-only first; write only after the target is confirmed |

Full policy: [docs/en/README.md#safety](docs/en/README.md#safety).

## Repository Layout

```text
skill-hub/
├── skills/
│   ├── mobile/                 # Android (shipped)
│   │   ├── start/mobile-start/
│   │   ├── control/mobile-control/
│   │   ├── wechat/mobile-wechat/
│   │   ├── douyin/mobile-douyin/
│   │   ├── rail12306/mobile-12306/
│   │   └── apps/mobile-apps/
│   ├── web/                    # Web (planned)
│   └── desktop/                # Desktop (planned)
├── docs/
│   ├── en/README.md            # handbook (install, authoring, safety, roadmap)
│   ├── zh/README.md
│   └── ru/README.md
├── feed/                       # release feed + archives
├── tools/
│   ├── install.mjs             # install / update / list
│   ├── publish-skills.mjs      # build feed + archive
│   └── validate.mjs            # structure + privacy scan
└── .github/workflows/          # validate · release · weekly
```

## Roadmap

- [ ] `mobile-12306-book` — 12306 ticketing: pick train → seat → passengers → submit order (payment stays human)
- [ ] `mobile-12306-grab` — ticket grabbing: poll seats, waitlist strategy, sale-time alerts
- [ ] `mobile-wechat-reply` — rule-based auto-reply with allowlist and a human confirmation switch
- [ ] `mobile-wechat-send` / `mobile-wechat-read` — split send and read into independent skills
- [ ] `web-*` — browser automation and site skills
- [ ] `desktop-*` — desktop app, terminal, and cross-device workflows

Vote or propose: [open an issue](https://github.com/lucky95270/skill-hub/issues/new?template=skill-request.yml).

## Contributing

We welcome skills for new apps, new platforms, and new languages.

1. Read the [authoring guide](docs/en/README.md#authoring-a-skill).
2. Create `skills/<platform>/<app>/<platform>-<app>-<action>/SKILL.md`.
3. Add `i18n/en.md` and `i18n/ru.md`.
4. Run `node tools/validate.mjs` — structure and privacy checks must pass.
5. Open a pull request.

## Languages / Языки / 语言

- **English** (this file) — [docs/en](docs/en/README.md)
- **中文** — [README.zh-CN.md](README.zh-CN.md) · [docs/zh](docs/zh/README.md)
- **Русский** — [README.ru-RU.md](README.ru-RU.md) · [docs/ru](docs/ru/README.md)

Translations of individual skills live in each skill's `i18n/` folder. We are actively looking for maintainers for more languages.

## License

MIT © 2026 lucky95270 — see [LICENSE](LICENSE).
