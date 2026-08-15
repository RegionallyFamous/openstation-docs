# Testing and quality

OpenStation uses several independent gates because no single test environment can prove PHP registration, WordPress permissions, DOM behavior, build output, CSS contracts, browser timing, and packaging at once.

## Audit result

This documentation audit used commit `a24da7c0b0d7be0d26ff29b8d525a05dd97dc77a` on August 15, 2026.

| Check | Result | Evidence |
|---|---:|---|
| Vitest | Passed | 346 files, 4,319 tests |
| TypeScript | Passed | `tsc --noEmit` |
| ESLint | Passed | all `src/**/*.ts` |
| Production build | Passed | every development and minified Vite target |
| Live product flow | Passed | dashboard, Posts + Media windows, Overview, Preferences |
| PHPUnit | Passed | 2,196 tests, 6,955 assertions, 5 skips |
| PHPCS | Passed | 208 PHP files, errors-only CI profile |
| Plugin Check | Not run | separate QA environment; not part of the repository's required test script |

The current published product behavior was observed separately in WordPress Playground. The demo can trail repository trunk, so screenshots prove the documented interaction model rather than every unreleased pixel.

## Vitest

`npm run test:js` runs jsdom tests against real modules under `src/`, not a fake shell implementation. Test files live in both `tests/vitest/` and component folders under `src/**/*.test.ts`. Each file gets an isolated module graph so registry state does not leak between suites.

The suite covers windowing, registries, components, accessibility mechanics, brand tokens, theme reachability, bridge protocols, drag/drop, files, games, AI, agents, PWA, settings, live refresh, persistence, and numerous regression contracts.

## PHPUnit

PHPUnit runs inside a dedicated `wp-env` instance on port 8891. It boots WordPress's test library, activates OpenStation, and forces the opt-in Games and Agents modules on so their tests are present. The QA stack on port 8890 is a separate database and container set.

```bash
npm run env:start:tests
npm run test:php
npm run test:php -- --filter='Tests_OpenStation_Render'
```

### Docker Desktop ownership caveat

During this audit, `wp-env` 11.7.0 generated `wp-config.php` as `root:root` inside Docker Desktop while its CLI container ran as the mapped host user. `npm run env:start:tests` therefore reached a healthy WordPress + MariaDB stack, then failed while trying to rewrite that file. The suite was validated in the same generated wp-env containers by running the setup command as container root and then invoking the repository's unchanged PHPUnit binary and configuration.

If you see `wp-config.php is not writable`, confirm the ownership inside the CLI container before destroying anything. This is a local mount/ownership failure, not a failed OpenStation assertion. A clean test run may also end with an `Undefined array key "REQUEST_URI"` warning from WordPress Core's cron bootstrap; the audited suite still completed successfully with no OpenStation test failures.

## Lint and type checks

- `npm run lint` checks TypeScript source.
- `npm run typecheck` checks source and test types without emitting files.
- `npm run lint:php` runs PHPCS errors-only inside the test environment.
- `npm run lint:php:all` includes advisory warnings.
- `npm run check:plugin` runs WordPress Plugin Check against the live QA environment.

Tests under `tests/vitest/` are not included in ESLint's project; typecheck and Vitest own them.

## Production build

The top-level build copies the pinned PixiJS vendor bundle and produces development and minified output for the desktop shell, bridges, native windows, settings, overlays, window system, wallpapers, Mio, games, widgets, agents, and service worker.

Always run the full build after repository changes, including PHP-only changes. Never hand-edit generated JavaScript under `assets/js/`.

## Real-browser regression

`tests/e2e/editor-preview/preview-regression.mjs` uses Puppeteer, real WordPress autosave, and TinyMCE to prove two directions:

- opening preview with nothing to save must not refresh the companion;
- opening preview after a real edit must refresh it.

The test exists because jsdom stubs twice allowed a plausible but ineffective fix. A regression test that cannot catch the original bug is a motivational poster with an exit code.

See [Development](../repo/DEVELOPMENT.md) for the full matrix and [the regression README](../repo/editor-preview-regression.md) for its environment.
