# Caveats, sharp edges, and honest labels

OpenStation is broad and fast-moving. The codebase is unusually good at writing down its traps; this chapter puts the biggest ones in one place.

## Compatibility identifiers are frozen

Stored options, user meta, custom tables, upload directories, cron hooks, REST namespaces, query vars, icon IDs, and web-storage keys still contain `desktop_mode` or `desktop-mode`. Renaming them without a migration makes existing data appear to vanish.

The plugin name is OpenStation. The storage keys are archaeological infrastructure. Both statements can be true.

## Stable is not experimental

The references label every surface. Stable signatures should not change incompatibly. Experimental APIs can move. Planned hooks may be documented but not fired. Historical RFCs explain design reasoning but point to shipped docs when their proposed signature differs.

## Mobile and tablet are not the desktop

The current product is desktop-first. A phone OS and richer tablet hybrid remain future work. Do not promise desktop window behavior on a small screen because a CSS breakpoint technically rendered something.

## Cross-origin content is outside the bridge

Iframe messaging, navigation validation, drag/drop, window identity, and connections assume same-origin admin content. External pages need a dedicated integration or top-frame handoff.

## Preference conflicts are last-write-wins

Preferences sync across devices, but there is no revision token or merge UI for two sessions changing the same field simultaneously.

## Palettes do not fully live-refresh

Most server-backed registries reconcile after plugin activation. Palettes are still registered only in JavaScript, so a newly activated palette plugin may need a full reload.

## Native windows share the shell's realm

Native content has direct DOM access and no iframe sandbox. Treat it like any other trusted plugin script. Capability checks stay server-side, nonces remain the plugin's responsibility, and cleanup is mandatory.

## Theme packages are code-adjacent input

Desktop-theme manifests are validated, values are restricted, assets are capped, and compiled CSS is scoped. Still, theme authors should test every semantic slot, contrast, control state, focus indicator, minimum window, fallback, and font. The Legacy theme is deliberately frozen and should not track current defaults.

## AI can transmit site content

When configured, an AI turn can send prompts, conversation history, tool metadata, and matching post/page/comment excerpts to the selected provider. The agents feature is experimental and off by default. Read-only ability metadata is a security boundary.

## Real files are experimental

Reference placements do not own their target. Uploaded bytes do. Purging an owner's final real-file placement deletes the stored file and related shares. nginx needs explicit protection for the upload directory.

## phpMyAdmin means local

The bundled phpMyAdmin extension is for environments whose WordPress environment type is `local`. The shortcut capability check does not protect its underlying URL. “But nobody will guess the path” is not an authentication strategy.

## The full PHP suite needs Docker

Vitest and the TypeScript build run locally. PHPUnit, PHPCS, Plugin Check, and the isolated WordPress environments depend on `wp-env` and a running Docker daemon. A green JS suite is not a substitute for those checks.
