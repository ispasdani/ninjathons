## Hint

Sort the routes by rank once, then for each URL try them in that order and stop at the first match.

## Hint

Empty segments disappear: split on `/` and filter out empty strings, so `/products/` and `/products` are the same.
