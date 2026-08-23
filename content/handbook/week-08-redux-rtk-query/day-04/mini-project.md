# Mini-project: RTK Query Book Catalogue

intended weekday: Thursday

Time box: 75 minutes. The hard stop is 100 minutes. Meet the pass criteria before styling beyond readability.

## Scenario

Build a book catalogue against MSW with list, detail, add-review mutation, cache reuse, and explicit network states.

Keep it in a separate `frontend-labs/` folder. This is a complete small product, not a code snippet and not part of the main project.

## Must work

- Define one API slice and endpoints centrally
- Use query arguments as cache keys
- Create MSW success, empty, 404, 500, and delayed handlers
- Show cache reuse when navigating back
- Keep search in URL and review draft in RHF or local form state

## Boundary cases to trigger

- Repeated same query
- Unknown book
- Slow list
- Review validation error
- Server error

## Constraints

- No ordinary slice for books
- No TanStack Query
- No component-level fetch

## Suggested files

- `book-catalogue/src/app/store.ts`
- `book-catalogue/src/features/books/bookApi.ts`
- `book-catalogue/src/mocks/handlers.ts`
- `book-catalogue/src/routes/`

## Do not build

- Optimistic update
- Real backend
- Authentication

## Pass criteria

- [ ] Every item under Must work is visible in one demonstration.
- [ ] Every listed boundary case was deliberately triggered.
- [ ] The console, terminal, typecheck, or tests show no unexplained failure.
- [ ] You can name the file that owns each piece of data, behaviour, and presentation.
- [ ] You can change one requirement without copying a replacement solution.

## Next

Open [main-integration.md](main-integration.md).
