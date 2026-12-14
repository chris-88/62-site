// Turns Geist lettering into SVG path data, so the wordmark and mark render
// the same everywhere without loading a font. Geist is the site's own face
// (SIL Open Font License), read from the self-hosted @fontsource package.

import { readFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import * as fontkit from 'fontkit'
import { decompress } from 'wawoff2'

const require = createRequire(import.meta.url)
const fontFile = require.resolve('@fontsource-variable/geist/files/geist-latin-wght-normal.woff2')

let base
async function font() {
  if (!base) base = fontkit.create(Buffer.from(await decompress(readFileSync(fontFile))))
  return base
}

const round = (n) => Math.round(n * 100) / 100

/** Round every number in an SVG path to two decimals. */
function tidy(d) {
  return d.replace(/-?\d*\.?\d+(e-?\d+)?/g, (n) => String(round(Number(n))))
}

/**
 * Set a string in Geist and return its outline.
 * @param {string} text
 * @param {{ weight: number, size: number, x?: number, baseline: number, tracking?: number }} o
 *   size in px (the em), tracking in em, baseline is the y of the baseline.
 * @returns {Promise<{ d: string, width: number, capHeight: number, xHeight: number }>}
 */
export async function setText(text, { weight, size, x = 0, baseline, tracking = 0 }) {
  const f = (await font()).getVariation({ wght: weight })
  const s = size / f.unitsPerEm
  const run = f.layout(text)
  let pen = x
  const parts = []
  run.glyphs.forEach((glyph, i) => {
    const pos = run.positions[i]
    parts.push(
      glyph.path
        .scale(s, -s)
        .translate(pen + pos.xOffset * s, baseline)
        .toSVG(),
    )
    pen += pos.xAdvance * s
    if (i < run.glyphs.length - 1) pen += tracking * size
  })
  // The width runs to the end of the last glyph's advance, less its right
  // side-bearing, so a right-aligned rule meets the ink.
  const last = run.glyphs.at(-1)
  const rsb = last ? (last.advanceWidth - last.bbox.maxX) * s : 0
  return {
    d: tidy(parts.join('')),
    width: round(pen - x - rsb),
    capHeight: round(f['OS/2'].capHeight * s),
    xHeight: round(f['OS/2'].xHeight * s),
  }
}

/** The ink box of a string, for optical centring. */
export async function inkBox(text, { weight, size, tracking = 0 }) {
  const f = (await font()).getVariation({ wght: weight })
  const s = size / f.unitsPerEm
  const run = f.layout(text)
  let pen = 0
  let minX = Infinity
  let maxX = -Infinity
  let minY = Infinity
  let maxY = -Infinity
  run.glyphs.forEach((glyph, i) => {
    const b = glyph.bbox
    if (b.minX !== Infinity && b.maxX > b.minX) {
      minX = Math.min(minX, pen + b.minX * s)
      maxX = Math.max(maxX, pen + b.maxX * s)
      minY = Math.min(minY, b.minY * s)
      maxY = Math.max(maxY, b.maxY * s)
    }
    pen += run.positions[i].xAdvance * s
    if (i < run.glyphs.length - 1) pen += tracking * size
  })
  return { minX, maxX, width: maxX - minX, top: maxY, bottom: minY }
}
