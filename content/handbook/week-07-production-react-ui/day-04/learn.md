# Day 4: Fetch in a page, and why it will hurt

intended weekday: Thursday

## Time

60 to 75 minutes. Stop when the timer ends.

## The idea

**Server state** is data whose source of truth is the network. This week you load it in the page: `useEffect` calls a thin fetch helper, then you store a request snapshot (`idle` / `loading` / `success` / `error`) in that page.

**Loading**, **empty**, and **error** are different screens. Zero rows after a 200 is empty. A 500 is error. A spinner on an empty table is not an error.

This will hurt in three ways you must *see*, not skip:

1. **No cache.** Two sibling components that need the same list each call `fetch`. The Network tab shows two identical requests.
2. **Refetch is manual.** After create, the list is stale until that page runs its effect again. There is no shared identity for "the open-issues query".
3. **Strict Mode** in development mounts, unmounts, remounts. That can double a fetch in one component. That is not the same bug as two siblings. Abort the request on cleanup so a stale response cannot paint.

A **cache** (week 8) would give the list a key, share one in-flight request, and invalidate after a mutation. You do not add that cache today. If you hide the double fetch with a module-level `Map`, week 8 has nothing to teach.

**MSW** intercepts `fetch` in the browser and returns fake HTTP. The UI should not know it is fake.

## Wrong model

"I will fetch in each component that needs data. `fetch` is cheap, and I can add a cache later if it gets slow."

Two components is already two sources of truth. The bug is correctness and waterfalls, not only speed.

## Tasks

1. Read: [MDN: Using Fetch](https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch) (10 min). Remember: `fetch` does not reject on 404 or 500.
2. Read: [React: Synchronizing with Effects](https://react.dev/learn/synchronizing-with-effects) (15 min), especially cleanup and the development double-invoke.
3. Read: [MSW: browser integration](https://mswjs.io/docs/integrations/browser/) (10 min). You will use this on IssueOps, not as a cache.
4. Experiment (25 min) in a throwaway page:
   - A `searchBooks(q)` function that `console.count`s and waits 400ms, then returns two titles.
   - A `BookList` and a sibling `BookCount` that both call it in `useEffect` when `q` changes.
   - Type a query. Confirm **two** counts (plus any Strict Mode extra). Leave it broken. Do not add a cache.
   - Abort on cleanup so an old `q` cannot overwrite a new one.
5. Write without looking: loading vs empty vs error; why two siblings refetch; why a hand-rolled `Map` is not this week's fix.

## Know for sure

- Fetch in the page, not in every presentational child
- Loading / empty / error / retry
- Abort stale requests
- Two consumers without a cache = two requests
- MSW is a network stand-in, not a store
- Week 8 is the cache

## Interview questions (attempt before feedback.md)

- **Q130:** Why does fetching in two sibling components without a cache hurt?

## Next

Open [mini-project.md](mini-project.md) in this folder.
