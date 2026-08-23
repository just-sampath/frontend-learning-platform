# Day 4: Effects, cleanup, and Strict Mode

intended weekday: Thursday

## Time

60 to 75 minutes. Stop when the timer ends.

## The idea

An **effect** synchronises React with a system React does not own: the document title, a timer, `localStorage`, a network socket. It runs after the paint. It is not "run this after render" for your own calculations.

The **dependency array** lists reactive values the effect reads (props, state, other values computed from them). If a value is missing, the effect closes over an old snapshot: a **stale closure**. The timer keeps logging `0`. The subscription uses the old id.

**Cleanup** is the function you return from the effect. React runs it before the next setup, and when the component unmounts. Clear the interval. Remove the listener. Restore the document title.

**React Strict Mode** (on in the Vite template, **React 19.2**) stress-tests that setup/cleanup pair **in development only**. After mount it runs setup, cleanup, then setup again. Production runs setup once. If your effect starts a timer and the cleanup does not stop it, development shows two timers. Do not delete `<StrictMode>` to hide that. Write cleanup.

Do not put these in an effect:

- Filtering a list you already have
- Counting tasks
- Resetting a field after submit (do it in the submit handler)
- Copying props into state "to keep them in sync"

Those run during render or in the event. See [You Might Not Need an Effect](https://react.dev/learn/you-might-not-need-an-effect).

## Wrong model

"Effects are how React does things after render, so I will put filter logic and `localStorage` parsing in one `useEffect` with `[]` and hope Strict Mode does not double it."

Empty deps mean "this closure never sees new props or state". Strict Mode will still double the setup in development. Derived data does not belong there at all.

## Tasks

1. Read: [React: Synchronizing with Effects](https://react.dev/learn/synchronizing-with-effects) (20 min). Stay for the Strict Mode remount section.
2. Read: [React: You Might Not Need an Effect](https://react.dev/learn/you-might-not-need-an-effect) (15 min).
3. Read: [React: Strict Mode](https://react.dev/reference/react/StrictMode) (10 min). Note: extra setup/cleanup is development-only.
4. Experiment in `frontend-labs/week-06-scratch/` (20 min). Keep Strict Mode on:
   - An effect with `[]` that `console.log("setup")` and returns a cleanup that logs `"cleanup"`. Refresh. Write the log order.
   - `setInterval` that logs a `count` from state. First with `[]` as deps (stale). Then with `[count]` and cleanup `clearInterval`. Then a ref-or-functional version if you have time.
   - A filtered list. Implement it once with `useEffect` + `setVisible`, and once as `const visible = items.filter(...)`. Keep the second.
5. Write without looking: what an effect is for, what cleanup does, why Strict Mode runs it twice in development, one thing that must not go in an effect.

## Know for sure

- Effect = external synchronisation
- Dependency array
- Cleanup
- Stale closure
- Strict Mode double-invokes setup/cleanup in development, not in production
- Derived values and event logic stay out of effects

## Interview questions (attempt before feedback.md)

- **Q110:** What is an effect intended to synchronise with?
- **Q111:** What causes a stale closure?
- **Q112:** Give an example of logic that should not be placed in an effect.

## Next

Open [mini-project.md](mini-project.md) in this folder.
