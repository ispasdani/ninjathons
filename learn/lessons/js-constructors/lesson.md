When you need many objects of the same shape (fifty books, a hundred players), writing each object literal by hand doesn't scale. A **constructor** is a function that builds them for you.

## A constructor function

```js
function Player(name, marker) {
  this.name = name;
  this.marker = marker;
  this.score = 0;
}

const p1 = new Player("Ana", "X");
const p2 = new Player("Ben", "O");
p1.score += 1;
```

By convention constructor names start with a capital letter, to remind you to call them with `new`.

## What `new` does

Calling `new Player("Ana", "X")` does four things:

1. creates a fresh, empty object,
2. links that object to `Player.prototype` (next lesson),
3. runs `Player` with `this` set to the new object,
4. returns the new object (unless the function explicitly returns a different object).

Forget `new` and `this` is `undefined` (in strict mode), so `this.name = …` throws. That's one reason classes, which refuse to be called without `new`, have mostly replaced constructor functions in new code. But constructors are everywhere in older code and libraries, and classes are built on exactly this machinery.

## Methods

You *could* add methods inside the constructor:

```js
function Player(name) {
  this.name = name;
  this.sayName = function () { return this.name; }; // a new copy per player!
}
```

but every player then gets its own copy of the function. Put shared methods on the constructor's **prototype** instead, so every player uses one copy:

```js
Player.prototype.sayName = function () {
  return this.name;
};
p1.sayName(); // "Ana"
```

Use a regular `function` here, not an arrow function, because arrow functions don't get their own `this`.

## Checking where an object came from

```js
p1 instanceof Player;            // true
Object.getPrototypeOf(p1) === Player.prototype; // true
```

## When to use constructors

Whenever you'll create many objects that share behaviour. If you only ever need one object (a game board, an app's settings), a plain object literal or a module (coming later) is simpler.
