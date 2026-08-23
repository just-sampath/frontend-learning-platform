# Mini-project: Multi-step Checkout

intended weekday: Friday

Time box: 60 to 75 minutes. Stop at pass criteria. Appearance can be plain.

## Scenario

A three-step local checkout for a single product: customer details, delivery method, review. Back must not wipe what you typed. There is no payment provider.

## Picture the finished result

One checkout panel changes its body by step while keeping the title, progress text, and Back or Continue actions in stable places. Details asks for name and email. Delivery asks for pickup or courier and conditionally shows the address. Review displays the captured answers before Confirm. Returning to a previous step shows what was typed.

```text
┌ Checkout                 Step 2 of 3 ┐
│ Details  >  Delivery  >  Review      │
│                                      │
│ Delivery method                      │
│ ( ) Pick up                          │
│ (•) Courier                          │
│ Address [                         ]   │
│                                      │
│ [Back]                    [Continue]  │
└──────────────────────────────────────┘
```

Study completion and current-state wording in the [GOV.UK task list](https://design-system.service.gov.uk/components/task-list/). Keep the three-step checkout as one reducer-owned journey rather than separate unrelated forms.

## Must work

- Steps: `details`, `delivery`, `review` (a union, not three booleans)
- A reducer with named actions: next, back, update details, update delivery, reset
- Details: name and email, controlled, labelled
- Delivery: `pickup` or `courier` (and a courier address field only when `courier` is selected)
- Review shows the captured data and a confirm button that does not call a server
- Invalid next is blocked (empty name, invalid email shape you can defend, courier with empty address)
- Reset returns the complete initial state
- The reducer is pure and lives in its own file
- At least three tests: next blocked when details are invalid, data remains after back, reset restores initial state

Store it in `frontend-labs/week-06-checkout/`. Pins: Vite 8, React 19.2, TypeScript 7.0. Add Vitest if the template does not include it (`npm install -D vitest`, script `"test": "vitest"`).

## Pass criteria

- [ ] Step changes go through actions, not `setStep` plus a disconnected `setDetails`.
- [ ] You cannot next from details when name or email fails validation.
- [ ] Back from delivery or review keeps the fields.
- [ ] Reset after a full walk-through shows empty details and step 1.
- [ ] Reducer tests run with Vitest and do not mount the page.
- [ ] No task list and no Task Board imports.

## Constraints

- Vite 8, React 19.2, TypeScript 7.0, Vitest 4.1 if you add it.
- No router, no Mantine, no Redux.
- Keep `<StrictMode>`.

## Out of scope

- Payments, stock, persistence
- URL steps

## Next

Open [main-integration.md](main-integration.md). Then finish the planted review if you have not: `handbook/fixtures/derived-filter-effect.tsx`.
