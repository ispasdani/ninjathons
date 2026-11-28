Form controls are some of the oldest and strangest elements in the browser. Each browser draws them a little differently, and some parts (the inside of a `<select>` dropdown, the date picker) can hardly be styled at all. You can still get consistent, good-looking forms with a few reliable techniques.

## Start from a sensible base

```css
input, select, textarea, button {
  font: inherit;            /* controls don't inherit fonts by default */
}
input, select, textarea {
  width: 100%;
  box-sizing: border-box;   /* so padding doesn't push the width past 100% */
  padding: 10px 12px;
  border: 1px solid #d1d5db;
  border-radius: 6px;
}
label {
  display: block;
  font-weight: 600;
  margin-bottom: 6px;
}
```

Labels are inline by default; making them blocks puts each field under its label, which is the easiest layout to scan.

## Focus styles: never remove them without a replacement

Keyboard users need to see which field they're in. The browser's default focus ring may not match your design, but `outline: none` on its own makes the form unusable for them. Replace it:

```css
input:focus-visible {
  outline: 2px solid #4f46e5;
  outline-offset: 2px;
}
```

## appearance

`appearance: none` removes the browser's native drawing of a control, leaving a plain box you style yourself. On `<select>` it removes the arrow (add your own with a background image); on a checkbox it removes the box entirely:

```css
input[type="checkbox"] {
  appearance: none;
  width: 18px;
  height: 18px;
  border: 2px solid #6b7280;
  border-radius: 4px;
}
input[type="checkbox"]:checked {
  background: #4f46e5;
  border-color: #4f46e5;
}
```

The element is still a real checkbox: it works with the keyboard, is announced correctly and is sent with the form. Rebuilding a checkbox out of `<div>`s loses all of that.

`accent-color: #4f46e5` is the one-line alternative: it recolours native checkboxes, radios and range sliders while keeping their native look.

## Buttons

Give buttons enough padding to be easy to hit (at least about 44 by 44 pixels on touch screens), a clear hover state and a visible focus state. Use `cursor: pointer` and style `:disabled` so it obviously can't be clicked.

## Error and hint text

Keep hints and errors close to their field, not in a summary at the top only. Don't rely on red alone to signal an error: add an icon or the word "Error", so people who can't tell red from other colours still notice.
