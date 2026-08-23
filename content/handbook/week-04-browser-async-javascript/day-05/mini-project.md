# Mini-project: Persist favourite cities

intended weekday: Friday

Time box: 60 to 75 minutes. Stop at pass criteria. Appearance can be plain.

## Scenario

Continue `frontend-labs/week-04-weather/`. The traveller stars cities they always compare. Stars survive refresh. A corrupted storage value must not blank the whole tool.

Selected-for-compare stays in the URL (day 4). Favourites are personal and belong in `localStorage`.

## Picture the finished result

Keep the compare screen from Day 4. Add a star control beside each city name and a small Favourites section near the search area. A filled or empty star cannot be the only signal; use text or an accessible label such as Add Bengaluru to favourites. Clearing compare selections and clearing favourites must have labels that say exactly what they remove.

```text
┌ Compare city weather ───────────────────────────┐
│ Search [                         ]              │
│ Favourites: ★ Bengaluru   ★ Kochi [Clear favourites]
│                                                │
│ Bengaluru  ★ Saved        Berlin  ☆ Add        │
│ 27°C                      14°C                  │
│                                                │
│ [Clear compared cities]                        │
└────────────────────────────────────────────────┘
```

Study persistent choice placement in the [GOV.UK checkbox guidance](https://design-system.service.gov.uk/components/checkboxes/). Your favourite control can be a button, but it must expose both the city and the action to assistive technology.

## Must work

- A favourite control per city (on suggestions, compare rows, or both)
- Favourite ids stored as JSON in `localStorage`
- Refresh restores favourites even if the URL is empty
- A Clear control that removes URL selected cities **and** stored favourites (or two clear actions: say which in a short README line)
- If storage contains `{` or `"nope"` or a non-array, the app starts with no favourites and does not throw
- Abort and debounce from day 4 still work

To test corrupt storage: DevTools → Application → Local Storage → edit your key to `{` → refresh.

## Pass criteria

- [ ] Favourites survive a full refresh.
- [ ] Corrupt JSON does not crash the page; you get an empty favourite set.
- [ ] URL selected cities and stored favourites are not the same list unless the user made them so.
- [ ] Unknown-city and network-error messages still differ.
- [ ] You wrote the storage key name in a comment or README so you can find it tomorrow.

## Constraints

- No API key.
- `try/catch` around `JSON.parse`. Check `Array.isArray`.
- Do not store the whole weather payload if an id list is enough.

## Out of scope

- Accounts, servers, sync across devices
- Encrypting `localStorage` (it is still visible on the origin)

## Next

Open [main-integration.md](main-integration.md). Then finish the incident write-up if you have not.
