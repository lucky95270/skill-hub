---
name: mobile-douyin
language: en
description: A complete manual for operating Douyin with precise steps — the feed, search, video page, and comment page map, how to read a video's data, like and save flows, recovery from black screens and keyboard traps, and the boundaries around comments, follows, publishing, and live gifts. Written for Android 14+ with dsh-go 1.8.x as the reference setup.
whenToUse: Load it when the user wants to search videos, read a video's caption, author, and counts, read comments, like or save, or check a profile or messages from the phone. Public interactions and paid actions are handed back to the user.
---

# Precise Douyin control

The app package is `com.ss.android.ugc.aweme`. It opens on the For You video feed, which is the base screen for almost every flow.

## Who this is for

- Users who want a video found, read, or saved without operating the app themselves.
- Read-only research tasks: caption, author, like, comment, save, and share counts.
- Situations where a public like, follow, or comment must be confirmed before it happens.

## Key screens

- For You feed: top category strip, search and side menu, bottom tabs Home, Friends, Create, Messages, Me.
- Video page: author button, caption with hashtags, like, comment, save, share counts with state labels, music, full screen, pause.
- Search page: back, scan, input box with a placeholder, trending searches, history, suggestions.
- Search input: a known trap where the keyboard can leave zero readable elements.
- Comment page: comment rows with content and like counts, total count, input box.
- Profile and messages: avatar, bio, tabs, and interaction, private message, and system notifications.

## Core workflow

1. **Open the app.** Launch Douyin with `open`, confirm the launch prompt, and check that the Home tab is selected and video elements are readable.
2. **Read the current video.** From one screen dump, take the caption, author, like, comment, save, and share counts, and the music name, then report them on one line.
3. **Search for a topic.** Tap Search, enter the keyword, submit, and treat the results as a list of video rows with title, author, and like count.
4. **Handle the search trap.** If the keyboard leaves the page unreadable, close the keyboard with back and read again; then go back twice to the feed and reopen search; if it stays black, hand off instead of tapping coordinates.
5. **Open a result.** Tap a video row and read the video page to confirm the author and caption match the intended item.
6. **Like or save with verification.** Read the title and author to the user first, tap the like or save button, then confirm the label changed to selected and the count moved by one.
7. **Read comments only.** Open the comment page, read the top rows with their like counts, and do not post.
8. **Check profile and messages read-only.** Open Me to read the profile, and Messages to read notifications; replying to a direct message is an outgoing action that needs confirmation.
9. **Leave cleanly.** Return to the feed, pause nothing, and report what was read or changed with the exact video and author.

## How to verify success

- Search worked: result rows matching the keyword appear, and the chosen row opens the intended video.
- Reading worked: caption, author, and all interaction counts are present and exact.
- Like or save worked: the button label changed to selected, the count changed, and a re-read confirms both.
- Recovery worked: the feed is readable again with at least one tappable element, not just a black screen.

## Failure recovery

- Search input page black or zero elements: close the keyboard with back, go back to the feed, reopen search.
- App opens black: press home and reopen; if it stays black, hand back to the user.
- Comment page blank: return to the video and reopen; if it persists, hand off.
- Video keeps loading: wait two seconds and read again; do not tap repeatedly.
- Teen mode, permission, or update popup: close or dismiss it and return to the feed.
- Wrong video opened: go back, do not interact, and pick the right row from a fresh result list.

## Safety boundaries

Hand back to the user: posting comments, following accounts, creating or publishing videos, going live, live gifts and tipping, purchases in the group-buy or shop tabs, direct messages, editing the profile, and sharing to other apps. Likes and saves are lower risk but still confirmed first, because they are visible to others or persist on the account.

## Related skills

- `mobile-control` — the general loop, popup handling, and recovery rules.
- `mobile-start` — the learning path that uses Douyin for read-only practice.
- `mobile-wechat`, `mobile-12306`, `mobile-apps` — other apps that share the same control rules.
