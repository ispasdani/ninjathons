**JSON** (JavaScript Object Notation) is the text format the web uses to send data: API responses, config files, `localStorage`. It looks like JavaScript objects and arrays, with stricter rules.

```json
{
  "city": "Lisbon",
  "temp": 18.5,
  "rain": false,
  "hourly": [17, 18, 19],
  "alerts": null
}
```

## The rules

- Keys must be **double-quoted** strings.
- Strings use double quotes only.
- Values can be: strings, numbers, `true`, `false`, `null`, arrays and objects. That's all.
- No trailing commas, no comments.

## Converting

```js
const text = JSON.stringify({ name: "Ana", tags: ["admin"] });
// '{"name":"Ana","tags":["admin"]}'

const data = JSON.parse(text);
data.tags[0]; // "admin"
```

`JSON.stringify(value, null, 2)` pretty-prints with 2-space indents, handy for debugging. `JSON.parse` **throws** on invalid input, so wrap it in `try…catch` when the text comes from outside your code.

## What doesn't survive

JSON only knows the types above, so some values change on the way through:

| Value | After stringify → parse |
|---|---|
| `undefined`, functions | dropped from objects (become `null` in arrays) |
| `Date` | an ISO string like `"2026-11-28T10:00:00.000Z"`; turn it back with `new Date(str)` |
| `Map`, `Set` | `{}`: convert to arrays first |
| class instances | plain objects: the methods are gone |
| `NaN`, `Infinity` | `null` |

That last row matters for apps like the todo list: books or todos saved to `localStorage` come back as plain objects, so you'll need to rebuild your class instances from them.

## Saving to localStorage

```js
localStorage.setItem("todos", JSON.stringify(todos));
const saved = JSON.parse(localStorage.getItem("todos") ?? "[]");
```

`localStorage` only stores strings, so JSON is the usual bridge.

## Navigating nested data

API responses are often deeply nested, and any level can be missing. Optional chaining keeps you from crashing:

```js
const city = data.user?.addresses?.[0]?.city ?? "unknown";
```

`?.` stops and gives `undefined` as soon as something is `null` or `undefined`; `?.[0]` does the same for array access. In the exercise you'll build a small version of this: following a path like `user.addresses[0].city` through a document.
