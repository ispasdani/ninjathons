Serve the right image to each screen. Write the HTML for an article's images.

## What to match

1. **Hero photo**: an `<img>` with `src="harbour-800.jpg"`, a `srcset` offering three widths, `harbour-400.jpg 400w, harbour-800.jpg 800w, harbour-1600.jpg 1600w`, and `sizes="(min-width: 900px) 800px, 100vw"`. Alt: **Fishing boats in the harbour at sunrise**. `width="1600"` and `height="900"` (so the browser can reserve space before it loads).
2. **Art-directed banner**: a `<picture>` with a `<source media="(max-width: 600px)" srcset="banner-square.jpg">` for phones, a `<source type="image/avif" srcset="banner-wide.avif">`, and a fallback `<img src="banner-wide.jpg" alt="Spring sale: 20% off everything" width="1200" height="400">`.
3. **Logo for sharp screens**: `<img src="logo.png" srcset="logo.png 1x, logo@2x.png 2x" alt="Harbour Press" width="160" height="40">`.
4. **Gallery photo further down**: `<img src="nets.jpg" alt="Green fishing nets drying on the quay" loading="lazy" width="800" height="600">`.
