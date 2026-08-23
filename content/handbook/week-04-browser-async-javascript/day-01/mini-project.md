# Mini-project: Movie watchlist rows

intended weekday: Monday

Time box: 60 to 75 minutes. Stop at pass criteria. Appearance can be plain.

## Scenario

A film club keeps a watchlist on one page. People add titles during the meeting. Titles may contain punctuation and the characters `<` and `>`. Those must never become tags.

Store it in `frontend-labs/week-04-movie-watchlist/`. A single `index.html` with a `<script>` at the bottom of `body` is enough today. If you split files and the browser blocks the script, serve the folder with `npx --yes serve .`.

Day 2 will add a single delegated click handler on this same folder. Today is create and update rows.

## Picture the finished result

Start with one labelled title field and Add button. Added films appear as simple rows beneath it. Each row shows the title and a small edit or update path if you choose to expose one. When the list has no items, the empty message occupies the same region. A title such as `Cats < Dogs` must appear as text exactly as typed.

```text
┌ Film club watchlist ─────────────────────┐
│ Movie title [                         ]  │
│ [Add movie]                             │
│                                         │
│ 1  The Lunchbox                         │
│ 2  Cats < Dogs                          │
│ 3  Arrival                              │
│                                         │
│ Empty version: No films added yet.      │
└─────────────────────────────────────────┘
```

Study the repeated item structure in the [GOV.UK task list](https://design-system.service.gov.uk/components/task-list/). Your rows are not tasks, so keep them simpler and focus on safe DOM creation and stable IDs.

## Must work

- A labelled title field and an Add **button**
- A list of movie rows
- Each row has a stable `data-movie-id`
- The title on the row is set with `textContent` (or `createTextNode`)
- An empty-list message when there are no movies
- After add, the field clears and the new row is visible
- Updating a movie's title in your data also updates that row's text (re-render the list, or find the row by `data-movie-id` and set `textContent` again)

Seed two or three movies in a JavaScript array so the list is not blank on first paint.

## Pass criteria

- [ ] Add creates a visible row without reloading the page.
- [ ] Each row carries `data-movie-id` whose value matches the object's id.
- [ ] A title of `Alien <1979>` shows those characters; it does not create an HTML tag.
- [ ] The empty message is gone when the list has rows, and back when the array is empty (you may empty it in the console to check).
- [ ] There is one `h1` and a visible label on the title field.

## Constraints

- HTML, CSS, and JavaScript only.
- No React. No TypeScript.
- Do not use `innerHTML` for the title.
- One listener per Add button is fine today. Do not spend time on delegation.

## Out of scope

- Mark watched, ratings, delete (day 2)
- Persistence
- A real film API

## Next

Open [main-integration.md](main-integration.md).
