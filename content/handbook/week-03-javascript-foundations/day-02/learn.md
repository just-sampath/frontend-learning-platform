# Day 2: Functions, closures, modules

intended weekday: Tuesday

## Time

60 to 75 minutes. Stop when the timer ends.

## The idea

A **function** is a named (or anonymous) block you can run later. You **call** it with arguments. It **returns** a value, or `undefined` if you do not write `return`.

**Scope** is where a name can be seen. `let` and `const` live in the nearest `{ }` block. A function sees its own names and the names from the functions around it. It does not see names inside blocks it does not wrap.

A **closure** is a function plus the variables it still needs from the scope where it was created. The outer function can have finished. The inner function still reads those bindings.

```
function makeGreeter(name) {
  return function greet() {
    return "Hello " + name;
  };
}

const hiSam = makeGreeter("Sam");
// makeGreeter has returned.
// greet still knows name === "Sam".
```

`hiSam` and `makeGreeter("Alex")` close over **different** `name` bindings. That is the point.

A **pure function** uses only its arguments (and other unchanging values). It returns a result. It does not change those arguments. Same inputs, same output. That is why you can test it without a browser.

`map`, `filter`, and `reduce` are functions that take a function:

- `map`: one output per input; new array
- `filter`: keep items where the function returns a truthy value; new array
- `reduce`: feed a running value through each item; one result

They do not replace loops. They name the intent.

An **ES module** is a file that `export`s names and `import`s names from other files. Each module has its own scope. A classic `<script>` without `type="module"` shares one global scope with every other classic script. Modules are always strict (`this` at the top level is `undefined`, not the global object).

In the browser, use `<script type="module" src="./src/main.js">`. In Node this week, `"type": "module"` in `package.json`.

## Wrong model

"A function only uses values you pass in as arguments, and it forgets everything when it returns."

Closures remember. That is useful (a greeter that still knows `name`). It is also how stale values appear later in the programme.

## Tasks

1. Read: [MDN: functions](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/Functions) (15 min).
2. Read: [MDN: closures](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Closures) (15 min). Stop when you can explain the first examples in your own words.
3. Skim: [MDN, JavaScript modules](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Modules), introduction and the first import/export examples only (10 min).
4. Experiment in `frontend-labs/week-03-scratch/` (20 min):
   - Write `makeGreeter` as above. Create two greeters. Log both. Confirm they do not share `name`.
   - On `[1, 2, 3, 4]`, log `map` (doubled), `filter` (even), and `reduce` (sum). Write the three results without looking them up first, then run.
   - In that folder, create `package.json` with `{ "type": "module" }` so Node accepts `import`. Put `export function add(a, b) { return a + b; }` in `math.js` and import it from `scratch.js`. Run with `node scratch.js`.
5. Write without looking: what a closure keeps; why a pure function is testable; what an `export` gives you that a global script tag does not.

## Know for sure

- Function call, arguments, return
- Block scope (`let` / `const`)
- Closure (the binding, not a snapshot you cannot change)
- Pure function
- `map` / `filter` / `reduce`
- `import` / `export` and `type="module"`

## Interview questions (attempt before feedback.md)

- **Q044:** What is a closure, and where did you use one this week?
- **Q047:** Compare `map`, `filter`, and `reduce`.
- **Q054:** Why are pure functions useful?

(Q055 modules is day 3. Still attempt today's three.)

## Next

Open [mini-project.md](mini-project.md) in this folder.
