# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

Package manager is **bun** (CI uses `bun install --frozen-lockfile`; `bun.lockb` is the source of truth, not
`package-lock.json`).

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

Next.js 15 App Router portfolio site, **statically exported** (`output: 'export'` in `next.config.mjs`) and deployed to
GitHub Pages via `.github/workflows/deploy.yml` on push to `main`. Because it is a static export, there is no runtime
server — API routes, server actions, and server-side fetches all resolve at **build time**, and dynamic pages must be
pre-rendered.

Key consequences of static export:

- `images.unoptimized: true` — no Next.js image optimization at runtime.
- `basePath` is driven by `NEXT_PUBLIC_BASE_PATH`; production `metadataBase` is `https://shamsow.github.io`. When
  constructing internal links/assets, respect the base path.
- ESLint errors do **not** fail the build (`eslint.ignoreDuringBuilds: true`) — run `bun run lint` manually.

### Layout & navigation

- `src/app/layout.js` is the root shell: a persistent `SideMenu` + `MenuContent` (desktop) with `{children}` rendered
  alongside. On mobile, `FloatingHeader` renders `MobileDrawer` (a `vaul` drawer wrapping `MenuContent`). Shared shell
  components live in `src/components/layout`.
- Live navigation is controlled by `LINKS` in `src/config/site.js`. Keep it in sync with Home (`/`), Journey
  (`/journey`), Publications (`/publications`), Travels (`/travels`), and Writing (`/writing`). Keyboard shortcuts
  `1`–`5` follow this order.

### Feature ownership

- Keep `src/app` files thin: they own routing, metadata, static parameter generation, and composition of feature views.
- Page presentation, static data, and domain-specific helpers live in `src/features/<feature>`.
- Shared page elements live in `src/components/shared`; shadcn primitives remain in `src/components/ui`.
- `src/config` owns site metadata, profiles, and navigation. Keep `src/lib` for genuinely cross-feature utilities.
- Prefer direct imports instead of feature barrel files so server/client boundaries remain visible.

### Content sources

Journey and publication content is **local JSON**, read directly at build time — there are no external content APIs:

- `src/features/journey/data/journey.json` → `/journey`
- `src/features/publications/data/publications.json` → `/publications`
- Home (`/`) and Travels (`/travels`) have their content inline in the page/component.
- `archive/projects.json` is a retired data file kept for reference only; nothing imports it.

Journey descriptions are Markdown, rendered client-side via `markdown-to-jsx` in
`src/components/shared/markdown-renderer.js`.

### Travels map

`/travels` renders a world map via `react-simple-maps` + `topojson-client`, using country topology from the
**`visionscarto-world-atlas`** npm package (`world/110m.json`) — not a file in `public/`. The map and page presentation
live in `src/features/travels`.

### Writing

Authored MDX stays in `src/content/writing`. Writing UI lives in `src/features/writing/components`, authoring components
and the registry in `src/features/writing/mdx`, and discovery/tree/RSS helpers in `src/features/writing/lib`. The
required `src/mdx-components.js` is a thin bridge to the feature registry. Nested routes, draft inheritance,
`/writing.xml`, sitemap entries, and base-path behavior are generated at build time.

#### Writing style

- Write in a candid, reflective first person grounded in lived work.
- Open with a direct observation, tension, or lesson; reach the thesis early.
- Keep the emotional register calm, curious, pragmatic, and understated.
- Sound confident without claiming mastery; acknowledge limits and uncertainty plainly.
- Prefer concrete systems, decisions, and examples over abstract career language.
- Use one clear metaphor when it sharpens the idea; carry it through rather than stacking analogies.
- Make strong judgments when experience supports them, then explain the reasoning or tradeoff.
- Preserve nuance; avoid hype, false dichotomies, sweeping claims, and needless contrarianism.
- Favor plain language, contractions, short paragraphs, and varied sentence rhythm.
- Never use em dashes (`—`). Rewrite with commas, parentheses, colons, or separate sentences.
- Let technical detail serve the lesson; do not turn reflective posts into exhaustive tutorials.
- Use MDX visuals only when they clarify a relationship that prose cannot express as cleanly.
- End by returning to the central tension, lesson, or metaphor with a concise final line.
- Preserve Sadat's natural voice; do not polish prose into marketing copy or generic AI phrasing.

### Conventions

- Import alias `@/*` → `src/*` is configured in `tsconfig.json`, which also supports JavaScript. Use it rather than
  relative paths.
- Codebase is mostly `.js`/`.jsx` with a few `.tsx` components; `pageExtensions` allows js/jsx/ts/tsx.
- `src/components/ui/` is shadcn/ui (config in `components.json`); Tailwind v4 + `tailwind-merge`. Prefer composing
  existing UI primitives.
- ESLint flat config (`eslint.config.mjs`) ignores `.next/` and `out/`; `.tsx` files get `react-in-jsx-scope` disabled
  to match Next's automatic JSX runtime. Prettier + tailwind class sorting are enforced; run `bun run prettier` before
  committing formatting-sensitive changes.
