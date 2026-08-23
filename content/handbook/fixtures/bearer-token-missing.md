# Bearer token missing

Used in week 9 day 6.

## Symptom

Login returns a short-lived access JWT, but the next protected IssueOps request returns 401. The Network request has no `Authorization: Bearer ...` header.

## Evidence to collect

- Login response and safe token metadata, without logging the full token
- RTK Query base-query preparation
- Redux session state before the request
- Request headers in DevTools
- Server authentication-middleware result and request ID

## Likely causes to prove, not guess

- Login result never reached the in-memory session slice
- Base query read a stale or wrong store path
- Header preparation ran before the session update
- A 401 handler cleared the session too early

The repair must include a regression test. Do not move the token to `localStorage` as a shortcut.
