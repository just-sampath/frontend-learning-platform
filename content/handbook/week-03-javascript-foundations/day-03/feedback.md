# Day 3 feedback

intended weekday: Wednesday

Attempt questions closed book first.

## Model answers

**Q045: How does `this` get its value in a function call, a method, and an arrow function?**

Mental model: For an ordinary function, `this` comes from the call site. A method call `object.method()` sets `this` to `object`. A bare call `method()` sets `this` to `undefined` in strict mode (modules are strict). `call` / `apply` / `bind` override that. An arrow function does not get its own `this`; it uses the enclosing scope's `this`.

Example: In the constructor-versus-factory mini-project, `tag.describe()` logged the instance. `const fn = tag.describe; fn()` logged `undefined` because the file was a module. `fn.call(tag)` put the instance back.

Failure / tradeoff: Passing a method as a callback detaches it. Arrows on a class field close over the instance and can be convenient; they also hide the call-site rule you must still explain in interviews.

**Q046: When would you use a class, and why does Product Explorer stay functional?**

Mental model: Use a class when one object has identity over time and behaviour that belongs to that identity (a widget, a connection, a form controller). Do not use a class only because the noun is `Product`.

Example: Product Explorer stores plain objects in `data/products.js` and exports `searchProducts` from a module. The README five-line note is the team's agreement.

Failure / tradeoff: A `Catalogue` class that mutates `this.items` makes every test share setup and makes `this` part of every bug. A class is not wrong forever; it is the wrong default for pure queries.

**Q055: What does an ES module export give you that a script tag does not?**

Mental model: A module has its own scope. `export` makes specific names available to files that `import` them. A classic script tag without `type="module"` shares the global object with every other classic script. Name clashes are silent.

Example: `src/domain/productQueries.js` can have a helper `normalise` that `src/main.js` cannot see unless you export it. `index.html` loads `src/main.js` with `type="module"`.

Failure / tradeoff: Modules need HTTP (a static server) in many browsers; `file://` often fails. Classic globals look convenient on day one and become impossible to test in isolation.

## Retro

- Built:
- Built without help:
- Still unclear:
- Bug / incident:
- Tomorrow's first ten minutes: open day-04 `learn.md` and log `array.sort` before and after

## If you missed this day

Resume with this day folder. Do not skip ahead.
