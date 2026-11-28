A page has a light card and a dark card. Write the theme once as custom properties and switch it with a class.

## What to match

- On `:root`, define `--bg: #ffffff`, `--text: #111827`, `--accent: #7c3aed` and `--radius: 10px`.
- `.theme-dark` overrides `--bg: #111827`, `--text: #f9fafb` and `--accent: #a78bfa`.
- `.card` uses the variables: background `var(--bg)`, colour `var(--text)`, radius `var(--radius)`, **20px** padding, a **2px solid** border in `var(--accent)`.
- `.card a` is coloured `var(--accent)`.
- `.card .tag` uses `var(--tag-bg, #e5e7eb)` as its background, a variable that's never defined, so the fallback is used.
