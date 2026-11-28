Undo and redo are easy with a reducer, because every state is a value you can keep. Store `{ past: [...], present, future: [...] }`.

Start with `present = initial` and empty `past` and `future`. Actions:

- `set V`: if `V` equals the present, nothing changes. Otherwise the present moves onto the end of `past` (keeping at most `limit` entries: drop the oldest), `V` becomes the present, and `future` is emptied.
- `undo`: if `past` isn't empty, the present goes to the **front** of `future` and the last of `past` becomes the present.
- `redo`: if `future` isn't empty, the present goes onto the end of `past` and the first of `future` becomes the present. (The limit only applies to `set`.)
- `reset V`: present becomes `V`, both stacks are emptied.

After each action output `PRESENT (P back, F forward)`.
