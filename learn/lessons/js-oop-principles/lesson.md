You know how to make objects. The harder question is **how to divide a program into them**. There's no formula, but a few principles from decades of object-oriented programming help a lot.

## Single responsibility

Each class, module or function should have **one reason to change**. A todo item shouldn't save itself to `localStorage`, render itself and validate dates. Split it:

- a `Todo` class holds the data and the rules about it,
- a storage module saves and loads,
- a display module draws the page.

When the design changes, you change the display module. When you switch to a server, you change storage. Each change touches one place.

A good test: try to describe the thing in one sentence without "and".

## Loose coupling

Pieces that know too much about each other break together. Two ways to reduce coupling:

- **Talk through small interfaces.** The display module calls `project.getTodos()` instead of reaching into `project._todos`.
- **Don't let logic touch the DOM.** If your game logic calls `document.querySelector`, you can't test it or reuse it. Keep the logic pure and let a separate layer connect it to the page.

## Open for extension, closed for modification

Code is easier to grow if you can **add** behaviour without **editing** what already works. Compare:

```js
// Every new discount means editing this function
function applyDiscount(kind, total) {
  if (kind === "percent") …
  else if (kind === "threshold") …
}
```

with:

```js
class PercentOff { constructor(p) { this.p = p; } apply(total) { return total - total * this.p / 100; } }
class Threshold { constructor(min, off) { … } apply(total) { … } }

const total = rules.reduce((t, rule) => rule.apply(t), subtotal);
```

Each discount is an object with the same `apply` method. Adding a new kind is a new class; the checkout loop never changes. This is polymorphism (from the classes lesson) used deliberately.

## Composition over inheritance

Inheritance hierarchies get rigid: a `FlyingSwimmingDuck` doesn't fit neatly anywhere. Building objects from smaller pieces (as in the factory lesson) or **passing objects in** usually stays flexible:

```js
class Game {
  constructor(board, players, display) { … } // given its parts, not hard-coded
}
```

Passing dependencies in also makes testing easy, because a test can pass a fake display.

## Don't overdo it

These are guidelines, not laws. A 200-line project doesn't need five layers of abstraction. Start simple, notice what's painful to change, and split along those lines. In the next project you'll have a chance to apply all of this.
