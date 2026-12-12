---
name: mobile-alarm
language: en
description: Alarms and timers from one sentence, created through the system intent first and by hand in the clock app only when needed. Relative times are converted to an exact date and clock hour, repeat days and a meaningful label are set, and the entry is verified in the alarm list.
whenToUse: Load it when the user asks to be woken up, to set an alarm for a given time, to repeat an alarm on workdays, or to run a countdown. It also covers checking an existing alarm list and correcting an entry that was set to the wrong hour.
---

# Alarms and timers in one sentence

What goes wrong with alarms is the reading of time, since tomorrow at seven, morning at seven, in seven hours, and workdays at seven are four different requests.

## Who this is for

- Users who want an alarm or a countdown set without opening the clock app themselves.
- Tasks where a relative phrase has to become an exact time, such as in two and a half hours.
- People who need a workday repeat rule and a label they will recognize in the morning.

## Key screens

- The alarm list, with the time, the repeat days, and a switch per entry.
- The alarm editor, with the time wheel, the repeat days, the label, the ringtone, vibration, and snooze.
- The timer tab, with digit input and start, pause, and reset.
- The system dialog that may appear the first time an alarm intent is used.

## Core workflow

1. **Classify the phrase.** Sort the request into a fixed day and time, a nearest next occurrence, an offset from now, a repeating weekday rule, or a short countdown.
2. **Convert to a concrete time.** Turn every relative word into an absolute date and clock time before creating anything.
3. **Resolve morning or evening.** Ask one short question only when the hour is ambiguous, and otherwise use the nearest sensible reading.
4. **Prefer the intent.** Create the alarm with the system intent, passing the hour, the minute, a label that says the purpose, and repeat days when needed.
5. **Handle the repeat rule.** Omit the repeat days for a one-off alarm, and pass the weekday set for workdays, weekends, or a named day.
6. **Use a timer for offsets.** For a countdown in minutes, set a timer with exact seconds instead of computing an alarm time.
7. **Check the entry in the clock app.** Open the alarm list and confirm the time, the repeat days, and that the switch is on.
8. **Fall back to manual entry.** If the intent is rejected or blocked, create the alarm by hand in the clock app and check it there.
9. **Report the result.** State the exact time, the repeat rule, the label, and where the entry can be found.

## How to verify success

- The alarm list shows the entry with the requested hour and the correct morning or evening.
- The repeat rule matches the request, and a one-off alarm carries no repeat days.
- The switch is enabled, rather than saved but switched off.
- A timer shows the expected remaining time right after it starts.

## Failure recovery

- The intent is blocked or lacks permission: create the alarm manually in the clock app.
- The time wheel was dragged to a wrong value: reopen the editor, check every field, and save again.
- A same-label alarm already exists: update that entry instead of adding a duplicate.
- The time is already in the past: the system may shift it or warn, so set a future time and confirm.
- The list does not refresh: reopen the clock app and read the list again before reporting.
- The user changes the time after the alarm is set: update the same entry and verify it once more.

## Safety boundaries

- Existing alarms are never modified, only new entries are created.
- No alarm is deleted or switched off without an explicit request.
- Private labels are not quoted into public channels or shared files.
- A ringing alarm is never dismissed or snoozed on the user's behalf.
- A repeat rule is never added to a one-off alarm, since that would wake the user on the wrong day.

## Related skills

- `mobile-goal` — the orchestration layer for one-sentence tasks.
- `mobile-control` — the general loop, popups, and recovery rules.
- `mobile-note` — reminders and calendar entries, which are not the same as alarms.
- `mobile-delivery`, `mobile-checkin` — other single-sentence tasks that pair with this one.
