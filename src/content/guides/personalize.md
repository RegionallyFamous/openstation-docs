# Personalize the station

OpenStation's interface is deliberately personal without confusing appearance with content. Preferences are per user; site-wide registrations and installed theme packages remain shared resources.

## Appearance

Open **System → Appearance** to change:

- accent color, including a custom gradient;
- wallpaper, including built-in scenes and suitable Media Library images;
- dock size and placement;
- layout mode;
- default startup window and other window preferences.

Changes apply immediately. The authoritative preference snapshot lives in `desktop_mode_os_settings` user meta and syncs through `/wp-json/desktop-mode/v1/os-settings`. A full browser copy is kept in `localStorage` as a fast read cache, but the server snapshot outranks it at boot so another device's changes are respected.

There is no multi-device conflict protocol: two sessions editing the same field are last-write-wins.

## Desktop themes

Desktop themes restyle the whole shell with tokens, fonts, wallpapers, semantic icon roles, and textures. They are not the same thing as per-window themes.

Theme ZIPs are installed by users with `manage_options` by default. Activation is per user. A manifest can recommend settings, but those recommendations are not silently forced forever.

The built-in **Desktop Mode (Legacy)** theme is a frozen snapshot of the pre-brand appearance. It is not regenerated when current defaults change. That is the point: choosing Legacy should keep choosing Legacy.

Read [Desktop themes](../repo/desktop-themes.md) before authoring or distributing a package. The manifest has strict field, size, font, icon, texture, and value-grammar limits.

## Wallpapers

Wallpapers can be CSS presets, media images, or canvas/WebGL scenes. Dynamic scenes can publish collision surfaces so snow, Mio, and other effects understand where windows and widgets are.

Third-party scenes should suspend expensive work when hidden. The public wallpaper layer exposes ref-counted `suspend()` and `resume()` controls; games use this to pause the background without demanding every wallpaper implement a game-specific trick.

## Widgets and apps

The widget picker controls desktop cards such as the clock, notes, drafts, recent comments, stats, views, focus timer, and extension-provided widgets. Some are draggable or resizable outside the widget column. Geometry is device-local unless a specific widget documents server persistence.

**Apps & Plugins** also controls system tiles and optional features such as Mio. Hiding an entry removes the launcher, not the plugin's underlying data.

## The holographic layer

The mesh is an identity moment, not a skin for every control. Normal form controls use the flat accent. Hero controls can opt into the shared holographic fragments in `src/ui/holo.ts`. Reduced motion stops tilt and drift but keeps the visual state.

If everything glows, nothing is the button. The codebase has tests for this, which is a delightful sentence to be able to write.
