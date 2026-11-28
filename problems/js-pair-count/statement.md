Count the pairs of positions `i < j` with `nums[i] + nums[j] == target`.

The obvious solution checks every pair, which is O(n²): about 5 × 10^9 checks for the largest tests, far too slow. Find an O(n) solution.

## Constraints

- `0 <= nums.length <= 2 × 10^5`, `-10^9 <= nums[i], target <= 10^9`
