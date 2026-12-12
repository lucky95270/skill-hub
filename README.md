# Skill Hub · 手机、网页与电脑通用技能库

> 面向 **DeepSeek Harness（dsh）/ dsh-go** 的**跨平台技能中枢**：手机（Android）已上线，网页与电脑规划中；按「平台 → 应用 → 操作」组织，一个技能一个目录。
>
> 不只是手机端的 skill——任何「AI 会操作的东西」都可以在这里沉淀：手机 App、网页、桌面软件、系统能力。
> 目标：把「会和某个 App 打交道」的经验，沉淀成 AI 能照着执行的技能。

- 维护者：[lucky95270](https://github.com/lucky95270)
- 许可：MIT
- 当前覆盖：手机（Android 14+，dsh-go 手机操控）

## 这是什么

AI 在电脑和手机上干活，缺的不是“聪明”，而是**每个 App 的真实地图**：入口在哪、按钮叫什么、怎样算成功、什么不能碰。本仓库就是这张地图的集合：

- 按「平台 → 应用 → 操作」分目录，一个技能一个目录；
- 每个技能写清页面地图、分步操作、验收判据、失败恢复与安全边界；
- 附安装器与发布源，支持检查更新、下载、校验、覆盖安装；
- 不含任何个人照片、聊天内容、账号或位置信息。

## 平台规划

| 平台 | 状态 | 目录 | 说明 |
|---|---|---|---|
| 手机 Android | ✅ 已上线 | `skills/mobile/` | 通过 dsh-go 手机操控（无障碍 + MCP 工具） |
| 网页 Web | 🚧 规划中 | `skills/web/` | 浏览器自动化、站点操作、登录态与风控边界 |
| 电脑桌面 | 🚧 规划中 | `skills/desktop/` | 桌面软件、终端与文件工作流 |
| 其他平台 | 🚧 规划中 | — | 视需求扩展 |

## 目录结构

```text
skills/
├── mobile/                          # 手机
│   ├── start/                       # 从零开始（新手路径）
│   │   └── mobile-start/
│   ├── control/                     # 通用总则
│   │   └── mobile-control/
│   ├── wechat/                      # 微信（按操作继续细分）
│   │   └── mobile-wechat/
│   ├── douyin/                      # 抖音
│   │   └── mobile-douyin/
│   ├── rail12306/                   # 铁路12306（查票 → 购票 → 抢票）
│   │   └── mobile-12306/
│   └── apps/                        # 支付宝 / 高德 / 系统能力
│       └── mobile-apps/
├── web/                             # 网页（预留，规划中）
└── desktop/                         # 电脑（预留，规划中）
feed/                                # 发布源（latest.json + 压缩包）
tools/                               # 安装器 / 发布器 / 校验器
docs/                                # 安装、分类、安全、更新、路线图
.github/workflows/                   # CI：校验、发布、每周体检
```

命名约定：平台 `skills/<platform>/`，应用 `skills/<platform>/<app>/`，技能目录 `<platform>-<app>-<action>`，如 `mobile-wechat-send`、`mobile-12306-book`。一个应用支持多个操作时并列放多个技能目录。

## 当前技能

| 平台 | 分类 | 技能 | 覆盖能力 |
|---|---|---|---|
| 手机 | 新手 | `mobile-start` | 7 关学习路径（准备→读屏→发消息→读懂→核对→干活→安全） |
| 手机 | 总则 | `mobile-control` | 读屏闭环、定位、多步计划、弹窗矩阵、异常恢复、敏感边界、系统 intent |
| 手机 | 微信 | `mobile-wechat` | 页面地图、身份核对、发文字/表情/图片、读未读、群聊、搜索、朋友圈边界 |
| 手机 | 抖音 | `mobile-douyin` | 推荐流/搜索/视频页/评论区、点赞收藏、黑屏恢复 |
| 手机 | 铁路12306 | `mobile-12306` | 首页查询、选站/日期/筛选、车次票务读法、订单、购票到支付前 |
| 手机 | 其他 App | `mobile-apps` | 支付宝、高德、设置、相机相册、系统 intent |

## 路线图（Roadmap）

优先级从高到低，欢迎在 Issues 里补充你想要的技能：

- [ ] `mobile-12306-book` 12306 购票：选车次→席别→乘车人→提交订单（支付仍交还用户）
- [ ] `mobile-12306-grab` 12306 抢票：定时轮询余票、候补策略、开售提醒
- [ ] `mobile-wechat-reply` 微信自动回复：规则匹配、白名单联系人、人工确认开关
- [ ] `mobile-wechat-send` / `mobile-wechat-read` 微信发送与读取拆分为独立技能
- [ ] `mobile-douyin-publish` 抖音发布：草稿、封面、话题（公开内容需确认）
- [ ] `mobile-alipay-bill` 支付宝账单分析与月度汇总
- [ ] `web-*` 网页技能：浏览器自动化、通用站点操作、登录与验证码边界
- [ ] `desktop-*` 电脑端技能：桌面应用操作、终端与文件工作流、跨设备协同

规则：涉及资金、身份验证、公开发布的技能，默认只做到「交还用户确认前一步」。

## 安装

```sh
git clone https://github.com/lucky95270/skill-hub.git
cd skill-hub
node tools/install.mjs install      # 安装到 ~/.dsh/skills
node tools/install.mjs update       # 有新版时更新
node tools/install.mjs check|list|uninstall
```

发行包只包含技能正文（`skill-hub-<version>.tar.gz`）。也可手动把 `skills/mobile/**/mobile-*` 复制到 `~/.dsh/skills/`。

## 自动更新

发布源：`https://github.com/lucky95270/skill-hub/releases/latest/download/latest.json`

```json
{
  "version": "1.3.0",
  "url": "https://github.com/lucky95270/skill-hub/releases/latest/download/skill-hub-1.3.0.tar.gz",
  "sha256": "…",
  "skills": ["mobile-control", "mobile-wechat", "…"]
}
```

更新流程：读清单 → 版本比较 → 下载 → sha256 校验 → 覆盖 `~/.dsh/skills/<技能>`。详见 [docs/update.md](docs/update.md)。

## 数据溯源

技能里每个技能的 frontmatter 带 `source` / `verified` 元信息，说明技能结构来源（本项目原创）与最近核验方式，便于区分原创内容与第三方引用。示例中的城市、联系人、车次、视频均为通用示例。

## 隐私与安全

- 不含个人照片、聊天记录、联系人、手机号、位置、设备序列号；`tools/validate.mjs` 自动扫描。
- 只读优先；写入类操作先确认对象与内容。
- 支付、转账、登录验证码、公开内容（朋友圈/评论/发布视频）、给不确定的人发消息：交还用户。
- 详见 [docs/safety.md](docs/safety.md)。

## 贡献

1. 选平台与应用目录，新建 `<platform>-<app>-<action>/SKILL.md`（frontmatter：`name`、`description`、`whenToUse`）；
2. 写清页面地图、分步操作、验收判据、失败恢复、安全边界；
3. `node tools/validate.mjs` 通过、`node tools/publish-skills.mjs --version x.y.z` 生成发布包；
4. 提交 PR。分类规则见 [docs/categories.md](docs/categories.md)。

## English

Skill Hub — a cross-platform skill library for **DeepSeek Harness (dsh) / dsh-go**: currently Android phone automation (WeChat, Douyin, China Railway 12306, Alipay, Amap, Android system), with desktop support planned. Skills are organized as platform → app → action, each documenting the real UI map, step-by-step operations, verification criteria, failure recovery and safety boundaries. Install with `node tools/install.mjs install`. No personal data included. MIT licensed.

## License

MIT © 2026 lucky95270
