React compares the UI you describe now with the one from last time and changes only what's different. Without keys, children are matched **by position**. Model that for a list of text children.

Compare `oldList` and `newList` position by position and return the DOM operations, in this order:

1. `update I TEXT` for every position `I` present in both where the text differs, in increasing `I`,
2. `insert I TEXT` for every position only in `newList`, in increasing `I`,
3. `remove I` for every position only in `oldList`, in **decreasing** `I` (removing from the end keeps the other positions valid).

## Constraints

- Up to 2000 items in each list; items are short strings without spaces.
