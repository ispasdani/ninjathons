Build a loading spinner and a pulsing "Loading" label with `@keyframes`.

## What to match

- `.spinner`: **48 by 48**, round, a **5px solid** `#e5e7eb` border whose **top** colour is `#6366f1`, running an animation named **`spin`** that lasts **800ms**, is `linear` and repeats `infinite`ly.
- `@keyframes spin` goes from `rotate(0deg)` to `rotate(360deg)`.
- `.label`: **14px**, colour `#6b7280`, **12px** top margin, running **`pulse`** for **1.5s**, `ease-in-out`, `infinite`, `alternate`.
- `@keyframes pulse` goes from opacity **1** to opacity **0.4**.
- `.loader` is a flex column, centred both ways.
