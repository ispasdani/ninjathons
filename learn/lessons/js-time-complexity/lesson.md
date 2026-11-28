"This takes 3 ms on my laptop" depends on the laptop, the browser and the input. **Time complexity** describes something more useful: how the running time **grows** as the input grows. It's written in **Big O** notation.

## The common classes

| Big O | Name | Example | n = 1,000,000 |
|---|---|---|---|
| O(1) | constant | read `arr[i]`, look up a `Map` key | 1 step |
| O(log n) | logarithmic | binary search | ~20 |
| O(n) | linear | one loop over the array | 10⁶ |
| O(n log n) | linearithmic | merge sort, `array.sort` | ~2 × 10⁷ |
| O(n²) | quadratic | a loop inside a loop over the same array | 10¹² (hours) |
| O(2ⁿ) | exponential | every subset | impossible past n ≈ 40 |

A rough rule: a computer does around 10⁸ simple steps per second. Multiply out your Big O with the real input size to see whether you're in milliseconds or days.

## Reading Big O from code

- A loop over n items: **O(n)**.
- A loop inside a loop, both over n items: **O(n²)**.
- Halving the problem each step: **O(log n)**.
- Sequential parts add, and only the biggest matters: O(n) + O(n²) is O(n²).
- Constants are dropped: two loops over the array is O(2n), which is still O(n).

Watch for **hidden loops**: `array.includes`, `indexOf`, `find`, `shift` and `splice` are each O(n). Calling `includes` inside a loop is O(n²).

```js
// O(n²): includes scans the array each time
const dupes = items.filter((x, i) => items.indexOf(x) !== i);

// O(n): a Set makes each check O(1)
const seen = new Set();
const dupes2 = items.filter((x) => seen.has(x) || !seen.add(x));
```

## The classic trade: a hash map instead of a nested loop

Counting pairs that add up to a target by checking every pair is O(n²). Instead, walk the array once and, for each number, ask a map how many earlier numbers would complete the pair: O(n). The exercise includes inputs where the O(n²) version takes minutes and the O(n) one takes milliseconds.

## Best, average and worst case

Big O usually describes the **worst case**. Linear search is O(n) even though you sometimes find the item first. Some algorithms differ a lot between cases (quicksort is O(n log n) on average but O(n²) at worst), and that's worth knowing.

## Don't optimise blindly

For 50 items, O(n²) is 2,500 steps, which is nothing. Clear code beats clever code until the input is big enough to matter. But knowing the complexity tells you **when** it will matter, before your users find out.
