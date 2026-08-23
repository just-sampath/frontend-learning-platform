# Mini-project: Library catalogue

intended weekday: Thursday

Time box: 60 to 75 minutes. Stop at pass criteria. Appearance can be plain.

## Scenario

A small library lists books. Staff need unique author names, books grouped by genre, and a title-sorted view that does not destroy the shelf order they typed.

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
