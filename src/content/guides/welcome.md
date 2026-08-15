# Welcome aboard

OpenStation turns WordPress admin into a desktop workspace: admin screens become movable windows, the admin menu becomes a dock, and virtual desktops—called **Spaces**—let you separate writing, moderation, maintenance, and whatever else your Tuesday has become.

It is a WordPress plugin, not a replacement CMS, theme, Core fork, or elaborate wallpaper wearing a fake mustache. The underlying admin screens still run WordPress. OpenStation changes how those screens are arranged and connected.

## Pick a track

### I use WordPress

Start with [Install and first run](./install-and-first-run.md), then take the [product tour](./product-tour.md). The daily-use chapters cover windows, Spaces, the dock, appearance, files, sharing, AI, extensions, and recovery.

### I build WordPress plugins

Read the repository's [Getting Started](../repo/getting-started.md) guide, then use the [API index](../repo/api-index.md) as your map. The most important habits are simple:

- use `wp.os.fetch()` for HTTP calls so activity reaches the correct window;
- use `wp.os.confirm()` instead of browser dialogs;
- prefer the `<os-*>` component kit over raw controls;
- treat `wp.os.*` and `openstation_*` as public contracts, not convenient globals to improvise around;
- clean up listeners and resources when a native window closes.

## What this manual covers

This site combines a user-oriented field guide with the complete developer documentation from the repository: architecture, hooks, JavaScript APIs, bridge messages, desktop themes, files, sharing, components, PWA behavior, migration notes, and more than sixty copy-ready recipes.

The audit used repository commit `a24da7c0b0d7be0d26ff29b8d525a05dd97dc77a` (OpenStation `1.1.0`) on August 15, 2026. The full TypeScript build, ESLint, typecheck, all 4,319 Vitest tests, 2,196 PHPUnit tests, and the errors-only PHP coding-standard gate passed. Product flows were checked in the live WordPress Playground demo. Exact results and the Docker Desktop setup caveat are recorded in [Testing and quality](./testing.md).

## The promise

OpenStation is opt-in per user. Classic admin remains available, and deactivating the plugin returns WordPress to its normal admin experience. There are no WordPress Core patches. Your content does not live inside the window manager; it lives where WordPress already keeps it.

That last sentence is worth remembering when the desktop looks dramatic. The station may glow. The database remains a database.
