Factory functions worked because of **closures**. They're one of JavaScript's most important ideas, and they start with **scope**: where a variable can be seen.

## Scope

```js
const site = "ninja";          // global scope: visible everywhere

function outer() {
  const level = 1;             // function scope: visible inside outer
  if (level > 0) {
    const inner = "block";     // block scope: only inside these braces
    console.log(site, level, inner); // all visible
  }
  console.log(inner);          // ReferenceError
}
```

- `let` and `const` are **block scoped**: they exist inside the nearest `{ }`.
- `var` is **function scoped** and leaks out of blocks. It also lets you use the variable before its declaration (as `undefined`). Avoid it.
- Inner code can see outer variables; outer code can't see inner ones. Looking outward from the inside is called the **scope chain**.

## Closures

A function remembers the variables that were in scope where it was **created**, even after that outer code has finished:

```js
function makeGreeter(greeting) {
  return function (name) {
    return `${greeting}, ${name}!`;
  };
}
const hello = makeGreeter("Hello");
hello("Ana"); // "Hello, Ana!": greeting is still available
```

`makeGreeter` returned long ago, but the inner function still has `greeting`. That combination of a function and the variables it captured is a **closure**.

Closures capture **variables**, not values. If the variable changes, the closure sees the change:

```js
function makeCounter() {
  let n = 0;
  return () => ++n;
}
const next = makeCounter();
next(); next(); // 2: the same n each time
```

Each call to `makeCounter` creates a new `n`, so two counters never interfere.

## Where you'll use them

- **Private state**, as in factories and modules.
- **Callbacks** that need data from where they were set up: event listeners, timers, `array.map(x => x * factor)`.
- **Function factories**: `makeGreeter`, `makeValidator(minLength)`.
- **Remembering work**: caches, rate limiters, `once` wrappers.

## The classic loop bug

```js
for (var i = 0; i < 3; i++) setTimeout(() => console.log(i), 0); // 3 3 3
for (let i = 0; i < 3; i++) setTimeout(() => console.log(i), 0); // 0 1 2
```

With `var` there's one `i` shared by all three callbacks. `let` creates a fresh `i` for each loop iteration, so each closure gets its own. Another reason to never use `var`.
