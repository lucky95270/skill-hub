---
name: mobile-checkin
language: en
description: Check-in and attendance from one sentence, covering attendance app discovery, location and network checks, a single clock-in or clock-out action, and double proof on the success page and the records page. Nothing is faked, and anything that needs the user's own face or credentials is handed back.
whenToUse: Load it when the user asks to clock in, clock out, or check in for the day without naming the attendance app. It finds the app, verifies location, network, and range, taps once, and proves the entry in the records page.
---

# Check-in and attendance in one sentence

The trap in attendance is not the button, it is finding the right app, meeting the preconditions, and proving that the check-in actually landed. A late clock-in, a failed location fix, or the wrong app wastes the whole attempt.

## Who this is for

- Users who need to clock in or out quickly and want it done correctly the first time.
- Tasks where a silent failure is costly, such as a missed clock-in that becomes an absence.
- Anyone who does not remember which attendance app their workplace uses.

## Key screens

- The attendance home page with the large clock-in or clock-out button, plus the group, the shift, and the allowed range.
- The result page, green with the time and place on success, or red with the reason on failure.
- The records page, which lists daily entries, required, actual, and exceptions.
- The location prompt from the app and the system permission dialog behind it.
- The field work page, which asks for a reason, a place, and sometimes a photo.

## Core workflow

1. **Classify the request.** Decide whether this is a clock-in, a clock-out, a field visit, or a daily check-in for points or a study task.
2. **Find the app.** Query the app list with attendance keywords and record every hit.
3. **Rank the candidates.** Prefer the app with a recent attendance notification or recent use, and list the options for the user when the evidence is weak.
4. **Check the preconditions.** Confirm location is on, the app has permission, the network loads, and system time is automatic.
5. **Check the range.** Read the allowed distance on the attendance page and stop if the device is outside it.
6. **Read the direction.** Open the attendance page and confirm the shift and the button label before touching anything.
7. **Tap once.** Press the button a single time and wait for the result page without repeated taps.
8. **Read the result.** Note the time and place on success, or the exact reason on failure.
9. **Prove it in the records.** Open the records page and confirm today's entry appears with the same time.
10. **Report without coordinates.** State the time, the status, and the app, and give the place as a name rather than precise coordinates.

## How to verify success

- The success page and the records page agree, since a greyed button alone does not prove anything.
- The time falls inside the required shift, and lateness is reported honestly.
- No virtual location, proxy check-in, or time change was used anywhere in the flow.

## Failure recovery

- Location fails: turn location on, reopen the app, and hand back if it still fails.
- Out of range: report the distance honestly and let the user choose a field visit or an appeal.
- Network error: switch between Wi-Fi and mobile data and retry once.
- Face or fingerprint check appears: hand it back to the user and never retry in a loop.
- The app demands an update: tell the user and never update on your own.
- The button appears to have done nothing: read the screen first instead of tapping again.

## Safety boundaries

- Proxy check-in, fake location, and clock changes are cheating and are never attempted.
- A missed or failed entry is pointed out to the user, but the appeal is never submitted for them.
- Face, fingerprint, employee ID, and passwords go back to the user at once.
- Attendance records are workplace data and are never copied off the device or into public files.

## Related skills

- `mobile-goal` — the orchestration layer for one-sentence tasks.
- `mobile-control` — the general loop, popups, and recovery rules.
- `mobile-delivery`, `mobile-alarm` — other single-sentence tasks that pair with this one.
