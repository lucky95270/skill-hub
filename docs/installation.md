# 安装说明

## 环境要求

- Android 14+ 手机，已安装 **dsh-go**（DeepSeek Harness 手机 App，示例版本 1.8.x）
- dsh-go 中已开启「手机操控」，无障碍服务已授权
- 电脑或手机上可用 Node.js 18+（用于一键安装/更新；手动复制则不需要）

## 方式一：一键安装（推荐）

```sh
git clone https://github.com/lucky95270/app-skills.git
cd app-skills
node tools/install.mjs install
```

默认安装到 `~/.dsh/skills/`。自定义目录：

```sh
node tools/install.mjs install --dir /path/to/skills
```

安装器会下载 `feed/latest.json` 对应的发布包，校验 sha256 后把 `mobile-*` 技能复制到目标目录。

## 方式二：手动复制

```sh
mkdir -p ~/.dsh/skills
cp -r skills/mobile/start/mobile-start ~/.dsh/skills/
cp -r skills/mobile/control/mobile-control ~/.dsh/skills/
cp -r skills/mobile/wechat/mobile-wechat ~/.dsh/skills/
cp -r skills/mobile/douyin/mobile-douyin ~/.dsh/skills/
cp -r skills/mobile/rail12306/mobile-12306 ~/.dsh/skills/
cp -r skills/mobile/apps/mobile-apps ~/.dsh/skills/
```

dsh-go 会扫描 `~/.dsh/skills/*/SKILL.md`，文件变化后技能目录自动刷新，通常无需重启。

## 验证安装

```sh
node tools/install.mjs list
```

在 dsh-go 对话里问：「读一下当前屏幕，列出可点元素」。AI 应加载 `mobile-control` 并按读屏闭环执行。

## 更新

```sh
node tools/install.mjs check     # 查看是否有新版
node tools/install.mjs update    # 下载并覆盖安装
```

自动更新接入见 [update.md](update.md)。

## 卸载

```sh
node tools/install.mjs uninstall
```

只删除 `mobile-*` 技能，不影响其他技能。

## 常见问题

- **技能没出现**：确认文件位于 `~/.dsh/skills/<技能名>/SKILL.md`；在 dsh-go 里切换一次对话或重启 App。
- **AI 不按技能操作**：检查 `SKILL.md` frontmatter 的 `name` 与目录名是否一致（`tools/validate.mjs` 会查）。
- **手机没有响应**：确认 dsh-go 的「手机操控」已开启、无障碍服务在线；首次操作某个 App 会弹系统确认，选择「本次允许」。
