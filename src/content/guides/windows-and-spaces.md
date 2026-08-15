# Windows, dock, and Spaces

The window system is the center of OpenStation's user experience and the transport layer for much of its developer API.

## Window controls

Every iframe and native window shares the core operations:

- drag and resize;
- focus and z-order;
- minimize and restore;
- maximize and unmaximize;
- enter and exit fullscreen;
- detach to a new browser tab or supported desktop host;
- close with a pre-close unsaved-changes query where the bridge supports it.

The title bar can also expose Screen Options, Help, custom plugin buttons, notices, relationship links, theme controls, slots, and an actions menu. Plugins can extend those pieces without replacing the entire frame.

## Arrange windows

The admin-bar Arrange menu offers Cascade, Tile, Overview, and Snap to grid. Plugins can register more actions through `openstation_arrange_menu_items` and react to `os.arrange.custom-action`.

Snapping is geometry, not permanent identity. Saved sessions preserve the normal floating geometry; a restored window can safely return to the user's chosen size even after it was snapped or maximized.

## Dock versus taskbar

The **dock** is the launcher rail built from WordPress's complete admin menu plus system tiles and plugin registrations. It can sit left, right, or bottom. Core menu items are ordered before plugin entries. A plugin without icon art gets a letter badge instead of vanishing into shame.

The **taskbar** represents open windows. A dock item may support more than one instance, and the taskbar keeps those instances distinct.

Plugins can hide, reorder, decorate, badge, or replace the dock renderer through the [dock customization](../repo/dock-customization.md) APIs. Do not infer application policy from focus state inside the framework; publish lifecycle or activity events and let each app decide.

## Spaces

Spaces are per-user virtual desktops. Creating, switching, renaming, and closing them updates the saved session. Each window carries a desktop assignment. Session restore includes the desktop list even when no windows are open.

Use Overview to:

1. see all windows in the active Space;
2. switch Spaces;
3. add another Space;
4. close a Space and allow the window manager to move or close its contents according to the current behavior.

## Keyboard and accessibility

Cmd+K or Ctrl+K opens the palette. Focus remains significant: the active window owns activity indicators and loading state. Components and window chrome include keyboard behavior, ARIA labels, focus management, and reduced-motion paths, but the repository still names a full accessibility audit as ongoing polish. Plugin authors should not assume the shell can repair inaccessible content rendered inside their own window.

## Recovery behavior

- A smaller viewport clamps saved coordinates back into reach.
- An unavailable native registration cannot render its old session entry; the rest of the stack can still restore.
- A disappeared active desktop theme falls back to the system default without rewriting the stored preference.
- Leaving OpenStation returns to classic admin; it does not discard posts, media, settings, or plugin data.

For lifecycle events and channel traffic, read [The event-driven framework](../repo/event-driven-framework.md) and [JavaScript reference](../repo/javascript-reference.md).
