An app has default settings and a user's overrides, both JSON objects. Merge them and return the result as JSON (`JSON.stringify`, no spaces):

- A key only in one of them keeps its value.
- If both have a key and **both** values are plain objects (not arrays, not `null`), merge them the same way, recursively.
- Otherwise the override's value wins. Arrays are replaced, not merged.
- An override of `null` **removes** the key.

Keys keep the defaults' order, with keys that only the overrides have added at the end in their order.

## Constraints

- Each document is under 20 KB and nested at most 10 levels deep.
