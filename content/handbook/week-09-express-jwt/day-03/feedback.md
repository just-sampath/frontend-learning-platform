# Day 3 feedback

intended weekday: Wednesday

Attempt every question closed book before reading these answers.

## Model answers

**Q167: What does a JWT signature prove, and what does it not prove?**

Mental model: A signed JSON Web Token proves that a trusted issuer signed its claims and that they were not modified. It is not encryption and does not prove the claims remain acceptable forever.

Example: IssueOps signs a short-lived token after login, keeps it in memory, sends it as a Bearer token, and verifies signature, issuer, audience, and expiry on the server.

Failure or tradeoff: Treating a JWT as encrypted, storing it permanently, or skipping claim checks creates false confidence.

Check that the answer also covers: issuer key/integrity, not encryption, not current permission forever, verify claims.

**Q168: How do authentication and authorisation differ?**

Mental model: Authentication establishes who a caller is. Authorisation decides whether that identity may perform a particular operation.

Example: IssueOps returns 401 when identity is missing or invalid and 403 when a valid viewer attempts an admin-only operation.

Failure or tradeoff: Memorising the term is not enough. Use the running project to show the observable failure, the evidence that identifies it, and the smallest correct fix.

Check that the answer also covers: identity, permission, 401 versus 403, server enforcement.

**Q169: Why is hiding an admin button insufficient?**

Mental model: Hiding a control is useful UX, but the request can still be crafted. Authorisation must run on the server against the authenticated identity and requested operation.

Example: Hide the IssueOps admin control for a viewer, then send the same request manually. The server still reads the authenticated role and returns 403, which proves that the UI is not the security boundary.

Failure or tradeoff: If the server trusts the hidden control, a caller can send the same request with DevTools, curl, or another client and bypass the UI restriction.

Check that the answer also covers: client untrusted, request can be crafted, server checks.

## Daily retrospective

- What did I finish?
- What can I now do without help?
- What still feels unclear?
- Which bug took the most time, and what evidence exposed it?
- Did I exceed the learning or mini-project time box? Why?
- What is tomorrow's first 20-minute action?

Topic-specific prompt: Can you explain the complete threat limitation of this demo without presenting it as production auth?

## Score

Score understanding, implementation, debugging, and explanation from 0 to 2. A total below 6 out of 8 triggers the Yellow recovery rule in [../../00-orientation/recovery.md](../../00-orientation/recovery.md).
