A product page can't be used without a mouse. Fix the HTML (the CSS is given).

## What to match

- The colour swatches are a `<fieldset>` with the `<legend>` **Colour** and three radio buttons named `colour`: **Sand** (`value="sand"`, `id="c-sand"`, `checked`), **Moss** (`value="moss"`, `id="c-moss"`), **Night** (`value="night"`, `id="c-night"`), each **followed by** its `<label>`.
- The quantity buttons are real `<button type="button">`s with the text **−** and **+** and `aria-label`s **Decrease quantity** and **Increase quantity**, around an `<output id="qty">` showing **1**.
- **Add to basket** is a `<button type="submit">`.
- The reviews box is a scrollable region: a `<section class="reviews">` with `tabindex="0"` (so keyboard users can scroll it), `aria-label="Reviews"` and its one paragraph, **Fits perfectly.**
- No element has a **positive** `tabindex`.
