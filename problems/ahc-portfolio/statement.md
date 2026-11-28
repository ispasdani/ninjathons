Style a personal portfolio page that looks right on a phone (**380px**) and a laptop (**1000px**). The HTML is given; write mobile-first CSS with one breakpoint at **760px**.

## Base (phones)

- `body`: no margin, `font-family: system-ui, sans-serif`, colour `#1f2937`.
- `.intro`: **32px 20px** padding, background `#fef3c7`, a single-column grid with a **20px** gap and centred items (`justify-items: center`), centred text.
- `.intro img`: **140px** square, round, `object-fit: cover`.
- `.intro h1`: **32px**, no margin.
- `.work`: **32px 20px** padding; `.work h2` has no top margin.
- `.projects`: a single-column grid with a **24px** gap.
- `.project`: white, a **1px solid** `#e5e7eb` border, **12px** radius, `overflow: hidden`. `.project img`: block, **100%** wide, `aspect-ratio: 16 / 9`, `object-fit: cover`. `.project .body`: **16px** padding.
- `.contact`: **32px 20px** padding, background `#1f2937`, white text, centred. `.contact a`: colour `#fcd34d`.

## From 760px

- `.intro`: two columns `200px 1fr`, items aligned to the start (`justify-items: start`), left-aligned text, **64px** padding at the sides and **48px** top and bottom. `.intro img` is **200px** square. `.intro h1` is **48px**.
- `.work`: **48px 64px** padding. `.projects`: `repeat(2, 1fr)`.
