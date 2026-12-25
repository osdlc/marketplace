<!--
Written by the sdlc release from sksizer/dev
(scripts/sdlc-mirror/templates/marketplace/README.md). An edit made here is replaced by the next
release; edit it in sksizer/dev.
-->

# osdlc marketplace

This repository is a plugin marketplace for Claude Code, Codex, Cursor and Pi. It publishes three
plugins, `sdlc`, `craft` and `parley`.

It is generated and publish-only. Nothing here is edited by hand. `sdlc` is developed in
[sksizer/dev](https://github.com/sksizer/dev) and [osdlc/osdlc](https://github.com/osdlc/osdlc),
`craft` in [osdlc/skills](https://github.com/osdlc/skills), and `parley` in
[osdlc/parley](https://github.com/osdlc/parley). A release of one plugin replaces that plugin's
packs and leaves the others alone. Open issues and pull requests in osdlc/osdlc for `sdlc`, in
osdlc/skills for `craft` and in osdlc/parley for `parley`.

- `sdlc` (CLI and plugin): captures the work of building software, such as roadmaps, milestones
  and tasks, as markdown files with schema-checked frontmatter. It runs the workflows that move
  that work through its lifecycle.
- `craft` (plugin): portable skills for the software development lifecycle, with no scripts.
  `craft` works without `sdlc`, so you can install either plugin or both.
- `parley` (plugin): review pages for agent work. The agent writes a plan, a diff or a design
  question as a page, you comment and answer in the browser, and the agent reads your answers back.
  It needs Node 22 or later, bun or deno. `craft` uses it for its review pages when it is installed.

See [CHANGELOG.md](./CHANGELOG.md) for what each `sdlc` version shipped, and the
[osdlc/skills](https://github.com/osdlc/skills/releases) and
[osdlc/parley](https://github.com/osdlc/parley/releases) releases for `craft` and `parley`.

## Current sdlc version

**v0.18.0**

## Install

### Claude Code

```text
claude plugin marketplace add osdlc/marketplace
claude plugin install sdlc@osdlc
claude plugin install craft@osdlc
claude plugin install parley@osdlc
```

Inside a session the same steps read `/plugin marketplace add osdlc/marketplace`, then
`/plugin install sdlc@osdlc`, `/plugin install craft@osdlc` and `/plugin install parley@osdlc`.

### Codex

Codex reads a marketplace manifest at `.agents/plugins/marketplace.json` in a repository root.
Point your Codex configuration at this repository to pick up the plugins. Use a local path once
cloned, or the remote-repository option your Codex CLI version supports.

### Cursor

Cursor reads a marketplace manifest at `.cursor-plugin/marketplace.json` in a repository root.
Point Cursor at this repository to pick up the plugins.

### Pi

Pi has no marketplace. Clone this repository and install each pack by path:

```text
pi install <clone>/.pi/packs/sdlc
pi install <clone>/.pi/packs/craft
pi install <clone>/.pi/packs/parley
```

Pi names each skill `<plugin>-<skill>` and runs it as `/skill:<plugin>-<skill>`, for example
`/skill:sdlc-task-work`.

## License

`sdlc`, `craft` and the rest of this repository are Apache-2.0 with an AI-training restriction (see
[LICENSE](./LICENSE)). Because of the added condition this is source-available, not OSI-approved
open source. See also [NOTICE](./NOTICE).

`parley` is open source, under MIT or Apache-2.0 at your option. Each `packs/parley/` folder holds
both licenses, and `THIRD-PARTY-NOTICES` in its skill folder has those of the packages it bundles.
