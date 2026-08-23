# Main project: today's slice

intended weekday: Thursday

Project: IssueOps (phase 4 of 4)

## Add

1. Run `npm install -D @playwright/test@1` and `npx playwright install chromium`. Add `issueops/playwright.config.ts` with a `webServer` (or documented commands) that starts the Vite **8** frontend and the Express API.
2. Journeys, locators by role/label, no sleeps:
   - Login and view filtered issues (URL still owns filters)
   - Create an issue
   - Edit an issue
   - Forbidden action as Member (Manager-only delete or transition): 403 UI, not a crash
   - Recover from expired session: expiry message distinct from bad password, then log in again
3. Seed data the tests can rely on. Bearer-token attachment and CORS must be real; do not disable token-attachment "for Playwright".
4. `trace: 'retain-on-failure'`. Read one trace locally once.

## Done when

- [ ] The five journeys pass against local frontend + API.
- [ ] Member cannot complete the forbidden action.
- [ ] Expiry copy is not the same sentence as a wrong password.
- [ ] Filters still round-trip through the URL in the login-and-filter journey.
- [ ] No new product features.

## Do not

- Use `waitForTimeout`.
- Target `.mantine-` classes.
- Point Playwright at production.
- Ask anyone for a Mac. WebKit install can wait until day 5 if today's clock is gone; config should already list the engines you will run.

## Next

Attempt Q189 to Q191 closed book, then open [feedback.md](feedback.md).
