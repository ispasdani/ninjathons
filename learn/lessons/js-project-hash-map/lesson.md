Now build the real thing: a `HashMap` class with the same core operations as JavaScript's `Map`, using only an array of buckets underneath.

## The interface

| Method | Does |
|---|---|
| `set(key, value)` | adds the entry, or overwrites the value if the key exists |
| `get(key)` | the value, or `null` |
| `has(key)` | whether the key exists |
| `remove(key)` | removes it; returns whether it was there |
| `length` | number of entries |
| `clear()` | removes everything |
| `keys()`, `values()`, `entries()` | arrays of each |

Keep the buckets and the hash function **private** (`#buckets`, `#hash`), so the only way in is through these methods.

## Steps

1. **Hash function**: the one from the previous lesson, taking `% capacity` at each step.
2. **Buckets**: an array of `capacity` empty lists. Arrays of `[key, value]` pairs are fine, or reuse your linked list.
3. **`set`**: find the bucket; if the key's there, update the value; otherwise add the entry, increase the size, and check the load factor.
4. **Growing**: when entries exceed capacity × 0.75, create twice as many buckets and re-insert every entry. You must **rehash**: each key's bucket depends on the capacity.
5. **`get`, `has`, `remove`**: find the bucket, search it.

## Guarding the array

JavaScript arrays grow silently if you write past the end, which would hide a bad hash. Real languages would throw. Add a check while developing:

```js
if (index < 0 || index >= this.#buckets.length) {
  throw new Error("Trying to access index out of bounds");
}
```

## Test it

- Fill it past the load factor and check the capacity doubles and every key is still found.
- Overwrite a key: the length shouldn't change.
- Remove keys from a bucket that has several entries.
- Check that `clear` really resets it.

## Extra: HashSet

A **hash set** stores keys only. Make a `HashSet` class with `add`, `has`, `remove` and `length`, either as its own class or by wrapping your `HashMap`. Then use it to remove duplicates from a list in O(n).
