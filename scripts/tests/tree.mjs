import { mkdirSync, mkdtempSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { dirname, join } from 'node:path'

export const temp = () => mkdtempSync(join(tmpdir(), 'marketplace-test-'))

/** Write `files`, a map from path to text or JSON value, under `root`. */
export function tree(root, files) {
  for (const [rel, body] of Object.entries(files)) {
    const path = join(root, rel)
    mkdirSync(dirname(path), { recursive: true })
    writeFileSync(path, typeof body === 'string' ? body : JSON.stringify(body))
  }
}
