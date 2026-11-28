Return every subset of `items`, each written as its chosen items joined with commas (the empty subset is `""`), in this order: generate them recursively, deciding for each item in turn first to **leave it out**, then to **take it**.

For `["a", "b"]` that's: leave a, leave b → `""`; leave a, take b → `"b"`; take a, leave b → `"a"`; take a, take b → `"a,b"`.

## Constraints

- `0 <= items.length <= 15`, items are distinct and contain no commas.
