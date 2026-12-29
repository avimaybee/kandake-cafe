# Deploying the Kandake concept with Cloudflare Pages

The site is a static Vite build. All images and fonts ship with the frontend. The invitation is composed in the browser. The project uses no runtime environment variables, backend, Functions, database, or secrets.

## Connect GitHub

1. In [Cloudflare](https://dash.cloudflare.com/), open **Workers & Pages** and choose the **Pages** flow for importing an existing Git repository.
2. Authorize access to [avimaybee/kandake-cafe](https://github.com/avimaybee/kandake-cafe) and select it. Access to this repository alone is sufficient.
3. Confirm the settings below. Saving and deploying creates a public Pages site.

| Setting | Value |
| --- | --- |
| Project name | `kandake-cafe` |
| Production branch | `main` |
| Framework preset | React (Vite) |
| Root directory | Repository root, leave blank |
| Build command | `npm run build` |
| Build output directory | `dist` |
| Node.js | `24.16.0`, supplied by `.node-version` |
| Environment variables | None |

The repository includes a Pages [Wrangler configuration](../wrangler.jsonc) with the output directory. Keep its project name in sync with the name selected in Cloudflare. Pages handles the installation and build. Use the Pages workflow without a Workers deploy command.

## Verify locally

Use Node.js 24.16.0 with npm.

```sh
npm ci
npm run build
npx wrangler@4 pages dev
```

Open the local address printed by Wrangler. Check the root, `/?lang=ro#menu`, and `/?lang=hu#visit`. The URL hash stays in the browser. Try opening the book, turning an event poster, and downloading an invitation. The production HTML and the hashed files in `dist/assets` are served separately. The optional portable demo is built outside `dist`.

Vite copies [the response headers](../public/_headers) into `dist`. Only the content-hashed files under `/assets/` receive the long-lived immutable cache policy. The HTML can refresh between builds.

## Before a public café launch

The concept keeps its existing `noindex,nofollow` directive in [index.html](../index.html). This requests exclusion from search results. Anyone with a public URL can still visit. Review the [content notes](Research.md) and remove the directive when the café wants search indexing on an approved site.

## Cloudflare references

[GitHub integration](https://developers.cloudflare.com/pages/configuration/git-integration/github-integration/) · [Build settings](https://developers.cloudflare.com/pages/configuration/build-configuration/) · [Node version selection](https://developers.cloudflare.com/pages/configuration/build-image/) · [Wrangler configuration](https://developers.cloudflare.com/pages/functions/wrangler-configuration/) · [Response headers](https://developers.cloudflare.com/pages/configuration/headers/)
