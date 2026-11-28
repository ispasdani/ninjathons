Compute the WCAG contrast ratio between two colours, given as `#rrggbb`.

1. For each colour, take each channel (0–255), divide by 255 to get `s`, and linearise it: `s / 12.92` if `s <= 0.04045`, otherwise `((s + 0.055) / 1.055) ^ 2.4`.
2. Relative luminance `L = 0.2126 R + 0.7152 G + 0.0722 B` (using the linearised channels).
3. Ratio `= (L1 + 0.05) / (L2 + 0.05)`, where `L1` is the **lighter** colour's luminance.

Return the ratio **truncated** (not rounded) to two decimal places, then a space, then every level the **exact** ratio passes, separated by `", "`: `AAA` (≥ 7), `AA` (≥ 4.5), `AA large` (≥ 3). If it passes none, write `fail`.

Truncating matters: a ratio of 4.4999 shows as 4.49 and doesn't pass AA.

## Constraints

- Colours are valid lowercase hex.
