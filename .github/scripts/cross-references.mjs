// Finds where one plugin's Claude pack refers to another plugin. The packs of the other harnesses
// are built from the same notes, so the Claude packs stand for all of them.
import { readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'

/**
 * Every reference in `root`'s Claude packs from one of `plugins` to another plugin:
 *
 *   - a call, `/<plugin>:<name>`, to one of `plugins`. Another prefix may be ordinary text, so a
 *     call to a plugin outside the marketplace is not found;
 *   - the words "the `<name>` skill of the <plugin> plugin", also across a line break. A plugin
 *     that is built alone cannot write a call to another one, so craft uses these words;
 *   - an entry in `dependencies` of plugin.json that names no other marketplace, which has no
 *     `name`.
 *
 * Each is `{ from, plugin, name }`, where `from` is the file, relative to `root`.
 */
export function crossReferences(root, plugins) {
  const found = []
  for (const own of plugins) {
    const pack = join('.claude-plugin/packs', own)
    const manifest = join(pack, '.claude-plugin/plugin.json')
    for (const d of JSON.parse(readFileSync(join(root, manifest), 'utf8')).dependencies ?? []) {
      const [plugin, marketplace] = typeof d === 'string' ? d.split('@') : [d.name, d.marketplace]
      if (marketplace === undefined || marketplace === 'osdlc') found.push({ from: manifest, plugin })
    }
    for (const file of readdirSync(join(root, pack), { recursive: true }).sort()) {
      if (!file.endsWith('.md')) continue
      const text = readFileSync(join(root, pack, file), 'utf8')
      const refs = [
        ...[...text.matchAll(/(?<![\w./-])\/([a-z0-9-]+):([a-z0-9-]+)/g)]
          .map((m) => ({ plugin: m[1], name: m[2] }))
          .filter((r) => plugins.includes(r.plugin)),
        ...[...text.matchAll(/`([\w-]+)`\s+skill\s+of\s+the\s+`?([\w-]+)`?\s+plugin/g)].map(
          (m) => ({ plugin: m[2], name: m[1] }),
        ),
      ]
      const seen = new Set()
      for (const r of refs) {
        const key = `${r.plugin}:${r.name}`
        if (r.plugin === own || seen.has(key)) continue
        seen.add(key)
        found.push({ from: join(pack, file), ...r })
      }
    }
  }
  return found
}
