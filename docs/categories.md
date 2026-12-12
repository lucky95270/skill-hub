# 分类说明

技能包按「手机 → 应用 → 技能包」三级目录归档，一个技能包一个目录，便于公开检索和按需安装。

```text
skills/phone/
├── start/          # 从零开始（新手学习路径）
│   └── mobile-start/
├── control/        # 通用操控总则（所有 App 共用）
│   └── mobile-control/
├── wechat/         # 微信
│   └── mobile-wechat/
├── douyin/         # 抖音
│   └── mobile-douyin/
├── rail12306/      # 铁路12306
│   └── mobile-12306/
└── apps/           # 支付宝 / 高德 / 设置 / 系统能力
    └── mobile-apps/
```

## 分类规则

| 层级 | 规则 | 示例 |
|---|---|---|
| 一级 | 设备类型，目前只有 `phone` | `phone` |
| 二级 | 应用或能力域 | `start`、`wechat`、`douyin`、`rail12306`、`apps`、`control` |
| 三级 | 具体技能包，目录名 = frontmatter `name` | `mobile-wechat` |

- 同一 App 有多个技能包时，放在该 App 目录下并列，例如 `skills/phone/wechat/mobile-wechat-send/`、`skills/phone/wechat/mobile-wechat-read/`。
- 跨 App 的通用能力放 `skills/phone/control/`。
- 新增分类时，在 `manifest.json` 的 `categories` 里登记（可选），并补一个分类 `README.md`。

## 新增一个技能包

1. 建目录：`skills/phone/<app>/<skill-name>/`，`<skill-name>` 以 `mobile-` 开头；
2. 写 `SKILL.md`，frontmatter 至少：

```yaml
---
name: mobile-example
description: 一句话说明这个技能覆盖什么、适用什么环境
whenToUse: 什么情况下该加载它
---
```

3. 正文建议包含：页面地图、真实元素文案、分步流程、验证判据、失败恢复、敏感边界；
4. 运行 `node tools/validate.mjs`；
5. 更新 `manifest.json` 与 `CHANGELOG.md`，提交 PR。
