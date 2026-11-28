`git status` tells you things like "Your branch is ahead of 'origin/main' by 2 commits, and behind by 3". **Ahead** counts commits reachable from your local branch but not from the remote one; **behind** counts the reverse.

Each entry of `commits` is `ID PARENT…`. Given the commit IDs `local` and `remote` point at, return `[ahead, behind]`.

## Constraints

- Up to 5000 commits; every parent is listed; no cycles.
