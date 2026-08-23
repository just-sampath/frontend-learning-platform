# Mini-project: Currency Rate Board

intended weekday: Thursday

Time box: 60 to 75 minutes. Stop at pass criteria. Appearance can be plain.

## Scenario

A cashier glances at today's exchange rates against GBP. One of the fixtures is malformed on purpose. The board must not pretend those numbers are real.

Store in `frontend-labs/week-05-currency-board/`.

## Must work

- Load unknown JSON (local fixtures are enough; no API key)
- Zod 4 schema for: base currency, update time, and a rates record of numbers
- `import { z } from "zod"`
- Visible base currency, update time, and valid rates
- A **data-format** error when required fields are missing or a rate is not a number
- A **network** error path (simulate a failed load; do not collapse it into the format error)
- A stale-data warning if you include an `updatedAt` older than a limit you choose, or if a `stale: true` flag is set in a fixture
- One malformed fixture committed next to a valid one

## Pass criteria

- [ ] Network data is parsed with Zod before the rates are rendered.
- [ ] Missing required fields fail validation.
- [ ] A rate whose value is a string (for example `"not-a-number"`) fails validation.
- [ ] Network failure and format failure are different visible states.
- [ ] The user-facing format message is calm and non-technical. Diagnostic detail (Zod issues) may go to `console` or a developer-only region.
- [ ] The malformed fixture is in the repo and is used.
- [ ] `npx tsc --noEmit` succeeds with `strict` true.

## Constraints

- TypeScript 7.0, `strict` true.
- Zod 4.
- Vanilla TypeScript. No React.
- No paid or key-gated API. Local JSON only if you have any doubt.

## Out of scope

- Live polling
- Every ISO currency
- Sharing schemas with Product Explorer

## Next

Open [main-integration.md](main-integration.md).
