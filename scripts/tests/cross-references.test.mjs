import assert from 'node:assert/strict'
import { test } from 'node:test'

import { crossReferences } from '../../.github/scripts/cross-references.mjs'
import { temp, tree } from './tree.mjs'

const refs = (text, manifest = {}) => {
  const root = temp()
  tree(root, {
    '.claude-plugin/packs/craft/.claude-plugin/plugin.json': manifest,
    '.claude-plugin/packs/craft/skills/a/SKILL.md': text,
    '.claude-plugin/packs/parley/.claude-plugin/plugin.json': {},
  })
  return crossReferences(root, ['craft', 'parley']).map((r) => [r.plugin, r.name])
}

test('finds a call to another plugin, once per file', () => {
  assert.deepEqual(refs('Run /parley:plan, then `/parley:plan`.'), [['parley', 'plan']])
})

test('finds the worded form across a line break, for a plugin that is not listed too', () => {
  assert.deepEqual(refs('see the `parley` skill of the parley\nplugin'), [['parley', 'parley']])
  assert.deepEqual(refs('the `x` skill of the gone plugin'), [['gone', 'x']])
})

test('ignores calls within the plugin, unknown prefixes and paths', () => {
  assert.deepEqual(refs('/craft:b, /other:c, docs/parley:plan and http://parley:80'), [])
})

test('reads dependencies in this marketplace', () => {
  const dependencies = ['parley', { name: 'x', version: '^1' }, 'y@elsewhere', 'z@osdlc']
  assert.deepEqual(refs('', { dependencies }), [
    ['parley', undefined],
    ['x', undefined],
    ['z', undefined],
  ])
})
