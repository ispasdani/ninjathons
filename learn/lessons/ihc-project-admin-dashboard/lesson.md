The last project of the course is the biggest: an admin dashboard with a sidebar, a top bar, a grid of project cards and a column of announcements. The HTML is given; the layout is all yours.

This is a realistic piece of work, because dashboards are exactly what grid was designed for, and real apps nest three or four layouts inside each other like this.

## The layers

1. **The page** is a grid with named areas: the sidebar runs the full height on the left; the top bar and main content stack on the right.
2. **The content area** is a second grid: the projects take three quarters, the aside one quarter.
3. **The projects** are a third grid that fills as many 220px+ columns as fit.
4. **The small pieces** (sidebar menu, top bar, action buttons, aside panels) are flex rows and columns.

## Suggested steps

1. Draw the page with `grid-template-areas` and assign each piece its `grid-area`. Use the DevTools grid overlay; until the outline is right, nothing else matters.
2. Style the sidebar and its menu.
3. Lay out the top bar: greeting on the left, actions on the right.
4. Split the content into projects and aside.
5. Make the projects grid and style the cards with their coloured left border.
6. Stack the aside panels.

## Why `min-height: 100vh` and not `height`?

With `height: 100vh`, a page taller than the screen would overflow its own container and the sidebar would stop halfway down. `min-height` lets the grid grow with its content while still filling short pages.

## Stretch goals (not checked)

- Add icons to the sidebar links and action buttons with inline SVG (from an open-source set such as Lucide or Heroicons) using `fill="currentColor"` or `stroke="currentColor"` so they take the text colour.
- Make it responsive: below 800px, move the sidebar to the top as a horizontal menu by redrawing `grid-template-areas`, and drop the content to a single column.
- Add a dark theme with custom properties.

When the exercise passes, you've finished Intermediate HTML and CSS. Next up, JavaScript, where these pages start to *do* things.
