# Mini-project: Predict the log order

intended weekday: Friday

Time box: 60 to 75 minutes. Stop at pass criteria. Appearance can be plain.

## Scenario

A lab page must prove you can predict browser scheduling. You write the order first. Running is the check, not the teacher.

## Picture the finished result

The page has a prediction area on the left and an observed result on the right. Before the run button becomes available, the learner writes or arranges the expected labels and confirms the prediction. After the click, the actual order appears one line at a time. A second round can sit below the first with its own reset.

```text
┌ Predict first ───────────┐  ┌ Observed after Run ─────┐
│ 1 click-start           │  │ 1 click-start           │
│ 2 click-end             │  │ 2 click-end             │
│ 3 promise-then          │  │ 3 promise-then          │
│ 4 timeout-0             │  │ 4 timeout-0             │
│ [ ] I have predicted    │  │                         │
│ [Run, initially locked] │  │ [Reset]                 │
└─────────────────────────┘  └─────────────────────────┘
```

Use the queue description in [MDN's JavaScript execution model](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Execution_model) as the technical reference. The screen above is enough; do not build a timeline animation.

## Must work

Round 1: one button. In the click handler, in this order:

1. `console.log` a label such as `click-start`
2. `setTimeout(..., 0)` that logs `timeout-0`
3. `Promise.resolve().then(...)` that logs `promise-then`
4. `console.log` a label such as `click-end`

On the page: a text box or list where you type the predicted order **before** the first click. Disable or hide the button until a "I have predicted" checkbox is on, or put the prediction in `NOTES.md` with a timestamp before you add the script. The point is the prediction existing first.

Round 2: add a **fake fetch**, not the browser `fetch` API:

```js
function fakeFetch() {
  return new Promise((resolve) => {
    setTimeout(() => resolve("catalogue"), 0);
  });
}
```

In the same click (or a second button), call `fakeFetch().then(...)` and log when the promise function starts, when `fakeFetch` returns, and when `then` runs. Predict the full order again before running.

Store in `frontend-labs/week-03-event-loop-order/`.

## Pass criteria

- [ ] Round-1 prediction was written before the first run (keep the written prediction even if it was wrong).
- [ ] After running, you recorded actual order next to the prediction.
- [ ] Round-2 prediction was written before adding or running `fakeFetch`.
- [ ] `NOTES.md` explains in four to six lines why `timeout-0` lost to `promise-then` in round 1.
- [ ] You did not call `window.fetch` or load a URL.

## Constraints

- One HTML page and a script (`type="module"` is fine).
- No libraries.
- No debounce.

## Out of scope

- Real HTTP
- Product Explorer
- Drawing library diagrams

## Next

Open [main-integration.md](main-integration.md). Then finish the planted bug copy: `handbook/fixtures/sort-without-copy.js`.
