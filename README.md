# osdlc marketplace

This repository is a plugin marketplace for Claude Code, Codex, Cursor and Pi. Every osdlc plugin
is published here, as `<plugin>@osdlc`.

| Plugin | What it is | Developed in | License |
| --- | --- | --- | --- |
| `craft` | Portable skills for the software development lifecycle. Some use `parley`. | [osdlc/skills](https://github.com/osdlc/skills) | Apache-2.0 with an AI-training restriction |
| `parley` | Review pages for agent work: serve a document, and read the reviewer's answers back. | [osdlc/parley](https://github.com/osdlc/parley) | MIT OR Apache-2.0 |
| `sdlc` | CLI and plugin that capture the work of building software as markdown files, and run it through its lifecycle. | sksizer/dev | Apache-2.0 with an AI-training restriction |
| `skillwright` | Skills for the skillwright CLI, which builds skills for several agents from one source. | [osdlc/skillwright](https://github.com/osdlc/skillwright) | MIT OR Apache-2.0 |

[plugins.json](./plugins.json) says which release of each plugin is here.

## Install

### Claude Code

```text
claude plugin marketplace add osdlc/marketplace
claude plugin install craft@osdlc
claude plugin install parley@osdlc
```

`sdlc@osdlc` and `skillwright@osdlc` install the same way. Inside a session the same steps read
`/plugin marketplace add osdlc/marketplace`, then `/plugin install craft@osdlc`.

If you have `parley@parley`, move to this marketplace:

```text
claude plugin uninstall parley@parley
claude plugin marketplace remove parley
claude plugin install parley@osdlc
```

### Codex

```text
codex plugin marketplace add osdlc/marketplace
codex plugin add craft@osdlc
```

### Cursor

```text
cursor-agent plugin marketplace add https://github.com/osdlc/marketplace
```

Then install the plugins in the Cursor app, which lists the plugins of the marketplaces on your
account.

### Pi

Pi has no marketplace. Clone this repository and install each pack by path:

```text
pi install <clone>/.pi/packs/craft
```

Pi names each skill `<plugin>-<skill>` and runs it as `/skill:<plugin>-<skill>`, for example
`/skill:sdlc-task-work`.

## How a plugin is published

The packs and the three `marketplace.json` files are generated. Do not edit them by hand.

1. The plugin's own repository builds it for every harness and releases it.
2. That release opens a pull request here. It changes the plugin's entry in
   [plugins.json](./plugins.json), and [`scripts/assemble.mjs`](./scripts/assemble.mjs) rebuilds
   the packs and manifests from every entry.
3. The `test` workflow runs the same script and fails if the result differs from what is
   committed. It then checks the packs together, including that a skill one plugin names in
   another exists.
4. Merging the pull request publishes the plugin, and the `tag` workflow tags it
   `<plugin>--v<version>`.

To go back to an earlier release, restore its entry in `plugins.json`, run
`node scripts/assemble.mjs` and open a pull request with the result. The head of that script
describes the forms an entry can take.

If two release pull requests are open, merging one leaves the other with conflicts. Merge `main`
into it, keep both entries in `plugins.json`, and run the script again.

[CHANGELOG.md](./CHANGELOG.md) is `sdlc`'s changelog. The other plugins keep theirs in their own
repositories.

### Why the packs hold copies

The same file is in each harness's pack, four times over. The packs do not share one copy through
symbolic links, because not every install follows them
([#3](https://github.com/osdlc/marketplace/issues/3)):

- Codex leaves every link out of the installed plugin and reports no error.
- Git for Windows writes a link as a text file that holds the target's path, unless
  `core.symlinks` is on.

Claude Code and Pi do follow links to other files in this repository. Git already stores identical
files once, so links would shrink a checkout but not a clone's download. `scripts/assemble.mjs`
rejects a pack that has a link.

## License

Each plugin has its own license, named in its `plugin.json` and in the table above. The rest of
this repository is Apache-2.0 with an AI-training restriction (see [LICENSE](./LICENSE)). Because
of the added condition that license is source-available, not OSI-approved open source. See also
[NOTICE](./NOTICE).
