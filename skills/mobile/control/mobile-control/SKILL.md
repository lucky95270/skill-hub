---
name: mobile-control
description: 手机精准操控总则与本机档案：读屏→定位→动作→验证→退出的完整闭环、run 多步计划模板、弹窗与异常恢复矩阵、敏感操作边界、系统 intent 快捷、以及扩展命令库的方法。适配 Android 14+ / dsh-go 1.8.x（示例）。
whenToUse: 需要用 mcp__phone__* 在手机上操作任何 App（打开、点击、输入、滚动、读页面、多步流程）时先读本技能；微信/抖音/铁路12306/支付宝等再叠加各自的专用技能。
source: 本项目原创整理（按应用真实界面结构编写）
verified: 2026-12 在 Android 14+ 设备上实机核验关键页面
description-en: Core operating loop for Android phone control: read the screen, locate an element, act, verify, recover; multi-step plans, popup and failure matrices, sensitive-action rules and system intents.
description-ru: Базовый цикл управления Android: чтение экрана, поиск элемента, действие, проверка, восстановление; планы из нескольких шагов, матрицы попапов и сбоев, правила чувствительных действий и системные intent.
whenToUse-en: Before any task that touches an Android app with the phone tools.
whenToUse-ru: Перед любой задачей с приложением Android через инструменты телефона.
platform: mobile
app: all
actions: [read, tap, type, scroll, verify]
tags: [core, accessibility, recovery]

---

# 手机精准操控（总则）


## 适用范围

- **对象**：任何需要操作 Android App 的任务（微信/抖音/12306/支付宝或任意 App）。
- **环境**：`mcp__phone__*` 工具可用，无障碍已开启。
- **前置**：先读一次屏幕，确认能拿到元素清单。
- **成功**：每一步动作后屏幕状态与预期一致；出现异常时能回到已知页面。

## 0. 环境档案（通用模板）

| 项 | 值 |
|---|---|
| 机型 | 示例 Android 设备（Android 14+） |
| 系统 | Android 14+ |
| 屏幕 | 按设备实际值（`wm size` / `wm density` 查看） |
| 操控链路 | `mcp__phone__*`，无障碍已开；`android_shell` 走 Shizuku，需用户自行开启 |
| App 包名 | 微信 `com.tencent.mm` · 抖音 `com.ss.android.ugc.aweme` · 铁路12306 `com.MobileTicket` · 支付宝 `com.eg.android.AlipayGphone` · 高德 `com.autonavi.minimap` · 设置 `com.android.settings` · 本 App `io.github.ccch1mneyyy.dsh_app` |

坐标兜底时用截图原始像素（`tap_xy` 的 observation 传最近一次屏幕号），不是逻辑 dp。

## 1. 操作闭环（六步，缺一不可）

```
读屏 → 认页 → 定位 → 执行 → 验证 → 退出
```

1. **读屏**：`screen`。先看应用名、页面标题、底部/顶部标签，判断“这是哪一层”。
2. **认页**：确认目标元素真的在当前页；不在就找入口（滚动/返回/搜索）。
3. **定位**：文字/描述精确匹配；重名用 `run` 的合取选择器（`{text, role, in, index}`）。
4. **执行**：单步用 `tap`/`type`/`scroll`/`key`；可预见的多步用 `run`。
5. **验证**：再读一次屏，看页面/气泡/列表/输入框是否真的变化。动作回执“已提交”不算完成。
6. **退出**：回到用户原来的页面或桌面；清掉半截输入/草稿；汇报证据。

## 2. 读屏要点

- 每次返回带屏幕号（`sN`），元素编号只在该屏有效；换屏必须重读。
- 歧义原文会加引号（如 `"张三 · 14:01 · 你好"`），按原文精确匹配。
- `+` 表示与上一屏相比新增/变化；`⚠` 是敏感/危险项（如“清空聊天记录”），默认不碰。
- 文本少或 0 元素 ≠ 安全：可能是受保护界面（黑屏/FLAG_SECURE），先按第 7 节处理，别盲点。
- 长列表用 `collect(screen, list)` 一次收全，比反复滚动省上下文。
- 需要看画面时 `screen(image:true)`；截图有可读控件树时 90 秒内有效，否则 30 秒，且每张图只做一次坐标手势。

