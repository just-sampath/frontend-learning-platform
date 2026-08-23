# Mini-project: Bookstore checkout journey

intended weekday: Thursday

Time box: 60 to 75 minutes. Stop at pass criteria.

## Scenario

A tiny bookstore page: search, details, basket, checkout. One card-decline failure. You are proving the journey, not cataloguing every novel.

## Picture the finished result

Treat this as a four-screen journey inside one small bookstore: search, details, basket, and checkout. Reuse the same header and basket count. The checkout form is intentionally fake, but success and card decline must be mutually exclusive. Playwright should walk the screen in the same order as a shopper.

```text
Search             → Details
┌ Find a book ──┐    ┌ The Guide ─────┐
│ [query]       │    │ Author         │
│ result row    │    │ [Add to basket]│
└───────────────┘    └────────────────┘
          ↓
Basket             → Checkout
┌ 1 item ───────┐    ┌ Your details ──┐
│ The Guide ₹499│    │ Name [       ] │
│ [Checkout]    │    │ Card [       ] │
└───────────────┘    │ [Pay]          │
                     └────────────────┘
```

Use the current-state language in the [GOV.UK task list](https://design-system.service.gov.uk/components/task-list/) as a reference for journey progress. Do not add a real payment provider or a large catalogue.

## Must work

- Search for a book from a short in-memory list
- Open details
- Add to basket
- Complete a checkout form (name, email, a fake card field)
- Success confirmation
- One failure: declined card shows an error and does not confirm success

Store in `frontend-labs/week-10-bookstore-checkout/`. Playwright latest. The app may be static HTML or a small Vite page.

## Pass criteria

- [ ] Locators use role, label, or stable user-facing text.
- [ ] No `waitForTimeout` / `page.waitForTimeout`.
- [ ] Data begins from a predictable state (reload or test-only reset).
- [ ] One failure path is covered.
- [ ] Trace or screenshot is configured on failure (`trace: 'retain-on-failure'` is enough).

## Constraints

- No real payments.
- No IssueOps code copy.
- Do not require WebKit for this mini if install time is tight; Chromium is enough today. WebKit becomes required on day 5.

## Out of scope

- Accounts
- Inventory
- CSS polish

## Next

Open [main-integration.md](main-integration.md).
