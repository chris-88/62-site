# 62-site

The public site and gated family wiki for 62 Lower Holdings, served at **62lower.ie**.

Stack: Vite + React + TypeScript, Tailwind 4, shadcn (base-nova), Supabase auth, deployed to GitHub Pages. Same toolchain as `return-to-play`.

## Run it

```bash
npm install
npm run dev        # http://localhost:5173
```

The local `.env` ships with placeholder Supabase values and `VITE_AUTH_DISABLED=true`, so the gated wiki is fully viewable without a backend. See the auth note below.

Other scripts: `npm run build`, `npm run typecheck`, `npm run lint`, `npm run format`, `npm run test`.

## What's here

- **Public landing** (`/`): motto, wordmark, one restrained line, a way in. Leaks nothing. `src/pages/LandingPage.tsx`.
- **Sign in** (`/sign-in`): Supabase email/password. `src/pages/SignInPage.tsx`.
- **Gated wiki** (`/wiki/*`): sidebar sections and markdown pages, behind `RequireAuth`. `src/pages/wiki/`.

## Editing the content

All wiki content is **placeholder** and lives in one file: **`src/content/pages.ts`**. Edit the `markdown` fields and the `sections`/`pages` lists to shape it. The dev server hot-reloads.

The app only reads content through `src/lib/pages.ts`. That indirection is deliberate: later, content moves to the `62-pages` repo and the Supabase `pages` table, and only `src/lib/pages.ts` changes. Nothing else in the app touches the content source.

## Tuning the look

Everything keys off tokens in **`src/index.css`**. The two you'll actually touch:

- `--brand` (in the `.dark` block): the sage green accent.
- `--background` (in the `.dark` block): the charcoal. Raise/lower the first oklch number for lighter/darker.

The site is dark-first (`index.html` sets `class="dark"`).

## Auth: the dev bypass

`RequireAuth` honours `VITE_AUTH_DISABLED=true` and lets anyone through. This is for local skeleton work only. The deploy workflow never sets it, so **production always gates**. Remove the flag from your `.env` the moment real content exists.

Note: `authenticated` is not `authorized`. Before real content goes in, Supabase must be invite-only (open signup disabled) or gated by an allowlist, or any stranger who signs up gets in. See the vault's `site-architecture` note.

## Deploy

`.github/workflows/deploy.yml` builds and publishes to GitHub Pages on push to `main`. It needs two repo secrets:

- `VITE_SUPABASE_URL`
- `VITE_SUPABASE_ANON_KEY` (anon key only, never the service_role key)

`public/CNAME` holds `62lower.ie` and is copied into the build.
