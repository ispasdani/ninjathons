With keys, React matches list items by **key** instead of position, and moves DOM nodes rather than rewriting them. Model how it decides which nodes to move.

Walk through `newKeys` in order, keeping `lastPlaced` (initially 0):

- A key not in `oldKeys`: output `insert KEY`.
- A key that was at old index `i`: if `i < lastPlaced`, output `move KEY`; otherwise set `lastPlaced = i` (the node can stay where it is).

Then output `remove KEY` for each old key missing from `newKeys`, in old order.

Keys within each list are unique.

## Constraints

- Up to 10^4 keys in each list.
