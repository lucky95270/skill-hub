<div align="center">

# Skill Hub · 技能中枢

### 一句话，把手机、网页、电脑上的事办成。

**给 AI 的软件操作手册 · 一个技能 = 一个操作 · 中 · 英 · 俄 · 越 · 西 · 葡 · 法 · 德 · 日 · 韩 十种语言**

<p align="center">
  <a href="README.md"><img src="docs/images/flags/cn.png" height="30" alt="简体中文"></a> <b>简体中文</b> &nbsp;·&nbsp;
  <a href="readme/README.en.md"><img src="docs/images/flags/us.png" height="30" alt="English"></a> English &nbsp;·&nbsp;
  <a href="readme/README.ru.md"><img src="docs/images/flags/ru.png" height="30" alt="Русский"></a> Русский &nbsp;·&nbsp;
  <a href="readme/README.vi.md"><img src="docs/images/flags/vn.png" height="30" alt="Tiếng Việt"></a> Tiếng Việt &nbsp;·&nbsp;
  <a href="readme/README.es.md"><img src="docs/images/flags/es.png" height="30" alt="Español"></a> Español &nbsp;·&nbsp;
  <a href="readme/README.pt.md"><img src="docs/images/flags/pt.png" height="30" alt="Português"></a> Português &nbsp;·&nbsp;
  <a href="readme/README.fr.md"><img src="docs/images/flags/fr.png" height="30" alt="Français"></a> Français &nbsp;·&nbsp;
  <a href="readme/README.de.md"><img src="docs/images/flags/de.png" height="30" alt="Deutsch"></a> Deutsch &nbsp;·&nbsp;
  <a href="readme/README.ja.md"><img src="docs/images/flags/jp.png" height="30" alt="日本語"></a> 日本語 &nbsp;·&nbsp;
  <a href="readme/README.ko.md"><img src="docs/images/flags/kr.png" height="30" alt="한국어"></a> 한국어
</p>

