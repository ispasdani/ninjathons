`features` lists vocabulary indices present in the document (multihot as indices). Score class `c` as `logPriors[c] + Σ logLikelihoods[c][f]` over `f` in `features`.

Return the argmax class; ties prefer the **smaller class index**.

## Constraints

- Log values are integers
- Feature indices in range
