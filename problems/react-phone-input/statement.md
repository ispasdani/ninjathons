A **controlled** input shows exactly what its state says, so the component can transform what's typed. Build a phone number field that keeps only digits (at most 10) and formats them as you type.

The field starts empty. Each entry of `keys` is one input event:

- a single digit `0`–`9`: append it, unless there are already 10 digits;
- any other single character: ignored;
- `Backspace`: remove the last digit;
- `Clear`: remove all digits;
- `Paste:TEXT`: append the digits found in `TEXT`, keeping only the first 10 digits in total.

After each event, output what the field displays for the stored digits `d`:

| Digits | Shown |
|---|---|
| none | (empty) |
| 1–3 | `(` + d |
| 4–6 | `(` + first 3 + `) ` + rest |
| 7–10 | `(` + first 3 + `) ` + next 3 + `-` + rest |
