# Day 2 feedback

intended weekday: Tuesday

Attempt every question closed book before reading these answers.

## Model answers

**Q164: Why does Express middleware order matter?**

Mental model: Middleware runs in registration order and can inspect, change, end, or pass a request. express.json parses JSON before handlers read req.body.

Example: The IssueOps API adds request context, parses JSON, authenticates protected routes, validates input, and reaches the final error handler in a deliberate order.

Failure or tradeoff: A parser or error handler in the wrong position can leave `req.body` empty, bypass a check, or return twice.

Check that the answer also covers: sequential stack, parser/auth/routes/error, next or response.

**Q165: What should a frontend-friendly error envelope contain?**

Mental model: The server validates params, query, and body before domain logic. A consistent error envelope contains a machine code, safe message, optional field details, and request ID.

Example: A failing IssueOps request carries a request ID that appears in both the Network response and the server log, which gives the investigation a stable join point.

Failure or tradeoff: Memorising the term is not enough. Use the running project to show the observable failure, the evidence that identifies it, and the smallest correct fix.

Check that the answer also covers: code, safe message, field errors optional, request ID, not stack.

**Q166: How do 400, 404, 409, and 500 differ?**

Mental model: 400 means the request is invalid, 404 means the addressed resource does not exist, 409 means a valid request conflicts with current state, and 500 means an unexpected server failure.

Example: IssueOps uses 400 for an invalid create body, 404 for an unknown issue ID, 409 for a stale status transition, and 500 for an unexpected exception.

Failure or tradeoff: Returning 500 for expected validation, absence, or conflict removes the recovery information the client needs and pollutes incident signals.

Check that the answer also covers: invalid request, resource absent, state conflict, unexpected server failure.

## Daily retrospective

- What did I finish?
- What can I now do without help?
- What still feels unclear?
- Which bug took the most time, and what evidence exposed it?
- Did I exceed the learning or mini-project time box? Why?
- What is tomorrow's first 20-minute action?

Topic-specific prompt: Could one client parser handle every intentional API failure shape?

## Score

Score understanding, implementation, debugging, and explanation from 0 to 2. A total below 6 out of 8 triggers the Yellow recovery rule in [../../00-orientation/recovery.md](../../00-orientation/recovery.md).
