# dsh-fde-mentor

A thin, community-maintained DeepSeek Harness (DSH) plugin that bundles the `fde-mentor` Agent Skill. It adds no tools and makes no external requests; it only exposes the bundled Skill to DSH's local skill catalog.

> This is a community project, not an official DeepSeek product.

## Install

```bash
dsh plugin --profile web add github:xingxing-AI-WEB/dsh-fde-mentor
```

Restart DeepSeek Harness after installation, start a new session, and ask:

```text
查看当前可用 Skill
```

`fde-mentor` should appear in the available skills.

- Supported DSH: `@deepseek-ai/dsh` `>=0.1.2` (peer dependency).
- Verified locally on DSH CLI `0.2.1-rc.3` with a disposable web profile.
- Node.js: the DSH runtime that ships with the supported versions.
- No build step is required; the runnable `lib/index.js` entry is committed.

## What the bundled Skill does

`fde-mentor` is an AI learning and project-walkthrough mentor. It supports three modes:

- **Mode A — Zero-basis learning**: a four-gate, stage 0–15 route from environment and AI workflow through a small full-stack project.
- **Mode B — Project walkthrough and optimization**: read-only by default; project checkup, local startup, architecture scan, module map, 11-part module walkthrough, and an evidence-based optimization roadmap.
- **Mode C — Mixed/project-driven learning**: use the current project as teaching material and fill gaps with minimal micro-lessons.

The Skill enforces one 15–30 minute task or section at a time, evidence-based acceptance, no fabricated paths or outputs, and company-rule-first safety. It also includes evidence levels L1/L2/L3, a start-level calibration path, and a demo/test bypass that never marks missing evidence as passed.

## Package layout

```text
dsh-fde-mentor/
├─ package.json
├─ cordis.patch.yml
├─ lib/index.js
├─ src/index.ts
├─ skills/fde-mentor/SKILL.md
├─ skills/fde-mentor/references/
├─ README.md
├─ LICENSE
└─ .gitignore
```

The plugin mounts one no-op plugin row and one local skill provider. The provider scans only the `skills/` directory bundled with this package.

## Permissions and safety

- Registers **no tools**.
- Makes **no external network requests** and sends **no telemetry**.
- Does not modify project code.
- Reads the bundled Skill files and exposes them through DSH's local Skill system.
- Has no runtime dependencies beyond DSH's own Cordis/DSH host packages (declared as peer dependencies).

The bundled Skill itself contains safety rules; it never instructs the agent to collect real secrets, credentials, customer data, or private company materials.

## Real output example

Local validation produced the following DSH plugin-page result:

```text
已安装插件
dsh-fde-mentor  v2.0.0
包含的组件
共 2 个 · 2 运行中
  dsh-fde-mentor                       运行中
  本地技能加载                          运行中
```

A fresh agent session in the disposable web profile listed these skills:

```text
... fde-mentor ...
```

## Compatibility notes

- The bundle is mounted through `package.json` → `dsh.bundle.patch` → `cordis.patch.yml`.
- It uses a DSH `!!js` config expression to find the installed package, because `@deepseek-ai/dsh-skill-filesystem` expects local filesystem paths rather than `file:` URLs.
- It uses the unique row id `dsh-fde-mentor-skill-filesystem`; current DSH base profiles already contain a row named `skill-filesystem`, so reusing that id would collide.
- DSH versions without `!!js` config-expression support should not use this build. A fallback would require dropping that expression, but a hard-coded relative path would not survive installation; pin to a compatible DSH version instead.
- The plugin is intentionally thin. If the upstream Skill layout changes, update `skills/fde-mentor/`, bump `package.json`, and publish a new GitHub Release.

## Updates

Market indexes resync version information after a new GitHub Release. To publish a new version:

1. Update `package.json` version and the Skill content.
2. Commit and push to `main`.
3. Create a matching GitHub Release tag, for example `v2.0.1`.

An installed DSH web profile does not silently upgrade this plugin on its own. Use your market/profile's upgrade flow. The public npm package currently named `dsh-plugin-updates` is a market change-note data package, not an automatic installer; this README therefore does not recommend it as one.

## Uninstall

```bash
dsh plugin --profile web remove dsh-fde-mentor
```

Restart DSH afterwards.

## License

MIT. See [LICENSE](LICENSE).
