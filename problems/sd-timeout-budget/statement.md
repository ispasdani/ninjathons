Distributed timeout budget in milliseconds. Process `spent[i]` in order with remaining budget starting at `budgetMs`. Allow call `i` iff `spent[i] <= remaining`; when allowed, subtract `spent[i]` from remaining.

## Constraints

- `0 <= budgetMs <= 10^6`
- `spent[i] >= 0`
