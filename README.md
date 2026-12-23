# qlfzn-dev

Aqil's personal site, built with [Astro](https://astro.build) on the
[Terrazzo](https://github.com/trivedi-vatsal/astro-terrazzo) theme (MIT, see `LICENSE`).

```sh
pnpm install
pnpm dev
```

- Home page copy, projects and playlist: `src/data/home.ts`
- Films: read from Letterboxd at build time (`src/data/films.ts`), so redeploy to refresh
- Notes: add Markdown files to `src/content/blog/`
- Colours: `packages/ui/styles.css`
- Set `SITE_URL` to your domain when building
