# Day 4: Measure before you memo

intended weekday: Thursday

## Time

60 to 75 minutes. Stop when the timer ends.

## The idea

**Load performance** is what happens before the page is usable: download, parse, first paint. **Largest Contentful Paint (LCP)** is the Core Web Vital for that. **Interaction performance** is what happens after a click or keypress: can the main thread paint the next frame? **Interaction to Next Paint (INP)** is the vital for that. **Cumulative Layout Shift (CLS)** is visual jumpiness.

Those three are the **Core Web Vitals** (see web.dev). Lab tools (DevTools, Lighthouse) are not a substitute for field data, but they are how you investigate on this programme.

The **React Profiler** (React DevTools, or the `<Profiler>` component) shows which components rendered, how long, and, in development, whether props look new. The browser **Performance** panel shows the **main thread**: JavaScript, layout, paint. A quiet Profiler and a busy layout is a CSS or DOM problem, not a `memo` problem.

**Bundle analysis** asks a different question: what JavaScript did we ship? A slow click can be a large parse on first load, or a hot render after load. Measure the thing users felt.

**Memoisation** (`React.memo`, `useMemo`, `useCallback`) skips work when inputs are the same. It costs comparison work on every render. If props are new objects every time, the memo never hits. If you wrap every component, you hide the real cause and add noise. React 19.2 does not make blanket memo a strategy.

Order: reproduce the slow thing, record a number, name the cause, change that cause, record the same number again. Same machine, same scenario. Development with Strict Mode doubles some renders: say so in the note.

## Loading less versus scheduling later

Code splitting reduces initial JavaScript by loading a chunk when its route or feature is needed. Next.js route segments already create useful boundaries; in a client-only React area, `lazy` plus `Suspense` can create a deliberate boundary. Confirm the network and bundle evidence before splitting a tiny component. Read [React: lazy](https://react.dev/reference/react/lazy) for the contract.

`startTransition` marks a state update as non-blocking, while `useDeferredValue` lets a slower subtree lag behind an urgent value such as the text the user is typing. They schedule work; they do not reduce the amount of work. Never put the controlled input's own value update inside a transition. Read [React: useTransition](https://react.dev/reference/react/useTransition) and [React: useDeferredValue](https://react.dev/reference/react/useDeferredValue) far enough to explain that distinction.

## Wrong model

"If it feels slow, wrap everything in `React.memo` and `useCallback`."

That can make the Profiler quieter and the product slower, or unchanged.

## Tasks

1. Read: [Core Web Vitals](https://web.dev/articles/vitals) (15 min). Be able to say LCP, INP, CLS and which problem each names.
2. Read: [React: `<Profiler>`](https://react.dev/reference/react/Profiler) (10 min). Then skim [React Performance tracks](https://react.dev/reference/dev-tools/react-performance-tracks) for "unnecessary renders" / changed props (10 min if the Profiler page is short).
3. Experiment (25 min) in `frontend-labs/week-14-scratch/`:
   - A list of 500 rows. Each row runs a needless CPU loop **or** the parent filters with an expensive function on every keystroke in a search box.
   - Record: Profiler commit duration for one search keypress, and a Performance-panel screenshot or a written main-thread time.
   - Name the cause in one sentence before you change code.
   - Fix that cause only (for example: compute the filtered list once, stop the per-row loop, do not create a new `style` object if that was the trigger). Do not add `memo` to every row as the first move.
   - Repeat the same measurement. Write before, change, after.
4. Write without looking: load versus interaction; why memo can make things worse; the measure-first order.

## Know for sure

- Profiler / commit duration
- Main thread
- LCP, INP, CLS
- Bundle cost and code splitting as a separate question
- Urgent input versus non-blocking or deferred rendering
- Before / after on the same scenario
- Memoisation is a scalpel

## Interview questions (attempt before feedback.md)

- **Q270:** How would you investigate unnecessary React renders?
- **Q271:** Why can memoisation make an application worse?
- **Q272:** What is the difference between load performance and interaction performance?

## Next

Open [mini-project.md](mini-project.md) in this folder.
