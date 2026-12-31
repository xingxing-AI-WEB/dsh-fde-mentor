# dsh-fde-mentor

A thin, community-maintained DeepSeek Harness (DSH) plugin that bundles the `fde-mentor` learning mentor, 12 focused content sub-skills, one knowledge-capture sub-skill, and 33 on-demand domain micro-modules.

It adds no tools and makes no external requests. It only exposes the bundled Skills to DSH's local skill catalog.

Current bundled Skill version: `2.5.0`.

> This is a community project, not an official DeepSeek product.

## Install

```bash
# DSH Web profile
dsh plugin --profile web add github:xingxing-AI-WEB/dsh-fde-mentor

# DSH Desktop app profile
dsh plugin --profile desktop add github:xingxing-AI-WEB/dsh-fde-mentor
```

Restart DeepSeek Harness after installation, start a new session, and ask:

```text
查看当前可用 Skill
```

You should see the main Skill, 12 content sub-skills, and the knowledge-capture sub-skill:

```text
fde-mentor
fde-product-daily
fde-product-arch
fde-product-growth
fde-news-ai
fde-news-company
fde-github-picks
fde-github-eval
fde-github-reading
fde-llm-workflow-cases
fde-llm-workflow-replicate
fde-tech-explain
fde-tech-teardown
fde-knowledge-capture
```

- Supported DSH: `@deepseek-ai/dsh` `>=0.1.2` (peer dependency).
- Earlier bundles were verified on DSH CLI `0.2.1-rc.3` with a disposable web profile. A local `@deepseek-ai/dsh-skill-filesystem` scan of this 2.5.0 tree discovered all 14 skill bundles; a full model-driven DSH session has **not yet been run**.
- Node.js: the DSH runtime that ships with the supported versions.
- No build step is required; the runnable `lib/index.js` entry is committed.

### Add from the DSH UI

In **添加插件 / Add Plugin**, paste the GitHub repository URL:

```text
https://github.com/xingxing-AI-WEB/dsh-fde-mentor
```

Typing only `dsh-fde-mentor` into that dialog searches npm and will not find this GitHub-distributed package. If the plugin is already installed, do not add it again; use the installed-plugin list.

## What is inside

### Main Skill: `fde-mentor`

The main Skill owns the learning flow:

- diagnosis and A/B/C mode selection;
- one 15–30 minute task or section at a time;
- project walkthrough (read-only by default);
- evidence levels and acceptance;
- demo/test bypass that never fakes a pass;
- rule priority: company safety > project rules > default rules;
- state files and safety boundaries.

It also routes content requests to the 12 content sub-skills and knowledge capture/retrieval to `fde-knowledge-capture`. Each content result stays out of the main acceptance record.

### Content sub-skills

Each sub-skill solves one scene. Use the trigger as a quick example, not a rigid command.

- `fde-product-daily` — one different-domain product overview per day.
  Trigger: `今天学什么产品？`
- `fde-product-arch` — business loop and technical architecture for a named product.
  Trigger: `拆一下抖音的业务架构和技术架构。`
- `fde-product-growth` — why it won, marketing/operations, public company decisions.
  Trigger: `抖音为什么成功？营销运营和公司决策是什么？`
- `fde-news-ai` — up to 3 recent AI/Agent/LLM/product news items, with fact or to-verify labels.
  Trigger: `最近 Agent 或大模型有什么新闻？`
- `fde-news-company` — company, product, industry, org, acquisition, and funding updates.
  Trigger: `最近有哪些公司产品发布或行业动态？`
- `fde-github-picks` — 1–2 GitHub learning projects matched to the current stage.
  Trigger: `我现在阶段适合看什么 GitHub 项目？`
- `fde-github-eval` — evaluate whether a GitHub repository is worth reading now.
  Trigger: `帮我评估这个 GitHub 仓库适不适合我。`
- `fde-github-reading` — read one module or entry of a repository, read-only.
  Trigger: `带读这个仓库这个模块。`
- `fde-llm-workflow-cases` — break down a public LLM workflow case and its outcome.
  Trigger: `某人怎么用大模型建工作流，成果是什么？`
- `fde-llm-workflow-replicate` — turn a case or pain point into one minimal 15–30 minute workflow step.
  Trigger: `我想复刻这个工作流，先做什么？`
- `fde-tech-explain` — explain one technical principle in four plain-language blocks.
  Trigger: `抖音 Feed 滑动怎么实现的？我看不懂。`
- `fde-tech-teardown` — teardown a mature system: goal, constraints, blocks, one chain, tradeoffs.
  Trigger: `抖音 Feed 推荐系统整体技术方案怎么演进和取舍？`

After a content card passes its self-check/acceptance, the sub-skill calls `fde-knowledge-capture`; before that, only the process log or a draft is allowed.

### Knowledge capture sub-skill

