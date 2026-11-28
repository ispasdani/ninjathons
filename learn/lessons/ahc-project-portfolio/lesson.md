Every developer needs a portfolio, and building your own is the perfect final project: it's real, it's yours, and it's a showcase of exactly the skills this course covered.

In the exercise you'll style a given portfolio page **mobile first**, checked at a phone width and a laptop width. Then make the real one with your own projects.

## What it exercises

- Mobile-first CSS with one breakpoint.
- Grid that changes from one column to two.
- Responsive images: `object-fit`, `aspect-ratio`, and cards that clip their images to rounded corners.
- Clean typography and spacing at both sizes.

## Suggested steps

1. Set the window to about 380px wide and style everything for that: the intro, the project cards stacked, the contact footer.
2. Widen the window slowly. When does it start looking stretched? That's your breakpoint (the exercise uses 760px).
3. In the `@media (min-width: 760px)` block, change only what's different: the intro's columns and alignment, bigger sizes, two columns of projects.
4. Check both widths against the target.

## Making your real portfolio

- **Content first**: a sentence about who you are and what you like building, three or four of your best projects with a screenshot, a short description, and links to the live site and the code, and how to contact you.
- **Accessibility**: alt text for screenshots, proper headings, visible focus styles, enough contrast. Run Lighthouse and aim for 100 in accessibility.
- **Performance**: compressed images in modern formats, `width` and `height` on every image, lazy loading below the fold.
- **A little motion**, if you like: a gentle entrance for the intro, hover lifts on the cards, all switched off for reduced motion.
- **Deploy it** to a free host (GitHub Pages, Netlify, Vercel) and put the link in your GitHub profile.

## Congratulations

You've finished Advanced HTML and CSS: animation, accessibility and responsive design. These are the skills that separate a page that works on your laptop from one that works for everyone. Next up: React.
