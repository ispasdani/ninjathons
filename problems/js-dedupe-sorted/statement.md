`nums` is sorted. Keep each value **at most twice**, in order, and return the result.

Do it in **O(1) extra space**: overwrite `nums` from the front as you go (keep a write index `k`), and return only the first `k` elements at the end. The returned array is the only copy you make.

## Constraints

- `0 <= nums.length <= 10^5`, sorted, `-10^9 <= nums[i] <= 10^9`
