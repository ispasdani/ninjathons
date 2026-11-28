## Hint

This is a depth-first search that records each module *after* its dependencies: a post-order traversal.

## Hint

Mark a module as started before visiting its imports, so a cycle back to it stops instead of looping forever.
