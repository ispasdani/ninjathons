Browsers build two trees from your HTML: the DOM, and the **accessibility tree**, a simplified version that assistive technology reads. Each node in it has a **role** (button, link, heading, list…), a **name** ("Book now") and sometimes a **state** (checked, expanded, disabled).

Semantic elements fill these in correctly for free. Generic ones don't.

## Div soup

```html
<div class="button" onclick="book()">Book now</div>
```

looks like a button, but to a screen reader it's just text: no role, can't be reached with Tab, and Enter or Space do nothing. To make it work you'd need `role="button"`, `tabindex="0"`, key handlers for Enter and Space, a disabled state… or you could write:

```html
<button type="button" onclick="book()">Book now</button>
```

and get all of it.

## The right element for the job

| You want | Use | Not |
|---|---|---|
| something that does an action | `<button>` | a clickable `div` or `span` |
| something that goes somewhere | `<a href>` | a `button` with `location.href` |
| a heading | `<h1>`–`<h6>` | a bold `div` |
| a list of things | `<ul>`/`<ol>` | `div`s separated by line breaks |
| a form field label | `<label for>` | a `span` next to the field |
| tabular data | `<table>` with `<th>` | a grid of `div`s |
| page regions | `<header>`, `<nav>`, `<main>`, `<footer>` | `div id="header"` |

**Links go somewhere; buttons do something.** Screen reader users navigate them differently (there are separate shortcuts for "next link" and "next button"), so choosing correctly matters.

## Headings are navigation

Screen reader users jump from heading to heading to skim a page, much as sighted people skim visually. Use exactly one `<h1>`, nest the rest in order, and never pick a heading level for its size: style it with CSS.

## Lists announce their length

"List, 3 items" tells someone what to expect before they listen to it all. That's why menus and card grids are often lists.

## Inspect the accessibility tree

Chrome and Firefox DevTools have an **Accessibility** panel showing each element's role and name. If your button shows up as "generic" with no name, assistive technology sees the same thing.

## When there's no element

For widgets HTML doesn't have (tabs, comboboxes, tree views) you'll need ARIA, coming up in the next module. The first rule of ARIA is: if a native element can do the job, use it.
