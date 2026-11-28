## Hint

Split the path into steps first: a key or an index. A regular expression like `/([^.[\]]+)|\[(\d+)\]/g` finds each step.

## Hint

Check that the current value is a non-null object (arrays are objects too) and actually has the key before stepping into it; `null` is a valid JSON value you can stop at.
