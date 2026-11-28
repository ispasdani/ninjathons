Time isn't the only resource. **Space complexity** describes how much **extra memory** an algorithm needs as the input grows, using the same Big O notation.

## Counting memory

- A few variables, whatever the input size: **O(1)** extra space.
- A new array or map with an entry per input element: **O(n)**.
- A 2D table of n × n: **O(n²)**.
- Recursion uses the call stack: recursing n levels deep is **O(n)** space even if each call stores nothing.

The input itself usually isn't counted; we ask how much **more** memory the algorithm needs.

```js
// O(n) extra space: builds a new array
const doubled = nums.map((x) => x * 2);

// O(1) extra space: changes the array in place
for (let i = 0; i < nums.length; i++) nums[i] *= 2;
```

## In-place algorithms

An **in-place** algorithm rearranges the input itself using O(1) extra space. A common technique is a **write index**: read every element, but write only the ones you keep to the front:

```js
function removeZeros(nums) {
  let k = 0;
  for (const x of nums) if (x !== 0) nums[k++] = x;
  nums.length = k;
  return nums;
}
```

In-place is great for memory, but it **mutates** data the caller may still be using. In application code (especially React, coming soon) you usually want the opposite: never mutate, return new arrays. In-place is for performance-critical code and large data.

## Trading space for time

Many speed-ups spend memory:

- A `Set` of seen values turns an O(n²) duplicate check into O(n) time, at the cost of O(n) space.
- **Memoisation** (caching the results of a function) turns exponential recursive Fibonacci into linear, by storing each result.
- Precomputed **prefix sums** answer "sum of this range" in O(1), with an O(n) table.

The reverse trade exists too: you can save memory by recomputing things. Which side to favour depends on what's scarce. On today's computers, memory is usually cheaper than time, until the data gets very large.

## Know your built-ins

`slice`, `map`, `filter`, spread (`[...arr]`) and `structuredClone` all create new arrays or objects: O(n) space each. That's usually fine, but in a loop over a big array, copying on every step turns into O(n²) work and memory churn.
