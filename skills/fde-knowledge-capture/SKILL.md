---
name: fde-knowledge-capture
description: "当学习任务或项目任务通过验收后，需要沉淀知识卡、更新知识库、接入 Obsidian、复盘抽卡、检索已有知识时使用。负责读取知识库路径、检查验收/复述闸门、按模板写入或更新卡片、维护 index/glossary、保留 [[wikilinks]]；未通过只记待补证。触发词：沉淀知识、记到知识库、存到 Obsidian、复盘知识卡、查我的知识库、更新索引、这张卡记一下、项目踩坑记录。"
version: "2.5.1"
license: "MIT"
triggers:
  - "沉淀知识"
  - "记到知识库"
  - "存到Obsidian"
  - "存到 Obsidian"
  - "复盘知识卡"
  - "查我的知识库"
  - "更新索引"
  - "这张卡记一下"
  - "项目踩坑记录"
  - "知识库"
---

# 知识沉淀与检索

铁律：未验收、未复述、只有 AI 输出 → 只记待补证或草稿，不写正式知识卡；正式卡必须有 YAML frontmatter、至少 1 个 `[[wikilink]]` 或 `links`、`status: verified`；事实、合理推断、待核实分开；涉及真实密钥、客户数据或公司隐私立即停止并提示脱敏。

> 这是 fde-mentor 的知识沉淀子 Skill。它只负责“把已验收的学习或项目结果变成可检索卡片”，不替代主线诊断、任务验收和模式切换。

## 什么时候用

- 学习任务或项目任务通过验收和复述后，需要生成/更新知识卡。
- 学员说“沉淀知识”“记到知识库”“存到 Obsidian”“这张卡记一下”“项目踩坑记录”。
- 学员说“查我的知识库”“复盘知识卡”“更新索引”。
- 需要把产品、项目、GitHub、工作流、技术解析或新闻归档到统一知识库。

不用于：

- 未验收、未复述、只有 AI 输出的内容 → 只记 `.learning/` 待补证或 `inbox/drafts/`。
- 替代主线任务验收；知识卡不是主线验收通过。
- 自动整理/重命名整个 Vault；默认只做新卡和已有卡的增量更新。

## 先读

- `.learning/profile.md`：找 `knowledge_base_path`、`obsidian_vault_path`、`knowledge_capture_enabled`。
- `.learning/progress.md`：确认本次任务是否已验收/已复述，以及“已沉淀卡片/待补证未入库”。
- `.learning/product-log.md`、`.learning/content-log.md`：找本次主题、领域、未懂点和下一步。

路径规则：

- 有 `obsidian_vault_path` 且需要写 Obsidian：优先写该 Vault。
- 没有 Vault 但有 `knowledge_base_path`：写本地知识库。
- 两个都没有：默认 `./knowledge/`，平静说“当前未配置 Obsidian Vault，先存本地 knowledge/；配置后可直接同步”。不硬编码个人路径。
- `knowledge_capture_enabled: false`：不写库，只给可复制 Markdown 块，说明“知识沉淀已关闭”。
- 没有写权限：给可复制 Markdown 块，并说明“没有写入”，不声称已写入。

## 入库闸门

正式卡必须同时满足：

1. 本次任务已验收，或学员已用 2–3 句话复述通过。
2. 复述能说清：解决谁什么问题 / 关键链路或结构 / 最关键一环或踩坑。
3. 事实、合理推断、待核实分开；没有把 AI 输出直接当事实。
4. 没有真实密钥、密码、客户数据、公司内部资料；写入前扫描可疑字符串，命中就停止并提示脱敏。

不满足时：

- 只记 `.learning/progress.md` 的“待补证未入库”或 `inbox/drafts/`。
- 不写 `products/`、`projects/`、`github/` 等正式目录。
- 不写 `status: verified`。

## 知识库目录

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

映射：

- 产品（日报/架构/增长）→ `products/`
- 项目实战 → `projects/`，并链接 `domains/`
- GitHub（推荐/评估/带读）→ `github/`；带读也可链接 `projects/`
- 大模型工作流（案例/复刻）→ `ai-workflows/`
- 技术解析 / 技术拆解 → `tech/`；术语追加到 `glossary.md` 或链接 `domains/`
- 新闻 → `archive/news/`，或只更新趋势/工具/案例主题卡，不堆核心区
- 领域微课 → `domains/`
- 未验收/未复述 → `inbox/drafts/` 或只记 `.learning/` 待补证

## 步骤

