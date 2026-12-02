Stable softmax on integer logits `l_i`: subtract `max = max(logits)`, then

`p_i = exp(l_i - max) / Σ exp(l_j - max)`.

Return `floor(10000 * p_i)` per class (milli-probabilities; they may not sum to exactly `10000` after flooring).

## Constraints

- `1 <= len(logits) <= 64`
