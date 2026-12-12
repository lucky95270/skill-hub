<div align="center">

# Skill Hub · 技能中枢

### 让 AI 真正会用软件的跨平台技能库

**手机已上线 · 网页与电脑在路上 · 一个技能 = 一个操作**

[English](README.md) · [中文](README.zh-CN.md) · [Русский](README.ru-RU.md)

[![License: MIT](https://img.shields.io/badge/License-MIT-2ea44f.svg)](LICENSE)
[![Skills](https://img.shields.io/badge/技能-6-3D6FD6.svg)](#技能目录)
[![Platforms](https://img.shields.io/badge/平台-手机%20·%20网页%20·%20电脑-6f42c1.svg)](#平台矩阵)
[![i18n](https://img.shields.io/badge/多语言-中%20·%20英%20·%20俄-orange.svg)](docs/zh/README.md)
[![Release](https://img.shields.io/badge/版本-v2.0.0-blue.svg)](https://github.com/lucky95270/skill-hub/releases)
[![Validate](https://github.com/lucky95270/skill-hub/actions/workflows/validate.yml/badge.svg)](https://github.com/lucky95270/skill-hub/actions/workflows/validate.yml)

</div>

---

## 为什么需要 Skill Hub？

AI 很聪明，但一用真实 App 就翻车——因为它不知道**按钮在哪、叫什么、做到什么程度算完成**。

Skill Hub 是一套**写给 AI 的软件操作手册**：

- **一个技能 = 一个操作**：`mobile-wechat-send`、`mobile-12306-book`、`mobile-wechat-reply`，按需安装。
- **只写事实，不靠猜**：每个技能都有真实页面地图、元素名、分步流程，以及能在屏幕上核对的**验收标准**。
- **安全默认**：涉及钱、身份、公开发布的操作，一律在动作前停下交还给人。
- **多语言**：每个技能附英文与俄文摘要；仓库本身支持英文、中文、俄文。

> 为 [DeepSeek Harness](https://github.com/lucky95270/skill-hub) 与 `dsh-go` 打造，任何支持 MCP 的智能体都能用。

## 平台矩阵

| 平台 | 状态 | 覆盖范围 | 目录 |
|---|---|---|---|
| **手机 · Android** | ✅ 已上线 | 微信、抖音、铁路12306、支付宝、高德、系统 App | `skills/mobile/` |
| **网页 Web** | 🚧 规划中 | 浏览器自动化、站点登录、通用网页表单 | `skills/web/` |
| **电脑 Desktop** | 🚧 规划中 | 桌面软件、终端与文件工作流 | `skills/desktop/` |

技能命名 `<平台>-<应用>-<操作>`；新增平台不会破坏已有结构。

## 技能目录

| 技能 | 平台 | 能做什么 | 如何验收 |
|---|---|---|---|
| [`mobile-start`](skills/mobile/start/mobile-start/SKILL.md) | Android | 7 关新手路径：读屏 → 安全发送 → 读取数据 → 确认对象 → 完成一件事 → 懂边界 | 逐关通过验收 |
| [`mobile-control`](skills/mobile/control/mobile-control/SKILL.md) | Android | 操作闭环：读 → 定位 → 动作 → 验证 → 恢复；多步计划、弹窗矩阵、敏感动作规则 | 屏幕元素与页面地图一致 |
| [`mobile-wechat`](skills/mobile/wechat/mobile-wechat/SKILL.md) | Android | 核对身份、发文字/表情/图片、读未读、群聊、搜索、朋友圈只读 | 新气泡出现、输入框清空 |
| [`mobile-douyin`](skills/mobile/douyin/mobile-douyin/SKILL.md) | Android | 读推荐流/视频数据、搜索、点赞收藏、评论区边界 | 界面状态与操作一致 |
| [`mobile-12306`](skills/mobile/rail12306/mobile-12306/SKILL.md) | Android | 查车次、读时刻/票价/余票，购票流程**到支付前** | 结果页数据与查询一致 |
| [`mobile-apps`](skills/mobile/apps/mobile-apps/SKILL.md) | Android | 支付宝账单（只读）、高德、设置、相机相册、系统 intent | 目标 App 内可见变化 |

每个技能另附 `i18n/en.md` 与 `i18n/ru.md`。

## 工作原理

```text
        ┌─────────────────────────────┐
        │  你：“读一下我的微信未读。” │
        └──────────────┬──────────────┘
                       ▼
        ┌─────────────────────────────┐        ┌──────────────────────────┐
        │  智能体加载技能             │───────▶│  技能：页面地图、元素名、 │
        │  （如 mobile-wechat）       │        │  步骤、验收、安全边界     │
        └──────────────┬──────────────┘        └──────────────────────────┘
                       ▼
        ┌─────────────────────────────┐
        │  读取屏幕（无障碍控件树）   │  每个动作后都返回新屏幕，
        │                             │  不盲点
        └──────────────┬──────────────┘
                       ▼
        ┌─────────────────────────────┐
        │  执行 → 屏幕上验证 → 如实   │
        │  汇报发生了什么             │
        └─────────────────────────────┘
```

不需要视觉模型、不需要 Root、不需要录屏。技能把界面写成文字，正好是读屏器看到的内容。

## 快速开始

### 1）作为技能包安装

```bash
git clone https://github.com/lucky95270/skill-hub.git
cd skill-hub

node tools/install.mjs install     # 安装到 ~/.dsh/skills
node tools/install.mjs check       # { current, latest, newer }
node tools/install.mjs update      # 下载 → 校验 sha256 → 覆盖
node tools/install.mjs list
```

### 2）通过 dsh-go 插件更新

使用 `dsh-go` 安卓 App 并装有 **Phone Deck** 插件时：打开 **操控台 → 技能包 → 检查更新**，读取同一发布源。

### 3）手动复制

```bash
mkdir -p ~/.dsh/skills
cp -r skills/mobile/wechat/mobile-wechat ~/.dsh/skills/
cp -r skills/mobile/rail12306/mobile-12306 ~/.dsh/skills/
```

然后对智能体说：*“加载 mobile-wechat，读我的未读消息。”*

## 一个技能长什么样

所有技能遵循同一契约，智能体行为才可预测：

| 章节 | 作用 |
|---|---|
| frontmatter | `name`、`description`、`whenToUse`，以及 `description-en`、`description-ru`、`platform`、`app`、`actions`、`tags` |
| 页面地图 | 页面、标题、元素名、包名 |
| 核心流程 | 编号步骤，指明具体点哪个元素 |
| 验收标准 | 如何在屏幕上证明真的完成 |
| 失败恢复 | 返回栈、黑屏、弹窗、键盘坑 |
| 安全边界 | 哪些操作停下交还用户 |
| 关联技能 | 指向下一步操作 |

写作指南：[docs/zh/README.md#编写技能](docs/zh/README.md#编写技能)。

## 自动更新源

```json
{
  "name": "skill-hub",
  "version": "2.0.0",
  "url": "https://github.com/lucky95270/skill-hub/releases/latest/download/skill-hub-2.0.0.tar.gz",
  "sha256": "…",
  "skills": ["mobile-start", "mobile-control", "mobile-wechat", "…"]
}
```

发布源：`https://github.com/lucky95270/skill-hub/releases/latest/download/latest.json`

> 请使用 **Release 资产**，不要用 raw 链接——raw.githubusercontent.com 有 CDN 缓存，可能返回旧版本。

## 安全原则

| 场景 | 规则 |
|---|---|
| 💳 资金 | 支付、转账、红包、充值：只由本人操作 |
| 🔐 身份 | 登录、验证码、实名核验：只由本人操作 |
| 📣 公开内容 | 朋友圈、评论、发布视频、直播：先写草稿，本人确认 |
| 🎯 对象不确定 | 同名联系人、群聊、看不清的页面：停下先问 |
| 📖 默认 | 先只读；确认对象后才写入 |

完整策略：[docs/zh/README.md#安全](docs/zh/README.md#安全)。

## 仓库结构

```text
skill-hub/
├── skills/
│   ├── mobile/                 # 手机（已上线）
│   │   ├── start/mobile-start/
│   │   ├── control/mobile-control/
│   │   ├── wechat/mobile-wechat/
│   │   ├── douyin/mobile-douyin/
│   │   ├── rail12306/mobile-12306/
│   │   └── apps/mobile-apps/
│   ├── web/                    # 网页（规划中）
│   └── desktop/                # 电脑（规划中）
├── docs/
│   ├── en/README.md            # 手册（安装、写作、安全、路线图）
│   ├── zh/README.md
│   └── ru/README.md
├── feed/                       # 发布源与压缩包
├── tools/
│   ├── install.mjs             # 安装 / 更新 / 列表
│   ├── publish-skills.mjs      # 生成发布源与压缩包
│   └── validate.mjs            # 结构 + 隐私扫描
└── .github/workflows/          # 校验 · 发布 · 每周体检
```

## 路线图

- [ ] `mobile-12306-book` — 12306 购票：选车次 → 席别 → 乘车人 → 提交订单（支付仍交还本人）
- [ ] `mobile-12306-grab` — 12306 抢票：轮询余票、候补策略、开售提醒
- [ ] `mobile-wechat-reply` — 微信自动回复：规则匹配、白名单、人工确认开关
- [ ] `mobile-wechat-send` / `mobile-wechat-read` — 把发送与读取拆成独立技能
- [ ] `web-*` — 浏览器自动化与站点技能
- [ ] `desktop-*` — 桌面软件、终端与跨设备工作流

提需求：[新建 Issue](https://github.com/lucky95270/skill-hub/issues/new?template=skill-request.yml)。

## 参与贡献

欢迎为新 App、新平台、新语言贡献技能。

1. 阅读[写作指南](docs/zh/README.md#编写技能)；
2. 新建 `skills/<平台>/<应用>/<平台>-<应用>-<操作>/SKILL.md`；
3. 补 `i18n/en.md` 与 `i18n/ru.md`；
4. 运行 `node tools/validate.mjs`，结构与隐私检查必须通过；
5. 提交 Pull Request。

## 语言 / Languages / Языки

- **中文**（本页）— [docs/zh](docs/zh/README.md)
- **English** — [README.md](README.md) · [docs/en](docs/en/README.md)
- **Русский** — [README.ru-RU.md](README.ru-RU.md) · [docs/ru](docs/ru/README.md)

单个技能的翻译放在各自 `i18n/` 目录；我们正在招募更多语言的维护者。

## 许可证

MIT © 2026 lucky95270 — 见 [LICENSE](LICENSE)。
