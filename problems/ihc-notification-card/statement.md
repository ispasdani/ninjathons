Style a notification card using backgrounds, borders, shadows and overflow.

## What to match

- `.toast`: **360px** wide, **16px** padding, background `#eff6ff`, a **4px solid** left border in `#2563eb`, rounded corners of **8px**, and a shadow of `0 4px 12px rgba(0, 0, 0, 0.12)`.
- `.toast .body`: at most **48px** tall; anything more is hidden (`overflow: hidden`).
- `.toast .dismiss`: **opacity 0.6**, no border, transparent background, and `cursor: pointer`.
- `.toast` is a flex row with its children **12px** apart and aligned to the top.
