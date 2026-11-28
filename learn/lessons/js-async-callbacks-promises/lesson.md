Some operations take time: fetching data, reading a file, waiting for a timer. JavaScript runs on a **single thread**, so if it simply waited, the whole page would freeze. Instead it **starts** the operation, carries on, and handles the result later. That's asynchronous code.

## Callbacks

The original approach: pass a function to be called when the work is done.

```js
setTimeout(() => console.log("later"), 1000);
console.log("now"); // runs first
```

Callbacks work, but chaining several dependent steps nests them deeper and deeper (the "pyramid of doom"), and every step needs its own error handling.

## Promises

A **promise** is an object representing a result that isn't ready yet. It's in one of three states: **pending**, then either **fulfilled** with a value or **rejected** with an error.

```js
fetch("/api/user")
  .then((response) => response.json())
  .then((user) => fetch(`/api/orders?user=${user.id}`))
  .then((response) => response.json())
  .then((orders) => render(orders))
  .catch((err) => showError(err))
  .finally(() => hideSpinner());
```

- `.then(f)` runs `f` with the value once the promise fulfills, and returns a **new** promise for whatever `f` returns. If `f` returns a promise, the chain waits for it. That's how the steps line up without nesting.
- One `.catch` at the end handles a failure at any step.

## Making a promise

You'll mostly use promises other code gives you, but you can wrap callback-based APIs:

```js
const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
wait(500).then(() => console.log("half a second later"));
```

## Running several at once

| Function | Fulfils when | Rejects when |
|---|---|---|
| `Promise.all([a, b])` | all fulfil, with an array of values | any rejects |
| `Promise.allSettled([a, b])` | all have finished, with each outcome | never |
| `Promise.race([a, b])` | the first to finish fulfils | the first to finish rejects |
| `Promise.any([a, b])` | the first to fulfil | all reject |

`Promise.all` starts everything at once. That's fast, but 500 requests at once can overwhelm a server or hit a rate limit. The fix is a **pool** that runs at most N at a time, starting the next task each time one finishes. The exercise has you work out exactly when each task in such a pool finishes.

## A common mistake

Forgetting to `return` inside `.then` breaks the chain: the next step runs immediately with `undefined` instead of waiting. If a chain behaves oddly, look for a missing `return`.
