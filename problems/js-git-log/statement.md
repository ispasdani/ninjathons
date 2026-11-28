Git stores history as a graph: each commit points to its **parents** (one for a normal commit, two for a merge, none for the first commit). `git log` shows every commit reachable from `HEAD` by following parents, newest first.

Each entry of `commits` is `ID TIME PARENT…`. Return the IDs of every commit reachable from `head` (including `head`), sorted by time, **newest first**; ties are broken by ID in alphabetical order.

## Constraints

- Up to 5000 commits; every parent is listed; the graph has no cycles.