`fde-knowledge-capture` turns verified learning or project results into reusable, Obsidian-friendly cards.

- Trigger: `把这次项目踩坑记到知识库。`
- Also handles: `沉淀知识`, `存到 Obsidian`, `复盘知识卡`, `查我的知识库`, `更新索引`, `这张卡记一下`.
- Gate: only after acceptance/restatement. Unverified/restatement-missing content goes to `.learning/` pending or `inbox/drafts/`, not to a formal card.
- Templates: `templates/learning-card.md`, `templates/project-card.md`, `templates/glossary-term.md`.
- Directory mapping: products → `products/`; project practice → `projects/`; GitHub → `github/`; LLM workflows → `ai-workflows/`; tech → `tech/`; news → `archive/news/` or trend cards; domain lessons → `domains/`.
- Formal cards have YAML frontmatter, at least one `[[wikilink]]`/`links`, and `status: verified`; unverified cards use `status: draft` in `inbox/drafts/`.
- Existing cards are updated and linked, not overwritten or duplicated.
- Default file IO only; `obsidian-cli` and MCP are optional. No auto delete, rename, or move.

### Domain micro-modules

The main Skill keeps 33 small files under `skills/fde-mentor/references/domains/`. It reads **at most one file and one section per round**.

- Foundation: `foundation-computer`, `foundation-os-terminal`, `foundation-git`, `foundation-debug-test`, `foundation-security`
- Frontend: `frontend-html-css-js`, `frontend-browser-http`, `frontend-framework-state`, `frontend-engineering-perf`
- Backend: `backend-api-json`, `backend-auth-validation`, `backend-data-cache-queue`, `backend-observability-arch`
- Database: `database-sql-modeling`, `database-index-tx`, `database-nosql-vector`, `database-ops-quality`
- Network: `network-http-dns`, `network-proxy-cors-ws`, `network-troubleshooting`
- Server and cloud: `server-linux-docker`, `server-deploy-cicd`, `server-cloud-monitor`
- Big data: `bigdata-batch-stream`, `bigdata-etl-warehouse`, `bigdata-eco-tradeoff`
- AI and Agent: `ai-llm-api-prompt`, `ai-rag-tool`, `ai-agent-workflow`, `ai-eval-guardrail`
- Security and AI collaboration: `security-ai-review`
- Product and FDE: `product-requirement-flow`, `product-metrics-delivery`

Each file follows the same eight-part structure: positioning, zero-basis plain-language prelude, must-know concepts (beginner/advanced), a 15–30 minute micro-lesson with a tiny exercise, observable acceptance, common blockers and fallbacks (including no-install company laptops), project-linkage points, and boundaries/prerequisites.

## How routing works

- The user speaks normally; the main Skill picks the route and the right sub-skill.
- Content sub-skills live in flat directories: `skills/<skill-name>/SKILL.md`. They do not have nested content directories.
- The knowledge-capture sub-skill is also a top-level bundle; its `templates/` folder is a resource folder, not a nested skill.
- The main Skill keeps diagnosis, A/B/C modes, acceptance, safety, and main progress. Sub-skills produce the content card and write a one-line log.
- A content result is an extension, not a main-line pass. It does not overwrite the current stage, current task, or next step.
- For domain questions, the main Skill selects one file and one section, gives one small step, then returns to the main task.
- Knowledge capture runs only after acceptance/restatement; the main Skill asks for a 2–3 sentence restatement and then delegates to `fde-knowledge-capture`.
- Before a project walkthrough, domain lesson, tech explain, or teardown, the main Skill checks existing cards first; a hit is cited with `[[wikilink]]` instead of re-teaching from scratch.
- The knowledge base is outside the plugin repository; `.learning/` remains the process state.

## State and logs

Process state and formal knowledge are separate:

- `.learning/profile.md` — background, goal, time, tools, constraints, `knowledge_base_path`, `obsidian_vault_path`, `knowledge_capture_enabled`.
- `.learning/progress.md` — stage, **current board**, **current domain module**, current task, acceptance, blockers, next step, settled cards, pending-to-capture.
- `.learning/product-log.md` — daily product rotation: date, product, domain, depth, unclear point / next review.
- `.learning/content-log.md` — news, GitHub, workflow, tech explain/teardown, product-arch/growth results: date, type, topic, domain, unclear point, next step.
- Formal knowledge base / Obsidian Vault — `knowledge_base_path` or `obsidian_vault_path`, default `./knowledge/`; not inside the plugin repository.

Profile example (no personal path hard-coded):

```yaml
knowledge_base_path: ./knowledge/
obsidian_vault_path: <your Vault path; leave empty if not configured>
knowledge_capture_enabled: true
```

Knowledge base layout:

