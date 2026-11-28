CSS keeps growing: container queries, `:has()`, nesting and subgrid all arrived in the last few years. Your visitors use many browsers and versions, so before relying on a feature, check that enough of them support it.

## How features ship

Features are specified by the W3C's CSS Working Group and implemented separately by each browser engine: **Blink** (Chrome, Edge, Opera, Samsung Internet), **Gecko** (Firefox) and **WebKit** (Safari, and every browser on iOS). Most browsers now update themselves automatically, so "the latest version" covers most people. The exceptions are older iPhones (Safari updates with iOS) and managed company computers.

## Checking support

- **[Can I use](https://caniuse.com)** shows, for each feature, which versions of each browser support it, and what share of global (or your country's) visitors that covers.
- **Baseline**, shown on MDN pages and in Can I use, sums it up: *Baseline newly available* means it works in the current version of every major engine; *Baseline widely available* means that's been true for 30 months, so it's safe for almost everyone.
- **Your own analytics** beat global numbers. A site used mostly by developers looks very different from one used by schools.

## Progressive enhancement

Build a page that works everywhere, then add newer features on top for browsers that understand them. CSS helps, because browsers **skip declarations they don't understand**:

```css
.card {
  background: #4f46e5;                                  /* everyone */
  background: color-mix(in oklch, #4f46e5 80%, white);  /* newer browsers */
}
```

`@supports` applies rules only where a feature works:

```css
.gallery { display: flex; flex-wrap: wrap; }
@supports (display: grid) and (grid-template-rows: masonry) {
  .gallery { display: grid; grid-template-rows: masonry; }
}
```

## Vendor prefixes

Old CSS often shipped with prefixes (`-webkit-`, `-moz-`) while experimental. Today you rarely write them by hand: a build tool like **Autoprefixer** adds the ones still needed for the browsers you list.

## Test for real

Open your site in at least Chrome, Firefox and Safari (or a service that runs them for you), and on a real phone. Emulators are useful but miss things like touch, the on-screen keyboard and the moving address bar.
