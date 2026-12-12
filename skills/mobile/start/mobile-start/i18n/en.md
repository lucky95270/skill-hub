---
name: mobile-start
language: en
description: A step-by-step learning path for controlling a phone with an AI assistant, from reading the screen for the first time to completing a real task and knowing when to stop. Every level pairs a goal with a hands-on exercise and clear pass criteria.
whenToUse: Load it when the user is new to this phone skill pack, does not know where to start, or wants to practice screen reading, messaging, and verification one level at a time. For a concrete daily task, load the matching app skill instead.
---

# Phone control from zero (learning path)

This is a staircase, not a reference manual. Each level has a goal, a reason, a way to practice, and a pass check. Move on only after the check passes.

## Who this is for

- First-time users of the skill pack who want to learn in order instead of jumping into a live task.
- Anyone who wants proof that the assistant reads real screen text before trusting it with real work.
- Coaches and reviewers who need a shared definition of what "can use the phone" means.

## Key screens

- Chat app home: search entry, conversation list with unread counts, four bottom tabs.
- Chat screen: header that may be garbled, message list, input box, and send button.
- Short-video feed: author, caption, like/comment/save/share counts, search entry.
- Rail ticket search results: date strip, train cards, and a separate price/availability line.

## Core workflow

1. **Level 0 — learn the loop.** Confirm that the assistant receives a text list of controls, not a picture, and can say what it cannot see.
2. **Level 1 — read one screen.** Ask for the current screen and its tappable elements; match each title, button, and input to one line; repeat on a second page.
3. **Level 2 — send one message.** Open a chat with a known test contact such as the built-in File Transfer chat (or [contact]), verify the real name on the chat info page, type, tap send once, then confirm the new bubble.
4. **Level 3 — read only.** Collect three read-only data sets: unread conversations, one video's stats, and one train's schedule with availability. Report exact values, not guesses.
5. **Level 4 — verify before acting.** Have the assistant list candidates without opening anything; the user picks one; open it and re-check identity before any action.
6. **Level 5 — one sentence, one task.** Finish a whole task in one request, for example "list the first five trains with seats from [city A] to [city B] tomorrow".
7. **Level 6 — learn the safety line.** Name at least three categories that always stay with the user: money, identity, public posting, and uncertain recipients.
8. **Keep improving.** After a new app flow works, write its entry point, page text, success signal, and pitfalls into the matching skill.

## How to verify success

- Level 1: the assistant names at least three tappable elements and taps nothing.
- Level 2: the test message appears in the target chat, the input box is empty, and no error icon shows.
- Level 3: all three data points are exact values read from the screen, with no like, send, or order.
- Level 4: the assistant stays at "candidates listed" until the user names the target.
- Level 5: one conversation yields a complete result that can be traced step by step.

## Failure recovery

- Garbled chat title: never trust it; confirm through the chat info page instead.
- Black screen or zero elements: go back once or twice, then reopen; if it persists, hand off.
- No new bubble after sending: read the screen again instead of tapping repeatedly.
- Wrong level or a failed check: restart from the last check that clearly passed.

## Safety boundaries

Payment, transfers, red packets, login, verification codes, public posts, and messages to unconfirmed recipients always stay with the user. Reading is safe; spending money, publishing, and writing to strangers are not delegated.

## Related skills

- `mobile-control` — the general operating loop and recovery rules.
- `mobile-wechat`, `mobile-douyin`, `mobile-12306`, `mobile-apps` — per-app manuals used in levels 2–5.
