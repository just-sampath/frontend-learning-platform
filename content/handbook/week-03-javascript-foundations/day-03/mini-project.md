# Mini-project: Constructor versus factory

intended weekday: Wednesday

Time box: 60 to 75 minutes. Stop at pass criteria. Appearance can be plain.

## Scenario

A pricing workshop wants two ways to make a "price tag" that can log `this` and return its amount. Your job is to show the difference, not to pick a winner in the abstract.

## Picture the finished result

Make this an evidence board with a Run examples button. One section is labelled Constructor and one Factory. Each row names the call that ran, the amount returned, and what `this` was. Keep the raw console logs too, but the page should let you compare the calls without reading an unlabelled stream.

```text
┌ Constructor versus factory             [Run examples] ┐
│ Constructor                                           │
│ instance method       amount 25   this: PriceTag      │
│ detached function     error or undefined, documented │
│ bound function        amount 25   this: PriceTag      │
│                                                       │
│ Factory                                               │
│ describe()           amount 25   closure keeps value │
└───────────────────────────────────────────────────────┘
```

Study the disclosure pattern in the [GOV.UK details component](https://design-system.service.gov.uk/components/details/) if you want to hide raw logs beneath each summary. Do not hide the comparison that proves the lesson.

## Must work

- A constructor (function or `class`) `PriceTag` used with `new`. It has a method that logs `this` and returns `amount`.
- Logs for:
  - method call on the instance
  - the same function stored in a variable and called without an object
  - the same function with `.bind(instance)` or `.call(instance)`
- A factory `createPriceTag(amount)` that returns an object whose "describe" behaviour uses a closure (or a method you can contrast). Log `this` inside that behaviour as well so the difference is visible.
- A short `NOTES.md` (five to eight lines) that records what printed for each call.

Store in `frontend-labs/week-03-this-factory/`. A small HTML page with a button that runs the logs is fine; Node-only is also fine.

## Pass criteria

- [ ] You observed `this` as the instance on a method call.
- [ ] You observed `this` as `undefined` (module / strict) or the global object (non-strict sloppy script) on the detached call. Write which of those two you saw and why (module vs classic script).
- [ ] `bind` or `call` restored the instance.
- [ ] The factory path does not rely on `this` to remember `amount`.

## Constraints

- No libraries.
- Do not "fix" the detached method by turning it into an arrow on the prototype without writing what that does to `this`.

## Out of scope

- Inheritance trees
- Product Explorer classes

## Next

Open [main-integration.md](main-integration.md).
