## Hint

Most methods walk from `head` following `next`. Write `at(i)` first; `insertAt` and `removeAt` need the node **before** the position.

## Hint

Index 0 is special for inserting and removing, because there's no node before it: the list's `head` changes instead.

## Hint

To reverse in place, walk the list once, pointing each node's `next` back at the previous node.
