# Day 5: Event loop, tasks, microtasks

intended weekday: Friday

## Time

60 to 75 minutes. Stop when the timer ends.

## The idea

JavaScript runs **one thing at a time** on a **call stack**. A **stack frame** is one function that has been called and has not returned yet. When `a` calls `b`, `b` sits on top of `a`. `b` must finish before `a` continues. That is **run to completion** for the currently running function.

Work that must wait (a timer, a click, a promise callback) is not on the stack yet. It sits in a queue. The **event loop** is the runtime's loop: wait until the stack is empty, take queued work, run it.

There are two queues you must name this week:

```
Call stack
  The function that is running now. Top frame runs. Returns pop.

When the stack is empty → drain the microtask queue (all of it)

Microtask queue
  Promise.then / catch / finally, queueMicrotask.
  The runtime keeps taking microtasks until this queue is empty.

Then it may paint the page.

Then one task from the task queue

Task queue (macrotasks)
  setTimeout / setInterval callbacks, click handlers, many DOM events.
  One task runs (it may use the stack), then microtasks drain again.
```

`setTimeout(fn, 0)` means "queue `fn` as a **task** after at least 0 ms". It does **not** mean "run before the next line". The next line is still on the stack.

`Promise.resolve().then(fn)` queues `fn` as a **microtask**. It still waits for the current stack to empty, but it runs before a waiting `setTimeout(0)`.

A button **click** is a later task of the same kind. Do not look up the click order here. Predict it in the mini-project, then run it.

A script that runs on page load is also one task. You will predict a script-level order today **before** you open the page.

## Wrong model

"`setTimeout(0)` runs before the next line, and promises are the same as timeouts."

The next line is synchronous. Timeouts are tasks. Promise callbacks are microtasks.

## Tasks

1. Read: [MDN: the event loop](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Event_loop) (20 min). Use the resources URL even if your browser redirects. Draw the three parts (stack, microtask queue, task queue) in your notes.
2. Skim: [MDN, Promise](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise), the first explanation of states (pending / fulfilled / rejected) and `.then` (10 min). Skip combinators (`all`, `race`).
3. Experiment in a throwaway HTML page `frontend-labs/week-03-scratch/event-loop.html` with a module script that runs on load, no button (25 min). Serve the folder with `npx --yes serve .` (Chrome blocks `file://` plus `<script type="module" src="…">`). Copy this handler recipe for later today; week 4 will explain events properly:

```html
<button id="go">Go</button>
<pre id="out"></pre>
<script type="module">
  document.getElementById("go").addEventListener("click", function () {
    /* logs go here */
  });
  document.getElementById("out").textContent = "names will appear here";
</script>
```
   - In the script, at the top level: `console.log("A")`, `setTimeout(() => console.log("B"), 0)`, `Promise.resolve().then(() => console.log("C"))`, `console.log("D")`.
   - Write the order you expect in `NOTES.md` **before** you open the page.
   - Open the page. Compare.
   - Add `queueMicrotask(() => console.log("E"))` next to the promise. Predict again, then reload.
4. Write without looking: call stack; task vs microtask; why `setTimeout(0)` is not "now".

Also open the planted bug [sort-without-copy.js](../../fixtures/sort-without-copy.js). Copy it into the scratch folder. Do not edit the fixture. Add a tiny driver next to your copy:

```js
import { products, byPriceAscending } from "./sort-without-copy.js";
console.log("before", products.map((p) => p.name).join(","));
byPriceAscending(products);
console.log("after", products.map((p) => p.name).join(","));
```

Put `{ "type": "module" }` in that folder's `package.json`, then `node driver.js`. Repair the copy so `before` still matches the original order.

## Know for sure

- Call stack and run-to-completion
- Task (macrotask) vs microtask
- `setTimeout` vs `Promise.then`
- Predict-then-run, not run-then-guess
- `sort` without a copy still mutates (planted bug)

## Interview questions (attempt before feedback.md)

- **Q051:** What is the call stack?
- **Q052:** What is the difference between a task (macrotask) and a microtask?
- **Q053:** Predict the log order of a button click, `setTimeout(0)`, and `Promise.resolve`.

Also write review comments for the planted bug in today's feedback.

## Next

Open [mini-project.md](mini-project.md) in this folder.
