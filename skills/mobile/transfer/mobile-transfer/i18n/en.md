---
name: mobile-transfer
language: en
description: Move content between apps with copy and paste, the system share sheet, forwarding, and clipboard read and write. Source content is verified first and the target is confirmed before sending, so nothing lands in the wrong place.
whenToUse: Load it when text, a link, an image, or a file must move from one app to another, such as a link from [app] to a chat, a file from a chat to cloud storage, or a block of text into a note. Not for payments, login codes, or content the user has not agreed to share.
---

# Moving content between apps

Transfer looks like one action but has three routes, and picking the wrong one costs many extra steps and one risky send.

## Who this is for

- Anyone who wants a link, image, or file moved between apps without retyping it.
- Tasks where the source content is long, formatted, or easy to truncate.
- Users who need the target conversation confirmed before anything leaves the phone.

## Key screens

- The system share sheet, which opens from the bottom with a share title, recent apps on the first row, and app groups below.
- The source app, where the content is selected by long press or by the copy or share action.
- The clipboard, which `mcp__phone__clipboard` reads and writes for text.
- The target composer, such as a chat input box, a note editor, or a cloud upload page.

## Core workflow

1. **Pick the route.** Plain text goes by copy and paste, images and files by the share sheet, and a whole conversation by forward.
2. **Prove the source exists.** Read the source screen first, and stop if the text is truncated or the image is only a placeholder.
3. **Take the content.** Select the text or long press the item, then tap copy, or open the share sheet.
4. **Read the clipboard back.** Query it and confirm nothing was cut off and line breaks survived.
5. **Sanity check the payload.** A link should start with the expected scheme, a photo should match the agreed thumbnail, a file should show its real name.
6. **Switch to the target.** Go to the home screen, open the target app, and navigate to the right conversation or folder.
7. **Place the content.** Paste into the input box, or choose the target app from the share sheet and confirm the recipient there.
8. **Match the recipient.** Compare the name on the chat info page or the folder path, not just the header text.
9. **Send or save once.** Do the single confirming action, then stop.
10. **Verify and clean up.** Compare the target content with the source, then clear the clipboard if the content is sensitive.

## How to verify success

- Text in the target field or bubble matches the source word for word, apart from OS autocorrect spacing.
- An image or file shows a thumbnail or file name on the target, with no red error icon.
- The recipient is the expected one and no other conversation received the content.

## Failure recovery

- Clipboard empty or wrong: copy again, and if the OS restricts background reads, return to the source app first.
- Share sheet lacks the target app: fall back to copy and paste, or open the target page inside that app first.
- Formatting breaks into rich text or a link card: paste as plain text, or send it in parts.
- Wrong recipient: stop at once, and do not recall or delete on your own; hand the decision back.
- Large file fails to send: report the size limit and offer a smaller version or another channel.

## Safety boundaries

- Chat logs, IDs, bills, and verification codes never go to a third-party app.
- Content heading to a group, a public post, or an outside platform is shown to the user first.
- Same-name contacts or groups are listed as candidates before anything is sent.
- Any transfer that touches payment data or login credentials stops immediately.

## Related skills

- `mobile-control` — the general loop and recovery rules.
- `mobile-goal` — the orchestration layer that routes to this skill.
- `mobile-wechat`, `mobile-note`, `mobile-file` — the usual targets for a transfer.
