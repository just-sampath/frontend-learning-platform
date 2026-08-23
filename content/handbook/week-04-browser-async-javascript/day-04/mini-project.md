# Mini-project: City compare that cancels in-flight search

intended weekday: Thursday

Time box: 60 to 75 minutes. Stop at pass criteria. Appearance can be plain.

## Scenario

Continue `frontend-labs/week-04-weather/`. The traveller now compares cities. Suggestions appear after they pause typing. A newer search must cancel the older one. Selected cities are shareable in the URL.

Keep the same local [weather.json](../mocks/weather.json). No API key.

## Must work

- A search field. After a pause (debounce), run an async lookup against the mock
- Show matching city names (contains the query, case-insensitive)
- A newer search **aborts** the previous in-flight request (`AbortController`). If `error.name === "AbortError"`, return; do not paint Retry
- Loading versus unknown-query versus network-error remain distinct
- Make two searches overlap: DevTools Network → throttling → Slow 3G (the dropdown is on the Network panel), or `await` a delay inside your helper

Stretch (stop if the timer ends): add a compare list and `?cities=` in the URL. That is Friday's idea if you skip it.

## Pass criteria

- [ ] Typing quickly does not fire one request per keystroke (count Network panel calls, or your own log).
- [ ] Aborting the previous request is visible in the Network panel (cancelled) or in a log of `AbortError`.
- [ ] An aborted request does not open the error painter.
- [ ] Unknown text such as `zzz` does not look like a network failure.

## Constraints

- Local mock only.
- `history.replaceState` or `pushState`: no full reload on every key.
- One debounce helper you could reuse tomorrow.

## Out of scope

- Persisting favourite cities (day 5)
- Maps
- Live weather APIs

## Next

Open [main-integration.md](main-integration.md).
