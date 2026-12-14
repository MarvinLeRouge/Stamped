// @vitest-environment node
import { readFileSync, readdirSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { describe, expect, it } from 'vitest'

const SRC = fileURLToPath(new URL('../../', import.meta.url))
const THEME_CSS = readFileSync(new URL('../theme.css', import.meta.url), 'utf8')

// Tokens that keep the same value in both themes (brand hues, Leaflet-styled map chrome).
const THEME_INDEPENDENT = [
  '--accent',
  '--accent-fill',
  '--danger',
  '--on-dark',
  '--control-bg',
  '--control-bg-hover',
  '--control-border',
  '--control-border-hover',
  '--control-text',
  '--control-text-muted',
  '--control-text-faint',
  '--control-active-bg',
  '--shadow',
  '--overlay',
  '--backdrop',
]

// Literal colors belong in assets/theme.css; components must use var(--token).
const COLOR_FUNCTION = /#[0-9a-f]{3,8}\b|\b(?:rgba?|hsla?|hwb|lab|lch|oklab|oklch)\(/gi
// CSS named colors (the extended keyword list), matched as declaration values only.
const NAMED_COLORS =
  'aliceblue antiquewhite aqua aquamarine azure beige bisque black blanchedalmond blue blueviolet brown burlywood cadetblue chartreuse chocolate coral cornflowerblue cornsilk crimson cyan darkblue darkcyan darkgoldenrod darkgray darkgreen darkgrey darkkhaki darkmagenta darkolivegreen darkorange darkorchid darkred darksalmon darkseagreen darkslateblue darkslategray darkslategrey darkturquoise darkviolet deeppink deepskyblue dimgray dimgrey dodgerblue firebrick floralwhite forestgreen fuchsia gainsboro ghostwhite gold goldenrod gray green greenyellow grey honeydew hotpink indianred indigo ivory khaki lavender lavenderblush lawngreen lemonchiffon lightblue lightcoral lightcyan lightgoldenrodyellow lightgray lightgreen lightgrey lightpink lightsalmon lightseagreen lightskyblue lightslategray lightslategrey lightsteelblue lightyellow lime limegreen linen magenta maroon mediumaquamarine mediumblue mediumorchid mediumpurple mediumseagreen mediumslateblue mediumspringgreen mediumturquoise mediumvioletred midnightblue mintcream mistyrose moccasin navajowhite navy oldlace olive olivedrab orange orangered orchid palegoldenrod palegreen paleturquoise palevioletred papayawhip peru pink plum powderblue purple rebeccapurple red rosybrown royalblue saddlebrown salmon sandybrown seagreen seashell sienna silver skyblue slateblue slategray slategrey snow springgreen steelblue tan teal thistle tomato turquoise violet wheat white whitesmoke yellow yellowgreen'
const NAMED_COLOR = new RegExp(
  `:[^;{]*(?<![\\w-])(?:${NAMED_COLORS.replace(/ /g, '|')})(?![\\w-])`,
  'i',
)
// A theme-exempt line may hold exactly one literal (a JS option that cannot read CSS variables).
const EXEMPT_MARKER = 'theme-exempt'

function vueFiles(): string[] {
  return readdirSync(SRC, { recursive: true, encoding: 'utf8' }).filter((f) => f.endsWith('.vue'))
}

function styleBlocks(source: string): string[] {
  return [...source.matchAll(/<style[^>]*>([\s\S]*?)<\/style>/g)].flatMap((m) => m[1]!.split('\n'))
}

function colorLiterals(line: string): string[] {
  const literals = line.match(COLOR_FUNCTION) ?? []
  return line.includes(EXEMPT_MARKER) ? literals.slice(1) : literals
}

function tokens(block: string): string[] {
  return [...block.matchAll(/(--[\w-]+):/g)].map((m) => m[1]!)
}

describe('theme tokens', () => {
  it('finds the Vue components to check', () => {
    expect(vueFiles().length).toBeGreaterThan(5)
  })

  it.each(vueFiles())('%s has no color functions or hex literals', (file) => {
    const offending = readFileSync(`${SRC}${file}`, 'utf8')
      .split('\n')
      .filter((line) => colorLiterals(line).length > 0)
    expect(offending).toEqual([])
  })

  it.each(vueFiles())('%s styles use no named colors', (file) => {
    const offending = styleBlocks(readFileSync(`${SRC}${file}`, 'utf8')).filter((line) =>
      NAMED_COLOR.test(line.replace(/white-space/g, '')),
    )
    expect(offending).toEqual([])
  })

  it('catches a second literal on a theme-exempt line', () => {
    expect(colorLiterals("color: '#e85d04', // theme-exempt")).toEqual([])
    expect(colorLiterals("color: '#e85d04', fill: '#fff' // theme-exempt")).toEqual(['#fff'])
  })

  it('gives every themed token a light value', () => {
    const [dark, light] = THEME_CSS.split("[data-theme='light']")
    const missing = tokens(dark!).filter(
      (t) => !THEME_INDEPENDENT.includes(t) && !tokens(light!).includes(t),
    )
    expect(missing).toEqual([])
  })

  it('keeps theme-independent tokens out of the light block', () => {
    const light = THEME_CSS.split("[data-theme='light']")[1]!
    expect(tokens(light).filter((t) => THEME_INDEPENDENT.includes(t))).toEqual([])
  })
})
