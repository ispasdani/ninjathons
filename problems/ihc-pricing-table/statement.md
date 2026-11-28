The HTML for a pricing section with three plans is given. Write the CSS.

## What to match

- `body`: no margin, background `#0f172a`, `font-family: system-ui, sans-serif`.
- `.plans`: a flex row, **centred**, with **24px** between plans, **64px 24px** padding, and plans aligned to the **bottom** (`align-items: flex-end`).
- `.plan`: **260px** wide, white background, **12px** radius, **28px** padding, a flex column with **12px** gap.
- `.plan h3`: no margin, **18px**. `.price`: **40px**, weight **800**, no margin. `.price span` (the "/mo"): **14px**, weight **400**, colour `#64748b`.
- `.plan ul`: no bullets, no padding, no margin, flex column with **8px** gap. Every `li` gets a `::before` of `"✓ "` in `#16a34a`.
- `.plan a`: block-level, centred text, **12px** padding, **8px** radius, background `#e2e8f0`, colour `#0f172a`, no underline, weight 600.
- `.plan.featured` is taller: **48px** padding top and bottom (28px at the sides) and a **3px solid** `#6366f1` border. Its link is `#6366f1` with white text.
- `.badge`: `align-self: flex-start`, background `#eef2ff`, colour `#4338ca`, **12px**, **4px 10px** padding, **999px** radius.
