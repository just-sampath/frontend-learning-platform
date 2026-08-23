# Mini-project: Watchlist with one delegated handler

intended weekday: Tuesday

Time box: 60 to 75 minutes. Stop at pass criteria. Appearance can be plain.

## Scenario

Continue `frontend-labs/week-04-movie-watchlist/`. The film club now marks films watched, rates them, and removes mistakes. Rows will be added during the meeting. You may attach **one** click listener to the list (plus the existing Add control).

## Picture the finished result

Keep yesterday's add form. Each movie row now has visible state and actions: watched or not watched, a rating choice, and Delete. Put the actions inside the row so it is obvious which movie they affect. A nested icon may sit inside a button, but the button still needs readable text or an accessible name.

```text
┌ Film club watchlist ───────────────────────────────┐
│ [Movie title                         ] [Add]       │
│                                                   │
│ The Lunchbox   Not watched  Rating [3 ▾] [Mark] [Delete]
│ Arrival        Watched      Rating [5 ▾] [Undo] [Delete]
│                                                   │
│ One listener lives on this list, not on each row. │
└───────────────────────────────────────────────────┘
```

Use the status wording guidance in the [GOV.UK tag component](https://design-system.service.gov.uk/components/tag/) to make watched state readable as text. Do not turn the status label itself into a control.

## Must work

- Add still creates a row with `data-movie-id` and a text title
- Each row has buttons (not divs) for: toggle watched, delete
- A rating control (select or buttons) that the delegated handler can see, for example `data-action="rate"` and `data-rating="3"`
- **One** `click` listener on the list parent. It uses `closest` and data attributes. Newly added rows must work without registering a new click handler
- Clicking a nested icon or span inside a button still performs the action
- Empty-list state when the last row is deleted
- Titles still use `textContent`

## Pass criteria

- [ ] After the page loads, you do not call `addEventListener` again when a row is added.
- [ ] The handler identifies the action from a data attribute, not from button text.
- [ ] A click on a nested icon still resolves the correct movie id.
- [ ] Watched, rate, and delete update the visible row.
- [ ] Keyboard: each action is a `button` (or a native `select`) and can be reached with Tab.
- [ ] User-typed titles still cannot inject tags.

## Constraints

- One delegated click handler for row actions.
- The Add button may keep its own listener (it is not a row).
- No storage yet.

## Out of scope

- Fetch, URL, localStorage
- Drag and drop

## Next

Open [main-integration.md](main-integration.md).
