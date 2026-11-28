Sort `nums` in ascending order using **merge sort**, recursively:

1. An array of 0 or 1 elements is already sorted.
2. Otherwise split it in half, sort each half with merge sort, and **merge** the two sorted halves by repeatedly taking the smaller front element.

Don't use the built-in `sort`: the point is to write the recursion yourself. The tests include arrays large enough that an O(n²) sort is too slow.

## Constraints

- `0 <= nums.length <= 2 × 10^5`, `-10^9 <= nums[i] <= 10^9`
