Build a binary search tree: every node's left subtree holds smaller values and its right subtree larger ones. There are no duplicate values.

**Building**: remove duplicates from `values`, sort them, and build a **balanced** tree: the middle element (index `floor(len / 2)`) is the root, built recursively from the left part and the right part.

Then run `ops`:

| Command | Effect / output |
|---|---|
| `insert V` | add V as a new leaf where the search for it ends (nothing if it's already there) |
| `delete V` | remove V if present. A node with two children takes the value of its **in-order successor** (the smallest value in its right subtree), which is then deleted from there |
| `find V` | `yes` or `no` |
| `depth V` | edges from the root to V, or `-1` |
| `height V` | edges on the longest path from V down to a leaf (a leaf has height 0), or `-1` if V isn't in the tree |
| `balanced` | `true` if for **every** node the heights of its two subtrees differ by at most 1 (an empty subtree has height −1) |
| `rebalance` | rebuild the tree from its in-order values, as when building |
| `inorder`, `preorder`, `postorder`, `levelorder` | the values in that traversal order, joined with spaces, or `-` if empty |

## Constraints

- Up to 1000 initial values and 3000 operations; values between −10^6 and 10^6.
