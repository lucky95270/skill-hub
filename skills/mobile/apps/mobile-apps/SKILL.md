---
name: mobile-apps
description: 支付宝、高德地图、系统设置、相机/相册、日历/闹钟/短信/分享/剪贴板等系统能力的手机操控手册：入口、只读读法、系统 intent 优先、隐私与支付边界。适配 Android 14+ / dsh-go 1.8.x（示例）。
whenToUse: 要在手机上与微信/抖音/12306 之外的 App（支付宝、高德、设置、相机、日历等）或系统能力（闹钟、拨号、短信草稿、分享、导航）交互时使用；支付、改系统设置、拍照外发按边界交还用户。
source: 本项目原创整理（按应用真实界面结构编写）
verified: 2026-12 在 Android 14+ 设备上实机核验关键页面
---

# 其他 App 与系统能力

先读 `mobile-control` 总则；本技能只补各 App 的入口与边界。

## 1. 支付宝 `com.eg.android.AlipayGphone`

| 目标 | 路径 | 边界 |
|---|---|---|
| 查账单 | 首页「账单」→ 读最近记录（时间/商户/金额） | 只读 |
| 扫一扫 | 首页「扫一扫」→ 停在该页 | 不扫码支付，打开后交还用户 |
| 付款码 | 首页「付款码」 | 只展示，不截图外传，用完返回 |
| 余额/余额宝 | 首页对应卡片 | 只读，不转入转出 |
| 转账/收款/理财买入卖出 | — | **handoff**，不代操作 |

验证：读到账单行/余额数字才算成功；任何输入支付密码的界面立即停。

## 2. 高德地图 `com.autonavi.minimap`

| 目标 | 路径 | 边界 |
|---|---|---|
| 查路线 | 首页搜索框输入目的地 → 选「驾车/公交/步行」→ 读预计时间与距离 | 只读 |
| 开始导航 | 路线页「开始导航」 | 先交还用户确认 |
| 查地点 | 搜索 → 结果列表读名称/地址/评分 | 只读 |
| 打车/买票 | — | 涉及支付，handoff |

可优先用 `intent(kind="navigate", destination, mode)` 直接打开系统导航。

## 3. 系统设置 `com.android.settings`

| 目标 | 路径 | 边界 |
|---|---|---|
| 电量/存储/系统版本 | 设置 → 电池 / 存储 / 关于手机 | 只读 |
| WiFi/蓝牙状态 | 设置首页或对应页 | 只读；改开关需确认 |
| 应用管理/权限 | 设置 → 应用 | 只读；卸载/清数据 handoff |
| 无障碍/开发者选项 | — | 不碰 |

可用 `intent(kind="settings", page="wifi|bluetooth|...")` 直接打开对应页。

## 4. 相机 / 相册

- 相机 `com.android.camera`（Xiaomi / 原生）或 `com.android.MediaCenter`；拍照/录像会产生文件，先确认用途。
- 相册读取照片属于隐私：只读用户指定的内容，不外发、不删除。
- 拍照后如需发送，回到目标 App 走发送流程并确认对象。

## 5. 系统能力（优先 intent，别点界面）

| 需求 | 调用 |
|---|---|
| 闹钟 | `intent(kind="alarm", hour, minute, days?, message?)` |
| 计时器 | `intent(kind="timer", seconds, message?)` |
| 日程 | `intent(kind="calendar", title, begin, end?, location?)` |
| 拨号 | `intent(kind="dial", number)` |
| 短信草稿 | `intent(kind="sms_draft", number?, text)` |
| 分享 | `intent(kind="share", text, app?)` |
| 导航 | `intent(kind="navigate", destination|lat+lng, mode?)` |
| 剪贴板 | `clipboard(set=...)` / `clipboard(get:true)`（仅前台可读） |
| 通知 | `notify(title, text)` |
| 日历读取 | `calendar_list(start_date, end_date)` |

## 6. 通用 App 打开与查找

1. `open(app="名称或包名")`；`apps(query=...)` 查包名。
2. 读屏找入口；找不到就滚动或搜索框输入。
3. 需要连续多步用 `run`，每步带 `expect`。
4. 找不到目标页 → 返回重进或 handoff，不乱点。

## 7. 隐私与安全边界

- 不翻看与任务无关的相册/聊天/账单；只取用户点名要的内容。
- 不截图/外发含证件、银行卡、验证码、家庭住址的页面。
- 支付、转账、授权、改系统设置、卸载 App：一律交还用户。
- 系统设置里的“无障碍/开发者选项/未知来源安装”不碰。

## 8. 验证与扩展

- 每个动作后读屏确认目标页/字段出现。
- 新 App 的入口与坑写回本技能；常用一键指令加进操控台 `recipes.json`。
