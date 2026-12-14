# 62 Lower brand kit

Open `index.html` from disk for the one-page brand sheet: the marks, clear space and minimum sizes, colour with contrast ratios, type, voice, the email signature and the letterhead.

The wordmark is "62 Lower" in Geist, sentence case, with a short rule under the numerals, the way a house number sits over a door. The mark is the numerals and the rule alone. Both are outlines, so they render the same everywhere without a font.

## Files

| File                                | Use it for                                                                                                                                  |
| ----------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------- |
| `index.html`                        | The brand sheet. Start here.                                                                                                                |
| `wordmark-charcoal-on-paper.svg`    | The default wordmark, with its clear space and a paper background built in. Documents, slides, anything on a light page.                    |
| `wordmark-paper-on-charcoal.svg`    | The same on a charcoal background. Dark pages only; never on a photograph.                                                                  |
| `wordmark-charcoal.svg`             | Charcoal, no background, cropped to the ink. When you set the clear space yourself (the letterhead and the social image use it).            |
| `wordmark-paper.svg`                | Paper-coloured, no background. On a dark surface that you control.                                                                          |
| `wordmark-mono.svg`                 | Black, no background. One-colour print, stamps, fax; recolour to any single ink.                                                            |
| `mark-charcoal-on-paper.svg`        | The compact mark on a paper tile. Avatars and profile pictures on light surfaces.                                                           |
| `mark-paper-on-charcoal.svg`        | The compact mark on a charcoal tile. The favicon; avatars where a light tile would glare.                                                   |
| `mark-paper-on-charcoal-square.svg` | The same with square corners, the source for the apple-touch icon (iOS rounds it).                                                          |
| `mark-mono.svg`                     | The compact mark in black, no tile. One-colour use at small sizes.                                                                          |
| `email-signature.html`              | The founder's Gmail signature, with paste instructions at the top.                                                                          |
| `email-signature.txt`               | The plain-text signature, for clients that do not take HTML.                                                                                |
| `letter.html`                       | The A4 letterhead and letter template. Open in Chrome, fill the highlighted fields (the postal address is required), print to PDF or paper. |
| `letter-sample.pdf`                 | What `letter.html` prints as, with its fields unfilled. A reference, not a letter to send.                                                  |
| `letter-preview.png`                | A picture of the letter, shown on the brand sheet.                                                                                          |
| `fonts/`                            | Geist (SIL Open Font License, licence included), so the sheet and the letter render in the brand face from disk.                            |

The site's own copies live in `public/`: `favicon.svg`, `favicon-32.png`, `apple-touch-icon.png` and `og.png` (the 1200 x 630 social sharing image). The header draws the wordmark inline from `src/components/wordmark-paths.ts`.

## Rules in short

- Clear space: the height of the "o" on every side.
- Minimum size: wordmark 80px wide on screen or 25mm in print; below that, the mark, which holds to 16px or 6mm.
- Charcoal `#211f1c` on paper `#f9f6f2`. Sage `#3e6550` is for the site's main action and small marks, never the logo.
- Do not stretch, outline, shadow, rotate, re-set in another face, or lock up with a strapline.
- Wording to owners (letters, emails) needs separate approval. The letter body here is sample text, not for sending.
- No company details, "Limited", numbers or placeholders anywhere. Leave them out until they exist.

## Regenerating

Everything is generated; edit the scripts, not the outputs.

```bash
npx playwright install chromium   # once
npm run brand
```

`scripts/brand/build.mjs` sets the lettering in Geist, converts it to paths and writes the SVGs here, `public/favicon.svg` and `src/components/wordmark-paths.ts`. `scripts/brand/render.mjs` then renders the PNGs, the letter preview and `letter-sample.pdf` in headless Chromium. Change the design numbers in `DESIGN` at the top of `build.mjs`.
