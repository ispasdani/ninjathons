First impressions count, and a landing page's hero section is the first thing visitors see. In this project you'll style one with a subtle entrance animation, and make sure it behaves well for everyone.

## What it exercises

- **Gradients** and centred layout with grid.
- **Typography** for a big headline: tight line height, heavy weight, a readable maximum width for the paragraph.
- **Keyframes** with fill modes, and **staggered** delays so the headline, text and button arrive one after another.
- **Reduced motion**: turning the movement off for people who've asked for less.
- A **transition** on the call-to-action for hover.

## Suggested steps

1. Lay out the hero: height, centring, gradient, colours.
2. Style the text and the button until it looks right **without** animation.
3. Write `@keyframes rise` (fade in while moving up a little).
4. Apply it to the three elements with `both` fill mode, then add the delays.
5. Add the `prefers-reduced-motion` block. To test it, turn on "reduce motion" in your OS settings, or use DevTools' Rendering tab to emulate it.

## Getting the motion right

- **Small distances**: 16–32px of movement is enough; more feels theatrical.
- **Short durations**: 400–700ms for an entrance, with `ease-out`.
- **Short staggers**: 80–150ms between items. Long staggers make people wait to read.
- **Animate once**: an entrance animation shouldn't loop.

## Stretch goals (not checked)

- Make the headline size fluid with `clamp()`.
- Add a hover effect to the button: a slight lift (`translateY(-2px)`) and a stronger shadow, transitioned.
- Add a soft, slowly drifting background shape (a blurred circle animated with `transform`), and remove it for reduced motion.
- Check the contrast of the white text over both ends of the gradient.
