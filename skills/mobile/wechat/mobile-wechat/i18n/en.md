---
name: mobile-wechat
language: en
description: A complete manual for operating WeChat with precise, verified steps — the page map, identity checks that survive a garbled header, sending text, stickers, and images, reading chats and unread counts, groups and search, plus read-only Moments and the boundaries around payment. Written for Android 14+ with dsh-go 1.8.x as the reference setup.
whenToUse: Load it when the user wants to send a message, read unread chats, send a sticker or image, search for a contact, or read Moments from the phone. It always includes identity checks and failure handling; payment, login, and public actions are handed back to the user.
---

# Precise WeChat control

The app package is `com.tencent.mm`. The home screen has "Chats / Search / more" at the top, the conversation list, and four bottom tabs: Chats, Contacts, Discover, Me.

## Who this is for

- Users who want a message sent or a chat read without typing it themselves.
- Any task where sending to the wrong person would be costly, so identity must be verified first.
- Read-only requests such as unread counts, recent messages, or Moments browsing.

## Key screens

- Chat list: `Chats(N)` in the title, conversation rows with name, time, preview, and a red badge or `[N messages]`/`[draft]` marker.
- Search: input box, recent searches, feature and contact and chat-record sections.
- One-to-one chat: header (may be garbled), messages, input box, emoji button, collapsed more button.
- Chat info page: the reliable header with the real name and avatar, search in chat, pin, background, clear history.
- Contacts, Discover, and Me: contact list, Moments and channels entries, services and settings.

## Core workflow

1. **Open and pick the app.** Launch WeChat with `open`; handle a launch confirmation or a dual-app chooser by choosing WeChat once, without setting a default.
2. **Find the person through search.** Tap Search, type the remark name, stop at the result list, and note which row is a contact, a group, or a chat record.
3. **Verify identity.** Open the chat, tap more, then Chat info, and read the real name and avatar there; never trust the chat header, which can appear as letters.
4. **Type the message.** Tap the input box, enter the text, and read the field back to confirm no autocorrect change.
5. **Send once.** Tap the send button that appears after typing; prefer the button over the keyboard enter key to avoid ambiguity.
6. **Verify the send.** Confirm a new outgoing bubble at the end of the list, with the latest time, an empty input box, and no red error icon.
7. **Send a sticker.** Open the emoji panel, switch to the saved or custom tab, compare the picture against the agreed one, stop before tapping, then send and verify the bubble.
8. **Read without replying.** For unread work, read name, time, and preview per row; for long chats use `collect`; never open links or mini programs.
9. **Leave cleanly.** Return to the chat list, clear a search you do not need, and report what was read or sent with the exact name.

## How to verify success

- The target is right: the chat info page name matches, and it is a one-to-one chat, not a group.
- The content is right: the text matches word for word, or the sticker matches the agreed picture.
- The send is right: a new bubble on the sending side, the latest timestamp, no error icon.
- The box is clean: input is empty, the send button is gone, and no draft remains.

## Failure recovery

- Chat title shows garbled text: never use it; go through more, then Chat info, and read the real name.
- Contact not found: try a remark name, nickname, or phone number; if nothing matches, ask the user.
- No new bubble after sending: read the screen to tell sending from failed; do not tap repeatedly, hand back on failure.
- "Sending" overlay: wait two seconds and read again; do not tap.
- Keyboard covers the send button: close the keyboard with back, then tap send.
- Opened a group by mistake: go back immediately and send nothing.
- Black screen or zero elements: return to the chat list and reopen; if it persists, hand off.

## Safety boundaries

Hand back to the user: transfers, red packets, payment codes, scanning to pay, payment passwords, shared location, voice or video calls, sending files to an uncertain recipient, posting or commenting on Moments, deleting messages, recalling messages, clearing chat history, logging out or switching accounts, binding a card, and authorizing a third-party login. Adding friends, accepting requests, blocking, reporting, and deleting a friend also stay with the user.

## Related skills

- `mobile-control` — the general loop, popups, and recovery rules.
- `mobile-start` — the learning path that uses WeChat for its first messaging levels.
- `mobile-apps` — other apps and system capabilities that pair with messaging.
