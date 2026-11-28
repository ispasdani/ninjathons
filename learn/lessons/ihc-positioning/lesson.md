Normal flow (blocks stacking down the page, inline content wrapping along lines) handles most layout. **Positioning** lets you take a box out of that flow, or nudge it, for the cases flow can't handle: badges on avatars, dropdowns, sticky headers, overlays.

## The five values

| `position` | In the flow? | `top`/`left`/… are relative to |
|---|---|---|
| `static` (default) | yes | ignored |
| `relative` | yes, its original space is kept | its own normal position |
| `absolute` | **no** | the nearest **positioned** ancestor |
| `fixed` | **no** | the viewport (it stays put when you scroll) |
| `sticky` | yes | the scroll container, once you scroll past the threshold |

A *positioned* element is one whose `position` is anything but `static`.

## The badge pattern: relative parent, absolute child

```css
.avatar { position: relative; }
.avatar .badge {
  position: absolute;
  top: -4px;
  right: -4px;
}
```

`position: relative` with no offsets doesn't move the avatar at all, but it makes the avatar the **containing block** for its absolutely positioned children. Forget it and the badge flies off to the corner of the page (or of whichever ancestor happens to be positioned).

Absolute elements shrink to fit their content and no longer take up space, so siblings close the gap as if they weren't there. Setting both `left` and `right` (or `inset: 0`) stretches the box between them.

## Fixed

```css
.chat-button { position: fixed; right: 24px; bottom: 24px; }
```

Fixed elements ignore scrolling. Use them sparingly: on a phone, a fixed header and footer can eat half the screen.

## Sticky

```css
thead th, .section-title {
  position: sticky;
  top: 0;
}
```

A sticky element scrolls normally until it would pass `top: 0`, then sticks there **until its parent scrolls out of view**. Two common reasons it "doesn't work": no `top` (or `bottom`) is set, or an ancestor has `overflow: hidden`, which makes *that* ancestor the scroll container.

## Before you reach for it

If you're positioning things to lay out a page (columns, cards in a row), use flexbox or grid instead. Positioned layouts don't adapt to content or screen size, and overlapping content becomes hard to maintain.
