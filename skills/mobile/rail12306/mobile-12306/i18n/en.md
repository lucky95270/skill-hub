---
name: mobile-12306
language: en
description: A complete manual for operating the railway 12306 app — the home search card, choosing stations and dates, reading train cards with times, duration, seat availability, and prices, the order section, buying up to the submit step, and the boundaries around changes, refunds, and waitlists. Written for Android 14+ with dsh-go 1.8.x as the reference setup.
whenToUse: Load it when the user wants to look up trains, times, seat availability, prices, or orders from the phone, or wants to buy a ticket while payment stays with the user. Login, payment, rescheduling, refunds, and waitlists are handed back.
---

# Precise 12306 control

The app package is `com.MobileTicket`. Search and reading work without signing in, and the app may already be signed in on the device.

## Who this is for

- Users who want train times and availability read out exactly, without screenshots.
- People planning a trip who need options compared from a specific date and station pair.
- A purchase request that should stop right before submission, with payment left to the user.

## Key screens

- Home: ticket type tabs, the search card with origin and destination buttons and a swap control, the date button, a student ticket checkbox, and the search button.
- Station picker: a list of cities and stations to choose by screen text.
- Date picker: a calendar list where unopened sale dates are marked as not yet on sale.
- Search results: the `origin <> destination` header, a date strip, direct and transfer tags, filters, and train cards.
- Train card: train number and times, departure and arrival stations, duration, and a separate line with price and seat availability.
- Orders: categories for unpaid, paid, waitlist, reserved, personal tickets, and other order types.

## Core workflow

1. **Set the origin and destination.** Tap the origin button, pick the station from the list by its text, do the same for the destination, and use the swap control if the direction is reversed.
2. **Set the date.** Tap the date button, choose the target day in the calendar, avoid days marked as not yet on sale, and re-read the date button on the home screen.
3. **Run the search.** Tap search and check that the results header shows the intended station pair and the date strip shows the target day.
4. **Read train cards correctly.** The train number and times may be split by spaces in the accessibility text; merge them to recover the real number, then read departure, arrival, and duration.
5. **Read price and availability.** The second line holds the starting price and per-seat availability, including remaining counts; report each seat class separately.
6. **Filter when needed.** Use the direct or transfer tags and the filters for high-speed only, conventional only, or available only, then re-read the list.
7. **Read orders.** Open the orders tab and the train order category, read the train, date, seat, and status, and change nothing.
8. **Buy up to the submit step.** Open a train, choose a seat class and a passenger, then stop before submitting; list the train, date, class, passenger, and amount for the user to confirm.
9. **Never pay.** Do not pay, enter a payment password, scan a code, or save a card; the user completes payment personally after confirming.

## How to verify success

- A search succeeded when the header shows the chosen station pair, the target date is active, and train cards with the expected departure times appear.
- A read succeeded when every reported field comes from the screen: train number, stations, times, duration, seat class, remaining count, and price.
- An order read succeeded when the category page lists entries with train, date, and status.
- A purchase flow is complete when train, class, and passenger are selected and the flow is parked before submission with the amount reported.

## Failure recovery

- Home banner or ad tapped by mistake: go back to the home screen and restart the search.
- Empty results: wait for loading and read again; if still empty, go back and change the date.
- Waitlist button tapped by mistake: go back immediately and do not enter that flow.
- Login or verification code required: hand off to the user.
- Station names that repeat across cities: choose by the user's exact wording and re-read the station name on screen.
- Train number looks like separate digits: merge the spaces before reporting; never guess the number.

## Safety boundaries

Hand back to the user: signing in, verification codes, payment, rescheduling, refunds, and waitlist orders, because they change money or the itinerary. Reading search results and orders is allowed; submitting, paying, cancelling, and changing are not. Never save a bank card or enter a payment password.

## Related skills

- `mobile-control` — the general loop and popup handling.
- `mobile-start` — the learning path that practices reading train data.
- `mobile-apps` — system capabilities such as calendars and navigation for the trip.
