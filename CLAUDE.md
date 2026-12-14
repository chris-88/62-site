# CLAUDE.md

Guidance for an agent working on this repo. Read it fully before changing anything, and treat the Definition of Done as the bar for every change.

## What this is

The public website for 62 Lower at `62lower.ie`: one static page for owners of established Irish businesses who are thinking about stepping back. It is a first page, not a funnel. It gives no valuation, takes no data, and has no form. There is no backend.

The reader is careful, has been cold-called by brokers, reads slowly on a phone or a laptop, and will probably show the page to their accountant. Everything about the page should tell them these people are straight and that talking costs nothing.

## Stack

Vite + React + TypeScript (strict, `noUncheckedIndexedAccess`, no `any`), Tailwind CSS 4 via `@tailwindcss/vite`, Geist from `@fontsource-variable/geist` (self-hosted). Vitest + Testing Library, Playwright for the smoke test, oxlint, Prettier with `prettier-plugin-tailwindcss`. Node 24 (`.nvmrc`), npm. GitHub Pages via GitHub Actions.

One route and in-page `#` links, so there is no router. Add one only if a second page arrives (and then use `HashRouter` for Pages).

## Where things live

- `src/content/site.ts`: every word on the page, typed. Layout never holds copy.
- `src/content/config.ts`: contact and company details (`email`, `phone`, `companyNumber`, `registeredOffice`). All optional, all unset until supplied; unset means not shown.
- `src/components/`: header, hero, sections, contact, footer, and `ui.tsx` for the shared column, section and button styles.
- `src/index.css`: the colour tokens (light, and dark under `prefers-color-scheme`).
- `e2e/smoke.spec.ts`: the Playwright smoke test against `vite preview`.
- `public/CNAME`: must stay `62lower.ie`.

## Copy rules

The copy in `site.ts` is agreed wording. Do not add claims, numbers, testimonials, logos, names of people or new sections. If wording looks wrong, raise it rather than changing it.

- 62 Lower is new and has not bought a business. Never imply a track record, completed purchases, funding in place or a guaranteed price.
- No pressure, and no playing on age, health or retirement worries. Never mention age.
- Always point to the owner's own independent advice.
- Nothing about the founders or private reasons. No ownership claims.
- No form, no tracking, no cookies, no third-party scripts or fonts. `index.html` keeps `<meta name="robots" content="noindex, nofollow">` until told otherwise.
- Irish English, plain words, short sentences, sentence case. No exclamation marks, no superlatives, no "solutions", "journey", "unlock", "seamless".

## Look

A well-set letter from a serious, modest company. Light by default (warm paper, charcoal ink), dark following the device, one sage accent used sparingly for the main action and small marks. One column, generous type (body 18px on a laptop, 17px on a phone), real hierarchy, calm spacing. No stock imagery, emoji, icon grids, gradients, card layouts or animation beyond a gentle hover and focus. Phone first: check 320, 390 and 1280 wide, in light and dark.

## Accessibility

Semantic landmarks, exactly one `h1`, visible focus, text contrast of 4.5:1 or better in both themes, tap targets at least 44px, questions usable by keyboard (native `<details>`), reduced motion respected, and no sideways scroll at 320px with text at 200%.

## Definition of Done

- [ ] `npm run typecheck`, `npm run lint`, `npm run format:check` and `npm test` pass.
- [ ] `npm run build` passes, then `npm run test:e2e` passes against the build.
- [ ] Changed behaviour has tests that check what a reader sees, not implementation detail.
- [ ] Copy changes keep the copy rules above; layout changes are checked in a browser at 320, 390 and 1280, light and dark.
- [ ] Nothing reaches the page from another origin, and no cookie is set (the smoke test checks this).
- [ ] No secrets and no environment variables: the site needs none.
- [ ] Conventional Commits, one concern each. No drive-by reformatting.

If an item can't be met, say so plainly rather than skipping it.

## Commands

```bash
npm run dev            # local dev server on :5173
npm run typecheck      # tsc -b
npm run lint           # oxlint, warnings fail
npm run format         # prettier --write
npm run format:check
npm test               # vitest run
npm run test:coverage
npm run build          # typecheck + production build
npm run preview        # serve dist/ on :4173
npm run test:e2e       # Playwright smoke test (build first)
```

## CI and deploy

- `.github/workflows/ci.yml` runs on every pull request and push to `main`: typecheck, lint, format check, tests with coverage, build, Playwright smoke test.
- `.github/workflows/deploy.yml` runs the same gate on `main`, then publishes `dist/` to GitHub Pages. No secrets are used.
- Dependabot watches npm and Actions weekly.
