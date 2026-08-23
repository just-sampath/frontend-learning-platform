# Day 3: JWT authentication and server-enforced authorisation

intended weekday: Wednesday

## Time

Spend 60 to 75 minutes here. Stop reading when the timer ends and run the experiments.

## Outcome

Auth is deliberately basic but precise: identity and permission are separate, tokens are signed rather than encrypted, and the server remains authoritative.

### JWT authentication

A signed JSON Web Token proves that a trusted issuer signed its claims and that they were not modified. It is not encryption and does not prove the claims remain acceptable forever.

Why it matters today: Frontend interviews often test the distinction between login, token handling, and authorisation.

Read: [JWT authentication](https://datatracker.ietf.org/doc/html/rfc7519)

### Authentication versus authorisation

Authentication establishes who a caller is. Authorisation decides whether that identity may perform a particular operation.

Why it matters today: Hiding a button is UX, not security; the server must enforce permissions.

Read: [Authentication versus authorisation](https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/401)

### Middleware, body parsing, and order

Middleware runs in registration order and can inspect, change, end, or pass a request. express.json parses JSON before handlers read req.body.

Why it matters today: Incorrect ordering produces hanging requests, missing bodies, and unhandled errors.

Read: [Middleware, body parsing, and order](https://expressjs.com/en/guide/using-middleware.html)

## Experiments

1. Sign a short-lived demo JWT and inspect its encoded header and payload without calling either encrypted.
2. Test missing, malformed, expired, and tampered tokens through authentication middleware.
3. Use a viewer token on an admin route and prove the server returns 403 even if the UI button is hidden.

## Wrong model to avoid

"I need to understand every option before I can build the small version."

You need the model, one working example, and one diagnosed failure. The mini-project supplies the next repetition.

## Know for sure

- Use short expiry, verify signature and claims on the server, and keep the demo access token in memory rather than localStorage.
- Implement separate auth and role-check middleware and return 401 versus 403 correctly.
- Explain next, place the error handler last, and return after sending a response.

## Interview questions

Attempt these aloud before opening `feedback.md`.

- **Q167:** What does a JWT signature prove, and what does it not prove?
- **Q168:** How do authentication and authorisation differ?
- **Q169:** Why is hiding an admin button insufficient?

## Next

Open [mini-project.md](mini-project.md).
