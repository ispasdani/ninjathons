Categorical cross-entropy for one sample: true class `classIndex`, predicted milli-probability `p = probsMilli[classIndex]`.

Clamp `p` to at least `1` (one milli-unit). Loss `L = -ln(p / 10000)`. Return `floor(1000 * L)`.

## Constraints

- `1 <= len(probsMilli) <= 64`
- `0 <= classIndex < len(probsMilli)`
