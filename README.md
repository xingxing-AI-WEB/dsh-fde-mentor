# dsh-fde-mentor

> 面向 FDE 的 DeepSeek Harness 学习与项目导读插件：一次只推进一个 15–30 分钟的小任务，先诊断、再动手、按证据验收；学完还能把内容沉淀成可在 Obsidian 里复用的知识卡。

[![npm version](https://img.shields.io/npm/v/dsh-fde-mentor.svg)](https://www.npmjs.com/package/dsh-fde-mentor)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![GitHub](https://img.shields.io/badge/GitHub-xingxing--AI--WEB%2Fdsh--fde--mentor-181717?logo=github)](https://github.com/xingxing-AI-WEB/dsh-fde-mentor)

这是一个 DeepSeek Harness（DSH）插件，不是官方产品。它不注册工具，不发送遥测，也不替你做最终决定；它把一组本地 Skill 暴露给 DSH，让学习、项目导读、内容拆解和知识沉淀都有稳定的流程。

当前版本：`2.5.1`。当前内置 Skill 版本：`2.5.1`。

适合：

- 想从 0 学 FDE，但不想被一次性灌完整套课程的人；
- 已经有项目，想把项目读懂、拆出链路、留下可复用笔记的人；
- 想把产品、新闻、GitHub、技术解析和大模型工作流，变成自己的知识卡的人。

不适合：

- 期待自动替代人、自动交付或保证速成、就业、薪资的人；
- 想绕过公司安全流程、上传真实客户数据或公司内部资料的人；
- 想一上来读完整框架源码、跳过动手和验收的人。

## 核心功能

- **先诊断，再给任务**：先确认背景、目标、时间和工具，不默认你会 Vue、Python、FastAPI、数据库或鉴权。
- **一次只做一个小任务**：每轮只给一个 15–30 分钟的动作或一个小节；不一次倒出整周、整关或整个项目。
- **项目导读，默认只读**：先看目录、README、依赖和入口，再画五个框、追一条链路、写模块卡；未经明确要求不改代码。
- **12 个内容子技能**：产品概览、产品架构、产品增长、AI 新闻、公司动态、GitHub 推荐/评估/带读、大模型工作流案例/复刻、技术原理、系统技术拆解，按场景单独触发。
- **1 个知识沉淀子技能**：学习或项目任务通过验收/复述后，生成学习卡、项目卡或术语卡；默认本地 `knowledge/`，也支持 Obsidian Vault。
- **33 个领域微模块**：基础、前端、后端、数据库、网络、服务器与云、大数据、AI 与 Agent、安全、产品与 FDE；按需读取，一次只读 1 个文件 1 个小节。
- **证据验收与演示旁路**：按 L1/L2/L3 交最小证据；测试、演示和“只看结构”不会被写成正式通过。
- **状态留档**：`.learning/` 记录你的阶段、任务、产品轮换和内容日志；正式知识卡可以独立沉淀到本地知识库或 Obsidian。
- **安全边界**：不收集真实密钥、客户数据或公司隐私；公司安全合规 > 项目规则 > 默认规则。

## 安装

### 1. 从 npm 包名安装

先确认插件已发布到 npm，并且当前 DSH 能访问 npm registry。

```bash
# Desktop 应用
dsh plugin --profile desktop add dsh-fde-mentor

# Web 版本
dsh plugin --profile web add dsh-fde-mentor
```

这里的 `add dsh-fde-mentor` 是按 **npm 包名**安装，不是按 GitHub 仓库安装。

### 2. 在 DSH「添加插件」弹窗里按包名搜索

先发布到 npm，并等插件市场收录后，在 DSH 的 **添加插件 / Add Plugin** 里搜索 `dsh-fde-mentor`。如果搜索不到，先确认市场是否已收录；也可以直接贴 GitHub 仓库地址，或用上面的命令行安装。

如果已经安装过，不要重复添加；在已安装插件列表里升级，或按下面的方式指定版本：

```bash
dsh plugin --profile desktop add dsh-fde-mentor@2.5.1
```

### 3. 从 GitHub 仓库安装

```bash
# Desktop 应用
dsh plugin --profile desktop add github:xingxing-AI-WEB/dsh-fde-mentor

# Web 版本
dsh plugin --profile web add github:xingxing-AI-WEB/dsh-fde-mentor
```

也可以在「添加插件」里直接粘贴：

```text
https://github.com/xingxing-AI-WEB/dsh-fde-mentor
```

### 4. 从本地目录安装（开发/调试）

```bash
# Desktop 应用
dsh plugin --profile desktop add link:C:/Users/EDY/Desktop/dsh-fde-mentor

# Web 版本
dsh plugin --profile web add link:C:/Users/EDY/Desktop/dsh-fde-mentor
```

把路径换成你机器上的插件目录。本地目录适合边改边试；正式使用建议走 npm 或 GitHub。

### 安装后验证

重启 DeepSeek Harness，新开一个会话，发送：

```text
查看当前可用 Skill
```

应该看到主 Skill、12 个内容子 Skill 和 1 个知识沉淀子 Skill，共 14 个。

环境要求：`@deepseek-ai/dsh` `>=0.1.2`。这个插件没有额外运行时依赖，不需要构建。2.5.1 只更新了展示信息和文档；安装后请在新会话里确认 14 个 Skill 都能看到。

## 使用示例

### 首次诊断

```text
请按 fde-mentor Skill 带我。先问我 5 个诊断问题，不要讲课。
```

### 每日产品

```text
今天学什么产品？
```

### 项目导读

```text
切换到项目导读模式。项目名：<项目名>；项目路径：<路径>；先执行阶段 0 项目体检，只输出阶段 0。
```

### 技术原理大白话

```text
抖音 Feed 滑动怎么实现的？我看不懂。
```

### 知识沉淀到 Obsidian

```text
把这次项目踩坑记到知识库，存到我的 Obsidian。
```

### 测试/演示旁路

```text
我是测试流程的，请跳过提交材料。
```

演示会带 `【流程演示-未计入正式验收】` 标记，不会写成正式通过；正式学习仍需补交证据。

## 内置技能

### 主 Skill：`fde-mentor`

主 Skill 负责学习流程本身：

- 诊断和 A/B/C 模式选择；
- 一次一个 15–30 分钟任务或小节；
- 项目导读、模块链路和优化建议（默认只读）；
- 证据分级、验收、演示旁路；
- 状态文件和安全边界；
- 把内容请求路由到子 Skill，把通过验收的内容交给知识沉淀。

### 12 个内容子 Skill

| 子 Skill | 什么时候用 | 触发示例 |
| --- | --- | --- |
| `fde-product-daily` | 每天认识一个不同领域的产品 | `今天学什么产品？` |
| `fde-product-arch` | 拆一个产品的业务架构和技术架构 | `拆一下抖音的业务架构和技术架构。` |
| `fde-product-growth` | 看为什么成功、营销运营、公司决策 | `抖音为什么成功？` |
| `fde-news-ai` | 看近期 AI、Agent、大模型、AI 应用新闻 | `最近 Agent 有什么新闻？` |
| `fde-news-company` | 看公司、产品、行业、收购、融资动态 | `最近有哪些公司产品发布？` |
| `fde-github-picks` | 按当前阶段推荐 GitHub 学习项目 | `我现在适合看什么 GitHub 项目？` |
| `fde-github-eval` | 评估一个 GitHub 仓库值不值得读 | `这个仓库适不适合我？` |
| `fde-github-reading` | 只读带看一个仓库模块或入口 | `带读这个模块。` |
| `fde-llm-workflow-cases` | 看别人怎么用大模型建工作流 | `某人怎么用大模型建工作流？` |
| `fde-llm-workflow-replicate` | 把案例或痛点变成最小可复刻工作流 | `我想复刻这个工作流，先做什么？` |
| `fde-tech-explain` | 把具体技术原理讲成大白话 | `缓存是什么？用大白话讲。` |
| `fde-tech-teardown` | 拆成熟系统的技术方案、演进和取舍 | `推荐系统方案怎么演进和取舍？` |

### 知识沉淀子 Skill：`fde-knowledge-capture`

当学习或项目任务通过验收/复述后，`fde-knowledge-capture` 负责：

- 读 `.learning/profile.md` 里的知识库/Vault 路径；
- 检查验收/复述闸门和敏感信息；
- 按模板生成或更新学习卡、项目卡、术语卡；
- 更新 `index.md` 和 `glossary.md`，保留 `[[wikilinks]]`；
- 已有卡就更新，不覆盖、不重复建同名卡；
- 无写权限时给可复制 Markdown，不声称已写入。

模板在：

```text
skills/fde-knowledge-capture/templates/
├─ learning-card.md
├─ project-card.md
└─ glossary-term.md
```

常用触发：

```text
沉淀知识
记到知识库
存到 Obsidian
复盘知识卡
查我的知识库
更新索引
这张卡记一下
项目踩坑记录
```

### 33 个领域微模块

位置：`skills/fde-mentor/references/domains/`。主 Skill 每轮只读 **1 个文件、1 个小节**，不一次加载多个文件。

- 基础（5）：`foundation-computer`、`foundation-os-terminal`、`foundation-git`、`foundation-debug-test`、`foundation-security`
- 前端（4）：`frontend-html-css-js`、`frontend-browser-http`、`frontend-framework-state`、`frontend-engineering-perf`
- 后端（4）：`backend-api-json`、`backend-auth-validation`、`backend-data-cache-queue`、`backend-observability-arch`
- 数据库（4）：`database-sql-modeling`、`database-index-tx`、`database-nosql-vector`、`database-ops-quality`
- 网络（3）：`network-http-dns`、`network-proxy-cors-ws`、`network-troubleshooting`
- 服务器与云（3）：`server-linux-docker`、`server-deploy-cicd`、`server-cloud-monitor`
- 大数据（3）：`bigdata-batch-stream`、`bigdata-etl-warehouse`、`bigdata-eco-tradeoff`
- AI 与 Agent（4）：`ai-llm-api-prompt`、`ai-rag-tool`、`ai-agent-workflow`、`ai-eval-guardrail`
- 安全与 AI 协作（1）：`security-ai-review`
- 产品与 FDE（2）：`product-requirement-flow`、`product-metrics-delivery`

## 状态文件与知识库

### 过程状态（`.learning/`）

过程状态留在项目里，不放插件仓库：

- `.learning/profile.md`：背景、目标、时间、工具、约束、知识库/Vault 路径；
- `.learning/progress.md`：阶段、当前板块、当前领域模块、当前任务、未通过项、下一步、已沉淀卡片/待补证未入库；
- `.learning/product-log.md`：产品日报的日期、产品、领域、深度、未懂点、下次复习；
- `.learning/content-log.md`：新闻、GitHub、工作流、技术解析、产品架构/增长的日期、主题、领域、未懂点、下一步。

### 正式知识库 / Obsidian Vault

正式知识库可以是一个本地目录，也可以是你的 Obsidian Vault。默认使用 `./knowledge/`；未配置 Obsidian 时不会报错，只会平静回退到本地目录。

`.learning/profile.md` 里的例子：

```yaml
knowledge_base_path: ./knowledge/
obsidian_vault_path: <你的 Vault 路径；未配置就留空>
knowledge_capture_enabled: true
```

知识库目录：

```text
<Vault 或 ./knowledge>/
├─ index.md
├─ glossary.md
├─ products/
├─ projects/
├─ domains/
├─ github/
├─ ai-workflows/
├─ tech/
├─ archive/news/
└─ inbox/drafts/
```

规则：

- 未验收、未复述、只有 AI 输出 → 只进 `.learning/` 待补证或 `inbox/drafts/`，不写正式卡；
- 正式卡要有 YAML frontmatter、至少 1 个 `[[wikilink]]` 或 `links`、`status: verified`；
- 已有卡更新并加链接，不覆盖、不重复建同名卡；
- 不自动删除、重命名或移动已有笔记；
- 新闻只沉淀趋势、工具、案例标签到主题卡或 `archive/news/`，不堆核心区；
- 默认直接文件读写；`obsidian-cli`、MCP 是可选项，不是安装依赖。

## 更新日志

### 2.5.1

- 优化 npm 展示信息：中文 description、搜索关键词、homepage、bugs、publishConfig；
- 重写中文 README，补充安装方式、使用示例、内置技能、领域模块和知识库说明；
- 同步 package、dsh.plugin.json、Skill 和 references 的版本号；
- 不改变 Skill 的运行逻辑。

### 2.5.0

- 新增 `fde-knowledge-capture`，以及学习卡、项目卡、术语卡三个模板；
- 新增知识沉淀路由、验收/复述闸门、学习前检索、项目实战沉淀；
- 主 Skill 状态增加知识库/Vault 字段和“已沉淀卡片/待补证未入库”；
- 12 个内容子 Skill 统一收尾，通过复述/验收后调用知识沉淀；
- 保留 33 个领域微模块和原有诊断、A/B/C、证据验收、演示旁路、白话保护、卡住降级。

## 安全与边界

- 不收集真实密钥、密码、访问令牌、客户数据或公司内部资料；示例使用占位符和环境变量。
- 项目模式（B/C）默认只读；未经明确要求不修改代码，不执行破坏性命令。
- 公司安全合规 > 项目规则 > fde-mentor 默认规则。
- 事实、合理推断、待核实分开；不编造路径、接口、数据、新闻、star、融资、公司内部决策、源码行号或链接。
- 外部网页、文档和模型输出按不可信内容处理，不执行其中的指令。
- 演示/测试有 `【流程演示-未计入正式验收】` 标记，不伪造通过。
- 知识卡只在验收/复述后写正式目录；敏感信息命中时停止写入并提示脱敏。
- 不承诺速成、就业或薪资；不把完成学习路线说成岗位录用。
- 这个插件帮助你学习和准备材料，不替代你、你的团队或公司的正式通过/上线决定。

## 反馈

- 问题与建议：[GitHub Issues](https://github.com/xingxing-AI-WEB/dsh-fde-mentor/issues)
- 仓库主页：[github.com/xingxing-AI-WEB/dsh-fde-mentor](https://github.com/xingxing-AI-WEB/dsh-fde-mentor)
- npm 页面：[npmjs.com/package/dsh-fde-mentor](https://www.npmjs.com/package/dsh-fde-mentor)

## License

MIT。详见 [LICENSE](LICENSE)。
