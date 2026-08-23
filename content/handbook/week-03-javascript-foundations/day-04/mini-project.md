# Mini-project: Library catalogue

intended weekday: Thursday

Time box: 60 to 75 minutes. Stop at pass criteria. Appearance can be plain.

## Scenario

A small library lists books. Staff need unique author names, books grouped by genre, and a title-sorted view that does not destroy the shelf order they typed.

## Picture the finished result

Show the source shelf order first so it is easy to prove that sorting did not mutate it. Put unique authors and genre groups in separate sections. A small sort control can switch the visible sorted view between title and year, while the original-order section stays fixed.

```text
┌ Library catalogue ───────────────────────────────┐
│ Original shelf order                            │
│ 1. River Town   2. Night Bus   3. Small Worlds  │
│                                                  │
│ Unique authors: A. Sen, M. Rao, T. Ali           │
│                                                  │
│ Grouped by genre                                 │
│ Fiction: River Town, Small Worlds                │
│ Essays: Night Bus                                │
│                                                  │
│ Sorted view [Title ▾]                            │
└──────────────────────────────────────────────────┘
```

Use the [GOV.UK table guidance](https://design-system.service.gov.uk/components/table/) to study scan-friendly rows if you render the books as a table. A plain list is fine when it makes the groupings clearer.

## Must work

- A fixture array of at least eight books: `{ id, title, author, genre, year }`. Some authors repeat. At least three genres. At least one missing `year`.
- Unique authors via a `Set` (then an array for display).
- Group by genre via a `Map` (`genre` → array of books).
- A title-sorted list that does **not** change the original array's order (copy, then `sort`).
- A year-sorted list with a written missing-year policy (for example missing last).
- Print or render: original order, unique authors, each genre group, sorted-by-title order.

Store in `frontend-labs/week-03-library-catalogue/`. Node or a tiny page.

## Pass criteria

- [ ] After sorting, the original array's `id` order is unchanged (log both).
- [ ] Unique author list has no duplicates.
- [ ] Every book appears in exactly one genre group.
- [ ] Missing years follow the policy you wrote in `NOTES.md`.
- [ ] You did not mutate book objects (no `book.genre = ...` while grouping).

## Constraints

- No libraries.
- No `fetch`.
- Do not reuse Product Explorer files.

## Out of scope

- Search UI
- Persistence
- Real library IDs from a vendor

## Next

Open [main-integration.md](main-integration.md).
