// Renders the raster assets and the sample letter from the SVG masters, in
// headless Chromium (Playwright, already a dev dependency for the smoke test).
//
//   node scripts/brand/render.mjs    (or: npm run brand, after build.mjs)
//
// Writes public/favicon-32.png, public/apple-touch-icon.png, public/og.png and
// brand/letter-sample.pdf with brand/letter-preview.png. Needs `npx playwright install chromium` once.

import { readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { chromium } from '@playwright/test'

const root = join(dirname(fileURLToPath(import.meta.url)), '..', '..')
const brand = (name) => join(root, 'brand', name)
const read = (name) => readFileSync(brand(name), 'utf8')
const fontUrl = pathToFileURL(brand('fonts/geist-latin-wght-normal.woff2')).href

const PAPER = '#f9f6f2'
const CHARCOAL = '#211f1c'
const MUTED = '#645f5c'
const OG_LINE = 'A good next chapter for the business you built.'

const browser = await chromium.launch()

async function png(svgFile, size, out) {
  const page = await browser.newPage({ viewport: { width: size, height: size } })
  await page.setContent(
    `<style>*{margin:0}svg{display:block;width:${size}px;height:${size}px}</style>${read(svgFile)}`,
  )
  await page.screenshot({ path: join(root, out), omitBackground: true })
  await page.close()
}

await png('mark-paper-on-charcoal.svg', 32, 'public/favicon-32.png')
await png('mark-paper-on-charcoal-square.svg', 180, 'public/apple-touch-icon.png')

// Social sharing image: paper, the wordmark, the hero line. Set like the
// letterhead, left-aligned on a margin, nothing else.
{
  const page = await browser.newPage({ viewport: { width: 1200, height: 630 } })
  await page.setContent(`<!doctype html><html><head><style>
@font-face { font-family: Geist; src: url('${fontUrl}') format('woff2'); font-weight: 100 900; }
* { margin: 0 }
body { width: 1200px; height: 630px; background: ${PAPER}; color: ${CHARCOAL}; font-family: Geist, sans-serif;
  display: flex; flex-direction: column; justify-content: space-between; padding: 96px 104px 88px; box-sizing: border-box; }
.mark svg { display: block; height: 62px; width: auto; }
h1 { font-size: 62px; line-height: 1.08; font-weight: 600; letter-spacing: -0.03em; max-width: 900px; text-wrap: balance; }
p { font-size: 26px; color: ${MUTED}; border-top: 1.5px solid #d9d5cf; padding-top: 22px; }
</style></head><body>
<div class="mark">${read('wordmark-charcoal.svg')}</div>
<div><h1>${OG_LINE}</h1></div>
<p>62lower.ie</p>
</body></html>`)
  await page.evaluate(() => document.fonts.ready)
  await page.screenshot({ path: join(root, 'public/og.png') })
  await page.close()
}

// The sample letter, printed as the founder would from a browser.
{
  const page = await browser.newPage()
  await page.goto(pathToFileURL(brand('letter.html')).href)
  await page.evaluate(() => document.fonts.ready)
  // A picture of the page for the brand sheet.
  await page.setViewportSize({ width: 900, height: 1200 })
  await page.locator('.sheet').screenshot({ path: brand('letter-preview.png') })
  await page.pdf({
    path: brand('letter-sample.pdf'),
    preferCSSPageSize: true,
    printBackground: true,
  })
  await page.close()
}

await browser.close()
console.log(
  'rendered favicon-32.png, apple-touch-icon.png, og.png, letter-sample.pdf, letter-preview.png',
)
