## Hint

`srcset` with `w` descriptors lists the files and their real widths; `sizes` tells the browser how wide the image will be shown, so it can pick the smallest file that's sharp enough.

## Hint

`<picture>` is for **different crops** or formats: the browser uses the first `<source>` that matches, and the `<img>` is both the fallback and the element that's actually shown.

## Hint

`loading="lazy"` defers images far down the page; don't use it on the hero, which should load straight away.
