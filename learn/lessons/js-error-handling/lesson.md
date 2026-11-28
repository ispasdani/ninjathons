Things go wrong: the network drops, a user types "twelve" into a number field, an API changes its response. Good error handling means the program either recovers sensibly or fails clearly, never silently doing the wrong thing.

## Throwing and catching

```js
function parseAge(text) {
  const n = Number(text);
  if (!Number.isInteger(n) || n < 0) {
    throw new RangeError(`Not a valid age: ${text}`);
  }
  return n;
}

try {
  const age = parseAge(input.value);
  show(age);
} catch (err) {
  showError(err.message);
} finally {
  spinner.hidden = true; // runs whether or not something was thrown
}
```

`throw` stops the function and unwinds the call stack until a `try…catch` catches it. If nothing catches it, the error appears in the console (and in the browser, the rest of that task stops).

Always throw `Error` objects (or subclasses), never strings: errors carry a **stack trace** showing where they came from, which is gold when debugging.

## Built-in error types

| Type | Typically |
|---|---|
| `TypeError` | using a value the wrong way: calling `undefined`, reading a property of `null` |
| `ReferenceError` | a name that doesn't exist |
| `RangeError` | a number outside its allowed range |
| `SyntaxError` | invalid code, or `JSON.parse` on invalid JSON |

## Custom errors

Your own error classes let callers tell *expected* problems from bugs:

```js
class ValidationError extends Error {
  constructor(field, message) {
    super(message);
    this.name = "ValidationError";
    this.field = field;
  }
}

try {
  save(form);
} catch (err) {
  if (err instanceof ValidationError) {
    highlight(err.field, err.message); // expected: show it to the user
  } else {
    throw err;                          // a bug: don't hide it
  }
}
```

## Catch narrowly

The most common mistake is catching **everything**:

```js
try { doLotsOfThings(); } catch { /* ignore */ }
```

That swallows real bugs (a typo becomes "nothing happens") and makes them very hard to find. Catch only around the code that can fail in a way you can handle, only the errors you expect, and rethrow the rest.

## Expected outcomes aren't always errors

"User not found" or "no results" might be better as a return value (`null`, an empty array, or `{ ok: false, reason }`) than an exception. Use exceptions for situations the immediate caller can't reasonably handle in the normal flow.

## Errors in async code

`await` turns a rejected promise into a thrown error, so `try…catch` works the same way around `await`. Without `await`, attach `.catch()`, otherwise the rejection goes unhandled. You'll practise this in the next module.
