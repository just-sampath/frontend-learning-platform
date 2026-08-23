# Day 7 feedback

intended weekday: Sunday

Attempt all five weekly questions before reading these final two answers. Saturday's feedback contains the first three.

## Model answers

**Q199: How would you investigate a slowly rendering issue table?**

Mental model: Reproduce with a large fixture. Record a React Profiler commit while typing in the filter. Check whether URL updates refetch too often (`isFetching` versus a debounce you already own). Check row keys and CSS reflow. Measure the JS bundle if the complaint is first load. Change one thing that the number named.

Example: 200 issues, type "a". Profiler shows AppShell committing on every keystroke because search state sits too high. Moving the input, or debouncing the URL write, drops commit time. Memo on `IssueStatusBadge` was a distraction. `PERFORMANCE.md` holds the before/after.

Failure / tradeoff: Adding virtualisation without a number invents scroll bugs for a 20-row table. IssueOps does not need a virtual list until a measurement says so.

**Q200: Which production failures would you monitor in IssueOps?**

Mental model: Watch what users cannot recover from: login 5xx, missing, expired, or rejected JWTs, list 5xx rate, create 409 versus 500 mix-ups, frontend exceptions, error-boundary hits. Include a request id. Never send passwords, access tokens, credentials, or private claims to logs.

Example: Alert if `GET /issues` 5xx exceeds N in five minutes; if login starts returning 401 for valid seed users (clock or in-memory session store wiped); if the SPA error boundary fires after deploy.

Failure / tradeoff: Logging every filter keystroke is noise and can leak search terms. An empty list after a host restart is the documented in-memory limitation, not a mystery outage: say so in the README rather than paging yourself for wiped data.

(Q196 to Q198 answers are in [day-06/feedback.md](../day-06/feedback.md).)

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
