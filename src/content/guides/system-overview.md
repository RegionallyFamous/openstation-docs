# System overview

OpenStation is a WordPress plugin with a PHP registration and persistence layer, a multi-bundle TypeScript shell, two window rendering paths, and a typed bridge between the shell and existing admin pages.

## Request-to-screen flow

```text
WordPress request
  → plugin bootstrap + registrations
  → shell configuration payload
  → OpenStation desktop boot
  → registries + saved preferences + saved session
  → dock, taskbar, wallpaper, widgets, files, windows
  → iframe bridge or native render callback
```

Most feature modules load on normal requests because REST routes, content-change recording, and third-party registration can be needed outside wp-admin. The heavy admin-rendering layer is skipped on unambiguous frontend page views.

## The shell

`src/desktop.ts` is the boot orchestrator; public API assembly has been extracted into the API facade. The source tree separates boot, protocol, UI, window system, layout, features, registries, and independent bundle entries. Vite produces development and minified IIFE bundles under `assets/js/`.

Those files are generated output. The source of truth is TypeScript under `src/`.

## Two window paths

### Iframe windows

Existing admin screens load with `openstation_chromeless=1`. PHP removes ordinary admin chrome, while the standalone iframe bridge coordinates identity, titles, focus, navigation, external links, Screen Options, Help, unsaved changes, autosave, loading, errors, networks, drag/drop, notifications, and cross-window channels.

The iframe is same-origin. Cross-origin iframes cannot participate in the bridge.

### Native windows

Native windows render directly in the parent DOM from a PHP template plus a JavaScript render callback. The shell passes a DOM container and lifecycle context; it does not require React, Vue, Svelte, or Lit. Plugins may mount any framework and must return cleanup.

## Registries and live refresh

PHP registrations become a server payload. Some surfaces are metadata-only; others carry a script URL that publishes the complete definition when loaded. Games deliberately defer their script until first play. Desktop themes carry compiled data and no script. The shell diffs each registry and notifies subscribers.

## State and persistence

- **OS settings:** user meta, REST-synced, browser cache for boot speed.
- **Window session:** full stack, geometry, state, focus, desktop assignment, and native params.
- **Desktop files:** custom tables plus protected upload storage for real bytes.
- **Games:** score and challenge tables; playtime in user meta.
- **Notes:** a private/published custom post type with owner-scoped operations and optimistic concurrency.
- **Agents:** real user identities plus metadata and conversation records.

Stable storage names still use `desktop_mode_*`. They are frozen compatibility values, not an incomplete rename.

## Public surface

The platform exposes PHP registration functions and hooks, `wp.os.*`, CustomEvents, a hook bus, activity channels, Heartbeat contributions, and a postMessage bridge. Public status is marked **Stable**, **Experimental**, **Planned**, or historical in the source docs.

Read the full [Architecture](../repo/architecture.md), [API index](../repo/api-index.md), [Hooks](../repo/hooks-reference.md), [JavaScript reference](../repo/javascript-reference.md), and [Bridge protocol](../repo/bridge-protocol.md).
