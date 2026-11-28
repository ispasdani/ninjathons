## Hint

Each rule is a small class with an `apply` method; a lookup table from the rule's name to its class lets checkout create them without an `if` per kind.

## Hint

Adding a new kind of discount should mean adding a class and a table entry, without touching `checkout`: that's the open/closed principle.
