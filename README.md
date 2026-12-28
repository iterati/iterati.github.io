# iterati.github.io

The landing page for my toys. React and TypeScript with Vite; every page is prerendered to static
HTML at build time, and React then wakes the mirror ball, the facet strips and the toy previews.
No backend, no tracking, and no requests but the site's own files.

```sh
pnpm install
pnpm dev        # the site as the build renders it, at http://localhost:5173
pnpm build      # writes docs/, which GitHub Pages serves from master /docs
pnpm typecheck
pnpm lint
pnpm exec vitest run test/prerender.test.ts
```

Commit `docs/` with the source: Pages serves it as it is (`docs/.nojekyll` keeps Jekyll off it).

## Where things are

| Address                     | What                      | Source                                                           |
| --------------------------- | ------------------------- | ---------------------------------------------------------------- |
| `/`                         | hello, toys, notes        | `src/pages/Home.tsx`, the words in `src/words.ts`                |
| `/about/`                   | About                     | `src/pages/About.tsx`                                            |
| `/notes/`, `/notes/<slug>/` | every note; one note      | `content/notes/<date>-<slug>.md` (see `content/notes/README.md`) |
| `/toys/<toy>/`              | a toy's page              | `content/toys/<toy>.md`                                          |
| `/bermuda/tapestry/`        | Tapestry itself           | `public/bermuda/`, Tapestry's own build copied in untouched      |
| `/bermuda/space/`           | Space itself              | `public/bermuda/`, the same build                                |
| `/bermuda/tori/`            | Tori itself               | `public/bermuda/`, the same build                                |
| `/bermuda/infinity/`        | Infinities itself         | `public/bermuda/`, the same build                                |
| `/bermuda/particles/`       | Particles itself          | `public/bermuda/`, the same build                                |
| `/bermuda/perspective/`     | Perspectives itself       | `public/bermuda/`, the same build                                |
| `/bermuda/`                 | sends on to `tapestry/`   | part of that build, as is `/bermuda/space.html`                  |
| `/space/`                   | Space's old address       | `public/space/`, sends on to `/bermuda/space/`                   |
| `/bauble/`                  | Bauble Playground itself  | `public/bauble/`, its own build copied in untouched              |
| `/toys/elements/`           | RhoDec's old page address | `public/toys/elements/`, sends on to `/toys/rhodec/`             |
| `/rhodec/`                  | the RhoDec designer       | `public/rhodec/`, its own build copied in untouched              |
| `/twinky/`                  | twinky itself             | `public/twinky/`, its own build copied in untouched              |
| `/404.html`                 | where old addresses land  | `src/pages/NotFound.tsx`                                         |

The previews' stills are in `public/media/`; the marks are `public/logo.svg` (the header),
`public/favicon.svg` and `public/mark.svg`. The build is `src/build/`: `content.ts` reads `content/`,
`prerender.tsx` writes each route into `docs/`.

A toy page's gallery shows `x-640.webp` for `x.jpg` and links to the full picture, so a new gallery
picture needs both files. Make the thumbnail 640 wide, WebP quality 82 with sharp YUV (without it,
thin coloured lines turn dull). A `.webp` in a gallery is an
animated loop, shown as it is, with no thumbnail, and has its first frame beside it as
`x-still.webp` for reduced motion; a photo `x-1200.webp` has `x-400.webp` beside it.
