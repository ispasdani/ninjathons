The same product card appears in a narrow sidebar and in a wide main column. Media queries can't help, because the **screen** is the same size for both. Use a **container query** so the card adapts to the space it's given.

## What to match

- `.page`: a grid with columns `1fr 260px` and a **24px** gap, **960px** wide, **24px** padding.
- `.card-slot`: `container-type: inline-size`.
- `.card`: background `#fff7ed`, **12px** radius, **16px** padding, and by default a **single column** (`display: grid` with a **12px** gap).
- `.card img`: **100%** wide, block, `aspect-ratio: 4 / 3`, `object-fit: cover`, **8px** radius.
- When the card's container is **at least 420px** wide: the card has two columns, `160px 1fr`, and `.card h3` grows to **22px** (it's **18px** otherwise, always with no top margin).
