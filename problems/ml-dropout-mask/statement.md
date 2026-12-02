Generate length `n` binary mask. LCG: `x = (x * 1103515245 + 12345) mod 2³¹`, start `x = seed`. Each position: `1` if `(x % 10000) < keepMilli`, else `0`, using the next LCG draw.

## Constraints

- `0 <= keepMilli <= 10000`
- Same LCG as train/test split tasks
