A **pseudo-class** (one colon) selects an element in a particular *state* or *position*. A **pseudo-element** (two colons) styles a *part* of an element, or adds a box that isn't in the HTML at all.

## State

| Pseudo-class | When |
|---|---|
| `:hover` | the pointer is over it |
| `:focus` | it has keyboard focus |
| `:focus-visible` | it has focus **and** the browser thinks a focus ring should show (keyboard use). Prefer this for focus styles |
| `:active` | it's being pressed |
| `:checked`, `:disabled`, `:required` | form control states |
| `:valid`, `:invalid`, `:user-invalid` | validation (the last waits until the person has interacted) |
| `:visited` | a link already visited |

Order link states as `:link`, `:visited`, `:hover`, `:active` (LVHA), because they have equal specificity and later rules win.

## Position

| Pseudo-class | Selects |
|---|---|
| `:first-child`, `:last-child` | the first / last child of its parent |
| `:only-child` | a child with no siblings |
| `:nth-child(3)` | the third child |
| `:nth-child(odd)` / `(even)` | alternate children |
| `:nth-child(3n+1)` | 1st, 4th, 7th… |
| `:nth-last-child(2)` | second from the end |
| `:first-of-type`, `:nth-of-type(2)` | the same, counting only elements of the same tag |
| `:empty` | elements with no children at all |
| `:not(.x)` | anything that doesn't match `.x` |

`:nth-child(an+b)` tries n = 0, 1, 2… and selects every resulting position. `:nth-child(-n+3)` is the **first three**.

## Pseudo-elements

- `::before` and `::after` insert a box as the first or last child of the element. They need `content` (even `content: ""`) to exist.
- `::first-letter` and `::first-line` style part of the text: think drop caps.
- `::placeholder` styles an input's placeholder text; `::selection` styles highlighted text; `::marker` styles list bullets and numbers.

```css
.required-label::after {
  content: " *";
  color: crimson;
}
blockquote::before {
  content: "“";
  font-size: 3em;
}
```

Generated content is for decoration. Some screen readers read it and some don't, and people can't select or copy it, so never put information there that people need.
