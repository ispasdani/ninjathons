Before using a new CSS feature you check which browsers support it. Browsers are numbered `0` to `n - 1`. `minVersions[b]` is the first version of browser `b` that supports the feature, or `-1` if no version does.

`usage` lists what your visitors use: each entry is `[browser, version, share]`, meaning `share` (in hundredths of a percent) of visits come from that version of that browser.

Return the total share of visits whose browser supports the feature.

## Constraints

- `1 <= minVersions.length <= 20`
- `0 <= usage.length <= 1000`, each `browser` a valid index, `1 <= version <= 200`, `0 <= share <= 10000`
