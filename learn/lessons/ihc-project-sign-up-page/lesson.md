Time to put the module together. In this project you'll build a sign-up page for **Sprout**, a fictional plant-care app, writing **both** the HTML and the CSS from a brief.

## The brief

The page has two panels side by side: a coloured **brand panel** on the left with the app's name and tagline, and the **form** on the right. The form collects first and last name, email, an optional phone number, and a password typed twice, laid out two fields per row, with a full-width button underneath.

The exercise lists every size and colour you need to match. Before you open it, a few tips on approach.

## How to approach a page from a brief

1. **Write the HTML first, with no CSS.** Look at it in the browser. It should make sense read top to bottom: headings in order, every field labelled, the button saying what it does. If it doesn't make sense unstyled, it won't make sense to a screen reader either.
2. **Add the validation attributes** while the HTML is fresh: `required` on the required fields, the right `type`s, `minlength` on the passwords.
3. **Lay out the big pieces**: the two panels. Here that's a flex row with a fixed-width aside and a `flex: 1` main.
4. **Lay out the form**: a two-column grid is ideal, because the fields fall into pairs automatically. The button spans both columns with `grid-column: 1 / -1`.
5. **Style the details** last: field borders, label weights, the button.

Check against the target after each step instead of at the end, so mistakes don't pile up.

## Stretch goals (not checked)

Once the exercise passes, try these in the playground:

- Use `:user-invalid` to give fields a red border after someone gets them wrong.
- Make the page stack the panels on narrow screens (you'll learn media queries properly in Advanced HTML and CSS, but `flex-wrap: wrap` gets you surprisingly far).
- Add a background image to the brand panel with a dark overlay so the text stays readable.

## A note on the "confirm password" field

HTML alone can't check that the two passwords match: that takes a few lines of JavaScript, which you'll write in the JavaScript course's form validation lesson. Many modern sign-up forms drop the second field and add a "show password" toggle instead, which is less typing and fewer mistakes.
