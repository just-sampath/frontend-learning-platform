# Day 4 feedback

intended weekday: Thursday

Attempt questions closed book first.

## Model answers

**Q189: Which behaviours deserve end-to-end tests?**

Mental model: Journeys that cross login, routing, Bearer-header attachment, roles, and the real API, and that would embarrass you if they broke. Few of them. Rules that are pure functions stay in unit tests.

Example: Playwright for IssueOps: Member logs in, filters Open, creates an issue, sees it in the list. Separate files for edit, forbidden, expiry recover.

Failure / tradeoff: An E2E for every unit rule is slow and flaky. Push rules down. Keep journeys few.

**Q190: Why are arbitrary sleeps a source of flaky tests?**

Mental model: `waitForTimeout(3000)` guesses the machine. CI is slower; a warm laptop is faster. The next line either runs too early or waits for nothing. Playwright already waits until a locator is actionable.

Example: Click Save, sleep two seconds, look for "Issue created". On GitHub Actions the toast is late. On your PC the sleep hides a hang.

Failure / tradeoff: `expect(locator).toBeVisible()` retries until timeout and names the missing node. A sleep failure says "timeout" with no story.

**Q191: How would you diagnose an end-to-end test that fails only in CI?**

Mental model: Treat CI as another environment. Open the trace, screenshot, and video. Compare base URL, seed, clock, viewport, and frontend origin (`localhost` versus `127.0.0.1`). Look for sleeps and shared databases.

Example: Create-issue fails in Actions, passes locally. Trace shows the Authorization header missing because the app set it on `localhost` and the test opened `http://127.0.0.1`.

Failure / tradeoff: Re-running until green hides the cause. If traces are off, you are guessing.

## Retro

- Built:
- Built without help:
- Still unclear:
- Bug / incident:
- Tomorrow's first ten minutes: `npx playwright install webkit firefox` then open day-05 `learn.md`

## If you missed this day

Resume with this day folder. Do not skip ahead.
