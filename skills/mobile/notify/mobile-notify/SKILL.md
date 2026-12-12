---
name: mobile-notify
description: 通知与未读管理：读通知栏、按 App 分组、清除已读、识别重要提醒，只读优先，不误清重要消息。
whenToUse: 用户要「看看有什么通知」「有没有重要消息」「把没用的通知清掉」或核对某 App 是否推送时使用。
description-en: Notifications and unread triage: read the shade, group by app, clear noise, surface important alerts, read-only first.
description-ru: Уведомления и непрочитанное: чтение шторки, группировка по приложениям, очистка шума и важные оповещения.
whenToUse-en: When the user wants to check notifications, find important alerts, or clear noise.
whenToUse-ru: Когда нужно проверить уведомления, найти важное или очистить шум.
platform: mobile
app: system
actions: [read, triage, clear]
tags: [notifications, unread, triage]
source: 本项目原创整理（按真实操控闭环设计）
verified: 2026-12 结构核验
---

# 通知与未读

通知栏是手机的「待办汇总」，但也是误操作高发区：清除会丢提醒，点开可能误触操作。

## 适用范围

- **对象**：通知中心、锁屏通知、各 App 未读红点。
- **环境**：Android 14+；`mcp__phone__key` 的 `notifications` 打开通知栏。
- **前置**：确认用户是要「读」还是「清」，两者风险不同。
- **成功**：读出通知的来源与摘要；或清除动作后通知列表确实减少。

## 页面地图

- **通知栏**：`key notifications` → 下拉展开；每条含 App 图标、标题、正文、时间。
- **通知分组**：同一 App 多条会折叠成一组，点组头展开。
- **锁屏**：亮屏即见，受隐私设置影响可能只显示「1 条通知」。
- **App 内未读**：微信会话红点、抖音消息红点、12306 订单提醒。

### 本机实测备注

- `mcp__phone__key notifications` 在部分 MIUI/Android 版本上会被系统拦截，通知栏不会展开；此时改用「屏幕顶部下拉」手势或在目标 App 内读未读红点，不要反复重试同一入口。

## 核心流程

1. **确认目的**：只读 / 找重要 / 清理，三选一。
2. **打开通知栏**：`mcp__phone__key notifications`，读屏列出条目。
3. **分组读取**：按 App 聚合，优先读「支付、出行、工作群、验证码」类。
4. **标记重要**：涉及验证码、行程变更、扣款、审批的条目单独列出。
5. **清理**：用户明确要清时，用「清除全部」或按 App 清除；**先说明会清掉什么**。
6. **验证**：再次展开通知栏，确认剩余条目；必要时进 App 核对未读红点。

## 验收标准

- 通知的来源、标题、时间可复述。
- 重要类（验证码/扣款/行程/审批）已单独提示，不被淹没。
- 清理后剩余通知符合预期，没有误清未读消息。

## 失败恢复

- 通知栏读不到（隐私模式/系统限制）→ 说明限制，改为逐 App 查未读。
- 通知太多 → 按 App 分组读，只看前 3 组。
- 误清通知 → 无法恢复，如实告知并建议去 App 内确认。

## 安全边界

- 验证码只在用户要求时读，且**不转发、不写日志**。
- 不点击通知里的按钮（可能直接触发支付/确认）。
- 不批量清除未知 App 的通知（可能是待办提醒）。

## 一句话示例

> 「看看今天有什么重要通知。」

```text
1. key notifications → 读分组
2. 筛出：银行扣款、行程提醒、工作群 @
3. 其他归为「营销/系统」一句话带过
4. 汇报：3 条重要 + 若干营销，未做任何点击
```

## 关联技能

- 总则：`mobile-control` ｜ 编排：`mobile-goal`
- 相邻：`mobile-note`、`mobile-wechat`
