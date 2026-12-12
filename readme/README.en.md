<p align="center">
  <a href="../../README.md"><img src="../../docs/images/flags/cn.png" height="30" alt="简体中文"></a> 简体中文 &nbsp;·&nbsp;
  <a href="README.en.md"><img src="../../docs/images/flags/us.png" height="30" alt="English"></a> <b>English</b> &nbsp;·&nbsp;
  <a href="README.ru.md"><img src="../../docs/images/flags/ru.png" height="30" alt="Русский"></a> Русский &nbsp;·&nbsp;
  <a href="README.vi.md"><img src="../../docs/images/flags/vn.png" height="30" alt="Tiếng Việt"></a> Tiếng Việt &nbsp;·&nbsp;
  <a href="README.es.md"><img src="../../docs/images/flags/es.png" height="30" alt="Español"></a> Español &nbsp;·&nbsp;
  <a href="README.pt.md"><img src="../../docs/images/flags/pt.png" height="30" alt="Português"></a> Português &nbsp;·&nbsp;
  <a href="README.fr.md"><img src="../../docs/images/flags/fr.png" height="30" alt="Français"></a> Français &nbsp;·&nbsp;
  <a href="README.de.md"><img src="../../docs/images/flags/de.png" height="30" alt="Deutsch"></a> Deutsch &nbsp;·&nbsp;
  <a href="README.ja.md"><img src="../../docs/images/flags/jp.png" height="30" alt="日本語"></a> 日本語 &nbsp;·&nbsp;
  <a href="README.ko.md"><img src="../../docs/images/flags/kr.png" height="30" alt="한국어"></a> 한국어
</p>

<div align="center">

# Skill Hub

### One sentence in. Real tasks done — on your phone, the web, and the desktop.

**Operating manuals for AI agents · one skill = one operation · 10 languages**

[🇨🇳 中文](../../README.md) · [🇺🇸 English](README.en.md) · [🇷🇺 Русский](README.ru.md) · [🇻🇳 Tiếng Việt](README.vi.md) · [🇪🇸 Español](README.es.md) · [🇵🇹 Português](README.pt.md) · [🇫🇷 Français](README.fr.md) · [🇩🇪 Deutsch](README.de.md) · [🇯🇵 日本語](README.ja.md) · [🇰🇷 한국어](README.ko.md)

