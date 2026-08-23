# Day 6 feedback

intended weekday: Saturday

Attempt the questions before reading the answers.

## Model answers

**Q176: Design Express middleware order for IssueOps and justify it.**

Mental model: Middleware runs in registration order and can inspect, change, end, or pass a request. express.json parses JSON before handlers read req.body.

Example: The IssueOps API adds request context, parses JSON, authenticates protected routes, validates input, and reaches the final error handler in a deliberate order.

Failure or tradeoff: A parser or error handler in the wrong position can leave `req.body` empty, bypass a check, or return twice.

Check that the answer also covers: request context, CORS/parser, routes/auth/validation, 404, error.

**Q177: Explain JWT login, verification, expiry, and limitations.**

Mental model: Login validates credentials and issues a short-lived signed token. Protected middleware verifies signature and required claims on every request, then authorisation checks the operation. Expiry, revocation limits, storage, and transport remain explicit tradeoffs.

Example: IssueOps signs a short-lived token after login, keeps it in memory, sends it as a Bearer token, and verifies signature, issuer, audience, and expiry on the server.

Failure or tradeoff: Treating a JWT as encrypted, storing it permanently, or skipping claim checks creates false confidence.

Check that the answer also covers: sign/claims, Bearer, verify, 401, not encryption/refresh omitted.

**Q178: Distinguish 400, 401, 403, 404, 409, and 500 with IssueOps examples.**

Mental model: 400 is invalid input; 401 is missing or invalid identity; 403 is valid identity without permission; 404 is a missing resource; 409 is a state conflict; 500 is an unexpected server failure.

Example: IssueOps uses 400 for invalid input, 401 for a missing or expired token, 403 for a viewer attempting an admin action, 404 for an unknown issue, 409 for a stale transition, and 500 for an unexpected exception.

Failure or tradeoff: Using one status for every failure makes the client guess whether to fix input, recover a session, explain a permission, refresh stale data, or report an incident.

Check that the answer also covers: semantics, client recovery, server responsibility.

## Milestone record

- Demonstrated journey:
- Requirement that took longest:
- Defect reproduced:
- Evidence used:
- Root cause:
- Regression check:
- Scope deliberately left out:
- Focused time:
