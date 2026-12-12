---
name: mobile-delivery
language: en
description: Food delivery from one sentence, covering app discovery, price comparison for the same item and address, store screening by rating, sales, and negative reviews, then an order stopped before payment. The choice of platform and store is justified with a comparison table instead of being the first app that opens.
whenToUse: Load it when the user asks for food to be ordered, such as a burger or a coffee, and may not name the app or the store. It finds the delivery apps on the device, compares candidates, recommends a store, fills the cart, confirms the checkout details, and hands payment back to the user.
---

# Ordering food delivery in one sentence

The hard part of food delivery is not the taps, it is the decisions, namely which platform, which store, and which item. This skill turns those decisions into a fixed, checkable algorithm.

## Who this is for

- Users who want a meal ordered without comparing apps and stores themselves.
- Tasks where price, rating, and review quality matter and the user does not want to check them by hand.
- Requests that name a dish or a brand but not the platform, so discovery has to happen first.

## Key screens

- The delivery home screen, with location, a search box, category entries, and a nearby store list showing rating, monthly sales, delivery time, and minimum order.
- The store page, with rating, sales, the delivery fee, the reviews entry and its negative filter, and menu categories.
- The cart bar and the checkout page, with address, delivery time, notes, discounts, and the payable amount.
- The order confirmation and payment method page, which is the stop line.
- The orders list, where the status is checked afterwards.

## Core workflow

1. **Parse the request.** Extract the item or category, the store if any, the quantity, the budget, the delivery window, and the address, then ask one key question only if something essential is missing.
2. **Discover the platforms.** Query the app list with delivery keywords, record every hit, and never assume only one platform exists.
3. **Compare like with like.** Read the same item at the same address on each candidate, and record payable price, delivery fee, discounts, and estimated time.
4. **Score the candidates.** Weight price at 0.4, store rating at 0.3, speed at 0.2, and familiarity at 0.1, so the choice is explainable.
5. **Show the table first.** Present the comparison to the user before choosing, and auto-pick only when the user says to decide.
6. **Screen the stores.** Keep stores with a rating around 4.6 or higher, a positive rate around 95 percent, and monthly sales well above 100.
7. **Read the negative reviews.** Exclude any store with a food-safety complaint in the last 30 days or three or more serious complaints, and mention scattered complaints about slow delivery to the user.
8. **Fill the cart.** Choose the right specification and quantity, avoid default extras, and read the cart back before moving on.
9. **Check the checkout page.** Confirm address, contact, delivery time, cutlery, notes, and discounts, then check that the payable amount stays within the budget.
10. **Stop before the order is submitted.** Send the summary to the user, let them pay, and verify the order status afterwards.

## How to verify success

- The platform choice is backed by a comparison table and recent usage, not by whichever app opened first.
- The recommended store meets the rating, sales, and no-food-safety-complaint rules.
- The checkout page matches the address, items, quantity, and amount the user confirmed.
- Payment was not performed by the agent and the flow stopped before submitting the order.

## Failure recovery

- Address or location wrong: fix it on the checkout page, or ask the user to confirm the saved address.
- Item sold out: offer a same-store alternative or switch store using the comparison table.
- Discount not applicable: recompute the payable amount, and return to the candidate list if it now exceeds the budget.
- Login or verification code required: hand the app back to the user.
- Payment failed: do not place a second order, and ask the user to check the payment method.
- Store page changes during selection: re-read the rating and reviews rather than trusting the earlier note.

## Safety boundaries

- Payment, password-free payment, and membership signup are always handed back to the user.
- Address or phone changes are confirmed before they are saved.
- Phone numbers, door numbers, and precise locations are never read aloud or written to files.
- The order-again shortcut is never used without rechecking price and address.
- A budget or a delivery deadline is a hard limit, so an over-budget order is never placed silently.

## Related skills

- `mobile-goal` — the orchestration layer for one-sentence tasks.
- `mobile-control` — the general loop, popups, and recovery rules.
- `mobile-checkin`, `mobile-alarm`, `mobile-transfer` — other single-sentence tasks that pair with this one.
