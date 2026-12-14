# 62-site

The public website for 62 Lower, served at **62lower.ie**. One static page for owners of established Irish businesses: who 62 Lower is, what it offers, how a conversation would go, and straight answers to the usual questions. No backend, no form, no cookies, no tracking, no third-party scripts or fonts.

The page carries `noindex, nofollow` until it is ready to be found.

## Stack

Vite, React and TypeScript (strict), Tailwind CSS 4, Geist (self-hosted). Vitest and Testing Library for unit tests, Playwright for the smoke test, oxlint and Prettier. Node 24 (`.nvmrc`). Deployed to GitHub Pages by GitHub Actions on every push to `main`.

## Run it

```bash
nvm use
npm install
npm run dev          # http://localhost:5173
```

## Commands

```bash
npm run typecheck    # tsc -b, strict
npm run lint         # oxlint, warnings fail
npm run format       # prettier --write
npm run format:check
npm test             # vitest
npm run build        # typecheck, then build to dist/
npm run preview      # serve dist/ on :4173
npm run test:e2e     # Playwright smoke test against the built site (build first)
```

## Changing the words

All the wording is in **`src/content/site.ts`**. Layout never holds copy, so a wording change is an edit to that file only. Read the copy rules in `CLAUDE.md` first.

Contact and company details are in **`src/content/config.ts`**: `email`, `phone`, `companyNumber` and `registeredOffice`, all optional. Anything unset is not shown; with no email or phone the contact section says "Contact details will be here shortly."

## Changing the look

Colours are tokens at the top of **`src/index.css`**: paper, ink, muted, rule and one sage accent, with a dark set that follows the device. Keep text at 4.5:1 contrast or better in both themes.

## Deploying

Push to `main`. `.github/workflows/deploy.yml` runs typecheck, lint, format check, tests, the build and the smoke test, then publishes `dist/` to GitHub Pages. `public/CNAME` holds the custom domain and must stay `62lower.ie`. No environment variables or secrets are needed.
