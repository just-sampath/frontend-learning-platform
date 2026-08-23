# Day 1 feedback

intended weekday: Monday

Attempt every question closed book before reading these answers.

## Model answers

**Q161: What happens during an HTTP request-response cycle?**

Mental model: A server listens on a port, receives a request, runs handlers, and sends exactly one response. The browser and server are separate processes even on one laptop.

Example: Call `GET /health` on IssueOps. The listening process accepts the request, Express matches the route, registered middleware and the handler run in order, and the server ends the cycle with one response.

Failure or tradeoff: Memorising the term is not enough. Use the running project to show the observable failure, the evidence that identifies it, and the smallest correct fix.

Check that the answer also covers: DNS/connection omitted if needed, server listen/match, middleware/handler, one response, client parse.

**Q162: Why separate an Express app from app.listen?**

Mental model: Express matches an HTTP method and path to a handler. Routers group related endpoints, and the app can be separated from the listening process for tests.

Example: In IssueOps, create IssueOps API process, health endpoint, router boundary, and in-memory seed stores. Use that change to demonstrate the behaviour, then identify the file or boundary that owns it.

Failure or tradeoff: Memorising the term is not enough. Use the running project to show the observable failure, the evidence that identifies it, and the smallest correct fix.

Check that the answer also covers: test/import, composition, server lifecycle.

**Q163: What does express.json do?**

Mental model: Middleware runs in registration order and can inspect, change, end, or pass a request. express.json parses JSON before handlers read req.body.

Example: In IssueOps, create IssueOps API process, health endpoint, router boundary, and in-memory seed stores. Use that change to demonstrate the behaviour, then identify the file or boundary that owns it.

Failure or tradeoff: Memorising the term is not enough. Use the running project to show the observable failure, the evidence that identifies it, and the smallest correct fix.

Check that the answer also covers: parses matching body, populates req.body, must precede handler, can error/limit.

## Daily retrospective

- What did I finish?
- What can I now do without help?
- What still feels unclear?
- Which bug took the most time, and what evidence exposed it?
- Did I exceed the learning or mini-project time box? Why?
- What is tomorrow's first 20-minute action?

Topic-specific prompt: Can you point to the exact line where a request enters the app and where a response ends it?

## Score

Score understanding, implementation, debugging, and explanation from 0 to 2. A total below 6 out of 8 triggers the Yellow recovery rule in [../../00-orientation/recovery.md](../../00-orientation/recovery.md).
