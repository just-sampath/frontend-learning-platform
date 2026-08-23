# Day 4: CORS and frontend session integration

intended weekday: Thursday

## Time

Spend 60 to 75 minutes here. Stop reading when the timer ends and run the experiments.

## Outcome

The browser's origin rules and token attachment are integrated deliberately instead of solved with a wildcard header or persistent token.

### CORS and basic API security

The same-origin policy restricts browser reads across origins. CORS response headers selectively relax it. Input limits, secure headers, redaction, and rate limits reduce obvious abuse.

Why it matters today: CORS is frequently misdiagnosed, and permissive wildcard fixes can expose data.

Read: [CORS and basic API security](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/CORS)

### Frontend API client and error mapping

A client layer sets base configuration, parses the known error envelope, and maps transport failures into domain-safe errors. UI components decide how to present them.

Why it matters today: Central policy prevents each component from inventing auth and error behaviour.

Read: [Frontend API client and error mapping](https://redux-toolkit.js.org/rtk-query/api/fetchBaseQuery)

### RTK Query queries and mutations

RTK Query defines API endpoints centrally, generates hooks, caches responses, tracks request state, and deduplicates active requests.

Why it matters today: It gives this course one coherent Redux-based server-state path instead of adding a competing query library.

Read: [RTK Query queries and mutations](https://redux-toolkit.js.org/rtk-query/overview)

## Experiments

1. Send a request that triggers an OPTIONS preflight and inspect the request and response headers.
2. Allow one explicit frontend origin and prove that a different origin fails in the browser.
3. Attach the in-memory JWT through RTK Query and handle 401 differently from 403.

## Wrong model to avoid

"I need to understand every option before I can build the small version."

You need the model, one working example, and one diagnosed failure. The mini-project supplies the next repetition.

## Know for sure

- Allow only the intended origin and headers, inspect the preflight, and explain why CORS is not authentication.
- Handle 400, 401, 403, 404, conflict, 500, timeout, and offline states distinctly where useful.
- Configure one API slice, use query arguments as cache keys, and keep server data out of ordinary slices.

## Interview questions

Attempt these aloud before opening `feedback.md`.

- **Q170:** What is a CORS preflight?
- **Q171:** Why is CORS not an authentication mechanism?
- **Q172:** How should RTK Query handle a 401 versus 403?

## Next

Open [mini-project.md](mini-project.md).
