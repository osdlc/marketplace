import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { existsSync, readFileSync, symlinkSync } from 'node:fs'
import { join } from 'node:path'
import { test } from 'node:test'

import { HARNESSES, assemble, kind, setPlugin } from '../assemble.mjs'
import { temp, tree } from './tree.mjs'

const RELEASE = { repository: 'osdlc/skills', tag: 'craft/v1.0.0', sha256: 'a'.repeat(64) }

/** A build of `plugin`, as a release archive holds it. */
function build(plugin, version, { skill = 'new', root = temp(), extra = {} } = {}) {
  const files = { ...extra }
  for (const h of HARNESSES) {
    files[`${h.packs}/${plugin}/${h.packManifest}`] = { name: plugin, version }
    files[`${h.packs}/${plugin}/skills/${skill}/SKILL.md`] = skill
    if (h.manifest) files[h.manifest] = { name: 'b', plugins: [{ name: plugin, source: h.name }] }
  }
  tree(root, files)
  return { packs: root, licenses: root }
}

/** A marketplace that holds craft, gone and sdlc, and lists `plugins`. */
function market(plugins) {
  const root = temp()
  const files = { 'plugins.json': plugins, 'README.md': 'kept' }
  for (const h of HARNESSES) {
    for (const p of ['craft', 'gone', 'sdlc']) files[`${h.packs}/${p}/skills/old/SKILL.md`] = p
    if (h.manifest)
      files[h.manifest] = {
        name: 'osdlc',
        plugins: ['craft', 'gone', 'sdlc'].map((name) => ({ name, source: 'old' })),
      }
  }
  tree(root, files)
  return root
}

const manifest = (root, h) => JSON.parse(readFileSync(join(root, h.manifest), 'utf8'))

test('assemble replaces a listed release, keeps an external plugin and removes an unlisted one', () => {
  const root = market({ craft: RELEASE, sdlc: { publishedBy: 'sksizer/dev' } })
  const report = assemble(root, { fetch: () => build('craft', '1.0.0') })
  assert.equal(report.length, 2)
  for (const h of HARNESSES) {
    assert.ok(existsSync(join(root, h.packs, 'craft/skills/new/SKILL.md')))
    assert.ok(!existsSync(join(root, h.packs, 'craft/skills/old')))
    assert.ok(existsSync(join(root, h.packs, 'sdlc/skills/old/SKILL.md')))
    assert.ok(!existsSync(join(root, h.packs, 'gone')))
    if (!h.manifest) continue
    const craft = { name: 'craft', source: h.name }
    if (h.entryVersion) craft.version = '1.0.0'
    assert.deepEqual(manifest(root, h), {
      name: 'osdlc',
      plugins: [craft, { name: 'sdlc', source: 'old' }],
    })
  }
  assert.equal(readFileSync(join(root, 'README.md'), 'utf8'), 'kept')
})

test('assemble copies the license files beside the harness folders into each pack', () => {
  const root = market({ craft: RELEASE })
  const extra = { 'LICENSE-MIT': 'mit', NOTICE: 'n', 'README.md': 'not copied' }
  assemble(root, { fetch: () => build('craft', '1.0.0', { extra }) })
  for (const h of HARNESSES) {
    assert.equal(readFileSync(join(root, h.packs, 'craft/LICENSE-MIT'), 'utf8'), 'mit')
    assert.ok(existsSync(join(root, h.packs, 'craft/NOTICE')))
    assert.ok(!existsSync(join(root, h.packs, 'craft/README.md')))
  }
})

test('assemble takes a local archive with one top folder', () => {
  const dir = temp()
  build('craft', '2.0.0', { root: join(dir, 'osdlc') })
  const archive = join(dir, 'packs.tar.gz')
  execFileSync('tar', ['-czf', archive, '-C', dir, 'osdlc'])
  const root = market({ craft: RELEASE })
  const fetch = () => assert.fail('it must not download')
  assert.match(assemble(root, { fetch, archives: { craft: archive } })[0], /^craft {2}2\.0\.0/)
})

test('a refused release leaves the marketplace as it was', () => {
  const cases = [
    [() => build('craft', '9.9.9'), /tag craft\/v1\.0\.0 holds version 9\.9\.9/],
    [() => build('other', '1.0.0'), /craft: no claude pack/],
    [
      () => {
        const b = build('craft', '1.0.0')
        symlinkSync('/etc/passwd', join(b.packs, HARNESSES[0].packs, 'craft/link'))
        return b
      },
      /symbolic link/,
    ],
  ]
  for (const [fetch, message] of cases) {
    const root = market({ craft: RELEASE })
    assert.throws(() => assemble(root, { fetch }), message)
    assert.ok(existsSync(join(root, HARNESSES[0].packs, 'craft/skills/old/SKILL.md')))
  }
})

test('kind accepts the three forms and refuses the rest', () => {
  assert.equal(kind('craft', RELEASE), 'release')
  assert.equal(kind('craft', { repository: 'o/r', commit: 'b'.repeat(40) }), 'commit')
  assert.equal(kind('craft', { publishedBy: 'o/r' }), 'external')
  assert.equal(kind('craft', { repository: 'o/r', commit: 'b'.repeat(40), path: 'a/b' }), 'commit')
  assert.throws(
    () => kind('craft', { repository: 'o/r', commit: 'b'.repeat(40), path: '../b' }),
    /not a folder/,
  )
  assert.throws(() => kind('../x', RELEASE), /not a plugin name/)
  assert.throws(() => kind('craft', { repository: 'o/r', commit: 'main' }), /full commit SHA/)
  assert.throws(() => kind('craft', { ...RELEASE, sha256: 'x' }), /checksum/)
  assert.throws(() => kind('craft', { ...RELEASE, repository: '--x' }), /owner\/repo/)
  assert.throws(() => kind('craft', { ...RELEASE, extra: 1 }), /give repository/)
})

test('setPlugin adds an entry in name order', () => {
  const root = market({ sdlc: { publishedBy: 'o/r' } })
  setPlugin(root, 'craft', RELEASE)
  const list = JSON.parse(readFileSync(join(root, 'plugins.json'), 'utf8'))
  assert.deepEqual(Object.keys(list), ['craft', 'sdlc'])
})
