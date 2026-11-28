## Hint

Write a recursive `setIn(obj, path, fn)` that copies `obj`, recurses into the next key, and returns the original `obj` unchanged if the child didn't change. That last part is what makes "no change" possible.

## Hint

`push` and `remove` replace the array itself, so the array's path is one of the changed ones.
