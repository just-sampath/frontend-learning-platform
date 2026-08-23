# Day 5: Complete API contract and end-to-end debugging

intended weekday: Friday

## Time

Spend 60 to 75 minutes here. Stop reading when the timer ends and run the experiments.

## Outcome

The milestone closes by matching every core RTK Query endpoint, preserving MSW for tests, and tracing failures across browser and server evidence.

### Frontend API client and error mapping

A client layer sets base configuration, parses the known error envelope, and maps transport failures into domain-safe errors. UI components decide how to present them.

Why it matters today: Central policy prevents each component from inventing auth and error behaviour.

Read: [Frontend API client and error mapping](https://redux-toolkit.js.org/rtk-query/api/fetchBaseQuery)

### API validation and error contracts

The server validates params, query, and body before domain logic. A consistent error envelope contains a machine code, safe message, optional field details, and request ID.

Why it matters today: Frontend error handling becomes reliable only when failure shapes are predictable.

Read: [API validation and error contracts](https://expressjs.com/en/guide/error-handling.html)

### Errors, stack traces, and breakpoints

An error has a message and stack. Breakpoints pause execution so values and call order can be inspected instead of guessed.

Why it matters today: Four-year capability is demonstrated by a repeatable diagnosis process.

Read: [Errors, stack traces, and breakpoints](https://developer.chrome.com/docs/devtools/javascript)

## Experiments

1. Trace one IssueOps mutation from the click through RTK Query, Express middleware, route logic, and the response.
2. Force a 500 response, follow its request ID into the server log, and add a regression test.
3. Run the same contract through MSW and the real API and record any mismatch.

## Wrong model to avoid

"I need to understand every option before I can build the small version."

You need the model, one working example, and one diagnosed failure. The mini-project supplies the next repetition.

## Know for sure

- Handle 400, 401, 403, 404, conflict, 500, timeout, and offline states distinctly where useful.
- Return appropriate status codes and never leak stack traces or secrets to the client.
- Reproduce, isolate, inspect evidence, form one hypothesis, change one thing, and verify.

## Interview questions

Attempt these aloud before opening `feedback.md`.

- **Q173:** How would you debug a frontend request that returns 500?
- **Q174:** What belongs in an API contract document?
- **Q175:** Why retain MSW after a real server exists?

## Next

Open [mini-project.md](mini-project.md).
