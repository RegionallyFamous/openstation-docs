# Troubleshooting

Start with the smallest boundary that could be wrong: user opt-in, shell boot, registration payload, bundle load, window lifecycle, REST permission, or saved state. Reloading until the bug becomes shy is not a diagnostic plan.

## OpenStation does not appear

1. Confirm WordPress 6.0+ and PHP 7.4+.
2. Confirm the plugin is active.
3. Visit `/openstation/` while logged in; this is the canonical opt-in portal.
4. Check whether `openstation_mode_enabled` or portal filters disable it for the user.
5. Use the admin-bar desktop toggle.
6. Check browser console and WordPress debug logs for a failed shell bundle.

## A window is off-screen or missing

Viewport shrinking should clamp restored geometry. Try Overview, Arrange → Cascade, or reopen the dock item. If a native window no longer registers because its plugin is inactive, restore cannot recreate its content.

## A plugin screen looks wrong inside a window

OpenStation's compatibility layer has three levels: CSS variable rebinds, runtime offset neutralizers, and targeted overrides. The fix should describe the plugin's actual DOM behavior, stay scoped to chromeless mode, and include a regression test. Read [Plugin compatibility](../repo/plugin-compat-layer.md).

## A registration appears only after reload

Check whether the surface has a server registration function and a live-refresh payload key. Script-backed definitions must publish an `owner` or server script metadata so deactivation can unregister them. Palettes remain a known JS-only exception.

## A multi-bundle feature has two different states

Module state was probably compiled into each bundle. Replace the singleton with `wp.os.createSharedStore()` using the same stable key in every bundle.

## A window spinner never stops

Route HTTP through `wp.os.fetch()` or the internal `trackedFetch()` and attribute it to the correct `windowId`. Mark native windows ready through their render context. Raw `fetch()` bypasses the activity bus and is rejected by lint unless a narrow exception is documented.

## A confirmation looks like a browser alert

Use `wp.os.confirm()` or `osConfirm()`. Browser `confirm`, `alert`, and `prompt` are intentionally disallowed in shell code.

## A desktop theme token does nothing

Check whether the component declares the public token on its bare `:host`. That prevents inherited theme and palette values from reaching the element. Public values should be read into a private alias with a `var()` fallback.

Also verify the manifest token name, value grammar, asset path, and slot spelling. Unknown values may be rejected and fall back rather than producing a dramatic error dialog.

## The AI assistant is unavailable

- The desktop does not require AI.
- On WordPress 7.0+, configure a provider under Settings → Connectors.
- Confirm the current user enabled the assistant.
- Confirm the provider is available and permissions allow the requested tool.
- Inspect AI observability actions using the shared request ID rather than logging secrets or full private content.

## PHP tests will not start

The test and QA stacks require Docker. Use Node 24, then start the dedicated test environment with `npm run env:start:tests`. It uses port 8891 and `.wp-env.tests.json`; manual QA uses port 8890 and `.wp-env.json`.

## The editor-preview regression cannot run

That Puppeteer test expects a separate WordPress development site on port 8889, OpenStation enabled for `admin`, and a viewable product post. It is intentionally outside jsdom because the bug depends on real WordPress autosave and TinyMCE timing. See [Editor-preview browser regression](../repo/editor-preview-regression.md).
