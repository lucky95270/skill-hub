---
name: mobile-goal
language: en
description: Goal orchestration for one-sentence requests. It turns a plain-language goal into skill selection, a short step plan, screen-checked execution, verification, and a report that names the handoff point.
whenToUse: Load it first whenever the user states a phone task as one sentence and expects it done end to end, such as sending a link to [contact], checking tickets for a date, or forwarding the newest photo. It routes the request to the right app skill and keeps unsafe steps with the user.
---

# One-sentence goal orchestration

This skill is the entry point of the library. Its job is not to tap a particular button but to turn one sentence into a plan that can be executed, checked, and handed back.

## Who this is for

- Users who describe a phone task in one sentence and expect the result, not a running commentary.
- Tasks that span more than one app, where the order of the steps decides success.
- Requests that must stop at a clear handoff point, such as payment, login, or a public post.

## Key screens

- The home screen and app drawer, read once before acting so the starting state is known.
- The page map from the target app skill, which shows whether the chosen skill is the right one.
- The launch confirmation or chooser that appears before an app opens, and any dialog after it.
- The final screen that carries the evidence, such as a sent bubble, a matching result row, or a saved entry.

## Core workflow

1. **Parse the goal.** Extract five elements, namely what to do, who or what the target is, where it happens, the constraints, and the success criterion.
2. **Check boundaries.** If the goal touches money, login, public posting, or an uncertain target, stop and confirm before acting.
3. **Pick a skill.** Match the goal against the routing table, then load that app skill plus `mobile-control` for cross-app work.
4. **Write the plan.** Keep it to three to eight steps, and state the expected screen state for every step.
5. **Mark unknowns.** Label any step that needs a decision for confirmation instead of guessing.
6. **Execute one step at a time.** Perform a single action, then read the screen before the next one.
7. **Compare with the plan.** If the screen differs from the expectation, stop and recover instead of pushing on.
8. **Verify the outcome.** Check the acceptance evidence, such as a new bubble, a matching row, or a saved entry.
9. **Report with evidence.** Say what was done and where the result can be seen, quoting the screen text.
10. **Hand back cleanly.** When blocked, name the exact step, the reason, and the decision the user must make.

## How to verify success

- The goal can be restated with all five elements, matching the user's own words.
- Every step had a screen expectation rather than a vague tap.
- Completion is backed by visible evidence, not by the absence of an error message.
- A blocked task names the concrete sticking point and the next action for the user.

## Failure recovery

- Ambiguous goal: ask one key question, then continue with safe defaults for the rest.
- Wrong skill: the page map does not match, so return home, read the screen again, and choose another.
- Popup or ad in the way: handle it with the popup rules in `mobile-control`, never by blind tapping.
- The same step fails twice: stop retrying, report what was observed, and hand the task back.
- Target app missing or not signed in: say so at once and never attempt a login flow.

## Safety boundaries

- Money, login and verification codes, public posting, and uncertain recipients stop before the action, not after it.
- Irreversible steps such as deleting, changing settings, or canceling an order are explained before they run.
- Content that belongs to someone else needs an explicit scope before it is moved or shown.

## Related skills

- `mobile-control` — the general loop, popups, and the recovery matrix.
- `mobile-transfer`, `mobile-search`, `mobile-note`, `mobile-notify`, `mobile-file` — the execution skills this one routes to.
- `mobile-wechat`, `mobile-douyin`, `mobile-12306`, `mobile-apps` — app page maps and their own boundaries.
