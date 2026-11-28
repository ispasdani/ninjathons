Build a hash map from scratch, without using `Map` or an object as the storage: an array of buckets, where each bucket holds the entries whose keys hash to it. It starts with **16** buckets and a load factor of **0.75**; hash keys as `h = (h * 31 + charCode) % capacity` for each character.

When a `set` adds a **new** key and the number of entries becomes greater than `capacity × 0.75`, double the capacity and re-insert every entry.

| Command | Output |
|---|---|
| `set KEY VALUE` (adds, or overwrites the value) | none |
| `get KEY` | the value, or `null` |
| `has KEY` | `true` / `false` |
| `remove KEY` | `true` if it was there and is now removed, else `false` |
| `length` | the number of entries |
| `capacity` | the number of buckets |
| `clear` | none; removes everything and goes back to 16 buckets |
| `keys` | every key, sorted and joined with `,`, or `-` |

## Constraints

- Up to 5000 operations; keys and values are 1 to 10 lowercase letters or digits.
