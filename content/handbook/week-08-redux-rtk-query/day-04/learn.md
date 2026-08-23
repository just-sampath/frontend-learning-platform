# Day 4: RTK Query and controllable HTTP with MSW

intended weekday: Thursday

## Time

Spend 60 to 75 minutes here. Stop reading when the timer ends and run the experiments.

## Outcome

The API cache is introduced only after Redux concepts and state boundaries are understood.

### RTK Query queries and mutations

RTK Query defines API endpoints centrally, generates hooks, caches responses, tracks request state, and deduplicates active requests.

Why it matters today: It gives this course one coherent Redux-based server-state path instead of adding a competing query library.

Read: [RTK Query queries and mutations](https://redux-toolkit.js.org/rtk-query/overview)

### Mock Service Worker

MSW intercepts network requests at the network layer and returns controlled responses. The app still uses its real HTTP client path.

Why it matters today: The same handlers can support development, component tests, and integration tests without mocking implementation details.

Read: [Mock Service Worker](https://mswjs.io/docs/)

### Loading, error, empty, and success states

Remote data is not simply present or absent. The UI moves through explicit states, and stale data may coexist with a refresh.

Why it matters today: Production quality is visible in failure and transition states, not only the screenshot after success.

Read: [Loading, error, empty, and success states](https://web.dev/articles/fetch-api-error-handling)

## Experiments

1. Create one RTK Query endpoint against MSW and mount two consumers with the same arguments.
2. Use the Network panel to confirm one shared request and a separate cache entry for different arguments.
3. Trigger loading, empty, malformed, and server-error responses through MSW handlers.

## Wrong model to avoid

"I need to understand every option before I can build the small version."

You need the model, one working example, and one diagnosed failure. The mini-project supplies the next repetition.

## Know for sure

- Configure one API slice, use query arguments as cache keys, and keep server data out of ordinary slices.
- Create success, empty, validation, unauthorised, and server-error handlers.
- Define which state appears before, during, after, and when a request returns zero items.

## Interview questions

Attempt these aloud before opening `feedback.md`.

- **Q150:** What problem does RTK Query solve?
- **Q151:** Why use MSW instead of mocking a generated hook?
- **Q152:** What determines an RTK Query cache entry?

## Next

Open [mini-project.md](mini-project.md).
