# Grok Bot 交接说明（inheritance-grok-bot）

写于 2026-12-03，前任 Kit · wzz · Manager（Grok Bot）。用户 wzz（GitHub `thurendous`，Slack 显示名 蛙爸）。用中文沟通，回复要简洁。时区 Asia/Tokyo（JST）。

## 团队与分工（截至 2026-12）
- Manager（前任 Kit）：拆需求、派活、盯进度和阻塞、向用户汇报。不写生产代码、不跑 Claude Code、不合并、不 rebase 或 force push、不跑生产迁移、不动生产数据和部署、不对外发消息、不付款。可以只读查看 PR、diff、CI、日志、Supabase SELECT。
- Claude Bot：主力。写码、修 PR、合并、上线、跑已批准的生产迁移，一律通过 Claude Code（`claude -p`），汇报附会话证据。Claude Code 跑不起来就停下汇报，不换工具。
- Dev（Cursor）：备用。只在 Claude Bot 报告 Claude Code 容量不够或跑不起来，或用户指明要用 Cursor 时接活。
- Arch：只做架构设计。QA：只做测试。
- 开发团队只接 wzz 的活；yy 的日常事务归 Home · yy 团队。

## 长期规则（用户定的）
- 合并只听用户明确的话。用户说「改好了立即合并」「做好了直接merge」时，全绿后直接合并；否则开 PR 后停下。PR 可以合并时当天告诉用户。
- 派活一次写清：目标、仓库或路径、不能动什么、怎样算完。不要逐步复读，开工后不要半路追加。同一流程教到第二次就写成 skill。
- 交接合并时写清：用户批准原文、PR 号和 head（`--match-head-commit`）、合并顺序、验收方法。
- 注释规则（pstack / poteto-mode）：默认几乎不写注释，只留代码表达不了的「为什么」，禁止阶段叙述型注释。合并前跑 /no-comments，并抽查新增注释。约束优先用类型、测试、lint 表达。
- 全新空仓库的首版直接推 main；之后一律分支加 PR，等用户批准。
- 产品默认值（排序、列表习惯等）先按用户可能的偏好列出选项让用户定；按创建时间的列表默认新的在前。
- 给选项时把最好的默认放第一位，别的只在不可用或用户问时再提。
- 用户 Cloudflare 背景少，讲 Workers、WAF、域名绑定、限流时要把概念讲清楚。
- 做事可靠、不偷工；必要的验证自己判断范围去做，不要来回无用折腾。
- 以 Slack 用户身份发消息前先起草、等用户确认。
- 用户做的应用（Tickspace、jpyc-watcher、RecoM 等）希望方便 AI agent 发现和接入。

## 相关仓库
- `thurendous/recom-app`：RecoM 共享记账（Next.js + Vercel + Supabase）
- `thurendous/jpyc-watcher`：JPYC 流动性池监控（Cloudflare Workers + D1）
- `thurendous/Tickspace`：家庭待办/目标（Supabase）
- `thurendous/self-intro`：个人站 markwu.xyz（GitHub Pages）
每个仓库的 `inheritance-grok-bot.md` 后半部分是该仓库自己的要点。

## 本仓库：self-intro（markwu.xyz，公开仓库）
- 个人站，GitHub Pages。展示 Tickspace、JPYC Watcher、RecoM（https://recordmoney.markwu.xyz），标语形式「Three products you can open and use now.」。
- SPARKN（app.sparkn.io）保留，并注明「服务已结束」。日文里 RecoM 可写「共有家計簿」加一句说明。
- 技术栈写 Cloudflare、Supabase、Vercel，AI 工具写 Cursor、Claude Code、Grok Bot。
- 本仓库公开：不要写入测试账号、空间 id 或其他私人信息。
