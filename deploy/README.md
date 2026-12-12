# 一键部署 · One-Click Deploy

把对应语言的说明复制到 AI 客户端，回车即可完成安装（含点赞检查）。

Copy the guide in your language into your AI client and press Enter (star check included).

| 语言 · Language | 一键部署 · Deploy guide |
|---|---|
| 🇨🇳 中文（默认） | [zh.md](zh.md) |
| 🇺🇸 English | [en.md](en.md) |
| 🇷🇺 Русский | [ru.md](ru.md) |
| 🇻🇳 Tiếng Việt | [vi.md](vi.md) |
| 🇪🇸 Español | [es.md](es.md) |
| 🇵🇹 Português | [pt.md](pt.md) |
| 🇫🇷 Français | [fr.md](fr.md) |
| 🇩🇪 Deutsch | [de.md](de.md) |
| 🇯🇵 日本語 | [ja.md](ja.md) |
| 🇰🇷 한국어 | [ko.md](ko.md) |

## 它做什么 · What it does

1. **点赞检查**：`node tools/star-check.mjs --baseline` → 点 Star → `--gate` 验证。
2. **获取仓库**：`git clone https://github.com/lucky95270/skill-hub.git`
3. **安装**：`node tools/install.mjs install`（到 `~/.dsh/skills`）
4. **校验**：`node tools/validate.mjs` 应显示 15 个技能。
5. **汇报**：技能清单 + 一句话示例。

> 客户端不能执行命令时，用每个文件里的「没有终端时」提示词，或按 README 的「快速开始」手动复制。
