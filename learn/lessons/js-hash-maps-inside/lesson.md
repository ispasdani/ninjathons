`Map` and plain objects look up a key in O(1) on average, whether they hold ten entries or ten million. How? With a **hash table**. Understanding it explains a lot about performance, and you'll build one in the next project.

## Turning keys into positions

Arrays are fast because reading `arr[i]` jumps straight to position i. A hash table stores entries in an array of **buckets** and uses a **hash function** to turn each key into a bucket number:

```js
function hash(key, capacity) {
  let h = 0;
  for (let i = 0; i < key.length; i++) {
    h = (h * 31 + key.charCodeAt(i)) % capacity;
  }
  return h;
}
```

- The same key always produces the same number, so you can find it again.
- Multiplying by a prime (31) before adding each character makes "abc" and "cba" land in different places.
- Taking `% capacity` at every step keeps the number small. Without it, long keys overflow the range where JavaScript numbers are exact, and the hash silently becomes wrong.

To store `"apple"`, compute its bucket and put the entry there. To find it, compute the bucket again and look there. No scanning.

## Collisions

Two different keys can land in the same bucket: a **collision**. With more keys than buckets it's guaranteed. The common solution, **separate chaining**, makes each bucket a small list of entries: to look up a key, go to its bucket and check the few entries there.

As long as buckets stay short, that's still O(1) on average. If every key landed in one bucket, every lookup would scan one long list: O(n).

## Load factor and growing

The **load factor** is entries ÷ buckets. When it passes a threshold (0.75 is typical), the table **grows**: it allocates twice as many buckets and re-inserts every entry, because each key's bucket depends on the capacity.

Growing costs O(n), but it happens rarely (each time the size doubles), so averaged over all insertions it's O(1). This "amortised" cost is the same trick that makes `array.push` fast.

## What this means for you

- Lookups by key are fast; anything that depends on **order** (the smallest key, a range of keys) isn't what hash maps are for.
- Good hash functions spread keys evenly. That's why you don't need to think about it with `Map`, and why badly designed ones can be attacked by sending keys that all collide.
- JavaScript's `Map` uses insertion order for iteration, which needs extra bookkeeping on top of the hash table.

The exercise lets you watch keys being spread over buckets and the table growing.
