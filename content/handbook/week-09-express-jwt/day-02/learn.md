# Day 2: Middleware order, validation, and safe errors

intended weekday: Tuesday

## Time

Spend 60 to 75 minutes here. Stop reading when the timer ends and run the experiments.

## Outcome

A predictable error contract and validated boundary are built before authentication uses them.

### Middleware, body parsing, and order

Middleware runs in registration order and can inspect, change, end, or pass a request. express.json parses JSON before handlers read req.body.

Why it matters today: Incorrect ordering produces hanging requests, missing bodies, and unhandled errors.

Read: [Middleware, body parsing, and order](https://expressjs.com/en/guide/using-middleware.html)

### API validation and error contracts

The server validates params, query, and body before domain logic. A consistent error envelope contains a machine code, safe message, optional field details, and request ID.

Why it matters today: Frontend error handling becomes reliable only when failure shapes are predictable.

Read: [API validation and error contracts](https://expressjs.com/en/guide/error-handling.html)

### Errors, stack traces, and breakpoints

An error has a message and stack. Breakpoints pause execution so values and call order can be inspected instead of guessed.

Why it matters today: Four-year capability is demonstrated by a repeatable diagnosis process.

Read: [Errors, stack traces, and breakpoints](https://developer.chrome.com/docs/devtools/javascript)

## Experiments

1. Log middleware entry and exit order for a successful request and a rejected request.
2. Return one consistent error envelope for validation, conflict, not found, and unexpected failure.
3. Throw an internal error and confirm the client does not receive a stack trace or secret.

## Wrong model to avoid

"I need to understand every option before I can build the small version."

You need the model, one working example, and one diagnosed failure. The mini-project supplies the next repetition.

## Know for sure

- Explain next, place the error handler last, and return after sending a response.
- Return appropriate status codes and never leak stack traces or secrets to the client.
- Reproduce, isolate, inspect evidence, form one hypothesis, change one thing, and verify.

## Interview questions

Attempt these aloud before opening `feedback.md`.

- **Q164:** Why does Express middleware order matter?
- **Q165:** What should a frontend-friendly error envelope contain?
- **Q166:** How do 400, 404, 409, and 500 differ?

## Next

Open [mini-project.md](mini-project.md).
