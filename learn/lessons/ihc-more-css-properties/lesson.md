Layout puts boxes in the right place; these properties make them look good.

## Backgrounds

```css
.hero {
  background-color: #0f172a;
  background-image: url("/img/mountains.jpg");
  background-size: cover;        /* fill the box, cropping if needed */
  background-position: center;
  background-repeat: no-repeat;
}
```

`background-size: cover` fills the box and crops; `contain` fits the whole image in and may leave gaps. The shorthand `background` sets them all at once, but it also **resets** any you leave out, which surprises people.

A gradient is an image too:

```css
.banner { background-image: linear-gradient(135deg, #6366f1, #ec4899); }
```

## Borders and corners

```css
.card {
  border: 1px solid #e5e7eb;     /* width, style, colour */
  border-left: 4px solid #2563eb; /* just one side */
  border-radius: 12px;            /* rounded corners */
}
```

`border-radius: 50%` on a square makes a circle: the standard avatar trick.

## Shadows

`box-shadow` takes an x offset, a y offset, a blur, an optional spread and a colour:

```css
.card { box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1); }
```

Real shadows fall downward and are soft, so a small positive y offset with a generous blur and low opacity looks natural. List several shadows separated by commas for depth. `inset` draws the shadow inside the box.

## Opacity

`opacity: 0.5` makes the element **and everything inside it** half transparent. To make only the background see-through, use a transparent colour instead: `background-color: rgb(0 0 0 / 0.5)`.

## Overflow

When content is bigger than its box, `overflow` decides what happens:

| Value | Effect |
|---|---|
| `visible` | spills out (the default) |
| `hidden` | clipped |
| `scroll` | always shows scrollbars |
| `auto` | scrollbars only when needed. Usually the one you want |

`overflow-x` and `overflow-y` set each direction separately.

## Cursor

`cursor: pointer` shows the hand over things that can be clicked. Buttons don't get it by default, so it's a common addition; `cursor: not-allowed` suits disabled controls.
