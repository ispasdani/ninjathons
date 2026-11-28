Constructors and classes aren't the only way to make objects. A **factory function** is just a function that returns a new object:

```js
function createUser(name) {
  return {
    name,
    greet() { return `Hi, I'm ${name}`; },
  };
}
const ana = createUser("Ana");
```

No `new`, no `this`, no prototypes. It looks almost too simple, but it has real advantages.

## Private state

Variables inside the factory are visible to the returned methods (they **close over** them) and to nothing else:

```js
function createWallet(start) {
  let balance = start;            // private
  return {
    spend(amount) {
      if (amount > balance) return false;
      balance -= amount;
      return true;
    },
    getBalance: () => balance,
  };
}

const w = createWallet(50);
w.spend(20);
w.balance;      // undefined: there's no such property
w.getBalance(); // 30
```

Nobody can set `balance` to a million from outside. With a constructor, `this.balance` would be open to anyone. (Classes now have `#private` fields for the same reason, coming up shortly.)

## No `this` surprises

Because the methods use variables, not `this`, they work even when detached: `button.addEventListener("click", w.getBalance)` just works.

## Composition over inheritance

Instead of building class hierarchies (a `Bird` is an `Animal`, a `Penguin` is a `Bird` that can't fly…), factories make it natural to **combine** abilities:

```js
const canSwim = (state) => ({ swim: () => `${state.name} swims` });
const canFly = (state) => ({ fly: () => `${state.name} flies` });

function createDuck(name) {
  const state = { name };
  return { ...state, ...canSwim(state), ...canFly(state) };
}
function createPenguin(name) {
  const state = { name };
  return { ...state, ...canSwim(state) };
}
```

Each ability is a small function; each kind of object picks the abilities it needs.

## Trade-offs

- Every object gets its own copies of its methods, which uses a little more memory than prototype methods. For thousands of objects that can matter; for a game board or a handful of players it doesn't.
- `instanceof` doesn't work, since there's no constructor.

Use whichever reads best. Many codebases mix both: classes for things with many instances, factories and modules for one-off objects with private state.
