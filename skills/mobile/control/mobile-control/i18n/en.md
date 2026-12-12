---
name: mobile-control
language: en
description: The general operating manual for precise phone control — the read–identify–locate–act–verify–exit loop, multi-step run plans, popup and recovery matrices, sensitive-action rules, intent shortcuts, and how to grow the command library. Written for Android 14+ with dsh-go 1.8.x as the reference setup.
whenToUse: Load it before any task that uses the phone tools to open, tap, type, scroll, read, or run a multi-step flow on any app. Then add the app-specific skill for WeChat, Douyin, rail tickets, or another app.
---

# Precise phone control (general rules)

The phone tools return text, not video. Whatever the screen dump shows is the only thing the assistant can act on, so every task is the same loop: read, identify the page, locate the element, act, verify, and leave the phone in a clean state.

## Who this is for

- Users who ask the assistant to operate an app rather than describe it.
- Any task that involves tapping, typing, scrolling, reading a long list, or several apps in a row.
- Situations where a wrong tap could send, delete, or pay, and the work needs a safety check before acting.

## Key screens

- Screen dump: a screen number, a numbered element list, `+` for changed items, `⚠` for risky items.
- Target page: title, tab bar, list rows, and the element that confirms the page.
- Popup layer: launch confirmation, app chooser, permission prompt, update or ad banners.
- Result proof: the new bubble, changed label, updated counter, or loaded list that shows the action worked.

## Core workflow

1. **Read the screen.** Call `screen` and note the app name, page title, and active tab to identify the layer.
2. **Identify the page.** Confirm the target element exists on the current page; if not, find the entry with scroll, back, or search.
3. **Locate the element.** Match exact text or description; for duplicates use a `run` selector combining text, role, container, and index.
4. **Act once.** Use a single `tap`, `type`, `scroll`, or `key` step; for predictable sequences send one `run` plan with an `expect` on each step.
5. **Verify.** Read the screen again and confirm the page, bubble, list, or input actually changed; a "submitted" receipt is not success.
6. **Exit cleanly.** Return to the user's page or the home screen, clear half-typed input and drafts, then report evidence.
7. **Collect long lists in one call.** Use `collect` for list data instead of scrolling repeatedly; it saves context and avoids drift.
8. **Prefer system intents.** For alarms, timers, calendars, dialing, SMS drafts, sharing, navigation, and settings pages, use an intent instead of tapping through an app.
9. **Report with three parts.** Name the object, the action, and the proof: who or which item, what was done, and the text, time, or count seen on screen.

## How to verify success

- The screen after the action differs in the expected way, read again rather than assumed.
- Identity was checked on a stable page, not on a possibly garbled title or a remembered row position.
- Evidence is concrete: page text, timestamp, counter value, or list length; avoid "should be" and "probably".
- Nothing was typed, sent, or changed that the user did not ask for, and no draft is left behind.

## Failure recovery

- Black screen or zero elements: press back once or twice, then home and reopen; if it stays dark, hand off.
- "This app hides accessibility content": wait two seconds and read once more; after two failed reads, hand off.
- A tap does nothing: check whether a popup covers the target; never tap repeatedly.
- Wrong page after opening an app: use the bottom tab or back until the home screen appears.
- Accidental sensitive tap: stop immediately, read the screen to see the effect, tell the user, and do not silently undo or resend.
- Phone busy with another session: retry once after 20 seconds; if it still fails, wait for the user or stop.
- Coordinates as last resort: use screenshot pixels from the latest screen, never remembered positions.

## Safety boundaries

Confirm or hand off for payments, transfers, red packets, payment codes, passwords, verification codes, login, identity checks, deleting chats or files, blocking or reporting, public posting, messaging an uncertain recipient, location sharing, calls, installing unknown apps, changing system settings, and granting accessibility or developer permissions.

The rule is simple: read when possible, confirm instead of guessing, and hand back instead of doing it for the user. The assistant's own app interface is read-only and cannot be operated by the tools.

## Related skills

- `mobile-start` — the learning path that teaches this loop from zero.
- `mobile-wechat`, `mobile-douyin`, `mobile-12306`, `mobile-apps` — per-app page maps and boundaries.
