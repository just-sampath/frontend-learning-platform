# Day 7 feedback

intended weekday: Sunday

Attempt all five weekly questions before reading these final two answers. Saturday's feedback contains the first three.

## Model answers

**Q179: Walk through an RTK Query request to Express and back.**

Mental model: A component subscribes through an RTK Query hook. baseQuery builds the URL and headers, the browser enforces CORS, Express middleware parses and authenticates, the route returns a documented envelope, and RTK Query updates cache state for React to render.

Example: The IssueOps list hook calls baseQuery, which adds the Bearer token and sends HTTP. Express request ID, parser, auth, validation, and route middleware produce a response envelope; RTK Query caches the result and React renders it.

Failure or tradeoff: Copying cached server data into ordinary local state creates a second owner that can become stale.

Check that the answer also covers: hook/cache, baseQuery/header, CORS/middleware/route, response/error, cache/UI.

**Q180: What would have to change before calling this backend production-ready?**

Mental model: Production readiness would replace in-memory records and fixed demo credentials, add a real identity and secret lifecycle, durable data, rate limits, observability, backups, deployment and scaling design, and broader security and integration tests.

Example: Restarting the IssueOps API erases users and issues, one process owns every request, demo passwords are fixed, and there is no durable audit or monitoring path. Those are named constraints, not production claims.

Failure or tradeoff: A polished UI does not make an in-memory, single-process demo durable or secure. Restart and concurrent-instance tests expose that claim quickly.

Check that the answer also covers: database, real password/auth lifecycle, security/rate limits, observability, deployment/scaling, tests.

## Weekly retrospective

- What can I now build without a tutorial?
- Which concept can I explain with a project example and failure mode?
- Where did time exceed the plan?
- Was the cause knowledge, setup, debugging, scope, perfectionism, or fatigue?
- Which unfinished item blocks next week?
- What can move to Recovery or Optional?
- What is next week's first 20-minute action?
- Did I protect sleep and Sunday rest?

## Weekly score

- Learning gate, 0 to 10:
- Main-project gate, 0 to 10:
- Interview gate, 0 to 10:
- Debugging evidence, 0 to 10:
- Schedule sustainability, 0 to 10:

Use [recovery.md](../../00-orientation/recovery.md) if two weeks are Red or the same delay pattern appears three times.
