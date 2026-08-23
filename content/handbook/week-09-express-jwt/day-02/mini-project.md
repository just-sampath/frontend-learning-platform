# Mini-project: In-Memory Notes API

intended weekday: Tuesday

Time box: 75 minutes. The hard stop is 100 minutes. Meet the pass criteria before styling beyond readability.

## Scenario

Build a notes API with create, list, detail, update, delete, request IDs, Zod validation, and consistent errors.

Keep it in a separate `frontend-labs/` folder. This is a complete small product, not a code snippet and not part of the main project.

## Picture the finished result

The main evidence is the API contract, but a tiny notes client makes it easier to see. Place a create form above a note list. Selecting a note opens its details and edit or delete actions. Errors display their HTTP status, stable code, message, and request ID. A 204 delete leaves no response body and removes the note from the list.

```text
┌ Notes API client ────────────────────────────┐
│ Title [                    ] [Create note]  │
│                                             │
│ N-12  Morning checklist       [Open]        │
│ N-11  Printer code            [Open]        │
│                                             │
│ Error 409 · NOTE_EXISTS                     │
│ A note with that title exists.              │
│ Request ID: req-7f31                         │
└─────────────────────────────────────────────┘
```

Study middleware order and central error handling in the [Express middleware guide](https://expressjs.com/en/guide/using-middleware/). A browser client is helpful, but API tests and contract examples are the required proof.

## Must work

- Validate params, query, and JSON bodies
- Add request ID and duration logging
- Return 201, 204, 400, 404, 409, and 500 appropriately
- Use central error middleware last
- Write API contract examples and test with an HTTP client

## Boundary cases to trigger

- Malformed JSON
- Duplicate title conflict
- Unknown ID
- Unexpected thrown error

## Constraints

- No database
- No stack trace in response
- No sensitive body logging

## Suggested files

- `notes-api/src/app.ts`
- `notes-api/src/routes/notes.ts`
- `notes-api/src/middleware/requestContext.ts`
- `notes-api/src/middleware/errorHandler.ts`
- `notes-api/src/schemas/note.ts`

## Do not build

- Auth
- Pagination
- Deployment

## Pass criteria

- [ ] Every item under Must work is visible in one demonstration.
- [ ] Every listed boundary case was deliberately triggered.
- [ ] The console, terminal, typecheck, or tests show no unexplained failure.
- [ ] You can name the file that owns each piece of data, behaviour, and presentation.
- [ ] You can change one requirement without copying a replacement solution.

## Next

Open [main-integration.md](main-integration.md).
