## Hint

A `Map` from each old key to its old index makes each lookup O(1).

## Hint

Notice the algorithm's quirk: moving the **last** item to the front marks every other item as moved, while moving the first item to the end moves just one. That's how React's reconciliation really behaves.
