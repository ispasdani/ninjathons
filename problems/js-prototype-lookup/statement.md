Model how JavaScript looks a property up along the **prototype chain**.

Each entry in `objects` is `NAME PARENT PROPS`: the object's name, its prototype's name (or `null`), and its **own** properties as `key=value` pairs separated by commas (or `-` for none).

Each query is `NAME.PROP`. Look for `PROP` on the object itself, then on its prototype, then on that one's prototype, and so on. Return, for each query:

- `"VALUE (own)"` if the object has it as an own property,
- `"VALUE (from OWNER)"` if it was found on an ancestor called `OWNER`,
- `"undefined"` if no object on the chain has it.

## Constraints

- Up to 500 objects; every parent is defined and chains have no cycles; up to 2000 queries.
