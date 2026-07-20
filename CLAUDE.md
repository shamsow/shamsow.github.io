# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

Package manager is **bun** (CI uses `bun install --frozen-lockfile`; `bun.lockb` is the source of truth, not `package-lock.json`).

```bash
bun i              # install
bun dev            # local dev server (localhost:3000)
bun run build      # static export to ./out
bun run lint       # eslint .
bun run lint:fix   # eslint --fix
bun run prettier   # format all files
bun run clear-cache # rm -rf .next
```

There is no test suite. `next-unused` (`bun run unused`) reports unused exports.

## Architecture

Next.js 15 App Router portfolio site, **statically exported** (`output: 'export'` in `next.config.mjs`) and deployed to GitHub Pages via `.github/workflows/deploy.yml` on push to `main`. Because it is a static export, there is no runtime server — API routes, server actions, and server-side fetches all resolve at **build time**, and dynamic pages must be pre-rendered.

Key consequences of static export:
- `images.unoptimized: true` — no Next.js image optimization at runtime.
- `basePath` is driven by `NEXT_PUBLIC_BASE_PATH`; production `metadataBase` is `https://shamsow.github.io`. When constructing internal links/assets, respect the base path.
- ESLint errors do **not** fail the build (`eslint.ignoreDuringBuilds: true`) — run `bun run lint` manually.

### Layout & navigation
- `src/app/layout.js` is the root shell: a persistent `SideMenu` + `MenuContent` (desktop) with `{children}` rendered alongside. On mobile, `FloatingHeader` renders `MobileDrawer` (a `vaul` drawer wrapping `MenuContent`). Geist fonts, `data-theme="light"`.
- **Which pages are live is controlled by `LINKS` in `src/lib/constants.js`.** There are exactly four routes, and each has a real directory under `src/app/`: Home (`/`), Journey (`/journey`), Publications (`/publications`), Travels (`/travels`). Keep `LINKS` and the route dirs in sync — this project was cleaned of the original template's unused routes/feature stacks (writing/projects/workspace/bookmarks, Contentful, Raindrop, Supabase, MDX), so don't reintroduce references to them.

### Content sources
All page content is **local JSON**, read directly at build time — there are no external content APIs:
- `src/app/journey/journey.json` → `/journey`
- `src/app/publications/publications.json` → `/publications`
- Home (`/`) and Travels (`/travels`) have their content inline in the page/component.
- `archive/projects.json` is a retired data file kept for reference only; nothing imports it.

Journey descriptions are Markdown, rendered client-side via `markdown-to-jsx` in `src/components/markdown-renderer.js` (dynamically imported by `journey-card.js`).

### Travels map
`/travels` renders a world map via `react-simple-maps` + `topojson-client`, using country topology from the **`visionscarto-world-atlas`** npm package (`world/110m.json`) — not a file in `public/`. Map component is `src/components/travels/map.tsx`; visited countries and annotations are defined in `src/app/travels/page.js`.

### Conventions
- Import alias `@/*` → `src/*` (see `jsconfig.json`). Use it rather than relative paths.
- Codebase is mostly `.js`/`.jsx` with a few `.tsx` components; `pageExtensions` allows js/jsx/ts/tsx.
- `src/components/ui/` is shadcn/ui (config in `components.json`); Tailwind v4 + `tailwind-merge`. Prefer composing existing UI primitives.
- ESLint flat config (`eslint.config.mjs`) ignores `.next/` and `out/`; `.tsx` files get `react-in-jsx-scope` disabled to match Next's automatic JSX runtime. Prettier + tailwind class sorting are enforced; run `bun run prettier` before committing formatting-sensitive changes.
