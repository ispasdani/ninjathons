Factories make *many* objects. Often you want exactly **one**: the game board, the display controller, the app's event bus. The **module pattern** wraps a factory in a function that runs immediately, so you get a single object with private internals.

## The IIFE

An **immediately invoked function expression** is a function that's called as soon as it's defined:

```js
const gameBoard = (function () {
  const cells = Array(9).fill(null); // private

  function place(index, marker) {
    if (cells[index] !== null) return false;
    cells[index] = marker;
    return true;
  }
  function getCells() {
    return [...cells]; // a copy, so callers can't change the real board
  }
  function reset() {
    cells.fill(null);
  }

  return { place, getCells, reset }; // the public interface
})();

gameBoard.place(4, "X");
gameBoard.cells; // undefined: private
```

The wrapping brackets make it an expression; the `()` at the end calls it. Everything declared inside is private; only what's returned is public. Returning a **copy** of the cells stops callers changing the board without going through `place`.

## Why bother?

- **Encapsulation**: the rest of the app can only use the public methods, so the board's rules can't be bypassed.
- **No global clutter**: before ES modules, every script's top-level variables were globals, and two scripts using the same name broke each other. Wrapping everything in an IIFE kept names inside.
- **A clear interface**: reading the `return` line tells you everything the module can do.

## Modules talking to each other: publish/subscribe

As an app grows, modules need to react to each other: when the board changes, the display should redraw. Calling `displayController.render()` from inside the board ties them together. An **event emitter** (pub/sub) decouples them:

```js
const events = (function () {
  const handlers = {};
  return {
    on(name, fn) { (handlers[name] ??= []).push(fn); },
    off(name, fn) { handlers[name] = (handlers[name] ?? []).filter((h) => h !== fn); },
    emit(name, data) { (handlers[name] ?? []).forEach((fn) => fn(data)); },
  };
})();

events.on("board:changed", render);
events.emit("board:changed", gameBoard.getCells());
```

The board doesn't know who's listening; listeners don't know who emitted. The DOM's own `addEventListener` is the same idea.

## Today

ES modules (two lessons from now) give every file its own scope, so you rarely need an IIFE just to avoid globals. The **idea** (private internals, a small public interface) is as important as ever, and the IIFE is still handy for one-off singletons inside a file.
