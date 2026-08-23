# Day 3: this, prototypes, classes

intended weekday: Wednesday

## Time

60 to 75 minutes. Stop when the timer ends.

## The idea

`this` is not "the function". It is a value set **by how the function is called** (unless you used an arrow function).

- **Ordinary function call** `describe()`: in a module (strict mode), `this` is `undefined`.
- **Method call** `tag.describe()`: `this` is the object before the dot (`tag`).
- **`call` / `apply`**: you pass `this` as the first argument.
- **`bind`**: you create a new function whose `this` is fixed.
- **Arrow function**: no own `this`. It reads `this` from the surrounding scope (lexical). In a module's top level that surrounding `this` is `undefined`.

Taking a method off an object breaks the method call:

```
const fn = tag.describe;
fn();          // not a method call; this is undefined in a module
fn.call(tag);  // you supplied this
const bound = tag.describe.bind(tag);
bound();       // this is tag
```

A **prototype** is the object JavaScript looks at when a property is missing on the instance. Objects can share methods through a prototype chain instead of copying the function onto every instance. `Object.getPrototypeOf(x)` is the chain link. Classes in JavaScript are syntax on top of this.

A **class** groups a constructor and methods. `new Stamp(10)` creates an instance. That is the right tool when you have identity over time: "this widget, with methods, maybe a changing private field".

It is the wrong default for a catalogue of records this week. A row is data. Search and sort are data in, new list out. There is no "the Search object" that must remember `this`. A class would add `this` bugs without adding behaviour.

An **ES module** is a file-scope boundary: only exported names leak out. You used `export` / `import` yesterday. A classic script tag dumps names onto the shared global object.

## Wrong model

"I need a `class Product` because the file is about products."

A class models a thing with identity and behaviour. A catalogue row is a record. Functions that take records can be tested with a plain object and no `new`.

## Tasks

1. Read: [MDN: `this`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/this) (15 min). Focus on function vs method vs arrow. You can skip `this` in DOM event handlers until the experiment.
2. Read: [MDN: object prototypes](https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Advanced_JavaScript_objects/Object_prototypes) (15 min). Stop when you can draw a three-step chain: instance → prototype → `Object.prototype`.
3. Read: [MDN, classes in JavaScript](https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Advanced_JavaScript_objects/Classes_in_JavaScript), constructors and methods only, skip deep inheritance (10 min).
4. Experiment in `frontend-labs/week-03-scratch/` (20 min):
   - A constructor function (or class) with a `describe` method that logs `this`. Call it as a method. Then copy the method into a bare variable and call it. Then `bind` it.
   - A factory that returns `{ describe() { ... } }` and a second factory that closes over `amount` and does not use `this`.
   - `Object.create` a child from `{ kind: "sticker" }`. Read `kind` on the child. Assign `kind` on the child. Confirm the parent is unchanged.
5. Write without looking: how `this` is set in a method call vs an arrow; what a prototype lookup does; when a class is the wrong tool for a list of records.

## Know for sure

- `this` from the call site
- Method vs detached function vs `bind` / `call`
- Arrow functions do not get their own `this`
- Prototype chain
- Class as constructor syntax
- Modules as file scope plus exports (interview Q055)

## Interview questions (attempt before feedback.md)

- **Q045:** How does `this` get its value in a function call, a method, and an arrow function?
- **Q046:** When would you use a class, and why does Product Explorer stay functional?
- **Q055:** What does an ES module export give you that a script tag does not?

## Next

Open [mini-project.md](mini-project.md) in this folder.