## 3. 定位策略

1. 优先 `tap(text=...)` 精确文字；按钮/开关类文字常含状态（“未点赞，喜欢457，按钮”）。
2. 文字重名：用 `run` 的 `{text, role, in}` 合取，`in` 只能是唯一容器；仍重名时加 `index`。
3. 找不到时按顺序试：滚动 → 换同义关键词 → 看截图 → 返回重进 → `handoff`。
4. 不要用记忆坐标点击；页面布局会变，坐标只在同屏同状态下有效。

## 4. 多步计划（`run`）模板

可预见的连续动作一次计划完成，每步尽量带 `expect`；失败按最后屏改剩余步骤，不重试未知结果。

**模板 A：打开 App 并搜索**
```json
{"steps":[
 {"do":"open","app":"微信","expect":{"app":"com.tencent.mm"}},
 {"do":"tap","on":{"text":"搜索"},"expect":{"exists":{"text":"搜索本地或网络结果"}}},
 {"do":"type","text":"文件传输助手","on":{"text":"搜索本地或网络结果"}},
 {"do":"read"}
]}
```

**模板 B：按文字点进去再核对**
```json
{"steps":[
 {"do":"tap","on":{"text":"查询车票"},"expect":{"exists":{"text":"北京 <> 上海"}}},
 {"do":"read"}
]}
```

**模板 C：长列表收集**
```json
{"steps":[{"do":"collect","on":{"list":1},"max_pages":5},{"do":"read"}]}
```

**模板 D：滚动找元素**
```json
{"steps":[{"do":"scroll","dir":"down"},{"do":"read"}]}
```

## 5. 输入与键盘

- `type` 是**整框替换**，输入后看回读值；`submit:true` 会回车/发送——发送类操作先确认对象。
- 键盘弹出会遮底部按钮：先 `key back` 收键盘再点。
- 密码/验证码/支付框默认拒绝：直接 `handoff`，不要试。
- 清空输入：再 `type` 一个空字符串（微信实测可行）；离开前确认没有留下草稿。
- 中文输入法联想可能改变候选：输入后必须回读核对。

## 6. 弹窗矩阵

| 弹窗（真实文字） | 处理 |
|---|---|
| 「启动应用 · DSH Go 想要打开 X，是否允许？」 | 点「本次允许」；不要擅自「始终允许」 |
| 「请选择要使用的应用：微信 / 双开微信」 | 选「微信」，不勾“下次默认” |
| 权限请求（存储/相机/麦克风/通知） | 与任务相关才允许；否则交还用户 |
| 青少年模式 / 升级提示 / 广告 / 剪贴板弹窗 | 返回或关掉，回到目标页重试 |
| 网络安全/证书/流量提示 | 交还用户 |
| 应用内“正在加载/发送中”浮层 | 等 2 秒重读，别连点 |

## 7. 失败恢复

| 症状 | 处理 |
|---|---|
| 黑屏、截图全黑、0 元素 | `key back` 一两次回上一级；再 `home` 回桌面重进；持续则 `handoff` |
| 「当前应用隐藏了无障碍内容」 | 等 2 秒重读一次；连续两次仍不可读 → `handoff` |
| 点不动/无响应 | 读屏确认是否被弹窗遮挡；不连点 |
| 打开 App 后停在别的页面 | 用底部标签或返回回到首页 |
| 误触敏感按钮 | 立即停止，读屏确认副作用，交还用户，不自行撤销/补发/删除 |
| 手机资源被别的对话占用 | 隔 20 秒重试一次；仍失败就等用户或停止 |

## 8. 安全边界（必须确认或 handoff）

支付、转账、红包、收款码、扫码付款、输入密码/验证码、登录/实名核验、删除聊天/文件、拉黑/举报、发布公开内容（朋友圈/评论/发布视频）、给不确定的人发消息、位置共享、语音/视频通话、安装未知应用、改系统设置、授权无障碍/开发者选项。

