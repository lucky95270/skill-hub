# Contributing to Skill Hub

Thanks for helping make AI agents actually usable with real software.  
[中文说明](#中文) · [Русский](#по-русски)

## What we want

| Contribution | Example |
|---|---|
| A new skill for an app | `mobile-taobao-search` |
| A new platform | `web-github-issues` |
| Better failure recovery | exact back-stack steps for a black screen |
| A translation | `i18n/*.md` in a new language |
| Tooling | installer, validator, CI improvements |
| A new language | `README.<lang>.md`, `docs/<lang>/README.md`, skill `i18n/<lang>.md` |

We review for **accuracy first, coverage second**. A precise skill for one screen beats a vague skill for ten.

## Adding a skill

1. Fork and branch: `skill/<platform>-<app>-<action>`.
2. Create `skills/<platform>/<app>/<platform>-<app>-<action>/SKILL.md`.
3. Follow the [authoring guide](docs/en/README.md#authoring-a-skill). Required sections:
   `## 适用范围` · `## 页面地图` (app skills) · `## 核心流程` · `## 验收标准` · `## 失败恢复` · `## 安全边界` · `## 关联技能`.
4. Add `i18n/en.md` and `i18n/ru.md` summaries.
5. Run:

```bash
node tools/validate.mjs
node tools/publish-skills.mjs --version 0.0.0   # optional: check feed builds
```

6. Open a PR with:

- app name + version, device/OS, package id;
- what you **verified on screen** (with the exact element names);
- what is **not** verified yet;
- any sensitive step you deliberately left to the human.

## Ground rules

- **No personal data**: no real phone numbers, contacts, chat contents, locations, device serials, photos.
- **No screenshots** in the repo (we validate for images); describe UI as text instead.
- **Stop points are mandatory** for money, identity, public posting, and ambiguous targets.
- **Never invent UI**: if you could not verify a screen, say so in the skill.

## Translations

Translations live next to the skill (`i18n/<lang>.md`) and in `docs/<lang>/`.
The project supports **10 languages**: Chinese (default), English, Russian, Vietnamese, Spanish, Portuguese, French, German, Japanese, Korean. Keep the same headings so the validator can check them. Keep the same headings so the validator can check them. Machine translation is acceptable only after a human review pass.

## Commit style

```text
skill(wechat): add reply-with-sticker flow
docs(ru): fix safety section
fix(validate): require i18n summaries for app skills
```

---

## 中文

- 新增技能：按 [写作指南](docs/zh/README.md#编写技能) 建目录与统一章节，补 `i18n/en.md`、`i18n/ru.md`；
- 先准确后覆盖：一个界面写准，胜过一个 App 写虚；
- 禁止个人数据与截图；资金/身份/公开发布必须写停止点；
- PR 中说明：App 版本、设备、已验证内容、未验证内容。

## По-русски

- Новый навык: создайте каталог и обязательные разделы по [руководству](docs/ru/README.md#как-написать-навык), добавьте `i18n/en.md` и `i18n/ru.md`;
- Точность важнее охвата;
- Без персональных данных и скриншотов; деньги, личность и публикации — обязательные точки остановки;
- В PR укажите: версию приложения, устройство/ОС, что проверено и что нет.
