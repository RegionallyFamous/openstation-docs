# Apps and extensions

OpenStation's core is a framework as much as a product. Bundled extensions prove the public APIs against real applications with different lifecycle, storage, security, and performance needs.

## Bundled extensions

### Code Editor

A Monaco-backed native window for browsing and editing files under `wp-content`. Editing requires `edit_plugins` and is disabled when `DISALLOW_FILE_EDIT` is set. Treat it like WordPress's own file-edit authority: useful locally, serious in production.

### Cron Manager

A native WP-Cron browser for editing, deleting, and running events. It requires `manage_options`.

### SOL Inbound Monologue

An AIM-era, inbound-only RSS and Atom reader with a movable buddy-list widget, native conversation window, per-user subscriptions, unread state, safe server-side feed discovery, and optional synthesized chimes. The name is doing several jobs and doing them proudly.

### Popup Siege

A 90-second Breakout-style archive rescue game with leaderboards, playtime, challenges, and a bundle loaded only on first play.

### phpMyAdmin

Registers only when `wp_get_environment_type()` is `local`. The bundled phpMyAdmin uses `auth_type=config` and WordPress database credentials. Its `manage_options` check hides the shortcut but does not protect the underlying phpMyAdmin URL. Do not expose this extension on a public environment.

### Electron adapter

Lets a supported OpenStation desktop host detach windows into real OS windows. It adds nothing to ordinary browser use and follows the [Native Desktop Host](../repo/desktop-host.md) contract.

## What plugins can register

Public PHP and JavaScript registries cover:

- native windows and tabs;
- dock items, badges, decorators, and rail renderers;
- desktop icons, file types, file openers, and drop handlers;
- widgets and wallpapers;
- commands, palettes, and settings tabs;
- desktop themes and per-window themes;
- title-bar buttons, actions, controls, slots, notices, reveal effects, and full chrome;
- games, scoreboards, challenges, and playtime;
- OAuth relays, notifications, PWA affordances, presence, activity, and shared stores.

Start at the [API index](../repo/api-index.md). Use one of the [recipes](../repo/examples/README.md) before inventing a new integration pattern.

## Live activation

Many registries refresh after plugin install, activation, or deactivation without an F5. PHP captures a fresh payload in real admin context and the shell reconciles server registrations. Scripts then publish full client definitions where needed.

Commands, settings tabs, dock renderers, window chrome, widgets, wallpapers, games, and themes each use a documented variation of this pattern. Palettes remain a JS-only gap and may require a reload after a new plugin is activated.

## Multi-bundle state

OpenStation compiles features into separate IIFE bundles. Module-level singleton state is duplicated when two bundles import the same source. Use `wp.os.createSharedStore()` (or the internal helper) for any state that must be shared across bundles. This rule exists because the alternative already ate days of debugging; please let it remain a historical anecdote.