规则：**能读不写，能确认不猜测，能交还不代做。**

## 9. 系统能力优先用 intent（能办就别点界面）

| 需求 | 调用 |
|---|---|
| 闹钟 | `intent(kind="alarm", hour, minute, days?, message?)` |
| 计时器 | `intent(kind="timer", seconds, message?)` |
| 日程 | `intent(kind="calendar", title, begin, end?, location?)` |
| 拨号 | `intent(kind="dial", number)` |
| 短信草稿 | `intent(kind="sms_draft", number?, text)`（只生成草稿不发送） |
| 分享文字 | `intent(kind="share", text, app?)` |
| 导航 | `intent(kind="navigate", destination | lat+lng, mode?)` |
| 设置页 | `intent(kind="settings", page)` |
| 通知/剪贴板/日历 | `notify` / `clipboard` / `calendar_list` |

## 10. 多 App 协同

- 跨 App 传文字：`clipboard(set)` → 目标 App 长按粘贴；或 `intent(share)`。
- 打开链接/深链：`open(url=...)`；确认落地页是目标内容再操作。
- 对照信息：先在一个 App 读完（collect），记下关键字段，再切另一个 App，不凭记忆猜。

## 11. 验收标准与汇报

- 成功证据三要素：**对象**（谁/哪一条）+ **动作**（发了/查到/改了）+ **证据**（页面文字、时间、状态、数量）。
- 汇报格式：`✅ 做了什么：…；证据：…；没做什么：…`。
- 失败也要给证据：卡在哪一页、看到什么文字、试过什么。
- 不要只说“已完成”；不要用“应该”“大概”。

## 12. 扩展命令库（越用越强）

操控台命令库：`~/.dsh/dsh-go/plugins/local-phone-deck/recipes.json`。每条命令结构：

```json
{"label":"命令名(≤8字)","hint":"一句说明","prompt":"给模型的完整指令（含【占位符】与验证要求）"}
```

新增 App 的步骤：先手动跑通一次 → 把“打开路径 + 页面文字 + 成功判据 + 坑”写进对应技能 → 把常用一键指令加进 recipes.json → 用检查器校验：

```sh
DSH_HOME=~/.dsh node ~/.dsh/skills/dsh-go-plugin/kit/bin/check.mjs ~/.dsh/dsh-go/plugins/local-phone-deck --load --app 1.8.2 --lang zh
```

## 13. 本机已知坑（务必记住）

1. 微信聊天标题在无障碍里是乱码（`obp`/`n0e`）——用「更多信息 → 聊天信息」页核对身份。
2. 微信输入框 a11y 名是 `bkk`；输入后右下才出现「发送」按钮。
3. 12306 车次数字被空格拆开（`G 1 2 3次列车`），读数要合并空格。
4. 抖音搜索输入页常黑屏/0 元素：`back` 两次回视频流再试。
5. 用 `open` 打开任何 App 都可能弹「启动应用」确认，点「本次允许」。
6. **DSH Go 自己的界面不可操作**（工具会拒绝），只能读屏。

## 14. 技能包自动更新

本仓库（dsh-go 手机操控技能包）发布在 GitHub，支持检查更新与自动下载：

- 发布源：`https://github.com/lucky95270/skill-hub/releases/latest/download/latest.json`
- 命令行（仓库内）：`node tools/install.mjs check` / `node tools/install.mjs update`
- 本机若装有 dsh-go「手机操控台」插件：打开「技能包」面板，可检查更新、立即更新、切换自动更新与更新源
- 更新流程：读取清单 → 版本比较 → 下载 tar.gz → sha256 校验 → 覆盖 `~/.dsh/skills/mobile-*` → 技能目录自动重载
- 更新源支持 `file://` 与 `https://`，可替换为镜像或私有发布源

## 关联技能

- 新手路径：`mobile-start`
- 具体 App：`mobile-wechat`、`mobile-douyin`、`mobile-12306`、`mobile-apps`
