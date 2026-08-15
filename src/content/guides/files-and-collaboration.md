# Files, folders, and collaboration

The desktop file system began as references and now also supports real uploaded files. The distinction matters because references and bytes have different ownership, sharing, deletion, and backup behavior.

## Shortcuts and references

Desktop files can point to WordPress entities, admin screens, external URLs, registered native windows, and plugin-defined file types. A placement is not a copy of its target. Moving or deleting a shortcut does not delete the post, user, media item, or URL behind it.

File openers form an association layer. Built-in openers handle known types; plugins can register more; users can choose associations. Resolution falls through registered preference, type default, and system behavior.

## Real uploads

Real file storage is experimental. Users can upload individual files or folder trees into per-user storage. Bytes are stored under `uploads/os-files/<user_id>/` with extensionless UUID disk names, while hierarchy, display names, placements, and shares live in custom tables.

Important boundaries:

- WordPress MIME policy and an executable denylist apply at intake.
- Downloads are PHP-gated and forced as attachments.
- Apache protection ships in the directory; nginx needs the documented `deny all` rule because nginx ignores `.htaccess`.
- Folder ZIP downloads require `ZipArchive`.
- Uploads are owner-locked. Folder collaborators do not gain move, rename, trash, or replace authority over another user's stored file.
- Purging the owner's final placement deletes the bytes, metadata, shares, and recipient placements. This is the deliberate exception to “references are not copies.”

Read the complete [Files on the Desktop](../repo/files-on-desktop.md) contract before changing storage or openers.

## Drag and drop

The shell coordinates drag payloads across native content, iframe boundaries, desktop tiles, folders, the wallpaper, the Trash, Media Library, Gutenberg, and the host OS drop layer. Payload type and destination policy stay explicit.

The OS-file-drop dialog can send a dropped file to Desktop storage or the Media Library. Media-to-editor insertion uses a same-origin bridge. Cross-origin iframes are an explicit non-goal.

## Folder sharing

Sharing uses invitations, ACL rows, per-recipient placements, Heartbeat delivery, capability checks, and optimistic concurrency where documented.

The core rules are:

- visibility does not imply write access;
- path is presentation, not identity;
- recipients can leave a shared folder;
- re-sharing is blocked in the first version;
- single-file shares use the same target model;
- write collaboration is enforced on every mutation, not only hidden in the UI.

See [Folder sharing](../repo/folder-sharing.md) for the capability matrix, REST routes, conflict behavior, and hooks.

## Presence and live updates

Presence (`online`, `inactive`, `offline`) is framework-level, not owned by a chat feature. Content changes, file invitations, games, notes, and other surfaces can ride the shared Heartbeat bus. Faster plugins may apply presence batches from SSE or WebSocket transport without replacing the framework store.
