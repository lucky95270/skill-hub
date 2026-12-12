---
name: mobile-note
language: en
description: Capture and remind, covering notes, clipboard staging, calendar entries, alarms, and to-dos. Every item is confirmed to exist in its app, with a concrete date and time instead of a vague relative word.
whenToUse: Load it when the user wants something written down, a to-do added, or a reminder or alarm set, such as saving an address, being reminded at nine tomorrow, or keeping a block of text for later. Not for calendars that invite other people without their consent.
---

# Notes, to-dos, and reminders

Saving something looks simple, yet the common failures are a note left unsaved, a reminder set to the wrong day, and an alarm that was never enabled.

## Who this is for

- Users who want a piece of information kept somewhere they will find it later.
- Tasks where a deadline or a time matters more than the wording.
- Anyone who would otherwise keep a draft open and lose it.

## Key screens

- The notes list with its add button, and the editor that saves on leaving.
- The calendar day view, which shows the start time and the reminder rule of an entry.
- The clock app, with alarms and timers on separate tabs.
- The clipboard, used when something is staged for a paste a few minutes later.

## Core workflow

1. **Split content from time.** Decide what is being recorded, which may be text, a list, or a place, and when it should come back.
2. **Convert relative time.** Turn phrases like tomorrow morning into an absolute date and clock time before creating anything.
3. **Pick the carrier.** Plain text goes to notes, a timed item to the calendar, a short countdown to a timer, and a temporary copy to the clipboard.
4. **Prefer the system intent.** Use the calendar, alarm, or timer intent when it exists, since it avoids several taps and mis-taps.
5. **Write a short title.** Keep it under about twenty characters and put the key details in the body.
6. **Keep the content intact.** Preserve names, numbers, and links in full rather than paraphrasing them.
7. **Create the entry.** Finish the action and wait for the app to return to its list or show a confirmation.
8. **Open the app and look.** Check that the new item really appears in the list or on the right day.
9. **Check time and repetition.** Confirm the date, the clock time, the morning or evening setting, and any repeat rule.
10. **Report the entry.** State the name, the exact time, and the app it lives in.

## How to verify success

- The item exists in the app, not merely in an input field that was never saved.
- The time is correct, with relative words already converted and no ambiguity about morning or evening.
- The body is complete, with no dropped characters and no truncated link.

## Failure recovery

- The intent rejects a field: fall back to creating the entry by hand in the app.
- Auto-save seems to fail: go back to the list and re-enter, and copy the text to the clipboard as a fallback.
- The reminder landed in the past: delete that entry and create it again with a future time.
- The keyboard covers the save button: dismiss the keyboard or scroll the form before tapping.
- Two similar entries appear: ask the user which one to keep instead of deleting on your own.

## Safety boundaries

- Passwords, verification codes, and ID numbers are never stored in notes or the clipboard.
- A calendar entry that invites other people is confirmed before it is sent.
- Notes that are shared or collaborative are shown to the user before any edit.
- Nothing is deleted from an existing list without item-by-item confirmation.

## Related skills

- `mobile-control` — the general loop and recovery rules.
- `mobile-goal` — the orchestration layer that routes capture requests here.
- `mobile-transfer`, `mobile-notify` — moving text in, and reviewing what arrived while away.
