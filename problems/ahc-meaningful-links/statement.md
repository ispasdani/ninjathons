Screen reader users often pull up a list of a page's links, read out of context. "Click here, click here, read more" tells them nothing. Rewrite the news list so every link and button makes sense on its own.

## What to match

- Each story is an `<article>` with an `<h2>` that **is** the link: `<h2><a href="/news/heat-pumps">Heat pump grants doubled</a></h2>` and `<h2><a href="/news/night-buses">Night buses return in March</a></h2>`. There are no separate "read more" links.
- Each article has a `<p>` summary: **Households can now claim up to 6,000 euros.** and **Six routes restart on 3 March.**
- The share buttons (one per article, the icon **↗** stays as their text) get `aria-label`s **Share: Heat pump grants doubled** and **Share: Night buses return in March**, and `type="button"`.
- The PDF link at the end reads **Download the 2027 transport plan (PDF, 2 MB)** and points to `/files/transport-2027.pdf`.
