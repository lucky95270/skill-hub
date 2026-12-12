# 分类说明

技能按「平台 → 应用 → 操作」三级归档，一个技能一个目录，便于公开检索与按需安装。

```text
skills/
├── mobile/                        # 平台：手机
│   ├── start/                     # 新手入口
│   │   └── mobile-start/
│   ├── control/                   # 通用总则
│   │   └── mobile-control/
│   ├── wechat/
│   │   └── mobile-wechat/
│   ├── douyin/
│   │   └── mobile-douyin/
│   ├── rail12306/
│   │   └── mobile-12306/
│   └── apps/
│       └── mobile-apps/
├── web/                           # 平台：网页（规划中）
└── desktop/                       # 平台：电脑（规划中）
```

## 规则

| 层级 | 规则 | 示例 |
|---|---|---|
| 一级（平台） | `mobile`、`web`、`desktop` | `skills/mobile` |
| 二级（应用/能力域） | 应用名或能力域 | `wechat`、`rail12306`、`start`、`apps` |
| 三级（操作技能） | 目录名 = frontmatter `name` | `mobile-wechat`、`mobile-12306-book` |

命名约定：`<platform>-<app>[-<action>]`。

- 一个应用只有一份通用技能时：`mobile-wechat`
- 一个应用拆成多个操作技能时：`mobile-12306-book`、`mobile-12306-grab`，并列放在 `skills/mobile/rail12306/` 下
- 跨应用通用能力：放在 `start`（新手）、`control`（总则）

## 新增技能

1. 建目录：`skills/<platform>/<app>/<platform>-<app>-<action>/`；
2. 写 `SKILL.md`，frontmatter 至少：

```yaml
---
name: mobile-example
description: 一句话说明这个技能覆盖什么、适用什么环境
whenToUse: 什么情况下该加载它
source: 本技能结构为本项目原创整理
verified: 说明最近一次核验方式与时间
---
```

3. 正文：页面地图 → 分步操作 → 验收判据 → 失败恢复 → 安全边界；
4. `node tools/validate.mjs` 通过；
5. 更新 `manifest.json`、`CHANGELOG.md`，提交 PR。