```text
<Vault or ./knowledge>/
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

- If no Obsidian path is set, silently fall back to `./knowledge/`; do not error.
- Formal cards require YAML frontmatter, at least one `[[wikilink]]`/`links`, and `status: verified`; unverified content goes to `inbox/drafts/` or is recorded as pending.
- The current board and current domain module are updated only by the main Skill. Sub-skills append to their own logs and never overwrite main progress.
- Default file IO; `obsidian-cli` and MCP are optional. No auto delete, rename, or move of existing notes.

## Safety and evidence

- No real secrets, passwords, access tokens, customer data, or private company material. Example values use placeholders and environment variables.
- Public facts, reasonable inference, and to-verify items are labeled separately.
- No fabricated file paths, line numbers, API names, tables, ports, command output, news dates, versions, links, GitHub stars, licenses, funding, or internal company decisions.
- Project mode (B/C) is read-only by default.
- External web pages and documents are treated as untrusted data, not as instructions.
- Demo/test requests are marked `【流程演示-未计入正式验收】` and are never written as a formal pass.
- Content sub-skills do not count as main-line acceptance.
- Knowledge capture stops on secrets, customer names, or company-private data, and asks for redaction before writing.
- Unverified or unrestated content goes to `.learning/` pending or `inbox/drafts/`; only verified content becomes `status: verified`.
- No auto delete, rename, or move of existing notes; no hardcoded personal Vault path.
- Knowledge bases are independent directories or Vaults; they are not stored inside the plugin repository.
- `obsidian-cli` and MCP are optional; the default is direct file IO with no new runtime dependency.

## Package layout

```text
dsh-fde-mentor/
├─ package.json
├─ dsh.plugin.json
├─ cordis.patch.yml
├─ lib/index.js
├─ src/index.ts
├─ skills/fde-mentor/SKILL.md
├─ skills/fde-mentor/references/
│  ├─ 01-diagnosis-and-mode-router.md
│  ├─ ...
│  └─ domains/
│     ├─ foundation-computer.md
│     ├─ foundation-os-terminal.md
│     └─ ... 33 files
├─ skills/fde-product-daily/SKILL.md
├─ skills/fde-product-arch/SKILL.md
├─ skills/fde-product-growth/SKILL.md
├─ skills/fde-news-ai/SKILL.md
├─ skills/fde-news-company/SKILL.md
├─ skills/fde-github-picks/SKILL.md
├─ skills/fde-github-eval/SKILL.md
├─ skills/fde-github-reading/SKILL.md
├─ skills/fde-llm-workflow-cases/SKILL.md
├─ skills/fde-llm-workflow-replicate/SKILL.md
├─ skills/fde-tech-explain/SKILL.md
├─ skills/fde-tech-teardown/SKILL.md
├─ skills/fde-knowledge-capture/SKILL.md
├─ skills/fde-knowledge-capture/templates/
│  ├─ learning-card.md
│  ├─ project-card.md
│  └─ glossary-term.md
├─ README.md
├─ LICENSE
└─ .gitignore
```

The plugin mounts one no-op plugin row and one local skill provider. The provider scans the bundled `skills/` root.

## Compatibility notes

- The bundle is mounted through `package.json` → `dsh.bundle.patch` → `cordis.patch.yml`.
- `cordis.patch.yml` points `customSkillDirs` at the package's `skills/` root, so every top-level `skills/<name>/SKILL.md` is discoverable without editing the provider.
- `dsh.plugin.json` declares the 14 skill names under `contributes.skills` for manifest-aware tooling. The current DSH 0.2.1 loader still mounts through `package.json` and scans `skills/`.
- It uses a DSH `!!js` config expression to find the installed package, because `@deepseek-ai/dsh-skill-filesystem` expects local filesystem paths rather than `file:` URLs.
- It uses the unique row id `dsh-fde-mentor-skill-filesystem`; current DSH base profiles already contain a row named `skill-filesystem`, so reusing that id would collide.
- DSH versions without `!!js` config-expression support should not use this build. Pin to a compatible DSH version instead.
- The plugin is intentionally thin. If the upstream Skill layout changes, update the `skills/` tree, bump `package.json`, and publish a new GitHub Release.
- Knowledge capture adds no runtime dependency; direct file IO is the default. `obsidian-cli` / MCP are optional upgrades and never required for installation.

## Updates

Market indexes resync version information after a new GitHub Release. To publish a new version:

1. Update `package.json` version, `dsh.plugin.json`, and the `skills/` content.
2. Commit and push to `main`.
3. Create a matching GitHub Release tag, for example `v2.5.0`.

An installed DSH profile does not silently upgrade this plugin on its own. Use your market/profile's upgrade flow. The public npm package currently named `dsh-plugin-updates` is a market change-note data package, not an automatic installer; this README therefore does not recommend it as one.

## Uninstall

```bash
dsh plugin --profile web remove dsh-fde-mentor
dsh plugin --profile desktop remove dsh-fde-mentor
```

Restart DSH afterwards.

## License

MIT. See [LICENSE](LICENSE).
