# Day 4: Playwright journeys, no sleep

intended weekday: Thursday

## Time

60 to 75 minutes. Stop when the timer ends.

## The idea

An **end-to-end (E2E)** test drives a real browser against the running app: routing, Bearer-token attachment, and Express, the React tree. It is slow and valuable. Use it for a few **journeys** that would embarrass you if they broke: login and filter, create, edit, forbidden, session expiry. Not for every badge colour.

A **locator** should be stable: role, label, or visible text. `page.locator('div > div:nth-child(3)')` breaks when Mantine wraps one more `div`.

Playwright **waits for actionability**: visible, stable, enabled. An arbitrary **sleep** (`waitForTimeout(3000)`) guesses the machine. CI is slower. Local is faster. The assertion either races or wastes time.

A **trace** (screenshots, DOM snapshots, network) is how you diagnose a test that fails only in CI. Re-running until green hides the cause.

On Windows, install Playwright's **WebKit** binary. That is the Safari stand-in. You will use it tomorrow. Today, one engine is enough for the experiment. You do not need a Mac.

## Wrong model

"Sleep 3 seconds, then click. If CI fails, sleep 8 seconds."

That trains the suite to be slow and still flake.

## Tasks

1. Read: [Playwright: installation and first test](https://playwright.dev/docs/intro) (15 min). Note Chromium, Firefox, and WebKit on Windows.
2. Read: [Playwright: locators](https://playwright.dev/docs/locators) (15 min). Prefer `getByRole`, `getByLabel`, `getByText`.
3. Skim: [Playwright: trace viewer](https://playwright.dev/docs/trace-viewer) (5 min). Know how to open a trace zip.
4. Experiment in `frontend-labs/scratch-week-10-playwright/` (25 min):
   - A static `index.html` with a labelled name field, a Save button, and a success heading that appears after click (tiny inline script is allowed here).
   - A Playwright test that fills by label and clicks by role. No CSS-nth locators.
   - Write a second test that uses `waitForTimeout(3000)` before asserting. Delete it after you have seen it. Replace with `expect(page.getByRole('heading', { name: /saved/i })).toBeVisible()`.
   - Run once with tracing on: `npx playwright test --trace on`. Open the trace.
5. Write without looking: which journeys deserve E2E; why sleeps flake; what you open when CI fails.

## Know for sure

- End-to-end test
- Stable locator
- Actionability versus sleep
- Trace
- WebKit is a Playwright engine, not Safari.app

## Interview questions (attempt before feedback.md)

- **Q189:** Which behaviours deserve end-to-end tests?
- **Q190:** Why are arbitrary sleeps a source of flaky tests?
- **Q191:** How would you diagnose an end-to-end test that fails only in CI?

## Next

Open [mini-project.md](mini-project.md) in this folder.
