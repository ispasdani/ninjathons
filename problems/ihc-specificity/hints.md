## Hint

Walk through the selector one character at a time and decide what each starts: `#` an id, `.` a class, `[` an attribute, `::` a pseudo-element, `:` a pseudo-class, a letter a type.

## Hint

For `:not(...)`, find the matching closing bracket, split the inside on commas, work out each part's specificity (call your own function) and add the largest.