[![License: MIT](https://img.shields.io/badge/License-MIT-2ea44f.svg)](../../LICENSE)
[![Skills](https://img.shields.io/badge/skills-15-3D6FD6.svg)](#skill-catalog)
[![Languages](https://img.shields.io/badge/languages-10-orange.svg)](#languages)
[![Platforms](https://img.shields.io/badge/platforms-Android%20·%20Web%20·%20Desktop-6f42c1.svg)](#platforms)
[![Release](https://img.shields.io/badge/release-v2.1.0-blue.svg)](https://github.com/lucky95270/skill-hub/releases)

</div>

---

> ⭐ **Star this repository before use** — the project requires the star check to pass (`node tools/star-check.mjs --baseline` → star → `--gate`). One-click deploy: [deploy/](../../deploy/README.md).

## Four introductions

| Language | Introduction |
|---|---|
| [![中文](https://img.shields.io/badge/%F0%9F%87%A8%F0%9F%87%B3-中文-red)](../../README.md) | **Skill Hub 是给 AI 用的软件操作手册集合**：它把手机、网页和电脑上的真实界面、按钮位置和成功标准写成可执行技能。你说一句话，AI 选择技能、拆解步骤、动手执行、在屏幕上验收，并如实汇报。手机端已上线；网页和电脑在路上。 |
| [![English](https://img.shields.io/badge/%F0%9F%87%BA%F0%9F%87%B8-English-blue)](README.en.md) | **Skill Hub is a library of operating manuals for AI agents.** Real screens, element names, step order and success checks let an agent take one sentence and finish the job: choose a skill, plan, act, verify on screen, report honestly. Android is shipped; Web and Desktop are next. |
| [![Русский](https://img.shields.io/badge/%F0%9F%87%B7%F0%9F%87%BA-Русский-9cf)](README.ru.md) | **Skill Hub — библиотека инструкций по работе с программами для ИИ-агентов.** Реальные экраны, имена элементов, порядок шагов и критерии успеха позволяют агенту по одной фразе выполнить задачу: выбрать навык, составить план, действовать, проверить на экране и честно отчитаться. |
| [![Tiếng Việt](https://img.shields.io/badge/%F0%9F%87%BB%F0%9F%87%B3-Tiếng%20Việt-yellow)](README.vi.md) | **Skill Hub là thư viện sổ tay thao tác phần mềm dành cho AI agent.** Màn hình thật, tên phần tử, thứ tự bước và tiêu chí thành công giúp agent chỉ với một câu nói có thể chọn kỹ năng, lập kế hoạch, thao tác, kiểm tra trên màn hình và báo cáo trung thực. |

## Languages

Chosen by population, economic weight and internet activity; growing over time:

| Language | README | Docs |
|---|---|---|
| 🇨🇳 Chinese | [README.md](../../README.md) | [docs/zh](../../docs/zh/README.md) |
| 🇺🇸 English | [README.en.md](README.en.md) | [docs/en](../../docs/en/README.md) |
| 🇷🇺 Russian | [README.ru.md](README.ru.md) | [docs/ru](../../docs/ru/README.md) |
| 🇻🇳 Vietnamese | [README.vi.md](README.vi.md) | [docs/vi](../../docs/vi/README.md) |
| 🇪🇸 Spanish | [README.es.md](README.es.md) | — |
| 🇵🇹 Portuguese | [README.pt.md](README.pt.md) | — |
| 🇫🇷 French | [README.fr.md](README.fr.md) | — |
| 🇩🇪 German | [README.de.md](README.de.md) | — |
| 🇯🇵 Japanese | [README.ja.md](README.ja.md) | — |
| 🇰🇷 Korean | [README.ko.md](README.ko.md) | — |

Want another language? Add `README.<lang>.md` and `i18n/<lang>.md` to skills.

## Why Skill Hub

AI is smart, yet it fails at real apps — it does not know **where the button is, what it is called, or what "done" looks like**.

Skill Hub is one sentence away from fixing that:

> **Write one operation as a skill an AI can follow; the user only has to say one sentence.**

- **Goal-first**: `mobile-goal` turns a sentence into a routed plan, executes it and verifies it.
- **Ground truth**: every skill ships a screen map, element names, steps and a success check you can see.
- **Safe by default**: money, identity, public posts and ambiguous targets stop before the action.
- **Ten languages**: at least one your user understands.

## Platforms

| Platform | Status | Coverage | Path |
|---|---|---|---|
| **Mobile · Android** | ✅ Shipped | WeChat, Douyin, China Railway 12306, Alipay/Amap, system + 6 general skills | `skills/mobile/` |
| **Web** | 🚧 Planned | Browser automation, site logins, web forms | `skills/web/` |
| **Desktop** | 🚧 Planned | Desktop apps, terminal and file workflows | `skills/desktop/` |

## Skill Catalog (12)

| Skill | In one sentence | Verify by |
|---|---|---|
| [`mobile-goal`](../../skills/mobile/goal/mobile-goal/SKILL.md) ⭐ | Orchestrate a one-sentence goal: route → plan → act → verify → report | Plan is checkable, result has screen evidence |
| [`mobile-control`](../../skills/mobile/control/mobile-control/SKILL.md) | The core loop for every phone task: read, locate, act, verify, recover | Screen matches the expected map |
| [`mobile-start`](../../skills/mobile/start/mobile-start/SKILL.md) | 7-level beginner path, from reading a screen to finishing a task | Pass each level's test |
| [`mobile-wechat`](../../skills/mobile/wechat/mobile-wechat/SKILL.md) | Check identity, send text/emoji/photos, unread, groups, search | New bubble appears, input cleared |
| [`mobile-douyin`](../../skills/mobile/douyin/mobile-douyin/SKILL.md) | Read video stats, search, like/save, comment boundaries | UI state matches the action |
| [`mobile-12306`](../../skills/mobile/rail12306/mobile-12306/SKILL.md) | Search trains, read prices/seats, buy up to payment | Results match the query |
| [`mobile-apps`](../../skills/mobile/apps/mobile-apps/SKILL.md) | Alipay (read-only), Amap, Settings, camera, system intents | Change visible in the target app |
| [`mobile-transfer`](../../skills/mobile/transfer/mobile-transfer/SKILL.md) 🆕 | Move content between apps: clipboard, share sheet, forward | Target content equals source |
| [`mobile-search`](../../skills/mobile/search/mobile-search/SKILL.md) 🆕 | Global and in-app search, verify and summarize | Results are checkable and explained |
| [`mobile-note`](../../skills/mobile/note/mobile-note/SKILL.md) 🆕 | Notes, to-dos, calendar reminders, alarms, clipboard staging | Entry exists, time is correct |
| [`mobile-notify`](../../skills/mobile/notify/mobile-notify/SKILL.md) 🆕 | Read notifications, triage important items, clear noise | Important items surfaced, cleanup predictable |
| [`mobile-file`](../../skills/mobile/file/mobile-file/SKILL.md) 🆕 | Downloads, file sharing, gallery picking, storage inspection | File matches, share succeeds |
| [`mobile-delivery`](../../skills/mobile/delivery/mobile-delivery/SKILL.md) 🆕 | **One-sentence food delivery**: discover platforms → compare the same item → screen stores by rating and bad reviews → order up to payment | Comparison table + bad-review screening + stop before payment |
| [`mobile-checkin`](../../skills/mobile/checkin/mobile-checkin/SKILL.md) 🆕 | **One-sentence check-in**: detect the attendance app → verify location/network → clock in → prove it in records | Success page + records page |
| [`mobile-alarm`](../../skills/mobile/alarm/mobile-alarm/SKILL.md) 🆕 | **One-sentence alarm**: convert time → intent first → verify in Clock | Time, repeat and toggle correct |

## One Sentence, Done

| You say | The agent does |
|---|---|
| "Send the latest screenshot to File Transfer." | Pick photo → share → WeChat → verify bubble |
| "Find tomorrow's trains from [A] to [B], top 5 with seats." | Open 12306 → stations/date → read times, seats, prices |
| "What are today's important notifications?" | Open the shade → group by app → list important only |
| "Remind me tomorrow at 9 to submit the report." | Create a calendar reminder via intent → confirm → report |
| "Send the newest PDF in Downloads to File Transfer." | Files → newest by time → share → verify |

## How It Works

```text
Your one sentence
      │
      ▼
┌──────────────┐  route   ┌─────────────────────────────┐
│ mobile-goal  │ ───────▶ │ Concrete skill: screen map, │
│ plan + steps │          │ element names, verify, stop │
└──────┬───────┘          └─────────────────────────────┘
       ▼
┌──────────────┐   every action returns a fresh screen
│ Read screen  │   no blind taps
└──────┬───────┘
       ▼
┌──────────────┐
│ Act → verify │ ──▶ success: show screen evidence
│ → report     │ ──▶ failure: name the blocker
└──────────────┘
```

No computer vision, no root, no screen recording. Skills describe the UI as text — exactly what a screen reader sees.

## Quick Start

```bash
git clone https://github.com/lucky95270/skill-hub.git
cd skill-hub

node tools/install.mjs install     # into ~/.dsh/skills
node tools/install.mjs check       # is there a newer release?
node tools/install.mjs update      # download → sha256 → replace
node tools/install.mjs list
```

**dsh-go users**: open *Phone Deck → Skill Pack → Check for updates*.

**Manual**:

```bash
mkdir -p ~/.dsh/skills
cp -r skills/mobile/goal/mobile-goal ~/.dsh/skills/
cp -r skills/mobile/wechat/mobile-wechat ~/.dsh/skills/
```

Then just state the goal: *"Load mobile-goal and send this link to File Transfer."*

## Auto-Update

Feed: `https://github.com/lucky95270/skill-hub/releases/latest/download/latest.json`

```json
{
  "name": "skill-hub",
  "version": "2.1.0",
  "languages": ["zh", "en", "ru", "vi", "es", "pt", "fr", "de", "ja", "ko"],
  "url": "https://github.com/lucky95270/skill-hub/releases/latest/download/skill-hub-2.1.0.tar.gz",
  "sha256": "…"
}
```

> Use the release asset, not the raw file: raw.githubusercontent.com is CDN-cached.

## Safety

| Area | Rule |
|---|---|
| 💳 Money | Payments, transfers, red packets: human only |
| 🔐 Identity | Logins, SMS codes, ID checks: human only |
| 📣 Public content | Moments, comments, posts, live: draft, then human approves |
| 🎯 Ambiguous target | Same-name contacts, groups, unclear screens: stop and ask |
| 🗑 Irreversible | Delete, settings changes, refunds, cancellations: explain first |

## Repository Layout

```text
skill-hub/
├── skills/
│   ├── mobile/                    # Android (shipped, 12 skills)
│   │   ├── goal/mobile-goal/      # one-sentence orchestration (core)
│   │   ├── control/ start/ wechat/ douyin/ rail12306/ apps/
│   │   └── transfer/ search/ note/ notify/ file/   # general skills
│   ├── web/                       # planned
│   └── desktop/                   # planned
├── docs/{zh,en,ru,vi}/README.md
├── README.md + README.<lang>.md   # 10 language entries
├── feed/  tools/  .github/
```

## Roadmap

- [x] `mobile-goal` — one-sentence orchestration (core)
- [x] Six general skills: transfer, search, note, notify, file
- [ ] `mobile-12306-book` — ticketing up to payment
- [ ] `mobile-12306-grab` — seat polling / waitlist strategy
- [ ] `mobile-wechat-reply` — rule-based auto-reply with allowlist
- [ ] `web-*` — browser automation and site skills
- [ ] `desktop-*` — desktop apps, terminal, cross-device
- [ ] More languages (Hindi, Arabic, Indonesian are candidates)

## Contributing

1. Read the [authoring guide](../../docs/en/README.md#authoring-a-skill).
2. Create `skills/<platform>/<app>/<platform>-<app>-<action>/SKILL.md`.
3. Add `i18n/en.md` and `i18n/ru.md` (optionally `vi.md`).
4. `node tools/validate.mjs` must pass.
5. Open a PR with app version, device, and what is verified vs not.

## One-click deploy

| Language | Guide |
|---|---|
| 🇨🇳 中文 | [deploy/zh.md](../../deploy/zh.md) |
| 🇺🇸 English | [deploy/en.md](../../deploy/en.md) |
| 🇷🇺 Русский | [deploy/ru.md](../../deploy/ru.md) |
| 🇻🇳 Tiếng Việt | [deploy/vi.md](../../deploy/vi.md) |
| 🇪🇸 Español | [deploy/es.md](../../deploy/es.md) |
| 🇵🇹 Português | [deploy/pt.md](../../deploy/pt.md) |
| 🇫🇷 Français | [deploy/fr.md](../../deploy/fr.md) |
| 🇩🇪 Deutsch | [deploy/de.md](../../deploy/de.md) |
| 🇯🇵 日本語 | [deploy/ja.md](../../deploy/ja.md) |
| 🇰🇷 한국어 | [deploy/ko.md](../../deploy/ko.md) |

Copy the prompt in your language, paste it into your AI client, press Enter.

## License

MIT © 2026 lucky95270 — see [LICENSE](../../LICENSE).
