#!/usr/bin/env node
// Rebuild the packs and marketplace manifests from the releases that plugins.json lists.
//
//   node scripts/assemble.mjs                              assemble every listed release
//   node scripts/assemble.mjs --set <plugin> <owner/repo> <tag> <sha256>
//                                                          list another release, then assemble
//   node scripts/assemble.mjs --set <plugin> <owner/repo> <commit> [<path>]
//                                                          the same, for committed packs
//   node scripts/assemble.mjs --archive <plugin>=<file>    use a local archive for one plugin,
//                                                          for a dry run before its release exists
//
// plugins.json maps each plugin to where its packs come from, in one of three forms:
//
//   { "repository", "tag", "sha256" }  the release asset osdlc-packs.tar.gz of that GitHub
//                                      release. Its checksum must match.
//   { "repository", "commit", "path" } packs committed in that repository, at a full commit SHA.
//                                      "path" is the folder that holds the harness folders; leave
//                                      it out when that is the root.
//   { "publishedBy" }                  another repository still copies this plugin's packs in
//                                      here itself. They are left as they are.
//
// A LICENSE or NOTICE file beside the harness folders, in the archive or at the root of the commit,
// is copied into each of that plugin's packs, because the plugins have different licenses.
//
// A plugin that plugins.json does not list is removed. Running this twice changes nothing, so CI
// runs it and fails when the committed packs are not what plugins.json describes.
//
// The packs and manifests change only after every download has been verified. Node 22 or
// later and the `curl`, `git` and `tar` commands, no other dependencies.

