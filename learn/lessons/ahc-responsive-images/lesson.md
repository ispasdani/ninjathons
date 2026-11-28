Images are usually the heaviest part of a page. Sending a 2400px photo to a 375px phone wastes data and time; sending a 400px photo to a large high-resolution screen looks blurry. HTML lets you offer several files and lets the **browser** choose.

## Resolution switching: srcset and sizes

```html
<img
  src="harbour-800.jpg"
  srcset="harbour-400.jpg 400w, harbour-800.jpg 800w, harbour-1600.jpg 1600w"
  sizes="(min-width: 900px) 800px, 100vw"
  alt="Fishing boats in the harbour at sunrise"
  width="1600" height="900">
```

- `srcset` lists the files and their actual widths (`400w` means 400 pixels wide).
- `sizes` tells the browser how wide the image will be **displayed**: here 800px on screens at least 900px wide, otherwise the full viewport width. The browser needs this before CSS has loaded.
- The browser multiplies the display width by the screen's pixel density and picks the smallest file that's sharp enough. A 375px phone at 3× density needs about 1125px, so it takes the 1600w file; a 1× laptop showing it at 800px takes the 800w file.
- `src` is the fallback for very old browsers.

For fixed-size images (logos, avatars), use **density** descriptors instead:

```html
<img src="logo.png" srcset="logo.png 1x, logo@2x.png 2x" alt="Harbour Press" width="160" height="40">
```

## Art direction and formats: picture

When different screens need a **different crop**, not just a different size, use `<picture>`:

```html
<picture>
  <source media="(max-width: 600px)" srcset="banner-square.jpg">
  <source type="image/avif" srcset="banner-wide.avif">
  <img src="banner-wide.jpg" alt="Spring sale: 20% off everything" width="1200" height="400">
</picture>
```

The browser uses the **first** `<source>` whose `media` and `type` match, and falls back to the `<img>`. The `<img>` is always required: it's the element that's actually displayed, and it carries the `alt`. Modern formats like **AVIF** and **WebP** are often half the size of JPEG for the same quality.

## Reserve the space

Always set `width` and `height` attributes (the real pixel size, or anything with the same proportions). The browser uses them to reserve space before the image loads, so the text doesn't jump down when it arrives. That jumping is measured as **Cumulative Layout Shift**, one of Google's Core Web Vitals. With `max-width: 100%; height: auto` in your CSS, the image still scales fluidly.

## Lazy loading

```html
<img src="gallery-12.jpg" alt="…" loading="lazy" width="800" height="600">
```

The browser waits to load the image until it's near the viewport. Use it for images further down the page, **never** for the main image at the top, which should load as early as possible.

## Let tools help

Image CDNs and frameworks (like Next.js's `<Image>`) generate the sizes and formats and write `srcset` for you. Understanding what they produce lets you check they're doing it right.