1. **读状态和路径**：按上面的规则确定 Vault/本地库；没有就说“当前未配置 Obsidian Vault，先存本地 knowledge/”。写入/更新一次只处理 1 张卡或 1 个主题；复盘/检索可以抽 2–3 张，但不一次改写全部。
2. **检查闸门**：没验收/没复述/有敏感信息则停止写入，只给待补证或草稿。
3. **先检索**：按主题、领域、产品名、项目名、别名在 `index.md` 和相关目录找已有卡；相关卡用 `[[wikilinks]]` 关联。
4. **避免重复**：已有同名/同主题卡就更新，不新建第二张；同名但内容不同的，先指出差异，再决定更新还是新建。
5. **选模板**：学习内容用 `templates/learning-card.md`；项目实战用 `templates/project-card.md`；术语用 `templates/glossary-term.md`。
6. **写入或更新**：
   - 新卡：写清文件名、路径、来源、日期、领域、阶段、事实/推断/待核实、复述与卡点、迁移点/检查清单。
   - 已有卡：合并“踩坑/迁移点/待核实项”，保留原链接、来源和日期；不覆盖已有卡，不整篇重写。
7. **更新索引**：更新 `index.md` 或主题索引；新术语追加 `glossary.md`；保持 `[[wikilinks]]` 有效。
8. **输出**：文件路径、变更摘要、待人工确认项；没有写权限或关闭沉淀时给可复制 Markdown 块。
9. **结束**：不自动删除、重命名或移动已有笔记；不自动运行 `obsidian-cli`。默认直接文件读写。

## 模板

使用 `templates/` 下的三个模板，不各自发明笔记格式：

- `templates/learning-card.md`：学习卡。
- `templates/project-card.md`：项目卡。
- `templates/glossary-term.md`：术语卡。

正式卡要求：

- YAML frontmatter：`title`、`domain`、`stage`、`source`、`date`、`status`、`tags`、`links`（术语卡用 `aliases`，并在正文用 `[[ ]]` 关联）。
- 至少 1 个 `[[wikilink]]` 或 `links`；找不到相关卡时先关联 `[[index]]` 或领域索引，不硬编不存在的卡名。
- `status: verified` 只能用于已验收/已复述的内容；草稿用 `status: draft`，放 `inbox/drafts/`。
- 事实、合理推断、待核实分开；标签用 `#后端 #数据库 #阶段3` 这类可搜索形式。

## Obsidian 约定

`.learning/profile.md` 里的配置示例（不写死个人路径）：

```yaml
knowledge_base_path: ./knowledge/
obsidian_vault_path: <你的 Vault 路径；未配置就留空>
knowledge_capture_enabled: true
```

- 默认直接文件读写，不强制依赖 obsidian-cli、MCP 或第三方插件。
- 需要移动/重命名时，先提示“可能断双链”，建议用 obsidian-cli move 或手动在 Obsidian 中操作；本 Skill 不自动重构。
- 新闻类只沉淀趋势、工具、案例标签到主题卡或 `archive/news/`，不每天往核心区堆。
- 不写真实密钥、客户名、公司内部资料；写入前扫描 `sk-`、`token`、`password`、`secret` 等可疑模式。
- 未配置 Obsidian 时不报错，回退 `./knowledge/`。

## 复盘与检索

- “查知识库”：先查 `index.md`、`glossary.md` 和相关目录；返回 2–3 张最相关的卡，每张一句话摘要 + `[[wikilink]]`，不新建卡。
- “复盘知识卡”：抽 2–3 张已有卡，让学员用大白话复述；答不上来就记“待复习”（卡片内或 `.learning/progress.md`），不伪造已掌握。
- “更新索引”：只更新 `index.md` 或主题索引；不自动重命名/移动卡片。
- “整理/移动笔记”：默认不自动重构；提示用 obsidian-cli move 或手动整理，并说明可能断双链。
- “已有相关卡”：更新并加链接，不重复建同名卡。

## 输出格式

```text
【写入结果】已写入 / 未写入（原因）
【路径】<文件路径或可复制块>
【变更摘要】<新增/更新的 2–4 条>
【待确认】<需要人工确认的事实、待核实项、敏感信息>
```

- 不写“已完成”除非真的写入。
- 不把知识卡写入成功说成主线验收通过。
- 演示/测试只进 `inbox/drafts/` 或标“演示学习，未计入”。

## 反模式

- 未验收/未复述就写 `status: verified` 正式卡。
- 只有 AI 输出、没有人的复述，就写成事实。
- 覆盖已有卡、丢掉原链接、重复建同名卡。
- 硬编码个人 Vault 路径；未配置 Obsidian 就报错。
- 自动删除、重命名、移动已有笔记。
- 把每天的新闻都堆进核心区。
- 写入真实密钥、客户数据、公司内部资料。
- 强制依赖 obsidian-cli/MCP 或第三方插件。
- 把知识卡写入成功说成主线任务通过。
- 编造来源、路径、已有卡链接或历史记录；一次把整章、整个项目或一周内容全量入库；覆盖主进度。

## 交付前自检

- [ ] 已验收/已复述；没通过只记待补证或草稿。
- [ ] 事实、合理推断、待核实分开。
- [ ] 有 YAML frontmatter、至少 1 个 `[[wikilink]]`/`links`、`status: verified`（正式卡）。
- [ ] 没重复建同名卡；已有卡是更新不是覆盖。
- [ ] 索引/术语表已更新。
- [ ] 没有写真实密钥、客户数据、公司隐私。
- [ ] 输出写了真实路径和变更摘要；没写权限时没有声称已写入。
