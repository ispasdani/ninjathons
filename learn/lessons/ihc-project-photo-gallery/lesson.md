Photo galleries look best when a few pictures are bigger than the rest, a layout that used to need JavaScript libraries. With grid it's a few lines of CSS.

## What it exercises

- A grid with **equal columns** and **fixed-height rows**.
- **Spanning**: wide photos span two columns, tall ones two rows, featured ones both.
- **Dense packing**: `grid-auto-flow: dense` fills the holes big tiles leave.
- **Cropping**: `object-fit: cover` makes any photo fill its tile.
- **Overlay captions**: absolute positioning inside a relatively positioned `<figure>`.

## Suggested steps

1. Make the grid: four columns, row height and gap. Every photo is now one tile.
2. Make the images fill their tiles: block, 100% width and height, cover.
3. Add the spanning classes and watch the layout reflow. Notice the holes.
4. Add `dense` and watch them fill.
5. Lay the captions over the bottom of each photo.

## Why `<figure>` and `<figcaption>`?

They tie a caption to its image for assistive technology. The `alt` text describes the photo for people who can't see it; the caption is visible to everyone. They can say different things: alt text describes, captions add context.

## Accessibility check

Dense packing reorders tiles visually. That's fine for photos with no meaningful order, but if you link each photo to a larger version, keyboard focus will jump around. Try tabbing through your finished gallery (in the playground) to see what that feels like.

## Stretch goals (not checked)

- On hover, scale the image up slightly inside its tile (`transform: scale(1.05)` with a transition; `overflow: hidden` on the figure keeps it inside). You'll learn transitions properly in the next course.
- Make the column count responsive with `repeat(auto-fill, minmax(160px, 1fr))`, and see how the spanning tiles behave.
