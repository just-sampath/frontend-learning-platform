# Day 4: Arrays, objects, Map, Set, sort

intended weekday: Thursday

## Time

60 to 75 minutes. Stop when the timer ends.

## The idea

An **array** is an ordered list. You already used `map`, `filter`, and `reduce`. Today the trap is **`sort`**.

`array.sort(compareFn)` **mutates** the array and also returns it. `map` and `filter` return a new array and leave the original. `sort` does not. If you sort the fixture list, the original order is gone.

Copy first:

```
const sorted = [...list].sort((a, b) => a.year - b.year);
```

`[...list]` is a shallow copy of the array (new list, same item objects).

A **comparator** is the function `sort` calls. It must return a negative number if `a` should come before `b`, positive if after, `0` if tied. For numbers, `a.price - b.price` is ascending. For strings, `a.name.localeCompare(b.name)` is safer than `a.name > b.name` (that pattern returns a boolean, which `sort` mishandles).

**Missing values** need a policy. If `rating` is `undefined`, decide "missing last" (or first) and write it down. Do not let `undefined - 4` produce `NaN` and a random order.

A plain **object** is a bag of string (or symbol) keys. Fine for a product record.

A **`Map`** is a collection of key/value pairs. Keys can be any value, including objects. Insertion order is kept. `.get`, `.set`, `.has`, `.size`. Prefer `Map` when keys are not known in advance, when keys are not strings, or when you would otherwise fight `Object.prototype` keys.

A **`Set`** is a collection of unique values. Adding the same value twice still leaves one. Use it for "unique authors" or "unique categories". Membership is `.has`.

`Object.keys` / `Object.values` / `Object.entries` read an object's own enumerable fields. They are not a substitute for `Map` if you are building a dictionary as you go.

## Wrong model

"`sort` returns a new array, like `map`."

It returns the **same** array, now reordered. Logging the return value hides the mutation.

## Tasks

1. Read: [MDN: arrays (Learn)](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/Arrays) (15 min). Skim adding/removing; spend your time on walking the list.
2. Read: [MDN: `Array.prototype.sort`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/sort) (10 min). Read the warning about in-place sort.
3. Read: [MDN: keyed collections (`Map` and `Set`)](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Keyed_collections) (15 min). Skip `WeakMap` / `WeakSet` after one glance.
4. Experiment in `frontend-labs/week-03-scratch/scratch.js` (20 min):
   - `const songs = [{ title: "B", year: 2020 }, { title: "A", year: 1999 }];` Log titles. Call `songs.sort(...)` by year. Log titles again. Then repeat with `[...songs].sort(...)` on a fresh list and log the original.
   - Unique strings with a `Set` from `["oak", "pine", "oak"]`.
   - Group those songs by a made-up `genre` field using a `Map` of `genre => array`.
5. Write without looking: why `sort` mutates; when `Map` beats a plain object; what `Set` guarantees.

## Know for sure

- Arrays vs objects
- `sort` mutates; copy first
- Comparator return values
- Missing-value policy
- `Map` vs plain object
- `Set` uniqueness

## Interview questions (attempt before feedback.md)

- **Q048:** When is `Map` preferable to a plain object?
- **Q049:** What problem does `Set` solve?
- **Q050:** Why can calling `sort` create an unexpected mutation?

## Next

Open [mini-project.md](mini-project.md) in this folder.
