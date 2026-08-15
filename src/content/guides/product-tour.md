# Product tour

OpenStation keeps WordPress screens recognizable while changing how they coexist. The screenshots below were captured while exercising the live Playground demo on August 15, 2026. They are runtime evidence from the published demo, not static design comps; the repository may move ahead between releases.

## The desktop shell

![OpenStation dashboard window with dock, taskbar, clock, wallpaper, and assistant](/screenshots/openstation-dashboard.png)

The shell is a fixed workspace layered over wp-admin. It contains the wallpaper, dock, taskbar, widgets, desktop icons, window stack, optional Mio companion, and global overlays such as the command palette and notifications.

The Dashboard above is still the WordPress Dashboard. Its Screen Options, Help, links, forms, and plugins keep running inside a same-origin chromeless iframe.

## More than one thing at a time

![Dashboard, Posts, and Media open as separate windows](/screenshots/openstation-multi-window.png)

The dock can open multiple admin screens without replacing the current page. Windows can be dragged, resized, cascaded, tiled, snapped, minimized, maximized, made fullscreen, or detached to a new browser tab or supported desktop host.

There are two implementation paths:

- **iframe windows** wrap existing admin screens with the chromeless bridge;
- **native windows** render directly in the shell and use OpenStation's DOM-based lifecycle contract.

Users do not need to care which path a screen uses. Plugin authors very much do; see [Architecture](../repo/architecture.md) and [Native windows](../repo/examples/native-windows.md).

## Spaces overview

![OpenStation Overview showing three windows and one virtual desktop](/screenshots/openstation-spaces-overview.png)

Overview zooms the current workspace out into a navigable map. The top switcher creates, names, selects, and closes Spaces. Each Space has its own window set, while the shell, dock, wallpaper, and user preferences remain shared.

A writing Space can hold the editor and Media Library. A moderation Space can hold Comments and Users. A third can be called “plugin archaeology” and we will all agree not to ask follow-up questions.

## OpenStation Preferences

![OpenStation Preferences appearance panel](/screenshots/openstation-preferences.png)

Preferences is a native window. Its sections cover Appearance, desktop themes, windows, apps and plugins, features, components, file associations, and About. Most preferences sync to user meta and use browser storage only as a fast read cache; the server snapshot wins at the next boot.

## Useful surfaces you might miss

- **Command palette:** press Cmd+K or Ctrl+K. Plugins can register commands and palettes. The optional AI assistant uses the same global entry point.
- **Taskbar:** shows open windows separately from dock launchers.
- **Widgets:** clock, drafts, comments, post stats, site views, notes, focus timer, and extension widgets.
- **WP Explorer:** a native content browser that understands posts, pages, media, users, terms, WooCommerce entities, related records, previews, and plugin-defined entity kinds.
- **Desktop files:** shortcuts, folders, sharing, file associations, real uploads, host-OS drops, and a Trash.
- **Games:** opt-in framework with a library, scoreboards, challenges, playtime, Inkfall, and Alphabet Soup.
- **Mio:** optional soft-body station resident. Part companion, part collision test, entirely off by default.

Next: [Windows, dock, and Spaces](./windows-and-spaces.md).
