# Day 1: Server lifecycle, HTTP routing, and body parsing

intended weekday: Monday

## Time

Spend 60 to 75 minutes here. Stop reading when the timer ends and run the experiments.

## Outcome

The learner sees the server as a separate process and traces one request end to end before auth or business rules are added.

### Server and request-response lifecycle

A server listens on a port, receives a request, runs handlers, and sends exactly one response. The browser and server are separate processes even on one laptop.

Why it matters today: Frontend developers need this boundary to diagnose failed integrations rather than blaming the UI.

Read: [Server and request-response lifecycle](https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Server-side/First_steps/Introduction)

### HTTP requests and responses

A request has a method, URL, headers, and optional body. A response has a status, headers, and body. JSON is a data format, not the protocol itself.

Why it matters today: Frontend developers must diagnose contracts and failures across the network boundary.

Read: [HTTP requests and responses](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Overview)

### Express application and routing

Express matches an HTTP method and path to a handler. Routers group related endpoints, and the app can be separated from the listening process for tests.

Why it matters today: A small API teaches the contract a frontend consumes without turning the course into backend training.

Read: [Express application and routing](https://expressjs.com/en/guide/routing.html)

## Experiments

1. Create `app.ts` and `server.ts` separately. Import the app in a test without opening a port.
2. Add one GET route and one POST route, then inspect method, path, headers, status, and JSON body.
3. Move `express.json()` after the route, observe the failure, and restore the correct order.

## Wrong model to avoid

"I need to understand every option before I can build the small version."

You need the model, one working example, and one diagnosed failure. The mini-project supplies the next repetition.

## Know for sure

- Trace one request from browser Network panel to server log and back.
- Explain GET versus POST, the meaning of common 2xx/4xx/5xx categories, and where to inspect them.
- Create GET and POST routes, return JSON, and separate app creation from app.listen.

## Interview questions

Attempt these aloud before opening `feedback.md`.

- **Q161:** What happens during an HTTP request-response cycle?
- **Q162:** Why separate an Express app from app.listen?
- **Q163:** What does express.json do?

## Next

Open [mini-project.md](mini-project.md).
