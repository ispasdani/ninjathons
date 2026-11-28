A **binary search tree** keeps values sorted in a structure that's fast to search: at each node, smaller values go left and larger values go right. In a balanced tree of a million values, finding one takes about 20 steps.

## Building a balanced tree

From a sorted array without duplicates, the middle element becomes the root; the left half builds the left subtree and the right half the right subtree, recursively:

```js
function buildTree(sorted) {
  if (sorted.length === 0) return null;
  const mid = Math.floor(sorted.length / 2);
  const node = new TreeNode(sorted[mid]);
  node.left = buildTree(sorted.slice(0, mid));
  node.right = buildTree(sorted.slice(mid + 1));
  return node;
}
```

Sort and remove duplicates from the input first.

## The methods

- **`insert(v)`**: walk down from the root (left if smaller, right if larger) and attach a new leaf where the path ends.
- **`delete(v)`**: three cases:
  1. a **leaf**: remove it;
  2. **one child**: replace the node with its child;
  3. **two children**: copy the value of its **in-order successor** (the smallest value in its right subtree), then delete the successor from the right subtree.
- **`find(v)`**: walk down; O(height).
- **Traversals**:
  - **in-order** (left, node, right) visits values in sorted order;
  - **pre-order** (node, left, right) is the order you'd copy a tree in;
  - **post-order** (left, right, node) is the order you'd delete one in;
  - **level-order** goes row by row, using a queue.
- **`height(node)`**: edges on the longest path down to a leaf; a leaf has height 0.
- **`depth(node)`**: edges from the root down to the node.
- **`isBalanced()`**: for **every** node, the heights of its left and right subtrees differ by at most 1. Checking only the root isn't enough.
- **`rebalance()`**: take the in-order traversal (already sorted) and build a fresh balanced tree from it.

## Why balance matters

Insert 1, 2, 3, 4, 5 in order into an empty tree and each goes to the right of the last: the "tree" is a linked list, and search is O(n). Balanced trees keep the height near log₂(n). Real-world self-balancing trees (red-black trees, AVL trees) rebalance a little on every insert; your `rebalance` does it all at once.

## A driver script

Once it works, write a small script: build a tree from 15 random numbers, confirm it's balanced, print all four traversals, add several numbers above 100 to unbalance it, confirm it's unbalanced, rebalance, and print again. Watching the traversals change is a great way to check your understanding.
