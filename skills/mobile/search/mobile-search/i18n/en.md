---
name: mobile-search
language: en
description: Search and find things on the phone through device-wide search and in-app search, with results checked against the query before anything is opened. The output is a short verifiable list that names each source.
whenToUse: Load it when the user asks to find a contact, a past message, a video, a train, a setting, a file, or a web result, such as the message someone sent last week or where a particular setting lives. The keyword is made concrete first, and ads in the results are never opened.
---

# Searching and finding things

A request to find something is the vaguest kind there is. This skill turns it into a repeatable search path and a result list that can be checked.

## Who this is for

- Users who know roughly what they are looking for but not where it lives.
- Tasks that start with a name fragment, a date, or a number and must end in a concrete item.
- Anyone who needs an honest answer when the search finds nothing.

## Key screens

- System-wide search, which groups hits into apps, contacts, settings, files, and web results.
- In-app search, such as a chat app that splits results into messages, contacts, groups, articles, and mini programs.
- A short-video app's search, which separates videos, users, live rooms, and products.
- The settings search box, which jumps straight to a toggle by its label.

## Core workflow

1. **Sharpen the keywords.** Pull one to three distinctive words from the sentence, such as a name plus a date, a title fragment, or an app name.
2. **Choose the search surface.** Start with device-wide search when the app is unclear, then move inside the right app for precision.
3. **Open the search field.** Tap it and confirm the cursor is in the box before typing.
4. **Type and submit.** Press enter or the search icon, since many boxes submit only on enter and ignore idle text.
5. **Read the groups.** Note the title, the type, and the time for each candidate, and keep three to five of them.
6. **Check before opening.** Confirm a result with title, time, and type together; if it is still unclear, list the candidates for the user.
7. **Narrow when needed.** Add a qualifier such as a date range, a group name, or a file type for a second pass.
8. **Summarize the hits.** Report source app, hit name, a one-line description, and the time for each item.
9. **Report a miss honestly.** Say which surfaces and which words were tried, and offer an alternative route.

## How to verify success

- Each result is relevant to the keyword, and the reason for the match can be stated.
- Search suggestions were not reported as results, and the first row was not assumed to be the only answer.
- A miss names exactly what was searched instead of a generic failure.

## Failure recovery

- Search page goes black or shows no elements: go back twice and re-enter; this happens most in short-video apps.
- The input box will not focus: use system-wide search or another entry point in the app.
- Too many results: add a time, type, or group qualifier and search again.
- A relevant result will not open: change the entry path, for example from global search to in-conversation search.
- The app keeps returning to its home screen: stop and hand off instead of looping.

## Safety boundaries

- Results that touch other people's privacy are read as summaries only and never forwarded.
- Verification codes, passwords, and card numbers are neither read aloud nor written down.
- Ads and promoted slots inside search results are never tapped.
- Nothing from a private search is pasted into another app without the user asking.

## Related skills

- `mobile-control` — the general loop and recovery rules.
- `mobile-goal` — the orchestration layer that decides when searching is the right move.
- `mobile-wechat`, `mobile-douyin`, `mobile-12306`, `mobile-apps` — the apps whose search surfaces are used here.
