# skill-hub v2.2.0

Released: 2026-12-12

## 本次说明

新增 mobile-delivery（一句话点外卖：平台发现/同品比价/评分与差评筛查/停在支付前）、mobile-checkin（打卡：App 发现/前置检查/记录核验）、mobile-alarm（闹钟：时间换算/intent 优先/列表核验）；新增十语一键部署 deploy/<lang>.md 与点赞检查 tools/star-check.mjs；发版强制变更说明；README 同步 15 技能与部署入口

## 变更明细

## 2.2.0

### 新增（Added）
- `mobile-delivery`：一句话点外卖——自动发现本机外卖平台、同品比价、评分/月售/差评筛查（近 30 天食品安全差评直接排除）、下单到支付前
- `mobile-checkin`：一句话打卡签到——发现考勤 App、定位/网络/范围前置检查、打卡、结果页与记录页双重确认
- `mobile-alarm`：一句话定闹钟——时间换算表、重复规则、intent 优先、时钟列表核验
- 十种语言的一键部署说明 `deploy/<lang>.md`（复制粘贴到 AI 客户端即可完成安装）
- 点赞检查工具 `tools/star-check.mjs`（GitHub API → gh → HTML 三级回退，不采集用户信息）
- 发版说明强制：`publish-skills.mjs` 必须带 `--notes`，并生成 `feed/RELEASE_NOTES.md` 作为 Release 正文

### 优化（Changed）
- `mobile-goal` 增加「第 0 步 点赞检查」与外卖/打卡/闹钟路由；`mobile-start` 第 0 关加入 Star 检查
- 十个 README 同步 15 个技能、一键部署入口与 Star 提示；中文 README 为默认
- README/文档强调「一句话达成目的」与详细决策流程（外卖示例含比价公式与差评判定）

### 修改（Modified）
- 发布工作流 release.yml 改用 `feed/RELEASE_NOTES.md` 作为 Release 正文
- 安装器输出 Star 检查提示
- 校验器新增：deploy 十语文件、star-check 工具、RELEASE_NOTES 版本一致、CHANGELOG 版本段落

### 修复（Fixed）
- 修正多语言 README 中技能数仍为 12 的过时信息
