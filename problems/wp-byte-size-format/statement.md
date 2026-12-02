Format integer byte count `n`:

- if `n < 1024`, return `n` + `"B"`
- else if `n < 1024^2`, return `floor(n/1024)` + `"KB"`
- else return `floor(n/1024/1024)` + `"MB"`

## Constraints

- `0 <= n <= 10^9`
