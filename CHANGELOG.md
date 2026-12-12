# 更新日志

## 2.0.0

- **三语完整版**：README（英/中/俄）、docs/en·zh·ru 手册、技能 i18n 摘要、分类说明全部支持中文、美式英语、俄语
- **统一技能结构**：每个技能必备 `适用范围`、`核心流程`、`验收标准`、`失败恢复`、`安全边界`、`关联技能`
- **更精准的技能**：补页面地图/元素名/验收判据；wechat/douyin/12306/apps 增加「核心流程」速查
- **多平台架构**：`skills/mobile` 已上线，新增 `skills/web`、`skills/desktop` 预留；发布器与校验器支持任意平台前缀
- **manifest/feed 升级**：每个技能带平台、应用、动作、标签与三语描述；新增 `languages`、`count`、`platforms` 字段
- 新增 `CONTRIBUTING.md`、`SECURITY.md`、Issue 模板（技能请求/Bug）、PR 模板
- 文档重构为 `docs/{en,zh,ru}/README.md`（安装、格式、编写、安全、版本、路线图、贡献）

## 1.3.1

- 项目更名 **skill-hub**（技能中枢）：不再限定手机端，手机 / 网页 / 电脑统一归档
- 新增 `skills/web/` 平台预留与路线图条目
- 仓库存档为 `lucky95270/skill-hub`

## 1.3.0

- 项目更名为 **skill-hub**（跨平台技能库），仓库地址 `lucky95270/skill-hub`
- 目录改为按平台分层：`skills/mobile/...`，新增 `skills/desktop/` 预留桌面端
- 新增路线图：12306 购票/抢票、微信自动回复、电脑端技能等规划
- 技能 frontmatter 增加 `source` / `verified` 数据溯源信息
- 发布器更名为 `tools/publish-skills.mjs`，发行包更名 `skill-hub-<version>.tar.gz`

## 1.2.0

- 新增 `mobile-start`：从零开始的 7 关学习路径（准备/读屏/发消息/读懂/核对/干活/安全），逐关验收
- README 与分类文档加入「第一次用？从零开始」入口

## 1.1.2

- 技能内更新说明改为公开仓库流程；默认更新源使用 GitHub Release 资产

## 1.1.1

- 自动更新链路验证版本：发布源改为 GitHub Raw，安装器/插件可从远程检查、下载、校验并覆盖安装

## 1.1.0

- 新增 `mobile-apps` 技能：支付宝、高德地图、系统设置、相机相册、系统 intent
- 扩写 `mobile-control`：`run` 多步计划模板、弹窗矩阵、异常恢复、敏感操作矩阵、技能包自动更新章节
- 扩写 `mobile-wechat`：页面地图、身份核对（标题乱码替代路径）、发图片、群聊、搜索、朋友圈边界
- 扩写 `mobile-douyin`：搜索黑屏处理、评论区、个人页、消息页
- 扩写 `mobile-12306`：选站/日期/筛选、订单页、买票到支付前
- 仓库按「手机 → 应用 → 技能包」分类整理，加入安装器、发布源与校验工具

## 1.0.0

- 首个版本：`mobile-control`、`mobile-wechat`、`mobile-douyin`、`mobile-12306`
