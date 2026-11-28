Make a row of feature cards rearrange itself as the screen changes, using flexbox's natural wrapping. The checks run at **360**, **760** and **1100** pixels wide.

## What to match

- `body`: **16px** margin.
- `.features`: a flex container that **wraps**, with a **16px** gap.
- `.feature`: grows and shrinks from a basis of **240px** (`flex: 1 1 240px`), **20px** padding, background `#ecfeff`, **10px** radius.
- `.feature h3`: no top margin.

On a phone the cards stack, on a tablet they sit two to a row (the last one stretched to fill its row) and on a desktop all three share one row.
