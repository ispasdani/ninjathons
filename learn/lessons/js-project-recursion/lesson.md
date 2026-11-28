Two classic problems that are awkward with loops and elegant with recursion.

## Part 1: merge sort

Sorting by comparing every pair is slow: O(n²), which for 200,000 numbers means billions of steps. **Merge sort** does it in O(n log n) with a simple recursive idea:

1. An array of zero or one elements is sorted.
2. Otherwise, split it in half and **sort each half** (recursively).
3. **Merge** the two sorted halves: repeatedly take the smaller front element.

The merge step is where the work happens, and it's a loop:

```js
function merge(left, right) {
  const out = [];
  let i = 0, j = 0;
  while (i < left.length && j < right.length) {
    out.push(left[i] <= right[j] ? left[i++] : right[j++]);
  }
  return out.concat(left.slice(i), right.slice(j));
}
```

Write and test `merge` first, then `mergeSort` is a base case plus three lines.

Why is it fast? The array is halved about log₂(n) times, and each level of halving does O(n) work merging, so O(n log n) in total. For 200,000 numbers that's roughly 3.5 million steps instead of 20 billion.

## Part 2: every subset

List every subset of a set of items. For each item there are two choices (leave it out, or take it), so n items give 2ⁿ subsets. Recursion follows the choices directly:

```js
function subsets(items, i = 0, chosen = [], out = []) {
  if (i === items.length) {
    out.push([...chosen]);
    return out;
  }
  subsets(items, i + 1, chosen, out);   // leave items[i]
  chosen.push(items[i]);
  subsets(items, i + 1, chosen, out);   // take items[i]
  chosen.pop();                          // undo, for the next branch
  return out;
}
```

The push-recurse-pop pattern is called **backtracking**: try a choice, explore everything that follows, undo it, try the next. The same shape solves permutations, Sudoku, mazes and many puzzle problems.

## Think recursively

For both, trust the recursion: assume the recursive call works for the smaller problem, and only ask "how do I build my answer from that?" Trying to trace every level in your head is what makes recursion feel hard.
