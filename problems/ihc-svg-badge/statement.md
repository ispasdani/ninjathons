Draw a small "verified" badge as inline SVG: a filled circle with a tick on top.

## What to match

- An `<svg>` that is `64` by `64` (`width` and `height`) with `viewBox="0 0 24 24"`.
- A `<circle>` centred at `12, 12` with radius `11` and `fill="#16a34a"`.
- A `<polyline>` with `points="7 12 10.5 15.5 17 9"`, `fill="none"`, `stroke="white"` and `stroke-width="2"`.
- Add `role="img"` and `aria-label="Verified"` to the `<svg>` so screen readers can name it.
