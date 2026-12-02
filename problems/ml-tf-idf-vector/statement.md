For each vocabulary index `i`, let `tf` be the raw count of `vocab[i]` in `docTokens` (0 if absent). With document frequency `df[i]` and corpus size `nDocs`,

`idf = ln((nDocs + 1) / (df[i] + 1)) + 1`.

Output `floor(1000 * tf * idf)` per vocab entry (0 when `tf == 0`).

## Constraints

- `len(df) == len(vocab)`
- `nDocs >= 1`
