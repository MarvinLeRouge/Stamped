import { readFileSync, readdirSync } from 'node:fs'
import { join } from 'node:path'
import { describe, expect, it } from 'vitest'

const SRC = join(process.cwd(), 'src')
// Literal colors belong in assets/theme.css; components must use var(--token).
// Exemption: the Leaflet polyline color is a JS option, CSS variables do not apply there.
const EXEMPT = /theme-exempt/
const COLOR_LITERAL = /#[0-9a-f]{3,8}\b|rgba?\(|hsla?\(|:\s*(white|black)\b/i

function vueFiles(): string[] {
  return readdirSync(SRC, { recursive: true, encoding: 'utf8' }).filter((f) => f.endsWith('.vue'))
}

describe('theme tokens', () => {
  it('finds the Vue components to check', () => {
    expect(vueFiles().length).toBeGreaterThan(5)
  })

  it.each(vueFiles())('%s uses theme tokens only', (file) => {
    const offending = readFileSync(join(SRC, file), 'utf8')
      .split('\n')
      .filter((line) => COLOR_LITERAL.test(line) && !EXEMPT.test(line))
    expect(offending).toEqual([])
  })
})
