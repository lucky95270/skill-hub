# 更新机制

## 发布源（feed）

`feed/latest.json` 描述最新版本：

```json
{
  "name": "dsh-go-phone-skills",
  "version": "1.1.0",
  "notes": "更新说明",
  "updatedAt": "2026-12-12T00:00:00.000Z",
  "url": "https://raw.githubusercontent.com/lucky95270/dsh-go-phone-skills/main/feed/phone-skills-1.1.0.tar.gz",
  "sha256": "…",
  "skills": ["mobile-control", "mobile-wechat", "mobile-douyin", "mobile-12306", "mobile-apps"]
}
```

`url` 支持 `https://` 与 `file://`。安装器（`tools/install.mjs`）和 dsh-go 插件都可以读取它。

## 本地更新

```sh
node tools/install.mjs check     # { current, latest, newer }
node tools/install.mjs update    # 下载 → sha256 校验 → 解压覆盖 ~/.dsh/skills/mobile-*
node tools/install.mjs list
```

## 自动更新（dsh-go 插件）

配套插件「手机操控台 → 技能包」面板提供：

- 显示已安装版本 / 发布源版本 / 自动开关 / 上次检查
- 检查更新、立即更新、重装本地版
- 修改更新源（`file://` 或 `https://`）
- 自动检查：引擎启动后 20 秒检查一次，运行中每 15 分钟判断是否到期（默认 6 小时）；发现新版自动下载、校验、覆盖安装

也可以命令行维护：

```sh
node ~/.dsh/mobile-skillpack/update.mjs status
node ~/.dsh/mobile-skillpack/update.mjs source https://github.com/lucky95270/dsh-go-phone-skills/releases/latest/download/latest.json
```

## 发布新版本（维护者）

```sh
# 1. 修改技能与 CHANGELOG
# 2. 生成发布包并更新 feed/latest.json、manifest.json
node tools/publish.mjs --version 1.2.0 --notes "新增 xxx"
# 3. 校验
node tools/validate.mjs
node tools/publish.mjs --check
# 4. 提交推送（GitHub Actions 会再跑一次校验）
git add -A && git commit -m "release: 1.2.0" && git push
```

GitHub Actions：

- `validate.yml`：push / PR 时校验结构、frontmatter、隐私与 feed 一致性
- `release.yml`：推送 `v*` 标签时创建 Release 并附带 `feed` 产物
- `weekly.yml`：每周一 03:00 UTC 体检（校验 + feed 一致性）

## 版本号规则

`主版本.次版本.修订号`：新增技能 → 次版本 +1；修正技能内容 → 修订号 +1；分类/结构不兼容调整 → 主版本 +1。
