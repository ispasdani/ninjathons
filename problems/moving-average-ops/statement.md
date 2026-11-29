Given a window size `size` and a stream `values` appended one at a time, after each append return the **floored** integer average of the last `min(size, count)` values seen so far (integer division truncating toward zero).

Return one output per value in `values`.

## Constraints

- `1 <= size <= 1000`
- `1 <= values.length <= 10^4`
- `-10^6 <= values[i] <= 10^6`
