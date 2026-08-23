# Day 4 feedback

intended weekday: Thursday

Attempt every question closed book before reading these answers.

## Model answers

**Q170: What is a CORS preflight?**

Mental model: The same-origin policy restricts browser reads across origins. CORS response headers selectively relax it. Input limits, secure headers, redaction, and rate limits reduce obvious abuse.

Example: IssueOps permits only the configured frontend origin; the browser preflights the request before sending the Authorization header.

Failure or tradeoff: A wildcard CORS header does not authenticate a caller, and non-browser clients are not constrained by the browser policy.

Check that the answer also covers: OPTIONS, non-simple request, origin/method/header negotiation, browser enforced.

**Q171: Why is CORS not an authentication mechanism?**

Mental model: The same-origin policy restricts browser reads across origins. CORS response headers selectively relax it. Input limits, secure headers, redaction, and rate limits reduce obvious abuse.

Example: IssueOps permits only the configured frontend origin; the browser preflights the request before sending the Authorization header.

Failure or tradeoff: A wildcard CORS header does not authenticate a caller, and non-browser clients are not constrained by the browser policy.

Check that the answer also covers: browser read policy, non-browser clients, identity separate.

**Q172: How should RTK Query handle a 401 versus 403?**

Mental model: A 401 means the identity is missing, invalid, or expired, so the client enters session recovery or login. A 403 means identity is valid but this operation is forbidden, so the session remains and the UI explains the permission boundary.

Example: IssueOps returns 401 when identity is missing or invalid and 403 when a valid viewer attempts an admin-only operation.

Failure or tradeoff: Clearing the whole session on 403 logs out a valid user. Treating 401 as a field-level permission error can trap an expired session in a retry loop.

Check that the answer also covers: session invalid/global recovery, known identity lacks operation permission, different UI.

## Daily retrospective

- What did I finish?
- What can I now do without help?
- What still feels unclear?
- Which bug took the most time, and what evidence exposed it?
- Did I exceed the learning or mini-project time box? Why?
- What is tomorrow's first 20-minute action?

Topic-specific prompt: Can you diagnose the CORS failure from headers without disabling browser security?

## Score

Score understanding, implementation, debugging, and explanation from 0 to 2. A total below 6 out of 8 triggers the Yellow recovery rule in [../../00-orientation/recovery.md](../../00-orientation/recovery.md).
