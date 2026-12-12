---
name: mobile-notify
language: en
description: Notifications and unread triage, reading the shade, grouping by app, and surfacing the alerts that matter before clearing any noise. Reading comes first and clearing only happens on an explicit request that names what will be lost.
whenToUse: Load it when the user asks what came in, whether anything important arrived, or wants junk notifications cleared, or when you need to confirm whether an app actually pushed. Not for tapping action buttons inside notifications.
---

# Notifications and unread triage

The shade is the phone's summary of what is waiting, and it is also where mis-taps happen: clearing loses reminders, and opening can trigger a real action.

## Who this is for

- Users who want a quick summary of what arrived today without reading every app.
- Tasks that need the important items pulled out of the noise, such as payments, trips, or approvals.
- Anyone who suspects an app is not pushing at all.

## Key screens

- The notification shade, with one row per notification showing the app icon, title, body, and time.
- Grouped notifications, where several from one app collapse under a group header that expands.
- The lock screen, which may show only a count when privacy settings are strict.
- In-app unread badges, such as a red dot on a chat or a message tab.

## Core workflow

1. **Confirm the purpose.** Ask or decide whether this is a read-only pass, a hunt for important items, or a cleanup, since the risks differ.
2. **Open the shade.** Pull it down with the notifications key and read the rows without tapping any of them.
3. **Read every row.** Note the app, the title, the body, and the time for each notification.
4. **Group by app.** Bundle rows from the same app mentally, and note how many are hidden inside collapsed groups.
5. **Flag the important ones.** Pull out verification codes, payment alerts, trip changes, and approvals into a separate list.
6. **Read the rest as summaries.** Summarize marketing and system noise in one line rather than item by item.
7. **State what clearing removes.** Before any clear action, say exactly which notifications will disappear and that they cannot be restored.
8. **Clear only on request.** Clear all or per app, and only after the user has confirmed.
9. **Re-open and check.** Pull the shade down again to confirm the remaining list and then check the in-app badges.
10. **Report with counts.** Give the number of important items, the apps involved, and what was left untouched.

## How to verify success

- The source, title, and time of each notification can be repeated back.
- Important classes such as codes, charges, trips, and approvals were named separately.
- After clearing, the remaining notifications match what was promised, and no unread message was lost.

## Failure recovery

- The shade will not read, usually because of privacy mode or a system restriction: explain the limit and check each app instead.
- Too many notifications: read the first three groups by app and stop there.
- Notifications were cleared by mistake: they cannot be restored, so say so plainly and suggest checking the app.
- Tapping a notification row would trigger an action: never tap it just to read more.
- An app shows a badge but no notification: check the app's own message list and its notification settings.

## Safety boundaries

- Verification codes are read only when the user asks, and are never forwarded or written to a log.
- Buttons inside notifications are never tapped, since they can confirm a payment or an order.
- Notifications from unknown apps are never bulk-cleared, because they may be to-do reminders.
- Work, payment, and travel alerts are surfaced before anything is cleared.

## Related skills

- `mobile-control` — the general loop and recovery rules.
- `mobile-goal` — the orchestration layer that decides when triage is the right move.
- `mobile-note`, `mobile-wechat` — where a notification usually leads.
