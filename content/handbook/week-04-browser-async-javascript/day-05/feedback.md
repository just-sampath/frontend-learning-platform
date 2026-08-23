# Day 5 feedback

intended weekday: Friday

Attempt questions closed book first.

## Model answers

**Q072: How do you parse `localStorage` without crashing on corrupt JSON?**

Mental model: `getItem` returns a string or `null`. `null` means "no key": use a default. A string goes through `JSON.parse` inside `try/catch`. Then check the shape (array of ids). On throw or bad shape, return the default and optionally `removeItem` so the next visit is clean.

Example: Product Explorer favourites key. DevTools set it to `{`. The loader catches, returns `new Set()`, and the catalogue still paints.

Failure / tradeoff: Parsing and trusting the value as `Set(data)` without `Array.isArray` will throw if the stored JSON is `{ "ids": [] }` from an older version. Version the key name (`pe-favourites-v1`) if the shape changes.

**Q075: What should happen to the page number when search text changes?**

Mental model: Page is an offset into the **current** result list. A new search is a new list. Offset 4 on a list of two rows is a blank view that looks like "no products" or an error. Reset to page 1.

Example: Product Explorer on `?q=&page=4`, then the merchandiser types `lamp`. The URL should drop to page 1 so lamp results are visible.

Failure / tradeoff: Keeping the page "because the user chose it" hides hits that now live on page 1. Category changes have the same trap. A sort change is milder; resetting still avoids empty pages.

## Planted review / incident notes

`handbook/fixtures/stale-fetch-paint.md`

Your write-up should name:

- **Symptom:** UI shows `desk` after the user searched `lamp`.
- **Reproduction:** Slow 3G, long query then short query, two overlapping `fetch` calls, older response last.
- **Wrong assumption:** "`await` means the UI always shows the latest request."
- **Cause:** No abort, and no check that the response still matches the current query.
- **Fix:** Abort the previous controller; ignore `AbortError`; optional request id before paint.
- **Prevention:** A manual note (or a test later): fast consecutive searches never show the older list last.

If Product Explorer still has the bug, it is not done for today.

## Retro

- Built:
- Built without help:
- Still unclear:
- Bug / incident:
- Tomorrow's first ten minutes: re-read [project.md](../project.md) acceptance and open day-06 `learn.md`

## If you missed this day

Resume with this day folder. Do not skip ahead.