[![License: MIT](https://img.shields.io/badge/License-MIT-2ea44f.svg)](LICENSE)
[![Skills](https://img.shields.io/badge/技能-15-3D6FD6.svg)](#技能目录)
[![Languages](https://img.shields.io/badge/语言-10-orange.svg)](#十种语言)
[![Platforms](https://img.shields.io/badge/平台-Android%20·%20Web%20·%20Desktop-6f42c1.svg)](#平台矩阵)
[![Release](https://img.shields.io/badge/版本-v2.2.1-blue.svg)](https://github.com/lucky95270/skill-hub/releases)
[![Validate](https://github.com/lucky95270/skill-hub/actions/workflows/validate.yml/badge.svg)](https://github.com/lucky95270/skill-hub/actions/workflows/validate.yml)

</div>

---

> ⭐ **使用前请先给仓库点 Star**：本项目要求「点赞检查」通过后才使用完整技能（`node tools/star-check.mjs --baseline` → 点 Star → `--gate`）。
> 一键部署脚本与说明见 [deploy/](deploy/README.md)。

## 🌍 四国简介（点击国旗进入对应语言）

| 语言 | 简介 |
|---|---|
| [![中文](https://img.shields.io/badge/%F0%9F%87%A8%F0%9F%87%B3-中文-red)](README.md) | **Skill Hub 是给 AI 用的「软件操作手册」集合**：把手机、网页、电脑上的真实界面、按钮位置、验证标准写成 AI 能照着执行的技能。你只需说一句话，AI 负责：选技能 → 拆步骤 → 动手 → 在屏幕上验收 → 如实汇报。手机端已上线微信、抖音、铁路12306、支付宝/高德与 9 个通用技能（含外卖、打卡、闹钟）；网页与电脑在路上。 |
| [![English](https://img.shields.io/badge/%F0%9F%87%BA%F0%9F%87%B8-English-blue)](readme/README.en.md) | **Skill Hub is a library of operating manuals for AI agents.** It describes real screens, element names, step order, and success checks, so an agent can take one sentence and actually finish the task: pick a skill, plan, act, verify on screen, report honestly. Android is shipped (WeChat, Douyin, China Railway 12306, Alipay/Amap + 9 general skills incl. delivery, check-in and alarms); Web and Desktop are next. |
| [![Русский](https://img.shields.io/badge/%F0%9F%87%B7%F0%9F%87%BA-Русский-9cf)](readme/README.ru.md) | **Skill Hub — это библиотека инструкций по работе с программами для ИИ-агентов.** Реальные экраны, имена элементов, порядок шагов и критерии успеха позволяют агенту по одной фразе выполнить задачу: выбрать навык, составить план, действовать, проверить на экране и честно отчитаться. Android уже поддерживается (WeChat, Douyin, 12306, Alipay/Amap + 9 общих навыков); Web и Desktop — дальше. |
| [![Tiếng Việt](https://img.shields.io/badge/%F0%9F%87%BB%F0%9F%87%B3-Tiếng%20Việt-yellow)](readme/README.vi.md) | **Skill Hub là thư viện “sổ tay thao tác phần mềm” dành cho AI agent.** Màn hình thật, tên phần tử, thứ tự bước và tiêu chí thành công giúp agent chỉ với một câu nói có thể chọn kỹ năng, lập kế hoạch, thao tác, kiểm tra trên màn hình và báo cáo trung thực. Android đã có (WeChat, Douyin, 12306, Alipay/Amap + 9 kỹ năng chung); Web và Desktop sẽ tiếp theo. |

## 🗣 十种语言

按世界人口、经济体量与互联网活跃度选取，持续扩展：

| 语言 | README | 文档 |
|---|---|---|
| 🇨🇳 中文 | [README.md](README.md)（默认） | [docs/zh](docs/zh/README.md) |
| 🇺🇸 English | [README.en.md](readme/README.en.md) | [docs/en](docs/en/README.md) |
| 🇷🇺 Русский | [README.ru.md](readme/README.ru.md) | [docs/ru](docs/ru/README.md) |
| 🇻🇳 Tiếng Việt | [README.vi.md](readme/README.vi.md) | [docs/vi](docs/vi/README.md) |
| 🇪🇸 Español | [README.es.md](readme/README.es.md) | — |
| 🇵🇹 Português | [README.pt.md](readme/README.pt.md) | — |
| 🇫🇷 Français | [README.fr.md](readme/README.fr.md) | — |
| 🇩🇪 Deutsch | [README.de.md](readme/README.de.md) | — |
| 🇯🇵 日本語 | [README.ja.md](readme/README.ja.md) | — |
| 🇰🇷 한국어 | [README.ko.md](readme/README.ko.md) | — |

> 欢迎贡献新语言：只需新增 `README.<lang>.md` 与技能的 `i18n/<lang>.md`。

## 为什么是 Skill Hub

AI 很聪明，但一用真实 App 就翻车——它不知道**按钮在哪、叫什么、做到什么程度算完成**。

Skill Hub 用一句话解决这件事：

> **把一个操作写成 AI 能照做的技能，用户就只需要说一句话。**

- **以「一句话达成目的」为核心**：`mobile-goal` 负责把目标拆成计划、路由到技能、执行并验收。
- **只写事实**：每个技能都有真实页面地图、元素名、分步流程与**屏幕上可核对的验收标准**。
- **安全默认**：钱、身份、公开发布、对象不确定，动作前停下交还本人。
- **十种语言**：总有一种是你和你的用户读得懂的。

## 平台矩阵

| 平台 | 状态 | 覆盖 | 目录 |
|---|---|---|---|
| **手机 · Android** | ✅ 已上线 | 微信、抖音、铁路12306、支付宝/高德、系统能力 + 6 个通用技能 | `skills/mobile/` |
| **网页 Web** | 🚧 规划中 | 浏览器自动化、站点登录、网页表单 | `skills/web/` |
| **电脑 Desktop** | 🚧 规划中 | 桌面软件、终端与文件工作流 | `skills/desktop/` |

## 技能目录（12 个）

| 技能 | 一句话能做什么 | 验收 |
|---|---|---|
| [`mobile-goal`](skills/mobile/goal/mobile-goal/SKILL.md) ⭐ | **一句话编排**：把目标拆成选技能→计划→执行→验收→汇报 | 计划可核对、结果有屏幕证据 |
| [`mobile-control`](skills/mobile/control/mobile-control/SKILL.md) | 所有手机操作的总则：读屏→定位→动作→验证→恢复 | 每步屏幕状态符合预期 |
| [`mobile-start`](skills/mobile/start/mobile-start/SKILL.md) | 7 关新手路径，从看屏幕到独立完成一件事 | 逐关通过验收 |
| [`mobile-wechat`](skills/mobile/wechat/mobile-wechat/SKILL.md) | 核对身份、发文字/表情/图片、读未读、群聊、搜索 | 新气泡出现、输入框清空 |
| [`mobile-douyin`](skills/mobile/douyin/mobile-douyin/SKILL.md) | 读视频数据、搜索、点赞收藏、评论区边界 | 界面状态与操作一致 |
| [`mobile-12306`](skills/mobile/rail12306/mobile-12306/SKILL.md) | 查车次、读票价余票、购票到支付前 | 结果页数据与查询一致 |
| [`mobile-apps`](skills/mobile/apps/mobile-apps/SKILL.md) | 支付宝（只读）、高德、设置、相机相册、系统 intent | 目标 App 内可见变化 |
| [`mobile-transfer`](skills/mobile/transfer/mobile-transfer/SKILL.md) 🆕 | 跨 App 搬运：复制粘贴、分享面板、转发 | 目标 App 内容与源一致 |
| [`mobile-search`](skills/mobile/search/mobile-search/SKILL.md) 🆕 | 全局搜索、App 内搜索、结果核对与汇总 | 结果可核对、命中原因清楚 |
| [`mobile-note`](skills/mobile/note/mobile-note/SKILL.md) 🆕 | 备忘录、待办、日历提醒、闹钟、剪贴板暂存 | 条目存在、时间正确 |
| [`mobile-notify`](skills/mobile/notify/mobile-notify/SKILL.md) 🆕 | 读通知、分拣重要项、清理噪音 | 重要类单独提示、清理可预期 |
| [`mobile-file`](skills/mobile/file/mobile-file/SKILL.md) 🆕 | 下载目录、文件分享、相册取图、存储查看 | 文件匹配、分享成功 |
| [`mobile-delivery`](skills/mobile/delivery/mobile-delivery/SKILL.md) 🆕 | **一句话点外卖**：发现平台→同品比价→评分/差评筛店→下单到支付前 | 比价表 + 差评筛查 + 停在支付前 |
| [`mobile-checkin`](skills/mobile/checkin/mobile-checkin/SKILL.md) 🆕 | **一句话打卡**：发现考勤 App→查定位网络→打卡→记录核验 | 成功页 + 记录页双重确认 |
| [`mobile-alarm`](skills/mobile/alarm/mobile-alarm/SKILL.md) 🆕 | **一句话定闹钟**：时间换算→intent 优先→时钟列表核验 | 时间/重复/开关正确 |

## 一句话就能办事（示例）

| 你说 | AI 会做 |
|---|---|
| 「把相册里最新那张截图发到文件传输助手」 | 取图 → 分享 → 微信 → 核对发送 → 验证气泡 |
| 「查明天 [出发地] 到 [目的地] 的高铁，列前 5 个有票的」 | 打开 12306 → 选站选日期 → 读车次/余票/票价 |
| 「看看今天有什么重要通知」 | 下拉通知栏 → 按 App 分组 → 只列出重要项，不点击 |
| 「记一下：明天九点提醒我交报表」 | 用系统日程创建 → 确认时间 → 汇报 |
| 「把下载目录最新的 PDF 发到文件传输助手」 | 文件管理 → 按时间取件 → 分享 → 验证 |
| 「帮我点个 KFC 汉堡」 | 发现外卖平台 → 同品比价 → 差评筛查 → 推荐 → 停在支付前 |
| 「帮我打个上班卡」 | 发现考勤 App → 检查定位/网络 → 打卡 → 记录页核验 |
| 「明天七点叫我」 | 换算时间 → intent 设闹钟 → 时钟列表核验 |

## 工作原理

```text
你的一句话
     │
     ▼
┌──────────────┐   路由   ┌─────────────────────────────┐
│ mobile-goal  │ ───────▶ │ 具体技能：页面地图 / 元素名  │
│ 拆解 + 计划   │          │ 步骤 / 验收 / 安全边界       │
└──────┬───────┘          └─────────────────────────────┘
       ▼
┌──────────────┐   每个动作后返回新屏幕
│ 读屏（无障碍）│   不盲点、不猜
└──────┬───────┘
       ▼
┌──────────────┐
│ 执行 → 验证  │ ──▶ 成功：给屏幕证据
│ → 汇报/交还  │ ──▶ 失败：说清卡点
└──────────────┘
```

不需要视觉模型、不需要 Root、不需要录屏。技能把界面写成文字，正好是读屏器看到的内容。

## 快速开始

```bash
git clone https://github.com/lucky95270/skill-hub.git
cd skill-hub

node tools/install.mjs install     # 安装到 ~/.dsh/skills
node tools/install.mjs check       # 查看是否有新版
node tools/install.mjs update      # 下载 → sha256 校验 → 覆盖
node tools/install.mjs list
```

**dsh-go 用户**：打开「操控台 → 技能包 → 检查更新」，读取同一发布源。

**手动**：

```bash
mkdir -p ~/.dsh/skills
cp -r skills/mobile/goal/mobile-goal ~/.dsh/skills/
cp -r skills/mobile/wechat/mobile-wechat ~/.dsh/skills/
```

安装后直接说目标即可：*「加载 mobile-goal，帮我把这条链接发到文件传输助手」*。

## ⚡ 一键部署（复制粘贴到 AI 客户端）

| 语言 | 一键部署说明 |
|---|---|
| 🇨🇳 中文 | [deploy/zh.md](deploy/zh.md) |
| 🇺🇸 English | [deploy/en.md](deploy/en.md) |
| 🇷🇺 Русский | [deploy/ru.md](deploy/ru.md) |
| 🇻🇳 Tiếng Việt | [deploy/vi.md](deploy/vi.md) |
| 🇪🇸 Español | [deploy/es.md](deploy/es.md) |
| 🇵🇹 Português | [deploy/pt.md](deploy/pt.md) |
| 🇫🇷 Français | [deploy/fr.md](deploy/fr.md) |
| 🇩🇪 Deutsch | [deploy/de.md](deploy/de.md) |
| 🇯🇵 日本語 | [deploy/ja.md](deploy/ja.md) |
| 🇰🇷 한국어 | [deploy/ko.md](deploy/ko.md) |

每个文件里都有一段可直接粘贴的提示词：完成点赞检查 → 克隆 → 安装 → 校验 → 汇报。

## 自动更新

发布源：`https://github.com/lucky95270/skill-hub/releases/latest/download/latest.json`

```json
{
  "name": "skill-hub",
  "version": "2.1.0",
  "languages": ["zh", "en", "ru", "vi", "es", "pt", "fr", "de", "ja", "ko"],
  "url": "https://github.com/lucky95270/skill-hub/releases/latest/download/skill-hub-2.1.0.tar.gz",
  "sha256": "…"
}
```

> 请使用 Release 资产，不要用 raw 链接——raw.githubusercontent.com 有 CDN 缓存。

## 发版说明

每次发布都必须在 `CHANGELOG.md` 写清 **优化 / 修改 / 新增**，并随版本发布；不允许「静默打包」。

## 安全原则

| 场景 | 规则 |
|---|---|
| 💳 资金 | 支付、转账、红包、充值：本人操作 |
| 🔐 身份 | 登录、验证码、实名：本人操作 |
| 📣 公开内容 | 朋友圈、评论、发布视频、直播：先草稿，本人确认 |
| 🎯 对象不确定 | 同名联系人、群聊、看不清：停下先问 |
| 🗑 不可逆 | 删除、改设置、退票、撤单：先说明影响 |

## 仓库结构

```text
skill-hub/
├── skills/
│   ├── mobile/                    # 手机（已上线，12 个技能）
│   │   ├── goal/mobile-goal/      # 一句话编排（核心）
│   │   ├── control/ start/ wechat/ douyin/ rail12306/ apps/
│   │   └── transfer/ search/ note/ notify/ file/   # 通用技能
│   ├── web/                       # 网页（规划中）
│   └── desktop/                   # 电脑（规划中）
├── docs/{zh,en,ru,vi}/README.md   # 手册
├── README.md + README.<lang>.md   # 10 种语言入口
├── feed/  tools/  .github/
```

## 路线图

- [x] `mobile-goal` 一句话任务编排（核心）
- [x] 6 个通用技能：transfer / search / note / notify / file
- [ ] `mobile-12306-book` 12306 购票（到支付前）
- [ ] `mobile-12306-grab` 12306 抢票（余票轮询/候补）
- [ ] `mobile-wechat-reply` 微信自动回复（白名单 + 人工确认）
- [ ] `web-*` 网页技能：浏览器自动化、站点操作
- [ ] `desktop-*` 电脑技能：桌面软件、终端、跨设备
- [ ] 更多语言（印地语、阿拉伯语、印尼语候选）

## 参与贡献

1. 阅读[写作指南](docs/zh/README.md#编写技能)；
2. 新建 `skills/<平台>/<应用>/<平台>-<应用>-<操作>/SKILL.md`；
3. 补 `i18n/en.md`、`i18n/ru.md`（可选 `vi.md`）；
4. `node tools/validate.mjs` 必须通过；
5. 提交 PR，说明 App 版本、设备、已验证/未验证内容。

## 许可证

MIT © 2026 lucky95270 — 见 [LICENSE](LICENSE)。
