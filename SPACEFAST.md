# Deploying the OpenStation Field Manual to Spacefast

This project is a plain static Vite site. Spacefast should publish the generated `dist/` directory—not the repository root and not `src/`.

The current production site is [https://openstation-docs.view.fast/](https://openstation-docs.view.fast/). This working copy is linked to Spacefast space `openstation-docs`, so the normal publish command updates that space instead of creating another one.

## First-time setup

Install and authenticate the Spacefast CLI according to your Spacefast account setup, then confirm it is healthy:

```bash
sf doctor
```

Install the site's dependencies with Node 24 and produce a verified release:

```bash
npm ci
npm run check
```

## Publish

From this directory:

```bash
sf publish ./dist
```

The site uses URLs such as `/#/docs/guides/product-tour`. Because the document route lives after the hash, the browser always requests `/`; no SPA catch-all or `_redirects` rule is required.

`public/_headers` is copied to the root of `dist/` during the build. It defines security headers plus long-lived caching for immutable font, image, and hashed JavaScript assets. HTML stays revalidatable so a new manual does not remain trapped behind yesterday's cache like a very small, very technical ghost.

## Release checklist

1. Run `npm run check` and require a zero exit code.
2. Run `npm run preview` and inspect the home page, search, one guide, one reference page, and the mobile navigation.
3. Confirm all four screenshots load.
4. Publish `dist/` with `sf publish ./dist`.
5. Visit the production URL, use search, and open a copied hash-route link in a new tab.

The checked-in source does not include `.openai` metadata or depend on an OpenAI hosting runtime.
