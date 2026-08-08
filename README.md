# Portfolio

<br>
<br>

## Overview

- `/` — Home page.
- `/writing` — Local MDX development blog.
- `/writing/[slug]` — Statically rendered writing entries.
- `/journey` — Journey page.
- `/publications` — Academic publications.
- `/travels` — Interactive travel map.

## Running Locally

```bash
$ bun i
$ bun dev
```

## Writing

Posts live in `src/content/writing` as `.mdx` files. Duplicate an existing post, use a lowercase kebab-case filename for
its URL, and keep `draft: true` until it is ready to publish. Drafts appear locally but are excluded from production
pages, RSS, and the sitemap.

Required frontmatter fields are `title`, `description`, and `publishedAt`. Optional fields are `updatedAt`, `tags`, and
`draft`. Dates use the `YYYY-MM-DD` format. Invalid metadata fails the build with the relevant filename.

Reusable MDX components are registered in `src/features/writing/mdx/mdx-components.js`. The required
`src/mdx-components.js` file is only a thin bridge to that feature registry.

Callouts support `note`, `tip`, and `warning` types. They share a monochrome background and use icon color to
distinguish the type.

Posts can remain flat or use directories for nested collections:

```text
src/content/writing/
├── flat-post.mdx
└── weekly-log/
    ├── index.mdx
    └── 2026/
        ├── index.mdx
        └── week-32.mdx
```

An `index.mdx` file makes its directory a post. The example above maps to `/writing/flat-post`, `/writing/weekly-log`,
`/writing/weekly-log/2026`, and `/writing/weekly-log/2026/week-32`. Nesting depth is unrestricted, although shallow
structures are easier to navigate. A draft directory index also excludes all of its descendants from production.

Use `kind: collection` for directory landing pages, `kind: entry` for logs or series entries, and `kind: post` for
regular articles. The optional `order` field controls sibling order and `navigationTitle` provides a shorter sidebar and
breadcrumb label.

## Tech Stack

- [Next.js](https://nextjs.org)
- [Tailwind CSS](https://tailwindcss.com)
- [shadcn/ui](https://ui.shadcn.com)

## Project Structure

Route files in `src/app` own Next.js routing exports, metadata, and static parameter generation. Page presentation,
feature data, and feature-specific helpers live under `src/features/home`, `journey`, `publications`, `travels`, and
`writing`. Shared navigation and shell components live in `src/components/layout`, reusable page elements in
`src/components/shared`, and shadcn primitives in `src/components/ui`. Site metadata, profiles, and navigation are in
`src/config/site.js`; `src/lib` is reserved for cross-feature utilities.

## Repo Activity

![Alt](https://repobeats.axiom.co/api/embed/2d43636ebc156829d3e99c6f8c2b68d5aa6ebf93.svg 'Repobeats analytics image')
