`async` and `await` are syntax on top of promises. They don't change how anything runs; they make asynchronous code far easier to read.

## The basics

```js
async function loadUser(id) {
  const response = await fetch(`/api/users/${id}`);
  if (!response.ok) throw new Error(`HTTP ${response.status}`);
  return response.json();
}
```

- An `async` function **always returns a promise**. Returning a value fulfils it; throwing rejects it.
- `await` pauses **this function** until the promise settles, then gives you its value (or throws its error). The rest of the page keeps running: only this function waits.
- `await` works inside `async` functions, and at the top level of modules.

## Errors

A rejected promise becomes a thrown error at the `await`, so ordinary `try…catch` works:

```js
try {
  const user = await loadUser(7);
  render(user);
} catch (err) {
  showError(err.message);
}
```

## Don't wait in a line by accident

```js
const a = await fetchA(); // starts, waits…
const b = await fetchB(); // …only then starts
```

If `b` doesn't depend on `a`, that's twice as slow as it needs to be. Start both, then wait for both:

```js
const [a, b] = await Promise.all([fetchA(), fetchB()]);
```

And in loops: `await` inside `for…of` runs one at a time (sometimes what you want, for rate limits). `array.forEach(async …)` doesn't wait at all, a common bug; use `for…of` or `Promise.all(array.map(…))`.

## Retrying

Temporary failures (timeouts, 503s, 429s) often succeed a moment later, but hammering a struggling server makes things worse. **Exponential backoff** waits longer after each failure:

```js
async function fetchWithRetry(url, attempts = 5, base = 200) {
  for (let i = 1; i <= attempts; i++) {
    try {
      const res = await fetch(url);
      if (res.status < 500 && res.status !== 429) return res;  // success, or an error retrying won't fix
    } catch {
      // network error: retry
    }
    if (i < attempts) await wait(Math.min(5000, base * 2 ** (i - 1)));
  }
  throw new Error("Gave up");
}
```

Only retry errors that might go away; a 404 will be a 404 next time too.

## Cancelling

`AbortController` cancels a fetch, which you'll want when a user types a new search before the old one finishes:

```js
const controller = new AbortController();
fetch(url, { signal: controller.signal });
controller.abort(); // the fetch rejects with an AbortError
```
