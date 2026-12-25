import assert from 'node:assert/strict'
import { spawnSync } from 'node:child_process'
import { join, resolve } from 'node:path'
import { test } from 'node:test'

import { temp, tree } from './tree.mjs'

const SCRIPT = resolve(import.meta.dirname, '../../.github/scripts/validate.mjs')
const PLUGINS = ['craft', 'sdlc']
const HARNESSES = [
  ['.claude-plugin', 'marketplace.json', '.claude-plugin/plugin.json'],
  ['.agents', 'plugins/marketplace.json', '.codex-plugin/plugin.json'],
  ['.cursor-plugin', 'marketplace.json', '.cursor-plugin/plugin.json'],
]

/** Validate a sound marketplace of craft and sdlc with `changes` written over it. */
function validate(changes = {}) {
  const root = temp()
  tree(root, {
    'plugins.json': Object.fromEntries(PLUGINS.map((p) => [p, {}])),
    '.claude-plugin/packs/sdlc/cli/sdlc.js': "console.log('1.2.3')\n",
    LICENSE: 'license\n',
    'CHANGELOG.md': '## [1.2.3] - 2026-01-01\n',
  })
  for (const p of PLUGINS) {
    for (const [dir, , manifest] of HARNESSES)
      tree(join(root, dir, 'packs', p), {
        [manifest]: { name: p, version: '1.2.3', license: 'MIT' },
        'skills/foo/SKILL.md': '# foo\n',
      })
    tree(join(root, '.pi/packs', p), { 'package.json': { pi: {} }, 'skills/foo/SKILL.md': '# foo\n' })
  }
  for (const [dir, market] of HARNESSES) tree(join(root, dir), { [market]: { plugins: entries(dir) } })
  tree(root, changes)
  const { status, stderr, stdout } = spawnSync('node', [SCRIPT], { cwd: root, encoding: 'utf8' })
  return { status, output: stdout + stderr }
}

/** The manifest entries of `dir`, with `sources` in place of a plugin's own path. */
const entries = (dir, sources = {}) =>
  PLUGINS.map((name) => {
    const path = sources[name] ?? `./${dir}/packs/${name}`
    return { name, source: dir === '.agents' ? { source: 'local', path } : path }
  })

test('passes on a sound marketplace', () => {
  const { status, output } = validate()
  assert.equal(status, 0, output)
})

test('reads both forms of the version that sdlc prints', () => {
  const { status, output } = validate({
    '.claude-plugin/packs/sdlc/cli/sdlc.js': "console.log('sdlc 1.2.3')\n",
  })
  assert.equal(status, 0, output)
})

const broken = {
  "an entry whose source is another plugin's pack": [
    {
      '.claude-plugin/marketplace.json': {
        plugins: entries('.claude-plugin', { craft: './.claude-plugin/packs/sdlc' }),
      },
    },
    /craft source is "\.\/\.claude-plugin\/packs\/sdlc"/,
  ],
  'a Codex source outside the Codex packs': [
    { '.agents/plugins/marketplace.json': { plugins: entries('.agents', { sdlc: './plugins/sdlc' }) } },
    /sdlc source is "\.\/plugins\/sdlc"/,
  ],
  "a changelog without sdlc's version": [
    { 'CHANGELOG.md': '## [0.0.1]\n' },
    /CHANGELOG\.md has no section/,
  ],
  'a plugin that plugins.json does not list': [{ 'plugins.json': { sdlc: {} } }, /plugins\.json/],
  'a skill of another plugin that does not exist': [
    { '.claude-plugin/packs/craft/skills/foo/SKILL.md': 'Run /sdlc:gone.' },
    /sdlc:gone/,
  ],
}
for (const [name, [changes, expected]] of Object.entries(broken))
  test(`fails on ${name}`, () => {
    const { status, output } = validate(changes)
    assert.equal(status, 1)
    assert.match(output, expected)
  })
