## Hint

Keep a `Set` of ids clicked this round, the score and the best score. In React, the set is state too: create a new `Set` when adding, rather than mutating the old one.

## Hint

Notice what isn't state: the score is just the set's size, so you could derive it.