import { execFileSync } from 'node:child_process'
import { createHash } from 'node:crypto'
import {
  copyFileSync,
  cpSync,
  existsSync,
  mkdirSync,
  mkdtempSync,
  readdirSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from 'node:fs'
import { tmpdir } from 'node:os'
import { join, resolve } from 'node:path'
import { pathToFileURL } from 'node:url'

const ASSET = 'osdlc-packs.tar.gz'

/** Where each harness keeps its packs, its marketplace manifest and its pack manifest. */
export const HARNESSES = [
  {
    name: 'claude',
    packs: '.claude-plugin/packs',
    manifest: '.claude-plugin/marketplace.json',
    packManifest: '.claude-plugin/plugin.json',
    entryVersion: true,
  },
  {
    name: 'codex',
    packs: '.agents/packs',
    manifest: '.agents/plugins/marketplace.json',
    packManifest: '.codex-plugin/plugin.json',
  },
  {
    name: 'cursor',
    packs: '.cursor-plugin/packs',
    manifest: '.cursor-plugin/marketplace.json',
    packManifest: '.cursor-plugin/plugin.json',
    entryVersion: true,
  },
  { name: 'pi', packs: '.pi/packs', manifest: null, packManifest: 'package.json' },
]

const readJson = (path) => JSON.parse(readFileSync(path, 'utf8'))
const writeJson = (path, value) => writeFileSync(path, `${JSON.stringify(value, null, 2)}\n`)
const run = (cmd, args) => execFileSync(cmd, args, { stdio: ['ignore', 'pipe', 'inherit'] })
const byName = (a, b) => (a < b ? -1 : a > b ? 1 : 0)

/** Which of the three forms `entry` has. Throws when it has none of them. */
export function kind(plugin, entry) {
  const bad = (why) => new Error(`plugins.json: ${plugin}: ${why}`)
  if (!/^[a-z0-9][a-z0-9-]*$/.test(plugin)) throw bad('not a plugin name')
  const keys = Object.keys(entry).sort().join(' ')
  if (keys === 'publishedBy') return 'external'
  if (!/^[\w.-]+\/[\w.-]+$/.test(entry.repository ?? '')) throw bad('repository is not owner/repo')
  if (keys === 'commit repository' || keys === 'commit path repository') {
    if (!/^[0-9a-f]{40}$/.test(entry.commit)) throw bad('commit is not a full commit SHA')
    if (!/^\w[\w-]*(\/\w[\w-]*)*$/.test(entry.path ?? 'x')) throw bad('path is not a folder')
    return 'commit'
  }
  if (keys === 'repository sha256 tag') {
    if (!/^[0-9a-f]{64}$/.test(entry.sha256)) throw bad('sha256 is not a SHA-256 checksum')
    if (!/^[\w][\w./-]*$/.test(entry.tag)) throw bad('tag is not a tag name')
    return 'release'
  }
  throw bad('give repository, tag and sha256, or repository, commit and maybe path, or publishedBy')
}

/** The folder in `dir` that holds the harness folders: `dir` itself, or its one subfolder. */
function packRoot(dir) {
  if (existsSync(join(dir, HARNESSES[0].packs))) return dir
  const inner = readdirSync(dir)
  if (inner.length === 1 && existsSync(join(dir, inner[0], HARNESSES[0].packs)))
    return join(dir, inner[0])
  throw new Error(`no ${HARNESSES[0].packs} folder`)
}

function unpack(archive, dir) {
  run('tar', ['-xzf', archive, '-C', dir])
  const packs = packRoot(dir)
  return { packs, licenses: packs }
}

/**
 * Download what `entry` names into `dir` and verify it. Returns `packs`, the folder that holds the
 * harness folders, and `licenses`, the folder that holds the plugin's license files.
 */
export function fetchPacks(entry, dir) {
  if (entry.commit) {
    // git checks the content against the commit's SHA, so no checksum is needed.
    const repo = join(dir, 'repo')
    run('git', ['init', '-q', repo])
    const url = `https://github.com/${entry.repository}.git`
    run('git', ['-C', repo, 'fetch', '-q', '--depth', '1', url, entry.commit])
    run('git', ['-C', repo, 'checkout', '-q', 'FETCH_HEAD'])
    return { packs: packRoot(join(repo, entry.path ?? '.')), licenses: repo }
  }
  const archive = join(dir, ASSET)
  const url = `https://github.com/${entry.repository}/releases/download/${encodeURIComponent(entry.tag)}/${ASSET}`
  run('curl', ['-fsSL', '--retry', '3', '-o', archive, url])
  const sum = createHash('sha256').update(readFileSync(archive)).digest('hex')
  if (sum !== entry.sha256)
    throw new Error(`${url} has checksum ${sum}, plugins.json says ${entry.sha256}`)
  const out = join(dir, 'packs')
  mkdirSync(out)
  return unpack(archive, out)
}

/** Throw unless `root` holds a usable pack of `plugin` for every harness, all at one version. */
function inspect(plugin, entry, root) {
  const versions = new Set()
  for (const h of HARNESSES) {
    const pack = join(root, h.packs, plugin)
    if (!existsSync(pack)) throw new Error(`no ${h.name} pack`)
    // Codex leaves links out of an install without an error, and a Windows clone turns them into text
    // files, so a pack holds real files only. See "Why the packs hold copies" in README.md.
    const link = readdirSync(pack, { recursive: true, withFileTypes: true }).find((f) =>
      f.isSymbolicLink(),
    )
    if (link) throw new Error(`the ${h.name} pack has a symbolic link, ${link.name}`)
    const { version } = readJson(join(pack, h.packManifest))
    if (version !== undefined) versions.add(version)
    if (h.manifest && !readJson(join(root, h.manifest)).plugins.some((p) => p.name === plugin))
      throw new Error(`no entry in ${h.manifest}`)
  }
  if (versions.size !== 1)
    throw new Error(`the packs have versions ${[...versions].join(', ') || 'none'}`)
  const [version] = versions
  if (entry.tag && !entry.tag.endsWith(`v${version}`))
    throw new Error(`tag ${entry.tag} holds version ${version}`)
  return version
}

/**
 * Rebuild the marketplace in `market` from its plugins.json. `fetch` is `fetchPacks`, or a
 * stand-in for tests. `archives` maps a plugin to a local archive to use in place of its release.
 * Returns the lines it reports.
 */
export function assemble(market, { fetch = fetchPacks, archives = {} } = {}) {
  const list = readJson(join(market, 'plugins.json'))
  const names = Object.keys(list).sort(byName)
  const kinds = Object.fromEntries(names.map((n) => [n, kind(n, list[n])]))
  for (const n of Object.keys(archives))
    if (!list[n]) throw new Error(`--archive ${n}: plugins.json does not list it`)

  const tmp = mkdtempSync(join(tmpdir(), 'assemble-'))
  try {
    const sources = {}
    const report = []
    for (const n of names) {
      if (kinds[n] === 'external' && !archives[n]) {
        report.push(`${n}  left as ${list[n].publishedBy} published it`)
        continue
      }
      const dir = join(tmp, n)
      mkdirSync(dir)
      try {
        sources[n] = archives[n] ? unpack(archives[n], dir) : fetch(list[n], dir)
        const version = inspect(n, archives[n] ? {} : list[n], sources[n].packs)
        const from = archives[n] ?? `${list[n].repository} ${list[n].tag ?? list[n].commit}`
        report.push(`${n}  ${version}  from ${from}`)
      } catch (e) {
        throw new Error(`${n}: ${e.message}`)
      }
    }

    for (const h of HARNESSES) {
      const packs = join(market, h.packs)
      mkdirSync(packs, { recursive: true })
      for (const old of readdirSync(packs))
        if (!list[old] || sources[old]) rmSync(join(packs, old), { recursive: true, force: true })
      for (const [n, source] of Object.entries(sources)) {
        const pack = join(packs, n)
        cpSync(join(source.packs, h.packs, n), pack, { recursive: true })
        for (const f of readdirSync(source.licenses))
          if (/^(LICENSE|NOTICE)([.-]|$)/.test(f) && !existsSync(join(pack, f)))
            copyFileSync(join(source.licenses, f), join(pack, f))
      }
      if (!h.manifest) continue

      const path = join(market, h.manifest)
      const current = readJson(path)
      const plugins = names.map((n) => {
        if (!sources[n]) {
          const kept = current.plugins.find((p) => p.name === n)
          if (!kept) throw new Error(`${n}: ${h.manifest} has no entry to keep`)
          return kept
        }
        const entry = readJson(join(sources[n].packs, h.manifest)).plugins.find((p) => p.name === n)
        if (!h.entryVersion) return entry
        return { ...entry, version: readJson(join(packs, n, h.packManifest)).version }
      })
      writeJson(path, { ...current, plugins })
    }
    return report
  } finally {
    rmSync(tmp, { recursive: true, force: true })
  }
}

/** List `entry` for `plugin` in `market`'s plugins.json, in name order. */
export function setPlugin(market, plugin, entry) {
  kind(plugin, entry)
  const path = join(market, 'plugins.json')
  const list = { ...readJson(path), [plugin]: entry }
  writeJson(
    path,
    Object.fromEntries(Object.keys(list).sort(byName).map((n) => [n, list[n]])),
  )
}

function main(args) {
  const market = resolve(import.meta.dirname, '..')
  const archives = {}
  while (args.length > 0) {
    const flag = args.shift()
    if (flag === '--set' && args.length >= 3) {
      const end = args.findIndex((a) => a.startsWith('--'))
      const [plugin, repository, at, extra] = args.splice(0, end === -1 ? args.length : end)
      const commit = /^[0-9a-f]{40}$/.test(at)
      const source = commit ? { commit: at, ...(extra && { path: extra }) } : { tag: at, sha256: extra }
      setPlugin(market, plugin, { repository, ...source })
    } else if (flag === '--archive' && /^[^=]+=./.test(args[0] ?? '')) {
      const [plugin, ...file] = args.shift().split('=')
      archives[plugin] = resolve(file.join('='))
    } else {
      console.error(
        'usage: assemble.mjs [--set <plugin> <owner/repo> (<tag> <sha256> | <commit> [<path>])]... [--archive <plugin>=<file>]...',
      )
      process.exit(2)
    }
  }
  for (const line of assemble(market, { archives })) console.log(line)
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) {
  try {
    main(process.argv.slice(2))
  } catch (e) {
    console.error(`assemble: ${e.message}`)
    process.exit(1)
  }
}
