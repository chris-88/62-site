// Builds the 62 Lower wordmark and mark as plain SVG (lettering converted to
// paths), writes the masters to brand/, the site's copies to public/, and the
// path data the site header draws inline to src/components/wordmark-paths.ts.
//
//   node scripts/brand/build.mjs    (or: npm run brand)
//
// The design: "62 Lower" in Geist, sentence case, with a short rule under the
// numerals, set like a house number over a door. The mark is the numerals and
// the rule alone. Change the numbers in DESIGN, never the SVG files by hand.

import { copyFileSync, mkdirSync, writeFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { inkBox, setText } from './outline.mjs'

const root = join(dirname(fileURLToPath(import.meta.url)), '..', '..')
const require = createRequire(import.meta.url)

export const COLOURS = {
  paper: '#f9f6f2', // --paper, light
  charcoal: '#211f1c', // --ink, light
  charcoalDeep: '#171614', // --paper, dark
  paperDark: '#edebe7', // --ink, dark
}

const DESIGN = {
  word: { weight: 640, size: 40, tracking: -0.012, space: 0.26 },
  rule: { gap: 0.15, thickness: 0.095 }, // in em of the wordmark
  mark: { size: 22.5, weight: 720, tile: 32, ruleHeight: 3, ruleGap: 2.25, radius: 3 },
}

const r2 = (n) => Math.round(n * 100) / 100

async function wordmark() {
  const { weight, size, tracking, space } = DESIGN.word
  const baseline = 100 // working baseline; the viewBox is cropped to the ink
  const box = await inkBox('62', { weight, size, tracking })
  const lowerBox = await inkBox('Lower', { weight, size, tracking })
  const x62 = -box.minX
  const six2 = await setText('62', { weight, size, tracking, x: x62, baseline })
  const xLower = box.width + space * size - lowerBox.minX
  const lower = await setText('Lower', { weight, size, tracking, x: xLower, baseline })
  const ruleY = baseline + DESIGN.rule.gap * size
  const ruleH = DESIGN.rule.thickness * size
  const top = baseline - Math.max(box.top, lowerBox.top)
  const width = xLower + lowerBox.maxX
  const height = ruleY + ruleH - top
  return {
    width: r2(width),
    height: r2(height),
    six2: six2.d,
    lower: lower.d,
    top,
    rule: { x: 0, y: r2(ruleY - top), w: r2(box.width), h: r2(ruleH) },
    oHeight: (await inkBox('o', { weight, size })).top,
  }
}

/** Move every absolute coordinate pair in a path by (dx, dy). fontkit emits only M, L, Q, C, Z. */
function shift(d, dx, dy) {
  return d.replace(/([MLQC])([^MLQCZ]*)/g, (_, cmd, args) => {
    const nums = args
      .trim()
      .split(/[\s,]+/)
      .filter(Boolean)
      .map(Number)
    const moved = nums.map((n, i) => r2(i % 2 === 0 ? n + dx : n + dy))
    return cmd + moved.join(' ')
  })
}

async function mark() {
  const { size, weight, tile, ruleHeight, ruleGap } = DESIGN.mark
  const box = await inkBox('62', { weight, size })
  const blockH = box.top + ruleGap + ruleHeight
  const baseline = (tile - blockH) / 2 + box.top
  const x = tile / 2 - box.width / 2 - box.minX
  const n = await setText('62', { weight, size, x, baseline })
  return {
    d: n.d,
    rule: { x: r2(x + box.minX), y: r2(baseline + ruleGap), w: r2(box.width), h: ruleHeight },
  }
}

function svg({ viewBox, title, body, width, height }) {
  const size = width ? ` width="${width}" height="${height}"` : ''
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${viewBox}"${size} role="img" aria-label="${title}">
<title>${title}</title>
${body}
</svg>
`
}

async function main() {
  const w = await wordmark()
  const d = shift(w.six2 + w.lower, 0, -w.top)
  const { rule } = w
  const ink = (fill) =>
    `<path fill="${fill}" d="${d}"/>\n<rect fill="${fill}" x="${rule.x}" y="${rule.y}" width="${rule.w}" height="${rule.h}"/>`

  // Clear space: the height of the "o" on every side.
  const pad = r2(w.oHeight)
  const padded = (bg, fg) => {
    const vw = r2(w.width + 2 * pad)
    const vh = r2(w.height + 2 * pad)
    return svg({
      viewBox: `0 0 ${vw} ${vh}`,
      title: '62 Lower',
      body: `<rect width="${vw}" height="${vh}" fill="${bg}"/>\n<g transform="translate(${pad} ${pad})">\n${ink(fg)}\n</g>`,
    })
  }
  const tight = (fg) =>
    svg({ viewBox: `0 0 ${w.width} ${w.height}`, title: '62 Lower', body: ink(fg) })

  const m = await mark()
  const t = DESIGN.mark.tile
  const markInk = (fill) =>
    `<path fill="${fill}" d="${m.d}"/>\n<rect fill="${fill}" x="${m.rule.x}" y="${m.rule.y}" width="${m.rule.w}" height="${m.rule.h}"/>`
  const tile = (bg, fg, radius = DESIGN.mark.radius) =>
    svg({
      viewBox: `0 0 ${t} ${t}`,
      title: '62 Lower',
      body: `<rect width="${t}" height="${t}" rx="${radius}" fill="${bg}"/>\n${markInk(fg)}`,
    })
  const markMono = svg({ viewBox: `0 0 ${t} ${t}`, title: '62 Lower', body: markInk('#000') })

  const { paper, charcoal } = COLOURS
  const files = {
    'wordmark-charcoal-on-paper.svg': padded(paper, charcoal),
    'wordmark-paper-on-charcoal.svg': padded(charcoal, paper),
    'wordmark-charcoal.svg': tight(charcoal),
    'wordmark-paper.svg': tight(paper),
    'wordmark-mono.svg': tight('#000'),
    'mark-charcoal-on-paper.svg': tile(paper, charcoal),
    'mark-paper-on-charcoal.svg': tile(charcoal, paper),
    'mark-mono.svg': markMono,
  }
  mkdirSync(join(root, 'brand'), { recursive: true })
  for (const [name, content] of Object.entries(files)) {
    writeFileSync(join(root, 'brand', name), content)
  }

  // The site's copies. The favicon is the reversed tile: it holds up on light
  // and dark browser tabs alike.
  writeFileSync(join(root, 'public', 'favicon.svg'), files['mark-paper-on-charcoal.svg'])
  // Square-cornered master for the apple-touch icon (iOS rounds it itself).
  writeFileSync(join(root, 'brand', 'mark-paper-on-charcoal-square.svg'), tile(charcoal, paper, 0))

  // The header draws the wordmark inline in currentColor, so it follows the theme.
  writeFileSync(
    join(root, 'src', 'components', 'wordmark-paths.ts'),
    `// Generated by scripts/brand/build.mjs. Do not edit by hand.

export const wordmarkViewBox = '0 0 ${w.width} ${w.height}'
export const wordmarkPath =
  '${d}'
export const wordmarkRule = { x: ${rule.x}, y: ${rule.y}, width: ${rule.w}, height: ${rule.h} }
`,
  )

  // Geist travels with the brand folder so its pages open from disk.
  mkdirSync(join(root, 'brand', 'fonts'), { recursive: true })
  const pkg = dirname(require.resolve('@fontsource-variable/geist/package.json'))
  copyFileSync(
    join(pkg, 'files', 'geist-latin-wght-normal.woff2'),
    join(root, 'brand', 'fonts', 'geist-latin-wght-normal.woff2'),
  )
  copyFileSync(join(pkg, 'LICENSE'), join(root, 'brand', 'fonts', 'LICENSE-Geist.txt'))

  console.log(
    `wordmark ${w.width} x ${w.height}, clear space ${pad}; mark ${t} x ${t}; ${Object.keys(files).length} masters written`,
  )
}

await main()
