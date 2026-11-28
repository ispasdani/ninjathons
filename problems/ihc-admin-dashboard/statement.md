The HTML for an admin dashboard is given. Lay it out with grid for the page and the card areas, and flexbox inside the pieces.

## Page

- `body`: no margin, `font-family: system-ui, sans-serif`, background `#f1f5f9`.
- `.dashboard`: a grid at least the full viewport tall, columns **240px 1fr**, rows **auto 1fr**, and areas `"sidebar header" "sidebar main"`.
- `.sidebar` (area `sidebar`): background `#1e3a8a`, white text, **24px** padding. Its `ul` has no bullets, padding or margin and is a flex column with **12px** gap. Its links are white, no underline.
- `.topbar` (area `header`): white, **20px 32px** padding, a flex row with the greeting and the actions spread apart and vertically centred. `.actions` is a flex row with **12px** gap.
- `.content` (area `main`): **32px** padding, a grid with columns **3fr 1fr** and a **24px** gap.

## Inside the content

- `.projects`: a grid of `repeat(auto-fill, minmax(220px, 1fr))` with **16px** gap.
- `.card`: white, **20px** padding, **8px** radius, and a **5px solid** `#f59e0b` left border.
- `.aside` is a flex column with **24px** gap; `.panel` is white with **20px** padding and **8px** radius.
- `h2` has no top margin and is **18px**.
