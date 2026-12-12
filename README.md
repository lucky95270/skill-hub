# dsh-go 手机操控技能包（Phone Skills for dsh-go）

> 一套面向 **DeepSeek Harness / dsh-go 手机 App** 的「精准手机操控」技能包：微信、抖音、铁路12306、支付宝、高德、系统设置等常见 App 的页面地图、操作路径、验证标准与安全边界。按「手机 → 应用 → 技能包」分类，支持自动更新。

- 维护者：[lucky95270](https://github.com/lucky95270)
- 适用环境：Android 14+，dsh-go App（1.8.x 示例），已开启无障碍与手机操控
- 许可：MIT

## 这是什么

dsh-go 可以把「打开 App、读屏、点击、输入、滚动、验证」这些动作交给 AI 执行。但要让 AI 做得准、不误触，需要把每个 App 的**真实界面结构、坑点和成功判据**写清楚。本仓库就是这套沉淀：

- 每个技能包一个目录，按类别归档（手机 / 微信 / 抖音 / 铁路12306 / 支付宝·高德·系统）
- 只写**可验证的操作事实**与**安全边界**，不包含任何个人照片、聊天内容、账号或位置信息
- 配套安装器与发布源（feed），支持检查更新、下载、校验、覆盖安装

## 功能特性

| 特性 | 说明 |
|---|---|
| 读屏闭环 | 读屏 → 认页 → 定位 → 执行 → 验证 → 退出，六步缺一不可 |
| 真实页面地图 | 每个 App 记录实测的元素名、按钮文案、页面层级 |
| 多步计划模板 | 可直接复用的 `run` JSON 计划（打开、搜索、长列表、滚动找元素） |
| 失败恢复矩阵 | 黑屏、0 元素、键盘遮挡、弹窗抢占、应用隐藏无障碍等处理顺序 |
| 身份核对 | 微信标题乱码时改用「更多信息 → 聊天信息」核对；避免发错人 |
| 安全边界 | 支付、登录、验证码、公开内容、给不确定的人发消息，一律交还用户 |
| 自动更新 | 发布源 `feed/latest.json` + sha256 校验；交付/插件可自动检查下载 |

## 目录结构

```text
skills/
└── phone/                          # 手机
    ├── start/                      # 从零开始（新手路径）
    │   └── mobile-start/
    ├── control/                    # 总则（读屏/定位/验证/安全）
    │   └── mobile-control/
    ├── wechat/                     # 微信
    │   └── mobile-wechat/
    ├── douyin/                     # 抖音
    │   └── mobile-douyin/
    ├── rail12306/                  # 铁路12306
    │   └── mobile-12306/
    └── apps/                       # 支付宝 / 高德 / 设置 / 系统能力
        └── mobile-apps/
feed/                               # 发布源（latest.json + 压缩包）
tools/                              # 安装器 / 发布器 / 校验器
docs/                               # 安装、分类、安全、更新说明
.github/workflows/                  # CI：校验、发布、每周体检
```

每个技能包目录内至少包含 `SKILL.md`（YAML frontmatter：`name`、`description`、`whenToUse`），可附带 `references/`、`scripts/` 等资源。

## 快速开始

### 方式一：一键安装 / 更新（推荐）

需要 Node.js 18+。

```sh
git clone https://github.com/lucky95270/dsh-go-phone-skills.git
cd dsh-go-phone-skills
node tools/install.mjs install      # 安装到 ~/.dsh/skills
node tools/install.mjs update       # 以后有新版时更新
node tools/install.mjs check        # 只检查版本
node tools/install.mjs list         # 看本地已装技能
```

自定义技能目录：`node tools/install.mjs install --dir /path/to/skills`。
自定义发布源：`--source https://example.com/latest.json`。

### 方式二：手动复制

把 `skills/phone/**/mobile-*` 目录复制到 `~/.dsh/skills/` 下即可。dsh-go 会扫描 `~/.dsh/skills/*/SKILL.md`，新增或改名后技能目录会自动刷新。

### 第一次用？从零开始

安装后对 AI 说「**从零开始**」或「我在第 1 关」，它会按 `mobile-start` 的验收标准带你一步步做，做完一关再进下一关。

### 让 AI 真正用起来

安装后，直接对 AI 说：

- 「看看微信有哪些未读」（只读）
- 「打开抖音，读当前视频的标题和点赞数」
- 「查明天北京到上海的车次，列前 5 个」
- 「读一下当前屏幕，列出可点元素」

AI 会加载 `mobile-control` 总则并叠加对应 App 技能。涉及支付、登录、发公开内容时，它会停下来交还给你。

## 技能列表

| 分类 | 技能名 | 覆盖能力 |
|---|---|---|
| 手机 · 新手 | `mobile-start` | 7 关学习路径：准备→读屏→发消息→读懂→核对→干活→安全，逐关验收 |
| 手机 · 总则 | `mobile-control` | 读屏/定位/多步计划/`run` 模板/弹窗矩阵/异常恢复/敏感边界/系统 intent |
| 手机 · 微信 | `mobile-wechat` | 页面地图、身份核对、发文字/表情/图片、读未读、群聊、搜索、朋友圈只读 |
| 手机 · 抖音 | `mobile-douyin` | 推荐流/搜索/视频页/评论区、点赞收藏、黑屏与键盘坑恢复 |
| 手机 · 铁路12306 | `mobile-12306` | 首页查询、选站/日期/筛选、车次票价余票读法、订单、买票到支付前 |
| 手机 · 其他 App | `mobile-apps` | 支付宝（账单/扫码/付款码）、高德（路线/导航）、设置、相机相册、系统 intent |

## 自动更新机制

发布源 `feed/latest.json` 描述最新版本：

```json
{
  "version": "1.1.0",
  "url": "https://raw.githubusercontent.com/lucky95270/dsh-go-phone-skills/main/feed/phone-skills-1.1.0.tar.gz",
  "sha256": "…",
  "skills": ["mobile-control", "mobile-wechat", "..."],
  "notes": "更新说明"
}
```

`tools/install.mjs update` 会：读取清单 → 版本比较 → 下载压缩包 → 校验 sha256 → 解压覆盖 `~/.dsh/skills/mobile-*`。dsh-go 的技能目录监听到文件变化后会自动重载，无需重启。

发布新版本：

```sh
node tools/publish.mjs --version 1.2.0 --notes "更新内容"
git add -A && git commit -m "release: 1.2.0" && git push
```

具体接入方式见 [docs/update.md](docs/update.md)。

## 安全与隐私

- **隐私**：仓库不包含个人照片、聊天记录、联系人、手机号、位置或设备序列号；示例中的城市、联系人、车次均为通用示例。
- **只读优先**：查询、读取、核对类操作不做写入；写入类操作先确认对象。
- **敏感操作交还用户**：支付、转账、红包、扫码、登录、验证码、删除、拉黑、发朋友圈/评论/发布视频、给不确定的人发消息、位置共享、语音视频通话。
- **不绕过确认**：手机系统的授权弹窗、应用内安全验证由用户处理。

详见 [docs/safety.md](docs/safety.md)。

## 贡献新技能

1. 在 `skills/phone/<app>/<skill-name>/SKILL.md` 新建技能，frontmatter 至少包含 `name`、`description`、`whenToUse`；
2. 内容写：页面地图、真实元素文案、步骤、验证判据、失败恢复、敏感边界；
3. 不含个人隐私信息（`tools/validate.mjs` 会扫描）；
4. 运行校验：

```sh
node tools/validate.mjs
```

5. 更新 `manifest.json` 与版本号，提交 PR。

## English

A category-based skill pack for **dsh-go / DeepSeek Harness** phone automation: WeChat, Douyin, China Railway 12306, Alipay, Amap and Android system abilities. Each skill documents the real UI map, reliable step-by-step operations, verification criteria, failure recovery and safety boundaries. Install with `node tools/install.mjs install`; update with `node tools/install.mjs update`. No personal data is included. MIT licensed.

## License

MIT © 2026 lucky95270
