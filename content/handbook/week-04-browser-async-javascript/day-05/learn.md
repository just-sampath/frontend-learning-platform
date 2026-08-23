# Day 5: Storage, URL versus memory, and a stale paint

intended weekday: Friday

## Time

60 to 75 minutes. Stop when the timer ends.

## The idea

Three places hold state, and they are not interchangeable.

The **URL** is public and shareable: search, category, sort, page. Refresh and Back should restore it.

**Memory** (variables) is for this tab, this moment: the `AbortController`, a loading flag, hover. Refresh wipes it.

**`localStorage`** is a string map on the origin. It survives refresh. It is not a database. Anyone with JS on that origin can read it. No passwords, no session tokens. Favourite product ids are a fair use.

`localStorage.getItem` returns a string or `null`. You `JSON.parse` arrays and objects. **`JSON.parse` throws** on corrupt text. If you do not `try/catch`, one bad value crashes the page on every future visit. Read, parse, check the shape (is it an array?), and fall back to `[]` or a new `Set`.

When search or category changes, **page 1** is the honest view. Leaving `page=4` on a new query shows a blank page that looks like a bug.

Today you also run a planted incident: an older `fetch` that paints after a newer search.

## Wrong model

"I stored it, so it is safe, and `await` already ordered my requests."

Storage is a string you might have broken in DevTools. `await` does not order two overlapping requests.

## Tasks

1. Read: [MDN: Window.localStorage](https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage) (10 min).
2. Read: [MDN: JSON.parse](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/JSON/parse) (5 min), enough to know it throws.
3. Experiment (20 min):
   - `localStorage.setItem('scratch-favs', JSON.stringify(['london']))`. Reload. `JSON.parse(localStorage.getItem('scratch-favs'))`.
   - In DevTools Application → Local Storage, edit the value to `{`. Reload your parse. Catch the exception and return `[]`. Confirm the page still loads.
   - Put a search `q` in the URL and a favourite id in `localStorage`. Say out loud which one you would send to a colleague.
4. Open [stale-fetch-paint.md](../../fixtures/stale-fetch-paint.md) (10 min). Write symptom, wrong assumption, and fix direction in notes **before** you change Product Explorer. You will apply the fix in today's main slice if it is not already there.
5. Write without looking: what belongs in the URL, what belongs in memory, what belongs in `localStorage`; how you parse storage without crashing; why page 1 after a new search.

## Know for sure

- URL versus memory versus `localStorage`
- `JSON.parse` can throw
- Shape-check after parse
- Page resets when the query changes
- Stale responses need abort or a generation check

## Interview questions (attempt before feedback.md)

- **Q072:** How do you parse `localStorage` without crashing on corrupt JSON?
- **Q075:** What should happen to the page number when search text changes?

Also complete the planted incident notes for `handbook/fixtures/stale-fetch-paint.md`.

## Next

Open [mini-project.md](mini-project.md) in this folder.
