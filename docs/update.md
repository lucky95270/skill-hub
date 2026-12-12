# 更新机制

## 发布源（feed）

`feed/latest.json` 描述最新版本：

```json
{
  "name": "app-skills",
  "version": "1.3.0",
  "notes": "更新说明",
  "updatedAt": "2026-12-12T00:00:00.000Z",
  "url": "https://github.com/lucky95270/app-skills/releases/latest/download/app-skills-1.3.0.tar.gz",
  "sha256": "…",
  "skills": ["mobile-start", "mobile-control", "mobile-wechat", "..."]
}
```

Release 资产里同时附带 `latest.json`，所以更新源直接指向 Release：

`https://github.com/lucky95270/app-skills/releases/latest/download/latest.json`

（不要用 Raw 链接作默认更新源：Raw 有 CDN 缓存，新版本可能延迟生效。）

## 本地更新

```sh
node tools/install.mjs check     # { current, latest, newer }
node tools/install.mjs update    # 下载 → sha256 校验 → 覆盖 ~/.dsh/skills/<技能>
node tools/install.mjs list
```

## 自动更新

- 使用 dsh-go 插件「手机操控台 → 技能包」面板：可检查更新、立即更新、切换自动检查与更新源；
- 或用自己的定时任务：每 6 小时执行一次 `node tools/install.mjs update`。

## 发布新版本（维护者）

```sh
# 1. 修改技能与 CHANGELOG
node tools/publish-skills.mjs --version 1.4.0 --notes "新增 xxx"
node tools/validate.mjs
node tools/publish-skills.mjs --check
# 2. 提交并打标签（CI 会自动创建 Release，附带 latest.json 与压缩包）
git add -A && git commit -m "release: 1.4.0" && git push
git tag v1.4.0 && git push origin v1.4.0
```

> 约定：**每次改动都要提交到仓库**，发布版本一定要打 tag，否则自动更新源拿不到新版本。

## 版本号规则

`主版本.次版本.修订号`：新增技能 → 次版本 +1；修正技能内容 → 修订号 +1；结构/命名不兼容调整 → 主版本 +1。
