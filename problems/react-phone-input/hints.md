## Hint

Store the raw digits in state, not the formatted text, and format them during render. Then Backspace just removes a digit, never a bracket or a space.

## Hint

This is why controlled inputs are useful: `value={format(digits)}` and `onChange` decide together what the user sees.
