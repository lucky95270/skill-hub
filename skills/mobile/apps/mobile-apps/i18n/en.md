---
name: mobile-apps
language: en
description: A manual for the remaining apps and system capabilities on the phone — Alipay, Amap, system settings, camera and gallery, plus alarms, timers, calendars, dialing, SMS drafts, sharing, navigation, and the clipboard. It covers entry points, read-only recipes, intent-first shortcuts, and the privacy and payment boundaries. Written for Android 14+ with dsh-go 1.8.x as the reference setup.
whenToUse: Load it when the user wants to interact with an app other than WeChat, Douyin, or rail tickets, or with a system capability such as an alarm, calendar entry, share sheet, or navigation. Payment, system setting changes, and sending captured media stay with the user.
---

# Other apps and system capabilities

Read `mobile-control` first; this skill only adds entry points and boundaries for the remaining apps and the system.

## Who this is for

- Users who need a bill read, a route checked, a setting inspected, or a system action performed.
- Tasks that touch Alipay, Amap, settings, camera, or gallery but should stay read-only.
- Requests that are better served by an intent than by tapping through an interface.

## Key screens

- Alipay home: scan, payment code, bills, balance cards, and transfer entries.
- Amap home: search box, route modes, route summary with time and distance, start navigation.
- Settings: battery, storage, about phone, network, app list and permissions, accessibility, developer options.
- Camera and gallery: capture controls and the photo grid.
- System dialogs: launch confirmations, app choosers, permission prompts, share sheets.

## Core workflow

1. **Open by name or package.** Use `open` with the app name or package, and use `apps` to look up a package when the name is unclear.
2. **Pick the shortest path for system tasks.** Use an intent for alarms, timers, calendar events, dialing, SMS drafts, sharing, navigation, and settings pages instead of tapping through an app.
3. **Read bills and balances only.** In Alipay, open Bills and read time, merchant, and amount; read balance cards without transferring anything.
4. **Check routes without starting them.** In Amap, search the destination, choose a mode, and read the estimated time and distance; hand the start-navigation decision back to the user.
5. **Inspect settings read-only.** Read battery, storage, version, and connection state; changing a switch or clearing data needs confirmation or a handoff.
6. **Handle camera and gallery carefully.** Confirm the purpose before capturing, read only the photos the user names, and never send or delete media without confirmation.
7. **Use intents for generated content.** A calendar event, an SMS draft, a share, and a navigation launch all leave the final send or start to the user.
8. **Verify each step.** Re-read the screen after every action and confirm the target page or field actually appeared.
9. **Report with evidence.** State the app, the page, the value read, and what was not done.

## How to verify success

- A read succeeded when the bill row, balance number, route summary, or setting value is visible on screen.
- An intent succeeded when the target app opens with the expected prefilled content and the user keeps the final confirmation.
- A settings read succeeded when the current state is readable and unchanged.
- Nothing was sent, paid, captured, or deleted without the user's explicit request.

## Failure recovery

- Entry point not found: scroll, use the in-app search, or open the matching page through an intent.
- Page loads slowly: wait two seconds and read again; do not tap repeatedly.
- Permission prompt appears: allow it only when the task needs it, otherwise hand back to the user.
- A payment password or verification screen appears: stop immediately and hand off.
- Wrong page after opening an app: return to the home screen and use the named entry again.

## Safety boundaries

Hand back to the user: payment, transfer, bill splitting, top-ups, wealth products, ride hailing and ticket purchase, starting navigation, authorizing third-party logins, changing system settings, uninstalling apps, granting accessibility or developer permissions, and installing from unknown sources. Never screenshot or send pages with identity documents, bank cards, verification codes, or a home address.

## Related skills

- `mobile-control` — the general loop, recovery matrix, and intent table.
- `mobile-wechat`, `mobile-douyin`, `mobile-12306` — the app-specific manuals.
