## Hint

Taking `% cap` at every step keeps the number small, so it never loses precision, and gives the same result as one huge number taken `% cap` at the end.

## Hint

A key's bucket depends on the capacity, which is why growing a real hash map means moving every key to its new bucket.
