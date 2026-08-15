# Contributing and local development

The repository is a WordPress plugin with PHP subsystems, many TypeScript bundles, CSS assets, standalone extensions, two test stacks, packaging scripts, and public contracts consumed by third-party plugins.

## Requirements

- Node **24.x**. The repository enforces `>=24.0.0 <25.0.0`.
- npm.
- Docker for `wp-env`, PHPUnit, PHPCS, and Plugin Check.
- WordPress 6.0+ and PHP 7.4+ for runtime compatibility.

## First build

```bash
git clone https://github.com/WordPress/openstation.git
cd openstation
npm install
npm run build
npm run test:js
npm run typecheck
npm run lint
```

For manual QA:

```bash
npm run env:start
```

The QA site runs on port 8890 with the repository mounted as the plugin. The dedicated test site uses port 8891 and `.wp-env.tests.json`.

## Edit source, not output

JavaScript under `assets/js/` is generated, except the two explicitly tracked handwritten files `admin-bar.js` and `media-library-enhanced.js`. Edit TypeScript under `src/`, then rebuild.

The brand palette belongs in `assets/css/variables.css`, scoped to `body.os-active`. Consumers keep pre-brand literals as `var()` fallbacks. Do not declare themeable `--os-ui-*` defaults on a component's bare `:host`; inherited theme values cannot beat declarations on the element itself.

The holographic layer belongs in `src/ui/holo.ts`. Form controls use the flat accent; mesh effects are reserved for identity moments.

## Public API discipline

Read the relevant document before changing a public surface and update it in the same change. A hook signature without a documentation update ships a lie.

For shell UI:

- use `wp.os.fetch()` / `trackedFetch()`;
- use `wp.os.confirm()` / `osConfirm()`;
- prefer existing `<os-*>` components;
- use `createSharedStore()` across bundles;
- expose events and synchronous state instead of adding app-specific UX policy to the framework;
- preserve frozen `desktop_mode_*` storage identifiers unless the change includes a real migration.

## Test the right boundary

Use Vitest for modules and DOM contracts, PHPUnit for WordPress behavior and permissions, PHP lint for coding standards, the full Vite build for shipping bundles, Plugin Check for package compatibility, and a real browser when timing or WordPress's actual JavaScript is the behavior under test.

## Pull-request workflow

Work on a feature branch and open a pull request; do not commit directly to trunk. Let the user or reviewer test before committing and publishing. Do not regenerate translation catalogs in unrelated feature work.

Run the full build after every completed batch. If PHP changed, run `npm run lint:php`. If a public API changed, update the API index, reference, architecture, and example that establish its contract.

The repository's [Development guide](../repo/DEVELOPMENT.md), [release guide](../repo/RELEASE.md), and [project README](../repo/project-readme.md) are the authoritative operational references.
