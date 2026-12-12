---
name: mobile-file
language: en
description: Files and downloads, covering the download folder, sharing a file, picking photos from the gallery, reading storage usage, and cleanup advice. Finding the right directory and confirming the recipient matter more than speed, and every deletion is confirmed item by item.
whenToUse: Load it when the user needs a downloaded file, wants a file or photo sent somewhere, asks what is taking up space, or wants cleanup suggestions. Not for bulk deletion or for moving private documents to a third party.
---

# Files, downloads, and photos

File tasks live or die on two details, finding the right directory and choosing the right recipient, and anything that deletes starts with a confirmation.

## Who this is for

- Users who downloaded something and cannot find it again.
- Tasks that need a specific file or the newest photo sent to a chat or a cloud folder.
- Anyone who wants to know what fills the storage before removing anything.

## Key screens

- The file manager, with category entries for images, videos, documents, downloads, and installers.
- The download folder, usually the Download entry under internal storage.
- The gallery, sorted newest first, with the latest photo in the first position.
- The share sheet, which appears after a file is selected and lists target apps.
- Storage settings, which show usage by category plus cleanup suggestions.

## Core workflow

1. **Ask for the file name or the time range.** A name fragment or an approximate date saves a long scroll through a big folder.
2. **Open the file manager first.** Start from the category entries rather than from a deep path.
3. **Check the download folder.** Downloaded files are almost always in Download, so look there before searching the whole device.
4. **Sort by time.** Switch the list to newest first so the item the user means is near the top.
5. **Compare three attributes.** Read the name, the size, and the modification time together to avoid picking a same-named file.
6. **Use gallery search for photos.** For an image, open the gallery, confirm the thumbnail, and check the date.
7. **Share the right item.** Select the file, tap share, choose the target app, then confirm the conversation or folder.
8. **Check the recipient.** Read the chat name or folder path on the target screen before the last tap.
9. **Verify the result.** Look for a file bubble with the matching size, or a photo that matches the thumbnail.
10. **Report the path and the outcome.** Give the file name, where it was found, and where it was sent.

## How to verify success

- The file or photo matches the description in at least two attributes, such as name and time.
- The target app shows the file, and the recipient is the one that was asked for.
- A storage answer quotes the numbers the screen shows, not an estimate.

## Failure recovery

- File not found: try another directory such as the chat app's folder or the gallery, then search the whole device by name.
- The share sheet lacks the target app: open the target conversation first and share from inside it.
- The file is too large to send: report the limit and offer compression or another channel.
- Permission denied: explain the system restriction and let the user grant access by hand.
- Two files share a name: show both with size and time, then ask which one.

## Safety boundaries

- Deleting and cleanup require item-by-item confirmation and are never done in bulk automatically.
- ID documents, bills, and private photos never go to a third party or a public link.
- Uploading to cloud storage or creating a public link starts with an explanation of who can see it.
- Nothing outside the folders the user named is modified or moved.

## Related skills

- `mobile-control` — the general loop and recovery rules.
- `mobile-goal` — the orchestration layer that routes file requests here.
- `mobile-transfer`, `mobile-apps` — moving the file out, and the apps that receive it.
