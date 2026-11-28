## Hint

Don't glue strings together and hope: `new URL(base)` and `URLSearchParams` handle encoding, existing parameters and the fragment for you.

## Hint

`URLSearchParams` has `append`, `delete` and `sort`, and its `toString()` gives the encoded query.
