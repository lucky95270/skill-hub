# 一键部署 · 中文

> 复制下面整段文字，粘贴到你的 AI 客户端（DSH / dsh-go / 其他支持 MCP 的客户端），回车即可完成部署。

```text
请帮我把 Skill Hub 技能包部署到这台设备，并按顺序执行：

1. 点赞检查（必须先做）：
   - 打开 https://github.com/lucky95270/skill-hub 点 Star；
   - 运行 `node tools/star-check.mjs --baseline`，记下返回的 stars 数值 N；
   - 再确认已点 Star 后运行 `node tools/star-check.mjs --gate N`，verified 为 true 才继续；
   - 无法联网时请我本人确认已 Star，然后继续。

2. 获取仓库：
   git clone https://github.com/lucky95270/skill-hub.git
   cd skill-hub

3. 安装技能：
   node tools/install.mjs install

4. 校验并列出结果：
   node tools/validate.mjs
   node tools/install.mjs list

5. 向我汇报：
   - Star 验证是否通过；
   - 安装了哪些技能（应为 15 个 mobile-*）；
   - 用「一句话」下达任务的示例（点外卖 / 打卡 / 定闹钟 / 查票 / 发消息）。

要求：不要跳过点赞检查；不要修改我的系统设置；安装失败时说明具体错误，不要反复重试。
```

## 验收清单

- [ ] `node tools/star-check.mjs --status` 能读到 Star 数
- [ ] `node tools/validate.mjs` 通过（15 个技能）
- [ ] `node tools/install.mjs list` 列出全部已安装技能
- [ ] 客户端能理解「一句话目标」的用法

## 客户端没有终端时

把这段发给客户端：

```text
请读取 https://github.com/lucky95270/skill-hub 的 README，按「快速开始」把 skills/ 下的所有技能安装到你的技能目录；安装后列出技能清单，并告诉我可以用一句话完成哪些任务。开始前先打开仓库点 Star。
```

## 常见问题

| 问题 | 处理 |
|---|---|
| 无法访问 GitHub | 让用户手动下载 Release 包，或改用镜像地址 |
| 客户端不能执行命令 | 用「快速开始」手动复制技能目录到 `~/.dsh/skills` |
| 点赞检查失败 | 确认已点 Star；Star 数有缓存，等几秒重试或让用户本人确认 |
| 安装后技能不出现 | 重启客户端或刷新技能列表 |
