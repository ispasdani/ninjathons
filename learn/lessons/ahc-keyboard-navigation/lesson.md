Many people never touch a mouse: people with motor disabilities, screen reader users, power users who are simply faster with a keyboard. **Everything that works with a mouse must work with a keyboard.**

## The basics of keyboard use

- **Tab** / **Shift+Tab** move focus between interactive elements: links, buttons, form fields.
- **Enter** activates links and buttons; **Space** activates buttons and toggles checkboxes.
- **Arrow keys** move within a group: between radio buttons, through a select's options, between tabs.
- **Escape** closes dialogs and menus.

Native elements already behave like this. Test every page by putting the mouse away and using it.

## Focus must be visible

People need to see where they are. Browsers draw a focus ring by default; never remove it without a replacement:

```css
/* Don't */
:focus { outline: none; }

/* Do */
:focus-visible {
  outline: 3px solid #4f46e5;
  outline-offset: 2px;
}
```

`:focus-visible` shows the ring when the browser thinks it helps (keyboard use) and not after a mouse click, which removes the main reason designers wanted to hide it.

## Focus order follows the HTML

Tab moves through elements in **source order**. If CSS (grid placement, `order`, absolute positioning) shows things in a different visual order, keyboard users jump around unpredictably. Keep the HTML in a logical order.

## tabindex, used correctly

| Value | Effect | Use for |
|---|---|---|
| (none) | natural behaviour | almost everything |
| `0` | adds a non-interactive element to the tab order | a scrollable region, a custom widget |
| `-1` | focusable from script, not by Tab | a dialog's heading, a skip-link target, inactive tabs |
| positive (`1`, `5`) | jumps ahead of everything else | **never**: it creates a confusing order that's hard to maintain |

A scrollable box of content (`overflow: auto`) can't be scrolled with the keyboard unless it can receive focus, so give it `tabindex="0"` and an accessible name.

## Managing focus

When content changes, move focus where people need it:

- Opening a dialog: focus moves into it (the `<dialog>` element's `showModal()` does this). Closing it: focus returns to the button that opened it.
- Deleting an item from a list: focus the next item, or the list's heading.
- Client-side navigation: move focus to the new page's heading.

## No keyboard traps

Focus must never get stuck: in an embedded widget, a custom dropdown, a map. Modal dialogs deliberately keep focus inside them while open, but Escape must close them.
