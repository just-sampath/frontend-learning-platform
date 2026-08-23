# Day 5 feedback

intended weekday: Friday

Attempt questions closed book first.

## Model answers

**Q051: What is the call stack?**

Mental model: The call stack is the pile of functions that have started and not yet returned. The top frame is what is running. A call pushes. A return pops. JavaScript runs that frame to completion; it does not interleave another function in the middle of the same stack.

Example: The click handler in the event-loop mini-project is one stack frame. It calls `console.log`, then `setTimeout` (which only *schedules*), then `Promise.resolve().then` (which only *schedules*), then another `console.log`. Those logs run before anything queued.

Failure / tradeoff: A deep pile of recursive calls can overflow the stack. Asynchronous work is not "on another thread" in this model; it is waiting off-stack in a queue.

**Q052: What is the difference between a task (macrotask) and a microtask?**

Mental model: After the stack empties, the runtime drains **all** microtasks, then takes **one** task, runs it, drains microtasks again. Click handlers and `setTimeout` callbacks are tasks. `Promise.then` callbacks and `queueMicrotask` are microtasks.

Example: In the mini-project, `promise-then` ran before `timeout-0` even though `setTimeout` was written first. `fakeFetch` used a timeout to resolve, so its `then` waited for that *task*, then ran as a microtask after that timeout task.

Failure / tradeoff: Queueing microtasks from microtasks can starve rendering (the loop never reaches the next task). Timeouts cannot starve microtasks that way; they wait their turn as tasks.

**Q053: Predict the log order of a button click, `setTimeout(0)`, and `Promise.resolve`.**

Mental model: The click is one task. Synchronous logs in the handler run first. `Promise.resolve().then` is a microtask: it runs when the handler returns, before the next task. `setTimeout(0)` is a later task.

Example: For the mini-project handler that logs `click-start`, schedules timeout `timeout-0`, schedules `promise-then`, then logs `click-end`, the order is:

`click-start` → `click-end` → `promise-then` → `timeout-0`

Failure / tradeoff: Putting `setTimeout(0)` in code as a "yield to the UI" is a real technique and still loses to already-queued microtasks. Predicting from memory beats "I will run it and see" in an interview.

## Planted review / incident notes

Your comments on `handbook/fixtures/sort-without-copy.js` (repaired in a copy) should have named:

- `list.sort` mutates the argument
- the exported `products` order is destroyed after the first call
- a later "original order" or a second sort looks wrong
- the fix is to copy (`[...list].sort(...)` or `list.slice().sort(...)`) and leave the fixture alone
- Product Explorer's `sortProducts` must already do this

## Retro

- Built:
- Built without help:
- Still unclear:
- Bug / incident:
- Tomorrow's first ten minutes: confirm Saturday acceptance in project.md and day-06 main-integration.md

## If you missed this day

Resume with this day folder. Do not skip ahead.
