# Mini-project: Expense Filter

intended weekday: Wednesday

Time box: 60 to 75 minutes. Stop at pass criteria. Appearance can be plain.

## Scenario

A flatmate list of expenses. They want search, category, a minimum and maximum amount, sort direction, a matching total, and a reset. The source list is static. The filters are live.

## Picture the finished result

Filters form a compact control bar above the expense list. Every change updates the matching rows and total immediately. Keep the Reset action next to the controls. If nothing matches, the list area shows one empty message while the original source data remains untouched.

```text
┌ Expense filter ─────────────────────────────────────┐
│ Search [rent      ]  Category [All ▾]              │
│ Min [0]  Max [5000]  Sort [Newest ▾]  [Reset]      │
│                                                    │
│ 12 Aug  Rent contribution   Housing      ₹4,000    │
│ 03 Aug  Internet             Utilities      ₹799    │
│                                                    │
│ Matching total: ₹4,799                              │
└────────────────────────────────────────────────────┘
```

Study label and control placement in the [GOV.UK select guidance](https://design-system.service.gov.uk/components/select/). Keep this lab smaller and derive the rows and total during render rather than storing them.

## Must work

- A typed array of expenses: `id`, description, category, amount, date
- Controlled fields for search, category, min amount, max amount, and sort (`oldest` / `newest` or amount)
- The filtered list is calculated during render. It is not stored in `useState`. It is not written in an effect
- A matching total derived from that filtered list
- Reset returns every control to its initial value
- A visible empty state when the source has rows but none match

Store it in `frontend-labs/week-06-expense-filter/`. Pins: Vite 8, React 19.2, TypeScript 7.0.

## Pass criteria

- [ ] Filtered expenses are not a second state variable.
- [ ] Matching total follows the visible rows.
- [ ] Reset restores every control.
- [ ] Each row's `key` is the expense `id`, not the index.
- [ ] Filtered-empty is visible and different from "you have no expenses".
- [ ] Every field has a visible label. Tab order follows visual order.

## Constraints

- Vite 8, React 19.2, TypeScript 7.0.
- No `useEffect`.
- No backend.

## Out of scope

- Persistence
- Adding expenses (the Task Board already covers create)

## Next

Open [main-integration.md](main-integration.md).
