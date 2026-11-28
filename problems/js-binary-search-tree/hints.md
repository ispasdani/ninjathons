## Hint

Build recursively from a sorted array: root at the middle, left subtree from the left half, right subtree from the right half.

## Hint

Deleting is the tricky one: a leaf is just removed, a node with one child is replaced by that child, and a node with two children copies its successor's value, then deletes the successor.

## Hint

Level order is breadth-first: use a queue, starting with the root.
