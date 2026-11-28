Use each layout tool for what it's best at: grid for the two-dimensional card layout, flexbox for the one-dimensional rows inside each card.

## What to match

- `.board` is a grid of **two equal columns** with a **20px** gap.
- `.task` is a **flex column** with **8px** gap, **16px** padding, background `#f8fafc`, a 1px solid `#e2e8f0` border and **8px** radius, at least **160px** tall.
- `.task .meta` is a **flex row** with its items spread to the ends (`justify-content: space-between`) and vertically centred, and it's pushed to the **bottom** of the card (`margin-top: auto`).
- `.task .tags` is a flex row that wraps, with a **6px** gap.
- `.tag` has **2px 8px** padding, **999px** radius, background `#e0e7ff`, **12px** text.
