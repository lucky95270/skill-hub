# Skill Hub · 手册（中文）

安装、编写与维护技能的全部说明。  
其他语言：[English](../en/README.md) · [Русский](../ru/README.md)

> 技能库现包含 **12 个手机技能**、12 个分类：`mobile-goal`（一句话编排）、`mobile-control`、`mobile-start`、`mobile-wechat`、`mobile-douyin`、`mobile-12306`、`mobile-apps`，以及通用技能 `mobile-transfer`、`mobile-search`、`mobile-note`、`mobile-notify`、`mobile-file`。项目 README 支持 10 种语言；每个技能带 `i18n/en.md`、`i18n/ru.md`，部分带 `i18n/vi.md`。

---

## 目录

1. [安装与更新](#安装与更新)
2. [技能格式](#技能格式)
3. [编写技能](#编写技能)
4. [安全](#安全)
5. [版本与发布](#版本与发布)
6. [路线图](#路线图)
7. [参与贡献](#参与贡献)

---

## 安装与更新

### 环境要求

| 组件 | 要求 |
|---|---|
| 智能体运行时 | DeepSeek Harness（`dsh`）或已开启手机操控的 `dsh-go` |
| Node.js | ≥ 18（供安装器使用） |
| 手机技能 | Android 14+，宿主 App 已授予无障碍权限 |

### 安装

```bash
git clone https://github.com/lucky95270/skill-hub.git
cd skill-hub
node tools/install.mjs install
```

安装器会把每个 `SKILL.md` 目录复制到 `~/.dsh/skills/<技能名>`。

### 更新

```bash
node tools/install.mjs check    # { current, latest, newer }
node tools/install.mjs update   # 下载 → sha256 → 覆盖
```

或使用 dsh-go 的 **Phone Deck** 插件：*技能包 → 检查更新*。

### 更新源

`https://github.com/lucky95270/skill-hub/releases/latest/download/latest.json`

发布源指向 **Release 资产**（`skill-hub-<version>.tar.gz`）；raw.githubusercontent.com 有 CDN 缓存，可能返回旧版本。

### 卸载

```bash
node tools/install.mjs uninstall
```

---

## 技能格式

一个技能 = `SKILL.md`（操作手册）+ `i18n/en.md`、`i18n/ru.md`（双语摘要）。

```text
skills/mobile/wechat/mobile-wechat/
├── SKILL.md        # 规范手册（智能体实际加载）
└── i18n/
    ├── en.md       # 英文摘要
    └── ru.md       # 俄文摘要
```

frontmatter 约定：

```yaml
---
name: mobile-wechat
description: 一段话：覆盖什么、适用环境。
whenToUse: 智能体何时应加载本技能。
description-en: English one-liner.
description-ru: Русское описание в одну строку.
whenToUse-en: English trigger.
whenToUse-ru: Русский триггер.
platform: mobile
app: wechat
actions: [read, send, search]
tags: [wechat, messaging, android]
source: 内容来源说明。
verified: 何时、如何核验过界面。
---
```

校验器强制规则：

| 规则 | 原因 |
|---|---|
| 必填 frontmatter 字段 | 发布源与智能体依赖 |
| 存在 `i18n/en.md`、`i18n/ru.md` | 多语言摘要 |
| 统一章节齐全 | 跨技能结构一致 |
| 无图片、无个人数据 | 隐私与可移植 |
| `name` 与目录名一致 | 按名称加载 |

---

## 编写技能

### 1. 确定坐标

```text
skills/<平台>/<应用>/<平台>-<应用>-<操作>/
```

例如：`skills/mobile/rail12306/mobile-12306-book/`、`skills/web/github/web-github-issues/`。

### 2. 实地探索

在设备上亲手做一遍，记录：

- 页面标题、元素名（按读屏器读到的原文）；
- 包名；
- 可能出现的弹窗；
- 证明成功的界面状态。

### 3. 写 `SKILL.md`

按以下顺序（校验器检查必填项）：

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
source: 基于真实界面结构原创整理。
verified: 2026-12 设备实测。
---

# 标题

## 适用范围
## 页面地图
## 核心流程
## 验收标准
## 失败恢复
## 安全边界
## 失败与边界示例
## 关联技能
```

步骤写成给自己执行的命令：*“点名为 `bkk` 的元素（输入框），然后输入。”* 并写清验收方式。

### 4. 补 i18n 摘要

`i18n/en.md`、`i18n/ru.md` 含 frontmatter（`name`、`language`、`description`、`whenToUse`），正文包含：适用对象、关键页面、核心流程、成功检查、恢复、边界、关联技能。

### 5. 校验

```bash
node tools/validate.mjs
```

检查结构、frontmatter、i18n 是否存在、隐私模式，以及发布源与目录是否一致。

---

## 安全

| 场景 | 规则 |
|---|---|
| 资金 | 支付、转账、红包、充值：动作前停下 |
| 身份 | 登录、验证码、实名：停下 |
| 公开内容 | 朋友圈、评论、发布、直播：先草稿，本人确认 |
| 对象不确定 | 同名联系人、群聊、看不清：停下先问 |
| 默认 | 先只读；确认对象后才写入 |

技能必须把边界写成明确的**停止点**，而不是写在散文里的建议。到达停止点时，智能体说明将要做什么，并把控制权交还。

---

## 版本与发布

`主版本.次版本.修订号`：

- 新增技能或平台 → **次版本**
- 内容修正 → **修订号**
- 结构/命名不兼容 → **主版本**

发布步骤：

```bash
node tools/publish-skills.mjs --version 2.1.0 --notes "新增 mobile-wechat-reply"
node tools/validate.mjs
node tools/publish-skills.mjs --check
git add -A && git commit -m "release: 2.1.0"
git push origin main
git tag v2.1.0 && git push origin v2.1.0   # CI 自动创建 Release
```

发布工作流会附上 `latest.json` 与 `skill-hub-<version>.tar.gz`。

---

## 路线图

| 优先级 | 技能 | 平台 |
|---|---|---|
| P0 | `mobile-12306-book` | Android |
| P0 | `mobile-12306-grab` | Android |
| P0 | `mobile-wechat-reply` | Android |
| P1 | `mobile-wechat-send` / `mobile-wechat-read` | Android |
| P1 | `web-*` | Web |
| P1 | `desktop-*` | Desktop |

通过[技能请求模板](https://github.com/lucky95270/skill-hub/issues/new?template=skill-request.yml)提需求。

---

## 参与贡献

1. Fork 并建分支：`skill/<平台>-<应用>-<操作>`；
2. 添加技能与 i18n 摘要；
3. `node tools/validate.mjs` 必须通过；
4. 提交 PR，说明：App 版本、设备/系统、已验证内容、尚未验证内容。

评审优先看**准确性**，再看覆盖面：一个页面写得准，胜过一个 App 写得虚。
