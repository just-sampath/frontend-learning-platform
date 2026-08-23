# Mini-project: Employee Directory Table

intended weekday: Tuesday

Time box: 60 to 75 minutes. Stop at pass criteria. Appearance can be plain.

## Scenario

An office manager scans a small staff directory, chooses a sort column, and hides a column they do not need today.

Store in `frontend-labs/week-05-directory-table/`.

## Picture the finished result

Filters sit above one staff table. The department control narrows the rows. A column control lets the manager show or hide permitted columns, and selecting a column heading or sort control changes the order. Missing desk values use the written placeholder policy in the cell, never an empty crash.

```text
┌ Employee directory ─────────────────────────────────┐
│ Department [All ▾]  Columns [Name, Role, Desk ▾]   │
│ Sort by [Name ▾]                     [Export names] │
│                                                     │
│ Name          Department   Title          Desk      │
│ Asha Rao      Support      Team lead      4B        │
│ Imran Ali     Finance      Analyst        Not set   │
│ Mei Chen      Support      Specialist     2A        │
└─────────────────────────────────────────────────────┘
```

Use the [GOV.UK table guidance](https://design-system.service.gov.uk/components/table/) to study captions, column headings, and row scanning. Do not use a table for the filter controls themselves.

## Must work

- At least six employees: `id`, `name`, `department`, `title`, optional `desk`
- A visible table
- Sort by a permitted field only (`name`, `department`, `title`: not arbitrary strings)
- A control to show or hide allowed columns
- A department filter
- Missing `desk` has a written policy (show ":", never crash)
- Export of one selected field's values (a list of names, or departments, and so on)

Write a generic sort or `pick` helper if it stays readable. If the generic is harder than a `DirectorySortField` union, use the union and say so in a four-line README note.

## Pass criteria

- [ ] Sort field is restricted to valid keys (`keyof` constraint or a string-literal union).
- [ ] Generic functions, if you wrote them, preserve the row type (hover a result; it is not `any`).
- [ ] `sort("salary")` (or a misspelt key) fails at compile time.
- [ ] Optional `desk` has a policy and a visible fallback.
- [ ] The caller usually benefits from inference (no `<Employee>` spam on every call).
- [ ] `npx tsc --noEmit` succeeds with `strict` true.

## Constraints

- TypeScript 7.0, `strict` true.
- Vanilla TypeScript. No React.
- No network.

## Out of scope

- A real HR system
- Editable cells
- Sharing code with Product Explorer

## Next

Open [main-integration.md](main-integration.md).
