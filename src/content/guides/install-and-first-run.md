# Install and first run

OpenStation requires WordPress **6.0 or newer** and PHP **7.4 or newer**. The packaged plugin does not require Node, Composer, or a build step. Those are contributor tools, not a ticket booth for ordinary users.

## Install the release

1. Download `openstation.zip` from the [latest GitHub release](https://github.com/WordPress/openstation/releases/latest/download/openstation.zip).
2. In WordPress admin, open **Plugins → Add New → Upload Plugin**.
3. Upload the ZIP and activate **OpenStation**.
4. Click the desktop icon at the right side of the admin bar.

The mode is stored per user. One administrator can use OpenStation while another stays in classic admin.

## The portal URL

The canonical entry is:

```text
https://your-site.example/openstation/
```

A same-origin visit to that URL signs in when needed, opts the current user into OpenStation by default, and restores the most useful saved destination. The old `/desktop-mode/` path is still accepted for compatibility, but new bookmarks and installed PWAs should use `/openstation/`.

Once enabled, plain `/wp-admin/` requests normally redirect through the portal so saved sessions and deep links behave consistently.

## Your first five minutes

1. Click a dock item such as **Posts** or **Media**. The familiar admin screen opens inside a window.
2. Drag the title bar. Resize from an edge. Use the title-bar controls to minimize, maximize, enter fullscreen, detach, or close.
3. Open **System** in the dock to reach OpenStation Preferences.
4. Pick an accent, wallpaper, dock placement, and dock size.
5. Click **Overview** to see every window and create another Space.

OpenStation saves window geometry, focus, state, desktop assignment, and native-window parameters. A reload should restore the working set without a flash of the default layout. When the viewport becomes smaller, coordinates are clamped so yesterday's ultrawide monitor does not exile today's window beyond the laptop horizon.

## Return to classic admin

Use **Exit OpenStation** in the dock or the desktop toggle in the admin bar. This changes only your user preference. Deactivating the plugin also restores normal wp-admin without a migration or Core repair step.

## Try before installing

The [live demo](https://openstation.me) builds a temporary WordPress in the browser. It installs nothing on your site and saves nothing after the sandbox closes. First boot takes roughly fifteen seconds.

## Development install

Contributors should follow [Contributing and local development](./contributing.md). The short version is Node 24, `npm install`, a full build, and either the repository's isolated `wp-env` stack or a WordPress checkout. Do not edit generated JavaScript under `assets/js/`; its TypeScript source lives under `src/`.
