## Hint

One regular expression can split the query into its clauses; then handle each clause separately, as in the SELECT lesson.

## Hint

Compile the WHERE clause into a function once (a list of OR groups, each a list of AND conditions), then filter with it.

## Hint

For LIKE, build a regular expression: escape everything, then turn `%` into `.*` and `_` into `.`.
