# Mini-project: Conference session directory

intended weekday: Tuesday

Time box: 60 to 75 minutes. Stop at pass criteria. Appearance can be plain.

## Scenario

A conference site lists sessions. Attendees share filtered URLs with friends in another hall.

Build:

- `/sessions`: list
- `/sessions/:sessionId`: detail
- Search, track, and day as search parameters
- Pagination (`page`) as a search parameter
- An unknown-session state

Store in `frontend-labs/week-07-session-directory/`.

Use in-memory session data (eight or more rows, at least two tracks and two days). No MSW required.

## Picture the finished result

The sessions route has filters above a page of session rows or cards. The current search, track, day, and page are visible in the URL. Selecting a session opens a detail route with title, speaker, time, track, room, and a link back to the filtered list. An unknown ID gets a purposeful not-found screen.

```text
┌ Conference sessions ───────────────────────────────┐
│ Search [testing ] Track [All ▾] Day [Friday ▾]    │
│                                                    │
│ 10:00  Testing React forms   Frontend   Hall B    │
│ 13:30  Reliable browser APIs Web        Room 4    │
│                                                    │
│ [Previous]  Page 1  [Next]                         │
└────────────────────────────────────────────────────┘
URL: /sessions?q=testing&day=friday&page=1
```

Use the route relationships in the [official Next.js dashboard example](https://nextjs.org/learn/dashboard-app) as a visual reference only. Implement this lab with React Router and its stated URL rules.

## Must work

- `BrowserRouter` and a route table
- A small parser that turns `URLSearchParams` into `{ q, track, day, page }` with defaults when values are junk (`page=-3` becomes `1`)
- Changing search, track, or day resets `page` to `1`
- Filters emit URL changes. The list does not keep a second filter `useState`.

## Pass criteria

- [ ] Refresh keeps the current route and filters.
- [ ] A filtered URL opened in another tab shows the same list.
- [ ] Back and forward restore filter changes.
- [ ] Unknown `sessionId` shows a useful not-found state, not a white screen.
- [ ] Changing a major filter resets pagination.
- [ ] Invalid search values fall back to defaults instead of crashing.

## Constraints

- React Router declarative mode.
- No Redux. No Mantine required.

## Out of scope

- Ticket purchase
- Live schedule updates
- Loaders / data-router fetches

## Next

Open [main-integration.md](main-integration.md).
