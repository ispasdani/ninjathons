Before merging two branches, Git finds their **merge base**: the best common ancestor. A commit is a common ancestor of `a` and `b` if it's reachable from both (a commit counts as reachable from itself). A common ancestor is **best** if it isn't an ancestor of another common ancestor.

Each entry of `commits` is `ID TIME PARENT…`. Return the best common ancestor of `a` and `b`. If there are several (it can happen with criss-cross merges), return the newest by time, with ties broken by ID alphabetically. Return `"none"` if they share no history.

Commit times come from the committers' clocks, which can be wrong, so a commit's time isn't always later than its parents'. Don't use time to decide ancestry.

## Constraints

- Up to 500 commits; every parent is listed; no cycles.
