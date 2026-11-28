Almost every software product has a pricing page, and they all share a shape: a few plans side by side, one of them highlighted as the best choice. In this project you'll style one from given HTML.

## What it exercises

- **Flexbox on two levels**: the plans sit in a centred row; each plan is a flex column of its own.
- **Alignment as a design tool**: aligning the plans to their **bottom** edge lets the taller featured plan rise above the others.
- **Pseudo-elements**: the ticks before each feature come from `::before`, not from the HTML.
- **Overriding a component**: `.plan.featured` changes just what's different about one plan.

## Suggested steps

1. Lay out the row: `display: flex`, centring, the gap and the bottom alignment.
2. Style a plain `.plan` until one card looks right; all three follow.
3. Style the text inside: plan name, the big price with a small "/mo", the feature list with its ticks.
4. Make the link look like a button.
5. Finally, the featured plan's extra padding, border and coloured button, and the badge.

## A detail worth understanding

The badge sits inside a flex column, and flex items **stretch** across the column by default, so without care the badge becomes a full-width bar. `align-self: flex-start` shrinks it back to fit its text. You'll run into this every time you put a small inline-looking thing inside a flex column.

## Design notes

- The featured plan stands out three ways (size, border, button colour). Don't rely on colour alone: some people can't see the difference.
- Keep the call-to-action text specific: "Start free" and "Go Pro" say what happens; "Click here" doesn't.

## Stretch goals (not checked)

- Add a monthly/yearly toggle above the plans (two radio buttons styled as a switch). The prices can't change without JavaScript yet, but the control can look right.
- At narrow widths, let the plans wrap into a column (`flex-wrap: wrap`).
